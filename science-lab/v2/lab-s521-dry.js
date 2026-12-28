// 5-2 1단원 「소금물에서 물만 날려 보내면 무엇이 남을까요?」 — 소금물을 두 접시에 담아 하나는 가열하고 하나는 햇볕에 둔다.
// 가열하면 빨리, 햇볕에서는 천천히 물이 날아가고 두 접시 모두 하얀 소금이 남는다.
import { open521, dragger, onFloor, shadows, proxy, deskMat, clamp, holdButton, choice, onChoose, plate, need, AGAIN, rnd } from './lab-s521-common.js';
import { autoRun } from './auto-run.js';

const DX = 1.72, BASE = 0.66, FULL = 0.24, BEAK_Z = 3.2, HOT = 4.5, SUN = 11, R = 1.25;
const WATER = 0x8fd0ee;

export async function mountSaltDry(el, opts = {}) {
  const lab = await open521(el, {
    name: 'salt-dry', aria: '가열 장치 위의 접시와 햇볕 드는 창가의 접시, 그리고 소금물 비커. 비커를 끌어 두 접시에 담아요.',
    steps: ['예상하기', '담기', '물 날리기'],
    choices: choice('salt', '하얀 소금') + choice('none', '아무것도 안 남아요'),
    cells: [['hot', '가열 장치 접시'], ['sun', '햇볕 접시']],
    buttons: `<button type="button" class="btn primary hold" data-act="time" hidden>꾹 눌러 시간을 보내요</button>${AGAIN}`,
    head: ['언제', '가열 장치', '햇볕'],
  });
  if (!lab) return {};
  const { THREE, P, stage, world, read, tip, table, step, hint } = lab;
  const W = await import('../tools/textbook-3d/parts-water.js');
  if (!el.isConnected) return {};
  deskMat(lab, world, 8.2, 6.2, { z: 0.8, color: 0xe4d2ae });

  // 왼쪽: 가열 장치
  const stove = new THREE.Group(); stove.position.set(-DX, 0, 0); world.add(stove);
  const inner = new THREE.Group(); inner.scale.set(0.86, 1, 0.9); stove.add(inner);
  W.hotplate(inner);
  const rings = [], ringMat = lab.basic(0x746a60);
  inner.children.forEach((c) => { if (c.material?.color?.getHex() === 0xe8662e) { c.material = ringMat; rings.push(c); } });
  // 오른쪽: 창가의 받침과 창, 해
  const sill = new THREE.Group(); sill.position.set(DX, 0, 0); world.add(sill);
  P.box(sill, 3.1, 0.56, 2.7, P.matte(0x8a6a4a), 0, 0.3, 0, 0.1);
  const frame = P.paint(0xf6f4ee);
  P.box(sill, 2.8, 1.9, 0.08, lab.basic(0xbfe2f6), 0, 1.55, -1.62, 0.03);
  for (const x of [-1.42, 0, 1.42]) P.box(sill, 0.12, 2.05, 0.16, frame, x, 1.55, -1.57, 0.03);
  for (const y of [0.56, 2.56]) P.box(sill, 2.96, 0.12, 0.16, frame, 0, y, -1.57, 0.03);
  const sun = W.ball(sill, 0.72, 2.02, -1.52, 0.3, 0.3, 0.05, lab.basic(0xffc62e));
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; P.line(sill, [0.72 + 0.4 * Math.cos(a), 2.02 + 0.4 * Math.sin(a), -1.5], [0.72 + 0.56 * Math.cos(a), 2.02 + 0.56 * Math.sin(a), -1.5], lab.basic(0xffc62e), 0.03); }
  lab.still(sun);
  plate(lab, stove, '가열 장치', 1.9, 0.56, { x: -0.25, y: 0.36, z: 1.5, rx: -0.4 });
  plate(lab, sill, '햇볕 드는 창가', 2.2, 0.56, { x: 0.3, y: 0.36, z: 1.5, rx: -0.4 });

  const N = 260, white = P.matte(0xfdfcf8, { roughness: 0.4 });
  const sides = [-1, 1].map((sign, i) => {
    const x = sign * DX, g = new THREE.Group(); g.position.x = x; world.add(g);
    const dish = W.dish(g, 0, 0, R); dish.position.y = 0.6;
    const water = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(R - 0.14, R - 0.18, 1, 48), lab.clearMat(WATER, 0.6)), 2);
    const edge = lab.still(new THREE.Mesh(new THREE.TorusGeometry(R - 0.14, 0.018, 8, 72), lab.basic(0xffffff)), 3); edge.rotation.x = Math.PI / 2;
    g.add(water, edge);
    const salt = lab.still(new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), white, N));
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
    for (let k = 0; k < N; k++) {
      const j = (k * 111) % N, a = j * 2.39996, r = (R - 0.2) * Math.sqrt((j + 0.5) / N), s = 0.055 + 0.075 * rnd(j + i);
      pos.set(r * Math.cos(a), BASE + s * 0.3, r * Math.sin(a)); e.set(rnd(j) * 0.4, rnd(j + 1) * 3, rnd(j + 2) * 0.4);
      salt.setMatrixAt(k, m4.compose(pos, q.setFromEuler(e), sc.set(s * 1.4, s, s * 1.4)));
    }
    salt.count = 0; salt.frustumCulled = false; g.add(salt);
    const pops = Array.from({ length: 10 }, (_, k) => { const a = k * 2.4, r = 0.95 * Math.sqrt(rnd(k + i * 20)); const b = lab.still(W.ball(g, r * Math.cos(a), BASE, r * Math.sin(a), 0.06, 0.04, 0.06, lab.basic(0xffffff, { transparent: true, opacity: 0.9 })), 4); b.visible = false; return b; });
    const puffs = Array.from({ length: 8 }, () => { const m = lab.still(W.cloud(g, 0, 1, 0, 1.0, 0.4, 0x9db6c8), 9); m.visible = false; return m; });
    return { i, sign, x, g, water, edge, salt, pops, puffs, level: 0, p: 0, poured: false };
  });

  // 소금물 비커
  const beaker = new THREE.Group(); world.add(beaker);
  W.beaker(beaker, 0, 0, 0, { r: 0.72, h: 1.5 });
  const juice = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 1, 40), lab.clearMat(WATER, 0.66)), 2); beaker.add(juice);
  plate(lab, beaker, '소금물', 1.3, 0.54, { x: 0, y: 0.42, z: 0.86, rx: -0.35 });
  const grab = proxy(THREE, beaker, 2, 2.2, 2, 0, 0.9, 0);
  const stream = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 1, 12), lab.clearMat(0x6fc0ea, 0.85)), 5); stream.visible = false; world.add(stream);
  shadows(world);

  let guess = null, phase = 'guess', fill = 0.95, running = false, clock = 0, rows = [];
  const time = el.querySelector('[data-act="time"]');
  const report = () => { lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const word = (s) => (s.p >= 1 ? '하얀 소금' : !s.poured ? '비었어요' : s.p > 0 ? '물이 줄어요' : '소금물');
  const cell = () => { read('hot', phase === 'guess' ? '?' : word(sides[0])); read('sun', phase === 'guess' ? '?' : word(sides[1])); };
  function draw() {
    sides.forEach((s) => {
      const h = s.level * FULL * (1 - s.p);
      s.water.visible = s.edge.visible = h > 0.006;
      s.water.scale.y = Math.max(h, 0.001); s.water.position.y = BASE + h / 2; s.edge.position.y = BASE + h;
      s.salt.count = Math.round(N * clamp((s.p - 0.4) / 0.6, 0, 1));
    });
    juice.visible = fill > 0.02; juice.scale.y = Math.max(fill, 0.001); juice.position.y = 0.05 + fill / 2;
  }
  const home = () => { beaker.position.set(0, 0, BEAK_Z); beaker.rotation.set(0, 0, 0); };
  const center = (s) => new THREE.Vector3(s.x, BASE, 0);
  const guide = () => {
    need(el, null);
    const s = sides.find((v) => !v.poured);
    if (phase === 'pour' && s) hint({ from: () => beaker.localToWorld(new THREE.Vector3(0, 1.1, 0)), to: () => center(s), label: '접시로 끌어 담아요', far: 0.8 });
    else { hint(null); if (phase === 'dry') need(el, '[data-act="time"]'); }
  };
  function pour(s) {
    phase = 'busy'; hint(null);
    const from = beaker.position.clone(), to = new THREE.Vector3(s.x - s.sign * 1.4, 2.15, 0.05), tilt = -s.sign * 1.3, was = fill;
    lab.tween(0.5, (u) => { beaker.position.lerpVectors(from, to, u); beaker.rotation.z = tilt * u; }, () => {
      const lip = beaker.localToWorld(new THREE.Vector3(s.sign * 0.72, 1.52, 0));
      stream.visible = true; stream.position.set(lip.x + s.sign * 0.08, (lip.y + BASE) / 2, lip.z); stream.scale.y = Math.max(0.1, lip.y - BASE);
      lab.tween(1.1, (u) => { s.level = u; fill = was - 0.45 * u; draw(); }, () => {
        stream.visible = false; s.poured = true;
        const back = beaker.position.clone();
        lab.tween(0.45, (u) => { beaker.position.lerpVectors(back, new THREE.Vector3(0, 0, BEAK_Z), u); beaker.rotation.z = tilt * (1 - u); }, () => {
          cell();
          if (sides.every((v) => v.poured)) {
            phase = 'dry'; step(2); lab.state('dry'); time.hidden = false;
            rows = [['담았을 때', '소금물', '소금물']]; report();
            tip('두 접시에 소금물을 담았어요. 아래 단추를 꾹 눌러 시간을 보내요. 진짜 실험에서 불은 선생님이 켜요.');
          } else { phase = 'pour'; tip('남은 소금물을 다른 접시에도 담아요.'); }
          guide();
        });
      });
    });
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; fill = 0.95; running = false; rows = [];
    sides.forEach((s) => { s.level = 0; s.p = 0; s.poured = false; });
    time.hidden = true; stream.visible = false; home(); draw(); cell(); report(); step(0); need(el, null); hint(null); lab.state('guess');
    tip('소금물을 접시에 담아 물을 날려 보내요. 물이 모두 없어지면 접시에 무엇이 남을까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => ((phase === 'guess' || phase === 'pour') && ray.intersectObject(grab).length ? {} : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 무엇이 남을지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      const at = onFloor(THREE, ray, 1.2, pt); h.off = at ? [beaker.position.x - at.x, beaker.position.z - at.z] : [0, 0]; hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const at = onFloor(THREE, ray, 1.2, pt); if (!at) return;
      beaker.position.set(clamp(at.x + h.off[0], -3, 3), 1.2, clamp(at.z + h.off[1], -0.6, 3.2));
      h.d = sides.map((s) => ray.ray.distanceToPoint(center(s)));
    },
    up: (h) => {
      if (h.locked) return;
      const d = h.d || [9, 9], n = d[0] < d[1] ? 0 : 1;
      if (d[n] < 1.45 && !sides[n].poured) { pour(sides[n]); return; }
      home(); tip(d[n] < 1.45 ? '이 접시는 이미 담았어요. 다른 접시에 담아요.' : '비커를 접시 위까지 끌어요.'); guide();
    },
  });
  const start = (k) => {
    if (guess) return;
    guess = k; phase = 'pour'; step(1); lab.state('pour'); cell();
    tip('좋아요! 소금물 비커를 끌어 접시 두 개에 하나씩 담아요.'); guide();
  };
  onChoose(lab, el, { guess: start, again: reset });
  const stop = () => {
    if (!running) return;
    running = false;
    if (phase === 'dry') { tip(sides[0].p >= 1 ? '햇볕 접시에는 아직 물이 있어요. 더 꾹 눌러요.' : '손을 떼면 시간이 멈춰요. 계속 꾹 눌러요.'); need(el, '[data-act="time"]'); }
  };
  const run = () => { if (phase !== 'dry') return; running = true; need(el, null); tip('가열 장치 접시와 햇볕 접시의 물을 견주어 봐요.'); };
  holdButton(lab, time, run, stop);
  lab.frames.add((dt) => {
    clock += dt;
    if (running && phase === 'dry') {
      const was = sides[0].p;
      sides[0].p = Math.min(1, sides[0].p + dt / HOT); sides[1].p = Math.min(1, sides[1].p + dt / SUN);
      if (was < 1 && sides[0].p >= 1) { rows = [...rows, ['조금 뒤', '하얀 소금', '물이 아직 남아요']]; report(); tip('가열 장치 접시는 벌써 말랐어요. 계속 꾹 눌러 햇볕 접시도 지켜봐요.'); }
      if (sides[1].p >= 1) {
        phase = 'done'; running = false; lab.state('done'); step(3); time.hidden = true; need(el, null);
        rows = [...rows, ['한참 뒤', '하얀 소금', '하얀 소금']]; report();
        tip(`물은 수증기가 되어 날아가고 하얀 소금이 남아요. 가열하면 햇볕보다 빨리 날아가요.${guess === 'salt' ? ' 예상이 맞았어요!' : guess === '—' ? '' : ' 예상과 달랐네요.'}`);
      }
      cell(); draw();
    }
    const hot = running && phase === 'dry' && sides[0].p < 1;
    ringMat.color.setHex(hot ? 0xff6a2a : 0x746a60);
    sides.forEach((s) => {
      const h = s.level * FULL * (1 - s.p), boil = hot && s.i === 0, warm = running && s.i === 1 && h > 0.006;
      s.pops.forEach((b, k) => {
        b.visible = boil && h > 0.02;
        if (b.visible) { const f = (clock * 2.6 + rnd(k)) % 1; b.position.y = BASE + h * f + 0.02; b.scale.set(0.05 + 0.06 * f, 0.04 + 0.04 * f, 0.05 + 0.06 * f); }
      });
      s.puffs.forEach((m, k) => {
        m.visible = boil || (warm && k < 3);
        if (!m.visible) return;
        const f = (clock * (boil ? 0.55 : 0.2) + k / (boil ? 8 : 3)) % 1;
        m.position.set(Math.sin(k * 2.1 + clock) * (0.2 + 0.4 * f), 1.0 + f * (boil ? 1.8 : 1.1), 0.45 * Math.cos(k * 1.3));
        m.scale.setScalar(0.55 + f * 0.7); m.material.opacity = (boil ? 0.5 : 0.22) * (1 - f);
      });
    });
  });
  stage.fitMargin = 1.02;
  stage.setView({ theta: 0, phi: 0.88, frame: [[-3.25, 0, -1.7], [3.25, 2.4, 4.0]] });
  reset();

  // ── 자동 모드: 두 접시에 담고, 시간 단추를 누르고 있는다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      if (guess || phase !== 'guess') click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      for (const s of sides) {
        await until(() => phase === 'pour', 10000);
        if (s.poured || phase !== 'pour') continue;
        await wait(800);
        hint(null); say('접시에 소금물을 담아요.'); pour(s);
      }
      await until(() => phase === 'dry', 10000);
      await wait(2000);
      try { run(); await until(() => phase === 'done', 90000); } finally { stop(); }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: stop, dispose: lab.dispose,
    at: (what, i) => lab.screenOf(what === 'beaker' ? beaker.localToWorld(new THREE.Vector3(0, 0.9, 0)) : center(sides[i])),
  };
}
