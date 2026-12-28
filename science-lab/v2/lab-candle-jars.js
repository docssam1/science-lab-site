// 6-2 2단원 「크기가 다른 통으로 덮으면 어느 촛불이 먼저 꺼질까요?」
// 두 통을 끌어 내려 두 촛불을 함께 덮고 꺼질 때까지 걸린 시간을 잰 다음, 검지관으로 남은 산소를 잰다.
import { open621, choice, onChoose, plate, need, AGAIN, dragger, onFloor, onWall, shadows, proxy, deskMat, clamp, reduced, FIRE_SAFE } from './lab-s621-common.js';
import { autoRun } from './auto-run.js';

const UP = 2.4, SPEED = 1.5;
const CUPS = [
  { key: 'small', name: '500 mL', x: -1.25, r: 0.85, h: 2.6, sec: 14 },
  { key: 'big', name: '1000 mL', x: 1.35, r: 1.18, h: 3.3, sec: 27 },
];

export async function mountCandleJars(el, opts = {}) {
  const lab = await open621(el, {
    name: 'candle-jars', aria: '촛불 두 개와 크기가 다른 투명한 통 두 개. 통을 끌어 내려 촛불을 덮어요.',
    top: FIRE_SAFE,
    steps: ['예상하기', '덮고 시간 재기', '산소 재기'],
    choices: choice('small', '작은 통') + choice('big', '큰 통') + choice('same', '똑같이'),
    cells: [['time', '초시계'], ['small', '500 mL 통'], ['big', '1000 mL 통']],
    buttons: '<button type="button" class="btn" data-act="o2" data-v="left" hidden>산소가 남아 있어요</button><button type="button" class="btn" data-act="o2" data-v="none" hidden>다 없어졌어요</button>' + AGAIN,
    head: ['구분', '결과'],
  });
  if (!lab) return {};
  const F = await import('../tools/textbook-3d/parts-s62-u02.js');
  if (!el.isConnected) return {};
  const { THREE, P, stage, world, read, tip, table, step, hint, extra } = lab;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  deskMat(lab, world, 8, 6.5, { color: 0x6f5a46 });

  const cups = CUPS.map((c) => {
    const candle = new THREE.Group(); candle.position.set(c.x, 0, 0); world.add(candle);
    F.candle(candle, 0, 0, 0, { h: 1.1, r: 0.24, lit: false, plate: 0.6, wick: 0.2 });
    shadows(candle);
    const flame = F.fire(candle, 0.02, 1.27, 0.05, 0.82, { glow: 0.55 });
    const g = new THREE.Group(); g.position.set(c.x, UP, 0); world.add(g);
    F.dome(g, 0, 0, { r: c.r, h: c.h });
    P.cyl(g, 0.16, 0.2, 0.22, P.paint(0x2f6b4a), 0, c.h + 0.1, 0, 32);
    proxy(THREE, g, c.r * 2, c.h + 0.3, c.r * 2, 0, c.h / 2, 0);
    const smoke = new THREE.Group(); candle.add(smoke);
    const puffs = Array.from({ length: 5 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.09 + i * 0.012, 16, 10), new THREE.MeshBasicMaterial({ color: 0x9a948c, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
      m.userData.noShadow = true; m.userData.noFrame = true; smoke.add(m); return m;
    });
    plate(lab, world, c.name, 1.75, 0.62, { x: c.x, y: 0.27, z: 1.65, rx: -0.6 });
    return { ...c, g, flame, puffs, out: false };
  });

  // 검지관
  const probe = new THREE.Group(); world.add(probe);
  const tube = P.cyl(probe, 0.09, 0.09, 1.25, P.glass(0xcfe9f5, 0.55), 0, 0, 0, 24); tube.rotation.z = Math.PI / 2;
  const fill = P.cyl(probe, 0.06, 0.06, 1.0, P.matte(0xf2c23a), 0, 0, 0, 20); fill.rotation.z = Math.PI / 2;
  for (let i = 0; i <= 8; i++) P.cyl(probe, 0.095, 0.095, 0.014, P.matte(0x2a3646), -0.48 + i * 0.12, 0, 0, 20).rotation.z = Math.PI / 2;
  const pump = P.cyl(probe, 0.17, 0.17, 0.55, P.paint(0xc8452f), 0.9, 0, 0, 32); pump.rotation.z = Math.PI / 2;
  proxy(THREE, probe, 2.0, 0.8, 0.8, 0.15, 0, 0);
  probe.traverse((o) => { o.castShadow = false; });
  const probeName = plate(lab, world, '산소 검지관', 1.8, 0.46, { x: 0.05, y: 0.04, z: 2.75 });
  const HOME = V(-0.1, 0.2, 2.2);

  let phase = 'guess', guess = null, y = UP, off = 0, held = null, t = 0, rows = [], clock = null, age = 0;
  const add = (a, b) => { rows = [...rows, [a, b]]; lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const lift = (v) => { y = v; cups.forEach((c) => { c.g.position.y = v; }); };
  const o2btns = (on) => el.querySelectorAll('[data-act="o2"]').forEach((b) => { b.hidden = !on; });

  function set(p) { phase = p; el.dataset.state = p; guide(); }
  function guide() {
    hint(null);
    if (phase === 'cover') {
      const c = cups[0];
      hint({ from: () => c.g.localToWorld(V(0, c.h * 0.55, c.r)), to: () => V(c.x, c.h * 0.55 - 0.1, c.r), label: '통을 잡고 아래로 내려요', far: 0.85 });
    } else if (phase === 'probe') {
      hint({ from: () => probe.position.clone(), to: () => V(cups[0].x + 0.4, 0.9, 0.9), label: '검지관을 통으로 끌어요', far: 0.9 });
    }
  }
  function oxygen(after) {
    const x = (v) => 20 + v * 12;
    const bar = (yy, label, v, color) => `<text x="20" y="${yy - 6}" font-size="13" font-weight="800" fill="#4b5683">${label}</text><rect x="20" y="${yy}" width="300" height="18" rx="6" fill="#e6ebf7"/><rect x="20" y="${yy}" width="${v === null ? 0 : x(v) - 20}" height="18" rx="6" fill="${color}"/><text x="${v === null ? 30 : x(v) + 6}" y="${yy + 14}" font-size="15" font-weight="900" fill="#141b5d">${v === null ? '?' : `${v}%`}</text>`;
    extra.innerHTML = `<svg viewBox="0 0 340 96" role="img" aria-label="통 속 산소의 비율">${bar(20, '타기 전 통 속의 산소', 21, '#9fb6e8')}${bar(66, '촛불이 꺼진 뒤의 산소', after, '#f2a93a')}</svg>`;
    extra.hidden = false;
  }
  function covered() {
    lift(0); set('burn'); t = 0;
    tip('두 통을 함께 덮었어요. 어느 촛불이 먼저 꺼지는지 지켜봐요.');
    clock = lab.tween(27 / SPEED, (u) => {
      t = u * 27;
      read('time', `${Math.floor(t)}초`);
      cups.forEach((c) => {
        if (c.out) return;
        const k = Math.min(1, t / c.sec);
        c.flame.scale.setScalar(1 - 0.62 * k * k);
        if (t >= c.sec) {
          c.out = true; c.flame.visible = false; c.at = age;
          read(c.key, `${c.sec}초`); add(`${c.name} 통이 꺼진 시간`, `${c.sec}초`);
          if (c.key === 'small') tip('작은 통의 촛불이 먼저 꺼졌어요. 큰 통은 아직 타요.');
        }
      });
    }, () => {
      clock = null; step(2); set('ask'); o2btns(true);
      tip(`작은 통은 14초, 큰 통은 27초에 꺼졌어요. ${guess === 'skip' ? '' : guess === 'small' ? '예상이 맞았어요! ' : '예상과 달랐네요. '}꺼진 통 속에 산소가 남아 있을까요?`);
    });
  }
  let o2guess = null;
  function measured(c) {
    held = null; set('wait'); probeName.visible = false;
    const to = V(c.x + 0.45, 0.75, c.r + 0.45), from = probe.position.clone();
    lab.tween(0.5, (u) => { probe.position.lerpVectors(from, to, u); probe.rotation.y = -1.0 * u; });
    tip('검지관으로 통 속의 공기를 빨아들여요.');
    lab.tween(1.4, (u) => { fill.scale.y = 1 - 0.2 * u; fill.position.x = -0.1 * u; }, () => {
      oxygen(17); add('타기 전 산소', '약 21%'); add('꺼진 뒤 산소', '약 17%'); set('done');
      tip(`산소가 약 17% 남아 있어요. 산소가 줄어들면, 남아 있어도 초는 더 타지 못해요.${o2guess === 'skip' ? '' : o2guess === 'left' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);
    });
  }
  function reset() {
    lab.clear(); clock = null; t = 0; rows = []; guess = null; o2guess = null; held = null; lab.rows = rows; table(rows);
    cups.forEach((c) => { c.out = false; c.flame.visible = true; c.flame.scale.setScalar(1); c.puffs.forEach((m) => { m.material.opacity = 0; }); });
    lift(UP); probe.position.copy(HOME); probe.rotation.set(0, 0, 0); probe.visible = false; probeName.visible = false; fill.scale.y = 1; fill.position.x = 0;
    o2btns(false); extra.hidden = true; extra.innerHTML = '';
    read('time', '0초'); read('small', '?'); read('big', '?'); step(0); set('guess');
    tip('크기가 다른 통으로 두 촛불을 덮으면, 어느 촛불이 먼저 꺼질까요?');
  }
  const still = reduced();
  lab.frames.add((dt, time) => {
    age += dt;
    cups.forEach((c, i) => {
      if (!c.out) { c.flame.rotation.z = still ? 0 : Math.sin(time * 7 + i * 2) * 0.035; return; }
      const s = age - c.at;
      c.puffs.forEach((m, k) => {
        const u = clamp((s - k * 0.18) / 1.8, 0, 1);
        m.position.set(Math.sin(u * 5 + k) * 0.12, 1.4 + u * 1.0, 0.05);
        m.scale.setScalar(0.6 + u); m.material.opacity = u <= 0 || u >= 1 ? 0 : 0.5 * (1 - u);
      });
    });
  });

  stage.fitMargin = 0.97;
  lab.view({ theta: 0, phi: 1.28, frame: [[-2.45, 0, -0.6], [2.85, 5.75, 2.3]] });

  function choose(v) { if (phase !== 'guess') return; guess = v; step(1); set('cover'); tip('통을 잡고 아래로 끌어 내려 두 촛불을 함께 덮어요.'); }
  function toProbe(v) {
    if (phase !== 'ask') return; o2guess = v; o2btns(false);
    probe.visible = true; probeName.visible = true; oxygen(null); set('probe'); lab.show();
    tip('검지관을 끌어 통에 대고 남은 산소를 재요.');
  }
  onChoose(lab, el, {
    guess: choose,
    again: reset,
    more: { o2: (b) => toProbe(b.dataset.v) },
  });

  dragger(el, lab, {
    pick: (ray) => {
      stage.root.updateMatrixWorld(true);
      if (phase === 'cover') return cups.some((c) => ray.intersectObject(c.g, true).length) ? 'cups' : null;
      if (phase === 'probe') return ray.intersectObject(probe, true).length ? 'probe' : null;
      return null;
    },
    down: (h, ray) => { held = h; hint(null); need(el, null); if (h === 'cups') { const p = onWall(THREE, ray, 0); off = p ? p.y - y : 0; } },
    move: (h, ray) => {
      if (held !== h) return;
      if (h === 'cups') { const p = onWall(THREE, ray, 0); if (p) lift(clamp(p.y - off, 0, UP)); return; }
      const p = onFloor(THREE, ray, 0.75); if (p) probe.position.set(clamp(p.x, -2.3, 2.3), 0.75, clamp(p.z, -0.4, 2.3));
    },
    up: (h) => {
      if (held !== h) return; held = null;
      if (h === 'cups') {
        if (y < 1.0) covered();
        else { const from = y; lab.tween(0.3, (u) => lift(from + (UP - from) * u)); tip('통이 책상에 닿을 때까지 끝까지 내려요.'); guide(); }
        return;
      }
      const c = cups.find((x) => Math.hypot(probe.position.x - x.x, probe.position.z) < x.r + 0.9);
      if (c) measured(c);
      else { probe.position.copy(HOME); tip('검지관을 통 가까이에 가져다 대요.'); guide(); }
    },
  });

  lab.probe = {
    cup: () => cups[0].g.localToWorld(V(0, cups[0].h * 0.55, cups[0].r)), down: () => V(cups[0].x, cups[0].h * 0.55 - 0.6, cups[0].r),
    stick: () => probe.localToWorld(V(0.3, 0, 0)), to: () => V(cups[1].x - 0.4, 0.75, 0.6),
  };
  reset();

  const auto = autoRun(el, { say: tip, keep: '[data-guess], [data-act="o2"]', script: async (ctl) => {
    ctl.click('[data-act="again"]');
    try {
      ctl.say('어느 촛불이 먼저 꺼질까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      ctl.say('두 통을 함께 내려 촛불을 덮어요.');
      await ctl.wait(1200);
      hint(null);
      await ctl.tween(1600, (u) => lift(UP * (1 - u)));
      covered();
      await ctl.until(() => phase === 'ask', 60000);
      if (phase !== 'ask') return;
      await ctl.until(() => phase !== 'ask', 5000);
      toProbe('skip');
      await ctl.wait(2000);
      hint(null);
      const c = cups[0], a = probe.position.clone(), b = V(c.x + 0.4, 0.75, 0.9);
      await ctl.tween(1400, (u) => probe.position.lerpVectors(a, b, u));
      measured(c);
      await ctl.until(() => phase === 'done', 60000);
      await ctl.wait(2000);
    } finally {
      if (!held && phase === 'cover') { lift(UP); guide(); }
      else if (!held && phase === 'probe') { probe.position.copy(HOME); guide(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: () => lab.dispose?.() };
}
