// 「붙을까, 안 붙을까」 — 물체를 고르고, 예상하고, 막대자석을 손가락으로 끌어 가져간다.
// 철은 끌려와 붙어 함께 들리고, 철이 아닌 것은 꿈쩍하지 않는다. 가위는 날(철)만 붙고 플라스틱 손잡이는 안 붙는다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, makeMagnet, drop, blob, clamp, reduced } from './lab-mag-common.js';

export const STUFF = [
  { id: 'clip', name: '철 클립', iron: true },
  { id: 'nail', name: '철 못', iron: true },
  { id: 'binder', name: '철 집게', iron: true },
  { id: 'steel', name: '철 캔', iron: true },
  { id: 'alu', name: '알루미늄 캔', iron: false },
  { id: 'glass', name: '유리컵', iron: false },
  { id: 'eraser', name: '지우개', iron: false },
  { id: 'wood', name: '나무젓가락', iron: false },
  { id: 'scissors', name: '가위', iron: true },
];
const LEN = 2.2, WID = 0.62, MY = 0.27;              // 자석 길이 · 폭 · 책상에서의 높이
const HOME = { x: 0, z: 2.05 }, OBJ = { x: 0, z: -0.55 };
const REACH = 0.5, TILT = 0.4;                      // 끌려오기 시작하는 거리 · 들어 올릴 때 기울이는 각(붙은 끝이 아래)
const hover = (tall) => (tall < 0.5 ? 0.8 : 0.26);  // 들린 물체 바닥과 책상 사이

// 바닥에서 본 모양: 선분 a–b 둘레로 r 만큼(캡슐). iron: 이 부분이 철인가
const cap = (ax, az, bx, bz, r, iron, part = '') => ({ ax, az, bx, bz, r, iron, part });

function segClosest(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz, t = L ? clamp(((px - ax) * dx + (pz - az) * dz) / L, 0, 1) : 0;
  return [ax + dx * t, az + dz * t];
}
// 두 선분에서 가장 가까운 점 짝
function segSeg(a, b, c, d) {
  const cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
  if (cr(a, b, c) * cr(a, b, d) < 0 && cr(c, d, a) * cr(c, d, b) < 0) {
    const t = cr(c, d, a) / (cr(c, d, a) - cr(c, d, b)), p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    return { p, q: p, d: 0 };
  }
  let best = null;
  const tryPair = (p, q) => { const dd = Math.hypot(p[0] - q[0], p[1] - q[1]); if (!best || dd < best.d) best = { p, q, d: dd }; };
  tryPair(a, segClosest(...a, ...c, ...d)); tryPair(b, segClosest(...b, ...c, ...d));
  tryPair(segClosest(...c, ...a, ...b), c); tryPair(segClosest(...d, ...a, ...b), d);
  return best;
}

// 물체 모형(교재 그림과 같은 부품)과 바닥 모양
function buildObject(lab, parent, id) {
  const { THREE, P } = lab, g = new THREE.Group(), body = new THREE.Group(); g.add(body); parent.add(g);
  let caps = [], pick = [2.2, 1.2, 1.4, 0, 0.5, 0], tall = 0.12, dangle = false;   // tall: 매달렸을 때 자석 끝에서 바닥까지
  if (id === 'clip') {
    body.scale.setScalar(1.7); P.lying(body, 0, 0, Math.PI / 2 - 0.25);
    caps = [cap(-0.82, -0.21, 0.82, 0.21, 0.24, true)]; tall = 1.6; dangle = true; pick = [2.2, 0.6, 1.2, 0, 0.2, 0];
  } else if (id === 'nail') {
    body.scale.setScalar(1.05); P.nail(body);
    caps = [cap(-0.9, 0.5, 0.82, -0.45, 0.12, true)]; tall = 1.75; dangle = true; pick = [2.3, 0.7, 1.4, 0, 0.2, 0];
  } else if (id === 'binder') {
    P.binder(body, 0.9); body.rotation.y = 0.8;
    caps = [cap(-0.14, 0, 0.14, 0, 0.5, true)]; tall = 1.37; pick = [1.6, 1.8, 1.4, 0, 0.85, 0];
  } else if (id === 'steel') {
    P.can.steel(body, 0, 0, 0); body.scale.setScalar(1.1);
    caps = [cap(0, 0, 0, 0, 0.62, true)]; tall = 1.4; pick = [1.4, 1.5, 1.4, 0, 0.75, 0];
  } else if (id === 'alu') {
    P.can.alu(body, 0, 0, 0); body.scale.setScalar(1.1);
    caps = [cap(0, 0, 0, 0, 0.53, false)]; pick = [1.3, 1.7, 1.3, 0, 0.8, 0];
  } else if (id === 'glass') {
    P.cup(body, 0, 0, 0); body.scale.setScalar(1.1);
    caps = [cap(0, 0, 0, 0, 0.56, false)];
  } else if (id === 'eraser') {
    P.eraser(body); body.scale.setScalar(1.15);
    caps = [cap(-0.62, 0.23, 0.62, -0.23, 0.45, false)];
  } else if (id === 'wood') {
    P.chopsticks(body);
    caps = [cap(-1.15, 0.38, 1.15, -0.62, 0.1, false), cap(-1.18, 0.57, 1.18, -0.13, 0.1, false)]; pick = [2.6, 0.5, 1.4, 0, 0.15, 0];
  } else {
    P.scissors(body, 0.16); body.scale.setScalar(0.95);
    caps = [cap(0.15, -0.04, 1.85, -0.3, 0.14, true, 'blade'), cap(0.15, 0.04, 1.85, 0.3, 0.14, true, 'blade'),
      cap(-1.45, -0.45, -0.55, -0.1, 0.34, false, 'handle'), cap(-1.45, 0.45, -0.55, 0.1, 0.34, false, 'handle')];
    pick = [3.8, 0.6, 1.6, 0.1, 0.2, 0];
  }
  if (id === 'scissors') tall = 0.16;
  g.position.set(OBJ.x, 0, OBJ.z); shadows(g);
  proxy(THREE, g, pick[0], pick[1], pick[2], pick[3], pick[4], pick[5]);
  return { g, caps, tall, dangle };
}

