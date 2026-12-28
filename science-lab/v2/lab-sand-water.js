// 5-2 날씨와 우리 생활 02 — 모래와 물을 데우면 어느 쪽 공기가 먼저 따뜻해질까요?
// 전등 단추를 꾹 눌러 데우고 온도를 잰 뒤, 향을 두 그릇 사이로 끌어 연기가 가는 쪽을 본다. (온도는 교재 표의 값)
import { openS523, onActs, need, holdButton, carry, glide, proxy, shadows, deskMat, reduced } from './lab-s523-common.js';
import { autoRun } from './auto-run.js';

const X = { sand: -1.45, water: 1.45 }, T0 = 20, T1 = { sand: 34, water: 25 }, SEC = 4;

export async function mountSandWater(el, opts = {}) {
  const lab = await openS523(el, {
    name: 'sandwater', aria: '모래 그릇과 물 그릇 가운데 위에 전등이 있어요. 전등을 켜고 향을 두 그릇 사이에 놓아요.',
    steps: ['예상하기', '데우기', '향 연기 보기'],
    choices: '<button type="button" class="btn" data-guess="모래">모래가<br>먼저</button><button type="button" class="btn" data-guess="물">물이<br>먼저</button><button type="button" class="btn" data-guess="똑같이">둘이<br>똑같이</button>',
    cells: [['sand', '모래 온도'], ['water', '물 온도']],
    buttons: '<button type="button" class="btn primary hold" data-act="lamp" disabled>전등 켜기 (꾹 눌러요)</button><span class="mg-pair" data-pair hidden><button type="button" class="btn" data-act="to-sand">연기가 모래 쪽으로</button><button type="button" class="btn" data-act="to-water">연기가 물 쪽으로</button></span><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['구분', '모래 그릇', '물 그릇'],
  });
  if (!lab) return {};
  const { THREE, P, W, stage, read, tip, table, step, hint } = lab;
  const root = stage.root;
  stage.setView({ theta: 0, phi: 1.08, frame: [[-2.7, -0.1, -1.6], [2.7, 3.45, 1.8]] });
  deskMat(lab, root, 7.0, 4.4, { z: 0.1 });

  function tray(x, sand) {
    const t = P.grp(root, x, 0, 0);
    P.box(t, 2.3, 0.1, 1.7, P.paint(0xe9e4d8), 0, 0.05, 0, 0.04);
    for (const s of [-1, 1]) { P.box(t, 2.3, 0.55, 0.09, P.glass(0xcfe9f5, 0.32), 0, 0.37, s * 0.83, 0.03); P.box(t, 0.09, 0.55, 1.6, P.glass(0xcfe9f5, 0.32), s * 1.11, 0.37, 0, 0.03); }
    if (sand) {
      P.box(t, 2.1, 0.34, 1.54, P.matte(0xd9b36f), 0, 0.27, 0, 0.04);
      for (let i = 0; i < 240; i++) W.ball(t, (W.seed(i) - 0.5) * 2, 0.45, (W.seed(i + 4) - 0.5) * 1.45, 0.028, 0.018, 0.028, P.matte([0xc69a55, 0xeacb8c, 0xb98a48][i % 3]));
    } else {
      const w = P.box(t, 2.1, 0.34, 1.54, new THREE.MeshPhysicalMaterial({ color: 0x4fabd9, transparent: true, opacity: 0.8, roughness: 0.1, clearcoat: 1 }), 0, 0.27, 0, 0.02); w.userData.noShadow = true;
    }
    shadows(t);
    return t;
  }
  tray(X.sand, true); tray(X.water, false);

  // 온도계: 빨간 기둥이 온도만큼 올라간다
  function thermo(x) {
    const g = P.grp(root, x, 0.34, 0.35); g.scale.setScalar(1.22);
    P.box(g, 0.42, 1.75, 0.09, P.paint(0xfdf6dc), 0, 0.95, 0, 0.04);
    P.cyl(g, 0.065, 0.065, 1.45, P.glass(0xdfeff6, 0.6), 0, 1.02, 0.08, 20);
    W.ball(g, 0, 0.26, 0.08, 0.11, 0.12, 0.09, P.paint(0xd23b2f));
    const col = P.cyl(g, 0.04, 0.04, 1, P.paint(0xd23b2f), 0, 0.5, 0.11, 12);
    for (let v = 0; v <= 40; v += 5) P.box(g, v % 10 ? 0.07 : 0.12, 0.016, 0.01, P.matte(0x2a3646), 0.13, 0.34 + v * 0.033, 0.05, 0.002);
    shadows(g);
    return (v) => { const h = v * 0.033; col.scale.y = h; col.position.y = 0.3 + h / 2; };
  }
  const th = { sand: thermo(X.sand - 0.5), water: thermo(X.water + 0.5) };
  lab.sign(root, X.sand + 0.25, 0.22, 1.05, 0.34).set('모래');
  lab.sign(root, X.water - 0.25, 0.22, 1.05, 0.34).set('물');

  // 전등
  const lamp = P.grp(root, 0, 0, -1.35);
  P.cyl(lamp, 0.45, 0.52, 0.14, P.paint(0x2f6b4a), 0, 0.07, 0);
  P.tube(lamp, [[0, 0.1, 0], [0, 2.0, -0.05], [0, 2.95, 0.45], [0, 2.95, 1.05]], 0.065, P.metal());
  const head = P.grp(lamp, 0, 2.76, 1.3);
  P.lathe(head, [[0.14, 0.38], [0.27, 0.3], [0.66, -0.16], [0.62, -0.18], [0.23, 0.27], [0.1, 0.32]], P.paint(0x2f6b4a, { side: THREE.DoubleSide }), 0, 0, 0);
  const bulbM = new THREE.MeshBasicMaterial({ color: 0x8d8a78, toneMapped: false });
  W.ball(head, 0, 0.02, 0, 0.23, 0.23, 0.23, bulbM);
  shadows(lamp);
  const coneM = new THREE.MeshBasicMaterial({ color: 0xffd84d, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 2.0, 2.25, 48, 1, true), coneM); cone.position.set(0, 1.55, -0.05); cone.userData.noShadow = true; cone.userData.noFrame = true; cone.visible = false; cone.renderOrder = 6; root.add(cone);
  const light = new THREE.PointLight(0xffc95a, 0, 7, 1.4); light.position.set(0, 2.5, -0.1); root.add(light);

  // 향
  const inc = new THREE.Group(); root.add(inc);
  const HOME = new THREE.Vector3(0, 0.02, 1.55), SPOT = new THREE.Vector3(0, 0.02, 0.35);
  P.cyl(inc, 0.24, 0.28, 0.12, P.paint(0x7b3446), 0, 0.06, 0);
  P.line(inc, [0, 0.1, 0], [0, 1.05, 0], P.matte(0x6b4a2f), 0.03);
  W.ball(inc, 0, 1.08, 0, 0.055, 0.07, 0.055, new THREE.MeshBasicMaterial({ color: 0xff6a2a, toneMapped: false }));
  shadows(inc);
  const incGrab = proxy(THREE, inc, 1.0, 1.5, 0.9, 0, 0.6, 0);
  const incSign = lab.sign(inc, 0, 1.45, 0, 0.3);
  const ring = P.torus(root, 0.34, 0.035, new THREE.MeshBasicMaterial({ color: 0x243184, toneMapped: false }), SPOT.x, 0.03, SPOT.z); ring.rotation.x = Math.PI / 2; ring.userData.noShadow = true;

  // 연기: 향에서 모래 쪽으로 흐르다 모래 위에서 올라간다
  const smoke = P.grp(root);
  const path = new THREE.CatmullRomCurve3([[0, 1.12, 0.35], [-0.08, 1.45, 0.38], [-0.5, 1.6, 0.42], [-1.0, 1.72, 0.45], [-1.35, 2.15, 0.45], [-1.45, 2.75, 0.4]].map((q) => new THREE.Vector3(...q)));
  const puffs = Array.from({ length: 22 }, (_, i) => W.cloud(smoke, 0, 0, 0, 0.5, 0, 0x8a98a2));
  puffs.forEach((m) => { m.userData.noFrame = true; });
  let flow = 0;
  const drawSmoke = () => {
    puffs.forEach((m, i) => {
      const u = (i / puffs.length + flow) % 1;
      path.getPoint(u, m.position); m.scale.setScalar(0.45 + u * 0.9);
      m.material.opacity = smoke.visible ? 0.6 * Math.min(1, u * 8) * (1 - u * 0.8) : 0;
    });
  };
  const wind = P.grp(root);
  { const m = new THREE.MeshBasicMaterial({ color: 0x243184, toneMapped: false }); P.line(wind, [1.1, 0.95, 1.0], [-0.8, 0.95, 1.0], m, 0.06); const tipc = P.mesh(wind, new THREE.ConeGeometry(0.19, 0.42, 24), m, -0.98, 0.95, 1.0); tipc.rotation.z = Math.PI / 2; }
  wind.traverse((o) => { o.userData.noShadow = true; o.userData.noFrame = true; });
  const windSign = lab.sign(wind, 0.15, 1.3, 1.0, 0.3);
  const low = lab.sign(root, X.sand, 3.05, 0.2, 0.34), high = lab.sign(root, X.water, 2.55, 0.2, 0.34);

  let phase = 0, guess = '', u = 0, holding = false, saw = false, placed = false;
  const val = (k) => Math.round(T0 + (T1[k] - T0) * u);
  const rows = () => [['처음 온도', `${T0} ℃`, `${T0} ℃`], ['5분 뒤 온도', u >= 1 ? `${T1.sand} ℃` : '?', u >= 1 ? `${T1.water} ℃` : '?'], ['향 연기', saw ? '이쪽으로 와요' : '?', saw ? '안 와요' : '?']];
  const clockSign = lab.sign(root, 1.3, 3.25, -0.6, 0.3);
  const draw = () => {
    for (const k of ['sand', 'water']) { th[k](T0 + (T1[k] - T0) * u); read(k, `${val(k)} ℃`); }
    el.dataset.u = u.toFixed(2);
  };
  function lampOn(on) {
    cone.visible = on; bulbM.color.set(on ? 0xfff2a8 : 0x8d8a78); light.intensity = on ? 5 : 0;
  }
  function heated() {
    holding = false; lampOn(false); phase = 2; step(2); table(rows()); opts.onRecord?.(rows()); need(el, null);
    el.querySelector('[data-act="lamp"]').hidden = true; incSign.set('향'); ring.visible = true; guideInc();
    tip(`5분 뒤 모래는 34 ℃, 물은 25 ℃! 선생님이 불을 붙여 준 향을 두 그릇 사이로 끌어요.`);
  }
  lab.frames.add((dt) => {
    if (holding && phase === 1) {
      u = Math.min(1, u + dt / SEC); clockSign.set(`${Math.floor(u * 5 + 1e-6)}분`); draw();
      if (u >= 1) heated();
    }
    if (smoke.visible) { if (!reduced()) flow = (flow + dt * 0.16) % 1; drawSmoke(); }
  });
  const guideInc = () => hint({ from: () => inc.position.clone().setY(0.9), to: () => SPOT.clone().setY(0.9), far: 0.8, label: '사이에 놓아요' });

  function choose(v) {
    guess = v; phase = 1; step(1); table(rows());
    const b = el.querySelector('[data-act="lamp"]'); b.disabled = false; need(el, '[data-act="lamp"]');
    tip('처음 온도는 둘 다 20 ℃예요. 「전등 켜기」를 꾹 눌러 5분 동안 데워요.');
  }
  function place() {
    placed = true; hint(null); incSign.set(''); ring.visible = false; glide(lab, inc, SPOT, 0.3);
    smoke.visible = true; drawSmoke(); el.querySelector('[data-pair]').hidden = false;
    tip('연기가 어느 쪽으로 움직이는지 잘 보고 눌러요.');
  }
  function answer(side) {
    if (!placed || saw) return;
    if (side !== 'sand') { tip('다시 잘 봐요. 연기의 끝이 어느 그릇 위로 가나요?'); return; }
    saw = true; phase = 3; step(3); table(rows()); opts.onRecord?.(rows()); el.querySelector('[data-pair]').hidden = true;
    wind.visible = true; windSign.set('바람'); low.set('저기압'); high.set('고기압');
    tip(`모래 위 공기가 더 따뜻해 저기압, 물 위는 고기압! 바람은 물에서 모래 쪽으로 불어요. (내 예상: ${guess === 'skip' ? '—' : guess === '똑같이' ? '똑같이' : `${guess}${guess === '물' ? '이' : '가'} 먼저`})`);
  }
  holdButton(lab, el.querySelector('[data-act="lamp"]'), () => { if (phase !== 1) return; holding = true; lampOn(true); need(el, null); tip('데우는 중이에요. 온도계를 봐요.'); }, () => {
    if (!holding) return; holding = false; lampOn(false); if (u < 1) { need(el, '[data-act="lamp"]'); tip('아직 5분이 안 됐어요. 다시 꾹 눌러요.'); }
  });
  carry(el, lab, {
    items: [{ obj: inc, grab: incGrab }], plane: 'floor', lift: 0.3,
    can: () => phase === 2 && !placed,
    down: () => { hint(null); incSign.set(''); },
    move: (it, p) => { p.x = Math.max(-2.3, Math.min(2.3, p.x)); p.z = Math.max(-0.2, Math.min(1.9, p.z)); },
    up: (it, p) => {
      if (Math.abs(p.x) < 0.8 && p.z < 1.15) place();
      else { glide(lab, inc, HOME, 0.4); incSign.set('향'); guideInc(); tip('두 그릇 사이, 파란 동그라미까지 끌어요.'); }
    },
  });
  function reset() {
    lab.clear(); phase = 0; guess = ''; u = 0; holding = false; saw = false; placed = false;
    lampOn(false); inc.position.copy(HOME); incSign.set(''); ring.visible = false; smoke.visible = false; drawSmoke(); wind.visible = false; windSign.set(''); low.set(''); high.set(''); clockSign.set('');
    const b = el.querySelector('[data-act="lamp"]'); b.hidden = false; b.disabled = true; el.querySelector('[data-pair]').hidden = true;
    step(0); table([]); hint(null); need(el, null); draw();
    tip('전등으로 똑같이 데우면, 모래와 물 가운데 어느 것이 먼저 따뜻해질까요?');
  }
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), 'to-sand': () => answer('sand'), 'to-water': () => answer('water'), reset });
  reset();

  const auto = autoRun(el, { say: tip, keep: '[data-guess], [data-act="to-sand"], [data-act="to-water"]', script: async (ctl) => {
    reset();
    try {
      ctl.say('어느 것이 먼저 따뜻해질까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      await ctl.wait(2000);
      lampOn(true); need(el, null); ctl.say('전등을 켜고 데워요. 온도계를 봐요.');
      await ctl.tween(5000, (k) => { if (phase !== 1) return; u = k; clockSign.set(`${Math.floor(u * 5 + 1e-6)}분`); draw(); });
      if (phase === 1) heated();
      await ctl.wait(2500);
      hint(null); incSign.set('');
      inc.position.y = 0.3;
      const a = inc.position.clone(), b = SPOT.clone().setY(0.3);
      await ctl.tween(1400, (k) => inc.position.lerpVectors(a, b, k));
      place();
      ctl.say('연기가 어느 쪽으로 가는지 보고 눌러 봐요.');
      await ctl.until(() => saw, 5000);
      if (!saw) { ctl.say('연기가 모래 쪽으로 가요. 자동 보기가 눌러요.'); await ctl.wait(1500); answer('sand'); }
    } finally {
      if (phase === 1) { lampOn(false); if (guess) need(el, '[data-act="lamp"]'); }
      if (phase === 2 && !placed) { inc.position.copy(HOME); incSign.set('향'); guideInc(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return phase ? rows() : []; }, pause() { holding = false; lampOn(false); }, dispose: lab.dispose };
}
