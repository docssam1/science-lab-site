// 3-1 Ⅰ 힘과 우리 생활 「무거운 물체는 어디에 놓아야 할까요?」
// 수평대 왼쪽의 나무토막 2개를 손가락으로 끌어 옮긴다. 오른쪽 1개는 4칸. 무게×칸이 큰 쪽이 내려간다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { fontReady, screenXY } from './lab-s4212-common.js';
import { addCss311, choice, pressed, needChoice, clearNeed, onClicks, disc } from './lab-s311-common.js';

const U = 0.68, L = U * 5 + 0.3, H = 1.25, TILT = Math.asin(0.84 / L), CUBE = 0.64, RIGHT = 4;

export async function mountLevelBoard(el, opts = {}) {
  addCss311();
  const lab = await openMagLab(el, {
    name: 'level-board', aria: '수평대. 왼쪽에 나무토막 2개, 오른쪽 4칸에 1개가 있어요. 2개를 끌어 옮겨 수평을 만들어요.',
    steps: ['예상하기', '옮기기', '수평!'],
    choices: choice('in', '받침점 쪽으로') + choice('out', '바깥쪽으로'),
    cells: [['left', '2개 자리'], ['right', '1개 자리'], ['state', '판의 모습']],
    buttons: '<button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['2개(왼쪽)', '1개(오른쪽)', '판의 모습'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [G] = await Promise.all([import('../tools/textbook-3d/parts-s31-u01.js'), fontReady('받침점왼쪽오른개칸')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 8.2, 3.6, { color: 0xdcc69e });

  G.fulcrum(world, 0, H - 0.09, 1.2, 0x3f9a96, 1.0);
  const beam = new THREE.Group(); beam.position.y = H; world.add(beam);
  G.plank(beam, L * 2, 0.17, 1.05, 0, 0, 0, 0xeccb96);
  for (let i = -5; i <= 5; i++) {
    P.line(beam, [i * U, 0.088, -0.52], [i * U, 0.088, 0.52], P.matte(i ? 0x8a6236 : 0xd2553f), i ? 0.014 : 0.028);
    P.line(beam, [i * U, -0.085, 0.53], [i * U, 0.085, 0.53], P.matte(i ? 0x8a6236 : 0xd2553f), 0.014);
    if (!i) continue;
    const n = disc(THREE, String(Math.abs(i)), { size: 0.46 }); n.position.set(i * U, -0.36, 0.6); beam.add(n);
  }
  const stack = (k, color) => {
    const g = new THREE.Group(); beam.add(g);
    for (let i = 0; i < k; i++) G.cube(g, 0, 0.085 + CUBE / 2 + i * (CUBE + 0.01), 0, color, CUBE);
    return g;
  };
  const two = stack(2, 0xd2553f), one = stack(1, 0x2f7a56);
  one.position.x = RIGHT * U;
  shadows(world);
  const glow = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 10, 40), new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false }));
  glow.rotation.x = Math.PI / 2; glow.position.y = 0.11; glow.userData.noFrame = true; two.add(glow);
  const grab = proxy(THREE, two, 1.15, 1.9, 1.5, 0, 0.75, 0);
  const tag2 = KIT.label('2개', { size: 0.34 }); tag2.position.set(0, 1.8, 0); two.add(tag2);
  const tag1 = KIT.label('1개', { size: 0.34 }); tag1.position.set(0, 1.15, 0); one.add(tag1);
  const pivot = KIT.label('받침점', { size: 0.3 }); pivot.position.set(0, 0.05, 1.75); world.add(pivot);

  let guess = null, d = 4, ang = 0, holding = false, clock = 0;
  const done = new Map();
  const sign = (k) => Math.sign(2 * k - RIGHT);
  const word = (k) => (sign(k) > 0 ? '왼쪽이 내려가요' : sign(k) < 0 ? '오른쪽이 내려가요' : '수평이에요');
  const cells = () => { read('left', `${d}칸`); read('right', `${RIGHT}칸`); read('state', word(d)); el.querySelector('[data-read="state"]')?.classList.add('s311-long'); };
  const place = (k) => { d = k; two.position.x = -k * U; cells(); };
  function record(k) {
    done.set(k, word(k));
    const rows = [...done].map(([n, w]) => [`${n}칸`, `${RIGHT}칸`, w]);
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
  }
  const guide = () => hint({ from: () => two, to: () => new THREE.Vector3(-2 * U, H + 0.6, 0), label: '2개를 끌어 옮겨요', far: 0.85 });
  function settle() {
    record(d);
    if (sign(d) === 0) {
      step(3); el.dataset.state = 'level'; hint(null);
      tip(`수평! 무거운 2개는 2칸, 가벼운 1개는 4칸이에요.${guess === 'skip' ? '' : guess === 'in' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);   // 'skip': 자동 모드에서 예상을 안 누름
    } else {
      step(1); el.dataset.state = 'tilt';
      tip(sign(d) > 0 ? `${d}칸: 왼쪽이 아직 내려가요. 받침점 쪽으로!` : `${d}칸: 오른쪽이 내려가요. 조금 바깥으로!`);
    }
  }
  function reset() {
    guess = null; pressed(el, null); done.clear(); lab.rows = []; table([]); place(4); ang = TILT; beam.rotation.z = ang;
    glow.visible = true; step(0); hint(null); el.dataset.state = 'guess';
    tip('2개 쪽이 내려갔어요. 수평이 되려면 2개를 어느 쪽으로 옮길까요?');
  }

  function begin(v) {
    guess = v; pressed(el, guess); clearNeed(el); step(1); el.dataset.state = 'tilt'; record(4);
    tip('빨간 나무토막 2개를 손가락으로 끌어 옮겨요.'); guide();
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (ray.intersectObject(grab).length ? {} : null),
    down: (h) => {
      if (!guess) { tip('먼저 옮길 쪽을 골라요.'); needChoice(el); h.locked = true; return; }
      holding = true; hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, 0, pt); if (!p) return;
      const k = clamp(Math.round(-p.x / U), 1, 5);
      if (k !== d) { place(k); h.moved = true; tip(`${k}칸: ${word(k)}.`); }
    },
    up: (h) => {
      holding = false; if (h.locked) return;
      if (h.moved) settle(); else guide();
    },
  });
  onClicks(el, stage, (b) => {
    if (b.dataset.guess && !guess) begin(b.dataset.guess);
    else if (b.dataset.act === 'again') reset();
  });
  stage.update = (dt, t, raw) => {
    const s = Math.min(raw ?? dt, 0.1); clock += s;
    const want = sign(d) * TILT;
    ang = reduced() ? want : ang + (want - ang) * (1 - Math.exp(-s * 7));
    beam.rotation.z = ang;
    glow.visible = sign(d) !== 0 && !holding;
    glow.scale.setScalar(reduced() ? 1 : 1 + 0.06 * Math.sin(clock * 4));
  };
  stage.setView({ theta: 0, phi: 1.14, frame: [[-3.8, 0, -0.8], [3.8, 3.4, 1.9]] });
  reset();
  // 자동 모드: 2개를 5칸 → 3칸 → 1칸 → 2칸(수평)으로 옮겨 가며 판의 모습을 적는다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      holding = false; reset();
      say('수평이 되려면 2개를 어느 쪽으로 옮길까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) begin('skip');
      await wait(1500);
      for (const k of [5, 3, 1, 2]) {
        hint(null); say(`2개를 ${k}칸 자리로 옮겨요.`);
        const from = d;
        holding = true;
        try { await tween(900, (u) => { const n = Math.round(from + (k - from) * u); if (n !== d) place(n); }); }
        finally { holding = false; }
        place(k); settle();
        await wait(2600);
      }
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i) => { beam.updateMatrixWorld(true); return screenXY(lab, what === 'stack' ? beam.localToWorld(new THREE.Vector3(-d * U, 0.6, 0)) : new THREE.Vector3(-i * U, H + 0.6, 0)); },
  };
}
