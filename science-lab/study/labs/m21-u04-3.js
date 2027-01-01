// 중2 물질의 구성 · 탐구 3 — 색 공과 연결 막대로 분자 모형 조립하기(조립한 뒤 천천히 돌려 본다).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

const DUR = 4.6;
// 표의 열 순서: 흰(수소) · 빨강(산소) · 검정(탄소) · 파랑(질소)
const ELEM = [
  { name: '수소', color: 0xf4f6fa, r: 0.2 },
  { name: '산소', color: 0xd9362b, r: 0.3 },
  { name: '탄소', color: 0x23262d, r: 0.32 },
  { name: '질소', color: 0x2458c8, r: 0.31 },
];
const L = 0.82;

// 분자 모양: 가운데 원자와 둘레 원자의 방향(단위 벡터), 이중 결합 여부
function shape(count) {
  const [h, o, c, n] = count;
  const d = Math.PI / 180;
  if (h === 2 && o === 1) {
    const a = 52.25 * d;
    return { center: 1, around: [0, 0], dirs: [[-Math.sin(a), -Math.cos(a), 0], [Math.sin(a), -Math.cos(a), 0]], twin: false };
  }
  if (o === 2 && c === 1) return { center: 2, around: [1, 1], dirs: [[-1, 0, 0], [1, 0, 0]], twin: true };
  if (n === 1) {
    const th = 68 * d;
    return { center: 3, around: [0, 0, 0], dirs: [90, 210, 330].map((p) => [Math.sin(th) * Math.cos(p * d), -Math.cos(th), Math.sin(th) * Math.sin(p * d)]), twin: false };
  }
  const y = -1 / 3, k = Math.sqrt(8) / 3;
  return { center: 2, around: [0, 0, 0, 0], dirs: [[0, 1, 0], ...[90, 210, 330].map((p) => [k * Math.cos(p * d), y, k * Math.sin(p * d)])], twin: false };
}

