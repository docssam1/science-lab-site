// 「밀까, 당길까」 — 둥근 연필 위의 막대자석에 손에 든 막대자석을 끌어 가까이 가져간다.
// 같은 극이면 닿기 전에 밀려 굴러가고(연필도 구른다), 다른 극이면 끌려와 착 붙는다. 가까울수록 힘이 세다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, makeMagnet, drop, clamp, reduced } from './lab-mag-common.js';

const LEN = 2.3, HGT = 0.5, DEP = 0.66, R = 0.15;            // 자석 · 연필 반지름
const MY = R * 2 + HGT / 2 + 0.005;                           // 자석 높이(연필 위)
const T0 = -0.85, H0 = 3.15;                                  // 연필 위 자석 · 손 자석의 처음 자리
const T_MIN = -2.15, T_MAX = 0.3, H_MAX = 3.15;
const MIN_GAP = 0.5, FEEL = 1.4;                              // 같은 극이 버티는 가장 좁은 틈 · 힘이 느껴지는 거리
const K = 3.0, FRICTION = 1.1, DRAG = 3.4;   // 힘 = K/(틈+0.25)². 마찰보다 셀 때(틈 1.4쯤부터)만 구르기 시작한다

export async function mountMagPush(el, opts = {}) {
  const lab = await openMagLab(el, {
    name: 'push', aria: '둥근 연필 위의 막대자석과 손에 든 막대자석. 손 자석을 손가락으로 끌어 가까이 가져가요.',
    steps: ['예상하기', '자석 끌기', '결과 보기'],
    choices: '<button type="button" class="btn" data-guess="push" aria-pressed="false">밀려날 것 같아</button><button type="button" class="btn" data-guess="pull" aria-pressed="false">끌려올 것 같아</button>',
    cells: [['face', '마주 보는 극'], ['guess', '내 예상'], ['force', '힘']],
    buttons: `<button type="button" class="btn" data-act="flip">손 자석 뒤집기</button><button type="button" class="btn" data-act="again">다시 해 보기</button>`,
    head: ['마주 보는 극', '내 예상', '결과'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const world = new THREE.Group(); stage.root.add(world);       // 긴 쪽 = world의 x. 세로 화면에서는 world를 돌려 위아래로 놓는다
  deskMat(lab, world, 8.9, 3.3, { x: 0.15 });

  // 둥근 연필 (굴러가는 것이 보이게 줄무늬 하나)
  const pencils = Array.from({ length: 7 }, (_, i) => {
    const g = new THREE.Group(); g.position.set(-3.45 + i * 0.63, R, 0); world.add(g);
    const body = P.cyl(g, R, R, 2.0, P.paint([0xf3bd3a, 0x2f9e6e, 0xef8434][i % 3]), 0, 0, 0, 40); body.rotation.x = Math.PI / 2;
    P.box(g, 0.07, 0.03, 1.9, P.matte(0x2b2f36), 0, R - 0.008, 0, 0.008);
    const wood = P.cyl(g, R, 0.045, 0.3, P.matte(0xecc894), 0, 0, 1.15, 40); wood.rotation.x = Math.PI / 2;
    const lead = P.cyl(g, 0.045, 0.005, 0.09, P.matte(0x2b2f36), 0, 0, 1.34, 24); lead.rotation.x = Math.PI / 2;
    const cap = P.cyl(g, R * 1.02, R * 1.02, 0.2, P.paint(0xe87f8f), 0, 0, -1.1, 40); cap.rotation.x = Math.PI / 2;
    shadows(g); return { g, x0: g.position.x };
  });

  const table1 = makeMagnet(lab, world, { len: LEN, hgt: HGT, dep: DEP, flip: true, front: true });   // 오른쪽 끝 = N
  let hand = null, handLetter = 'N';
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.88, 1, 64), new THREE.MeshBasicMaterial({ color: 0xf0a020, transparent: true, opacity: 0.9, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.scale.set(LEN / 2 + 0.34, DEP / 2 + 0.3, 1); ring.userData.noFrame = true; world.add(ring);   // 손으로 잡는 자석 표시
  let vertical = null, guess = null, attached = false, noted = false, tx = T0, hx = H0, v = 0, rows = [];

  function buildHand() {
    drop(hand?.group);
    hand = makeMagnet(lab, world, { len: LEN, hgt: HGT, dep: DEP, flip: handLetter === 'S', front: true });   // 왼쪽 끝 = handLetter
    proxy(THREE, hand.group, LEN + 0.45, 1.2, DEP + 0.9, 0.15, 0, 0);
    hand.spin(vertical ? Math.PI / 2 : 0);
  }
  // 화면이 세로로 길면 자석 줄을 위아래로, 가로로 길면 좌우로
  function layout() {
    const c = lab.canvas, next = c.clientWidth < c.clientHeight * 1.25;
    if (next === vertical) return;
    vertical = next;
    world.rotation.y = vertical ? -Math.PI / 2 : 0;
    table1.spin(vertical ? Math.PI / 2 : 0); hand.spin(vertical ? Math.PI / 2 : 0);
    if (vertical) stage.setView({ theta: 0, phi: 0.45, frame: [[-1.45, 0, -4.0], [1.45, 1.25, 4.5]] });
    else stage.setView({ theta: 0, phi: 0.88, frame: [[-4.0, 0, -1.25], [4.25, 1.35, 1.35]] });
  }
  const gap = () => (hx - LEN / 2) - (tx + LEN / 2);
  const same = () => handLetter === 'N';                        // 연필 위 자석의 마주 보는 끝은 늘 N
  // 굴러가는 연필: 자석이 간 거리의 절반만큼 옮겨 가며 돈다(나란히 함께 — 서로 겹치지 않게)
  const roll = (dx) => { for (const p of pencils) { p.g.position.x += dx / 2; p.g.rotation.z -= dx / (2 * R); } };
  function place() {
    table1.group.position.set(tx, MY, 0); hand.group.position.set(hx, MY, 0);
    ring.position.set(hx, 0.004, 0);
    el.dataset.pos = `${tx.toFixed(3)},${hx.toFixed(3)},${attached ? 1 : 0}`;
  }
  function force() {
    const g = gap();
    read('force', attached ? '붙었어요' : g > FEEL ? '거의 없어요' : g > 0.75 ? '약해요' : '세요');
  }
  const word = (g) => (g === 'push' ? '밀려날 것 같아' : g === 'pull' ? '끌려올 것 같아' : '—');   // 'skip': 자동 모드에서 예상을 안 누름
  function note() {
    if (noted) return; noted = true;
    const res = same() ? '밀려났어요' : '끌려왔어요', hit = (guess === 'push') === same();
    step(2); hint(null);
    rows.push([`N — ${handLetter} (${same() ? '같은 극' : '다른 극'})`, word(guess), guess === 'push' || guess === 'pull' ? `${res} ${hit ? '(예상과 같아요)' : '(예상과 달라요)'}` : res]); table(rows); opts.onRecord?.(rows);
    tip(same() ? '같은 극끼리는 닿기 전에 밀어 내요. 연필이 데굴데굴! 「손 자석 뒤집기」를 눌러 보세요.' : '착! 다른 극끼리는 끌어당겨 붙어요. 그대로 끌면 따라와요.');
    el.dataset.state = same() ? 'pushed' : 'pulled';
  }
  function reset() {
    guess = null; attached = false; noted = false; v = 0; tx = T0; hx = H0;
    for (const p of pencils) { p.g.position.x = p.x0; p.g.rotation.z = 0; }
    press(); read('face', `N — ${handLetter}`); read('guess', '?'); force(); place(); el.dataset.state = 'guess';
    step(0); hint(null);
    tip(`N극과 ${handLetter}극이 마주 봐요. 가까이 가져가면 어떻게 될까요?`);
  }
  const press = () => el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.guess === guess)));

  // 손 자석을 want 자리로. 같은 극은 틈이 MIN_GAP 아래로 좁아지지 않는다
  function moveHand(want) {
    let x = clamp(want, T_MIN + LEN + (same() ? MIN_GAP : 0), H_MAX);
    if (attached) {
      x = clamp(x, T_MIN + LEN, T_MAX + LEN);
      roll(x - LEN - tx); hx = x; tx = x - LEN;
    } else {
      hx = x;
      if (same() && gap() < MIN_GAP) {                          // 바짝 밀어붙이면 그만큼 밀려간다
        const nx = Math.max(T_MIN, hx - LEN - MIN_GAP); roll(nx - tx); tx = nx; hx = tx + LEN + MIN_GAP;
      } else if (!same() && gap() < 0.06) snap();
    }
    if (same() && !noted && tx < T0 - 0.3) note();
    place(); force();
  }
  function snap() { attached = true; v = 0; const nx = clamp(hx - LEN, T_MIN, T_MAX); roll(nx - tx); tx = nx; hx = tx + LEN; place(); force(); note(); }

  stage.update = (dt) => {
    layout();
    if (!guess || attached) { place(); return; }
    const g = gap(), F = K / (g + 0.25) ** 2;
    if (F > FRICTION || Math.abs(v) > 0.02) {
      const h = Math.min(dt, 0.05);
      v += (F > FRICTION ? (same() ? -(F - FRICTION * 0.5) : F) : 0) * h; v *= Math.exp(-DRAG * h);
      let nx = clamp(tx + v * h, T_MIN, T_MAX);
      if (same()) nx = Math.min(nx, hx - LEN - MIN_GAP); else nx = Math.min(nx, hx - LEN);
      if (nx <= T_MIN || nx >= T_MAX) v = 0;
      if (reduced() && F > FRICTION) { nx = same() ? clamp(hx - LEN - FEEL, T_MIN, tx) : clamp(hx - LEN, T_MIN, T_MAX); v = 0; }   // 움직임 줄이기: 구르는 과정 없이 결과 자리로
      roll(nx - tx); tx = nx;
      if (same() && !noted && tx < T0 - 0.3) note();
      if (!same() && gap() < 0.04) snap();
      place(); force();
    } else v = 0;
  };

  const grab = new THREE.Vector3(), local = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (hand && ray.intersectObject(hand.group, true).length ? {} : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 「밀려날 것 같아」나 「끌려올 것 같아」를 눌러요.'); el.querySelectorAll('[data-guess]').forEach((b) => b.classList.add('mg-need')); h.locked = true; return; }
      hint(null); const p = onFloor(THREE, ray, MY, grab); if (p) h.dx = hx - world.worldToLocal(local.copy(p)).x;
    },
    move: (h, ray) => { if (h.locked || h.dx === undefined) return; const p = onFloor(THREE, ray, MY, grab); if (p) moveHand(world.worldToLocal(local.copy(p)).x + h.dx); },
  });
  el.addEventListener('click', onClick);
  function onClick(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.guess) {
      if (noted) reset();
      guess = b.dataset.guess; press(); read('guess', guess === 'push' ? '밀려요' : '끌려와요');
      el.querySelectorAll('.mg-need').forEach((x) => x.classList.remove('mg-need'));
      el.dataset.state = 'go'; step(1); hint({ from: () => hand.group, to: () => table1.group, label: '손 자석을 끌어요' }); tip('고리 안의 손 자석을 잡고 천천히 가까이 끌어요.');
    } else if (b.dataset.act === 'flip') {
      handLetter = handLetter === 'N' ? 'S' : 'N'; buildHand(); reset();
      if (!reduced()) { spinFrom = Math.PI; }
    } else if (b.dataset.act === 'again') reset();
  }
  // 뒤집는 모습: 새 자석을 반 바퀴 돌려 놓고 제자리로
  let spinFrom = 0;
  const base = stage.update;
  stage.update = (dt, t, raw) => {
    base(dt, t, raw);
    if (hand) { spinFrom = Math.max(0, spinFrom - dt * 7); hand.group.rotation.y = spinFrom; hand.group.position.y = MY + Math.sin(spinFrom) * 0.5; }
  };
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  buildHand(); layout(); reset();
  // 자동 모드: 같은 극 → 다른 극 순서로 손 자석을 가까이 가져간다.
  const auto = autoRun(el, {
    host: el.querySelector('.mg-task'), say: tip,
    script: async ({ say, wait, tween, until }) => {
      rows = []; table(rows);
      for (const L of ['N', 'S']) {
        handLetter = L; buildHand(); reset();
        say(`N극과 ${L}극이 마주 봐요. 밀릴까요, 끌릴까요? 눌러서 예상해요.`);
        await until(() => guess, 3500);
        if (!guess) { guess = 'skip'; read('guess', '—'); }
        step(1); hint(null); el.dataset.state = 'go';
        say('손 자석을 천천히 가까이 가져가요.');
        const to = same() ? 1.5 : 2.1;
        await tween(2200, (u) => { if (!attached) moveHand(H0 + (to - H0) * u); });
        await until(() => noted, 3000);
        await wait(1200);
        if (!same() && attached) { say('붙은 자석은 손 자석을 따라와요.'); const from = hx; await tween(1400, (u) => moveHand(from + 0.55 * u)); }
        await wait(1800);
      }
      say('같은 극끼리는 밀어 내고, 다른 극끼리는 끌어당겨요.');
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
