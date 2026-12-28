// 6-2 2단원 「성냥의 머리 부분과 나무 부분 중 무엇이 먼저 탈까요?」
// 두 조각을 철판 가운데에서 같은 거리의 자리에 끌어 놓고, 철판 가운데를 가열해 먼저 불이 붙는 쪽을 본다.
import { open621, choice, onChoose, plate, need, AGAIN, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced, FIRE_SAFE } from './lab-s621-common.js';
import { autoRun } from './auto-run.js';

const PY = 2.55, SPOT = 0.95, TOPY = PY + 0.07;

export async function mountMatchHeat(el, opts = {}) {
  const lab = await open621(el, {
    name: 'match-heat', aria: '삼발이 위의 철판과 알코올램프, 성냥의 머리 부분과 나무 부분. 두 조각을 철판에 올리고 가운데를 데워요.',
    top: FIRE_SAFE,
    steps: ['예상하기', '철판에 올리기', '가열하기'],
    choices: choice('head', '머리 부분') + choice('wood', '나무 부분'),
    cells: [['head', '머리 부분'], ['wood', '나무 부분']],
    buttons: '<button type="button" class="btn primary" data-act="light" hidden>알코올램프에 불 켜기</button>' + AGAIN,
    head: ['성냥', '불이 붙은 차례'],
  });
  if (!lab) return {};
  const F = await import('../tools/textbook-3d/parts-s62-u02.js');
  if (!el.isConnected) return {};
  const { THREE, P, stage, world, read, tip, table, step, hint } = lab;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const still = reduced();
  deskMat(lab, world, 8, 7, { color: 0x6f5a46 });

  // 삼발이와 철판
  const iron = P.metal(0x565d66, { roughness: 0.55 });
  for (let k = 0; k < 3; k++) {
    const a = k * 2 * Math.PI / 3 + Math.PI / 6;
    P.line(world, [Math.cos(a) * 1.55, 0.04, Math.sin(a) * 1.55], [Math.cos(a) * 1.35, PY - 0.12, Math.sin(a) * 1.35], iron, 0.07);
  }
  P.torus(world, 1.36, 0.06, iron, 0, PY - 0.12, 0).rotation.x = Math.PI / 2;
  const disc = P.cyl(world, 1.6, 1.6, 0.12, P.metal(0x7d848d, { roughness: 0.62 }), 0, PY, 0, 72);
  const rings = [-SPOT, SPOT].map((x) => {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.43, 48), new THREE.MeshBasicMaterial({ color: 0xfff4d8, transparent: true, opacity: 0.9, toneMapped: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, TOPY + 0.005, 0); m.userData.noShadow = true; world.add(m); return m;
  });
  const hotTex = () => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 6, 128, 128, 126);
    r.addColorStop(0, 'rgba(255,110,40,1)'); r.addColorStop(0.55, 'rgba(235,80,30,.6)'); r.addColorStop(1, 'rgba(200,60,20,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const hot = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 3.1), new THREE.MeshBasicMaterial({ map: hotTex(), transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  hot.rotation.x = -Math.PI / 2; hot.position.y = TOPY + 0.002; hot.userData.noShadow = true; world.add(hot);
  const lampG = new THREE.Group(); world.add(lampG);
  F.lamp(lampG, 0, 0, 0, { lit: false, s: 0.82 });
  const lampFire = F.fire(world, 0, 1.48, 0.28, 0.9, { kind: 'alc', glow: 0.55, wide: 0.66 });

  // 성냥 조각: 길이 방향 = 자기 x축
  const piece = (key) => {
    const g = new THREE.Group(); world.add(g);
    const woodMat = P.matte(0xdcb47c, { roughness: 0.7 });
    const stick = P.box(g, 0.82, 0.12, 0.12, woodMat, 0, 0.07, 0, 0.02);
    let tipMat = null;
    if (key === 'head') {
      tipMat = P.paint(0xb8332a, { roughness: 0.55 });
      const b = P.mesh(g, new THREE.SphereGeometry(0.17, 32, 20), tipMat, 0.45, 0.1, 0); b.scale.set(1.35, 0.95, 0.95);
      stick.scale.x = 0.62; stick.position.x = 0.08;
    }
    proxy(THREE, g, 1.1, 0.6, 0.7, 0.05, 0.1, 0);
    shadows(g); g.scale.setScalar(1.3);
    const fire = F.fire(world, 0, TOPY + 0.1, 0.05, key === 'head' ? 0.85 : 0.62, { glow: 0.7 });
    fire.visible = false;
    return { key, g, stick, woodMat, tipMat, fire, spot: -1, lit: false };
  };
  const head = piece('head'), wood = piece('wood'), list = [head, wood];
  const HOME = { head: V(-1.35, 0.02, 2.55), wood: V(1.35, 0.02, 2.55) };
  P.box(world, 4.6, 0.06, 1.0, P.matte(0xf4ecd8), 0, -0.02, 2.55, 0.04);
  plate(lab, world, '머리 부분', 1.75, 0.6, { x: -1.35, y: 0.27, z: 3.4, rx: -0.6 });
  plate(lab, world, '나무 부분', 1.75, 0.6, { x: 1.35, y: 0.27, z: 3.4, rx: -0.6 });

  let phase = 'guess', guess = null, held = null, rows = [], age = 0;
  const lightBtn = el.querySelector('[data-act="light"]');
  const home = (p) => { p.spot = -1; p.g.position.copy(HOME[p.key]); p.g.rotation.y = 0; };
  // 머리 쪽이 철판 가운데를 보게 놓는다
  const sit = (p, k) => { p.spot = k; p.g.position.set(k ? SPOT : -SPOT, TOPY, 0); p.g.rotation.y = k ? Math.PI : 0; if (p.key === 'head') p.g.position.x += k ? 0.1 : -0.1; };

  function set(p) { phase = p; el.dataset.state = p; guide(); }
  function guide() {
    hint(null);
    if (phase !== 'place') return;
    const p = list.find((q) => q.spot < 0); if (!p) return;
    const used = list.find((q) => q.spot >= 0)?.spot, k = used === undefined ? (p.key === 'head' ? 0 : 1) : 1 - used;
    hint({ from: () => p.g.position.clone(), to: () => V(k ? SPOT : -SPOT, TOPY, 0), label: '끌어서 동그라미에 놓아요', far: 0.85 });
  }
  function ignite(p) {
    p.lit = true; p.fire.visible = true; p.fire.position.set(p.g.position.x + (p.key === 'head' ? (p.spot ? -0.45 : 0.45) : 0), TOPY + 0.12, 0.05);
    rows = [...rows, [p.key === 'head' ? '머리 부분' : '나무 부분', rows.length ? '나중' : '먼저']];
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
    read(p.key, '붙었어요');
  }
  function heat() {
    lightBtn.hidden = true; need(el, null); lampFire.visible = true; set('heat'); lab.show();
    tip('철판 가운데를 데워요. 불꽃은 성냥에 닿지 않아요. 어느 쪽에 먼저 불이 붙을까요?');
    lab.tween(still ? 0 : 9, (u) => {
      const s = u * 9;
      hot.material.opacity = clamp(s / 6, 0, 0.85);
      if (s >= 3.2 && !head.lit) { ignite(head); tip('성냥 머리에 먼저 불이 붙었어요. 나무는 아직 그대로예요.'); }
      if (head.lit) head.tipMat.color.set(0x241a16);
      if (s >= 7 && !wood.lit) { ignite(wood); tip('더 뜨거워지자 나무에도 불이 붙었어요.'); }
      if (wood.lit) { wood.woodMat.color.lerp(new THREE.Color(0x3a281a), 0.04); if (u >= 1) wood.woodMat.color.set(0x3a281a); }
    }, () => {
      set('done');
      tip(`불꽃이 직접 닿지 않아도 불이 붙어요. 머리 부분이 먼저 타니, 발화점이 더 낮아요.${guess === 'skip' ? '' : guess === 'head' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);
    });
  }
  function reset() {
    lab.clear(); rows = []; guess = null; held = null; lab.rows = rows; table(rows);
    list.forEach((p) => { p.lit = false; p.fire.visible = false; home(p); });
    head.tipMat.color.set(0xb8332a); head.woodMat.color.set(0xdcb47c); wood.woodMat.color.set(0xdcb47c);
    lampFire.visible = false; hot.material.opacity = 0; lightBtn.hidden = true; need(el, null);
    read('head', '?'); read('wood', '?'); step(0); set('guess');
    tip('철판 가운데를 데우면, 성냥의 머리 부분과 나무 부분 중 무엇이 먼저 탈까요?');
  }
  lab.frames.add((dt, t) => {
    age += dt; if (still) return;
    lampFire.rotation.z = Math.sin(t * 6) * 0.04;
    list.forEach((p, i) => { if (p.lit) p.fire.scale.setScalar(1 + Math.sin(t * 11 + i * 2) * 0.07); });
    rings.forEach((m) => { m.material.opacity = phase === 'place' ? 0.65 + Math.sin(t * 4) * 0.3 : 0.55; });
  });

  stage.fitMargin = 0.96;
  lab.view({ theta: 0, phi: 1.14, frame: [[-2.3, 0, -1.6], [2.3, 3.4, 3.6]] });

  function choose(v) { if (phase !== 'guess') return; guess = v; step(1); set('place'); tip('두 조각을 끌어 철판의 동그라미에 하나씩 놓아요. 두 자리는 가운데에서 거리가 같아요.'); }
  onChoose(lab, el, {
    guess: choose,
    again: reset,
    more: { light: () => { if (phase !== 'ready') return; step(2); heat(); } },
  });
  dragger(el, lab, {
    pick: (ray) => {
      if (phase !== 'place' && phase !== 'ready') return null;
      stage.root.updateMatrixWorld(true);
      return list.find((p) => ray.intersectObject(p.g, true).length) || null;
    },
    down: (p) => { held = p; p.spot = -1; lightBtn.hidden = true; need(el, null); hint(null); },
    move: (p, ray) => {
      if (held !== p) return;
      const q = onFloor(THREE, ray, TOPY + 0.35); if (q) p.g.position.set(clamp(q.x, -2.2, 2.2), TOPY + 0.35, clamp(q.z, -1.2, 3.0));
    },
    up: (p) => { if (held === p) { held = null; drop(p); } },
  });
  function drop(p) {
    const other = list.find((q) => q !== p);
    const k = [0, 1].find((i) => i !== other.spot && Math.hypot(p.g.position.x - (i ? SPOT : -SPOT), p.g.position.z) < 0.85);
    if (k === undefined) { home(p); tip('하얀 동그라미 안에 놓아요.'); }
    else sit(p, k);
    if (list.every((q) => q.spot >= 0)) {
      set('ready'); lightBtn.hidden = false; need(el, '[data-act="light"]');
      tip('두 조각을 같은 거리에 놓았어요. 이제 불 켜기를 눌러요.');
    } else set('place');
  }

  lab.probe = { head: () => head.g.position.clone(), wood: () => wood.g.position.clone(), left: () => V(-SPOT, TOPY + 0.35, 0), right: () => V(SPOT, TOPY + 0.35, 0) };
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    ctl.click('[data-act="again"]');
    try {
      ctl.say('어느 쪽이 먼저 탈까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      ctl.say('두 조각을 철판 가운데에서 같은 거리의 동그라미에 놓아요.');
      for (const [p, k] of [[head, 0], [wood, 1]]) {
        await ctl.wait(1000);
        hint(null); p.spot = -1;
        const a = p.g.position.clone(), b = V(k ? SPOT : -SPOT, TOPY + 0.35, 0);
        await ctl.tween(1500, (u) => p.g.position.lerpVectors(a, b, u));
        drop(p);
      }
      await ctl.wait(2000);
      if (!ctl.click(lightBtn)) return;
      await ctl.until(() => phase === 'done', 40000);
    } finally {
      // 옮기다 멈춘 조각은 제자리로
      if (!held && phase === 'place') { list.forEach((p) => { if (p.spot < 0) home(p); }); guide(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: () => lab.dispose?.() };
}
