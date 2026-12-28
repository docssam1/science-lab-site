// 5-2 자원과 에너지 02 — 마을에 알맞은 재생에너지 고르기
// 마을을 톡 눌러 햇빛·바람·물 높이 차를 조사하고, 발전기를 끌어 알맞은 마을에 놓는다. (조사 값은 교재 표의 값)
import { openS523, onActs, carry, dragger, glide, proxy, shadows, reduced } from './lab-s523-common.js';
import { board } from './lab-s42-common.js';
import { autoRun } from './auto-run.js';

const VX = [-2.6, 0, 2.6];
const NAME = ['(가) 언덕', '(나) 들판', '(다) 바닷가'];
const SUN = ['5시간', '7시간', '5시간'], WIND = ['7 m', '2 m', '3 m'], TIDE = ['바다 없음', '바다 없음', '8 m'];
const GEN = [{ key: 'pv', name: '태양광', fit: 1 }, { key: 'tide', name: '조력', fit: 2 }, { key: 'wind', name: '풍력', fit: 0 }];
const WHY = {
  wind: ['', '(나)는 바람이 1초에 2 m밖에 안 가요.', '(다)는 바람이 1초에 3 m예요. 바람이 더 센 곳을 찾아봐요.'],
  pv: ['(가)는 햇빛이 5시간이에요. 햇빛이 더 오래 비치는 곳을 찾아봐요.', '', '(다)는 햇빛이 5시간이에요. 햇빛이 더 오래 비치는 곳을 찾아봐요.'],
  tide: ['(가)에는 바다가 없어요. 조력은 밀물과 썰물이 있어야 해요.', '(나)에는 바다가 없어요. 조력은 밀물과 썰물이 있어야 해요.', ''],
};

