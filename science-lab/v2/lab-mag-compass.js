// 「나침반 따라 돌기」 — 나침반 8개(또는 1개)에 막대자석을 올려놓고 끌고 돌린다.
// 바늘은 자석의 두 극(N에서 나가고 S로 들어가는 힘)과 지구의 북쪽을 더한 방향을 따라 돈다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, makeMagnet, drop, clamp, reduced } from './lab-mag-common.js';

const LEN = 2.0, HGT = 0.34, DEP = 0.46, MY = 0.66, POLE = 0.82;   // 자석 · 떠 있는 높이 · 가운데에서 극까지
const EARTH = 0.05;                                               // 지구 쪽 힘(극 세기를 1로 볼 때)
const DIRS = ['북', '북동', '동', '남동', '남', '남서', '서', '북서'];
export const dirName = (deg) => DIRS[Math.round((((deg % 360) + 360) % 360) / 45) % 8];

// 바닥 좌표(x 동쪽+, z 남쪽+)의 나침반이 가리킬 방향(북에서 시계 방향, 도). m = null 이면 자석 없음
export function needleDeg(x, z, m) {
  let vx = 0, vz = -EARTH;                                        // 북쪽 = -z
  if (m) {
    const ux = Math.cos(m.ang), uz = -Math.sin(m.ang);            // 자석의 S극 쪽 방향
    for (const [k, q] of [[-1, 1], [1, -1]]) {                    // N극(q=+1)은 -쪽, S극(q=-1)은 +쪽
      const dx = x - (m.x + ux * POLE * k), dz = z - (m.z + uz * POLE * k), r = Math.max(0.3, Math.hypot(dx, dz, 0.45));
      vx += q * dx / r ** 3; vz += q * dz / r ** 3;
    }
  }
  return (Math.atan2(vx, -vz) * 180) / Math.PI;
}
const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;

