// 6-1 「식물의 구조와 기능」 01 — 줄기에서 물은 어디로 올라갈까요?
// 흰 백합과 셀러리를 붉은 색소 물에 꽂고, 해를 끌어 시간을 보낸 뒤, 줄기를 가로·세로로 잘라 본다.
import { dragger, onFloor, onWall, proxy, shadows, deskMat, clamp } from './lab-mag-common.js';
import { open613, onChoose, choice, AGAIN, rod, reduced } from './lab-s613-common.js';
import { autoRun } from './auto-run.js';

const PI = Math.PI;
const PLANT = [['lily', '백합'], ['celery', '셀러리']];
const BX = { lily: -1.1, celery: 1.1 };
const SEG = { lily: -0.72, celery: 1.02 };
const ANSWER = [['dot', '붉은 점'], ['line', '붉은 선'], ['all', '모두 붉은색']];

export async function mountStemDye(el, opts = {}) {
  const lab = await open613(el, {
    name: 'stemdye', aria: '붉은 색소 물에 백합과 셀러리를 꽂고 줄기를 잘라 보는 실험. 화면의 물체를 끌어요.',
    steps: ['예상하기', '물들이기', '잘라 보기'],
    choices: choice('붉은 점이 보여요', '붉은 점이<br>보여요') + choice('겉만 붉어요', '겉만<br>붉어요') + choice('속까지 다 붉어요', '속까지<br>다 붉어요'),
    cells: [['cross', '가로로 자른 면'], ['long', '세로로 자른 면']],
    buttons: ANSWER.map(([k, t]) => `<button type="button" class="btn" data-act="a-${k}" hidden>${t}</button>`).join('') + AGAIN,
    head: ['식물', '가로로 자른 면', '세로로 자른 면'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [B, WA, L] = await Promise.all([import('../tools/textbook-3d/parts-s61-u03.js'), import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-life.js')]);
  const root = stage.root;
  deskMat(lab, root, 6.4, 4.6);

  const VIEW = {
    soak: { theta: 0, phi: 1.04, frame: [[-2.35, 0, -0.5], [2.35, 3.9, 1.6]] },
    cut: { theta: 0, phi: 0.9, frame: [[-2.45, 0, -0.7], [1.9, 1.75, 1.0]] },
  };

  // ── 비커와 붉은 색소 물
  const gSoak = new THREE.Group(); root.add(gSoak);
  for (const [k] of PLANT) {
    const g = P.grp(gSoak, BX[k], 0, 0);
    WA.beaker(g, 0, 0, 0, { r: 0.62, h: 1.5, spout: false });
    B.liquid(g, 0, 0, 0.57, 0.92, 0xd3213a, 0.5);
    shadows(g);
  }
  const dyeName = KIT.label('붉은 색소 물', { size: 0.26 }); dyeName.position.set(0, 2.05, 0); gSoak.add(dyeName);

  // ── 식물
  const WHITE = new THREE.Color(0xfdfbf6), PINK = new THREE.Color(0xf3a9b8);
  const petals = [], veins = [], creep = [];
  const redMat = P.matte(0xc62a40);
  function lily() {
    const g = new THREE.Group(); gSoak.add(g);
    P.tube(g, [[0, 0, 0], [0.02, 0.8, 0], [-0.02, 1.6, 0], [0, 2.25, 0]], 0.1, P.matte(0x8fb256));
    for (const x of [-0.055, 0.03, 0.075]) creep.push({ pts: [[x, 0, 0.09], [x + 0.015, 0.8, 0.097], [x - 0.02, 1.6, 0.097], [x, 2.22, 0.09]], g });
    B.blade(g, -0.12, 1.55, 0.05, 0.52, '#4f8c34', { rot: [0.2, 0.2, 1.15] });
    B.blade(g, 0.12, 1.82, 0.0, 0.48, '#4f8c34', { rot: [0.2, -0.2, -1.1] });
    const f = P.grp(g, 0, 2.3, 0); f.rotation.x = 0.85;
    P.cyl(f, 0.13, 0.08, 0.16, P.matte(0x9dbd62), 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const mat = B.petalMat(0xfdfbf6); petals.push(mat);
      const a = i * PI / 3 + 0.25;
      B.petal(f, 0.74, 0.36, 0.2, mat, { a, y: 0.05 + (i % 2) * 0.012, open: 0.95 });
      const v = P.grp(f, 0, 0.066 + (i % 2) * 0.012, 0); v.rotation.y = a; const q = P.grp(v); q.rotation.x = 0.95;
      const vein = P.tube(q, Array.from({ length: 6 }, (_, j) => [0, j / 5 * 0.56, 0.2 * (j / 5 * 0.76) ** 2 * 0.74 + 0.006]), 0.008, redMat.clone()); vein.material.transparent = true; veins.push(vein.material);
    }
    for (let i = 0; i < 5; i++) {
      const a = i * 1.3 + 0.4, tip = [Math.cos(a) * 0.17, 0.55, Math.sin(a) * 0.17];
      P.tube(f, [[0, 0.1, 0], [tip[0] * 0.5, 0.36, tip[2] * 0.5], tip], 0.012, P.matte(0xbcd27a));
      WA.ball(f, ...tip, 0.035, 0.06, 0.035, P.matte(0x9a5a1c));
    }
    return g;
  }
  function celery() {
    const g = new THREE.Group(); gSoak.add(g);
    const geo = new THREE.ExtrudeGeometry(B.celeryShape(0.26), { depth: 2.0, bevelEnabled: false, curveSegments: 40 }); geo.rotateX(-PI / 2); geo.translate(0, 0, 0.17);
    P.mesh(g, geo, P.matte(0xbcd68a));
    for (let i = 0; i < 6; i++) {
      const a = PI * (0.18 + 0.64 * i / 5), x = Math.cos(a) * 0.265, z = 0.17 - Math.sin(a) * 0.265;
      rod(THREE, g, [x, 0, z], [x, 2.0, z], 0.02, P.matte(0x92b657));
    }
    for (const x of [-0.13, -0.04, 0.05, 0.14]) creep.push({ pts: [[x, 0, 0.175 - 0.02], [x, 1.0, 0.155], [x, 1.98, 0.155]], g });
    for (const [x, h, a, s] of [[-0.12, 2.0, 0.55, 0.55], [0.05, 2.15, -0.05, 0.62], [0.16, 1.95, -0.65, 0.52]]) {
      P.tube(g, [[x * 0.6, 1.7, 0], [x, h, 0], [x * 2, h + 0.25, 0.02]], 0.045, P.matte(0x9fc166));
      B.blade(g, x * 2, h + 0.22, 0.02, s, '#6ea53c', { rot: [0.15, 0, a], wid: 1.25, stalk: false });
      B.blade(g, x * 2.4, h + 0.15, -0.05, s * 0.7, '#5d9433', { rot: [-0.1, 0.3, a * 2.1], wid: 1.3, stalk: false });
    }
    return g;
  }
  const plants = { lily: lily(), celery: celery() };
  for (const k in plants) {
    shadows(plants[k]);
    plants[k].userData.grab = proxy(THREE, plants[k], 1.0, 3.1, 0.9, 0, 1.55, 0);
    plants[k].traverse((o) => { o.userData.noFrame = true; });
  }
  // 줄기를 타고 올라가는 붉은 색
  const reds = creep.map(({ pts, g }) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 0.016, 8), redMat); m.userData.noFrame = true; m.userData.noShadow = true; g.add(m); return m;
  });
  const names = PLANT.map(([k, t]) => { const n = KIT.label(t, { size: 0.28 }); n.position.set(BX[k], 0.1, 1.55); gSoak.add(n); return n; });

  // ── 해(시간 보내기)
  const gSun = new THREE.Group(); gSoak.add(gSun);
  const flat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
  WA.ball(gSun, 0, 0, 0, 0.23, 0.23, 0.23, flat(0xffc12e));
  WA.ball(gSun, 0, 0, 0, 0.34, 0.34, 0.34, flat(0xffd964, { transparent: true, opacity: 0.32, depthWrite: false }));
  const sunGrab = proxy(THREE, gSun, 1.0, 1.0, 0.8);
  const sunAt = (t) => new THREE.Vector3(-1.75 + 3.5 * t, 3.2 + Math.sin(PI * t) * 0.4, -0.45);
  const arc = [];
  for (let i = 0; i < 26; i++) { const p = sunAt(i / 25); const d = WA.ball(gSoak, p.x, p.y, p.z, 0.022, 0.022, 0.022, flat(0xd9a520)); d.userData.noFrame = true; arc.push(d); }
  const sunName = KIT.label('몇 시간 뒤', { size: 0.24 }); sunName.position.set(0, 4.0, -0.45); gSoak.add(sunName);
  gSun.traverse((o) => { o.userData.noShadow = true; o.userData.noFrame = true; });

  // ── 자른 줄기
  const gCut = new THREE.Group(); root.add(gCut);
  const skin = P.matte(0x86ad52), flesh = P.matte(0xe4efc4, { side: THREE.DoubleSide }), H0 = 1.0, H1 = 0.55, R = 0.62;
  const stripe = (parent, x, z) => rod(THREE, parent, [x, 0.04, z], [x, H0 - 0.02, z], 0.03, P.matte(0xc62a40));
  function segment(kind) {
    const g = new THREE.Group(); g.position.x = SEG[kind]; gCut.add(g);
    const low = P.grp(g), top = P.grp(g, 0, H0, 0), long = P.grp(g);
    let front = null, back = null, face = null;
    if (kind === 'lily') {
      const half = (parent, from, h) => {
        const grp = P.grp(parent);
        P.mesh(grp, new THREE.CylinderGeometry(R, R, h, 48, 1, true, from, PI), skin, 0, h / 2, 0);
        const cap = P.mesh(grp, new THREE.CircleGeometry(R * 0.995, 48, from - PI / 2, PI), flesh, 0, h - 0.002, 0); cap.rotation.x = -PI / 2;
        return grp;
      };
      back = half(low, PI / 2, H0); front = half(low, -PI / 2, H0);
      for (const [a, b] of B.LILY_DOTS) P.cyl(b > 0.02 ? front : back, 0.052, 0.052, 0.02, P.matte(0xc62a40), a * R * 0.93, H0 + 0.006, b * R * 0.93, 24);
      face = P.grp(back);
      const wall = P.mesh(face, new THREE.PlaneGeometry(R * 2, H0), flesh, 0, H0 / 2, 0.004);
      wall.userData.noShadow = true;
      for (const x of [-0.42, -0.22, 0, 0.2, 0.4]) stripe(face, x, 0.02);
      P.cyl(top, R, R, H1, skin, 0, H1 / 2, 0); P.cyl(top, R * 0.93, R * 0.93, 0.02, flesh, 0, H1 + 0.001, 0);
    } else {
      const block = (parent, h) => {
        const geo = new THREE.ExtrudeGeometry(B.celeryShape(0.8), { depth: h, bevelEnabled: false, curveSegments: 48 }); geo.rotateX(-PI / 2); geo.translate(0, 0, 0.55);
        P.mesh(parent, geo, P.matte(0xcfe3a0));
        for (let i = 0; i < 13; i++) { const a = PI * (0.11 + 0.78 * i / 12); rod(THREE, parent, [Math.cos(a) * 0.8, 0, 0.55 - Math.sin(a) * 0.8], [Math.cos(a) * 0.8, h, 0.55 - Math.sin(a) * 0.8], 0.028, P.matte(0x8fb455)); }
      };
      front = P.grp(low); block(front, H0);
      for (let i = 0; i < 9; i++) { const a = PI * (0.14 + 0.72 * i / 8), r = 0.8 * 0.85; P.cyl(front, 0.055, 0.055, 0.02, P.matte(0xc62a40), Math.cos(a) * r, H0 + 0.006, 0.55 - Math.sin(a) * r, 24); }
      face = P.grp(long, 0, 0, 0);
      P.box(face, 1.25, H0, 0.16, P.matte(0xcfe3a0), 0, H0 / 2, 0, 0.03);
      const wall = P.mesh(face, new THREE.PlaneGeometry(1.13, H0 - 0.06), flesh, 0, H0 / 2, 0.083); wall.userData.noShadow = true;
      for (const x of [-0.44, -0.22, 0, 0.22, 0.44]) stripe(face, x, 0.095);
      block(top, H1);
    }
    shadows(g);
    g.traverse((o) => { o.userData.noFrame = true; });
    const grab = proxy(THREE, g, 1.7, 2.0, 1.6, 0, 0.9, 0);
    const name = KIT.label(kind === 'lily' ? '백합' : '셀러리', { size: 0.28 }); name.position.set(SEG[kind], 0.08, 1.05); gCut.add(name);
    return { kind, g, low, top, long, front, back, face, grab, crossed: false, split: false };
  }
  const segs = { lily: segment('lily'), celery: segment('celery') };

  // ── 칼
  const knife = new THREE.Group(); root.add(knife);
  {
    const sh = new THREE.Shape(); sh.moveTo(0, -0.05); sh.lineTo(0.72, -0.05); sh.quadraticCurveTo(0.9, 0.02, 0.7, 0.2); sh.lineTo(0, 0.2); sh.closePath();
    const blade = P.mesh(knife, new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false }), P.metal(0xcfd6dc), 0, 0, -0.015);
    blade.userData.noShadow = true;
    P.box(knife, 0.6, 0.2, 0.14, P.paint(0x2f6b4a), -0.3, 0.08, 0, 0.06);
  }
  knife.traverse((o) => { o.userData.noFrame = true; });
  const knifeGrab = proxy(THREE, knife, 1.7, 0.8, 0.8, 0.1, 0.1, 0);
  const knifeName = KIT.label('칼', { size: 0.24 }); knifeName.position.set(-0.3, 0.48, 0); knife.add(knifeName);

  // ── 진행
  let phase = 'guess', guess = '', busy = false, hours = 0, rec, cutNow = null;
  const rows = () => PLANT.map(([k, t]) => [t, rec.cross[k] || '?', rec.long[k] || '?']);
  const commit = () => { table(rows()); read('cross', rec.cross.lily ? '붉은 점' : '?'); read('long', rec.long.lily ? '붉은 선' : '?'); if (rec.cross.lily) opts.onRecord?.(rows()); };
  const paintDye = (t) => {
    hours = clamp(t, 0, 1); el.dataset.t = hours.toFixed(2);
    for (const m of reds) { const g = m.geometry, n = g.index.count; g.setDrawRange(0, Math.round(n * clamp(hours / 0.7, 0, 1) / 48) * 48); }
    const k = clamp((hours - 0.55) / 0.45, 0, 1);
    for (const m of petals) m.color.copy(WHITE).lerp(PINK, k * 0.8);
    for (const m of veins) { m.opacity = k; m.visible = k > 0.02; }
    gSun.position.copy(sunAt(hours));
  };
  const home = (k) => { const p = plants[k], side = k === 'lily' ? -1 : 1; p.position.set(side * 0.2, 0.14, 1.35); p.rotation.set(0, 0, -side * PI / 2); p.scale.setScalar(0.72); p.userData.in = false; };
    const showSun = (on) => { gSun.visible = on; sunName.visible = on; arc.forEach((d) => { d.visible = on; }); };
  const answers = (on) => lab.showBtn('[data-act^="a-"]', on);
  function resetCut() {
    for (const s of Object.values(segs)) {
      s.crossed = false; s.split = false;
      s.top.position.set(0, H0, 0); s.top.rotation.set(0, 0, 0); s.top.visible = true;
      s.front.position.set(0, 0, 0); s.front.rotation.set(0, 0, 0); s.front.visible = true; s.front.scale.setScalar(1);
      s.face.visible = s.kind === 'lily';
      s.long.visible = false;
      if (s.back) s.back.position.set(0, 0, 0);
    }
  }

  function nextPlant() {
    if (!plants.lily.userData.in) {
      tip('누워 있는 백합을 끌어 비커에 꽂아요.');
      hint({ from: () => plants.lily.localToWorld(new THREE.Vector3(0, 1.3, 0)), to: () => names[0].position.clone().set(BX.lily, 1.3, 0), far: 0.75, label: '비커에 꽂아요' });
    } else if (!plants.celery.userData.in) {
      tip('셀러리도 끌어 비커에 꽂아요.');
      hint({ from: () => plants.celery.localToWorld(new THREE.Vector3(0, 1.3, 0)), to: () => names[1].position.clone().set(BX.celery, 1.3, 0), far: 0.75, label: '비커에 꽂아요' });
    } else {
      phase = 'sun'; el.dataset.phase = phase; showSun(true); dyeName.visible = false; names.forEach((n) => { n.visible = true; });
      tip('해를 오른쪽으로 끌어 시간을 보내요.');
      hint({ from: () => gSun, to: () => sunAt(1), far: 0.55, label: '해를 끌어요' });
    }
  }
  function toCut() {
    phase = 'cross'; el.dataset.phase = phase; step(2);
    gSoak.visible = false; gCut.visible = true; knife.visible = true; resetCut();
    knife.position.set(-1.85, H0, 0.5); knife.rotation.set(-PI / 2, 0, 0);
    lab.view(VIEW.cut, 0);
    tip('칼을 오른쪽으로 쭉 끌어 줄기를 가로로 잘라요.');
    hint({ from: () => knife, to: () => new THREE.Vector3(1.6, H0, 0.5), far: 0.6, label: '가로로 잘라요' });
  }
  function liftTop(s) {
    s.crossed = true;
    const top = s.top;
    lab.tween(0.7, (u) => { top.position.set(0, H0 + u * 1.3, -u * 1.0); top.rotation.x = -u * 1.1; }, () => { top.visible = false; });
  }
  function askCross() {
    busy = true; hint(null); knife.visible = false;
    lab.tween(0.8, () => {}, ready);
    if (reduced()) ready();
    function ready() { busy = false; phase = 'askCross'; el.dataset.phase = phase; answers(true); tip('가로로 자른 면에서 붉은 것은 어떤 모양이에요?'); }
  }
  function toLong(kind) {
    phase = 'long'; el.dataset.phase = phase; cutNow = kind; knife.visible = true;
    knife.rotation.set(0, -PI / 2, -PI / 2); knife.position.set(SEG[kind], 2.25, 0.05);
    knifeName.visible = false;
    tip(`칼을 아래로 끌어 ${kind === 'lily' ? '백합' : '셀러리'} 줄기를 세로로 잘라요.`);
    hint({ from: () => knife, to: () => new THREE.Vector3(SEG[kind], 0.4, 0.05), far: 0.6, label: '아래로 잘라요' });
  }
  function splitLong(s) {
    busy = true; s.split = true; hint(null); knife.visible = false;
    const front = s.front;
    if (s.kind === 'celery') { s.long.visible = true; s.face.visible = true; }
    lab.tween(0.8, (u) => {
      front.position.set(0, u * 0.1, u * 1.1); front.rotation.x = u * 0.9; front.scale.setScalar(1 - u * 0.75);
      if (s.kind === 'celery') { s.long.rotation.y = 0; s.long.position.z = 0; s.long.scale.y = 0.4 + 0.6 * u; }
    }, () => {
      front.visible = false; busy = false;
      if (s.kind === 'lily') toLong('celery');
      else { phase = 'askLong'; el.dataset.phase = phase; answers(true); tip('세로로 자른 면에서 붉은 것은 어떤 모양이에요?'); }
    });
  }
  function answer(k) {
    if (phase !== 'askCross' && phase !== 'askLong') return;
    const want = phase === 'askCross' ? 'dot' : 'line';
    if (k !== want) { tip(phase === 'askCross' ? '자른 면을 다시 봐요. 점일까요, 선일까요?' : '위에서 아래까지 이어진 모양을 다시 봐요.'); return; }
    answers(false);
    if (phase === 'askCross') { rec.cross = { lily: '흩어진 붉은 점', celery: '둥글게 늘어선 붉은 점' }; commit(); toLong('lily'); }
    else {
      rec.long = { lily: '붉은 선', celery: '붉은 선' }; commit(); phase = 'done'; el.dataset.phase = phase;
      tip(`붉은 물이 줄기 속 통로를 따라 올라갔어요. (내 예상: ${guess})`);
    }
  }
  function start(v) {
    guess = v; step(1); phase = 'plant'; el.dataset.phase = phase; nextPlant();
  }
  function reset() {
    lab.clear(); busy = false; guess = ''; phase = 'guess'; el.dataset.phase = phase;
    rec = { cross: {}, long: {} };
    step(0); hint(null); answers(false); commit();
    gSoak.visible = true; gCut.visible = false; knife.visible = false; knifeName.visible = true;
    home('lily'); home('celery'); dyeName.visible = true; paintDye(0); showSun(false); names.forEach((n) => { n.visible = false; });
    resetCut(); lab.view(VIEW.soak, 0);
    tip('붉은 물에 꽂아 둔 줄기를 자르면 어떻게 보일까요?');
  }

  // ── 손으로 끌기
  const pt = new THREE.Vector3();
  const hit = (ray, o) => ray.intersectObject(o).length > 0;
  const upright = (id) => { plants[id].rotation.set(0, 0, 0); plants[id].scale.setScalar(1); };
  const sunTo = (t) => {
    paintDye(Math.max(hours, t));
    tip(hours < 0.55 ? '붉은 색이 줄기를 타고 올라가요.' : hours < 0.98 ? '꽃잎과 잎까지 붉어지고 있어요.' : '시간이 지났어요!');
  };
  const cutAcross = (x) => {
    knife.position.x = clamp(Math.max(knife.position.x, x), -1.85, 1.6);
    for (const s of Object.values(segs)) if (!s.crossed && knife.position.x + 0.8 > SEG[s.kind] + 0.5) liftTop(s);
  };
  const hand = {
    pick: (ray) => {
      if (busy) return null;
      if (phase === 'plant') { const k = ['lily', 'celery'].find((q) => !plants[q].userData.in && hit(ray, plants[q].userData.grab)); return k ? { k: 'plant', id: k } : null; }
      if (phase === 'sun') return hit(ray, sunGrab) ? { k: 'sun' } : null;
      if (phase === 'cross') return hit(ray, knifeGrab) ? { k: 'cross' } : null;
      if (phase === 'long') return hit(ray, knifeGrab) || hit(ray, segs[cutNow].grab) ? { k: 'long' } : null;
      return null;
    },
    down: (h, ray) => {
      hint(null);
      if (h.k === 'plant') { upright(h.id); if (onWall(THREE, ray, 0, pt)) plants[h.id].position.set(clamp(pt.x, -2.0, 2.0), clamp(pt.y - 1.4, 0.1, 1.9), 0); }
      if (h.k === 'sun' && onWall(THREE, ray, -0.45, pt)) h.off = hours - (pt.x + 1.75) / 3.5;
      if (h.k === 'cross' && onFloor(THREE, ray, H0, pt)) h.off = knife.position.x - pt.x;
      if (h.k === 'long' && onWall(THREE, ray, 0.05, pt)) h.off = knife.position.y - pt.y;
    },
    move: (h, ray) => {
      if (h.k === 'plant' && onWall(THREE, ray, 0, pt)) plants[h.id].position.set(clamp(pt.x, -2.0, 2.0), clamp(pt.y - 1.4, 0.1, 1.9), 0);
      if (h.k === 'sun' && h.off !== undefined && onWall(THREE, ray, -0.45, pt)) sunTo((pt.x + 1.75) / 3.5 + h.off);
      if (h.k === 'cross' && h.off !== undefined && onFloor(THREE, ray, H0, pt)) cutAcross(pt.x + h.off);
      if (h.k === 'long' && h.off !== undefined && onWall(THREE, ray, 0.05, pt)) knife.position.y = clamp(pt.y + h.off, 0.55, 2.25);
    },
    up: (h) => {
      if (h.k === 'plant') {
        const p = plants[h.id];
        if (Math.abs(p.position.x - BX[h.id]) < 0.75 && p.position.y > 0.35) {
          busy = true; const a = p.position.clone(), top = new THREE.Vector3(BX[h.id], Math.max(1.65, a.y), 0), b = new THREE.Vector3(BX[h.id], 0.12, 0);
          lab.tween(0.55, (u) => { if (u < 0.4) p.position.lerpVectors(a, top, u / 0.4); else p.position.lerpVectors(top, b, (u - 0.4) / 0.6); }, () => { busy = false; p.userData.in = true; names[h.id === 'lily' ? 0 : 1].visible = true; nextPlant(); });
        } else { home(h.id); tip('같은 이름의 비커 위에서 놓아요.'); hint({ from: () => p.localToWorld(new THREE.Vector3(0, 1.3, 0)), to: () => new THREE.Vector3(BX[h.id], 1.3, 0), far: 0.75, label: '비커에 꽂아요' }); }
      }
      if (h.k === 'sun') {
        if (hours >= 0.93) { busy = true; paintDye(1); tip('백합 꽃잎이 붉게 물들었어요. 이제 줄기를 잘라 봐요.'); lab.tween(1.8, () => {}, () => { busy = false; toCut(); }); if (reduced()) { busy = false; toCut(); } }
        else { tip('해를 오른쪽 끝까지 끌어요.'); hint({ from: () => gSun, to: () => sunAt(1), far: 0.55, label: '해를 끌어요' }); }
      }
      if (h.k === 'cross') {
        if (segs.lily.crossed && segs.celery.crossed) askCross();
        else { tip('두 줄기를 모두 지나가게 오른쪽 끝까지 끌어요.'); hint({ from: () => knife, to: () => new THREE.Vector3(1.6, H0, 0.5), far: 0.6, label: '가로로 잘라요' }); }
      }
      if (h.k === 'long') {
        if (knife.position.y < 1.0) splitLong(segs[cutNow]);
        else { knife.position.y = 2.25; tip('칼을 줄기 아래쪽까지 끌어 내려요.'); hint({ from: () => knife, to: () => new THREE.Vector3(SEG[cutNow], 0.4, 0.05), far: 0.6, label: '아래로 잘라요' }); }
      }
    },
  };
  dragger(el, lab, hand);

  const acts = {};
  for (const [k] of ANSWER) acts[`a-${k}`] = () => answer(k);
  onChoose(lab, el, { guess: start, again: reset, more: acts });
  reset();

  // ── 자동 모드: 손으로 끄는 것과 같은 함수로 옮기고 놓는다
  const auto = autoRun(el, {
    say: tip, keep: '[data-guess], [data-act^="a-"]',
    script: async ({ say, wait, tween, until, click }) => {
      const reach = async (p, s) => { await until(() => phase === p && !busy, 15000); hint(null); if (s) say(s); };
      // 아이가 먼저 고를 틈을 주고, 안 고르면 자른 면에 보이는 대로 누른다
      const look = async (p, act, s) => {
        await until(() => phase !== p, 3500);
        if (phase !== p) return;
        say(s); await wait(2500); click(`[data-act="${act}"]`);
      };
      click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      for (const [id] of PLANT) {
        await reach('plant', id === 'lily' ? '백합을 붉은 색소 물에 꽂아요.' : '셀러리도 꽂아요.');
        upright(id);
        const p = plants[id], a = p.position.clone(), b = new THREE.Vector3(BX[id], 1.4, 0);
        await tween(1500, (u) => p.position.lerpVectors(a, b, u));
        hand.up({ k: 'plant', id });
        await until(() => p.userData.in && !busy, 5000);
      }
      await reach('sun');
      const h0 = hours;
      await tween(5000, (u) => sunTo(h0 + (1 - h0) * u));
      hand.up({ k: 'sun' });
      await reach('cross', '줄기를 가로로 잘라요.');
      const x0 = knife.position.x;
      await tween(2600, (u) => cutAcross(x0 + (1.6 - x0) * u));
      hand.up({ k: 'cross' });
      await reach('askCross');
      await look('askCross', 'a-dot', '가로로 자른 면에는 붉은 점이 보여요.');
      for (const id of ['lily', 'celery']) {
        await until(() => phase === 'long' && cutNow === id && !busy, 15000); hint(null);
        say(id === 'lily' ? '백합 줄기를 세로로 잘라요.' : '셀러리 줄기도 세로로 잘라요.');
        await wait(600);
        const y0 = knife.position.y;
        await tween(1500, (u) => { knife.position.y = y0 + (0.6 - y0) * u; });
        hand.up({ k: 'long' });
      }
      await reach('askLong');
      await look('askLong', 'a-line', '세로로 자른 면에는 붉은 선이 보여요.');
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rec ? rows() : []; }, pause() {}, dispose: lab.dispose };
}