export async function mountPowerVillage(el, opts = {}) {
  const lab = await openS523(el, {
    name: 'village', aria: '언덕 마을, 들판 마을, 바닷가 마을. 마을을 눌러 조사하고 발전기를 끌어다 놓아요.',
    steps: ['마을 조사하기', '발전기 놓기'],
    cells: [['v0', '(가) 발전'], ['v1', '(나) 발전'], ['v2', '(다) 발전']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['조사한 것', '(가) 언덕', '(나) 들판', '(다) 바닷가'],
  });
  if (!lab) return {};
  const { THREE, P, W, stage, read, tip, table, step, hint } = lab;
  const [A, U, E] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-s52-u04.js'), import('../tools/textbook-3d/parts-s42-u04.js')]);
  const root = stage.root;
  stage.root.parent.background = new THREE.Color(0xd5ebfa);
  stage.setView({ theta: 0, phi: 0.72, frame: [[-3.75, -0.3, -1.8], [3.75, 2.2, 3.95]] });

  const hill = (x, z) => 1.0 * A.ss(1.5, 0.25, Math.hypot(x + 2.75, (z + 0.55) * 1.15));
  const bay = (x, z) => A.ss(1.25, 1.6, x) * A.ss(-0.25, 0.2, z);
  const h = (x, z) => 0.16 + hill(x, z) - 0.62 * bay(x, z) + 0.03 * A.fbm(x * 2, z * 2);
  const world = P.grp(root);
  A.land(world, { w: 7.8, d: 3.7, n: 170, h, base: -0.75, water: (x, z) => (h(x, z) < -0.02 ? 0.02 : -9), color: (x, z, y) => (y < 0.1 ? 0xe6cb97 : x > -1.3 && x < 1.2 ? 0x9cc064 : 0x82ad56) });
  const house = [[-3.3, 0.75], [-0.75, -0.95], [2.0, -0.85]].map(([x, z]) => {
    A.house(world, x, h(x, z) - 0.02, z, 0.68);
    const lamp = new THREE.MeshBasicMaterial({ color: 0xffd84d, toneMapped: false, visible: false });
    W.ball(world, x, h(x, z) + 0.66, z, 0.13, 0.13, 0.13, lamp);
    return lamp;
  });
  for (const [x, z, s, k] of [[-3.7, -0.7, 0.7, 1], [-1.6, 0.9, 0.65, 0], [-1.25, -1.2, 0.75, 1], [1.05, -1.25, 0.65, 0], [3.65, -1.0, 0.75, 1], [-2.1, 1.25, 0.55, 0]]) A.tree(world, x, h(x, z), z, s, k);
  for (let i = 0; i < 60; i++) { const x = -0.9 + 1.8 * W.seed(i), z = -0.45 + 1.5 * W.seed(i + 7); A.reeds(world, x, h(x, z), z, 0.55, 0x8fb350); }
  shadows(world);

  // 설치된 발전기(처음에는 숨김)
  const built = {};
  const blades = [];
  built.wind = P.grp(root);
  for (const [x, z, s] of [[-2.95, -0.55, 0.52], [-2.3, -0.15, 0.45]]) {
    const t = E.turbine(built.wind, x, h(x, z) - 0.05, z, s, { spin: x });
    t.children.slice(-3).forEach((b) => blades.push(b));
  }
  built.pv = P.grp(root);
  for (let i = 0; i < 4; i++) { const x = -0.55 + 1.1 * (i % 2), z = -0.15 + 0.85 * Math.floor(i / 2); E.solar(built.pv, x, h(x, z) - 0.05, z, 0.56, { tilt: 0.55 }); }
  built.tide = P.grp(root);
  P.box(built.tide, 0.75, 0.62, 0.34, P.matte(0xbab6ad), 1.72, 0.03, 0.62, 0.03);
  P.box(built.tide, 0.95, 0.62, 0.34, P.matte(0xbab6ad), 3.45, 0.03, 0.62, 0.03);
  P.box(built.tide, 2.3, 0.12, 0.4, P.matte(0x8d8a84), 2.65, 0.48, 0.62, 0.03);
  const wheel = U.turbineWheel(built.tide, 2.55, 0.13, 0.85, 0.33, 'z');
  for (const g of Object.values(built)) { shadows(g); g.visible = false; }
  const sunG = P.grp(root, 1.05, 2.05, -1.1);
  W.ball(sunG, 0, 0, 0, 0.2, 0.2, 0.2, new THREE.MeshBasicMaterial({ color: 0xffbe2e, toneMapped: false }));
  for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5; P.line(sunG, [Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0], [Math.cos(a) * 0.38, Math.sin(a) * 0.38, 0], new THREE.MeshBasicMaterial({ color: 0xffa91f, toneMapped: false }), 0.02); }
  sunG.traverse((o) => { o.userData.noShadow = true; o.userData.noFrame = true; }); sunG.visible = false;

  // 마을 이름판은 땅 앞면에 붙인다
  const signs = VX.map((x) => board(lab, root, 2.12, 0.6, (c, w, h, text = '') => {
    c.fillStyle = '#fffdf6'; c.beginPath(); c.roundRect(3, 3, w - 6, h - 6, 36); c.fill();
    c.font = `800 ${text.length > 7 ? 86 : 98}px Pretendard, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#141b5d'; c.fillText(text, w / 2, h / 2 + 4);
  }, { x, y: 0.12, z: 2.08, px: 512 }));
  signs.forEach((q) => { q.mesh.rotation.x = -0.85; });
  const zones = VX.map((x) => proxy(THREE, root, 2.45, 1.7, 2.6, x, 0.6, 0.05));

  // 발전기 모형(끌어다 놓을 것)
  const SX = [-2.35, 0, 2.35], SZ = 3.25;
  const tray = P.box(root, 7.2, 0.16, 1.6, P.matte(0xa98a5e), 0, -0.55, SZ, 0.06); tray.receiveShadow = true;
  const tokens = GEN.map((gen, i) => {
    const obj = new THREE.Group(); root.add(obj);
    if (gen.key === 'pv') E.solar(obj, 0, 0, 0, 0.92, { tilt: 0.6 });
    if (gen.key === 'wind') E.turbine(obj, 0, 0, 0, 0.42, { spin: 0.4 });
    if (gen.key === 'tide') { P.box(obj, 1.45, 0.75, 0.3, P.matte(0x9fa7ab), 0, 0.38, -0.08, 0.04); U.turbineWheel(obj, 0, 0.4, 0.18, 0.33, 'z'); }
    shadows(obj);
    const grab = proxy(THREE, obj, 1.7, 1.8, 1.3, 0, 0.6, 0);
    const home = new THREE.Vector3(SX[i], -0.47, SZ);
    return { ...gen, obj, grab, home, done: false, sign: lab.sign(obj, 0, -0.05, 0.75, 0.3) };
  });

  let phase = 0, seen = [false, false, false], placed = [null, null, null], spin = 0;
  let demo = false;   // 자동 모드가 놓아 준 판은 아이가 고른 것으로 저장하지 않는다(처음부터 하면 다시 저장)
  const rows = () => [['햇빛 시간', ...SUN], ['바람(1초)', ...WIND], ['물 높이 차', ...TIDE]].map((r) => r.map((c, k) => (k && !seen[k - 1] ? '?' : c))).concat([['고른 발전', ...placed.map((p) => p || '?')]]);
  lab.frames.add((dt) => {
    if (reduced()) return;
    spin += dt;
    if (built.wind.visible) blades.forEach((b) => { b.rotation.z -= dt * 3.2; });
    if (built.tide.visible) wheel.rotation.z -= dt * 2.4;
  });
  const guideTap = () => { const i = seen.indexOf(false); hint({ from: () => new THREE.Vector3(VX[i], 0.7, 0.2), to: () => new THREE.Vector3(VX[i], 0.7, 0.2), far: 0, label: '톡 눌러 조사해요' }); };
  const guideDrag = () => { const t = tokens.find((q) => !q.done); if (!t) return; const i = placed.indexOf(null); hint({ from: () => t.obj.position.clone().setY(0.6), to: () => new THREE.Vector3(VX[i], 0.8, 0), far: 0.55, label: '마을로 끌어요' }); };
  function survey(i) {
    seen[i] = true; table(rows());
    if (seen.every(Boolean)) {
      phase = 1; step(1); tokens.forEach((t) => { t.obj.visible = true; t.sign.set(t.name); }); guideDrag();
      tip('조사 끝! 표를 보고, 발전기를 알맞은 마을로 끌어다 놓아요.');
    } else {
      guideTap(); tip(`${NAME[i]}: 햇빛 ${SUN[i]}, 바람 1초에 ${WIND[i]}, ${TIDE[i] === '바다 없음' ? '바다는 없어요' : `물 높이 차 ${TIDE[i]}`}. 다른 마을도 눌러요.`);
    }
  }
  function place(t, i) {
    t.done = true; placed[i] = t.name; hint(null); t.sign.set(''); t.obj.visible = false;
    built[t.key].visible = true; house[i].color.set(0xffd84d); house[i].visible = true;
    if (t.key === 'pv') sunG.visible = true;
    signs[i].set(`${NAME[i].slice(0, 3)} ${t.name}`); read(`v${i}`, t.name); table(rows()); if (!demo) opts.onRecord?.(rows());
    const why = { wind: '바람이 세게 부니 풍력!', pv: '햇빛이 가장 오래 비치니 태양광!', tide: '밀물과 썰물의 높이 차가 크니 조력!' }[t.key];
    if (tokens.every((q) => q.done)) { phase = 2; step(2); tip(`${why} 세 마을 모두 불이 켜졌어요. 지역의 날씨와 땅 모습에 알맞게 골라요.`); }
    else { tip(`${why} 불이 켜졌어요. 남은 발전기도 놓아요.`); guideDrag(); }
  }
  dragger(el, lab, {
    pick: (ray) => { if (phase !== 0) return null; let best = -1, bd = Infinity; zones.forEach((z, i) => { const q = ray.intersectObject(z)[0]; if (q && q.distance < bd) { bd = q.distance; best = i; } }); return best < 0 ? null : { i: best }; },
    move: () => {},
    up: (hh) => { if (!seen[hh.i]) survey(hh.i); },
  });
  carry(el, lab, {
    items: tokens, plane: 'floor', lift: 0.9,
    can: (t) => phase === 1 && !t.done,
    down: (t) => { hint(null); t.sign.set(''); },
    move: (t, p) => { p.x = Math.max(-3.4, Math.min(3.4, p.x)); p.z = Math.max(-1.0, Math.min(3.4, p.z)); },
    up: (t, p) => {
      const i = p.z > 2.0 ? -1 : p.x < -1.3 ? 0 : p.x > 1.3 ? 2 : 1;
      if (i >= 0 && i === t.fit) { place(t, i); return; }
      glide(lab, t.obj, t.home, 0.45, null, 0.5); t.sign.set(t.name); guideDrag();
      tip(i < 0 ? '마을 위까지 끌어다 놓아요.' : WHY[t.key][i]);
    },
  });
  function reset() {
    lab.clear(); phase = 0; seen = [false, false, false]; placed = [null, null, null]; demo = false;
    tokens.forEach((t) => { t.done = false; t.obj.visible = false; t.obj.position.copy(t.home); t.sign.set(''); });
    Object.values(built).forEach((g) => { g.visible = false; }); sunG.visible = false;
    house.forEach((m) => { m.visible = false; });
    signs.forEach((s, i) => { s.set(NAME[i]); read(`v${i}`, '?'); });
    step(0); table([]); hint(null); guideTap();
    tip('마을마다 알맞은 발전 방식이 달라요. 먼저 마을을 톡 눌러 조사해요.');
  }
  onActs(lab, el, { reset });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    reset(); demo = true;
    try {
      ctl.say('먼저 세 마을을 차례로 조사해요.');
      await ctl.wait(1500);
      for (const i of [0, 1, 2]) { survey(i); hint(null); await ctl.wait(2500); }
      for (const t of [...tokens].sort((a, b) => a.fit - b.fit)) {
        await ctl.wait(1500);
        hint(null); t.sign.set('');
        const a = t.obj.position.clone(), b = new THREE.Vector3(VX[t.fit], 0.9, 0);
        ctl.say(`표를 보고 ${t.name} 발전기를 ${NAME[t.fit]} 마을에 놓아요.`);
        await ctl.tween(1500, (u) => t.obj.position.lerpVectors(a, b, u));
        place(t, t.fit); hint(null);
        await ctl.wait(2500);
      }
    } finally {
      // 옮기다 멈춘 발전기는 제자리로
      if (phase === 1) { tokens.forEach((t) => { if (!t.done) { t.obj.position.copy(t.home); t.sign.set(t.name); } }); guideDrag(); }
      else if (phase === 0 && seen.some(Boolean)) guideTap();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return seen.some(Boolean) ? rows() : []; }, pause() {}, dispose: lab.dispose };
}
