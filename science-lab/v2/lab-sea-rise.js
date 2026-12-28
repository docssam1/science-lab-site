// 4-2 「기후변화와 우리 생활」 01 — 해수면이 높아지면 어떤 곳이 잠길까요?
// 물병을 누르고 있으면 바닷물이 2 cm씩 높아진다. 둑을 끌어다 세우고 다시 부어 견준다.
import { autoRun } from './auto-run.js';
import { dragger, onFloor, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { openLab, holdButton, onActs, need } from './lab-s42-common.js';

const WX = 6.4, WZ = 3.6, WALLX = -0.98, WALLH = 5.6, Y0 = 0.09, SPEED = 1.3;
const PARK = { x: 0.9, z: 2.75 };
const DRY = '낮은 곳의 집, 길, 높은 곳의 집';
const RESULT = {
  2: ['바닷가의 낮은 땅', DRY],
  4: ['낮은 곳의 집까지', '길, 높은 곳의 집'],
  6: ['낮은 곳의 집과 길까지', '높은 곳의 집'],
};

export async function mountSeaRise(el, opts = {}) {
  const lab = await openLab(el, {
    name: 'searise', aria: '흙으로 만든 바닷가 마을. 물병을 누르고 있으면 바닷물 높이가 올라가요.',
    steps: ['예상하기', '물 붓기', '둑 세우고 다시'],
    choices: '<button type="button" class="btn" data-guess="낮은 곳의 집까지">낮은 곳의<br>집까지</button><button type="button" class="btn" data-guess="길까지">길까지</button><button type="button" class="btn" data-guess="높은 곳의 집까지">높은 곳의<br>집까지</button>',
    cells: [['cm', '바닷물 높이'], ['wall', '둑']],
    buttons: '<button type="button" class="btn primary hold" data-act="pour" disabled>물 붓고 있기</button><button type="button" class="btn" data-act="wall" hidden>둑 세우기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['바닷물', '둑', '잠긴 곳', '남은 곳'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [C, W] = await Promise.all([import('../tools/textbook-3d/parts-s42-u04.js'), import('../tools/textbook-3d/parts-water.js')]);
  const root = stage.root, $pour = el.querySelector('[data-act="pour"]'), $wall = el.querySelector('[data-act="wall"]');
  stage.setView({ theta: -0.12, phi: 0.98, frame: [[-3.25, 0, -1.8], [3.25, 4.6, 2.85]] });
  stage.fitMargin = 0.99;
  deskMat(lab, root, 8.4, 6.4, { z: 0.5 });
  const town = new THREE.Group(); root.add(town); C.seaTray(town, 0); shadows(town);
  town.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; });
  // 자 눈금 숫자
  for (const cm of [2, 4, 6]) P.letter(town, String(cm), -2.98, cm * C.CM + Y0, WZ / 2 + 0.14, 0.42, { color: '#14204a' }).renderOrder = 12;

  const land = (x, z) => C.seaH(x, z) * C.CM;
  const waterMat = () => new THREE.MeshPhysicalMaterial({ color: 0x3d9bd8, roughness: 0.12, transparent: true, opacity: 0.66, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
  // x0~x1 구간의 물: 윗면 한 장 + 통 앞뒤·양옆에 비치는 단면
  function body(x0, x1) {
    const NX = 60, top = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, WZ, 1, 1), waterMat());
    top.rotation.x = -Math.PI / 2; top.position.x = (x0 + x1) / 2; top.renderOrder = 4;
    const edges = [];
    for (let i = 0; i <= NX; i++) edges.push([x0 + ((x1 - x0) * i) / NX, WZ / 2]);
    for (let i = 0; i <= 30; i++) edges.push([x1, WZ / 2 - (WZ * i) / 30]);
    for (let i = 0; i <= NX; i++) edges.push([x1 - ((x1 - x0) * i) / NX, -WZ / 2]);
    for (let i = 0; i <= 30; i++) edges.push([x0, -WZ / 2 + (WZ * i) / 30]);
    const pos = new Float32Array(edges.length * 6), idx = [];
    for (let i = 0; i + 1 < edges.length; i++) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
    const side = new THREE.Mesh(geo, waterMat()); side.renderOrder = 5; side.frustumCulled = false; side.geometry.computeBoundingBox();
    const g = new THREE.Group(); g.position.y = Y0; g.add(top, side); town.add(g);
    g.traverse((o) => { o.userData.noFrame = true; o.userData.noShadow = true; });
    return (cm) => {
      g.visible = cm > 0.4; const y = cm * C.CM; top.position.y = y;
      edges.forEach(([x, z], i) => { const h = land(x, z), ex = x * 1.002, ez = z * 1.002; pos.set([ex, Math.min(h, y), ez, ex, y, ez], i * 6); });
      geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
    };
  }
  const sea = body(-WX / 2, WALLX), inland = body(WALLX, WX / 2);

  // 물병
  const jug = P.grp(root, -2.35, 3.55, 0); const inner = P.grp(jug, -0.55, -0.75, 0);
  W.beaker(inner, 0, 0, 0, { r: 0.55, h: 1.15, marks: false, spout: false }); W.pool(inner, 0.52, 0.06, 0.8);
  P.torus(inner, 0.3, 0.06, P.paint(0x2f6b4a), -0.62, 0.62, 0);
  const jugBox = proxy(THREE, jug, 2.0, 1.8, 1.6, -0.4, -0.2, 0);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 1, 16), waterMat()); stream.visible = false; stream.userData.noFrame = true; root.add(stream);
  // 둑
  const wall = new THREE.Group(); root.add(wall);
  const blocks = P.grp(wall);
  for (let i = 0; i < 9; i++) P.box(blocks, 0.2, WALLH * C.CM, 0.4, P.matte(i % 2 ? 0x8f8c86 : 0xa9a69f), 0, (WALLH * C.CM) / 2, -1.6 + i * 0.4, 0.03);
  shadows(wall);
  const wallBox = proxy(THREE, wall, 1.1, 2.0, 3.8, 0, 0.9, 0);
  const guide = new THREE.Group(); root.add(guide);
  for (let i = 0; i < 9; i++) P.box(guide, 0.14, 0.05, 0.22, P.paint(0xf0a020, { emissive: 0x7a4c00 }), WALLX, WALLH * C.CM + 0.35, -1.6 + i * 0.4, 0.02).userData.noFrame = true;

  const names = [['낮은 집', -0.38, 0.35, 3.1, 1.25], ['길', 1.1, -0.9, 5.2, 0.75], ['높은 집', 2.5, 0.1, 7.5, 1.25]].map(([n, x, z, cm, up]) => {
    const s = KIT.label(n, { size: 0.34 }); s.position.set(x, cm * C.CM + up, z); root.add(s); return { s, n, cm };
  });

  let phase = 0, guess = '', sl = 0, il = 0, holding = false, target = 0, walled = false, rows = [], flow = 0, draining = false, goal = 2;
  const parkWall = () => { wall.position.set(PARK.x, 0, PARK.z); wall.rotation.y = Math.PI / 2; wall.scale.setScalar(0.62); };
  function draw() {
    sea(sl); inland(il);
    read('cm', `${sl < 0.05 ? 0 : Number.isInteger(sl) ? sl : sl.toFixed(1)} cm`); read('wall', walled ? '세웠어요' : '없어요');
    for (const o of names) KIT.relabel(o.s, il > o.cm ? `${o.n} 잠김` : o.n, { size: 0.34 });
    el.dataset.level = `${sl.toFixed(1)},${il.toFixed(1)}`;
  }
  const record = () => {
    const key = [`${goal} cm`, walled ? '있음' : '없음'];
    const [wet, dry] = walled && goal === 4 ? ['둑 앞 바닷가만', DRY] : RESULT[goal];
    if (!rows.some((r) => r[0] === key[0] && r[1] === key[1])) rows.push([...key, wet, dry]);
    table(rows); opts.onRecord?.(rows);
  };
  const guideJug = () => { need(el, '[data-act="pour"]'); hint({ from: () => jug.localToWorld(new THREE.Vector3(-0.55, -0.1, 0.6)), to: () => jug.position, far: 0, label: '물병을 꾹 눌러요' }); };
  function start() { if (holding || draining || (phase !== 1 && phase !== 3) || sl >= 6) return; holding = true; hint(null); need(el, null); target = goal; }
  function stop() { holding = false; }
  function reached() {
    holding = false; stream.visible = false; record();
    if (goal < 6) {
      const msg = walled ? (goal === 2 ? '2 cm! 둑 앞 바닷가만 잠겼어요.' : '4 cm! 둑이 물을 막아서 낮은 집이 안 잠겼어요.') : goal === 2 ? '2 cm! 바닷가의 낮은 땅이 잠겼어요.' : '4 cm! 낮은 곳의 집까지 잠겼어요.';
      goal += 2; tip(`${msg} 2 cm 더 부어요.`); guideJug();
    } else if (!walled) {
      phase = 2; step(2); $pour.disabled = true; $wall.hidden = false; need(el, '[data-act="wall"]'); guide.visible = true;
      tip('6 cm! 낮은 집과 길이 잠기고 높은 집만 남았어요. 둑을 끌어 주황색 선에 세워요.');
      hint({ from: () => wall.position.clone().add(new THREE.Vector3(0, 1, 0)), to: () => new THREE.Vector3(WALLX, 1.7, 0), far: 0.8, label: '둑을 끌어요' });
    } else {
      phase = 4; $pour.disabled = true; hint(null);
      tip(`6 cm가 되니 물이 둑을 넘었어요! 둑은 둑 높이까지만 막아 줘요.${guess === 'skip' ? '' : ` (내 예상: ${guess})`}`);   // 'skip': 자동 모드에서 예상을 안 누름
    }
  }
  function build() {
    if (phase !== 2 || draining) return;
    hint(null); need(el, null); lab.show(); $wall.hidden = true; guide.visible = false; draining = true;
    const from = { x: wall.position.x, z: wall.position.z, r: wall.rotation.y, s: wall.scale.x, y: wall.position.y };
    lab.tween(0.5, (u) => { wall.position.set(from.x + (WALLX - from.x) * u, from.y * (1 - u) + Math.sin(Math.PI * u) * 1.2, from.z * (1 - u)); wall.rotation.y = from.r * (1 - u); wall.scale.setScalar(from.s + (1 - from.s) * u); }, () => {
      walled = true; const top = sl;
      tip('둑을 세웠어요. 물을 빼는 중이에요.');
      lab.tween(1.2, (u) => { sl = il = top * (1 - u); draw(); }, () => {
        sl = il = 0; draining = false; goal = 2; phase = 3; $pour.disabled = false; draw(); guideJug();
        tip('똑같이 2 cm씩 다시 부어요. 이번에는 둑이 있어요.');
      });
    });
  }
  const lip = new THREE.Vector3();
  lab.frames.add((dt) => {
    const tilt = holding ? -1.15 : 0;
    jug.rotation.z += (tilt - jug.rotation.z) * Math.min(1, dt * 9);
    let changed = false;
    if (holding && jug.rotation.z < -0.9) {
      sl = Math.min(target, sl + dt * SPEED); changed = true;
    }
    const want = !walled || sl > WALLH ? sl : 0;
    if (!draining && Math.abs(il - want) > 0.001) { il = walled && sl > WALLH ? Math.min(want, il + dt * 9) : want; changed = true; }
    stream.visible = holding && jug.rotation.z < -0.9;
    if (stream.visible) {
      flow += dt * 18;
      const a = inner.localToWorld(lip.set(0.55, 1.15, 0));
      const y1 = Math.max(Y0 + sl * C.CM, land(a.x, 0));
      stream.position.set(a.x + 0.02, (a.y + y1) / 2, a.z); stream.scale.set(1 + 0.15 * Math.sin(flow), Math.max(0.05, a.y - y1), 1 + 0.15 * Math.cos(flow));
    }
    if (changed) draw();
    if (holding && sl >= target && il >= (walled && sl <= WALLH ? 0 : sl) - 0.01) reached();
  });
  function choose(v) {
    guess = v; phase = 1; step(1); $pour.disabled = false; guideJug();
    tip('물병을 누르고 있으면 바닷물이 2 cm 높아져요.');
  }
  function reset() {
    lab.clear(); phase = 0; guess = ''; sl = il = 0; holding = false; walled = false; draining = false; goal = 2; rows = []; table(rows);
    $pour.disabled = true; $wall.hidden = true; guide.visible = false; parkWall(); jug.rotation.z = 0; stream.visible = false; need(el, null); hint(null); step(0); draw();
    tip('바닷물이 6 cm까지 높아지면 어디까지 잠길까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => ((phase === 1 || phase === 3) && ray.intersectObject(jugBox).length ? { jug: true } : phase === 2 && !draining && ray.intersectObject(wallBox).length ? { wall: true } : null),
    down: (h, ray) => { if (h.jug) { start(); return; } hint(null); wall.scale.setScalar(1); wall.rotation.y = 0; const p = onFloor(THREE, ray, 1, pt); if (p) wall.position.set(p.x, 0.6, p.z); },
    move: (h, ray) => {
      if (!h.wall || phase !== 2 || draining) return;
      const p = onFloor(THREE, ray, 1, pt); if (!p) return;
      wall.position.set(clamp(p.x, -2.8, 2.8), 0.6, clamp(p.z, -0.8, 3));
    },
    up: (h) => {
      if (h.jug) { stop(); if ((phase === 1 || phase === 3) && sl < target) { tip('물병을 놓으니 멈췄어요. 다시 눌러 부어요.'); guideJug(); } return; }
      if (phase !== 2 || draining) return;
      if (Math.abs(wall.position.x - WALLX) < 0.8 && wall.position.z < 1.8) build(); else { parkWall(); tip('둑을 주황색 선까지 끌어다 놓아요.'); }
    },
  });
  holdButton(lab, $pour, start, () => { stop(); if ((phase === 1 || phase === 3) && sl < target) { tip('손을 떼니 멈췄어요. 다시 눌러 부어요.'); guideJug(); } });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), wall: build, reset });
  reset();
  // 자동 모드: 2 · 4 · 6 cm까지 붓고, 둑을 세운 뒤 똑같이 다시 붓는다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      stop(); reset();
      say('바닷물이 6 cm까지 높아지면 어디까지 잠길까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      await wait(800);
      const pour3 = async () => {
        for (let i = 0; i < 3; i++) {
          lab.show();
          try { start(); await until(() => !holding, 6e5); } finally { stop(); }
          await wait(2800);
        }
      };
      await pour3();
      click($wall);
      await until(() => phase === 3, 6e5);
      await wait(1800);
      await pour3();
    },
  });
  lab.stage._cleanups.push(() => runner.stop());
  return { get rows() { return rows; }, pause: stop, dispose: lab.dispose };
}
