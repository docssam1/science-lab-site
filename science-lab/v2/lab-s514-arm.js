// 5-1 4단원 「팔 모형을 만들어 움직이는 원리를 알아봐요」
// 종이 띠 두 개(뼈)를 누름 못(관절)으로 잇고 긴 비닐봉지(근육)를 붙인 모형. 펌프를 눌러 공기를 넣으면
// 비닐봉지가 부풀며 짧아지고 팔이 굽는다. 마지막에는 이름표를 끌어다 뼈·근육·관절을 붙인다.
import { autoRun } from './auto-run.js';
import { dragger, shadows, proxy, deskMat, clamp } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

// 못의 자리, 봉지를 붙인 거리, 아래팔 띠 길이
const JX = 0.3, A = 2.4, C = 1.6, FORE = 2.55;
const L0 = Math.sqrt(A * A + C * C + 2 * A * C * Math.cos(0.1)), L1 = L0 * 0.66;
const PARTS = { bone: '뼈', muscle: '근육', joint: '관절' };
const CHIP = { muscle: [-1.6, 3.35], bone: [0.3, 3.35], joint: [2.2, 3.35] };
const PUMP = [-1.5, 1.95];

export async function mountArmBag(el, opts = {}) {
  const lab = await open321(el, {
    name: 'arm-bag', aria: '종이 띠와 누름 못, 비닐봉지로 만든 팔 모형과 공기 펌프. 펌프를 눌러 공기를 넣어요.',
    steps: ['예상하기', '공기 넣고 빼기', '이름표 붙이기'],
    choices: choice('long', '길어져요') + choice('short', '짧아져요') + choice('same', '그대로예요'),
    cells: [['bag', '비닐봉지'], ['arm', '팔 모형']],
    buttons: `<button type="button" class="btn primary" data-act="pump" disabled>펌프 누르기</button><button type="button" class="btn" data-act="vent" disabled>공기 빼기</button>${AGAIN}`,
    head: ['모형에서 본 것', '알게 된 것'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  if (!el.isConnected) return {};
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 7.8, 8.2, { x: 0.25, z: 0.35, color: 0xe4d2ae });
  const card = P.matte(0xd9a96a, { roughness: 0.8 }), edge = P.matte(0xb9874c);
  // 위팔 띠(고정)와 어깨
  P.box(world, A + 0.75, 0.18, 0.62, card, JX - (A + 0.75) / 2 + 0.28, 0.13, 0, 0.08);
  // 아래팔 띠와 손 — 못을 중심으로 돈다
  const fore = new THREE.Group(); fore.position.set(JX, 0, 0); world.add(fore);
  P.box(fore, FORE + 0.25, 0.18, 0.56, card, (FORE + 0.25) / 2 - 0.25, 0.34, 0, 0.08);
  const palm = P.box(fore, 0.62, 0.18, 0.72, edge, FORE + 0.22, 0.34, 0, 0.2);
  for (let i = 0; i < 4; i++) P.box(fore, 0.44, 0.16, 0.14, edge, FORE + 0.66, 0.34, -0.27 + i * 0.18, 0.07);
  P.box(fore, 0.2, 0.16, 0.36, edge, FORE + 0.12, 0.34, -0.48, 0.08);
  // 누름 못
  P.cyl(world, 0.2, 0.2, 0.09, P.metal(0xd9b25a, { roughness: 0.3 }), JX, 0.49, 0);
  P.cyl(world, 0.08, 0.08, 0.3, P.metal(0xb8933f), JX, 0.33, 0);
  // 비닐봉지: 길이와 굵기를 바꿔 쓰는 방추 모양
  const profile = Array.from({ length: 33 }, (_, i) => { const t = i / 32; return new THREE.Vector2(0.13 + 0.87 * Math.sin(Math.PI * t) ** 0.55, t); });
  const bag = new THREE.Mesh(new THREE.LatheGeometry(profile, 40), new THREE.MeshPhysicalMaterial({ color: 0xe86f61, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
  world.add(bag);
  const bandA = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.055, 10, 28), P.paint(0x2f6b4a)), bandC = new THREE.Mesh(bandA.geometry, bandA.material);
  world.add(bandA, bandC);
  const PA = V(JX - A, 0.55, -0.34);
  // 빨대와 공기 펌프(고무 주머니)
  const hose = P.matte(0xf3bd3a, { roughness: 0.35 });
  const curve = new THREE.CatmullRomCurve3([PA, V(PA.x - 0.62, 0.5, -0.3), V(PA.x - 0.92, 0.36, 0.5), V(PUMP[0] - 1.05, 0.3, PUMP[1] - 0.5), V(PUMP[0] - 0.62, 0.36, PUMP[1])]);
  world.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.085, 12), hose));
  const pump = new THREE.Group(); pump.position.set(PUMP[0], 0, PUMP[1]); world.add(pump);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.66, 40, 28), P.paint(0x2f6b4a, { roughness: 0.45 })); bulb.scale.set(1.1, 0.72, 0.85); bulb.position.y = 0.5; pump.add(bulb);
  P.cyl(pump, 0.19, 0.19, 0.26, P.paint(0x2a3646), -0.76, 0.42, 0).rotation.z = Math.PI / 2;
  proxy(THREE, pump, 1.9, 1.3, 1.5, 0, 0.55, 0);
  const pumpName = plate(lab, world, '공기 펌프', 1.6, 0.5, { x: PUMP[0] + 1.75, y: 0.1, z: PUMP[1], rx: -1.15 });
  shadows(world);

  const chips = Object.entries(CHIP).map(([key, [x, z]]) => {
    const g = new THREE.Group(); g.position.set(x, 0.2, z); world.add(g);
    plate(lab, g, PARTS[key], 1.35, 0.68, { rx: -1.05, bg: '#243184', color: '#ffffff', line: '#ffffff' });
    proxy(THREE, g, 1.6, 0.9, 1.0); g.visible = false;
    return { g, key, done: false };
  });
  stage.setView({ theta: 0, phi: 0.6, frame: [[-3.15, 0, -2.9], [3.7, 0.9, 3.8]] });

  let u = 0, air = 0, phase = 'guess', guess = null, presses = 0, held = null, rows = [], plane = null;
  const btn = (a) => el.querySelector(`[data-act="${a}"]`);
  const angle = () => { const L = L0 + (L1 - L0) * u; return Math.acos(clamp((L * L - A * A - C * C) / (2 * A * C), -1, 1)); };
  const elbowEnd = () => { const th = angle(); return V(JX + C * Math.cos(th), 0.55, -C * Math.sin(th)); };
  function pose() {
    const th = angle(); fore.rotation.y = th;
    const pc = elbowEnd(); pc.z -= 0.16 * Math.cos(th) ** 2;
    const d = pc.clone().sub(PA), len = d.length(), r = 0.15 + 0.46 * u;
    bag.position.copy(PA); bag.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); bag.scale.set(r, len, r);
    for (const [band, at] of [[bandA, 0.02], [bandC, 0.98]]) { band.position.copy(PA).addScaledVector(d, len * at); band.quaternion.setFromUnitVectors(V(0, 0, 1), d); }
    el.dataset.air = u.toFixed(2);
    read('bag', u < 0.05 ? '홀쭉해요' : u < 0.95 ? '조금 부풀었어요' : '부풀어 짧아요');
    read('arm', u < 0.05 ? '펴져 있어요' : u < 0.95 ? '조금 굽었어요' : '굽었어요');
  }
  const push = (row) => { if (!rows.some((r) => r[0] === row[0])) rows.push(row); lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const setPhase = (p) => { phase = p; el.dataset.state = p; btn('pump').disabled = btn('vent').disabled = !(p === 'pump' || p === 'vent'); guide(); };
  function guide() {
    hint(null);
    if (phase === 'pump' && presses === 0) hint({ from: () => V(PUMP[0], 1.0, PUMP[1]), to: () => V(PUMP[0], 0.3, PUMP[1]), label: '꾹 눌러요', far: 0.9 });
    else if (phase === 'match') {
      const c = chips.find((x) => !x.done); if (!c) return;
      const to = c.key === 'muscle' ? () => bag.localToWorld(V(0, 0.5, 0)) : c.key === 'joint' ? () => V(JX, 0.5, 0) : () => V(JX - 1.3, 0.4, 0.05);
      hint({ from: () => c.g.position, to, label: '끌어다 붙여요', far: 0.45 });
    }
  }
  function set(target, done) {
    const from = u; air = target;
    lab.tween(0.45, (k) => { u = from + (target - from) * k; pose(); }, done);
  }
  function squeeze() {
    if (phase !== 'pump' && phase !== 'vent') return;
    lab.show(); hint(null); need(el, null); presses += 1;
    lab.tween(0.34, (k) => { const s = Math.sin(k * Math.PI); bulb.scale.set(1.1 + 0.16 * s, 0.72 - 0.36 * s, 0.85 + 0.14 * s); bulb.position.y = 0.5 - 0.2 * s; });
    if (air >= 1) return tip('비닐봉지에 공기가 가득해요. 이번에는 공기를 빼 봐요.');
    const next = Math.min(1, air + 0.25);
    set(next, () => {
      if (u < 0.99) return;
      push(['공기를 넣으면', '비닐봉지가 부풀며 짧아지고 팔이 굽어요']);
      const ok = guess === 'short';
      tip(`비닐봉지가 부풀며 짧아져서 팔이 굽었어요. ${guess === 'skip' ? '' : ok ? '예상이 맞았어요!' : '예상과 달랐네요.'} 이제 공기를 빼요.`);
      setPhase('vent'); need(el, '[data-act="vent"]');
    });
    tip(next < 1 ? '공기가 들어가요. 또 눌러요.' : '비닐봉지가 가득 부풀어요.');
    return undefined;
  }
  function vent() {
    if ((phase !== 'pump' && phase !== 'vent') || air <= 0) return;
    need(el, null); tip('공기가 빠져나가요.');
    const full = phase === 'vent';
    set(0, () => {
      if (!full) { tip('펌프를 여러 번 눌러 공기를 가득 넣어 봐요.'); return; }
      push(['공기를 빼면', '비닐봉지가 길어지고 팔이 펴져요']);
      step(2); set(0.6, () => { setPhase('match'); chips.forEach((c) => { c.g.visible = true; }); pumpName.visible = false; tip('모형의 어느 부분이 뼈, 근육, 관절일까요? 이름표를 끌어다 붙여요.'); guide(); });
    });
  }
  const TARGET = () => ({
    muscle: [bag.localToWorld(V(0, 0.3, 0)), bag.localToWorld(V(0, 0.5, 0)), bag.localToWorld(V(0, 0.7, 0))],
    joint: [V(JX, 0.5, 0)],
    bone: [V(JX - 1.9, 0.3, 0.1), V(JX - 1.15, 0.3, 0.1), fore.localToWorld(V(1.5, 0.4, 0)), fore.localToWorld(V(2.3, 0.4, 0))],
  });
  const NAMES = { bone: '종이 띠', muscle: '비닐봉지', joint: '누름 못' };
  const IS = { bone: '종이 띠는 뼈예요', muscle: '비닐봉지는 근육이에요', joint: '누름 못은 관절이에요' };
  const THERE = { bone: '종이 띠예요', muscle: '비닐봉지예요', joint: '누름 못이에요' };
  const STUCK = { muscle: [-1.45, 1.05, -1.35], joint: [0.95, 1.0, 0.85], bone: [-1.05, 0.8, 0.85] };
  function release(c) {
    const at = lab.screenOf(c.g.position.clone());
    stage.root.updateMatrixWorld(true);
    let best = null;
    for (const [key, points] of Object.entries(TARGET())) for (const p of points) { const s = lab.screenOf(p); const d = Math.hypot(s[0] - at[0], s[1] - at[1]); if (d < 46 && (!best || d < best.d)) best = { key, d }; }
    const home = V(CHIP[c.key][0], 0.2, CHIP[c.key][1]), from = c.g.position.clone();
    if (best?.key === c.key) {
      c.done = true; const to = V(...STUCK[c.key]);
      lab.tween(0.3, (k) => c.g.position.lerpVectors(from, to, k));
      push([NAMES[c.key], `우리 몸의 ${PARTS[c.key]}`]);
      if (chips.every((x) => x.done)) { setPhase('done'); tip('근육이 줄어들며 뼈를 당기면 관절에서 팔이 굽어요. 모두 잘 붙였어요!'); }
      else { tip(`맞아요, ${IS[c.key]}. 남은 이름표도 붙여요.`); guide(); }
    } else {
      lab.tween(0.3, (k) => c.g.position.lerpVectors(from, home, k), () => guide());
      tip(best ? `그곳은 ${THERE[best.key]}. ‘${PARTS[c.key]}’ 이름표를 다른 곳에 붙여 봐요.` : '이름표를 모형의 부분 위에 놓아요.');
    }
  }

  dragger(el, lab, {
    pick: (ray) => {
      stage.root.updateMatrixWorld(true);
      if (phase === 'match') return chips.find((c) => !c.done && ray.intersectObject(c.g.children.find((m) => !m.visible), false)[0]) || null;
      if (phase === 'pump' || phase === 'vent') return ray.intersectObject(pump.children.find((m) => !m.visible), false)[0] ? 'pump' : null;
      return null;
    },
    down: (h) => {
      if (h === 'pump') { squeeze(); return; }
      held = h; hint(null); plane = new THREE.Plane(V(0, 1, 0), -0.7);
    },
    move: (h, ray) => {
      if (!held || h === 'pump') return;
      const p = ray.ray.intersectPlane(plane, V(0, 0, 0)); if (p) held.g.position.set(clamp(p.x, -3.2, 3.2), 0.7, clamp(p.z, -3, 3.8));
    },
    up: (h) => { if (h !== 'pump' && held) { const c = held; held = null; release(c); } },
  });

  const choose = (k) => {
    if (phase !== 'guess' && !(phase === 'pump' && presses === 0)) return;
    guess = k; step(1); setPhase('pump'); need(el, '[data-act="pump"]'); tip('공기 펌프를 여러 번 눌러 비닐봉지에 공기를 넣어요.');
  };
  onChoose(lab, el, { guess: choose, again: () => reset(), more: { pump: squeeze, vent } });
  function reset() {
    lab.clear(); u = 0; air = 0; guess = null; presses = 0; held = null; rows = []; lab.rows = rows;
    bulb.scale.set(1.1, 0.72, 0.85); bulb.position.y = 0.5; pumpName.visible = true;
    chips.forEach((c) => { c.done = false; c.g.visible = false; c.g.position.set(CHIP[c.key][0], 0.2, CHIP[c.key][1]); });
    el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed'));
    need(el, null); step(0); setPhase('guess'); table(rows); pose();
    tip('비닐봉지에 공기를 넣으면 비닐봉지의 길이는 어떻게 될까요?');
  }
  reset();

  // 자동 모드: 펌프로 공기를 넣었다 빼고, 이름표를 뼈·근육·관절 자리에 옮겨 보여 준다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || presses > 0) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      hint(null);
      say('공기 펌프를 눌러 비닐봉지에 공기를 넣어요.');
      await wait(1200);
      while (air < 1) {
        click('[data-act="pump"]');
        await until(() => u >= air - 0.001, 600000);
        await wait(800);
      }
      if (guess === 'skip') say('비닐봉지가 부풀며 짧아져서 팔이 굽었어요.');
      hint(null); await wait(2500);
      click('[data-act="vent"]');
      await until(() => phase === 'match', 600000);
      say('모형의 어느 부분이 뼈, 근육, 관절인지 이름표를 옮겨 볼게요.');
      hint(null); await wait(2000);
      for (const c of chips) {
        hint(null);
        stage.root.updateMatrixWorld(true); stage.camera.updateMatrixWorld();
        // 그 부분이 화면에서 보이는 자리까지 이름표를 끌어간다(손가락으로 끄는 높이와 같다).
        const t = TARGET()[c.key][c.key === 'joint' ? 0 : 1], eye = stage.camera.position;
        const to = new THREE.Ray(eye.clone(), t.clone().sub(eye).normalize()).intersectPlane(new THREE.Plane(V(0, 1, 0), -0.7), V(0, 0, 0));
        const from = c.g.position.clone(), home = V(CHIP[c.key][0], 0.2, CHIP[c.key][1]);
        let ok = false;
        try {
          await tween(1300, (k) => c.g.position.lerpVectors(from, to, k));
          ok = true; release(c);
        } finally { if (!ok && !c.done) c.g.position.copy(home); }
        await until(() => c.done, 5000);
        say(`${IS[c.key]}.`);
        hint(null); await wait(1800);
      }
      say('근육이 줄어들며 뼈를 당기면 관절에서 팔이 굽어요.');
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    rows,
    at: (what) => {
      stage.root.updateMatrixWorld(true);
      if (what === 'pump') return lab.screenOf(V(PUMP[0], 0.6, PUMP[1]));
      if (what.startsWith('chip-')) return lab.screenOf(chips.find((c) => c.key === what.slice(5)).g.position.clone());
      return lab.screenOf(TARGET()[what][what === 'muscle' ? 1 : 0]);
    },
    pause() {},
    dispose: lab.dispose,
  };
}
