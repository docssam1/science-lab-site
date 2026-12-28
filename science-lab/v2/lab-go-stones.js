// 5-2 자원과 에너지 01 — 바둑돌로 자원이 줄어드는 빠르기 알아보기
// 남은 자원 그릇에서 한 줌(10개·4개)을 끌어 쓰고, 2개를 다시 채운다. 다섯 번 되풀이해 표를 채운다.
import { openS523, onActs, need, carry, glide, proxy, shadows, deskMat } from './lab-s523-common.js';
import { autoRun } from './auto-run.js';

const BOWL = [0, 0], CUP = [-2.35, 0.25], TRAY = [2.35, 0.1], LIFT = 1.15;

export async function mountGoStones(el, opts = {}) {
  const lab = await openS523(el, {
    name: 'gostones', aria: '바둑돌 100개가 든 그릇과 쓴 바둑돌 쟁반, 다시 채울 바둑돌 컵. 바둑돌을 끌어 옮겨요.',
    steps: ['예상하기', '10개씩 쓰기', '4개씩 쓰기'],
    choices: '<button type="button" class="btn" data-guess="점점 줄어요">점점<br>줄어요</button><button type="button" class="btn" data-guess="그대로예요">그대로<br>예요</button><button type="button" class="btn" data-guess="점점 늘어요">점점<br>늘어요</button>',
    cells: [['left', '남은 자원'], ['used', '쓴 바둑돌']],
    buttons: '<button type="button" class="btn primary" data-act="take" disabled>10개 꺼내 쓰기</button><button type="button" class="btn" data-act="fill" disabled>2개 채우기</button><button type="button" class="btn primary" data-act="next" hidden>4개씩 다시 하기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['횟수', '10개 쓰기', '4개 쓰기'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.72, frame: [[-3.15, 0, -1.45], [3.15, 1.7, 1.55]] });
  deskMat(lab, root, 7.6, 4.2);

  // 그릇 · 컵 · 쟁반
  P.lathe(root, [[0, 0.02], [1.02, 0.04], [1.38, 0.55], [1.5, 0.6], [1.34, 0.64], [0.98, 0.17], [0, 0.15]], P.paint(0x2f6b4a, { side: THREE.DoubleSide }), BOWL[0], 0, BOWL[1]);
  P.lathe(root, [[0, 0.02], [0.45, 0.02], [0.62, 0.5], [0.67, 0.52], [0.57, 0.53], [0.42, 0.1], [0, 0.1]], P.paint(0xf0e6cf, { side: THREE.DoubleSide }), CUP[0], 0, CUP[1]);
  P.box(root, 1.62, 0.09, 1.95, P.paint(0xb4512e), TRAY[0], 0.045, TRAY[1], 0.04);
  for (const s of [-1, 1]) { P.box(root, 0.08, 0.2, 1.95, P.paint(0x93412a), TRAY[0] + s * 0.81, 0.13, TRAY[1], 0.03); P.box(root, 1.7, 0.2, 0.08, P.paint(0x93412a), TRAY[0], 0.13, TRAY[1] + s * 0.975, 0.03); }
  shadows(root);

  const sg = new THREE.SphereGeometry(1, 20, 14), black = P.paint(0x23232a, { roughness: 0.22 });
  const stone = () => { const m = new THREE.Mesh(sg, black); m.scale.set(0.105, 0.064, 0.105); m.castShadow = true; m.receiveShadow = true; root.add(m); return m; };
  // 자리: 그릇(층층이 둥글게), 쟁반(가지런히), 컵
  const spots = (radius, y) => {
    const out = [], d = 0.215;
    for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) { const x = (c + (r & 1) * 0.5) * d, z = r * d * 0.87; if (Math.hypot(x, z) <= radius) out.push([x, y, z]); }
    return out.sort((a, b) => Math.hypot(a[0], a[2]) - Math.hypot(b[0], b[2]));
  };
  const inBowl = [...spots(0.96, 0.22), ...spots(0.86, 0.34), ...spots(0.6, 0.46)].map(([x, y, z]) => new THREE.Vector3(BOWL[0] + x, y, BOWL[1] + z));
  const inTray = (i) => new THREE.Vector3(TRAY[0] - 0.63 + (i % 7) * 0.21, 0.16 + Math.floor(i / 49) * 0.12, TRAY[1] - 0.8 + (Math.floor(i / 7) % 7) * 0.23);
  const inCup = [...spots(0.4, 0.17), ...spots(0.4, 0.29)].map(([x, y, z]) => new THREE.Vector3(CUP[0] + x, y, CUP[1] + z));
  let left = [], used = [], store = [];

  // 손에 쥔 한 줌
  const hands = ['take', 'fill'].map((kind) => {
    const obj = new THREE.Group(); root.add(obj);
    const home = new THREE.Vector3(kind === 'take' ? BOWL[0] : CUP[0], LIFT, kind === 'take' ? BOWL[1] : CUP[1]);
    obj.position.copy(home);
    const grab = kind === 'take' ? proxy(THREE, root, 2.8, 0.9, 2.6, BOWL[0], 0.45, BOWL[1]) : proxy(THREE, root, 1.5, 1.1, 1.6, CUP[0], 0.45, CUP[1]);
    return { kind, obj, grab, home, held: [] };
  });
  const [takeHand, fillHand] = hands;

  const signs = { left: lab.sign(root, BOWL[0], 1.45, -0.75, 0.32), used: lab.sign(root, TRAY[0], 1.0, -0.75, 0.32), store: lab.sign(root, CUP[0], 1.05, -0.45, 0.3) };

  let phase = 0, run = 0, n = 0, want = 'take', guess = '', res = [[100], [100]];
  const size = () => [10, 4][run];
  const rows = () => [0, 1, 2, 3, 4, 5].map((i) => [i ? `${i}번` : '처음', res[0][i] ?? '?', res[1][i] ?? '?']);
  const $b = (a) => el.querySelector(`[data-act="${a}"]`);
  function draw() {
    read('left', `${left.length}개`); read('used', `${used.length}개`);
    signs.left.set(`남은 자원 ${left.length}개`); signs.used.set(`쓴 것 ${used.length}개`); signs.store.set('다시 생김');
    el.dataset.left = String(left.length);
  }
  function setStones() {
    [...left, ...used, ...store, ...takeHand.held, ...fillHand.held].forEach((m) => m.removeFromParent());
    takeHand.held = []; fillHand.held = [];
    left = Array.from({ length: 100 }, (_, i) => { const m = stone(); m.position.copy(inBowl[i]); return m; });
    used = []; store = inCup.slice(0, 14).map((p) => { const m = stone(); m.position.copy(p); return m; });
    draw();
  }
  // 한 줌 집기: 돌을 손 모음으로 옮겨 둔다
  function pickUp(h) {
    if (h.held.length) return;
    const from = h.kind === 'take' ? left : store, k = h.kind === 'take' ? size() : 2;
    for (let i = 0; i < k; i++) {
      const m = from.pop(); h.obj.add(m); h.held.push(m);
      const a = i * 2.4, r = 0.14 * Math.sqrt(i + 0.3);
      m.position.set(r * Math.cos(a), (i % 3) * 0.05, r * Math.sin(a));
    }
  }
  function putBack(h) {
    const to = h.kind === 'take' ? left : store;
    for (const m of h.held.splice(0).reverse()) { root.attach(m); to.push(m); glide(lab, m, h.kind === 'take' ? inBowl[to.length - 1] : inCup[to.length - 1], 0.35, null, 0.2); }
  }
  function drop(h) {
    h.held.splice(0).forEach((m, i) => {
      root.attach(m);
      if (h.kind === 'take') { used.push(m); glide(lab, m, inTray(used.length - 1), 0.3 + i * 0.02, null, 0.35); }
      else { left.push(m); glide(lab, m, inBowl[left.length - 1], 0.35 + i * 0.06, null, 0.35); }
    });
    h.obj.position.copy(h.home);
    if (h.kind === 'take') { want = 'fill'; store.length < 2 && refillCup(); }
    else { want = 'take'; n++; res[run][n] = left.length; table(rows()); opts.onRecord?.(rows()); }
    draw(); next();
  }
  function refillCup() { while (store.length < 14) { const m = stone(); m.position.copy(inCup[store.length]); store.push(m); } }
  function guide() {
    const h = want === 'take' ? takeHand : fillHand;
    const to = want === 'take' ? new THREE.Vector3(TRAY[0], LIFT, TRAY[1]) : new THREE.Vector3(BOWL[0], LIFT, BOWL[1]);
    hint({ from: () => h.home.clone().setY(0.6), to: () => to, far: 0.65, label: want === 'take' ? `${size()}개를 끌어 써요` : '2개를 채워요' });
  }
  function next() {
    const t = $b('take'), f = $b('fill'), nx = $b('next');
    if (n >= 5) {
      t.disabled = f.disabled = true; hint(null);
      if (run === 0) { nx.hidden = false; t.hidden = f.hidden = true; need(el, '[data-act="next"]'); tip(`10개씩 다섯 번 쓰니 ${left.length}개가 남았어요. 이번에는 4개씩 써 봐요.`); }
      else { phase = 3; step(3); t.hidden = f.hidden = true; need(el, null); tip(`10개씩은 ${res[0][5]}개, 4개씩은 ${res[1][5]}개 남았어요. 다시 생기는 것보다 빨리 쓰면 자원은 줄어들고, 아끼면 천천히 줄어요. (내 예상: ${guess === 'skip' ? '—' : guess})`); }
      return;
    }
    t.hidden = f.hidden = false; nx.hidden = true;
    t.textContent = `${size()}개 꺼내 쓰기`;
    t.disabled = want !== 'take'; f.disabled = want !== 'fill'; need(el, `[data-act="${want}"]`);
    tip(want === 'take' ? `${n + 1}번째: 남은 자원 그릇에서 ${size()}개를 끌어 쟁반에 써요.` : `자원이 조금 다시 생겨요. 컵에서 2개를 끌어 그릇에 채워요.`);
    guide();
  }
  function choose(v) { guess = v; phase = 1; run = 0; n = 0; want = 'take'; step(1); table(rows()); next(); }
  function second() {
    run = 1; n = 0; want = 'take'; phase = 2; step(2); setStones(); next(); lab.show();
  }
  function byButton(kind) {
    if (!phase || phase > 2 || want !== kind || n >= 5) return;
    const h = kind === 'take' ? takeHand : fillHand;
    if (h.held.length) return;
    lab.show(); hint(null); pickUp(h); $b(kind).disabled = true;
    const to = kind === 'take' ? new THREE.Vector3(TRAY[0], LIFT, TRAY[1]) : new THREE.Vector3(BOWL[0], LIFT, BOWL[1]);
    glide(lab, h.obj, to, 0.5, () => drop(h), 0.3);
  }
  carry(el, lab, {
    items: hands, plane: 'floor', lift: LIFT,
    can: (h) => phase >= 1 && phase <= 2 && n < 5 && want === h.kind && (!h.held.length),
    down: (h) => { hint(null); pickUp(h); draw(); },
    move: (h, p) => { p.x = Math.max(-2.8, Math.min(2.8, p.x)); p.z = Math.max(-1.3, Math.min(1.5, p.z)); },
    up: (h, p) => {
      const ok = h.kind === 'take' ? p.x > TRAY[0] - 1.25 : Math.hypot(p.x - BOWL[0], p.z - BOWL[1]) < 1.55;
      if (ok) drop(h);
      else { putBack(h); h.obj.position.copy(h.home); draw(); guide(); tip(h.kind === 'take' ? '오른쪽 빨간 쟁반까지 끌어다 놓아요.' : '가운데 초록 그릇까지 끌어다 놓아요.'); }
    },
  });
  function reset() {
    lab.clear(); phase = 0; run = 0; n = 0; want = 'take'; guess = ''; res = [[100], [100]];
    hands.forEach((h) => h.obj.position.copy(h.home));
    setStones(); step(0); table([]); hint(null); need(el, null);
    const t = $b('take'), f = $b('fill'); t.hidden = f.hidden = false; t.disabled = f.disabled = true; t.textContent = '10개 꺼내 쓰기'; $b('next').hidden = true;
    tip('바둑돌을 10개 쓰고 2개를 채우면, 남은 자원은 어떻게 될까요?');
  }
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), take: () => byButton('take'), fill: () => byButton('fill'), next: second, reset });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    reset();
    ctl.say('남은 자원은 어떻게 될까요? 골라 봐요.');
    await ctl.until(() => guess, 3500);
    if (!guess) choose('skip');
    for (const r of [0, 1]) {
      if (r === 1) { await ctl.wait(3000); ctl.click('[data-act="next"]'); }
      while (run === r && n < 5) {
        const at = n;
        for (const kind of ['take', 'fill']) {
          await ctl.until(() => want === kind && !takeHand.held.length && !fillHand.held.length, 20000);
          await ctl.wait(kind === 'take' ? 1200 : 700);
          byButton(kind); need(el, null);
        }
        await ctl.until(() => n > at, 20000);
        if (n <= at) return;
      }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return phase ? rows() : []; }, pause() {}, dispose: () => { sg.dispose(); black.dispose(); lab.dispose(); } };
}
