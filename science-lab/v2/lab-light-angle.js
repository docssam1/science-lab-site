// 6-2 1단원 「빛을 비추는 각도가 달라지면 무엇이 달라질까요?」
// 모눈종이에 손전등을 곧게 비추고 빛이 닿은 칸을 문질러 세고, 손전등을 30도로 눕힌 다음 다시 센다.
import { open621, choice, onChoose, AGAIN, dragger, onFloor, shadows, proxy, deskMat, clamp, drawn } from './lab-s621-common.js';
import { autoRun } from './auto-run.js';

// 한 칸 = 1 cm. 곧게 비추면 30칸, 30도로 비추면 60칸(교재 표)
const U = 0.3, NX = 18, NZ = 10, X0 = -NX * U / 2, Z0 = -NZ * U / 2, CX = -U / 2, CZ = 0;
const COUNT = { 90: 30, 30: 60 }, RAD = Math.sqrt(30 / Math.PI) * U, DIST = 2.35;
const D = Math.PI / 180;

export async function mountLightAngle(el, opts = {}) {
  const lab = await open621(el, {
    name: 'light-angle', aria: '모눈종이와 손전등. 빛이 닿은 칸을 손가락으로 문질러 세고, 손전등을 눕혀 다시 세요.',
    steps: ['예상하기', '곧게 비추기', '눕혀 비추기'],
    choices: choice('more', '늘어나요') + choice('same', '같아요') + choice('less', '줄어들어요'),
    cells: [['angle', '손전등 각도'], ['count', '칠한 칸'], ['glow', '빛의 밝기']],
    buttons: AGAIN,
    head: ['손전등', '빛이 닿은 칸', '밝기'],
  });
  if (!lab) return {};
  const { THREE, P, stage, world, read, tip, table, step, hint } = lab;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  deskMat(lab, world, 8, 6, { color: 0x8c6b4a });
  const paper = drawn(lab, world, NX * U + 0.24, NZ * U + 0.24, 1128, (g, w, h) => {
    g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h);
    const k = w / (NX * U + 0.24), m = 0.12 * k;
    g.strokeStyle = '#8fa3b8'; g.lineWidth = 2.5;
    for (let i = 0; i <= NX; i++) { g.beginPath(); g.moveTo(m + i * U * k, m); g.lineTo(m + i * U * k, h - m); g.stroke(); }
    for (let i = 0; i <= NZ; i++) { g.beginPath(); g.moveTo(m, m + i * U * k); g.lineTo(w - m, m + i * U * k); g.stroke(); }
  }, { transparent: false });
  paper.rotation.x = -Math.PI / 2; paper.position.y = 0.004;

  // 빛이 닿는 칸: 타원의 가운데에서 가까운 순서로 정해진 수만큼 고른다
  const cells = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) cells.push({ i, j, x: X0 + (i + 0.5) * U, z: Z0 + (j + 0.5) * U });
  const lit = (angle) => {
    const s = 1 / Math.sin(angle * D);
    return [...cells].sort((a, b) => Math.hypot((a.x - CX) / s, a.z - CZ) - Math.hypot((b.x - CX) / s, b.z - CZ) || a.x - b.x || a.z - b.z).slice(0, COUNT[angle]);
  };
  const tile = new THREE.PlaneGeometry(U * 0.86, U * 0.86);
  const tiles = cells.map((c) => {
    const m = new THREE.Mesh(tile, new THREE.MeshBasicMaterial({ color: 0xf08a00, transparent: true, opacity: 0.92, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(c.x, 0.012, c.z); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; world.add(m); c.tile = m; return m;
  });
  const hintCells = cells.map((c) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(U * 0.96, U * 0.96), new THREE.MeshBasicMaterial({ color: 0xffd21e, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(c.x, 0.008, c.z); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; world.add(m); c.lamp = m; return m;
  });

  // 손전등: 앞 유리가 원점, -y 쪽으로 빛이 나간다
  const torch = new THREE.Group(); world.add(torch);
  const body = new THREE.Group(); torch.add(body);
  const green = P.paint(0x2f6b4a);
  P.lathe(body, [[0, 0.02], [0.27, 0.02], [0.3, 0.06], [0.3, 0.22], [0.17, 0.42], [0.17, 1.15], [0.19, 1.17], [0.19, 1.3], [0, 1.32]], green, 0, 0, 0);
  P.cyl(body, 0.25, 0.25, 0.03, new THREE.MeshBasicMaterial({ color: 0xfff3b0, toneMapped: false }), 0, 0.01, 0);
  P.torus(body, 0.285, 0.035, P.metal(0xc9ced6), 0, 0.05, 0).rotation.x = Math.PI / 2;
  P.box(body, 0.07, 0.22, 0.1, P.matte(0xd8cfc0), 0.18, 0.7, 0, 0.02);
  body.scale.setScalar(1.15);
  shadows(torch); torch.traverse((o) => { o.castShadow = false; });
  proxy(THREE, torch, 1.1, 1.8, 1.1, 0, 0.75, 0);
  const beamGeo = new THREE.BufferGeometry(), N = 48;
  beamGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 18), 3));
  const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: 0xffd84d, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
  beam.userData.noShadow = true; beam.userData.noFrame = true; beam.frustumCulled = false; world.add(beam);

  let angle = 90, phase = 'guess', guess = null, done = new Set(), painted = 0, held = null, rows = [], litNow = [];
  const at = (a) => V(CX + Math.cos(a * D) * DIST, Math.sin(a * D) * DIST, CZ);

  function aim() {
    const tip_ = at(angle); torch.position.copy(tip_); torch.rotation.z = (angle - 90) * D;
    const semi = RAD / Math.sin(angle * D), q = beamGeo.attributes.position, lens = [], spot = [];
    for (let i = 0; i < N; i++) {
      const t = i / N * Math.PI * 2;
      lens.push(V(Math.cos(t) * 0.28, 0, Math.sin(t) * 0.28).applyAxisAngle(V(0, 0, 1), (angle - 90) * D).add(tip_));
      spot.push(V(CX + Math.cos(t) * semi, 0.016, CZ + Math.sin(t) * RAD));
    }
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      [lens[i], spot[i], spot[j], lens[i], spot[j], lens[j]].forEach((p, k) => q.setXYZ(i * 6 + k, p.x, p.y, p.z));
    }
    q.needsUpdate = true;
  }
  // 빛이 닿은 칸 표시(90도·30도에 딱 놓였을 때)
  function light() {
    hintCells.forEach((m) => { m.visible = false; });
    tiles.forEach((m) => { m.visible = false; });
    painted = 0;
    if (angle !== 90 && angle !== 30) { litNow = []; return; }
    litNow = lit(angle);
    litNow.forEach((c) => { c.lamp.visible = true; c.lamp.material.opacity = angle === 90 ? 0.85 : 0.4; c.done = false; });
  }
  function cellsRead() { read('angle', `${Math.round(angle)}°`); read('count', `${painted}칸`); read('glow', phase === 'guess' ? '?' : angle === 90 ? '밝아요' : angle === 30 ? '어두워요' : '?'); }
  function set(p) { phase = p; el.dataset.state = p; guide(); }
  function guide() {
    hint(null);
    if (phase === 'paint90' || phase === 'paint30') {
      const left = litNow.filter((c) => !c.done); if (!left.length) return;
      const a = left.reduce((m, c) => (c.x < m.x ? c : m)), b = left.reduce((m, c) => (c.x > m.x ? c : m));
      hint({ from: () => V(a.x, 0.02, a.z), to: () => V(b.x, 0.02, b.z), label: '노란 칸을 문질러 세요', far: 0.9 });
    } else if (phase === 'tilt') {
      hint({ from: () => torch.localToWorld(V(0, 0.8, 0)), to: () => at(30).add(V(0.6, 0.35, 0)), label: '손전등을 끌어 눕혀요', far: 0.9 });
    }
  }
  function counted() {
    const row = angle === 90 ? ['곧게(90°)', '30칸', '밝아요'] : ['눕혀(30°)', '60칸', '어두워요'];
    rows = [...rows, row]; lab.rows = rows; table(rows); opts.onRecord?.(rows); done.add(angle);
    held = null;
    if (angle === 90) {
      step(2); set('tilt');
      tip('곧게 비추면 30칸이에요. 이제 손전등을 끌어 30°까지 눕혀요.');
    } else {
      set('done');
      tip(`눕히면 60칸으로 넓어져요. 같은 빛이 넓게 퍼져 한 칸은 덜 밝아요.${guess === 'skip' ? '' : guess === 'more' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);
    }
  }
  function paintAt(p) {
    if (!p) return;
    let hit = false;
    for (const c of litNow) {
      if (c.done || Math.hypot(c.x - p.x, c.z - p.z) > U * 1.05) continue;
      c.done = true; c.tile.visible = true; painted++; hit = true;
    }
    if (!hit) return;
    cellsRead();
    if (painted === litNow.length) counted();
    else tip(`${painted}칸을 셌어요. 노란 칸이 남지 않게 문질러요.`);
  }
  function reset() {
    lab.clear(); angle = 90; rows = []; done = new Set(); guess = null; held = null; lab.rows = rows; table(rows);
    aim(); hintCells.forEach((m) => { m.visible = false; }); tiles.forEach((m) => { m.visible = false; }); painted = 0; litNow = [];
    step(0); set('guess'); cellsRead();
    tip('손전등을 눕혀 비추면 빛이 닿는 칸 수는 어떻게 될까요?');
  }

  stage.fitMargin = 0.96;
  lab.view({ theta: 0, phi: 0.82, frame: [[-2.8, 0, -1.45], [3.0, 3.3, 1.45]] });

  function choose(v) {
    if (phase !== 'guess') return; guess = v; step(1); light(); set('paint90'); cellsRead();
    tip('손전등을 곧게 비췄어요. 노란 칸을 손가락으로 문질러 세요.');
  }
  onChoose(lab, el, { guess: choose, again: reset });
  function tilted() { light(); set('paint30'); cellsRead(); tip('빛이 길쭉해졌어요. 노란 칸을 모두 문질러 세요.'); }

  dragger(el, lab, {
    pick: (ray) => {
      stage.root.updateMatrixWorld(true);
      if (phase === 'tilt') return ray.intersectObject(torch, true).length ? 'torch' : null;
      if (phase !== 'paint90' && phase !== 'paint30') return null;
      const p = onFloor(THREE, ray, 0.012);
      return p && litNow.some((c) => Math.hypot(c.x - p.x, c.z - p.z) < U * 1.3) ? 'paint' : null;
    },
    down: (h, ray) => { held = h; hint(null); if (h === 'paint') paintAt(onFloor(THREE, ray, 0.012)); },
    move: (h, ray) => {
      if (held !== h) return;
      if (h === 'paint') { paintAt(onFloor(THREE, ray, 0.012)); return; }
      const p = new THREE.Vector3(), plane = new THREE.Plane(V(0, 0, 1), -CZ);
      if (!ray.ray.intersectPlane(plane, p)) return;
      angle = clamp(Math.atan2(Math.max(0.05, p.y), p.x - CX) / D, 30, 90);
      if (angle < 34) angle = 30;
      aim(); light(); cellsRead();
    },
    up: (h) => {
      if (held !== h) return; held = null;
      if (h === 'torch') {
        if (angle === 30) tilted();
        else { tip(`지금은 ${Math.round(angle)}°예요. 30°까지 더 눕혀요.`); guide(); }
      } else guide();
    },
  });

  lab.probe = {
    cell: (k) => V(litNow[k].x, 0.012, litNow[k].z), left: () => { const c = litNow.find((x) => !x.done); return c ? V(c.x, 0.012, c.z) : V(0, 0, 0); },
    torch: () => torch.localToWorld(V(0, 0.8, 0)), torchGoal: () => at(30).add(V(Math.cos(30 * D) * 0.8, Math.sin(30 * D) * 0.8, 0)),
  };
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    // 노란 칸을 한 줄씩 지그재그로 문지른다
    const rub = async (ms) => {
      const way = [...litNow].sort((a, b) => a.j - b.j || (a.j % 2 ? b.i - a.i : a.i - b.i));
      let k = 0;
      hint(null);
      await ctl.tween(ms, (u) => { while (k < way.length && k <= u * way.length) { paintAt(V(way[k].x, 0.012, way[k].z)); k++; } });
    };
    ctl.click('[data-act="again"]');
    try {
      ctl.say('빛이 닿는 칸 수는 어떻게 될까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      await ctl.wait(1500);
      await rub(4000);
      await ctl.wait(3000);
      hint(null); ctl.say('손전등을 30°까지 눕혀요.');
      await ctl.tween(2500, (u) => { angle = clamp(90 - 60 * u, 30, 90); if (angle < 34) angle = 30; aim(); light(); cellsRead(); });
      tilted();
      await ctl.wait(2000);
      await rub(5000);
    } finally {
      if (!held) guide();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: () => lab.dispose?.() };
}
