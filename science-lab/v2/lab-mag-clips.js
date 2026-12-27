// 「어디에 가장 많이 붙을까」 — 클립이 흩어진 쟁반에 막대자석을 끌어 내렸다가 들어 올린다.
// 클립은 양쪽 끝(극)에 많이 붙고 가운데에는 붙지 않는다. N극 쪽 · 가운데 · S극 쪽으로 센다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, shadows, proxy, deskMat, makeMagnet, clamp, reduced } from './lab-mag-common.js';

const LEN = 3.0, HGT = 0.5, DEP = 0.62;
const HOME = { x: 0, y: 1.95 };
const LOW = 0.42, HIGH = 2.3, PICK_Y = 0.74, UP_Y = 1.35;   // 가장 낮게 · 가장 높게 · 클립이 붙는 높이 · 「들어 올렸다」 높이
const COUNT = 52, CS = 0.6;                                  // 클립 수 · 크기
const PER_POLE = 20, POLE_REACH = 0.5;                       // 한쪽 끝에 매달리는 수 · 끝에서 끌어당기는 거리

function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export async function mountMagClips(el, opts = {}) {
  const lab = await openMagLab(el, {
    name: 'clips', aria: '클립이 흩어진 쟁반과 막대자석. 자석을 손가락으로 끌어 내렸다가 들어 올려요.',
    steps: ['클립에 대기', '들어 올리기', '세어 보기'],
    cells: [['n', 'N극 쪽'], ['mid', '가운데'], ['s', 'S극 쪽']],
    buttons: '<button type="button" class="btn primary" data-act="shake">클립 털어 내기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['번째', 'N극 쪽', '가운데', 'S극 쪽'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.92, frame: [[-2.65, 0, -1.1], [2.65, 2.35, 1.1]] });
  deskMat(lab, root, 6.8, 3.6);

  // 쟁반
  const tray = new THREE.Group(); root.add(tray);
  const tm = P.paint(0x3f5b57, { roughness: 0.55 });
  P.box(tray, 5.3, 0.05, 2.1, tm, 0, -0.02, 0, 0.02);
  for (const k of [-1, 1]) { P.box(tray, 5.44, 0.2, 0.09, tm, 0, 0.06, k * 1.09, 0.035); P.box(tray, 0.09, 0.2, 2.1, tm, k * 2.675, 0.06, 0, 0.035); }
  shadows(tray);

  const mag = makeMagnet(lab, root, { len: LEN, hgt: HGT, dep: DEP, front: true });
  proxy(THREE, mag.group, LEN + 0.3, 1.25, 1.1, 0, 0.1, 0);

  // 클립 하나를 만들어 모양을 함께 쓴다
  const proto = new THREE.Group(); P.clip(proto, 0, 0, 0, { s: CS }); shadows(proto);
  const rand = rng(7);
  const trayPose = (i, r) => {
    const col = 13, gx = -2.34 + (i % col) * (4.68 / (col - 1)), gz = -0.68 + Math.floor(i / col) * 0.45;
    return { p: new THREE.Vector3(clamp(gx + (r() - 0.5) * 0.3, -2.38, 2.38), 0.04 + r() * 0.05, clamp(gz + (r() - 0.5) * 0.28, -0.74, 0.74)), e: new THREE.Euler(-Math.PI / 2 + (r() - 0.5) * 0.16, 0, r() * Math.PI * 2) };
  };
  const clips = Array.from({ length: COUNT }, (_, i) => {
    const g = proto.clone(true); root.add(g);
    const home = trayPose(i, rand); g.position.copy(home.p); g.rotation.copy(home.e);
    g.traverse((o) => { o.userData.noFrame = true; });
    return { g, slot: null, t: 1, from: null, to: home };
  });

  // 끝마다 매달리는 자리: 아랫면 · 끝면 · 아래로 이어진 줄. side -1 = N극(왼쪽), +1 = S극
  function slots(side) {
    const r = rng(side < 0 ? 11 : 23), out = [];
    for (let i = 0; i < PER_POLE; i++) {
      const onEnd = i % 5 === 4, chain = i >= 9 && !onEnd;
      const x = onEnd ? side * (LEN / 2 + 0.05 + r() * 0.05) : side * (LEN / 2 - 0.06 - (i % 4) * 0.13 - r() * 0.06);
      const y = onEnd ? -0.26 - r() * 0.12 : -HGT / 2 - 0.27 - (chain ? 0.26 + r() * 0.08 : r() * 0.05);
      const z = (((i * 5) % 7) / 6 - 0.5) * (DEP - 0.08);
      const splay = side * (chain ? 0.16 : 0.22 + (LEN / 2 - Math.abs(x) < 0.15 ? 0.35 : 0)) + (r() - 0.5) * 0.2;
      out.push({ side, p: new THREE.Vector3(x + (chain ? side * 0.1 : 0), y, z), e: new THREE.Euler((r() - 0.5) * 0.5 - z * 0.5, (r() - 0.5) * 1.6, splay), used: false });
    }
    return out;
  }
  const poles = { '-1': slots(-1), 1: slots(1) };

  const pos = { x: HOME.x, y: HOME.y };
  let rows = [], dipped = false, touched = false;   // dipped: 내렸다가 아직 적지 않음
  const place = () => mag.group.position.set(pos.x, pos.y, 0);
  const stuck = () => clips.filter((c) => c.slot);
  const count = () => {
    const out = { n: 0, mid: 0, s: 0 };
    for (const c of stuck()) { const x = c.slot.p.x; if (x < -LEN / 6) out.n++; else if (x > LEN / 6) out.s++; else out.mid++; }
    return out;
  };
  function show() {
    const c = count(), up = pos.y >= UP_Y;
    for (const k of ['n', 'mid', 's']) read(k, !touched ? '?' : up ? `${c[k]}개` : '…');
    el.dataset.count = `${c.n},${c.mid},${c.s}`;
  }
  // 자석이 낮으면 끝(극) 가까이의 클립이 붙는다
  function pickUp() {
    if (pos.y > PICK_Y) return;
    dipped = true;
    const bottom = pos.y - HGT / 2;
    for (const c of clips) {
      if (c.slot || c.t < 1) continue;
      for (const side of [-1, 1]) {
        const a = pos.x + side * (LEN / 2), b = pos.x + side * (LEN / 2 - 0.42);
        const dx = c.g.position.x - clamp(c.g.position.x, Math.min(a, b), Math.max(a, b)), dz = Math.max(0, Math.abs(c.g.position.z) - DEP / 2), dy = Math.max(0, bottom - c.g.position.y - 0.12);
        if (Math.hypot(dx, dz, dy) > POLE_REACH) continue;
        const slot = poles[side].find((s) => !s.used); if (!slot) continue;
        slot.used = true; c.slot = slot; c.t = reduced() ? 1 : 0; c.from = { p: c.g.position.clone(), q: c.g.quaternion.clone() }; touched = true;
        if (reduced()) hang(c);
        break;
      }
    }
  }
  const q = new THREE.Quaternion(), v = new THREE.Vector3();
  function hang(c) {
    v.set(pos.x, pos.y, 0).add(c.slot.p); v.y = Math.max(0.06, v.y); q.setFromEuler(c.slot.e);
    if (c.t >= 1) { c.g.position.copy(v); c.g.quaternion.copy(q); return; }
    const e = c.t * c.t; c.g.position.lerpVectors(c.from.p, v, e); c.g.quaternion.slerpQuaternions(c.from.q, q, e);
  }
  function lift() {
    if (pos.y < UP_Y || !dipped || !stuck().length) return;
    dipped = false; const c = count();
    step(2); hint(null);
    rows.push([`${rows.length + 1}번째`, `${c.n}개`, `${c.mid}개`, `${c.s}개`]); table(rows); opts.onRecord?.(rows);
    tip(`N극 쪽 ${c.n}개, 가운데 ${c.mid}개, S극 쪽 ${c.s}개! 양쪽 끝(극)에 많이 붙어요.`);
  }
  function move(x, y) {
    const nx = clamp(x, -1.15, 1.15), ny = clamp(y, LOW, HIGH);
    const steps = Math.max(1, Math.ceil(Math.hypot(nx - pos.x, ny - pos.y) / 0.1)), sx = (nx - pos.x) / steps, sy = (ny - pos.y) / steps;
    for (let i = 0; i < steps; i++) { pos.x += sx; pos.y += sy; pickUp(); }
    if (pos.y >= UP_Y) lift(); else if (pos.y <= PICK_Y) step(1), tip(touched ? '착착! 이제 위로 들어 올려요.' : '조금 더 옆으로 옮겨 끝 쪽을 클립에 대 보세요.');
    place(); show();
  }
  // 털어 내기: 매달린 클립이 쟁반으로 떨어진다
  function shake() {
    let i = 0;
    for (const c of clips) {
      if (!c.slot) continue;
      c.slot.used = false; c.slot = null;
      const to = trayPose(clips.indexOf(c), rand);
      c.from = { p: c.g.position.clone(), q: c.g.quaternion.clone() }; c.to = to; c.t = reduced() ? 1 : -(i++ % 6) * 0.08; c.fall = true;
      if (reduced()) { c.g.position.copy(to.p); c.g.rotation.copy(to.e); c.fall = false; }
    }
    // 털 때는 자석을 위로 — 내려와 있으면 곧바로 다시 붙어 버린다
    pos.y = Math.max(pos.y, HOME.y); place(); touched = false; dipped = false; show();
    step(0); hint(null);
    tip('쟁반으로 떨어졌어요. 다시 내려놓았다가 들어 올려 보세요.');
  }
  function reset() {
    shake(); rows = []; table(rows); pos.x = HOME.x; pos.y = HOME.y; place(); show();
    hint({ from: () => mag.group, to: () => tray, far: 0.8, label: '아래로 끌어요' });
    tip('자석을 잡고 아래로 끌어 클립에 대요.');
  }

  stage.update = (dt) => {
    for (const c of clips) {
      if (c.fall) {
        c.t += dt / 0.45;
        if (c.t >= 1) { c.fall = false; c.t = 1; c.g.position.copy(c.to.p); c.g.rotation.copy(c.to.e); continue; }
        if (c.t <= 0) continue;
        q.setFromEuler(c.to.e); c.g.position.lerpVectors(c.from.p, c.to.p, c.t); c.g.position.y = c.from.p.y + (c.to.p.y - c.from.p.y) * c.t * c.t; c.g.quaternion.slerpQuaternions(c.from.q, q, c.t);
        continue;
      }
      if (!c.slot) continue;
      if (c.t < 1) c.t = Math.min(1, c.t + dt / 0.18);
      hang(c);
    }
  };

  const grab = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (ray.intersectObject(mag.group, true).length ? {} : null),
    down: (h, ray) => { hint(null); const p = onWall(THREE, ray, 0); if (p) { h.dx = pos.x - p.x; h.dy = pos.y - p.y; } },
    move: (h, ray) => { if (h.dx === undefined) return; const p = onWall(THREE, ray, 0, grab); if (p) move(p.x + h.dx, p.y + h.dy); },
  });
  el.addEventListener('click', onClick);
  function onClick(e) {
    const a = e.target.closest('button')?.dataset.act;
    if (a === 'shake') shake(); else if (a === 'reset') reset();
  }
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  place(); reset();
  // 자동 모드: 세 번 내렸다가 들어 올려 양쪽 끝과 가운데의 클립 수를 센다.
  const auto = autoRun(el, {
    host: el.querySelector('.mg-task'), say: tip,
    script: async ({ say, wait, tween }) => {
      reset();
      const at = [0, -0.6, 0.6];
      for (let i = 0; i < at.length; i++) {
        const x = at[i]; hint(null);
        say(`${i + 1}번째: 자석을 클립에 내려요.`);
        const sx = pos.x, sy = pos.y;
        await tween(700, (u) => move(sx + (x - sx) * u, sy + (HOME.y - sy) * u));
        await tween(1200, (u) => move(x, HOME.y + (LOW - HOME.y) * u));
        await tween(900, (u) => move(x + 0.3 * Math.sin(u * Math.PI * 2), LOW));
        say('천천히 들어 올려요. 클립이 어디에 많이 붙었을까요?');
        await tween(1500, (u) => move(x, LOW + (HOME.y - LOW) * u));
        await wait(2600);
        if (i < at.length - 1) { say('클립을 털어 내고 한 번 더 해요.'); shake(); await wait(1200); }
      }
      say('세 번 모두 양쪽 끝(극)에 많이 붙고 가운데에는 거의 붙지 않았어요.');
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
