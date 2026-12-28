// 3-2 2단원 「밀물과 썰물」 — 같은 바닷가에서 시간을 끌어 보내며 물 높이를 세 시간마다 적는다.
// 물 높이는 교재의 하루 예와 같다: 0시부터 세 시간마다 1, 4, 7, 4, 1, 4, 7, 4, 1 m.
import { autoRun } from './auto-run.js';
import { dragger, onFloor, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const W = 8.4, D = 5.6, RAIL = 3.75, RZ = 3.55, RY = 0.42, BX = -0.6, BZ = 0.35;
const meter = (t) => 4 - 3 * Math.cos((2 * Math.PI * t) / 12);
const level = (t) => 0.06 + meter(t) * 0.115;
const tx = (t) => -RAIL + (t / 24) * RAIL * 2;
const WAY = ['가장 낮아요', '들어와요(밀물)', '가장 높아요', '빠져요(썰물)'];
const SAY = ['물이 가장 낮아요. 갯벌이 드러나고 배가 바닥에 앉았어요.', '바닷물이 육지 쪽으로 들어와요. 밀물이에요.', '물이 가장 높아요. 갯벌이 잠기고 배가 떠요.', '바닷물이 바다 쪽으로 빠져요. 썰물이에요.'];

// 고깃배(교재 그림의 배와 같은 모양)
function fishingBoat(THREE, P, parent, s) {
  const g = new THREE.Group(); g.scale.setScalar(s); parent.add(g);
  const hull = (w, y, color) => {
    const sh = new THREE.Shape();
    sh.moveTo(-1, -w); sh.lineTo(0.45, -w); sh.quadraticCurveTo(1.05, -w * 0.6, 1.25, 0); sh.quadraticCurveTo(1.05, w * 0.6, 0.45, w); sh.lineTo(-1, w); sh.lineTo(-1, -w);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.18, bevelEnabled: false, curveSegments: 16 }), P.paint(color));
    m.position.y = y; m.rotation.x = -Math.PI / 2; g.add(m);
  };
  hull(0.34, 0, 0xf4efe4); hull(0.43, 0.18, 0xc0462f); hull(0.46, 0.36, 0xf4efe4);
  P.box(g, 1.6, 0.05, 0.62, P.matte(0xb98553), -0.1, 0.55, 0, 0.02); P.box(g, 0.56, 0.44, 0.5, P.paint(0xf4efe4), -0.5, 0.78, 0, 0.04);
  P.box(g, 0.66, 0.08, 0.6, P.paint(0xc0462f), -0.5, 1.03, 0, 0.03); P.box(g, 0.02, 0.18, 0.34, P.paint(0x5f8fae), -0.215, 0.82, 0, 0.005);
  P.line(g, [0.3, 0.55, 0], [0.3, 1.5, 0], P.matte(0x6a5238), 0.028);
}

