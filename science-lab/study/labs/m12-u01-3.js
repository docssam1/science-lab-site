// 중1 힘의 작용 · 탐구 3 — 용수철저울에 매단 추를 물에 넣으며 눈금 읽기(부력).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, arrowMesh } from './util.js';

// 추 높이, 처음 물 높이, 다 잠길 때 물이 올라오는 높이
const DUR = 2.4, HW = 0.5, WATER = 0.92, RISE = 0.09;
// 공기 중일 때 추 밑면 높이, 추 윗면에서 저울 갈고리까지
const AIR = 1.2, GAP = 0.24;

export function spec(Q) {
  // 4.0 · 3.4 · 2.8 · 2.8
  const names = Q.table.head.slice(1), reads = Q.table.rows[0].slice(1).map(Number);
  const air = reads[0], full = reads[2];
  // 목표 밑면 높이: 반만 잠김·다 잠김·더 깊이. 잠기면 물 높이도 올라온다
  const BOTTOM = [AIR, WATER + RISE / 2 - HW / 2, WATER + RISE - HW - 0.06, WATER + RISE - HW - 0.34];
  // 밑면 높이 → [물 높이, 잠긴 비율]
  const surface = (bottom) => {
    const f = clamp((WATER - bottom) / (HW - RISE));
    return [WATER + RISE * f, f];
  };
  const bottomAt = (c, t) => AIR + (BOTTOM[c] - AIR) * smooth(0.1, DUR - 0.4, t);
  const value = (bottom) => air - (air - full) * surface(bottom)[1];

  const build = ({ THREE, mat, label, labTable, ringStand, springScale, hookWeight, beaker }) => {
    const g = new THREE.Group();
    g.add(labTable(3.1, 1.5));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    // 스탠드: 팔 높이를 저울 위 고리에 맞춰 함께 내린다
    const stand = ringStand({ h: 3.74, armLen: 1.14 });
    stand.position.x = -stand.tip.x; g.add(stand);
    // 용수철저울: 눈금판 0~5 N
    const sc = springScale({ max: 5, w: 0.66, h: 1.15 }); g.add(sc);
    const string = rodMesh(THREE, mat(0x3d424f), 0.01); g.add(string);
    // 추(원기둥, 높이의 4등분 선)
    const w = hookWeight({ r: 0.17, h: HW }); g.add(w);
    const lineMat = mat(0x5b4513, { metalness: 0.5, roughness: 0.4 });
    for (const k of [0.5, 0.75]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.171, 0.005, 8, 48), lineMat); r.rotation.x = Math.PI / 2; r.position.y = HW * k; w.add(r); }
    // 비커와 물
    const cup = beaker({ r: 0.46, h: 1.1, level: WATER, tint: 0x3f9be8, opacity: 0.28 });
    cup.rotation.y = -0.75; g.add(cup);
    const up = arrowMesh(THREE, 0x1f8a5b, 0.034); g.add(up);
    const upL = label('물이 위로 미는 힘', { size: 0.17 }); g.add(upL);

    g.userData.set = (state, t, { running, ran }) => {
      const bottom = ran ? BOTTOM[state.c] : running ? bottomAt(state.c, t) : AIR;
      const [h, f] = surface(bottom);
      cup.setLevel(h);
      w.position.y = bottom;
      const scaleBottom = bottom + HW + GAP;
      sc.position.y = scaleBottom;
      sc.setValue(value(bottom));
      string.set(V(0, bottom + HW + 0.06, 0), V(0, scaleBottom + 0.02, 0));
      stand.setArm(scaleBottom + sc.height - 0.01 + 0.1);
      const len = f * 0.55;
      up.set(V(0.27, Math.max(0.05, bottom - 0.02), 0.3), V(0, 1, 0), running || ran ? len : 0);
      upL.visible = (running || ran) && f > 0.05; upL.position.set(1.0, Math.max(0.05, bottom) + len * 0.5, 0.3);
    };
    return g;
  };
  return {
    aria: '용수철저울에 매단 원기둥 추를 비커의 물에 넣는 3D. 눈금이 어떻게 달라지는지 읽어요.',
    controls: [{ key: 'c', label: '잠긴 정도', options: names.map((n, i) => [i, n]) }],
    shape: 'tall',
    initial: { c: 0 },
    scene: { build, view: { theta: 0.16, phi: 1.4, frame: [[-1.4, 0, -0.4], [1.3, 3.62, 0.4]] } },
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
