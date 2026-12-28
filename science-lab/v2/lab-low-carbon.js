// 4-2 「기후변화와 우리 생활」 02 — 우리의 하루는 온실가스와 어떤 관련이 있을까요?
// 학교 가기 · 텔레비전 보기 · 급식 먹기를 직접 해 보고, 온실가스를 줄이는 방법을 실천한다.
import { autoRun } from './auto-run.js';
import { dragger, onFloor, onWall, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { openLab, onActs, need, board } from './lab-s42-common.js';

const ROWS = [
  ['학교 가기', '자동차 연료', '가까우면 걷기'],
  ['텔레비전 보기', '전기', '안 볼 때 끄기'],
  ['급식 먹기', '음식을 만들고 옮길 때의 에너지', '남기지 않기'],
];

export async function mountLowCarbon(el, opts = {}) {
  const lab = await openLab(el, {
    name: 'lowcarbon', aria: '학교 가기, 텔레비전 보기, 급식 먹기를 직접 해 보며 온실가스가 나오는 곳을 찾아요.',
    steps: ['학교 가기', '텔레비전', '급식'],
    cells: [['how', '지금 쓰는 것'], ['gas', '온실가스']],
    buttons: '<button type="button" class="btn primary" data-act="do">대신 해 주기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['한 일', '쓴 것', '줄이는 방법'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [C, Land] = await Promise.all([import('../tools/textbook-3d/parts-s42-u04.js'), import('../tools/textbook-3d/parts-land.js')]);
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.9, frame: [[-2.95, 0, -1.6], [2.95, 3.5, 2.05]] });
  stage.fitMargin = 0.99;
  deskMat(lab, root, 7.2, 5.6, { z: 0.2 });
  const scene = () => { const g = new THREE.Group(); root.add(g); C.slab(g, 6.2, 4.2, 0xcfd8a8); g.position.y = 0.02; return g; };
  const vec = (x, y, z) => new THREE.Vector3(x, y, z);

  // ── 학교 가기
  const A = scene();
  P.box(A, 6.2, 0.04, 1.35, P.matte(0x6b6e72), 0, 0.02, -0.15, 0.01);
  for (let i = 0; i < 8; i++) P.box(A, 0.42, 0.01, 0.07, P.matte(0xf6f2e6), -2.8 + i * 0.8, 0.045, -0.15, 0.003);
  P.box(A, 6.2, 0.06, 0.9, P.matte(0xd9cdb6), 0, 0.03, 1.3, 0.02);
  const school = (p, x, z) => {
    const g = P.grp(p, x, 0, z); P.box(g, 2.1, 1.5, 0.8, P.matte(0xf3e6c8), 0, 0.75, 0, 0.04); P.box(g, 2.25, 0.16, 0.95, P.matte(0xb4512e), 0, 1.57, 0, 0.03);
    for (const [wx, wy] of [[-0.68, 1.05], [0.68, 1.05], [-0.68, 0.5], [0.68, 0.5]]) P.box(g, 0.42, 0.32, 0.04, P.matte(0x8fc3dc), wx, wy, 0.41, 0.01);
    P.box(g, 0.45, 0.68, 0.04, P.matte(0x7b5535), 0, 0.34, 0.41, 0.01);
    const s = KIT.label('학교', { size: 0.34 }); s.position.set(x, 2.05, z); p.add(s); return g;
  };
  school(A, 1.85, -1.45);
  Land.tree(A, -2.55, 0, -1.4, 1.05); Land.tree(A, -0.5, 0, -1.5, 0.9);
  const car = C.car(A, -1.9, 0.04, -0.15, 0.66, {});
  const carBox = proxy(THREE, car, 4.2, 2.6, 2.4, 0, 1.0, 0);
  const kid = P.grp(A, -2.1, 0.06, 1.3); Land.child(kid, 0, 0, {}); kid.scale.setScalar(0.66);
  const kidBox = proxy(THREE, kid, 2.0, 3.0, 1.6, 0, 1.3, 0);
  shadows(A);

  // ── 텔레비전
  const B = scene();
  P.box(B, 3.1, 0.05, 3.9, P.matte(0xd9b98a), 1.45, 0.025, 0, 0.01);
  P.box(B, 3.1, 2.4, 0.1, P.matte(0xf1e9da), 1.45, 1.2, -1.75, 0.02);
  P.box(B, 1.9, 0.42, 0.6, P.matte(0x8a5a35), 1.2, 0.24, -1.35, 0.04);
  P.box(B, 1.9, 1.16, 0.12, P.paint(0x23262d), 1.2, 1.08, -1.35, 0.04);
  const screen = board(lab, B, 1.74, 1.0, (g, w, h, on) => {
    if (!on) { g.fillStyle = '#10131a'; g.fillRect(0, 0, w, h); return; }
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#7cc4ff'); sky.addColorStop(1, '#dff3ff'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(w * 0.78, h * 0.26, h * 0.13, 0, 7); g.fill();
    g.fillStyle = '#5aa84f'; g.beginPath(); g.moveTo(0, h); g.quadraticCurveTo(w * 0.3, h * 0.35, w * 0.62, h); g.fill(); g.fillStyle = '#3f8a45'; g.beginPath(); g.moveTo(w * 0.35, h); g.quadraticCurveTo(w * 0.7, h * 0.45, w, h); g.fill();
  }, { x: 1.2, y: 1.08, z: -1.28 });
  const watcher = P.grp(B, 2.45, 0.05, 0.1); Land.child(watcher, 0, 0, { turn: Math.PI + 0.55, shirt: 0x2f5f9e }); watcher.scale.setScalar(0.68);
  // 리모컨(크게)
  const remote = P.grp(B, 0.95, 0.05, 1.15);
  P.box(remote, 1.15, 0.22, 1.5, P.paint(0x3a3f4a), 0, 0.11, 0, 0.12);
  const power = P.cyl(remote, 0.34, 0.34, 0.16, P.paint(0xd6392f), 0, 0.29, -0.3);
  for (let i = 0; i < 6; i++) P.cyl(remote, 0.1, 0.1, 0.08, P.paint(0xc9ced6), -0.3 + (i % 3) * 0.3, 0.25, 0.22 + Math.floor(i / 3) * 0.28);
  const remoteBox = proxy(THREE, remote, 1.5, 0.8, 1.8, 0, 0.3, 0);
  // 발전소
  P.box(B, 1.6, 0.9, 1.0, P.matte(0xbfc6cd), -1.85, 0.45, -0.7, 0.04);
  for (const cx of [-2.25, -1.55]) { P.cyl(B, 0.17, 0.24, 1.7, P.matte(0xe8e3da), cx, 1.55, -0.95); P.cyl(B, 0.19, 0.19, 0.18, P.matte(0xc9523f), cx, 2.3, -0.95); }
  for (const px of [-0.8, -0.15]) P.cyl(B, 0.04, 0.05, 1.7, P.matte(0x6b5a44), px, 0.85, -1.2);
  P.tube(B, [[-1.1, 0.95, -0.9], [-0.8, 1.68, -1.2], [-0.48, 1.45, -1.2], [-0.15, 1.68, -1.2], [0.1, 1.2, -1.6], [0.35, 0.8, -1.5]], 0.022, P.matte(0x2a2f38), { n: 60 });
  const plantName = KIT.label('발전소', { size: 0.34 }); plantName.position.set(-1.9, 0.35, 0.3); B.add(plantName);
  shadows(B);

  // ── 급식
  const Cc = scene();
  P.box(Cc, 6.2, 0.04, 1.0, P.matte(0x6b6e72), 0, 0.02, -1.15, 0.01);
  const kitchen = P.grp(Cc, 2.0, 0, -1.9); P.box(kitchen, 1.7, 1.2, 0.5, P.matte(0xf3e6c8), 0, 0.6, 0, 0.04); P.box(kitchen, 1.85, 0.14, 0.65, P.matte(0x2f8a5b), 0, 1.27, 0, 0.03);
  const kname = KIT.label('급식실', { size: 0.34 }); kname.position.set(2.0, 1.75, -1.9); Cc.add(kname);
  const truck = P.grp(Cc, -2.0, 0.04, -1.35);
  P.box(truck, 1.35, 0.85, 0.72, P.matte(0xf7f4ec), -0.3, 0.68, 0, 0.05); P.box(truck, 0.6, 0.62, 0.7, P.paint(0x2f6fb4), 0.72, 0.56, 0, 0.12);
  P.box(truck, 0.34, 0.24, 0.72, P.matte(0x9cc6d8), 0.82, 0.68, 0, 0.04);
  for (const wx of [-0.7, 0.05, 0.75]) for (const wz of [-0.37, 0.37]) { const w = P.cyl(truck, 0.2, 0.2, 0.12, P.matte(0x2a2e34), wx, 0.2, wz); w.rotation.x = Math.PI / 2; }
  const truckBox = proxy(THREE, truck, 2.4, 1.6, 1.4, 0, 0.6, 0);
  const tray = P.grp(Cc, -0.7, 0.05, 0.75);
  P.box(tray, 3.7, 0.14, 1.85, P.metal(0xcfd5db, { roughness: 0.35 }), 0, 0.07, 0, 0.14);
  for (const [fx, fz, w, d] of [[-1.15, 0.0, 1.15, 1.4], [0.1, 0.0, 1.15, 1.4], [1.3, 0.0, 1.0, 1.4]]) P.box(tray, w, 0.03, d, P.metal(0xaab2ba, { roughness: 0.4 }), fx, 0.15, fz, 0.1);
  const food = (x, z, name, make) => {
    const g = P.grp(Cc, x, 0.22, z); make(g); shadows(g);
    const box = proxy(THREE, g, 1.1, 0.9, 1.3, 0, 0.3, 0);
    return { g, box, home: vec(x, 0.22, z), name, eaten: false };
  };
  const ball = (g, r, c, x, y, z, sy = 1) => { const m = P.mesh(g, new THREE.SphereGeometry(r, 24, 16), P.matte(c), x, y, z); m.scale.y = sy; return m; };
  const foods = [
    food(-1.85, 0.75, '밥', (g) => { ball(g, 0.42, 0xfbf7ea, 0, 0.08, 0, 0.62); for (let i = 0; i < 24; i++) ball(g, 0.05, 0xffffff, Math.cos(i * 2.4) * 0.32 * Math.sqrt((i + 1) / 24), 0.3 - (i / 24) * 0.14, Math.sin(i * 2.4) * 0.32 * Math.sqrt((i + 1) / 24), 0.7); }),
    food(-0.6, 0.75, '국', (g) => { P.lathe(g, [[0, 0], [0.28, 0], [0.46, 0.3], [0.5, 0.32], [0.44, 0.33], [0, 0.3]], P.paint(0xf1ede4), 0, 0, 0); P.cyl(g, 0.42, 0.42, 0.02, P.paint(0xd99a3c), 0, 0.31, 0); for (let i = 0; i < 6; i++) P.box(g, 0.11, 0.05, 0.11, P.matte(i % 2 ? 0x4f8f4a : 0xf4f0e4), Math.cos(i) * 0.24, 0.33, Math.sin(i) * 0.24, 0.02); }),
    food(0.6, 0.75, '반찬', (g) => { for (let i = 0; i < 14; i++) { const m = P.box(g, 0.3, 0.09, 0.16, P.matte(i % 3 === 0 ? 0xc9452f : i % 3 === 1 ? 0x5a9a45 : 0xe28a35), Math.cos(i * 2.4) * 0.24, 0.05 + (i % 4) * 0.06, Math.sin(i * 2.4) * 0.3, 0.04); m.rotation.y = i; } }),
  ];
  const eater = P.grp(Cc, 2.1, 0.05, 1.15); Land.child(eater, 0, 0, { turn: -0.35, shirt: 0xd9732e }); eater.scale.setScalar(0.74);
  const mouth = vec(2.05, 1.46, 1.36);
  shadows(Cc);

  // 온실가스 구름
  const N = 46, cloud = KIT.puffCloud(N, { color: 0x565c66, opacity: 1, soft: 0.25 }); root.add(cloud);
  const puffs = Array.from({ length: N }, () => ({ age: 9, x: 0, y: -9, z: 0, s: 0 }));
  let next = 0, clock = 0, gone = 0;
  // 차는 움직인 거리만큼 배기가스를 남긴다
  const exhaust = (o, dx, z) => { gone += dx; for (; gone > 0.13; gone -= 0.13) emit(o.position.x - 1.25 - gone, 0.75, z, 0.55); };
  const emit = (x, y, z, size = 0.34) => { const p = puffs[next++ % N]; p.age = 0; p.x = x + (Math.random() - 0.5) * 0.12; p.y = y; p.z = z + (Math.random() - 0.5) * 0.12; p.s = size + Math.random() * 0.16; };
  const clearGas = () => { for (const p of puffs) p.age = 9; };

  let act = 0, phase = 0, rows = [], tvOn = false, drag = false, auto = false, walkT = 0;
  const HOW = [['자동차 연료', '두 발'], ['전기', '전기를 껐어요'], ['트럭 연료', '남김없이 먹기']];
  const save = () => { table(rows); opts.onRecord?.(rows); el.dataset.act = `${act}-${phase}`; };
  const row = (i, done) => { const r = [ROWS[i][0], ROWS[i][1], done ? ROWS[i][2] : '?']; const k = rows.findIndex((q) => q[0] === r[0]); if (k < 0) rows.push(r); else rows[k] = r; save(); };
  const gasRead = (on) => read('gas', on ? '나와요' : '안 나와요');
  const at = (o, x, y, z) => () => o.localToWorld(vec(x, y, z));
  function guide() {
    need(el, null);
    if (act === 0 && phase === 0) hint({ from: at(car, 0, 1.2, 0.8), to: () => vec(1.3, 0.8, -0.15), far: 0.6, label: '차를 학교로 끌어요' });
    else if (act === 0 && phase === 1) hint({ from: at(kid, 0, 1.6, 0.3), to: () => vec(1.3, 0.9, 1.3), far: 0.6, label: '걸어서 학교로 끌어요' });
    else if (act === 1) hint({ from: () => power.getWorldPosition(vec(0, 0, 0)), to: () => power, far: 0, label: phase === 0 ? '눌러서 켜요' : '눌러서 꺼요' });
    else if (act === 2 && phase === 0) hint({ from: at(truck, 0, 1.1, 0.4), to: () => vec(0.8, 0.8, -1.35), far: 0.6, label: '트럭을 끌어요' });
    else if (act === 2 && phase === 1) { const f = foods.find((q) => !q.eaten); if (f) hint({ from: () => f.g, to: () => mouth, far: 0.7, label: '아이에게 끌어요' }); else hint(null); }
    else hint(null);
  }
  function enter(i) {
    act = i; phase = 0; step(i); clearGas(); kid.visible = false; A.visible = i === 0; B.visible = i === 1; Cc.visible = i === 2;
    read('how', '?'); read('gas', '?'); guide();
    tip(i === 0 ? '아이가 탄 차를 학교로 끌어요. 온실가스는 눈에 안 보여서 회색 구름으로 보여 줘요.' : i === 1 ? '리모컨의 빨간 단추를 눌러 텔레비전을 켜요.' : '급식 재료를 실은 트럭을 급식실까지 끌어요.');
  }
  function finishCar() {
    phase = 1; row(0, false); car.position.x = -1.9; kid.position.x = -2.1; kid.visible = true; guide();
    tip('자동차 연료를 쓰니 온실가스가 나왔어요! 가까운 학교예요. 이번엔 아이를 끌어 걸어가요.');
    read('how', '?'); read('gas', '?');
  }
  function finishWalk() {
    phase = 2; row(0, true); hint(null); read('how', HOW[0][1]); gasRead(false);
    tip('걸어가니 온실가스가 안 나와요. 잠시 뒤 거실로 가요.');
    lab.tween(1.9, () => {}, () => enter(1));
  }
  function toggle() {
    if (act !== 1 || phase > 1) return;
    tvOn = !tvOn; screen.set(tvOn); read('how', HOW[1][tvOn ? 0 : 1]); gasRead(tvOn);
    lab.tween(0.3, (u) => { power.position.y = 0.29 - 0.09 * Math.sin(Math.PI * u); });
    if (tvOn) { phase = 1; row(1, false); hint(null); tip('텔레비전은 전기를 써요. 발전소에서 전기를 만들며 온실가스가 나와요. 다 봤다면?'); lab.tween(1.6, () => {}, guide); }
    else {
      phase = 2; row(1, true); hint(null); tip('안 볼 때 끄면 전기를 아껴서 온실가스를 줄여요. 잠시 뒤 급식 시간!');
      lab.tween(1.9, () => {}, () => enter(2));
    }
  }
  function finishTruck() {
    phase = 1; row(2, false); guide(); read('how', HOW[2][0]); gasRead(false);
    tip('음식을 만들고 옮길 때도 에너지를 써요. 남기지 않게 음식을 아이에게 끌어 주세요.');
  }
  function eat(f) {
    f.eaten = true; hint(null);
    const from = f.g.position.clone();
    lab.tween(0.35, (u) => { f.g.position.lerpVectors(from, mouth, u); f.g.scale.setScalar(1 - 0.85 * u); }, () => {
      f.g.visible = false;
      const left = foods.filter((q) => !q.eaten);
      if (left.length) { tip(`냠냠! ${f.name}을 다 먹었어요. 남은 음식도 끌어 주세요.`); guide(); return; }
      phase = 2; row(2, true); read('how', HOW[2][1]); read('gas', '줄어요'); step(3); hint(null);
      tip('남김없이 먹었어요! 버리는 음식이 없으면 음식을 만들고 옮기는 에너지를 아껴요.');
    });
  }
  const carTo = (x) => {
    const nx = clamp(x, -1.9, 1.45); if (nx > car.position.x + 0.001) { read('how', HOW[0][0]); gasRead(true); exhaust(car, nx - car.position.x, 0.2); }
    car.position.x = nx; if (nx >= 1.3 && phase === 0) finishCar();
  };
  const kidTo = (x) => {
    const nx = clamp(x, -2.1, 1.45); if (nx !== kid.position.x) { walkT += Math.abs(nx - kid.position.x) * 9; kid.position.y = 0.06 + Math.abs(Math.sin(walkT)) * 0.08; read('how', HOW[0][1]); gasRead(false); }
    kid.position.x = nx; if (nx >= 1.3 && phase === 1) { kid.position.y = 0.06; finishWalk(); }
  };
  const truckTo = (x) => {
    const nx = clamp(x, -2.0, 0.85); if (nx > truck.position.x + 0.001) { read('how', HOW[2][0]); gasRead(true); exhaust(truck, nx - truck.position.x, -1.1); }
    truck.position.x = nx; if (nx >= 0.75 && phase === 0) finishTruck();
  };
  function assist() {
    if (auto || drag) return;
    lab.show(); hint(null);
    const go = (from, to, f) => { auto = true; const a = act, ph = phase; lab.tween(1.6, (u) => { if (act === a && phase === ph) f(from + (to - from) * u); }, () => { auto = false; }); };
    if (act === 0 && phase === 0) go(car.position.x, 1.45, carTo);
    else if (act === 0 && phase === 1) go(kid.position.x, 1.45, kidTo);
    else if (act === 1) toggle();
    else if (act === 2 && phase === 0) go(truck.position.x, 0.85, truckTo);
    else if (act === 2 && phase === 1) { const f = foods.find((q) => !q.eaten); if (f) eat(f); }
  }
  lab.frames.add((dt) => {
    clock += dt;
    const every = clock > 0.11;
    if (every) {
      clock = 0;
      if (act === 1 && tvOn) { emit(-2.25, 2.45, -0.95); emit(-1.55, 2.45, -0.95); }
    }
    puffs.forEach((p, i) => {
      p.age += dt; const f = p.age / (act === 1 ? 2.2 : 3.2);
      if (f >= 1) { cloud.userData.set(i, 0, -9, 0, 0, 0); return; }
      cloud.userData.set(i, p.x - (act === 1 ? 0 : f * 0.35), p.y + f * (act === 1 ? 1.0 : 1.3), p.z, p.s * (0.8 + f * 1.6), 0.95 * (1 - f * f));
    });
    cloud.userData.commit(N);
  });
  function reset() {
    lab.clear(); auto = false; drag = false; rows = []; table(rows); tvOn = false; screen.set(false); gone = 0;
    car.position.x = -1.9; kid.position.set(-2.1, 0.06, 1.3); truck.position.x = -2.0; power.position.y = 0.29;
    for (const f of foods) { f.eaten = false; f.g.visible = true; f.g.scale.setScalar(1); f.g.position.copy(f.home); }
    enter(0);
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (auto) return null;
      const hit = (o) => ray.intersectObject(o).length;
      if (act === 0 && phase === 0 && hit(carBox)) return { k: 'car' };
      if (act === 0 && phase === 1 && hit(kidBox)) return { k: 'kid' };
      if (act === 1 && phase < 2 && hit(remoteBox)) return { k: 'tv' };
      if (act === 2 && phase === 0 && hit(truckBox)) return { k: 'truck' };
      if (act === 2 && phase === 1) { const f = foods.find((q) => !q.eaten && hit(q.box)); if (f) return { k: 'food', f }; }
      return null;
    },
    down: (h, ray) => {
      drag = true; hint(null);
      if (h.k === 'tv') { toggle(); return; }
      if (h.k === 'food') return;
      const o = h.k === 'car' ? car : h.k === 'kid' ? kid : truck;
      const p = onWall(THREE, ray, o.position.z, pt); h.dx = p ? o.position.x - p.x : 0;
    },
    move: (h, ray) => {
      if (h.k === 'food') { const p = onWall(THREE, ray, 0.8, pt); if (p && !h.f.eaten) h.f.g.position.set(clamp(p.x, -3.2, 3.2), clamp(p.y - 0.2, 0.22, 2.4), 0.8); return; }
      if (h.k === 'tv') return;
      const o = h.k === 'car' ? car : h.k === 'kid' ? kid : truck;
      const p = onWall(THREE, ray, o.position.z, pt); if (!p) return;
      if (h.k === 'car' && phase === 0) carTo(p.x + h.dx); else if (h.k === 'kid' && phase === 1) kidTo(p.x + h.dx); else if (h.k === 'truck' && phase === 0) truckTo(p.x + h.dx);
    },
    up: (h) => {
      drag = false;
      if (h.k === 'food') {
        if (h.f.eaten) return;
        if (Math.hypot(h.f.g.position.x - mouth.x, h.f.g.position.y - mouth.y) < 0.95) eat(h.f); else { h.f.g.position.copy(h.f.home); tip('음식을 아이 입까지 끌어다 주세요.'); guide(); }
        return;
      }
      if (h.k !== 'tv') guide();
    },
  });
  onActs(lab, el, { do: assist, reset });
  reset();
  // 자동 모드: 「대신 해 주기」를 차례대로 눌러 학교 가기 → 텔레비전 → 급식을 해 본다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      reset();
      await wait(1800);
      while (!(act === 2 && phase === 2)) {
        await until(() => phase < 2 && !auto && !drag, 6e5);
        const a = act, ph = phase, food = a === 2 && ph === 1 ? foods.find((q) => !q.eaten) : null;
        click('[data-act="do"]');
        await until(() => !auto && (food ? food.eaten && !food.g.visible : act !== a || phase !== ph), 6e5);
        if (act === 2 && phase === 1) { hint(null); say(food ? `냠냠! ${food.name}을 다 먹었어요.` : '음식을 만들고 옮길 때도 에너지를 써요. 남기지 않게 아이에게 음식을 옮겨요.'); }
        await wait(food ? 1200 : 2600);
      }
    },
  });
  lab.stage._cleanups.push(() => runner.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