export async function mountMagStick(el, opts = {}) {
  const lab = await openMagLab(el, {
    name: 'stick', aria: '책상 위 물체와 막대자석. 자석을 손가락으로 끌어 물체에 가까이 가져가요.',
    top: `<div class="modes mg-chips" role="group" aria-label="물체 고르기">${STUFF.map((s) => `<button type="button" data-obj="${s.id}" aria-pressed="false">${s.name}</button>`).join('')}</div>`,
    steps: ['예상하기', '자석 끌기', '결과 보기'],
    choices: '<button type="button" class="btn" data-guess="yes" aria-pressed="false">붙을 것 같아</button><button type="button" class="btn" data-guess="no" aria-pressed="false">안 붙을 것 같아</button>',
    cells: [['obj', '고른 물체'], ['guess', '내 예상'], ['result', '결과']],
    buttons: `<button type="button" class="btn" data-act="again">다시 해 보기</button><button type="button" class="btn" data-act="clear">표 지우기</button>`,
    head: ['물체', '내 예상', '결과'],
  });
  if (!lab) return {};
  const { THREE, P, stage, $, read, tip, table, step, hint } = lab;
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.98, frame: [[-2.25, 0, -1.4], [2.25, 2.85, 3.2]] });
  deskMat(lab, root, 6.4, 6.0, { z: 0.6 });

  const mag = makeMagnet(lab, root, { len: LEN, hgt: 0.5, dep: WID, front: true });
  mag.group.rotation.y = -Math.PI / 2; mag.spin(Math.PI / 2);      // 세로로 놓아 N극이 물체 쪽
  proxy(THREE, mag.group, LEN + 0.5, 0.9, WID + 0.8, 0, 0.1, 0);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.72, 48), new THREE.MeshBasicMaterial({ color: 0xf0a020, transparent: true, opacity: 0.85, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.userData.noFrame = true; ring.visible = false; ring.scale.set(0.85, 1.9, 1); root.add(ring);

  const shade = blob(lab, root, 1.7, 1.0);
  let item = STUFF[0], obj = null, guess = null, stuck = null, seen = new Set(), rows = new Map();
  const pos = { x: HOME.x, z: HOME.z, y: MY };
  const place = () => {
    mag.group.position.set(pos.x, pos.y, pos.z);
    ring.position.set(pos.x, 0.006, pos.z);
  };
  const press = (attr, val) => el.querySelectorAll(`[data-${attr}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[attr] === val)));
  const guessWord = (g) => (g === 'yes' ? '붙을 것 같아' : g === 'no' ? '안 붙을 것 같아' : '—');   // 'skip': 자동 모드에서 예상을 안 누름
  const redraw = () => table([...rows.values()]);

  function reset() {
    drop(obj?.g); obj = buildObject(lab, root, item.id);
    guess = null; stuck = null; seen = new Set(); shade.material.opacity = 0; mag.letters.forEach((m) => { m.visible = true; });
    Object.assign(pos, { x: HOME.x, z: HOME.z, y: MY }); mag.group.rotation.set(0, -Math.PI / 2, 0); mag.spin(Math.PI / 2); place(); ring.visible = false;
    press('obj', item.id); press('guess', '');
    read('obj', item.name); read('guess', '?'); read('result', '?');
    step(0); hint(null);
    tip(`${item.name}에 자석이 붙을까요?`);
    el.dataset.state = 'guess';
  }

  // 결과 적기. part: 가위의 날 / 손잡이
  function note(part, stuckNow) {
    const key = item.id + part; if (seen.has(key)) return; seen.add(key);
    const name = part === 'blade' ? '가위 날' : part === 'handle' ? '가위 손잡이' : item.name;
    const word = stuckNow ? '붙어요' : '안 붙어요';
    rows.set(key, [name, guessWord(guess), guess === 'yes' || guess === 'no' ? `${word} ${(guess === 'yes') === stuckNow ? '(예상과 같아요)' : '(예상과 달라요)'}` : word]); redraw();
    read('result', part ? `${part === 'blade' ? '날' : '손잡이'}: ${word}` : word);
    if (part === 'handle') tip('플라스틱 손잡이는 안 붙어요. 이제 반대쪽 철 날에도 대 보세요.');
    else if (part === 'blade') tip(seen.has('scissorshandle') ? '가위는 철로 된 날만 붙고, 플라스틱 손잡이는 안 붙어요.' : '날이 착 붙었어요! 「다시 해 보기」를 눌러 손잡이에도 대 보세요.');
    else tip(stuckNow ? `착! ${item.name}${josa(item.name)} 끌려와 붙어서 함께 들려요.` : `${item.name}${josa(item.name, '은', '는')} 꿈쩍하지 않아요. 자석을 떼어도 제자리에 있어요.`);
    step(2); hint(null);
    el.dataset.state = stuckNow ? 'stuck' : 'no';
    if (rows.size >= STUFF.length + 1) tip('모두 해 봤어요! 표를 보면 자석에 붙는 것은 철로 된 것이에요.');
    opts.onRecord?.([...rows.values()]);
  }

  // 자석을 (x, z)로 옮긴다. 물체를 뚫고 지나가지 않게 밀어내고, 끝(극)이 철에 가까우면 끌어당긴다.
  function moveMagnet(x, z) {
    let nx = clamp(x, -2.15, 2.15), nz = clamp(z, -1.4 + 0.0, 2.15);
    if (stuck) { pos.x = clamp(x, -0.85, 1.15); pos.z = clamp(z, -1.0, 2.0); place(); return; }
    // 손가락이 빨리 움직여도 뚫고 지나가지 않게 잘게 나눠 옮긴다
    const steps = Math.max(1, Math.ceil(Math.hypot(nx - pos.x, nz - pos.z) / 0.12)), sx = (nx - pos.x) / steps, sz = (nz - pos.z) / steps;
    for (let s = 0; s < steps && !stuck; s++) {
      pos.x = clamp(pos.x + sx, -2.15, 2.15); pos.z = clamp(pos.z + sz, -1.4, 2.15);
      // 1) 끝이 철 가까이 → 끌려와 붙는다
      let best = null;
      for (const k of [-1, 1]) {
        const tx = pos.x, tz = pos.z + k * LEN / 2;
        for (const c of obj.caps) {
          const ox = obj.g.position.x, oz = obj.g.position.z, [qx, qz] = segClosest(tx, tz, c.ax + ox, c.az + oz, c.bx + ox, c.bz + oz);
          const dc = Math.hypot(tx - qx, tz - qz), gap = dc - c.r;
          if (!best || gap < best.gap) best = { gap, c, tx, tz, qx, qz, dc, k };
        }
      }
      if (best.c.iron && best.gap < REACH) { attach(best); break; }
      // 2) 겹치지 않게 밀어낸다
      let touched = null;
      for (let it = 0; it < 3; it++) for (const c of obj.caps) {
        const ox = obj.g.position.x, oz = obj.g.position.z;
        const n = segSeg([pos.x, pos.z - LEN / 2 + WID / 2], [pos.x, pos.z + LEN / 2 - WID / 2], [c.ax + ox, c.az + oz], [c.bx + ox, c.bz + oz]);
        const need = c.r + WID / 2;
        if (n.d < need) {
          let ux = n.p[0] - n.q[0], uz = n.p[1] - n.q[1], L = Math.hypot(ux, uz);
          if (L < 1e-4) { ux = -sx; uz = -sz; L = Math.hypot(ux, uz) || 1; if (!sx && !sz) uz = 1; }
          pos.x += (ux / L) * (need - n.d); pos.z += (uz / L) * (need - n.d); touched = c;
        }
      }
      // 끝(극)이 닿았는지
      if (best.gap < 0.14 && !best.c.iron) note(best.c.part, false);
      else if (touched && !touched.iron && !seen.has(item.id + touched.part)) tip('자석의 끝(극)을 대 보세요.');
    }
    place();
  }

  // 붙는 순간: 물체가 끝으로 끌려온다(t) → 붙은 끝을 아래로 기울여 들어 올리면 매달린다(u)
  function attach(b) {
    const ux = b.dc ? (b.tx - b.qx) / b.dc : 0, uz = b.dc ? (b.tz - b.qz) / b.dc : b.k;
    const move = b.dc - b.c.r, o = obj.g.position;               // 물체가 끌려갈 거리
    stuck = { k: b.k, t: 0, u: 0, part: b.c.part, from: { x: o.x, z: o.z }, rel: { x: o.x + ux * move - pos.x, z: o.z + uz * move - pos.z }, hold: { x: o.x - b.qx, z: o.z - b.qz } };
    if (obj.dangle) {                                            // 자석 끝에 가까운 쪽 끝을 잡고 매단다
      const ends = [[o.x + b.c.ax, o.z + b.c.az], [o.x + b.c.bx, o.z + b.c.bz]];
      const [ex, ez] = ends.sort((p, q) => Math.hypot(p[0] - b.tx, p[1] - b.tz) - Math.hypot(q[0] - b.tx, q[1] - b.tz))[0];
      stuck.hold = { x: o.x - ex, z: o.z - ez };
    }
    ring.visible = false;
    if (reduced()) { stuck.t = 1; stuck.u = 1; follow(); place(); note(b.c.part, true); }
  }
  const ease = (x) => x * x * (3 - 2 * x);
  const DOWN = new THREE.Vector3(0, -1, 0), dir = new THREE.Vector3(), axis = new THREE.Vector3(), yawQ = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  const swing = new THREE.Quaternion(), hold = new THREE.Vector3(), face = new THREE.Vector3();
  // 들어 올리면서 자석을 옆으로 돌려(붙은 끝이 왼쪽) 아래로 기울인다 — 매달린 모습이 옆에서 보이게
  function follow() {
    const k = stuck.k, u = ease(Math.min(1, stuck.u)), a = TILT * u, half = LEN / 2;
    const yawEnd = k < 0 ? -0.35 : -Math.PI - 0.35, yaw = -Math.PI / 2 + (yawEnd + Math.PI / 2) * u;
    pos.y = MY + (obj.tall + hover(obj.tall) + 0.18 + half * Math.sin(TILT) - MY) * u;   // 0.18: 자석 끝 아랫면
    dir.set(k * Math.cos(yaw), 0, -k * Math.sin(yaw));
    mag.group.quaternion.setFromAxisAngle(axis.crossVectors(dir, DOWN).normalize(), a).multiply(yawQ.setFromAxisAngle(UP, yaw));
    mag.spin(-yaw);
    // 지금 붙은 끝의 자리
    const tipX = pos.x + half * Math.cos(a) * dir.x, tipY = pos.y - half * Math.sin(a), tipZ = pos.z + half * Math.cos(a) * dir.z;
    const e = Math.min(1, stuck.t) ** 2;
    const flatX = stuck.from.x + (pos.x + stuck.rel.x - stuck.from.x) * e, flatZ = stuck.from.z + (pos.z + stuck.rel.z - stuck.from.z) * e;
    if (obj.dangle) {
      // 잡힌 끝이 자석 아랫면으로 가고, 나머지는 아래로 늘어진다. 넓은 면이 앞을 보게 세로축으로 돌린다.
      const h = hold.set(stuck.hold.x, 0, stuck.hold.z);
      swing.setFromAxisAngle(axis.crossVectors(dir.copy(h).normalize(), DOWN).normalize(), 1.5 * u);
      face.set(0, 1, 0).applyQuaternion(swing);
      yawQ.setFromAxisAngle(UP, -Math.atan2(face.x, face.z) * u);
      obj.g.quaternion.multiplyQuaternions(yawQ, swing);
      const fx = flatX - stuck.hold.x, fz = flatZ - stuck.hold.z;
      h.applyQuaternion(obj.g.quaternion);
      obj.g.position.set(fx + (tipX - fx) * u + h.x, (tipY - 0.24) * u + h.y, fz + (tipZ - fz) * u + h.z);
    } else obj.g.position.set(flatX + (tipX + stuck.hold.x - flatX) * u, Math.max(0, tipY - MY * (1 - u) - (obj.tall + 0.18) * u), flatZ + (tipZ + stuck.hold.z - flatZ) * u);
    mag.letters.forEach((m) => { m.visible = u < 0.5; });      // 기울이면 윗면 글자는 납작해 보인다(앞면 글자는 남는다)
    shade.position.set(obj.g.position.x, 0.004, obj.g.position.z); shade.material.opacity = u;
  }
  stage.update = (dt) => {
    if (!stuck) return;
    if (stuck.t < 1) { stuck.t += dt / 0.22; if (stuck.t >= 1) note(stuck.part, true); }
    else if (stuck.u < 1) stuck.u = Math.min(1, stuck.u + dt / 0.8);
    if (stuck.t >= 1) pos.x += (clamp(pos.x, -0.85, 1.15) - pos.x) * Math.min(1, dt * 5);   // 들고 있을 때 화면 밖으로 안 나가게
    follow(); place();
  };

  const grab = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (ray.intersectObject(mag.group, true).length ? { kind: 'mag' } : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 「붙을 것 같아」나 「안 붙을 것 같아」를 눌러요.'); $('[data-guess="yes"]').classList.add('mg-need'); $('[data-guess="no"]').classList.add('mg-need'); h.locked = true; return; }
      hint(null); h.y = pos.y; const p = onFloor(THREE, ray, h.y); if (p) { h.dx = pos.x - p.x; h.dz = pos.z - p.z; }
    },
    move: (h, ray) => {
      if (h.locked || h.dx === undefined) return;
      const p = onFloor(THREE, ray, h.y, grab); if (p) moveMagnet(p.x + h.dx, p.z + h.dz);
    },
    up: (h) => { if (!h.locked && !stuck && !seen.size) tip('자석 끝을 물체에 조금 더 가까이 가져가요.'); },
  });

  el.addEventListener('click', onClick);
  function onClick(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.obj) { item = STUFF.find((s) => s.id === b.dataset.obj); reset(); }
    else if (b.dataset.guess) {
      if (seen.size) reset();
      guess = b.dataset.guess; press('guess', guess); read('guess', guess === 'yes' ? '붙어요' : '안 붙어요');
      el.querySelectorAll('.mg-need').forEach((x) => x.classList.remove('mg-need'));
      ring.visible = true; el.dataset.state = 'go';
      step(1); hint({ from: () => mag.group, to: () => obj.g, label: '자석을 끌어요' });
      tip('자석을 잡고 물체까지 끌어요.');
    } else if (b.dataset.act === 'again') reset();
    else if (b.dataset.act === 'clear') { rows = new Map(); redraw(); reset(); }
  }
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  reset();
  // 자동 모드: 물체를 차례로 놓고, 예상할 틈을 준 뒤 자석을 대어 본다.
  const auto = autoRun(el, {
    host: el.querySelector('.mg-task'), say: tip,
    script: async ({ say, wait, tween, until }) => {
      rows = new Map(); redraw();
      for (const s of STUFF) for (const [part, x] of s.id === 'scissors' ? [['blade', 1.0], ['handle', -1.0]] : [['', 0]]) {
        item = s; reset(); hint(null);
        const name = part === 'blade' ? '가위 날' : part === 'handle' ? '가위 손잡이' : s.name;
        say(`${name}${josa(name, '은', '는')} 자석에 붙을까요? 눌러서 예상해요.`);
        await until(() => guess, 3500);
        if (!guess) { guess = 'skip'; read('guess', '—'); }
        step(1); hint(null); el.dataset.state = 'go';
        say('자석 끝을 천천히 가까이 가져가요.');
        const key = s.id + part;
        await tween(400, (u) => moveMagnet(x * u, HOME.z));
        await tween(1500, (u) => { if (!stuck && !seen.has(key)) moveMagnet(x, HOME.z + (-0.7 - HOME.z) * u); });
        await until(() => seen.has(key), 2500);
        await wait(1800);
      }
      say('다 해 봤어요. 표를 보면 자석에 붙는 것은 철로 된 것이에요.');
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return [...rows.values()]; }, pause() {}, dispose: lab.dispose };
}

// 받침에 맞는 토씨
function josa(word, withFinal = '이', without = '가') {
  const c = word.charCodeAt(word.length - 1) - 0xac00;
  return c >= 0 && c % 28 ? withFinal : without;
}
