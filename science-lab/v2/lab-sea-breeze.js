// 5-2 날씨와 우리 생활 02 — 바닷가의 낮 바람과 밤 바람
// 해(달)를 끌어 시각을 바꾸면 육지와 바다의 기온이 바뀐다. 바람 방향을 골라 손수건이 날리는 쪽을 본다. (기온은 교재 그래프의 값)
import { openS523, onActs, need, carry, glide, proxy, shadows, reduced } from './lab-s523-common.js';
import { autoRun } from './auto-run.js';
import { board } from './lab-s42-common.js';

const T = [6, 9, 12, 15, 18, 21, 24], LAND = [19, 23, 27, 29, 24, 20, 19], SEA = [21, 21.5, 22, 23, 23, 22.5, 22];
const PX = (i) => -2.9 + (i * 5.8) / 6, PY = (i) => 1.85 + 1.25 * Math.sin((Math.PI * (i + 0.6)) / 7.2), SZ = -1.25;
const isDay = (i) => T[i] <= 18;   // 해를 그릴지 달을 그릴지
// 「낮 바람」으로 적는 시각. 6시는 해가 있어도 아직 밤바람(육풍)이라 뺀다
const isNoon = (i) => T[i] >= 9 && T[i] <= 18;
// in: 바다 → 육지(해풍), out: 육지 → 바다(육풍)
const windOf = (i) => (LAND[i] > SEA[i] ? 'in' : 'out');
const SKY = ['#dbeefb', '#cbe9fb', '#bfe3fb', '#c6e6f8', '#f4dcc0', '#5c6a94', '#3d486f'];