export function spec(Q) {
  const rows = Q.table.rows;
  const ids = rows.map((r) => r[0]);

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(4.8, 2.9));
    const ballMat = ELEM.map((e) => new THREE.MeshPhysicalMaterial({ color: e.color, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1 }));
    const geo = ELEM.map((e) => new THREE.SphereGeometry(e.r, 48, 32));
    const ball = (k, parent) => { const m = new THREE.Mesh(geo[k], ballMat[k]); m.castShadow = true; parent.add(m); return m; };
    const holeMat = mat(0x8b96a8, { roughness: 0.5 });

    // 공 담는 상자 네 개
    const TX = [-1.65, -0.55, 0.55, 1.65], TZ = 0.88;
    const heaps = ELEM.map((e, k) => {
      const tray = new THREE.Mesh(roundedBoxGeometry(0.98, 0.09, 0.78, 0.04), glossMat(0x5a6b90)); tray.position.set(TX[k], 0.045, TZ); tray.receiveShadow = true; g.add(tray);
      for (const [w, d, x, z] of [[0.98, 0.05, 0, -0.39], [0.98, 0.05, 0, 0.39], [0.05, 0.78, -0.48, 0], [0.05, 0.78, 0.48, 0]]) {
        const side = new THREE.Mesh(roundedBoxGeometry(w, 0.17, d, 0.015), tray.material); side.position.set(TX[k] + x, 0.1, TZ + z); g.add(side);
      }
      const tag = label(e.name, { size: 0.2 }); tag.position.set(TX[k], 0.14, TZ + 0.66); g.add(tag);
      return [[-0.22, -0.16], [0.2, -0.14], [-0.02, 0.15], [-0.28, 0.17], [0.27, 0.16]].map(([x, z], j) => {
        const b = ball(k, g); b.scale.setScalar(k ? 0.62 : 0.8); b.position.set(TX[k] + x, 0.09 + e.r * (k ? 0.62 : 0.8) + (j > 3 ? 0.02 : 0), TZ + z); return b;
      });
    });

    // 돌림판
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.1, 64), glossMat(0xdfe5ef)); disc.position.set(0, 0.05, -0.55); disc.receiveShadow = true; g.add(disc);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 16), mat(0x9aa6b8, { metalness: 0.8, roughness: 0.25 })); post.position.set(0, 0.5, -0.55); post.scale.y = 0.9; g.add(post);
    const CY = 1.5;

    const models = rows.map((row) => {
      const count = row.slice(1).map(Number), s = shape(count);
      const root = new THREE.Group(); root.position.set(0, CY, -0.55); g.add(root);
      const lift = s.center === 3 ? 0.18 : s.dirs.length === 2 && !s.twin ? 0.2 : 0;
      const dirs = s.dirs.map((v) => new THREE.Vector3(...v));
      const atoms = [{ k: s.center, to: new THREE.Vector3(0, lift, 0) }, ...dirs.map((v, j) => ({ k: s.around[j], to: v.clone().multiplyScalar(L).add(new THREE.Vector3(0, lift, 0)) }))];
      atoms.forEach((a) => { a.mesh = ball(a.k, root); });
      const bonds = dirs.flatMap((v, j) => (s.twin ? [-0.09, 0.09] : [0]).map((off) => {
        const r = rodMesh(THREE, mat(0xb9c2d0, { metalness: 0.35, roughness: 0.3 }), s.twin ? 0.045 : 0.065); root.add(r);
        return { r, j, off };
      }));
      return { root, atoms, bonds, count, lift };
    });

    g.userData.set = (state, t, { running, ran }) => {
      const now = ran ? Math.max(t, DUR) : running ? t : 0;
      const m = models[state.i];
      models.forEach((x) => { x.root.visible = x === m && (running || ran); });
      const active = running || ran;
      // 받침대는 가운데 원자까지 올라가요
      const tall = active ? CY + m.lift - 0.15 : 0.9;
      post.scale.y = tall; post.position.y = 0.05 + tall / 2;
      // 쓴 만큼 상자에서 공이 빠져요
      heaps.forEach((heap, k) => {
        const used = active ? m.atoms.filter((a, n) => a.k === k && now > 0.15 + n * 0.55).length : 0;
        heap.forEach((b, j) => { b.visible = j < heap.length - used; });
      });
      if (!active) return;
      m.root.rotation.y = Math.max(0, now - 3.4) * 0.55;
      m.atoms.forEach((a, n) => {
        const u = smooth(0.15 + n * 0.55, 0.85 + n * 0.55, now);
        a.mesh.visible = now > 0.15 + n * 0.55;
        const from = new THREE.Vector3(TX[a.k], 0.4 - CY, TZ + 0.55);
        a.mesh.position.copy(from).lerp(a.to, u);
        a.mesh.position.y += Math.sin(Math.PI * u) * 0.35;
      });
      const center = m.atoms[0].to;
      m.bonds.forEach((b) => {
        const u = smooth(0.85 + (b.j + 1) * 0.55, 1.15 + (b.j + 1) * 0.55, now);
        b.r.visible = u > 0.01;
        if (!b.r.visible) return;
        const end = m.atoms[b.j + 1].to;
        const tip = center.clone().lerp(end, clamp(u));
        const off = new THREE.Vector3(0, b.off, 0);
        b.r.set(center.clone().add(off), tip.add(off));
      });
    };
    return g;
  };
  return {
    aria: '흰색·빨간색·검은색·파란색 공이 담긴 상자 네 개와 돌림판. 공과 막대로 분자 모형을 조립해 돌려 보는 3D.',
    controls: [{ key: 'i', label: '만들 분자', options: ids.map((id, i) => [i, id]) }],
    initial: { i: 0 },
    scene: { build, view: { theta: 0, phi: 1.16, frame: [[-2.25, 0, -1.1], [2.25, 2.5, 1.65]] } },
    readouts: Q.table.head.slice(1).map((h, j) => [`n${j}`, h]),
    read: (s) => Object.fromEntries(Q.table.head.slice(1).map((_, j) => [`n${j}`, rows[s.i][j + 1]])),
    live: (s, t) => {
      const { around, center } = shape(rows[s.i].slice(1).map(Number));
      const got = [center, ...around].filter((_, n) => t > 0.85 + n * 0.55);
      return Object.fromEntries(Q.table.head.slice(1).map((_, j) => [`n${j}`, String(got.filter((k) => k === j).length)]));
    },
    runLabel: '공을 막대로 이어 만들기',
    duration: () => DUR,
    idle: () => true,
    columns: Q.table.head,
    row: (s) => ({ id: s.i, order: s.i, cells: rows[s.i] }),
    tips: {
      ready: (s) => `${ids[s.i]} 분자를 만들어요. 색마다 어떤 원자인지 확인하고, 어떤 모양이 될지 생각해요.`,
      running: () => '가운데 원자에 다른 원자를 하나씩 이어요. 원자의 수를 세어 봐요.',
      done: () => '돌아가는 모형을 보고 화학식을 떠올린 뒤 「표에 적기」를 눌러요.',
    },
    autoList: ids.map((_, i) => ({ i })),
    autoEnd: '네 분자를 모두 만들었어요. 원자의 종류와 수를 보고 화학식을 써 봐요.',
    note: '공의 크기와 막대 길이는 실제 원자와 비율이 같지 않고, 두 줄 막대는 이중 결합이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