export async function mountMagCompass(el, opts = {}) {
  const lab = await openMagLab(el, {
    name: 'compass', aria: '나침반과 막대자석. 자석을 손가락으로 끌고 손잡이로 돌리면 나침반 바늘이 따라 돌아요.',
    top: '<div class="modes mg-chips" role="group" aria-label="나침반 수"><button type="button" data-many="8" aria-pressed="true">나침반 8개</button><button type="button" data-many="1" aria-pressed="false">나침반 1개</button></div>',
    steps: ['자석 올려놓기', '끌고 돌리기', '관찰 적기'],
    choices: '<button type="button" class="btn" data-act="magnet">자석 올려놓기</button>',
    cells: [['magnet', '자석'], ['a', '북쪽 바늘'], ['b', '돌아간 바늘']],
    buttons: `<button type="button" class="btn primary" data-act="magnet">자석 올려놓기</button><button type="button" class="btn" data-act="note">관찰 적기</button>
      <button type="button" class="btn" data-act="left" aria-label="자석을 왼쪽으로 돌리기">↺ 돌리기</button><button type="button" class="btn" data-act="right" aria-label="자석을 오른쪽으로 돌리기">↻ 돌리기</button>`,
    head: ['나침반', '자석', '바늘의 N극'],
  });
  if (!lab) return {};
  const { THREE, P, stage, $, read, tip, table, step, hint } = lab;
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.42, frame: [[-3.2, 0, -3.4], [3.2, 0.9, 3.4]] });
  deskMat(lab, root, 7.2, 7.8);

  let many = 8, on = false, compasses = [], rows = [];
  const m = { x: 0, z: 0, ang: 0 };

  function buildCompasses() {
    for (const c of compasses) drop(c.g);
    const at = many === 1 ? [[0, -0.9]] : Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return [2.35 * Math.sin(a), -2.55 * Math.cos(a)]; });
    compasses = at.map(([x, z]) => {
      const g = P.compass(root, x, z, { r: many === 1 ? 1.25 : 0.84 });
      const n = g.children[g.children.length - 1];                // 바늘 묶음
      for (const c of [...n.children]) drop(c);
      // 바늘: 빨강(N) · 파랑(S) 마름모 반쪽 + 글자
      for (const [k, color, ch] of [[-1, P.COL.n, 'N'], [1, P.COL.s, 'S']]) {
        const s = new THREE.Shape(); s.moveTo(-0.17, 0); s.lineTo(0, -k * 0.56); s.lineTo(0.17, 0); s.closePath();
        const geo = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
        const half = new THREE.Mesh(geo, P.paint(color)); n.add(half);
        P.letter(n, ch, 0, 0.058, k * 0.17, 0.27, { flat: true });
      }
      P.cyl(n, 0.045, 0.055, 0.08, P.metal(0xd9b25a), 0, 0.06, 0);
      shadows(g);
      return { g, n, x, z, deg: 0, w: 0, goal: 0 };
    });
  }

  const mag = makeMagnet(lab, root, { len: LEN, hgt: HGT, dep: DEP });
  proxy(THREE, mag.group, LEN * 0.92, 0.7, DEP + 0.55);
  // 돌리기 손잡이: S극 끝 바깥의 동그라미
  const knob = new THREE.Group(); mag.group.add(knob); knob.position.x = LEN / 2 + 0.46;
  const amber = P.paint(0xf0a020);
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), amber); knob.add(bead);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 10, 40, Math.PI * 1.6), amber); halo.rotation.x = Math.PI / 2; knob.add(halo);
  const stem = P.cyl(knob, 0.035, 0.035, 0.34, amber, -0.3, 0, 0, 12); stem.rotation.z = Math.PI / 2;
  shadows(knob);
  const grip = proxy(THREE, knob, 0.95, 0.8, 0.95);

  function goals() {
    for (const c of compasses) c.goal = needleDeg(c.x, c.z, on ? m : null);
  }
  function summary() {
    const turned = compasses.filter((c) => Math.abs(wrap(c.goal)) > 22.5).length;
    read('magnet', on ? '올려놨어요' : '치웠어요');
    if (many === 1) {
      read('a', `N극 ${dirName(compasses[0].goal)}`); read('b', on ? nearPole().name : '없음');
      el.querySelector('[data-read="a"]').previousElementSibling.textContent = '바늘';
      el.querySelector('[data-read="b"]').previousElementSibling.textContent = '가까운 극';
    } else {
      el.querySelector('[data-read="a"]').previousElementSibling.textContent = '북쪽 바늘';
      el.querySelector('[data-read="b"]').previousElementSibling.textContent = '돌아간 바늘';
      read('a', `${compasses.length - turned}개`); read('b', `${turned}개`);
    }
  }
  // 나침반 1개일 때: 어느 극이 가깝고, 바늘의 어느 쪽이 자석을 보는가
  function nearPole() {
    const c = compasses[0], ux = Math.cos(m.ang), uz = -Math.sin(m.ang);
    const [[k, d], [, other]] = [-1, 1].map((k) => [k, Math.hypot(c.x - (m.x + ux * POLE * k), c.z - (m.z + uz * POLE * k))]).sort((a, b) => a[1] - b[1]);
    const to = (Math.atan2(m.x + ux * POLE * k - c.x, -(m.z + uz * POLE * k - c.z)) * 180) / Math.PI, diff = Math.abs(wrap(c.goal - to));
    if (other - d < 0.25) return { name: '두 극이 비슷', d, look: `바늘 N극이 ${dirName(c.goal)}쪽` };
    return { name: k < 0 ? 'N극' : 'S극', d, look: diff < 55 ? '바늘 N극이 그 극을 가리켜요' : diff > 125 ? '바늘 S극이 그 극을 가리켜요' : `바늘 N극이 ${dirName(c.goal)}쪽` };
  }
  function place() {
    mag.group.visible = on; mag.group.position.set(m.x, MY, m.z); mag.group.rotation.y = m.ang; mag.spin(-m.ang);
    goals(); summary();
    el.dataset.needles = JSON.stringify(compasses.map((c) => [+c.x.toFixed(2), +c.z.toFixed(2), Math.round(c.goal)]));
    el.dataset.magnet = JSON.stringify(on ? { x: +m.x.toFixed(2), z: +m.z.toFixed(2), ang: +m.ang.toFixed(3) } : null);
  }
  function setOn(next) {
    on = next; if (on) Object.assign(m, many === 1 ? { x: 0, z: 1.35, ang: Math.PI / 2 } : { x: 0, z: 0, ang: 0 });   // 1개: S극이 나침반 쪽
    $('.lab3d-btns [data-act="magnet"]').textContent = on ? '자석 치우기' : '자석 올려놓기';
    el.querySelectorAll('[data-act="left"],[data-act="right"]').forEach((b) => { b.disabled = !on; });
    place();
    step(on ? 1 : 0); hint(on ? { from: () => mag.group, to: () => new THREE.Vector3(1.5, MY, m.z + 0.7), label: '자석을 끌어요' } : null);
    tip(on ? '자석을 끌어 봐요. 노란 손잡이를 잡으면 돌아가요.' : '바늘의 N극(빨강)은 모두 북쪽이에요. 「자석 올려놓기」를 눌러 봐요.');
  }
  const move = (x, z) => { m.x = clamp(x, -2.6, 2.6); m.z = clamp(z, -2.9, 2.9); place(); };
  const turn = (a) => { m.ang = Math.atan2(Math.sin(a), Math.cos(a)); place(); };
  function note() {
    let row;
    if (!on) row = [`${many}개`, '치움', '모두 북쪽'];
    else if (many === 1) { const p = nearPole(); row = ['1개', p.name === '두 극이 비슷' ? '두 극까지 거리가 비슷' : `${p.name}이 가까움`, p.look]; }
    else {
      const ux = Math.cos(m.ang), uz = -Math.sin(m.ang), nDir = dirName((Math.atan2(-ux, uz) * 180) / Math.PI);
      row = ['8개', `N극이 ${nDir}쪽`, `${compasses.filter((c) => Math.abs(wrap(c.goal)) > 22.5).length}개가 돌아감`];
    }
    step(on ? 2 : 0); hint(null); tip(on ? '표에 적었어요. 자석을 돌리거나 옮겨서 또 적어 봐요.' : '표에 적었어요. 이제 자석을 올려놓아 봐요.');
    rows.push(row); table(rows); opts.onRecord?.(rows);
  }

  let targetAng = null;
  stage.update = (dt, t, raw) => {
    const h = Math.min(raw || dt, 0.05);
    if (targetAng !== null) {
      const d = Math.atan2(Math.sin(targetAng - m.ang), Math.cos(targetAng - m.ang));
      if (Math.abs(d) < 0.03 || reduced()) { turn(targetAng); targetAng = null; } else turn(m.ang + d * Math.min(1, h * 10));
    }
    for (const c of compasses) {
      const d = wrap(c.goal - c.deg);
      if (reduced()) { c.deg = c.goal; c.w = 0; } else {
        // 실제 바늘처럼 살짝 지나쳤다가 멈춘다
        for (let i = 0; i < 3; i++) { c.w += (70 * wrap(c.goal - c.deg) - 9.5 * c.w) * (h / 3); c.deg += c.w * (h / 3); }
        if (Math.abs(d) < 0.3 && Math.abs(c.w) < 3) { c.deg = c.goal; c.w = 0; }
      }
      c.n.rotation.y = (-c.deg * Math.PI) / 180;
    }
  };

  const grab = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (!on) return null;
      if (ray.intersectObject(grip, false).length) return { kind: 'turn' };
      return ray.intersectObject(mag.group, true).length ? { kind: 'move' } : null;
    },
    down: (h, ray) => { hint(null); const p = onFloor(THREE, ray, MY, grab); if (p) { h.dx = m.x - p.x; h.dz = m.z - p.z; h.off = m.ang - Math.atan2(-(p.z - m.z), p.x - m.x); } targetAng = null; },
    move: (h, ray) => {
      const p = onFloor(THREE, ray, MY, grab); if (!p || h.dx === undefined) return;
      if (h.kind === 'turn') turn(Math.atan2(-(p.z - m.z), p.x - m.x) + h.off); else move(p.x + h.dx, p.z + h.dz);
    },
  });
  el.addEventListener('click', onClick);
  function onClick(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.many) {
      many = Number(b.dataset.many); el.querySelectorAll('[data-many]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      buildCompasses(); setOn(on);
    } else if (b.dataset.act === 'magnet') setOn(!on);
    else if (b.dataset.act === 'left' || b.dataset.act === 'right') targetAng = (targetAng ?? m.ang) + (b.dataset.act === 'left' ? 1 : -1) * Math.PI / 4;
    else if (b.dataset.act === 'note') note();
  }
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  buildCompasses(); setOn(false);
  // 자동 모드: 자석이 없을 때 → 올려놓고 돌리기 → 나침반 1개로 가까이 보기.
  const count = (k) => { many = k; el.querySelectorAll('[data-many]').forEach((x) => x.setAttribute('aria-pressed', String(Number(x.dataset.many) === k))); buildCompasses(); };
  const auto = autoRun(el, {
    host: el.querySelector('.mg-task'), say: tip,
    script: async ({ say, wait, tween }) => {
      rows = []; table(rows); targetAng = null;
      count(8); setOn(false); say('자석이 없을 때 바늘의 N극은 모두 북쪽을 가리켜요.'); await wait(2200); note();
      setOn(true); hint(null); say('자석을 올려놓았어요. 바늘이 어떻게 되는지 보세요.'); await wait(2600); note();
      say('자석을 천천히 반 바퀴 돌려요.'); await tween(2400, (u) => turn(Math.PI * u)); say('자석을 돌리니 바늘도 따라 돌았어요.'); await wait(2200); note();
      count(1); setOn(true); hint(null); say('이번에는 나침반 1개로 자세히 봐요.'); await wait(2600); note();
      say('반대 극이 가까이 오게 돌려요.'); await tween(2000, (u) => turn(Math.PI / 2 + Math.PI * u)); await wait(2600); note();
      say('바늘도 자석이라서 자석의 극에 끌려 돌아가요. 자석의 N극에는 바늘의 S극이 끌려와요.');
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