export async function mountSeaTide(el, opts = {}) {
  const lab = await open321(el, {
    name: 'sea-tide', aria: '배와 갯벌이 있는 바닷가. 아래 손잡이를 오른쪽으로 끌면 시간이 흘러요.',
    steps: ['예상하기', '시간 보내기', '알아보기'],
    choices: choice('1', '한 번') + choice('2', '두 번') + choice('3', '세 번'),
    cells: [['time', '시각'], ['height', '물 높이'], ['way', '바닷물']],
    buttons: AGAIN,
    head: ['시각', '물 높이', '바닷물'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const [L, S] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-water.js')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 9.8, 8.4, { z: 0.8, color: 0xe4d2ae });
  const still = (o) => { o.userData.noFrame = true; o.userData.noShadow = true; return o; };
  const { ss, fbm, noise } = L;
  const h = (x, z) => { const u = ss(1.9, -2.5, z); return 0.03 + 1.5 * u ** 1.6 + 0.05 * fbm(x * 2, z * 2) + 0.75 * Math.exp(-(((x + 2.7) / 0.62) ** 2) - ((z - 0.55) / 0.5) ** 2) - 0.07 * Math.exp(-(((x - 0.9 - 0.5 * Math.sin(z * 1.8)) / 0.16) ** 2)) * ss(-0.4, 0.4, z); };
  const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(t, 0, 1));
  const base = new THREE.Group(); base.position.y = 0.55; world.add(base);
  L.land(base, {
    w: W, d: D, n: 200, h, base: -0.52, layers: [0x8a7a64, 0x75675a, 0x9a8a72],
    color: (x, z, y) => y > 1.05 ? mix(0x86ad58, 0x5f8d42, 0.5 + 2.2 * fbm(x * 2.3, z * 2.3)) : y > 0.86 ? mix(0xe6cb97, 0xd8b87e, noise(x * 5, z * 5)) : mix(0x8e8069, 0x73654f, 0.5 + 2 * fbm(x * 1.6, z * 2.6)),
  });
  [[-2.9, 0.5, 0.42], [-2.45, 0.8, 0.26], [-3.25, 0.75, 0.2]].forEach(([x, z, s]) => L.boulder(base, x, h(x, z) - 0.02, z, s, 0x958f86, false));
  const px = 3.0, pz = 0.9;
  P.cyl(base, 0.1, 0.1, 1.9, P.matte(0x8a6a48), px, h(px, pz) + 0.85, pz, 20);
  for (let i = 0; i < 6; i++) P.cyl(base, 0.115, 0.115, 0.15, P.paint(i % 2 ? 0xf4efe4 : 0xc0462f), px, h(px, pz) + 0.12 + i * 0.3, pz, 20);
  [[-2.0, -2.3], [-0.9, -2.45], [0.3, -2.35], [1.6, -2.45]].forEach(([x, z], i) => L.house(base, x, h(x, z) - 0.03, z, 0.6, { roof: [0xb4512e, 0x2f6b4a, 0x7b3446, 0xb4512e][i] }));
  [[-3.6, -2.2], [-3.0, -2.45], [2.8, -2.3], [3.5, -2.1], [3.7, -2.5]].forEach(([x, z], i) => L.tree(base, x, h(x, z) - 0.04, z, 0.75, i % 2));
  for (let i = 0; i < 70; i++) { const x = (S.seed(i + 4) - 0.5) * 8, z = -0.4 + 2.1 * S.seed(i + 41); still(S.ball(base, x, h(x, z) + 0.004, z, 0.035, 0.008, 0.035, P.matte(0x4a3d2c))); }
  const boat = new THREE.Group(); base.add(boat); fishingBoat(THREE, P, boat, 0.9);
  const sea = still(new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 1, D - 0.02), new THREE.MeshPhysicalMaterial({ color: 0x3fa3dc, transparent: true, opacity: 0.6, roughness: 0.1, clearcoat: 1, depthWrite: false })));
  sea.renderOrder = 2; base.add(sea);
  const foam = still(new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), 150));
  foam.frustumCulled = false; foam.renderOrder = 3; base.add(foam);

  // 시간 손잡이
  const wood = P.matte(0xa9743f, { roughness: 0.55 });
  P.box(world, RAIL * 2 + 0.4, 0.16, 0.22, wood, 0, RY - 0.18, RZ, 0.06);
  Array.from({ length: 9 }, (_, i) => i).forEach((i) => {
    P.box(world, 0.07, 0.2, 0.34, P.matte(0x5a3d22), tx(i * 3), RY - 0.12, RZ, 0.02);
    const up = i % 2 ? 0 : 1;
    plate(lab, world, `${i * 3}시`, 0.86, 0.5, { x: tx(i * 3), y: 0.07, z: RZ + (up ? 0.56 : 1.08), rx: -Math.PI / 2 });
  });
  const knob = new THREE.Group(); world.add(knob);
  P.cyl(knob, 0.34, 0.34, 0.24, P.paint(0xd2452c), 0, 0.02, 0, 40);
  S.ball(knob, 0, 0.2, 0, 0.27, 0.22, 0.27, P.paint(0xe8662e));
  const grab = proxy(THREE, world, RAIL * 2 + 1, 0.8, 1.1, 0, RY, RZ);
  shadows(world);

  const graph = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  graph.setAttribute('class', 's321-graph'); graph.setAttribute('viewBox', '0 0 340 168'); graph.setAttribute('role', 'img'); graph.setAttribute('aria-label', '시각에 따른 물 높이 그래프');
  el.querySelector('.mg-table').before(graph);
  const gx = (t) => 40 + (t / 24) * 284, gy = (m) => 138 - (m / 8) * 112;
  function drawGraph(n) {
    const line = (x1, y1, x2, y2, c = '#e0e9f8') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1"/>`;
    const text = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="11" font-weight="700" fill="#4a5478">${s}</text>`;
    let s = text(10, 14, '물 높이(m)', 'start') + text(334, 164, '시각(시)', 'end');
    for (const m of [1, 4, 7]) s += line(40, gy(m), 324, gy(m)) + text(32, gy(m) + 4, m, 'end');
    for (let i = 0; i < 9; i++) s += line(gx(i * 3), 24, gx(i * 3), 138) + text(gx(i * 3), 152, i * 3);
    s += line(40, 138, 324, 138, '#243184') + line(40, 24, 40, 138, '#243184');
    const pts = Array.from({ length: n }, (_, i) => [gx(i * 3), gy(Math.round(meter(i * 3)))]);
    if (n > 1) s += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#2456c4" stroke-width="3" stroke-linejoin="round"/>`;
    s += pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#2456c4" stroke="#fff" stroke-width="1.5"/>`).join('');
    graph.innerHTML = s;
  }

  let guess = null, now = 0, want = 0, got = 0, clock = 0, done = false, held = false;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const report = () => {
    const rows = Array.from({ length: got }, (_, i) => [`${i * 3}시`, `${Math.round(meter(i * 3))} m`, WAY[i % 4]]);
    lab.rows = rows; table(rows); drawGraph(got); opts.onRecord?.(rows);
  };
  function cells() {
    if (!guess) { read('time', '?'); read('height', '?'); read('way', '?'); return; }
    const part = now % 12, edge = Math.abs(now - Math.round(now / 6) * 6) < 0.4;
    read('time', `${Math.round(now)}시`); read('height', `${Math.round(meter(now))} m`);
    read('way', edge ? (Math.round(now / 6) % 2 ? '가장 높음' : '가장 낮음') : part < 6 ? '밀물' : '썰물');
  }
  let shore = -1;
  function draw() {
    const wl = level(now), hgt = wl + 0.5;
    sea.scale.y = hgt; sea.position.y = -0.5 + hgt / 2;
    const ground = h(BX, BZ), float = wl - 0.14, up = float > ground;
    const bob = reduced() || !up ? 0 : Math.sin(clock * 2) * 0.012;
    boat.position.set(BX, (up ? float : ground) + bob, BZ); boat.rotation.set(up ? 0 : 0.16, 0.25, 0);
    knob.position.set(tx(now), RY, RZ);
    if (Math.abs(wl - shore) > 0.002) {
      shore = wl;
      for (let i = 0; i < 150; i++) {
        const x = -4.15 + (i / 149) * 8.3; let z = 2.78;
        while (z > -2.4 && h(x, z) < wl) z -= 0.02;
        const r = 0.035 + 0.025 * S.seed(i);
        pos.set(x, wl + 0.008, z + 0.02 + 0.05 * S.seed(i + 3)); foam.setMatrixAt(i, m4.compose(pos, q, sc.set(r * 1.5, r * 0.4, r)));
      }
      foam.instanceMatrix.needsUpdate = true;
    }
  }
  const knobAt = (t) => new THREE.Vector3(tx(t), RY + 0.2, RZ);
  const guide = () => {
    if (!guess || done || held || got > 2) return hint(null);
    hint({ from: () => knob, to: () => knobAt(Math.min(24, got * 3)), label: '손잡이를 오른쪽으로 끌어요', far: 0.9 });
  };
  function record() {
    const i = got; got += 1; report();
    if (got < 9) tip(`${i * 3}시: ${SAY[i % 4]}`);
    else {
      done = true; step(2); el.dataset.state = 'done'; hint(null);
      tip(`하루에 물이 가장 높아진 때는 6시와 18시, 두 번이에요. 밀물과 썰물도 두 번씩 있었어요. ${guess === 'skip' ? '' : guess === '2' ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
    }
  }
  function reset() {
    lab.clear(); guess = null; now = 0; want = 0; got = 0; done = false; held = false; shore = -1;
    report(); draw(); cells(); step(0); need(el, null); hint(null); el.dataset.state = 'guess';
    tip('하루 동안 바닷가를 지켜봐요. 물이 가장 높아지는 때는 하루에 몇 번일까요?');
  }

  const pt = new THREE.Vector3();
  const set = (ray) => { const p = onFloor(THREE, ray, RY, pt); if (p) want = clamp((p.x + RAIL) / (RAIL * 2), 0, 1) * 24; };
  dragger(el, lab, {
    pick: (ray) => (ray.intersectObject(grab).length ? {} : null),
    down: (hd, ray) => {
      if (!guess) { tip('먼저 몇 번일지 골라요.'); need(el, '.mg-choices .btn'); hd.locked = true; return; }
      held = true; hint(null); set(ray);
    },
    move: (hd, ray) => { if (!hd.locked) set(ray); },
    up: (hd) => { if (hd.locked) return; held = false; guide(); },
  });
  const choose = (k) => {
    if (guess) return;
    guess = k; step(1); el.dataset.state = 'test'; cells(); record();
    tip('0시의 물 높이를 적었어요. 아래 손잡이를 오른쪽으로 끌어 시간을 보내요.'); guide();
  };
  onChoose(lab, el, { guess: choose, again: reset });
  lab.frames.add((dt) => {
    clock += dt;
    if (guess && now !== want) {
      const d = want - now, move = reduced() ? d : Math.sign(d) * Math.min(Math.abs(d), dt * 6);
      now = Math.abs(d - move) < 0.01 ? want : now + move;
      while (!done && got < 9 && now >= got * 3 - 0.2) { record(); if (!held) guide(); }
      cells();
    }
    draw();
  });
  stage.fitMargin = 1.0;
  stage.setView({ theta: 0, phi: 0.92, frame: [[-4.25, 0, -2.6], [4.25, 2.2, 4.8]] });
  reset();

  // 자동 모드: 시간을 세 시간씩 보내며 물 높이를 적는다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || want > 0 || got > 1) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      hint(null);
      say('0시의 물 높이를 적었어요. 시간을 보내 볼게요.');
      await wait(2000);
      for (let i = got; i < 9; i++) {
        const from = want, to = i * 3;
        await tween(1400, (u) => { want = from + (to - from) * u; });
        await until(() => got > i, 600000);
        hint(null);
        if (got < 9) await wait(2000);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, t = 0) => lab.screenOf(what === 'knob' ? knob : knobAt(t)),
    state: () => ({ now, want, got }),
  };
}
