// 중2 지권의 변화 · 탐구 4 — 큰 달걀 껍데기와 잘게 부순 달걀 껍데기를 같은 양의 식초에 동시에 넣기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, clamp } from './util.js';

const DUR = 5.4;
const rnd = (i, k) => { const s = Math.sin(i * 91.7 + k * 13.3) * 43758.5453; return s - Math.floor(s); };
const CUPS = [-0.95, 0.95];
const R = 0.56, LEVEL = 0.72;

export function spec(Q) {
  const names = Q.table.head.slice(1), area = Q.table.rows[0], gas = Q.table.rows[1];

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, beaker }) => {
    const g = new THREE.Group();
    g.add(labTable(5.6, 2.8));
    const add = (geo, m, x, y, z, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; to.add(o); return o; };
    const shellOut = new THREE.MeshPhysicalMaterial({ color: 0xc98a55, roughness: 0.55, clearcoat: 0.25, side: THREE.DoubleSide });
    const shellIn = new THREE.MeshPhysicalMaterial({ color: 0xfff6e6, roughness: 0.65, side: THREE.BackSide });
    const cups = CUPS.map((x) => {
      const b = beaker({ r: R, h: 1.15, level: LEVEL, tint: 0xd9a441, opacity: 0.3 });
      b.position.set(x, 0, 0.05); g.add(b);
      return b;
    });
    // 큰 조각: 깨진 반쪽 껍데기 셋
    const shard = (rad, phiLen, theta) => {
      const geo = new THREE.SphereGeometry(rad, 20, 12, 0, phiLen, 0, theta);
      const o = new THREE.Group();
      add(geo, shellOut, 0, 0, 0, o);
      const inner = add(geo, shellIn, 0, 0, 0, o); inner.scale.setScalar(0.95);
      return o;
    };
    const big = [[-0.21, 0.02, 0.3, 2.9, 0.2], [0.24, -0.06, -0.5, 2.7, 1.9], [0.01, 0.19, 0.1, 2.5, 4.1]].map(([dx, dz, tilt, phi, ry]) => {
      const s = shard(0.25, Math.PI * 1.35, phi * 0.4);
      s.userData.rest = [CUPS[0] + dx, 0.22, 0.05 + dz];
      s.userData.rot = [Math.PI + tilt * 0.6, ry, tilt];
      g.add(s);
      return s;
    });
    // 잘게 부순 것: 작은 조각 많이
    const crumbs = Array.from({ length: 130 }, (_, i) => {
      const s = shard(0.07, Math.PI * (0.35 + rnd(i, 1) * 0.35), 0.55 + rnd(i, 2) * 0.5);
      const a = rnd(i, 3) * Math.PI * 2, rr = Math.sqrt(rnd(i, 4)) * (R - 0.13);
      s.userData.rest = [CUPS[1] + Math.cos(a) * rr, 0.08 + rnd(i, 5) * 0.09, 0.05 + Math.sin(a) * rr];
      s.userData.rot = [rnd(i, 6) * 6, rnd(i, 7) * 6, rnd(i, 8) * 6];
      s.children.forEach((c) => { c.position.y = -0.06; });
      g.add(s);
      return s;
    });
    // 거품
    const bubbleMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, roughness: 0.05, clearcoat: 1, emissive: 0x8899aa, emissiveIntensity: 0.25 });
    const bubbleGeo = new THREE.SphereGeometry(1, 10, 8);
    const make = (n) => Array.from({ length: n }, () => add(bubbleGeo, bubbleMat, 0, 0, 0));
    const slow = make(22), fast = make(190), foam = make(90);
    // 식초 병
    const bx = 0, bz = -0.9;
    add(new THREE.CylinderGeometry(0.23, 0.23, 0.72, 32), new THREE.MeshPhysicalMaterial({ color: 0xd9a441, transparent: true, opacity: 0.55, roughness: 0.06, clearcoat: 1 }), bx, 0.36, bz);
    add(new THREE.CylinderGeometry(0.09, 0.2, 0.2, 32), new THREE.MeshPhysicalMaterial({ color: 0xeef4f8, transparent: true, opacity: 0.45, roughness: 0.06, clearcoat: 1 }), bx, 0.82, bz);
    add(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 24), glossMat(0xc2452d), bx, 0.96, bz);
    // 고른 컵 아래 받침 고리
    const ring = add(new THREE.TorusGeometry(R + 0.11, 0.035, 12, 80), new THREE.MeshPhysicalMaterial({ color: 0x2456c4, clearcoat: 1, roughness: 0.25 }), 0, 0.035, 0.05);
    ring.rotation.x = Math.PI / 2;
    names.forEach((n, i) => { const l = label(n, { size: 0.2 }); l.position.set(CUPS[i], 0.12, 0.98); g.add(l); });
    const vl = label('식초', { size: 0.17 }); vl.position.set(bx, 1.2, bz); g.add(vl);

    // 넣기 전에는 컵 옆 접시에 담아 둔다
    const DISH = [-2.05, 2.05];
    DISH.forEach((x) => {
      add(new THREE.CylinderGeometry(0.46, 0.4, 0.07, 48), glossMat(0xe9eef5), x, 0.035, 0.05);
    });
    const place = (o, i, k, cupX, dishX) => {
      // 접시에서 컵 위로 옮긴 뒤 식초 속으로 떨어진다
      const [x, y, z] = o.userData.rest;
      const lift = smooth(0.1 + rnd(i, 12) * 0.25, 0.6 + rnd(i, 12) * 0.25, k);
      const fall = smooth(0.65 + rnd(i, 12) * 0.25, 1.2 + rnd(i, 12) * 0.25, k);
      const dx = dishX + (x - cupX) * 0.8, dy = 0.07 + y;
      const px = dx + (x - dx) * lift;
      const py = fall > 0 ? 1.65 + (y - 1.65) * fall : dy + (1.65 - dy) * lift;
      o.position.set(px, py, z);
      const [a, b, c] = o.userData.rot;
      o.rotation.set(a + (1 - fall) * lift * 2, b + (1 - fall) * lift, c);
    };
    g.userData.set = (state, t, { running, ran }) => {
      const u = ran ? DUR : running ? t : 0;
      big.forEach((o, i) => { place(o, i, u, CUPS[0], DISH[0]); });
      crumbs.forEach((o, i) => { place(o, i, u, CUPS[1], DISH[1]); });
      ring.position.x = CUPS[state.c];
      const time = ran ? DUR + t : u;
      const kSlow = smooth(1.8, 4.6, u), kFast = smooth(1.4, 2.4, u);
      const top = cups[0].position.y + 0.055 + (1.1 - 0.055) * LEVEL;
      const put = (b, j, cupX, spread, y0, speed, size) => {
        const life = (time * speed * (0.75 + rnd(j, 8) * 0.6) + rnd(j, 6)) % 1;
        const a = rnd(j, 9) * Math.PI * 2, rr = Math.sqrt(rnd(j, 10)) * spread;
        b.position.set(cupX + Math.cos(a) * rr, y0 + life * (top - y0), 0.05 + Math.sin(a) * rr);
        b.scale.setScalar(size * (0.7 + rnd(j, 11) * 0.7));
      };
      slow.forEach((b, j) => {
        const s = big[j % 3].userData.rest;
        b.visible = j < slow.length * kSlow;
        put(b, j, s[0], 0.15, s[1] + 0.1, 0.33, 0.022);
      });
      fast.forEach((b, j) => {
        b.visible = j < fast.length * kFast;
        put(b, j, CUPS[1], R - 0.12, 0.13, 0.85, 0.024);
      });
      foam.forEach((b, j) => {
        const k = smooth(1.8, 3.6, u);
        b.visible = j < foam.length * k;
        const a = rnd(j, 13) * Math.PI * 2, rr = Math.sqrt(rnd(j, 14)) * (R - 0.09);
        b.position.set(CUPS[1] + Math.cos(a) * rr, top + 0.02 + rnd(j, 15) * 0.09 * clamp(k), 0.05 + Math.sin(a) * rr);
        b.scale.setScalar(0.028 + rnd(j, 16) * 0.035);
      });
    };
    return g;
  };
  return {
    aria: '식초가 담긴 두 컵에 큰 달걀 껍데기와 잘게 부순 달걀 껍데기를 동시에 넣고 거품을 견주는 3D 실험.',
    controls: [{ key: 'c', label: '살펴볼 컵', options: names.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 1.1, frame: [[-2.5, 0, -1.0], [2.5, 1.6, 1.05]] } },
    readouts: [['p', '껍데기'], ['a', area[0]], ['b', gas[0]]],
    read: (s) => ({ p: names[s.c], a: area[s.c + 1], b: gas[s.c + 1] }),
    live: (s, t) => ({ p: names[s.c], a: t < 1.2 ? '?' : area[s.c + 1], b: '살펴보는 중' }),
    runLabel: () => '두 컵에 함께 넣기',
    duration: () => DUR,
    idle: () => true,
    columns: ['껍데기', area[0], gas[0]],
    freeCells: [],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], area[s.c + 1], gas[s.c + 1]] }),
    tips: {
      ready: () => '같은 양의 껍데기를 넣어요. 어느 컵에서 거품이 더 빨리 많이 생길까요?',
      running: () => '두 컵에 동시에 넣었어요. 거품이 생기는 빠르기를 견줘 봐요.',
      done: (s) => `「${names[s.c]}」 컵의 거품을 살피고 「표에 적기」를 눌러요.`,
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '두 컵을 모두 적었어요. 겉넓이와 거품이 생기는 빠르기를 함께 견줘 봐요.',
    note: '거품이 생기는 빠르기는 눈에 잘 보이게 빠르게 나타냈어요. 두 컵의 식초와 껍데기 양은 같아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
