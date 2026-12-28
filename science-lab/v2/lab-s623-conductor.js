// 6-2 「전기의 이용」 01 — 어떤 물체를 이으면 불이 켜질까요?
// 두 집게를 맞대어 회로를 확인한 뒤, 물체 아홉 가지를 끌어다 집게 사이에 잇는다.
import { dragger, onFloor, proxy, shadows, deskMat } from './lab-mag-common.js';
import { onActs, board } from './lab-s42-common.js';
import { openElec, clipEnd, wireLine, sagPath } from './lab-s623-common.js';
import { autoRun } from './auto-run.js';

const Y = 0.2, GZ = -0.35;
// 이름, 전기가 흐르는지. 놓는 차례는 금속과 아닌 것이 섞이게 둔다.
const THINGS = [['nail', '철 못', true], ['rod', '유리 막대', false], ['copper', '구리선', true],
  ['band', '고무줄', false], ['foil', '알루미늄 포일', true], ['chop', '나무젓가락', false],
  ['paper', '종이', false], ['spoon', '쇠 숟가락', true], ['ruler', '플라스틱 자', false]];
const COLS = [-1.92, 0, 1.92], ROWS = [0.75, 1.68, 2.61];
const home = (i) => [COLS[i % 3], 0.14, ROWS[Math.floor(i / 3)]];

function build(lab, kind, g) {
  const { THREE, P } = lab, H = Math.PI / 2;
  const lie = (m) => { m.rotation.z = H; return m; };
  if (kind === 'nail') {
    const m = P.metal(0x9aa5b1);
    lie(P.cyl(g, 0.075, 0.075, 1.3, m, -0.02, 0, 0, 32)); lie(P.cyl(g, 0.17, 0.17, 0.07, m, -0.7, 0, 0, 40));
    const tipm = P.cyl(g, 0.004, 0.075, 0.2, m, 0.73, 0, 0, 32); tipm.rotation.z = -H;
  } else if (kind === 'copper') {
    P.tube(g, [[-0.78, 0, 0], [-0.45, 0, 0.07], [-0.1, 0, -0.07], [0.28, 0, 0.07], [0.55, 0, -0.04], [0.78, 0, 0]], 0.055, P.metal(0xc8713a, { roughness: 0.3 }), { n: 120 });
  } else if (kind === 'foil') {
    const geo = new THREE.PlaneGeometry(1.56, 0.42, 26, 8), a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) a.setZ(i, 0.035 * Math.sin(i * 2.3) + 0.025 * Math.sin(i * 7.1));
    geo.computeVertexNormals();
    const m = P.mesh(g, geo, P.metal(0xdde3ea, { roughness: 0.32, side: THREE.DoubleSide, flatShading: true })); m.rotation.x = -H;
  } else if (kind === 'spoon') {
    const m = P.metal(0xc9d1da, { roughness: 0.2 });
    P.tube(g, [[-0.8, 0.02, 0], [-0.45, 0.05, 0], [0, 0, 0], [0.32, -0.03, 0]], 0.06, m, { n: 60 });
    const end = P.mesh(g, new THREE.SphereGeometry(0.11, 24, 16), m, -0.76, 0.02, 0); end.scale.set(1.3, 0.55, 1);
    const bowl = P.mesh(g, new THREE.SphereGeometry(0.27, 40, 20, 0, Math.PI * 2, H, H), P.metal(0xc9d1da, { roughness: 0.2, side: THREE.DoubleSide }), 0.55, 0.04, 0); bowl.scale.set(1.35, 0.55, 0.9);
    const rim = P.torus(g, 0.27, 0.018, m, 0.55, 0.04, 0); rim.rotation.x = H; rim.scale.set(1.35, 0.9, 1);
  } else if (kind === 'rod') {
    const m = P.glass(0x8fd0e8, 0.5);
    lie(P.cyl(g, 0.095, 0.095, 1.54, m, 0, 0, 0, 32));
    for (const k of [-1, 1]) P.mesh(g, new THREE.SphereGeometry(0.095, 24, 16), m, k * 0.77, 0, 0);
    lie(P.cyl(g, 0.018, 0.018, 1.45, new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, 0.085, 0.03, 8));
  } else if (kind === 'band') {
    const t = P.torus(g, 0.3, 0.05, P.matte(0xb9713a, { roughness: 0.6 }), 0, -0.04, 0); t.rotation.x = H; t.scale.set(2.55, 0.9, 1);
  } else if (kind === 'chop') {
    const m = P.matte(0xd8a869, { roughness: 0.65 });
    lie(P.cyl(g, 0.05, 0.095, 1.6, m, 0, 0, 0, 24));
    lie(P.cyl(g, 0.093, 0.096, 0.3, P.paint(0x8a3b2e), -0.63, 0, 0, 24));
  } else if (kind === 'paper') {
    P.box(g, 1.56, 0.025, 0.52, P.matte(0xfbfaf4), 0, -0.05, 0, 0.006);
    for (let i = -1; i <= 1; i++) P.box(g, 1.34, 0.004, 0.016, P.matte(0x8fb4d8), 0, -0.035, i * 0.13, 0.001);
  } else {
    P.box(g, 1.58, 0.06, 0.4, P.glass(0x7fc4f0, 0.62), 0, -0.02, 0, 0.012);
    for (let i = 0; i <= 14; i++) P.box(g, 0.016, 0.006, i % 5 ? 0.09 : 0.17, P.matte(0x1d4f86), -0.7 + i * 0.1, 0.015, -0.2 + (i % 5 ? 0.045 : 0.085), 0.001);
  }
  shadows(g);
}

