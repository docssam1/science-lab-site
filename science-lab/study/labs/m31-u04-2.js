// 중3 운동과 에너지 · 탐구 2 — 진공에서 쇠공과 고무공을 동시에 떨어뜨려 위치 읽기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp } from './util.js';

// 화면에서 0.1초를 나타내는 시간, 놓기 전 기다리는 시간
const SLOW = 0.7, LEAD = 0.35;
const UNIT = 0.036, TOP = 3.3;

export function spec(Q) {
  // head: ['시각(초)', '0', '0.1', …], rows: [['쇠공 위치(cm)', …], ['고무공 위치(cm)', …]]
  const H = Q.table.head, R = Q.table.rows;
  const times = H.slice(1);
  const idx = times.map((_, j) => j).slice(1);
  // 시각 번호 u(0부터)에서의 위치. 떨어지는 거리의 제곱근이 일정하게 늘어나게 잇는다.
  const posOf = (r, u) => {
    const a = Math.floor(clamp(u, 0, times.length - 1)), b = Math.min(a + 1, times.length - 1), f = u - a;
    const p = Math.sqrt(Number(R[r][a + 1])), q = Math.sqrt(Number(R[r][b + 1]));
    return (p + (q - p) * f) ** 2;
  };
  const cm = Math.ceil(Number(R[0][times.length]) / 10) * 10;
  const BOTTOM = TOP - cm * UNIT;
  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, roundedBoxGeometry, ball, ruler } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.6, 2.0));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const metal = mat(0x8d98ac, { metalness: 0.85, roughness: 0.28 });
    const navy = glossMat(0x2a2f3d, { roughness: 0.4 });
    const H3 = TOP - BOTTOM + 0.5;
    const xs = [-0.42, 0.42];
    // 진공 유리관과 위아래 마개
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xdcecff, metalness: 0, roughness: 0.04, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
    const ty0 = BOTTOM - 0.2, ty1 = TOP + 0.32;
    xs.forEach((x) => {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, ty1 - ty0, 48, 1, true), glass);
      tube.position.set(x, (ty0 + ty1) / 2, 0); tube.renderOrder = 2; g.add(tube);
      [ty0, ty1].forEach((y) => part(new THREE.CylinderGeometry(0.29, 0.29, 0.1, 40), metal, x, y, 0));
      part(new THREE.CylinderGeometry(0.05, 0.05, ty0, 16), metal, x, ty0 / 2, 0);
    });
    part(roundedBoxGeometry(1.6, 0.1, 0.8, 0.04), navy, 0, 0.05, 0);
    // 자: 0은 공을 놓는 높이(공 아래쪽 기준)
    const rl = ruler({ cm, unit: UNIT, vertical: true, zeroTop: true, stand: false, width: 0.34 });
    rl.position.set(-1.0, TOP - rl.yOf(0), 0); g.add(rl);
    part(new THREE.CylinderGeometry(0.03, 0.03, TOP + 0.3, 16), metal, -1.0, (TOP + 0.3) / 2, -0.08);
    part(roundedBoxGeometry(0.5, 0.08, 0.5, 0.03), navy, -1.0, 0.04, -0.05);
    // 높이 눈금선(표의 위치 읽기 돕기)
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.85 });
    const line = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.016, 0.016), lineMat); line.position.set(-0.08, 0, 0.27); g.add(line);
    const kinds = ['metal', 'rubber'];
    const rad = 0.16;
    const balls = xs.map((x, i) => { const b = ball({ r: rad, kind: kinds[i] }); g.add(b); return b; });
    const ghosts = xs.map((x, i) => times.map(() => {
      const b = ball({ r: rad, kind: kinds[i] });
      b.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.32; o.material.depthWrite = false; o.castShadow = false; } });
      g.add(b); return b;
    }));
    ['쇠공 500 g', '고무공 50 g'].forEach((s, i) => { const l = label(s, { size: 0.15 }); l.position.set(xs[i] * 1.55, TOP + 0.65, 0); g.add(l); });
    const vac = label('진공관', { size: 0.14 }); vac.position.set(1.05, BOTTOM + 0.25, 0.1); g.add(vac);

    g.userData.set = (state, t, { running, ran }) => {
      const j = state.j;
      const u = ran ? j : running ? clamp((t - LEAD) / SLOW, 0, j) : 0;
      // 자의 눈금은 공의 아래쪽을 가리킨다
      balls.forEach((b, i) => { b.position.set(xs[i], TOP - posOf(i, u) * UNIT, 0); });
      ghosts.forEach((list, i) => list.forEach((b, n) => {
        b.visible = (ran || running) && n <= j && n < u - 0.02;
        if (b.visible) b.position.set(xs[i], TOP - posOf(i, n) * UNIT, 0);
      }));
      line.visible = ran;
      line.position.y = TOP - posOf(0, j) * UNIT;
    };
    return g;
  };
  return {
    aria: '진공관 안에서 쇠공과 고무공을 동시에 떨어뜨리는 3D. 고른 시각의 위치를 자로 읽어요.',
    controls: [{ key: 'j', label: '멈출 시각', options: idx.map((j) => [j, `${times[j]}초`]) }],
    initial: { j: idx[0] },
    scene: { build, view: { theta: 0, phi: 1.47, frame: [[-1.35, 0, -0.4], [1.35, TOP + 0.75, 0.4]] } },
    readouts: [['a', R[0][0]], ['b', R[1][0]]],
    read: (s) => ({ a: R[0][s.j + 1], b: R[1][s.j + 1] }),
    runLabel: '두 공 놓기',
    duration: (s) => LEAD + s.j * SLOW + 0.5,
    columns: [H[0], R[0][0], R[1][0]],
    row: (s) => ({ id: s.j, order: s.j, cells: [H[s.j + 1], R[0][s.j + 1], R[1][s.j + 1]] }),
    tips: {
      ready: (s) => `무거운 쇠공과 가벼운 고무공을 동시에 놓아요. ${H[s.j + 1]}초에 두 공은 각각 어디에 있을까요?`,
      running: () => '0.1초마다 지나간 자리가 남아요.',
      done: () => '주황 선 높이의 눈금을 읽고 「표에 적기」를 눌러요.',
    },
    autoList: idx.map((j) => ({ j })),
    autoEnd: '모든 시각을 적었어요. 두 공의 위치를 시각마다 견주어 봐요.',
    note: '눈에 보이도록 느리게 나타내요. 위치는 놓은 곳에서 공 아래쪽까지의 거리예요.',
    shape: 'tall',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
