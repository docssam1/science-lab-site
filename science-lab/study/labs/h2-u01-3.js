// 통합과학2 변화와 다양성 · 탐구 3 — 구리줄을 질산 은 수용액에 담그기(산화·환원).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

const DUR = [1.8, 3.4, 4.4];
// 시점마다 결정의 자란 정도와 용액의 색(처음 · 5분 · 10분)
const GROW = [0, 0.45, 1], TINT = [0xdcecf6, 0x79c6f4, 0x0a6fe0], OPAC = [0.12, 0.23, 0.38];
const MIN = [0, 5, 10];

export function spec(Q) {
  const R = Q.table.rows;

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, beaker, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.2, 1.8));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const BX = -0.15, RB = 0.66, HB = 1.5;
    // 색이 잘 보이도록 뒤에 세운 흰 종이
    part(roundedBoxGeometry(1.9, 1.85, 0.04, 0.02), mat(0xffffff, { roughness: 0.9, emissive: 0xffffff, emissiveIntensity: 0.12 }), BX, 0.93, -0.85);
    const cup = beaker({ r: RB, h: HB, level: 1.12, tint: TINT[0], opacity: OPAC[0] }); cup.position.x = BX; cup.rotation.y = -0.8; g.add(cup);

    // 구리줄: 유리 막대에 걸어 감아 내린다
    const copper = mat(0xc4632e, { metalness: 0.7, roughness: 0.32 });
    const wireG = new THREE.Group(); wireG.position.x = BX; g.add(wireG);
    const glass = mat(0xbfd8ea, { metalness: 0.3, roughness: 0.1 });
    const bar = part(new THREE.CylinderGeometry(0.035, 0.035, 1.7, 20), glass, 0, 1.58, 0, wireG); bar.rotation.z = Math.PI / 2;
    const TURNS = 6, Y0 = 0.28, Y1 = 0.95, CR = 0.17;
    const at = (u) => V(Math.cos(u * TURNS * Math.PI * 2) * CR, Y0 + (Y1 - Y0) * u, Math.sin(u * TURNS * Math.PI * 2) * CR);
    const pts = Array.from({ length: 241 }, (_, i) => at(i / 240));
    pts.push(V(0.03, 1.15, 0), V(0, 1.4, 0), V(0, 1.6, 0), V(0.04, 1.63, 0));
    part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 500, 0.028, 10), copper, 0, 0, 0, wireG);

    // 은 결정: 줄에서 바깥으로 뻗는 가는 바늘과 알갱이
    const silver = mat(0xf2f3f6, { metalness: 0.8, roughness: 0.2, emissive: 0x8d929c, emissiveIntensity: 0.4 });
    const N = 430;
    const needles = new THREE.InstancedMesh(new THREE.ConeGeometry(0.014, 1, 5), silver, N);
    const beads = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.021, 0), silver, N);
    needles.frustumCulled = beads.frustumCulled = false;
    wireG.add(needles, beads);
    const rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
    const o = new THREE.Object3D(), up = V(0, 1, 0);
    let last = -1;
    const grow = (k) => {
      if (Math.abs(k - last) < 0.004) return;
      last = k;
      for (let i = 0; i < N; i++) {
        const base = at(rnd(i, 1));
        const dir = V(base.x / CR + (rnd(i, 2) - 0.5) * 1.6, (rnd(i, 3) - 0.6) * 1.4, base.z / CR + (rnd(i, 4) - 0.5) * 1.6).normalize();
        // 알갱이마다 생기기 시작하는 때가 다르다
        const born = rnd(i, 5) * 0.62, size = clamp((k - born) / 0.38);
        const len = size * (0.08 + rnd(i, 6) * 0.24);
        o.position.copy(base).addScaledVector(dir, len / 2 + 0.02);
        o.quaternion.setFromUnitVectors(up, dir);
        o.scale.set(size > 0 ? 0.6 + k * 0.7 : 0.0001, Math.max(0.0001, len), size > 0 ? 0.6 + k * 0.7 : 0.0001);
        o.updateMatrix(); needles.setMatrixAt(i, o.matrix);
        o.position.copy(base).addScaledVector(dir, len + 0.02);
        o.rotation.set(i, i * 2.1, i * 0.7);
        o.scale.setScalar(size > 0 && k > 0.5 ? size * (k - 0.5) * 2.4 * (0.4 + rnd(i, 7)) : 0.0001);
        o.updateMatrix(); beads.setMatrixAt(i, o.matrix);
      }
      needles.instanceMatrix.needsUpdate = true; beads.instanceMatrix.needsUpdate = true;
    };

    // 시간을 보여 주는 타이머
    const cv = document.createElement('canvas'); cv.width = 320; cv.height = 140;
    const c = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    let shown = '';
    const clock = (text) => {
      if (text === shown) return;
      shown = text;
      c.fillStyle = '#c8ead6'; c.fillRect(0, 0, 320, 140);
      c.fillStyle = '#0d3b2a'; c.font = '900 88px Pretendard, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 160, 76);
      tex.needsUpdate = true;
    };
    const timer = new THREE.Group(); timer.position.set(1.12, 0, 0.25); timer.rotation.y = -0.25; g.add(timer);
    part(roundedBoxGeometry(0.7, 0.46, 0.22, 0.07), glossMat(0x232c45), 0, 0.23, 0, timer);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.254), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    face.position.set(0, 0.24, 0.115); timer.add(face);
    part(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 24), glossMat(0xd8402f), 0.18, 0.49, 0, timer);

    const cu = label('구리줄', { size: 0.17 }); cu.position.set(-1.25, 1.25, 0.2); g.add(cu);
    const ag = label('질산 은 수용액', { size: 0.17 }); ag.position.set(-1.0, 0.2, 0.65); g.add(ag);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c;
      const down = ran ? 1 : running ? smooth(0.1, 0.9, t) : 0;
      wireG.position.y = (1 - down) * 1.05;
      const u = ran ? 1 : running ? smooth(1.0, DUR[i] - 0.3, t) : 0;
      grow(GROW[i] * u);
      // 색은 처음 색에서 그 시점의 색까지 천천히 바뀐다
      const pos = i * u, j = Math.min(1, Math.floor(pos)), f = pos - j;
      const color = new THREE.Color(TINT[j]).lerp(new THREE.Color(TINT[j + 1]), f);
      cup.setTint(color, OPAC[j] + (OPAC[j + 1] - OPAC[j]) * f);
      clock(ran ? R[i][0] : running ? `${Math.round(MIN[i] * u)}분` : '0분');
      cu.position.y = 1.35 + wireG.position.y * 0.6;
    };
    return g;
  };

  return {
    aria: '구리줄을 감아 질산 은 수용액 비커에 담그고 구리줄과 용액의 색이 어떻게 달라지는지 보는 3D.',
    controls: [{ key: 'c', label: '시간', options: R.map((r, i) => [i, r[0]]) }],
    shape: 'tall',
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.33, frame: [[-1.45, 0, -0.7], [1.5, 2.15, 0.7]] } },
    readouts: [['t', Q.table.head[0]], ['w', Q.table.head[1]], ['s', Q.table.head[2]]],
    read: (s) => ({ t: R[s.c][0], w: R[s.c][1], s: R[s.c][2] }),
    live: () => ({ t: '지나는 중', w: '?', s: '?' }),
    runLabel: (s) => (s.c ? `담그고 ${R[s.c][0]} 기다리기` : '구리줄 담그기'),
    duration: (s) => DUR[s.c],
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => (s.c ? `${R[s.c][0]}이 지나면 구리줄과 용액은 어떻게 될까요?` : '구리줄을 담근 바로 뒤의 모습부터 봐요.'),
      running: () => '구리줄 겉과 용액의 색을 잘 봐요.',
      done: () => '구리줄과 용액의 색을 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 시점을 모두 적었어요. 구리줄과 용액이 어떻게 달라졌는지 견줘 봐요.',
    note: '10분 동안의 변화를 몇 초로 줄여서 보여 줘요. 구리줄은 사포로 닦아서 써요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
