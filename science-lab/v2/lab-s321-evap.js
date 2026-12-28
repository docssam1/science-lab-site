// 3-2 2단원 「바닷물과 수돗물을 끓이면 무엇이 남을까요?」 — 증발 접시 두 개에 같은 양을 담고, 끓이고, 돋보기로 남은 것을 살핀다.
// 결과 말은 교재 표 그대로(바닷물: 하얀 알갱이가 많이 남아요 / 수돗물: 남는 것이 거의 없어요).
import { autoRun } from './auto-run.js';
import { dragger, onFloor, shadows, proxy, deskMat, clamp } from './lab-mag-common.js';
import { holdButton } from './lab-s42-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const DX = 1.8, DISH = 1.5, BASE = 0.615, FULL = 0.24, BEAK_Z = 2.95, SIDE = [-1, 1], BOIL = 5, LENS_Y = 1.7;
const NAME = ['바닷물', '수돗물'], AFTER = ['하얀 알갱이가 많이 남아요', '남는 것이 거의 없어요'];
const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export async function mountSeaEvap(el, opts = {}) {
  const lab = await open321(el, {
    name: 'sea-evap', aria: '가열 장치 위의 증발 접시 두 개와 바닷물 비커, 수돗물 비커. 비커를 접시로 끌어 물을 담아요.',
    steps: ['예상하기', '담고 끓이기', '살펴보기'],
    choices: choice('sea', '바닷물') + choice('tap', '수돗물'),
    cells: [['sea', '바닷물 접시'], ['tap', '수돗물 접시']],
    buttons: `<button type="button" class="btn primary hold" data-act="boil" hidden>꾹 눌러 끓여요</button>${AGAIN}`,
    head: ['언제', '바닷물', '수돗물'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const W = await import('../tools/textbook-3d/parts-water.js');
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 9, 6.4, { z: 1, color: 0xe4d2ae });
  const basic = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
  const clear = (color, opacity) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.06, clearcoat: 1, depthWrite: false });
  const still = (o) => { o.userData.noFrame = true; o.userData.noShadow = true; return o; };

  const sides = SIDE.map((sign, i) => {
    const x = sign * DX, g = new THREE.Group(); g.position.x = x; world.add(g);
    W.hotplate(g);
    const rings = [], ringMat = basic(0x746a60);
    g.children.forEach((c) => { if (c.material?.color?.getHex() === 0xe8662e) { c.material = ringMat; rings.push(c); } });
    const dish = W.dish(g, 0, 0, DISH); dish.position.y = 0.575;
    for (const [a, b] of [[0.55, 0.3], [0.74, 0.06], [0.42, 0.56]]) { const s = W.ball(g, a, 0.68, b, 0.09, 0.065, 0.08, P.matte(0xa9805c)); s.rotation.set(a, b * 3, a); }
    const water = still(new THREE.Mesh(new THREE.CylinderGeometry(1.34, 1.28, 1, 48), clear(0x8fd0ee, 0.62)));
    const edge = still(new THREE.Mesh(new THREE.TorusGeometry(1.33, 0.016, 8, 72), basic(0xffffff))); edge.rotation.x = Math.PI / 2;
    g.add(water, edge);
    plate(lab, g, NAME[i], 1.75, 0.56, { x: 0, y: 0.32, z: 1.56, rx: -0.25 });
    // 끓을 때 올라오는 방울과 김
    const pops = Array.from({ length: 12 }, (_, k) => { const a = k * 2.4, r = 1.1 * Math.sqrt(rnd(k + i * 20)); const b = still(W.ball(g, r * Math.cos(a), BASE + 0.05, r * Math.sin(a), 0.07, 0.05, 0.07, basic(0xffffff, { transparent: true, opacity: 0.9 }))); b.visible = false; return b; });
    const puffs = Array.from({ length: 10 }, (_, k) => { const m = still(W.cloud(g, 0, 1, 0, 1.1, 0.4, 0x9db6c8)); m.visible = false; return m; });

    const beaker = new THREE.Group(); world.add(beaker);
    W.beaker(beaker, 0, 0, 0, { r: 0.72, h: 1.5 });
    const juice = still(new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 1, 40), clear(0x8fd0ee, 0.65))); beaker.add(juice);
    plate(lab, beaker, NAME[i], 1.6, 0.56, { x: 0, y: 0.42, z: 0.86, rx: -0.3 });
    const grab = proxy(THREE, beaker, 1.9, 2, 1.9, 0, 0.9, 0);
    const stream = still(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 1, 12), clear(0x6fc0ea, 0.8))); stream.visible = false; world.add(stream);
    return { i, sign, x, g, rings, ringMat, water, edge, pops, puffs, beaker, juice, grab, stream, level: 0, fill: 0.95, poured: false, seen: 0 };
  });

  // 바닷물 접시에 남는 하얀 알갱이, 수돗물 접시의 옅은 자국
  const N = 420, white = P.matte(0xfdfcf8, { roughness: 0.5 });
  const salt = still(new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), white, N));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  for (let k = 0; k < N; k++) {
    const j = (k * 181) % N, a = j * 2.39996, r = 1.2 * Math.sqrt((j + 0.5) / N), rim = clamp((r / 1.2 - 0.55) / 0.4, 0, 1), s = 0.045 + 0.06 * rnd(j) * (0.4 + rim);
    pos.set(r * Math.cos(a), BASE + s * 0.35, r * Math.sin(a)); e.set(rnd(j) * 0.4, rnd(j + 1) * 3, rnd(j + 2) * 0.4);
    salt.setMatrixAt(k, m4.compose(pos, q.setFromEuler(e), sc.set(s * 1.4, s * (0.7 + rim * 0.8), s * 1.4)));
  }
  salt.count = 0; salt.frustumCulled = false; sides[0].g.add(salt);
  const crust = still(new THREE.Mesh(new THREE.TorusGeometry(1.17, 0.06, 10, 80), white)); crust.rotation.x = Math.PI / 2; crust.position.y = BASE + 0.04; crust.visible = false; sides[0].g.add(crust);
  const mark = still(new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.012, 8, 72), basic(0xaab5ba, { transparent: true, opacity: 0.7 }))); mark.rotation.x = Math.PI / 2; mark.position.y = BASE + 0.01; mark.visible = false; sides[1].g.add(mark);

  // 돋보기: 접시 위에 가져가면 렌즈에 크게 보인다
  const views = ['sea', 'tap', 'none'].map((kind) => {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    g.fillStyle = kind === 'none' ? 'rgba(214,238,250,.28)' : '#8298a4'; g.beginPath(); g.arc(256, 256, 256, 0, 7); g.fill();
    if (kind === 'sea') for (let k = 0; k < 130; k++) {
      const a = k * 2.39996, r = 250 * Math.sqrt((k + 0.5) / 130), s = 22 + 30 * rnd(k);
      g.save(); g.translate(256 + r * Math.cos(a), 256 + r * Math.sin(a)); g.rotate(rnd(k + 5) * 3);
      g.fillStyle = '#c9d3d8'; g.fillRect(-s / 2 + 5, -s / 2 + 6, s, s);
      g.fillStyle = '#ffffff'; g.fillRect(-s / 2, -s / 2, s, s);
      g.fillStyle = '#e8eef1'; g.fillRect(-s / 4, -s / 4, s / 2, s / 2); g.restore();
    }
    if (kind === 'tap') { g.strokeStyle = 'rgba(232,238,240,.55)'; g.lineWidth = 5; g.beginPath(); g.arc(150, 330, 250, -1.6, 0.3); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
  const lens = new THREE.Group(); world.add(lens);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(1.02, 64), basic(0xffffff, { map: views[2], transparent: true, depthWrite: false }));
  glass.renderOrder = 12;
  const hoopM = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.11, 16, 72), P.paint(0x2f6b4a));
  lens.add(glass, hoopM);
  P.tube(lens, [[0.76, -0.76, 0], [1.45, -1.45, 0]], 0.14, P.paint(0x5a3d22));
  still(glass); still(hoopM);
  const lensGrab = proxy(THREE, lens, 3, 3, 0.6, 0.3, -0.3, 0);
  shadows(world);

  let guess = null, phase = 'guess', p = 0, boiling = false, clock = 0, over = -1;
  const boil = el.querySelector('[data-act="boil"]');
  const report = () => {
    const rows = [];
    if (sides.every((s) => s.poured)) rows.push(['끓이기 전', '맑고 투명해요', '맑고 투명해요']);
    if (phase === 'done') rows.push(['끓인 뒤', ...AFTER]);
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
  };
  const cell = () => {
    sides.forEach((s) => {
      const t = phase === 'done' || s.seen ? (s.i ? '거의 없어요' : '하얀 알갱이')
        : p >= 1 ? '?' : p > 0 ? (boiling ? '끓는 중' : '멈춤') : s.poured ? '맑은 물' : '비었어요';
      read(s.i ? 'tap' : 'sea', t);
    });
  };
  function draw() {
    sides.forEach((s) => {
      const h = s.level * FULL * (1 - p);
      s.water.visible = s.edge.visible = h > 0.006;
      s.water.scale.y = Math.max(h, 0.001); s.water.position.y = BASE + h / 2; s.edge.position.y = BASE + h;
      const jh = Math.max(0.001, s.fill);
      s.juice.visible = s.fill > 0.02; s.juice.scale.y = jh; s.juice.position.y = 0.05 + jh / 2;
    });
    salt.count = Math.round(N * clamp((p - 0.45) / 0.55, 0, 1));
    crust.visible = p > 0.8;
    mark.visible = p > 0.95;
  }
  const home = (s) => { s.beaker.position.set(s.x, 0, BEAK_Z); s.beaker.rotation.set(0, 0, 0); s.beaker.scale.setScalar(1); s.beaker.visible = true; };
  const lensHome = () => { lens.position.set(0, LENS_Y - 0.5, 3.2); over = -1; glass.material.map = views[2]; };
  const center = (s) => new THREE.Vector3(s.x, BASE, 0);
  const guide = () => {
    need(el, null);
    if (phase === 'pour') {
      const s = sides.find((v) => !v.poured && !v.busy);
      if (s) hint({ from: () => s.beaker.localToWorld(new THREE.Vector3(0, 1.1, 0)), to: () => center(s), label: '접시로 끌어 부어요', far: 0.8 }); else hint(null);
    } else if (phase === 'boil') { hint(null); need(el, '[data-act="boil"]'); }
    else if (phase === 'look') {
      const s = sides.find((v) => !v.seen);
      if (s) hint({ from: () => lens, to: () => new THREE.Vector3(s.x, LENS_Y, 0.95), label: '돋보기를 끌어요', far: 0.8 });
    } else hint(null);
  };
  function pour(s) {
    s.busy = true; hint(null);
    const from = s.beaker.position.clone(), to = new THREE.Vector3(s.x + s.sign * 1.45, 2.15, 0.1), tilt = s.sign * 1.3;
    lab.tween(0.5, (u) => { s.beaker.position.lerpVectors(from, to, u); s.beaker.rotation.z = tilt * u; }, () => {
      const lip = s.beaker.localToWorld(new THREE.Vector3(-s.sign * 0.72, 1.52, 0));
      s.stream.visible = true; s.stream.position.set(lip.x - s.sign * 0.08, (lip.y + BASE) / 2, lip.z); s.stream.scale.y = Math.max(0.1, lip.y - BASE);
      lab.tween(1.2, (u) => { s.level = u; s.fill = 0.95 * (1 - u); draw(); }, () => {
        s.stream.visible = false; s.poured = true; s.busy = false;
        lab.tween(0.35, (u) => { s.beaker.scale.setScalar(1 - u * 0.99); }, () => { s.beaker.visible = false; });
        cell(); report();
        if (sides.every((v) => v.poured)) {
          phase = 'boil'; el.dataset.state = 'boil'; boil.hidden = false;
          tip('두 접시에 같은 양을 담았어요. 진짜 실험은 선생님이 끓여요. 아래 단추를 꾹 눌러 끓여요.');
        } else tip(`${NAME[s.i]}을 담았어요. 이번에는 ${NAME[1 - s.i]}을 같은 양만큼 부어요.`);
        guide();
      });
    });
  }
  function boiled() {
    boiling = false; phase = 'look'; el.dataset.state = 'look'; boil.hidden = true; step(2);
    lensHome(); lens.visible = true; cell();
    tip('물이 모두 날아갔어요. 돋보기를 두 접시 위로 끌어 남은 것을 살펴봐요.');
    guide();
  }
  function finish() {
    phase = 'done'; el.dataset.state = 'done'; hint(null); cell(); report();
    tip(`바닷물에는 소금 같은 물질이 많이 녹아 있어서 하얀 알갱이가 많이 남아요. ${guess === 'skip' ? '' : guess === 'sea' ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; p = 0; boiling = false; boil.hidden = true;
    sides.forEach((s) => { s.level = 0; s.fill = 0.95; s.poured = false; s.busy = false; s.seen = 0; s.wait = 0; s.stream.visible = false; home(s); });
    lens.visible = false; lensHome(); draw(); cell(); report(); step(0); need(el, null); hint(null); el.dataset.state = 'guess';
    tip('바닷물과 수돗물을 끓여요. 물이 모두 날아가면 하얀 알갱이가 많이 남는 것은 어느 쪽일까요?');
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (phase === 'look' || phase === 'done') return lens.visible && ray.intersectObject(lensGrab).length ? { lens: true } : null;
      const s = sides.find((v) => !v.poured && !v.busy && ray.intersectObject(v.grab).length);
      return s ? { s } : null;
    },
    down: (h, ray) => {
      if (!guess) { tip('먼저 어느 쪽에 더 많이 남을지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      if (h.s && phase !== 'pour') { h.locked = true; return; }
      const obj = h.lens ? lens : h.s.beaker, y = h.lens ? LENS_Y : 1.2;
      h.y = y; const at = onFloor(THREE, ray, y, pt);
      h.off = at ? [obj.position.x - at.x, obj.position.z - at.z] : [0, 0];
      h.obj = obj; hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const at = onFloor(THREE, ray, h.y, pt); if (!at) return;
      h.obj.position.set(clamp(at.x + h.off[0], -3.1, 3.1), h.y, clamp(at.z + h.off[1], -0.8, 3.6));
      h.d = sides.map((s) => ray.ray.distanceToPoint(center(s)));
    },
    up: (h) => {
      if (h.locked) return;
      if (h.s) {
        const d = h.d || [9, 9], n = d[0] < d[1] ? 0 : 1;
        if (d[n] < 1.55 && n === h.s.i) { pour(h.s); return; }
        home(h.s);
        tip(d[n] < 1.55 ? `${NAME[h.s.i]}은 ‘${NAME[h.s.i]}’ 접시에 부어요.` : '비커를 접시 위까지 끌어요.');
      }
      guide();
    },
  });
  const choose = (k) => {
    if (guess) return;
    guess = k; phase = 'pour'; step(1); el.dataset.state = 'pour';
    tip('좋아요! 비커를 끌어 같은 이름의 접시에 물을 부어요.'); guide();
  };
  onChoose(lab, el, { guess: choose, again: reset });
  const stopBoil = () => {
    if (!boiling) return;
    boiling = false; cell();
    if (phase === 'boil' && p < 1) { tip('손을 떼면 멈춰요. 물이 다 날아갈 때까지 꾹 눌러요.'); need(el, '[data-act="boil"]'); }
  };
  const startBoil = () => { if (phase !== 'boil') return; boiling = true; need(el, null); cell(); tip('부글부글 끓어요. 접시 속 물을 지켜봐요.'); };
  holdButton(lab, boil, startBoil, stopBoil);
  let autoHeat = 0;   // 자동 모드가 끓이는 동안 계속 새로 쓰는 시각. 끊기면(멈춤·그만) 불을 끈다.

  lab.frames.add((dt) => {
    clock += dt;
    if (autoHeat && performance.now() - autoHeat > 800) { autoHeat = 0; stopBoil(); }
    if (boiling && phase === 'boil') { p = Math.min(1, p + dt / BOIL); draw(); if (p >= 1) boiled(); }
    sides.forEach((s) => {
      s.ringMat.color.setHex(boiling ? 0xff6a2a : 0x746a60);
      const h = s.level * FULL * (1 - p);
      s.pops.forEach((b, k) => {
        b.visible = boiling && h > 0.02;
        if (b.visible) { const f = (clock * 2.6 + rnd(k)) % 1; b.position.y = BASE + h * f + 0.02; b.scale.set(0.05 + 0.06 * f, 0.04 + 0.04 * f, 0.05 + 0.06 * f); }
      });
      s.puffs.forEach((m, k) => {
        m.visible = boiling;
        if (!boiling) return;
        const f = (clock * 0.55 + k / s.puffs.length) % 1;
        m.position.set(Math.sin(k * 2.1 + clock) * (0.25 + 0.5 * f), 0.95 + f * 1.9, 0.5 * Math.cos(k * 1.3));
        m.scale.setScalar(0.6 + f * 0.8); m.material.opacity = 0.5 * (1 - f);
      });
    });
    if (lens.visible && (phase === 'look' || phase === 'done')) {
      const n = sides.findIndex((s) => Math.hypot(lens.position.x - s.x, lens.position.z - 0.95) < 1.25);
      if (n !== over) {
        over = n; glass.material.map = views[n < 0 ? 2 : n];
        if (n >= 0 && phase === 'look') tip(n ? '수돗물 접시예요. 남은 것이 거의 안 보여요.' : '바닷물 접시예요. 하얀 알갱이가 가득해요.');
      }
      if (n >= 0 && phase === 'look' && !sides[n].seen) {
        sides[n].wait = (sides[n].wait || 0) + dt;
        if (sides[n].wait > 0.6) { sides[n].seen = 1; cell(); if (sides.every((s) => s.seen)) finish(); else guide(); }
      }
    }
  });
  lens.rotation.x = -(Math.PI / 2 - 0.72);
  stage.fitMargin = 1.05;
  stage.setView({ theta: 0, phi: 0.72, frame: [[-3.45, 0, -1.4], [3.45, 1.5, 3.7]] });
  reset();

  // 자동 모드: 두 접시에 물을 담고, 끓이고, 돋보기로 남은 것을 살핀다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || sides.some((s) => s.poured || s.busy)) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      for (const s of sides) {
        hint(null); s.busy = true;
        say(`${NAME[s.i]}을 ‘${NAME[s.i]}’ 접시에 부어요.`);
        const from = s.beaker.position.clone(), to = new THREE.Vector3(s.x + s.sign * 1.2, 1.7, 0.8);
        let put = false;
        try {
          await tween(1200, (u) => s.beaker.position.lerpVectors(from, to, u));
          put = true; pour(s);
        } finally { if (!put) { s.busy = false; home(s); } }
        await until(() => s.poured, 600000);
        hint(null); await wait(1500);
      }
      say('두 접시에 같은 양을 담았어요. 이제 끓여요.');
      await wait(2000);
      while (phase === 'boil') { autoHeat = performance.now(); if (!boiling) startBoil(); await wait(40); }
      autoHeat = 0;
      say('물이 모두 날아갔어요. 돋보기로 남은 것을 살펴봐요.');
      hint(null); await wait(2000);
      for (const s of sides) {
        hint(null);
        const from = lens.position.clone(), to = new THREE.Vector3(s.x, LENS_Y, 0.95);
        await tween(1500, (u) => lens.position.lerpVectors(from, to, u));
        await until(() => s.seen, 600000);
        hint(null); await wait(3000);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: stopBoil, dispose: lab.dispose,
    at: (what, i) => lab.screenOf(what === 'beaker' ? sides[i].beaker.localToWorld(new THREE.Vector3(0, 0.9, 0)) : what === 'dish' ? center(sides[i]) : what === 'lens' ? lens : new THREE.Vector3(sides[i].x, LENS_Y, 0.95)),
  };
}
