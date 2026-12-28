// 3-2 소리의 성질 「북을 치는 세기를 바꾸면?」
// 북채를 끌어 올렸다가 놓아 살살·세게 치고, 종잇조각이 튀는 높이와 북소리를 비교한다. 치고 나서 북 가죽을 누르면 떨림과 소리가 멈춘다.
import { open323, choiceBtns, soundBtn, onActs, need, dragger, onWall, shadows, proxy, deskMat, clamp, reduced, fontReady, screenXY } from './lab-s323-common.js';
import { autoRun } from './auto-run.js';

const R = 1.5, H = 1.05, TOP = H + 0.05;
const REST = TOP + 0.62, MAX = TOP + 1.95, TIP = { x: 0.62, z: 0.35 };
const KINDS = {
  soft: { row: ['살살 치기', '작은 소리', '조금 튀어요'], v: 1.9, amp: 0.045, ring: 1.8, vol: 0.14, label: '살살' },
  hard: { row: ['세게 치기', '큰 소리', '높이 튀어요'], v: 5.0, amp: 0.15, ring: 2.8, vol: 0.7, label: '세게' },
};
const STOP_ROW = ['치고 나서 누르기', '소리가 멈춰요', '멈춰요'];

export async function mountDrumHit(el, opts = {}) {
  const lab = await open323(el, {
    name: 'drumhit', aria: '작은북 위에 종잇조각이 있어요. 북채를 끌어 올렸다가 놓아 북을 쳐요. 북 가죽을 누르면 떨림이 멈춰요.',
    steps: ['예상하기', '두드리기', '멈춰 보기'],
    choices: choiceBtns(['더 높이<br>튀어요', '똑같이<br>튀어요', '안<br>튀어요']),
    cells: [['hit', '친 방법'], ['sound', '북소리'], ['bits', '종잇조각']],
    buttons: `${soundBtn}<button type="button" class="btn" data-act="again">처음부터</button>`,
    head: ['치는 방법', '북소리', '종잇조각'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint, sound } = lab;
  await fontReady('살살세게 치기');
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 5.6, 4.6, { color: 0xd8bd90 });

  // 작은북
  const drum = new THREE.Group(); world.add(drum);
  P.cyl(drum, R, R, H, P.paint(0x2f6b4a), 0, H / 2, 0);
  P.cyl(drum, R * 1.005, R * 1.005, H * 0.22, P.paint(0xf4efe2), 0, H / 2, 0);
  for (const y of [0.05, H - 0.02]) P.torus(drum, R + 0.02, 0.07, P.metal(0xc9d0d8), 0, y, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2, x = Math.cos(a) * (R + 0.07), z = Math.sin(a) * (R + 0.07); P.line(drum, [x, 0.05, z], [x, H - 0.05, z], P.metal(0xc9d0d8), 0.035); }
  shadows(drum);
  // 북 가죽: 떨릴 때 위아래로 움직이는 얇은 판
  const headGeo = new THREE.RingGeometry(0.001, R - 0.01, 72, 14); headGeo.rotateX(-Math.PI / 2);
  const headMat = P.matte(0xf2e8cf, { roughness: 0.55, side: THREE.DoubleSide });
  const head = new THREE.Mesh(headGeo, headMat); head.position.y = TOP; head.receiveShadow = true; head.userData.noShadow = true; world.add(head);
  const base = Float32Array.from(headGeo.attributes.position.array);
  const under = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.02, R - 0.02, 0.02, 64), P.matte(0x8d7a55)); under.position.y = H - 0.14; world.add(under);
  const headHit = proxy(THREE, world, R * 2, 0.5, R * 2, 0, TOP, 0);
  // 떨림을 보여 주는 고리
  const ripples = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.018, 8, 80), new THREE.MeshBasicMaterial({ color: 0x2456c4, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = Math.PI / 2; m.userData.noShadow = true; m.userData.noFrame = true; m.visible = false; world.add(m); return m; });

  // 종잇조각
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const colors = [0xd2553f, 0xe9b13c, 0x2f7a56, 0x8c4a63, 0x2f6fc4];
  const bits = Array.from({ length: 30 }, (_, i) => {
    const a = rnd(i) * Math.PI * 2, k = Math.sqrt(rnd(i + 31)) * R * 0.74;
    const m = new THREE.Mesh(KIT.roundedBoxGeometry(0.19, 0.022, 0.14, 0.006, 2), P.matte(colors[i % 5]));
    m.castShadow = true; world.add(m);
    const home = { x: Math.cos(a) * k, z: Math.sin(a) * k, turn: rnd(i + 9) * 6 };
    return { m, home, vy: 0, y: 0, i };
  });
  const settle = () => bits.forEach((b) => { b.y = 0; b.vy = 0; b.m.position.set(b.home.x, TOP + 0.016, b.home.z); b.m.rotation.set(0, b.home.turn, 0); });

  // 북채
  const stick = new THREE.Group(); stick.position.set(TIP.x, REST, TIP.z); stick.rotation.y = -0.2; world.add(stick);
  const A = 0.36, LEN = 1.9, end = [Math.cos(A) * LEN, Math.sin(A) * LEN, 0];
  P.line(stick, [0, 0, 0], end, P.matte(0xd9a866, { roughness: 0.6 }), 0.075);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 20), P.matte(0xe2b878)); stick.add(knob);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.62, 24), P.paint(0x2456c4));
  grip.position.set(end[0] * 0.84, end[1] * 0.84, 0); grip.rotation.z = A - Math.PI / 2; stick.add(grip);
  shadows(stick);
  const grab = proxy(THREE, stick, LEN + 0.5, 0.75, 0.75, end[0] / 2, end[1] / 2, 0); grab.rotation.z = A;
  const force = KIT.label('살살', { size: 0.42 }); force.userData.noFrame = true; force.visible = false; world.add(force);

  // 북 가죽을 누르는 손
  const hand = new THREE.Group(); hand.visible = false; hand.userData.noFrame = true; world.add(hand);
  const skin = P.matte(0xf3cda6, { roughness: 0.6 });
  const limb = (pts, r) => P.tube(hand, pts, r, skin);
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.34, 32, 20), skin); palm.scale.set(1.05, 0.46, 1.1); hand.add(palm);
  for (let i = 0; i < 4; i++) { const x = -0.23 + i * 0.155; limb([[x, 0, -0.24], [x, 0, -0.52], [x, -0.1, -0.76]], 0.078); const tipBall = new THREE.Mesh(new THREE.SphereGeometry(0.078, 16, 12), skin); tipBall.position.set(x, -0.1, -0.76); hand.add(tipBall); }
  limb([[0.26, 0, 0], [0.48, -0.03, -0.18], [0.5, -0.1, -0.4]], 0.095);
  limb([[0, 0.02, 0.2], [0, 0.16, 0.7], [0, 0.42, 1.25]], 0.21);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.5, 32), P.matte(0x2f6b4a)); cuff.position.set(0, 0.52, 1.45); cuff.rotation.x = 1.15; hand.add(cuff);
  shadows(hand);

  let guess = null, rows = [], phase = 'guess', ring = null, swing = null, dragY = null, held = 0;

  const has = (r) => rows.some((x) => x[0] === r[0]);
  const addRow = (r) => { rows = [...rows.filter((x) => x[0] !== r[0]), r]; const order = [KINDS.soft.row[0], KINDS.hard.row[0], STOP_ROW[0]]; rows.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])); table(rows); opts.onRecord?.(rows); };
  const reads = (a, b, c) => { read('hit', a); read('sound', b); read('bits', c); };

  function guide() {
    need(el, null);
    if (phase === 'guess') return hint(null);
    if (phase === 'done') return hint(null);
    const from = () => new THREE.Vector3(TIP.x + end[0] * 0.55, REST + end[1] * 0.55, TIP.z);
    if (!has(KINDS.soft.row)) hint({ from, to: () => new THREE.Vector3(TIP.x + end[0] * 0.55, REST + end[1] * 0.55 + 0.6, TIP.z), label: '조금 올렸다 놓기', far: 1 });
    else if (!has(KINDS.hard.row)) hint({ from, to: () => new THREE.Vector3(TIP.x + end[0] * 0.55, MAX + end[1] * 0.5, TIP.z), label: '높이 올렸다 놓기', far: 1 });
    else if (ring) hint({ from: () => new THREE.Vector3(-0.7, TOP + 1.2, 0.3), to: () => new THREE.Vector3(-0.55, TOP, 0.2), label: '눌러요', far: 1 });
    else hint({ from, to: () => new THREE.Vector3(TIP.x + end[0] * 0.55, MAX + end[1] * 0.5, TIP.z), label: '다시 치기', far: 1 });
  }
  function reset() {
    guess = null; rows = []; phase = 'guess'; ring = null; swing = null; held = 0; dragY = null;
    sound.stop(); settle(); hand.visible = false; force.visible = false; stick.position.y = REST;
    table(rows); reads('?', '?', '?'); step(0); el.dataset.state = 'guess';
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    tip('북 위에 종잇조각이 있어요. 북을 세게 치면 종잇조각은 어떻게 될까요?'); hint(null);
  }

  function hit(kind) {
    const k = KINDS[kind];
    ring = { kind, k, t: 0 }; hand.visible = false; held = 0;
    sound.stop();
    sound.tone(196, { amp: k.vol, dur: k.ring, type: 'sine', to: 128 });
    sound.tone(312, { amp: k.vol * 0.35, dur: k.ring * 0.45, type: 'triangle', to: 205 });
    sound.noise({ amp: k.vol * 0.5, dur: 0.12, hz: 900, q: 0.6 });
    bits.forEach((b) => { b.vy = k.v * (0.6 + 0.55 * rnd(b.i + 7)); b.y = 0.001; });
    reads(`${k.label} 치기`, k.row[1], k.row[2]);
    addRow(k.row);
    if (phase !== 'go') return;
    if (has(KINDS.soft.row) && has(KINDS.hard.row)) {
      phase = 'stop'; step(2); el.dataset.state = 'stop';
      tip(`${guess === '0' ? '예상이 맞았어요! ' : ''}세게 치면 더 높이 튀고 소리가 커요. 이제 소리가 날 때 북 가죽을 눌러 봐요.`);
    } else if (kind === 'soft') tip('살살 치면 작은 소리가 나고 조금 튀어요. 이번에는 높이 올렸다가 놓아요!');
    else tip('세게 치면 큰 소리가 나고 높이 튀어요. 이번에는 조금만 올렸다가 놓아요.');
    guide();
  }
  function press() {
    if (!ring) { tip('먼저 북채를 올렸다가 놓아요. 소리가 나는 동안 북 가죽을 눌러요.'); guide(); return; }
    ring = null; held = 1.4; sound.stop(); hint(null);
    bits.forEach((b) => { b.vy = Math.min(b.vy, 0); });
    hand.visible = true; hand.position.set(-0.55, TOP + 0.9, 0.25);
    reads('누르기', '멈췄어요', '멈춰요');
    addRow(STOP_ROW);
    if (phase === 'stop') {
      phase = 'done'; step(3); el.dataset.state = 'done';
      tip('손으로 누르니 떨림이 멈추고 소리도 멈췄어요. 소리는 물체가 떨릴 때 나요!');
    }
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (swing) return null;
      if (ray.intersectObject(grab)[0]) return { kind: 'stick' };
      if (ray.intersectObject(headHit)[0]) return { kind: 'head' };
      return null;
    },
    down: (h, ray) => {
      if (phase === 'guess') { h.locked = true; tip('먼저 어떻게 될지 골라요.'); need(el, '[data-guess]'); return; }
      if (h.kind === 'head') return;
      hint(null);
      const p = onWall(THREE, ray, TIP.z, pt); h.y0 = p ? p.y : REST; h.base = stick.position.y; dragY = stick.position.y;
    },
    move: (h, ray) => {
      if (h.locked || h.kind !== 'stick') return;
      const p = onWall(THREE, ray, TIP.z, pt); if (!p) return;
      dragY = clamp(h.base + p.y - h.y0, REST, MAX);
      stick.position.y = dragY;
      const lift = dragY - REST;
      force.visible = lift > 0.15;
      if (force.visible) KIT.relabel(force, lift < 0.75 ? '살살' : '세게', { size: 0.42 });
    },
    up: (h) => {
      if (h.locked) return;
      if (h.kind === 'head') { press(); return; }
      const lift = stick.position.y - REST;
      dragY = null; force.visible = false;
      if (lift <= 0.15) { stick.position.y = REST; tip('북채를 위로 끌어 올렸다가 손을 떼요.'); guide(); return; }
      swing = { from: stick.position.y, t: 0, kind: lift < 0.75 ? 'soft' : 'hard', hit: false };
    },
  });

  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 'guess') return;
      guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      phase = 'go'; step(1); el.dataset.state = 'go';
      tip('북채를 잡아 위로 조금만 올렸다가 놓아요. 살살 쳐 봐요!'); guide();
    },
    sound: (b) => sound.toggle(b),
    again: () => reset(),
  });

  lab.frames.add((dt, t) => {
    const d = Math.min(dt, 0.05);
    if (swing) {
      swing.t += d;
      const quick = reduced() ? 1 : Math.min(1, swing.t / 0.11);
      if (!swing.hit) {
        stick.position.y = swing.from + (TOP + 0.17 - swing.from) * quick * quick;
        if (quick >= 1) { swing.hit = true; swing.t = 0; hit(swing.kind); }
      } else {
        const u = reduced() ? 1 : Math.min(1, swing.t / 0.3);
        stick.position.y = TOP + 0.17 + (REST - TOP - 0.17) * (1 - (1 - u) * (1 - u));
        if (u >= 1) { swing = null; guide(); }
      }
    }
    if (force.visible) force.position.set(TIP.x - 0.55, stick.position.y + 0.25, TIP.z);
    // 북 가죽 떨림: 눈에 보이도록 실제보다 천천히 움직인다
    let amp = 0;
    if (ring) {
      ring.t += d;
      const left = 1 - ring.t / ring.k.ring;
      if (left <= 0) { ring = null; if (phase === 'stop') guide(); }
      else amp = ring.k.amp * left;
    }
    const pos = headGeo.attributes.position, w = Math.sin((ring?.t ?? 0) * Math.PI * 2 * 9);
    for (let i = 0; i < pos.count; i++) { const x = base[i * 3], z = base[i * 3 + 2], r = Math.min(1, Math.hypot(x, z) / R); pos.setY(i, amp * Math.cos(r * Math.PI / 2) * w); }
    pos.needsUpdate = true; headGeo.computeVertexNormals();
    ripples.forEach((m, i) => {
      m.visible = !!ring && !reduced();
      if (!m.visible) return;
      const q = (ring.t * 1.5 + i / 3) % 1, size = R * (0.9 + q * (ring.kind === 'hard' ? 0.75 : 0.3));
      m.scale.set(size, size, 1); m.position.y = TOP + 0.1 + q * 0.25; m.material.opacity = (1 - q) * (amp / ring.k.amp) * 0.8;
    });
    bits.forEach((b) => {
      if (b.y <= 0 && b.vy <= 0) {
        if (amp > 0.012 && rnd(b.i + Math.floor(t * 14)) > 0.55) b.vy = amp * (ring.kind === 'hard' ? 17 : 12) * (0.4 + rnd(b.i + t));
        else return;
      }
      b.vy -= 11 * d; b.y += b.vy * d;
      if (b.y <= 0) { b.y = 0; b.vy = 0; b.m.rotation.set(0, b.home.turn, 0); } else { b.m.rotation.x += d * 7 * (rnd(b.i + 3) - 0.5); b.m.rotation.z += d * 7 * (rnd(b.i + 13) - 0.5); }
      b.m.position.set(b.home.x, TOP + 0.016 + b.y + amp * w * Math.cos(Math.min(1, Math.hypot(b.home.x, b.home.z) / R) * Math.PI / 2), b.home.z);
    });
    if (held > 0) {
      held -= d;
      const u = reduced() ? 1 : Math.min(1, (1.4 - held) / 0.22);
      hand.position.y = TOP + 0.9 - 0.72 * u;
      if (held <= 0) { hand.visible = false; if (phase === 'stop') guide(); }
    }
  });

  stage.setView({ theta: 0, phi: 1.02, frame: [[-1.6, 0, -1.55], [2.45, 3.55, 1.55]] });
  reset();

  // 자동 모드: 살살·세게 치고, 소리가 나는 동안 북 가죽을 누른다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      const strike = async (kind, top) => {
        await until(() => !swing, 30000);
        const from = stick.position.y;
        force.visible = true; KIT.relabel(force, kind === 'soft' ? '살살' : '세게', { size: 0.42 });
        await tween(1000, (u) => { stick.position.y = from + (top - from) * u; });
        await wait(500);
        force.visible = false; swing = { from: stick.position.y, t: 0, kind, hit: false };
        await until(() => !swing, 30000); hint(null);
      };
      try {
        say('종잇조각이 어떻게 될지 눌러서 예상해 봐요.');
        await until(() => guess, 3500);
        if (!guess) { guess = 'skip'; phase = 'go'; step(1); el.dataset.state = 'go'; }
        hint(null);
        say('북채를 조금만 올렸다가 놓아요.');
        await wait(1200);
        await strike('soft', REST + 0.5);
        await wait(3500);
        say('이번에는 북채를 높이 올렸다가 놓아요.');
        await wait(1200);
        await strike('hard', MAX);
        await wait(4500);
        say('다시 세게 치고, 소리가 나는 동안 북 가죽을 눌러요.');
        await wait(1200);
        await strike('hard', MAX);
        await wait(500);
        press(); hint(null);
        await wait(2500);
      } finally { force.visible = false; if (!swing) stick.position.y = REST; }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() { sound.stop(); }, dispose: lab.dispose,
    at: (what) => screenXY(lab, what === 'head' ? new THREE.Vector3(-0.55, TOP, 0.2) : new THREE.Vector3(TIP.x + end[0] * 0.55, stick.position.y + end[1] * 0.55, TIP.z)),
    up: (n) => screenXY(lab, new THREE.Vector3(TIP.x + end[0] * 0.55, REST + end[1] * 0.55 + n, TIP.z)),
  };
}
