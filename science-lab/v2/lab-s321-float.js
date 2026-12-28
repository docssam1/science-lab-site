// 3-2 1단원 「네 가지 물질은 어떻게 다를까요?」 — 모양과 크기가 같은 막대 네 개를 끌어다 수조에 넣는다.
// 뜨고 가라앉는 것은 교재 표와 같다(금속·플라스틱·고무는 가라앉고 나무는 뜬다).
import { autoRun } from './auto-run.js';
import { dragger, onFloor, shadows, proxy, deskMat, clamp } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const KINDS = [['metal', '금속', false], ['plastic', '플라스틱', false], ['wood', '나무', true], ['rubber', '고무', false]];
const SLOT = [-1.95, -0.65, 0.65, 1.95];
const T = 0.46, LEN = 2.2, TRAY = 1.5, TANK = -1.4, LEVEL = 1.95, HOLD = 2.9;

export async function mountMatFloat(el, opts = {}) {
  const lab = await open321(el, {
    name: 'mat-float', aria: '물이 든 수조와 금속, 플라스틱, 나무, 고무 막대. 막대를 끌어 수조에 넣어요.',
    steps: ['예상하기', '물에 넣기', '알아보기'],
    choices: KINDS.map(([k, n]) => choice(k, n)).join(''),
    cells: [['count', '넣어 본 막대'], ['float', '뜬 막대']],
    buttons: AGAIN,
    head: ['막대', '물에 넣으면'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const [M, G] = await Promise.all([import('../tools/textbook-3d/parts-s32-u01.js'), import('../tools/textbook-3d/parts-gas.js')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 8, 7.4, { z: 0.3, color: 0xe4d2ae });
  G.trough(world, 0, TANK, { w: 5.5, d: 2.7, h: 2.5, level: LEVEL });
  M.wood(world, 5.5, 0.14, 2.6, 0, 0.07, TRAY, { c: 0xc89a66 });
  shadows(world);

  const sticks = KINDS.map(([kind, name, floats], i) => {
    const g = new THREE.Group(); world.add(g);
    const s = M.stick(g, kind, 0, 0, 0, { len: LEN, t: T, turn: Math.PI / 2 });
    s.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true;
      if (kind === 'plastic' && o.material.transparent && o.geometry.type !== 'CylinderGeometry') { o.material.opacity = 0.74; o.material.color.setHex(0x86cbe8); }
    });
    proxy(THREE, g, 1.2, 1.2, LEN + 0.6, 0, 0.1, 0);
    plate(lab, world, name, 1.22, 0.5, { x: SLOT[i], y: 0.34, z: TRAY + LEN / 2 + 0.48, rx: -0.95 });
    return { g, kind, name, floats, i, state: 'tray' };
  });
  const rings = [0, 1].map(() => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    m.rotation.x = Math.PI / 2; m.position.y = LEVEL + 0.02; m.userData.noFrame = true; m.renderOrder = 9; world.add(m); return m;
  });

  let guess = null, held = null, order = [], clock = 0;
  const rest = (s) => new THREE.Vector3(SLOT[s.i], 0.14 + T / 2, TRAY);
  const report = () => {
    const rows = order.map((s) => [s.name, s.floats ? '떠요' : '가라앉아요']);
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
    read('count', `${order.length}개`);
    read('float', order.length ? (order.filter((s) => s.floats).map((s) => s.name).join(', ') || '아직 없어요') : '?');
  };
  const guide = () => {
    const next = sticks.find((s) => s.state === 'tray');
    if (!next) return hint(null);
    hint({ from: () => next.g.localToWorld(new THREE.Vector3(0, 0.3, -0.7)), to: () => new THREE.Vector3(SLOT[next.i], LEVEL + 0.4, TANK), label: '끌어서 물에 넣어요', far: 0.9 });
  };
  function splash(x) {
    rings.forEach((r, k) => {
      r.position.set(x, LEVEL + 0.02, TANK);
      lab.tween(0.7 + k * 0.35, (u) => { r.scale.setScalar(0.25 + u * (1 + k * 0.4)); r.material.opacity = 0.95 * (1 - u); });
    });
  }
  function finish() {
    step(2); hint(null); el.dataset.state = 'done';
    const right = guess === 'wood';
    tip(`나무 막대만 물에 떠요. 금속, 플라스틱, 고무 막대는 가라앉아요. ${guess === 'skip' ? '' : right ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }
  function drop(s) {
    s.state = 'falling'; hint(null);
    const from = s.g.position.clone(), top = new THREE.Vector3(SLOT[s.i], LEVEL, TANK);
    lab.tween(0.35, (u) => s.g.position.lerpVectors(from, top, u * u), () => {
      splash(SLOT[s.i]);
      const end = s.floats ? LEVEL - 0.06 : 0.06 + T / 2;
      tip(s.floats ? `${s.name} 막대가 물 위로 다시 올라와요.` : `${s.name} 막대가 아래로 내려가요.`);
      lab.tween(s.floats ? 1.1 : 1.3, (u) => {
        s.g.position.y = s.floats ? LEVEL - 0.06 - Math.sin(u * Math.PI * 3) * (1 - u) * 0.42 : LEVEL + (end - LEVEL) * (1 - (1 - u) * (1 - u));
      }, () => {
        s.state = 'in'; order.push(s); report();
        tip(`${s.name} 막대는 ${s.floats ? '물에 떠요.' : '가라앉아요.'}`);
        if (order.length === 4) finish(); else guide();
      });
    });
  }
  function reset() {
    lab.clear(); held = null; guess = null; order = [];
    sticks.forEach((s) => { s.state = 'tray'; s.g.position.copy(rest(s)); });
    rings.forEach((r) => { r.material.opacity = 0; });
    report(); step(0); hint(null); el.dataset.state = 'guess';
    tip('모양과 크기가 같은 막대 네 개예요. 물에 뜨는 막대는 무엇일까요?');
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      const hit = ray.intersectObjects(sticks.filter((s) => s.state === 'tray').map((s) => s.g), true)[0];
      if (!hit) return null;
      let o = hit.object;
      while (o && !sticks.some((s) => s.g === o)) o = o.parent;
      return o ? { s: sticks.find((s) => s.g === o) } : null;
    },
    down: (h) => {
      if (!guess) { tip('먼저 물에 뜨는 막대를 예상해서 눌러요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      held = h.s; h.s.state = 'held'; hint(null);
      tip(`${h.s.name} 막대를 수조 위로 옮겨 놓아요.`);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onFloor(THREE, ray, HOLD, pt); if (!p) return;
      h.s.g.position.set(clamp(p.x, -2.6, 2.6), HOLD, clamp(p.z, -2.2, 2.4)); h.moved = true;
    },
    up: (h) => {
      if (h.locked) return;
      const s = h.s; held = null;
      if (h.moved && s.g.position.z < 0.3) { drop(s); return; }
      s.state = 'back';
      const from = s.g.position.clone(), to = rest(s);
      lab.tween(0.25, (u) => s.g.position.lerpVectors(from, to, u), () => { s.state = 'tray'; guide(); });
      tip('막대를 수조 안까지 끌어다 놓아요.');
    },
  });
  const choose = (k) => {
    if (guess) return;
    guess = k; step(1); el.dataset.state = 'test';
    tip('좋아요! 막대를 하나씩 끌어서 수조에 넣어 봐요.'); guide();
  };
  onChoose(lab, el, { guess: choose, again: reset });
  lab.frames.add((dt) => {
    clock += dt;
    sticks.forEach((s) => { if (s.state === 'in' && s.floats) s.g.position.y = LEVEL - 0.06 + Math.sin(clock * 2) * 0.015; });
  });
  stage.setView({ theta: 0, phi: 0.82, frame: [[-2.8, 0.2, -2.8], [2.8, 2.6, 3.35]] });
  reset();

  // 자동 모드: 막대 네 개를 하나씩 수조에 넣어 뜨고 가라앉는 것을 본다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || sticks.some((s) => s.state !== 'tray')) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      for (const s of sticks) {
        hint(null); s.state = 'auto';
        say(`${s.name} 막대를 물에 넣어요.`);
        const from = s.g.position.clone(), to = new THREE.Vector3(SLOT[s.i], HOLD, TANK);
        try {
          await tween(1300, (u) => { s.g.position.lerpVectors(from, to, u); s.g.position.y = from.y + (to.y - from.y) * Math.min(1, u * 2); });
          drop(s);
        } finally { if (s.state === 'auto') { s.state = 'tray'; s.g.position.copy(rest(s)); } }
        await until(() => s.state === 'in', 600000);
        hint(null);
        await wait(2200);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i) => lab.screenOf(what === 'stick' ? sticks[i].g : new THREE.Vector3(SLOT[i], HOLD, TANK)),
  };
}
