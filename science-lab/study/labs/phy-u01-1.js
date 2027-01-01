// 고2 물리 힘과 에너지 · 탐구 1 — 가운데를 받친 1 m 막대에 추를 걸어 돌림힘의 평형 찾기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 3.6;
// 1 cm의 화면 길이, 받침점 높이, 추 고리 실의 길이
const CM = 0.042, PY = 1.62, DROP = 0.24;
// 오른쪽 추를 처음 걸어 보는 자리(cm)
const FIRST = 6;

export function spec(Q) {
  // [실험, 왼쪽 무게, 왼쪽 거리, 오른쪽 무게, 오른쪽 거리]
  const R = Q.table.rows;
  const N = (r, i) => Number(r[i]);
  const posAt = (row, t) => FIRST + (N(row, 4) - FIRST) * smooth(0.9, DUR - 0.7, t);
  // 돌림힘의 차이만큼 기울어진다(왼쪽이 크면 왼쪽이 내려간다)
  const tiltOf = (row, x) => {
    const d = (N(row, 1) * N(row, 2) - N(row, 3) * x) / (N(row, 1) * N(row, 2));
    return Math.max(-0.13, Math.min(0.13, d * 0.2));
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, slottedWeight }) => {
    const g = new THREE.Group();
    g.add(labTable(5.6, 1.9));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const iron = mat(0x2f3b55, { metalness: 0.5, roughness: 0.38 }), steel = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    // 받침대: 무거운 바닥판 + 기둥 + 날카로운 삼각 받침날
    part(roundedBoxGeometry(0.92, 0.1, 0.72, 0.04), iron, 0, 0.05, 0);
    part(new THREE.CylinderGeometry(0.07, 0.1, PY - 0.3, 32), steel, 0, (PY - 0.3) / 2 + 0.1, 0);
    part(roundedBoxGeometry(0.3, 0.07, 0.34, 0.02), iron, 0, PY - 0.19, 0);
    const tri = new THREE.Shape(); tri.moveTo(-0.13, 0); tri.lineTo(0.13, 0); tri.lineTo(0, 0.16); tri.closePath();
    const wedge = new THREE.ExtrudeGeometry(tri, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2 });
    part(wedge, steel, 0, PY - 0.165, -0.13);

    // 눈금 막대: 가운데가 0, 양쪽으로 50 cm
    const beam = new THREE.Group(); beam.position.set(0, PY, 0); g.add(beam);
    const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 80; const c = cv.getContext('2d');
    c.fillStyle = '#ffd95c'; c.fillRect(0, 0, 2048, 80);
    const px = (cm) => 1024 + cm * 20;
    c.strokeStyle = '#2b2410'; c.fillStyle = '#1c1707'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '800 46px "Pretendard Variable", "Pretendard", sans-serif';
    for (let i = -50; i <= 50; i++) {
      const big = i % 10 === 0, half = i % 5 === 0;
      c.lineWidth = big ? 5 : half ? 3 : 2;
      c.beginPath(); c.moveTo(px(i), 0); c.lineTo(px(i), big ? 26 : half ? 20 : 12); c.stroke();
      if (big) c.fillText(String(Math.abs(i)), Math.max(28, Math.min(2020, px(i))), 56);
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    part(roundedBoxGeometry(102.4 * CM, 0.2, 0.09, 0.015), glossMat(0xe5b93a), 0, 0.1, 0, beam);
    const face = part(new THREE.PlaneGeometry(102.4 * CM, 0.2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 }), 0, 0.1, 0.048, beam);
    face.castShadow = false;
    part(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 16), iron, 0, 0.012, 0, beam).rotation.x = Math.PI / 2;

    // 수평 표지: 양 끝에 같은 높이의 빨간 바늘
    const red = mat(0xd8342a, { emissive: 0xd8342a, emissiveIntensity: 0.3 });
    for (const s of [-1, 1]) {
      part(new THREE.CylinderGeometry(0.14, 0.16, 0.06, 32), iron, s * 2.42, 0.03, 0);
      part(new THREE.CylinderGeometry(0.022, 0.022, PY + 0.08, 16), steel, s * 2.42, (PY + 0.08) / 2, 0);
      const tip = part(new THREE.ConeGeometry(0.04, 0.16, 20), red, s * 2.29, PY + 0.08, 0);
      tip.rotation.z = s * Math.PI / 2;
    }

    // 추걸이 두 개와 실, 고리
    const thread = mat(0x3d424f, { roughness: 0.9 });
    const hang = [0, 1].map(() => {
      const w = slottedWeight({ n: 1, max: 5, r: 0.17 }); g.add(w);
      const line = rodMesh(THREE, thread, 0.01); g.add(line);
      const loop = part(new THREE.TorusGeometry(0.06, 0.013, 10, 28), mat(0xd8604f), 0, 0, 0);
      loop.rotation.y = Math.PI / 2;
      return { w, line, loop };
    });
    const names = [new Map(), new Map()];
    const name = (side, s) => {
      if (!names[side].has(s)) { const l = label(s, { size: 0.19 }); g.add(l); names[side].set(s, l); }
      return names[side].get(s);
    };

    g.userData.set = (state, t, { running, ran }) => {
      const row = R[state.c];
      const x = ran ? N(row, 4) : running ? posAt(row, t) : FIRST;
      // 실행 전에는 손으로 막대를 수평으로 잡고 있지 않고, 오른쪽 추를 걸기 전이라 왼쪽으로 기울어 있다
      const ang = ran ? 0 : running ? tiltOf(row, x) : 0.13;
      beam.rotation.z = ang;
      const sides = [{ cm: -N(row, 2), w: N(row, 1), on: true }, { cm: x, w: N(row, 3), on: running || ran }];
      sides.forEach((s, i) => {
        const h = hang[i];
        const bx = s.cm * CM, attach = V(bx * Math.cos(ang), PY + bx * Math.sin(ang) + 0.02, 0.06);
        h.w.setCount(s.w);
        h.loop.visible = h.line.visible = s.on;
        if (s.on) {
          const base = attach.y - DROP - h.w.height;
          h.w.position.set(attach.x, base, attach.z);
          h.loop.position.copy(attach).add(V(0, 0.04, 0));
          h.line.set(attach, V(attach.x, base + h.w.top.y, attach.z));
        } else h.w.position.set(1.35, 0, 0.62);
      });
      names.forEach((m) => m.forEach((l) => { l.visible = false; }));
      const put = (side, text, cm) => {
        const l = name(side, text); l.visible = true;
        l.position.set(cm * CM, PY + 0.52, 0);
      };
      put(0, `${row[2]} cm`, -N(row, 2));
      if (ran) put(1, `${row[4]} cm`, N(row, 4));
    };
    return g;
  };
  return {
    aria: '가운데를 받친 1 m 막대 양쪽에 추를 거는 3D. 막대가 수평이 되는 거리를 찾아요.',
    controls: [{ key: 'c', label: '실험', options: R.map((r, i) => [i, `${r[0]}번 · 왼쪽 ${r[1]} N, 오른쪽 ${r[3]} N`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 1.36, frame: [[-2.5, 0, -0.35], [2.5, 2.25, 0.4]] } },
    readouts: [['wl', '왼쪽 무게'], ['dl', '왼쪽 거리'], ['wr', '오른쪽 무게'], ['dr', '오른쪽 거리']],
    read: (s) => ({ wl: `${R[s.c][1]} N`, dl: `${R[s.c][2]} cm`, wr: `${R[s.c][3]} N`, dr: `${R[s.c][4]} cm` }),
    live: (s) => ({ wl: `${R[s.c][1]} N`, dl: `${R[s.c][2]} cm`, wr: `${R[s.c][3]} N`, dr: '맞추는 중' }),
    runLabel: '오른쪽 추 걸고 자리 찾기',
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `왼쪽 ${R[s.c][2]} cm에 ${R[s.c][1]} N을 걸었어요. 오른쪽 ${R[s.c][3]} N은 몇 cm에 걸면 수평이 될까요?`,
      running: () => '추를 바깥쪽으로 조금씩 옮겨요. 막대와 빨간 바늘을 잘 봐요.',
      done: () => '막대가 빨간 바늘 높이에서 수평이에요. 네 값을 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 번을 모두 적었어요. 왼쪽과 오른쪽의 무게와 거리를 견줘 봐요.',
    note: '원판 추 하나는 1 N이에요. 추걸이와 실의 무게는 생각하지 않아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