export async function mountSeaBreeze(el, opts = {}) {
  const lab = await openS523(el, {
    name: 'seabreeze', aria: '왼쪽은 육지, 오른쪽은 바다인 바닷가. 하늘의 해를 옆으로 끌어 시각을 바꿔요.',
    steps: ['예상하기', '낮 바람', '밤 바람'],
    choices: '<button type="button" class="btn" data-guess="바다에서 육지로">낮에는<br>바다→육지</button><button type="button" class="btn" data-guess="육지에서 바다로">낮에는<br>육지→바다</button>',
    cells: [['land', '육지 기온'], ['sea', '바다 기온']],
    buttons: '<span class="mg-pair" data-pair><button type="button" class="btn" data-act="in" disabled>바다 → 육지</button><button type="button" class="btn" data-act="out" disabled>육지 → 바다</button></span><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['시각', '육지', '바다', '바람'],
  });
  if (!lab) return {};
  const { THREE, P, W, stage, read, tip, table, step, hint } = lab;
  const A = await import('../tools/textbook-3d/parts-land.js');
  const root = stage.root, sceneObj = root.parent;
  const oldBg = sceneObj.background;
  stage.setView({ theta: 0, phi: 1.22, frame: [[-3.55, -0.2, -1.4], [3.55, 3.55, 1.7]] });

  const world = P.grp(root);
  A.land(world, {
    w: 8.4, d: 3.8, n: 130, base: -0.7,
    h: (x, z) => (x < -0.05 ? 0.22 + 0.04 * A.fbm(x * 2, z * 2) : Math.max(-0.35, 0.22 - (x + 0.05) * 0.8)),
    water: (x) => (x > -0.1 ? 0.1 : -9),
    color: (x, z) => (x > -1.5 + 0.18 * Math.sin(z * 3) ? 0xe6cb97 : 0x86ad58),
  });
  A.house(world, -3.0, 0.22, -0.35, 0.95);
  A.tree(world, -2.0, 0.22, -0.95, 0.85, 1); A.tree(world, -3.8, 0.22, 0.55, 0.75);
  for (let i = 0; i < 9; i++) A.pebble(world, -1.2 + 0.9 * W.seed(i), 0.25, -1.4 + 2.9 * W.seed(i + 5), 0.05 + 0.03 * W.seed(i + 2));
  const waves = P.grp(world);
  for (let i = 0; i < 18; i++) { const x = 0.45 + 3.3 * W.seed(i + 3), z = -1.6 + 3.2 * W.seed(i + 8); P.tube(waves, [[x - 0.2, 0.115, z], [x, 0.17, z], [x + 0.2, 0.115, z]], 0.022, P.matte(0xe4f5fc), { n: 12 }); }
  shadows(world);

  // 손수건을 매단 막대
  const pole = P.grp(root, -0.6, 0.22, 0.95);
  P.cyl(pole, 0.035, 0.045, 1.55, P.paint(0x7a5638), 0, 0.77, 0);
  W.ball(pole, 0, 1.58, 0, 0.07, 0.07, 0.07, P.paint(0xd9a441));
  const CW = 1.05, CH = 0.7;
  const geo = new THREE.PlaneGeometry(CW, CH, 16, 6);
  const base = Float32Array.from(geo.attributes.position.array);
  const cloth = new THREE.Mesh(geo, P.matte(0xd9452f, { side: THREE.DoubleSide }));
  cloth.position.set(0, 1.45, 0); pole.add(cloth);
  // blow: -1 왼쪽(육지), 1 오른쪽(바다)
  let blow = 0, want = 0, time = 0;
  function shapeCloth() {
    const pos = geo.attributes.position, k = Math.abs(blow), dir = blow < 0 ? -1 : 1;
    for (let v = 0; v < pos.count; v++) {
      const u = base[v * 3] / CW + 0.5, y = base[v * 3 + 1];
      const flyX = dir * u * CW, hangX = u * 0.16;
      pos.setXYZ(v, hangX * (1 - k) + flyX * k, y - (1 - k) * u * 0.62 + k * 0.05 * Math.sin(u * 7 - time * 9) * u, (1 - k) * 0.05 * Math.sin(u * 9) + k * 0.13 * Math.sin(u * 8 - time * 9) * u);
    }
    pos.needsUpdate = true; geo.computeVertexNormals();
  }

  // 바람 화살표(고른 뒤에만)
  const arrows = P.grp(root);
  const am = new THREE.MeshBasicMaterial({ color: 0x243184, toneMapped: false });
  const flows = [[0, 0.95, 1.5], [0.34, 1.25, 0.3], [0.67, 0.8, 0.75]].map(([off, y, z]) => {
    const a = P.grp(arrows, 0, y, z);
    P.line(a, [-0.36, 0, 0], [0.2, 0, 0], am, 0.038);
    const c = P.mesh(a, new THREE.ConeGeometry(0.12, 0.28, 20), am, 0.3, 0, 0); c.rotation.z = -Math.PI / 2;
    return { a, off };
  });
  arrows.traverse((o) => { o.userData.noShadow = true; o.userData.noFrame = true; });
  let flowT = 0;
  function drawArrows() {
    for (const f of flows) {
      const u = (f.off + flowT) % 1, x = -2.0 + 4.0 * u;
      f.a.position.x = want < 0 ? -x : x; f.a.rotation.y = want < 0 ? Math.PI : 0;
    }
  }

  // 해와 달의 길
  const marks = P.grp(root);
  T.forEach((h, i) => { W.ball(marks, PX(i), PY(i), SZ, 0.055, 0.055, 0.055, new THREE.MeshBasicMaterial({ color: 0x8793b8, toneMapped: false })); });
  marks.traverse((o) => { o.userData.noShadow = true; });
  // 시각 눈금 글자(낮 하늘에는 남색, 밤 하늘에는 흰색)
  const inks = ['#243184', '#ffffff'].map((color) => {
    const g = P.grp(root);
    [0, 2, 4, 6].forEach((i) => { board(lab, g, 0.82, 0.36, (c, w, h) => { c.font = '800 96px Pretendard, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(`${T[i]}시`, w / 2, h / 2 + 4); }, { x: PX(i), y: PY(i) - 0.34, z: SZ }); });
    return g;
  });
  const ball = new THREE.Group(); root.add(ball);
  const sunG = P.grp(ball), moonG = P.grp(ball);
  const flat = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
  W.ball(sunG, 0, 0, 0, 0.3, 0.3, 0.3, flat(0xffbe2e));
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; P.line(sunG, [Math.cos(a) * 0.38, Math.sin(a) * 0.38, 0], [Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0], flat(0xffa91f), 0.024); }
  { const sh = new THREE.Shape(); sh.absarc(0, 0, 0.36, -Math.PI / 2, Math.PI / 2, false); sh.bezierCurveTo(0.27, 0.2, 0.27, -0.2, 0, -0.36); const m = P.mesh(moonG, new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false, curveSegments: 40 }), flat(0xffe27a), -0.08, 0, 0); m.rotation.z = 0.35; }
  ball.traverse((o) => { o.userData.noShadow = true; });
  const grab = proxy(THREE, ball, 1.5, 1.5, 0.6, 0, 0, 0);
  const timeSign = lab.sign(ball, 0, 0.72, 0, 0.3);

  const landSign = lab.sign(root, -2.1, -0.12, 1.95, 0.34), seaSign = lab.sign(root, 2.1, -0.12, 1.95, 0.34);
  const windSign = lab.sign(root, 0.75, 0.55, 1.5, 0.34);

  let phase = 0, guess = '', at = 1, done = new Map();
  const rows = () => [...done.keys()].sort((a, b) => a - b).map((i) => [`${T[i]}시`, `${LAND[i]} ℃`, `${SEA[i]} ℃`, windOf(i) === 'in' ? '바다→육지(해풍)' : '육지→바다(육풍)']);
  const buttons = () => el.querySelectorAll('[data-act="in"], [data-act="out"]');
  function calm() { want = 0; arrows.visible = false; windSign.set(''); }
  function show(i) {
    at = i;
    sceneObj.background = new THREE.Color(SKY[i]);
    sunG.visible = isDay(i); moonG.visible = !isDay(i);
    inks[0].visible = isDay(i); inks[1].visible = !isDay(i);
    timeSign.set(`${T[i]}시`);
    landSign.set(`육지 ${LAND[i]} ℃`); seaSign.set(`바다 ${SEA[i]} ℃`);
    read('land', `${LAND[i]} ℃`); read('sea', `${SEA[i]} ℃`);
    el.dataset.time = String(T[i]);
  }
  function blowWind(i) {
    want = windOf(i) === 'in' ? -1 : 1; arrows.visible = true; drawArrows();
    windSign.set(want < 0 ? '해풍' : '육풍');
    if (reduced()) { blow = want; shapeCloth(); }
  }
  lab.frames.add((dt) => {
    time += dt;
    if (!reduced()) {
      blow += (want - blow) * Math.min(1, dt * 5);
      if (want) { flowT = (flowT + dt * 0.28) % 1; drawArrows(); }
    } else blow = want;
    shapeCloth();
  });

  const guideTo = (i) => hint({ from: () => ball, to: () => new THREE.Vector3(PX(i), PY(i), SZ), far: 0.8, label: i < 5 ? '해를 옆으로 끌어요' : '밤까지 끌어요' });
  function arrive() {
    if (done.has(at)) { blowWind(at); buttons().forEach((b) => { b.disabled = true; }); need(el, null); tip(`${T[at]}시 바람은 이미 적었어요. 다른 시각으로 끌어 봐요.`); return; }
    if (phase === 1 && !isNoon(at)) { tip(at === 0 ? '6시는 이른 아침이라 아직 밤바람이 남아 있어요. 9시부터 18시 사이로 끌어요.' : '먼저 낮 바람을 알아봐요. 해를 낮 시각으로 끌어요.'); buttons().forEach((b) => { b.disabled = true; }); guideTo(3); return; }
    if (phase === 2 && isDay(at)) { tip('이번에는 밤이에요. 21시나 24시로 끌어요.'); buttons().forEach((b) => { b.disabled = true; }); guideTo(6); return; }
    buttons().forEach((b) => { b.disabled = false; });
    tip(`${T[at]}시! 두 기온을 견주어, 바람이 부는 방향을 골라요.`);
  }
  function choose(v) {
    guess = v; phase = 1; step(1); guideTo(3);
    tip('하늘의 해를 옆으로 끌어 15시에 놓아 봐요.');
  }
  function answer(dir) {
    if (!phase || done.has(at)) return;
    if (dir !== windOf(at)) {
      const hot = LAND[at] > SEA[at] ? '육지' : '바다';
      tip(`다시 생각해요. 더 따뜻한 ${hot} 쪽이 저기압이에요. 바람은 고기압에서 저기압으로 불어요.`); return;
    }
    done.set(at, true); blowWind(at); table(rows()); opts.onRecord?.(rows()); hint(null); need(el, null);
    buttons().forEach((b) => { b.disabled = true; });
    const why = windOf(at) === 'in' ? '육지가 더 따뜻해 바다에서 육지로 불어요(해풍).' : '바다가 더 따뜻해 육지에서 바다로 불어요(육풍).';
    if (phase === 1) { phase = 2; step(2); tip(`손수건 방향을 봐요! ${why} 이제 밤 시각으로 끌어요.`); guideTo(6); }
    else if (phase === 2) { phase = 3; step(3); tip(`${why} 낮과 밤의 바람 방향이 반대예요! (내 예상: ${guess === 'skip' ? '—' : `낮에는 ${guess}`})`); }
    else tip(why);
  }
  const nearest = (p) => { let best = 0; for (let i = 1; i < T.length; i++) if (Math.abs(p.x - PX(i)) < Math.abs(p.x - PX(best))) best = i; return best; };
  carry(el, lab, {
    items: [{ obj: ball, grab }], plane: 'wall', z: SZ,
    can: () => phase >= 1,
    down: () => { hint(null); calm(); buttons().forEach((b) => { b.disabled = true; }); },
    move: (it, p) => {
      p.x = Math.max(PX(0), Math.min(PX(6), p.x));
      const f = ((p.x - PX(0)) / 5.8) * 6, k = Math.min(5, Math.floor(f));
      p.y = PY(k) + (PY(k + 1) - PY(k)) * (f - k);
      const i = nearest(p); if (i !== at) show(i);
    },
    up: (it, p) => { const i = nearest(p); show(i); glide(lab, ball, new THREE.Vector3(PX(i), PY(i), SZ), 0.2); arrive(); },
  });

  function reset() {
    lab.clear(); phase = 0; guess = ''; done = new Map(); blow = 0; calm(); shapeCloth();
    ball.position.set(PX(1), PY(1), SZ); show(1);
    step(0); table([]); hint(null); need(el, null); buttons().forEach((b) => { b.disabled = true; });
    tip('바닷가에서 낮에는 바람이 어느 쪽으로 불까요?');
  }
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), in: () => answer('in'), out: () => answer('out'), reset });
  reset();

  const auto = autoRun(el, { say: tip, keep: '[data-guess], [data-act="in"], [data-act="out"]', script: async (ctl) => {
    reset();
    let moving = -1;   // 해를 옮기는 중이면 가려는 시각
    const drop = (i) => { moving = -1; ball.position.set(PX(i), PY(i), SZ); show(i); arrive(); };
    try {
      ctl.say('낮에는 바람이 어느 쪽으로 불까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      await ctl.wait(1200);
      for (const i of [3, 6]) {
        const f0 = at;
        moving = i; hint(null); calm(); buttons().forEach((b) => { b.disabled = true; });
        ctl.say(i < 5 ? '해를 15시로 옮겨요.' : '밤 24시까지 옮겨요.');
        await ctl.tween(1800, (u) => {
          const f = f0 + (i - f0) * u, k = Math.max(0, Math.min(5, Math.floor(f)));
          ball.position.set(PX(f), PY(k) + (PY(k + 1) - PY(k)) * (f - k), SZ);
          if (Math.round(f) !== at) show(Math.round(f));
        });
        drop(i); hint(null);
        await ctl.until(() => done.has(i), 5000);
        if (!done.has(i)) {
          ctl.say(windOf(i) === 'in' ? '육지가 더 따뜻해요. 자동 보기가 「바다 → 육지」를 눌러요.' : '바다가 더 따뜻해요. 자동 보기가 「육지 → 바다」를 눌러요.');
          await ctl.wait(2200);
          answer(windOf(i));
        }
        hint(null);
        await ctl.wait(4000);
      }
    } finally {
      if (moving >= 0 && phase) drop(at);
      else if (phase === 1 || phase === 2) guideTo(phase === 1 ? 3 : 6);
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows(); }, pause() {}, dispose: () => { sceneObj.background = oldBg; lab.dispose(); } };
}
