// 중2 전기와 자기 · 탐구 4 — 전류가 흐르는 코일 양 끝의 나침반 바늘 살펴보기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, arrowMesh } from './util.js';

const DUR = 3.6;
const NAMES = ['② 전류 흘리기', '③ 극 바꾸기', '④ 전류 세게'];
// 과정마다: 전류 방향(1 = 왼쪽 단자로 들어감), 바늘이 멈추는 각(동쪽 = +), 흔들림의 빠르기와 잦아드는 빠르기, 전류 표시 빠르기
const PLAN = [
  { dir: 1, angle: 1.4, w: 7, k: 1.9, flow: 0.22 },
  { dir: -1, angle: -1.4, w: 7, k: 1.9, flow: 0.22 },
  { dir: 1, angle: 1.52, w: 14, k: 3.4, flow: 0.5 },
];

export function spec(Q) {
  // [과정, 왼쪽 나침반, 오른쪽 나침반]
  const R = Q.table.rows;
  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, roundedBoxGeometry, powerSupply, switchKnife, coil, compass, wire } = kit;
    const g = new THREE.Group();
    g.add(labTable(4.4, 3.0));
    const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const y = 0.035;
    const co = coil({ turns: 14, r: 0.3, len: 0.86 }); g.add(co);
    const AY = co.axisY;
    // 나침반 두 개: 바늘이 코일 축 높이에 오도록 나무 받침 위에 둔다
    const xs = [-1.15, 1.15];
    const needles = xs.map((x) => {
      const block = new THREE.Mesh(roundedBoxGeometry(0.62, AY - 0.09, 0.62, 0.04), glossMat(0xb8874f, { roughness: 0.55 }));
      block.position.set(x, (AY - 0.09) / 2, 0); block.castShadow = true; block.receiveShadow = true; g.add(block);
      const c = compass({ r: 0.4 }); c.position.set(x, AY - 0.09, 0); g.add(c);
      return c;
    });
    const ps = powerSupply({}); ps.position.set(-0.2, 0, -1.3); g.add(ps);
    const sw = switchKnife({}); sw.position.set(1.2, 0, -1.25); g.add(sw);
    const at = (o, p) => p.clone().add(o.position);
    const pPlus = at(ps, ps.terminals[1]), pMinus = at(ps, ps.terminals[0]);
    const s0 = at(sw, sw.terminals[0]), s1 = at(sw, sw.terminals[1]);
    const cl = co.terminals[0].clone(), cr = co.terminals[1].clone();
    const RED = 0xc2452d, BLACK = 0x2a2f3d;
    g.add(wire([pPlus, V(pPlus.x, y, pPlus.z + 0.25), V(0.55, y, -0.8), V(s0.x - 0.15, y + 0.05, s0.z), s0], RED));
    const mid = (x, z) => V(x, y, z);
    // 극을 바꾸면 빨간 선이 오른쪽에서 왼쪽 단자로, 검은 선이 오른쪽 단자로 간다
    const groups = [1, -1].map((dir) => {
      const grp = new THREE.Group(); g.add(grp);
      if (dir > 0) {
        grp.add(wire([s1, V(s1.x + 0.2, y, s1.z + 0.25), mid(0.4, -0.55), mid(-0.75, -0.25), mid(-0.9, 0.52), V(cl.x - 0.08, y + 0.04, cl.z + 0.2), cl], RED));
        grp.add(wire([pMinus, V(pMinus.x, y, pMinus.z + 0.25), mid(0.75, -0.5), mid(0.9, 0.52), V(cr.x + 0.08, y + 0.04, cr.z + 0.2), cr], BLACK));
      } else {
        grp.add(wire([s1, V(s1.x + 0.2, y, s1.z + 0.25), mid(1.0, -0.45), mid(0.9, 0.52), V(cr.x + 0.08, y + 0.04, cr.z + 0.2), cr], RED));
        grp.add(wire([pMinus, V(pMinus.x, y, pMinus.z + 0.25), mid(-0.65, -0.5), mid(-0.9, 0.52), V(cl.x - 0.08, y + 0.04, cl.z + 0.2), cl], BLACK));
      }
      return grp;
    });
    // 코일을 따라 도는 전류 표시
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xffd23c, toneMapped: false });
    const dots = Array.from({ length: 45 }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), dotMat); g.add(d); return d; });
    const helix = (u, v) => { const a = u * 14 * Math.PI * 2; v.set(-0.43 + 0.86 * u, AY + Math.cos(a) * 0.325, Math.sin(a) * 0.325); };
    const field = xs.map(() => { const a = arrowMesh(THREE, 0x1f8a5b, 0.035); g.add(a); return a; });
    const tag = label('자기장의 방향', { size: 0.15 }); tag.position.set(-1.2, AY + 0.52, -0.55); g.add(tag);
    const names = [label('왼쪽 나침반', { size: 0.14 }), label('오른쪽 나침반', { size: 0.14 })];
    names.forEach((n, i) => { n.position.set(xs[i], 0.14, 0.72); g.add(n); });

    g.userData.set = (state, t, { running, ran }) => {
      const P = PLAN[state.c];
      const close = ran ? 1 : running ? smooth(0.05, 0.5, t) : 0;
      sw.setClosed(close);
      ps.setReading(state.c === 2 ? '강' : '약'); ps.setKnob(state.c === 2 ? 0.9 : 0.35);
      const tau = running ? Math.max(0, t - 0.5) : 0;
      const a = ran ? P.angle : running && t > 0.5 ? P.angle * (1 - Math.exp(-P.k * tau) * Math.cos(P.w * tau)) : 0;
      needles.forEach((n) => n.setAngle(a));
      groups[0].visible = P.dir > 0; groups[1].visible = P.dir < 0;
      const flow = running ? t > 0.5 : ran;
      dots.forEach((d, i) => {
        d.visible = flow;
        if (flow) helix((((i / dots.length) + P.dir * t * P.flow * 0.4) % 1 + 1) % 1, d.position);
      });
      field.forEach((f, i) => {
        const from = V(xs[i] - P.dir * 0.28, AY + 0.2, -0.55);
        f.set(from, V(P.dir, 0, 0), ran ? 0.56 : 0);
      });
      tag.visible = ran;
    };
    return g;
  };
  return {
    aria: '코일 양 끝에 나침반을 놓고 전류를 흘리는 3D. 나침반 바늘이 돌아가는 모습을 살펴봐요.',
    controls: [{ key: 'c', label: '해 볼 과정', options: NAMES.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 0.62, frame: [[-1.65, 0, -1.55], [1.65, 0.9, 0.75]] } },
    readouts: [['l', '왼쪽 나침반'], ['r', '오른쪽 나침반']],
    read: (s) => ({ l: R[s.c][1], r: R[s.c][2] }),
    runLabel: '스위치 닫기',
    duration: () => DUR,
    columns: ['과정', ...Q.table.head.slice(1)],
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => [
        '두 나침반의 N극(빨간 바늘)은 북쪽을 가리켜요. 전류를 흘리면 어느 쪽으로 돌까요?',
        '전원의 극을 바꿔 이었어요. 이번에는 N극이 어느 쪽으로 돌까요?',
        '전류를 더 세게 했어요. 바늘이 돌아가는 모습은 어떻게 달라질까요?',
      ][s.c],
      running: () => '스위치를 닫았어요. 두 바늘이 어떻게 움직이는지 봐요.',
      done: () => '두 나침반의 N극이 가리키는 방향을 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 과정을 모두 적었어요. 극을 바꾼 것과 전류를 세게 한 것을 견주어 봐요.',
    note: '화면 위쪽이 북쪽, 오른쪽이 동쪽이에요. 노란 점은 코일에 흐르는 전류예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
