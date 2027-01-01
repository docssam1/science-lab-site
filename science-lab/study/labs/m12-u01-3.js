// 중1 힘의 작용 · 탐구 3 — 용수철저울에 매단 추를 물에 넣으며 눈금 읽기(부력).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, arrowMesh } from './util.js';

const DUR = 2.4, HW = 0.5, WATER = 0.92, RISE = 0.09;   // 추 높이, 처음 물 높이, 다 잠길 때 물이 올라오는 높이
const AIR = 1.32;   // 공기 중일 때 추 밑면 높이

export function spec(Q) {
  const names = Q.table.head.slice(1), reads = Q.table.rows[0].slice(1).map(Number);   // 4.0 · 3.4 · 2.8 · 2.8
  const air = reads[0], full = reads[2];
  // 목표 밑면 높이: 반만 잠김·다 잠김·더 깊이. 잠기면 물 높이도 올라온다
  const BOTTOM = [AIR, WATER + RISE / 2 - HW / 2, WATER + RISE - HW - 0.06, WATER + RISE - HW - 0.34];
  const surface = (bottom) => {   // 밑면 높이 → [물 높이, 잠긴 비율]
    const f = clamp((WATER - bottom) / (HW - RISE));
    return [WATER + RISE * f, f];
  };
  const bottomAt = (c, t) => AIR + (BOTTOM[c] - AIR) * smooth(0.1, DUR - 0.4, t);
  const value = (bottom) => air - (air - full) * surface(bottom)[1];

  const build = ({ THREE, mat, glossMat, label, roundedBoxGeometry, labTable, vessel, cylinder }) => {
    const g = new THREE.Group();
    g.add(labTable(2.6, 1.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const metal = mat(0x8f9bab, { metalness: 0.6, roughness: 0.35 });
    const base = new THREE.Mesh(roundedBoxGeometry(0.7, 0.09, 0.6, 0.02), mat(0x4a566b)); base.position.set(-0.86, 0.045, -0.2); g.add(base);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.4, 20), metal); pole.position.set(-0.86, 1.74, -0.2); pole.castShadow = true; g.add(pole);
    const arm = rodMesh(THREE, metal, 0.028); g.add(arm);
    const clampBox = new THREE.Mesh(roundedBoxGeometry(0.12, 0.14, 0.12, 0.02), mat(0x2f3a4d)); g.add(clampBox);
    // 용수철저울: 눈금판 0~5 N
    const sc = new THREE.Group(); g.add(sc);
    const cv = document.createElement('canvas'); cv.width = 200; cv.height = 700; const c = cv.getContext('2d');
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, 200, 700); c.strokeStyle = c.fillStyle = '#1b2340'; c.textBaseline = 'middle'; c.font = '700 44px Pretendard, sans-serif';
    for (let i = 0; i <= 50; i++) { const y = 50 + i * 12; c.lineWidth = i % 10 === 0 ? 5 : 2; c.beginPath(); c.moveTo(20, y); c.lineTo(i % 10 === 0 ? 92 : i % 5 === 0 ? 74 : 56, y); c.stroke(); if (i % 10 === 0) c.fillText(String(i / 10), 112, y); }
    c.font = '700 36px Pretendard, sans-serif'; c.fillText('N', 150, 40);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const body = new THREE.Mesh(roundedBoxGeometry(0.28, 0.82, 0.1, 0.03), mat(0x2456c4, { roughness: 0.4 })); body.position.y = 0.41; body.castShadow = true; sc.add(body);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.74), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 })); face.position.set(0, 0.41, 0.052); sc.add(face);
    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.014, 0.01), mat(0xc2452d)); needle.position.z = 0.062; sc.add(needle);
    const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.011, 8, 20), metal); topRing.position.y = 0.86; sc.add(topRing);
    const string = rodMesh(THREE, mat(0x4a4f5c), 0.008); g.add(string);
    // 추(원기둥, 높이 눈금)
    const w = new THREE.Group(); g.add(w);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, HW, 40), glossMat(0xb9872f, { metalness: 0.55, roughness: 0.32 })); cyl.position.y = HW / 2; cyl.castShadow = true; w.add(cyl);
    for (let i = 1; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.171, 0.005, 6, 48), mat(0x3a2f12)); r.rotation.x = Math.PI / 2; r.position.y = (HW * i) / 4; w.add(r); }
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 8, 20), metal); hook.position.y = HW + 0.03; w.add(hook);
    // 비커와 물
    const R = 0.46, HB = 1.22;
    const beaker = vessel(R, HB, { opacity: 0.22 }); beaker.position.y = HB / 2 + 0.005; g.add(beaker);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.012, 8, 60), mat(0x9db4cf, { roughness: 0.2 })); rim.rotation.x = Math.PI / 2; rim.position.y = HB + 0.005; g.add(rim);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.965, R * 0.965, 1, 48), new THREE.MeshPhysicalMaterial({ color: 0x5aa8e6, transparent: true, opacity: 0.34, roughness: 0.08, depthWrite: false }));
    water.geometry.translate(0, 0.5, 0); water.position.y = 0.02; g.add(water);
    const surf = new THREE.Mesh(new THREE.TorusGeometry(R * 0.96, 0.008, 6, 60), mat(0x2f7fc4)); surf.rotation.x = Math.PI / 2; g.add(surf);
    const up = arrowMesh(THREE, 0x1f8a5b, 0.032); g.add(up);
    const upL = label('물이 위로 미는 힘', { size: 0.14 }); g.add(upL);

    g.userData.set = (state, t, { running, ran }) => {
      const bottom = ran ? BOTTOM[state.c] : running ? bottomAt(state.c, t) : AIR;
      const [h, f] = surface(bottom);
      water.scale.y = h - 0.02; surf.position.y = h;
      w.position.y = bottom;
      const scaleBottom = bottom + HW + 0.72;
      sc.position.y = scaleBottom;
      string.set(V(0, bottom + HW + 0.06, 0), V(0, scaleBottom, 0));
      arm.set(V(-0.86, scaleBottom + 0.9, -0.2), V(0, scaleBottom + 0.9, 0)); clampBox.position.set(-0.86, scaleBottom + 0.9, -0.2);
      const N = value(bottom);
      needle.position.y = 0.78 - 0.04 - (N / 5) * (0.74 * 600 / 700);
      const len = f * 0.55;
      up.set(V(0.25, Math.max(0.05, bottom - 0.02), 0.3), V(0, 1, 0), running || ran ? len : 0);
      upL.visible = (running || ran) && f > 0.05; upL.position.set(0.72, Math.max(0.05, bottom) + len * 0.5, 0.3);
    };
    return g;
  };
  return {
    aria: '용수철저울에 매단 원기둥 추를 비커의 물에 넣는 3D. 눈금이 어떻게 달라지는지 읽어요.',
    controls: [{ key: 'c', label: '잠긴 정도', options: names.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.16, phi: 1.4, frame: [[-1.1, 0, -0.4], [1.0, 3.2, 0.4]] } },
    readouts: [['s', '잠긴 정도'], ['n', '저울 눈금']],
    read: (s) => ({ s: names[s.c], n: `${reads[s.c].toFixed(1)} N` }),
    live: (s, t) => ({ s: '내리는 중', n: `${value(bottomAt(s.c, t)).toFixed(1)} N` }),
    runLabel: (s) => (s.c ? '저울 내리기' : '눈금 읽기'),
    duration: () => DUR,
    columns: ['잠긴 정도', Q.table.rows[0][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], reads[s.c].toFixed(1)] }),
    tips: {
      ready: (s) => (s.c ? `「${names[s.c]}」까지 내리면 눈금이 어떻게 될까요?` : '추가 공기 중에 있어요. 먼저 눈금을 읽어요.'),
      running: () => '저울을 천천히 내려요. 눈금을 잘 봐요.',
      done: () => '지금 눈금을 「표에 적기」로 남겨요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '네 번을 모두 적었어요. 눈금이 줄어든 때와 그대로인 때를 견줘 봐요.',
    note: '추는 바닥이나 벽에 닿지 않게 해요. 초록 화살표의 길이는 물에 잠긴 부분이 클수록 길어져요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