export async function mountConductor(el, opts = {}) {
  const lab = await openElec(el, {
    name: 'conductor', aria: '전지와 전구에 이은 집게 두 개. 물체를 끌어다 두 집게 사이에 놓아요.',
    steps: ['예상하기', '집게 맞대기', '물체 잇기'],
    choices: '<button type="button" class="btn" data-guess="금속">쇠, 구리 같은<br>금속</button><button type="button" class="btn" data-guess="다른 것">나무, 유리<br>같은 것</button>',
    cells: [['lamp', '전구'], ['done', '알아본 물체']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['물체', '전구'],
  });
  if (!lab) return {};
  const { THREE, P, U, stage, read, tip, table, step, hint } = lab;
  el.querySelector('.lab3d-read').classList.add('s623-two');
  el.querySelector('.mg-table').classList.add('s623-small');
  const root = stage.root, v = (a) => new THREE.Vector3(...a);
  stage.setView({ theta: 0, phi: 0.56, frame: [[-2.85, 0, -2.25], [2.85, 1.85, 3.05]] });
  deskMat(lab, root, 6.6, 6.4, { z: 0.35 });

  const fixed = new THREE.Group(); root.add(fixed);
  const cellEnds = U.holder(fixed, -1.55, -1.75, { n: 1 });
  U.socket(fixed, 1.55, -1.75); shadows(fixed);
  const lit = new THREE.Group(); root.add(lit); lit.visible = false;
  const glow = U.glow(lit, 1.55, 1.3, -1.75, 2.3); glow.material.depthTest = false;
  U.bulb(lit, 1.55, 0.28, -1.75, { on: true }).children.filter((o) => o.isSprite).forEach((o) => { o.visible = false; });
  const dark = fixed.children[fixed.children.length - 1].children.at(-1);

  const clipL = clipEnd(lab, root, U.BLACK), clipR = clipEnd(lab, root, U.RED);
  const L = { tip: [-0.66, Y, GZ], dir: [1, 0, 0] }, R = { tip: [0.66, Y, GZ], dir: [-1, 0, 0] };
  clipL.set(v(L.tip), v(L.dir)); clipR.set(v(R.tip), v(R.dir));
  const fix = (end, d) => { const c = clipEnd(lab, root, end[1]); c.set(v(end[0]), v(d)); return c; };
  const a = fix([cellEnds.right, U.RED], [-0.55, -0.3, -0.78]), b = fix([[0.89, 0.33, -1.75], U.RED], [0.55, -0.2, -0.8]);
  const ta = a.tail(), tb = b.tail();
  wireLine(lab, root, U.RED).set([ta, [(ta.x + tb.x) / 2, 0.14, -1.05], tb]);
  const c = fix([cellEnds.left, U.BLACK], [1, -0.5, 0]), d = fix([[2.21, 0.33, -1.75], U.RED], [-1, -0.5, 0]);
  const wl = wireLine(lab, root, U.BLACK), wr = wireLine(lab, root, U.RED);
  const rewire = () => {
    wl.set(sagPath(THREE, c, clipL, { via: [[-2.6, 0.07, -1.0], [-1.9, 0.07, -0.4]] }));
    wr.set(sagPath(THREE, d, clipR, { via: [[2.6, 0.07, -1.0], [1.9, 0.07, -0.4]] }));
  };
  rewire();

  // 물체를 놓는 자리와 이름
  const flat = (w, h, text, x, z, { color = '#3b2c14', size = 0.74, y = 0.004 } = {}) => {
    const s = board(lab, root, w, h, (g, W, H) => { g.font = `800 ${H * size}px Pretendard, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(text, W / 2, H / 2); }, { x, y, z, px: 512 });
    s.mesh.rotation.x = -Math.PI / 2; s.mesh.renderOrder = 1; return s.mesh;
  };
  const gapMark = new THREE.Group(); root.add(gapMark);
  const dash = P.matte(0xf0a020);
  for (let i = 0; i < 6; i++) for (const z of [-0.4, 0.4]) P.box(gapMark, 0.17, 0.02, 0.045, dash, -0.7 + i * 0.28, 0.006, GZ + z, 0.008);

  const items = THINGS.map(([kind, name, conducts], i) => {
    const g = new THREE.Group(); g.position.set(...home(i)); root.add(g); build(lab, kind, g);
    const grab = proxy(THREE, g, 1.78, 0.5, 0.8);
    flat(1.85, 0.38, name, COLS[i % 3], ROWS[Math.floor(i / 3)] + 0.43);
    return { g, grab, name, conducts, i };
  });
  const clipGrab = proxy(THREE, clipR.g, 1.1, 0.7, 0.8, -0.35, 0, 0);

  let phase, guess, inGap, done, recs, waiting;
  function lamp(on) {
    lit.visible = on; dark.visible = !on; read('lamp', on ? '켜짐' : '꺼짐');
    el.dataset.v = `${phase} ${on ? 'on' : 'off'} ${inGap?.name || '-'} ${done.size}`;
  }
  function guide() {
    if (waiting) return hint(null);
    if (phase === 1) return hint({ from: () => clipR.g.position, to: () => clipL.g.position, label: '끌어서 맞대요', far: 0.9 });
    if (phase !== 2) return hint(null);
    const next = items.find((t) => !done.has(t.name));
    if (!next) return hint(null);
    hint({ from: () => next.g.position, to: () => v([0, Y, GZ]), label: '여기로 끌어요', far: 0.9 });
  }
  function say() {
    if (phase === 0) return tip('어떤 물체를 이으면 불이 켜질까요? 먼저 골라요.');
    if (phase === 1) return tip('먼저 두 집게를 맞대어 불이 켜지는지 확인해요.');
    if (done.size === THINGS.length) return tip(`${guess === 'skip' ? '' : guess === '금속' ? '예상대로 ' : '예상과 달리 '}금속만 불이 켜졌어요. 이런 물체를 도체, 안 켜지는 물체를 부도체라고 해요.`);
    if (inGap) return tip(`${inGap.name}: 불이 ${inGap.conducts ? '켜져요' : '안 켜져요'}. 다른 물체도 끌어 와요.`);
    tip('물체를 끌어다 두 집게 사이에 놓아요.');
  }
  const fly = (obj, to, fin) => { const from = obj.position.clone(); lab.tween(0.35, (u) => { obj.position.lerpVectors(from, to, u); obj.position.y += Math.sin(Math.PI * u) * 0.4; }, fin); };
  function record(it) {
    if (done.has(it.name)) return;
    done.add(it.name); recs = [...recs, [it.name, it.conducts ? '켜져요' : '안 켜져요']];
    table(recs); read('done', `${done.size} / ${THINGS.length}`); opts.onRecord?.(recs);
    if (done.size === THINGS.length) step(3);
  }
  function reset() {
    lab.clear(); phase = 0; guess = null; inGap = null; done = new Set(); recs = []; waiting = false;
    items.forEach((t) => t.g.position.set(...home(t.i)));
    clipR.set(v(R.tip), v(R.dir)); rewire(); table(recs); read('done', `0 / ${THINGS.length}`); step(0); lamp(false); say(); hint(null);
  }

  const pt = new THREE.Vector3(), grabs = items.map((t) => t.grab);
  dragger(el, lab, {
    pick: (ray) => {
      if (waiting) return null;
      if (phase === 1) return ray.intersectObject(clipGrab, false).length ? { clip: true, off: new THREE.Vector3() } : null;
      if (phase !== 2) return null;
      const h = ray.intersectObjects(grabs, false)[0];
      return h ? { item: items[grabs.indexOf(h.object)], off: new THREE.Vector3() } : null;
    },
    down: (h, ray) => {
      hint(null);
      const at = h.clip ? clipR.g.position : h.item.g.position;
      if (onFloor(THREE, ray, Y, pt)) h.off.subVectors(at, pt);
      h.off.y = 0;
      if (h.item && inGap === h.item) { inGap = null; lamp(false); }
    },
    move: (h, ray) => {
      if (!onFloor(THREE, ray, Y, pt)) return;
      pt.add(h.off); pt.x = Math.max(-2.3, Math.min(2.3, pt.x)); pt.z = Math.max(-0.9, Math.min(2.8, pt.z));
      if (h.clip) {
        const touch = Math.hypot(pt.x - L.tip[0], pt.z - L.tip[2]) < 0.5;
        if (touch) clipR.set(v([-0.62, Y + 0.02, GZ]), v(R.dir)); else clipR.set(v([pt.x, Y, Math.max(-0.6, Math.min(0.5, pt.z))]), v(R.dir));
        rewire(); lamp(touch); h.touch = touch;
      } else h.item.g.position.set(pt.x, 0.3, pt.z);
    },
    up: (h) => {
      if (h.clip) {
        const back = () => {
          const from = clipR.g.position.clone();
          lab.tween(0.35, (u) => { clipR.set(from.clone().lerp(v(R.tip), u), v(R.dir)); rewire(); if (u > 0.2) lamp(false); });
        };
        if (!h.touch) { back(); return lab.tween(0.4, () => {}, guide); }
        touched(back);
        return;
      }
      const it = h.item, p = it.g.position;
      if (Math.abs(p.x) < 0.85 && Math.abs(p.z - GZ) < 0.6) putIn(it);
      else { fly(it.g, v(home(it.i))); say(); }
      guide();
    },
  });
  // 두 집게를 맞대었다 뗀다
  function touched(back) {
    waiting = true; tip('불이 켜졌어요! 회로가 잘 이어졌어요.');
    lab.tween(1.4, () => {}, () => { back(); lab.tween(0.45, () => {}, () => { waiting = false; phase = 2; step(2); lamp(false); say(); guide(); }); });
  }
  // 물체를 두 집게 사이에 놓는다
  function putIn(it) {
    items.forEach((o) => { if (o !== it && o.g.position.z < 0.3) fly(o.g, v(home(o.i))); });
    it.g.position.set(0, Y, GZ); inGap = it; lamp(it.conducts); record(it); say();
  }
  function choose(val) { guess = val; phase = 1; step(1); say(); lamp(false); guide(); lab.show(); }

  onActs(lab, el, {
    guess: (btn) => choose(btn.dataset.guess),
    reset,
  });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    let taken = null;   // 옮기는 중인 것
    reset();
    try {
      ctl.say('어떤 물체를 이으면 불이 켜질까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      await ctl.wait(1500);
      hint(null); taken = 'clip';
      const from = v(R.tip), to = v([-0.62, Y + 0.02, GZ]);
      await ctl.tween(1400, (u) => { clipR.set(from.clone().lerp(to, u), v(R.dir)); rewire(); });
      lamp(true); taken = null;
      touched(() => { clipR.set(v(R.tip), v(R.dir)); rewire(); lamp(false); });
      await ctl.until(() => phase === 2 && !waiting, 20000);
      for (const it of items) {
        await ctl.wait(1000);
        hint(null); taken = it;
        if (inGap === it) continue;
        const a = it.g.position.clone(), b = v([0, 0.3, GZ]);
        await ctl.tween(1000, (u) => { it.g.position.lerpVectors(a, b, u); it.g.position.y += Math.sin(Math.PI * u) * 0.4; });
        taken = null;
        putIn(it); hint(null);
        await ctl.wait(1200);
      }
    } finally {
      // 옮기다 멈춘 것은 제자리로
      if (taken === 'clip' && phase === 1) { clipR.set(v(R.tip), v(R.dir)); rewire(); lamp(false); }
      else if (taken && taken !== 'clip' && inGap !== taken) taken.g.position.set(...home(taken.i));
      if (phase > 0 && !waiting) guide();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return recs; }, pause() {}, dispose: lab.dispose };
}
