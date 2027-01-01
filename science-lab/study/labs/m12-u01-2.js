// 중1 힘의 작용 · 탐구 2 — 용수철에 추를 매달아 늘어난 길이 재기(탄성력).
import { mountLabFrame } from '../lab-frame.js';
import { rodMesh, arrowMesh } from './util.js';

// 1 cm의 화면 길이, 용수철 윗점, 추가 없을 때 아랫점, 실행 시간
const CM = 0.085, TOP = 2.37, END = 1.9, DUR = 2.2;

export function spec(Q) {
  // 추 0~4 N일 때 늘어난 길이
  const cm = Q.table.rows[0].slice(1).map(Number);
  const weights = Q.table.head.slice(1).map(Number);
  const ext = (n, t) => cm[n] * CM * (1 - Math.exp(-3.2 * t) * Math.cos(9 * t));

  const build = ({ THREE, mat, label, labTable, ringStand, coilSpring, ruler, hookWeight }) => {
    const g = new THREE.Group();
    g.add(labTable(2.6, 1.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const metal = mat(0xb9c3d1, { metalness: 0.85, roughness: 0.25 });
    const stand = ringStand({ h: TOP + 0.24, armY: TOP + 0.12, armLen: 0.82 });
    stand.position.x = -stand.tip.x; g.add(stand);
    const spring = coilSpring({ turns: 14, r: 0.085, len: TOP - END }); g.add(spring);
    // 자: 0 cm가 추 없을 때의 아랫점
    const rule = ruler({ cm: 14, unit: CM, width: 0.24 });
    rule.position.set(0.37, END - rule.yOf(0), -0.01); g.add(rule);
    const ruleBottom = rule.position.y;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.06, 40), mat(0x2f3b55, { metalness: 0.4, roughness: 0.4 })); foot.position.set(0.37, 0.03, -0.08); foot.castShadow = true; g.add(foot);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, ruleBottom + 0.3, 16), metal); post.position.set(0.37, (ruleBottom + 0.3) / 2, -0.06); post.castShadow = true; g.add(post);
    const pointer = rodMesh(THREE, mat(0xd8342a, { emissive: 0xd8342a, emissiveIntensity: 0.25 }), 0.011); g.add(pointer);
    // 고리와 추(1 N짜리 네 개)
    const hang = rodMesh(THREE, metal, 0.011); g.add(hang);
    const ws = weights.slice(1).map(() => { const w = hookWeight({ r: 0.13, h: 0.11, text: '1 N' }); g.add(w); return w; });
    const up = arrowMesh(THREE, 0x2456c4), down = arrowMesh(THREE, 0xc2452d); g.add(up, down);
    const upL = label('탄성력', { size: 0.15 }), downL = label('중력', { size: 0.15 }); g.add(upL, downL);

    g.userData.set = (state, t, { running, ran }) => {
      const n = state.c, hung = (running || ran) && n > 0;
      const e = ran ? cm[n] * CM : running ? ext(n, t) : 0;
      const end = END - e;
      spring.setLength(TOP - end); spring.position.y = end;
      pointer.set(V(0.07, end, 0.02), V(0.33, end, 0.02));
      const bottomHook = end - 0.07; hang.set(V(0, end + 0.02, 0), V(0, bottomHook, 0));
      ws.forEach((w, i) => {
        if (hung && i < n) w.position.set(0, bottomHook - 0.16 - i * 0.15, 0);
        else w.position.set(0.76 + (i % 2) * 0.3, 0, 0.3 - Math.floor(i / 2) * 0.34);
      });
      const mid = bottomHook - 0.1 - ((n - 1) * 0.15) / 2, len = n * 0.11;
      up.set(V(-0.22, mid, 0.16), V(0, 1, 0), ran ? len : 0); down.set(V(-0.34, mid, 0.16), V(0, -1, 0), ran ? len : 0);
      upL.visible = downL.visible = ran && n > 0;
      upL.position.set(-0.56, mid + Math.max(0.12, len * 0.7), 0.16); downL.position.set(-0.6, mid - Math.max(0.06, len * 0.6), 0.16);
    };
    return g;
  };

  // 적은 값으로 그래프를 그린다(가로: 추의 무게, 세로: 늘어난 길이)
  const graph = (rows) => {
    const W = 320, H = 210, x = (v) => 44 + v * 62, y = (v) => 178 - v * 12.5;
    const grid = [0, 1, 2, 3, 4].map((v) => `<line x1="${x(v)}" y1="${y(0)}" x2="${x(v)}" y2="${y(12)}" stroke="#e0e9f8"/><text x="${x(v)}" y="195" text-anchor="middle">${v}</text>`).join('')
      + [0, 3, 6, 9, 12].map((v) => `<line x1="${x(0)}" y1="${y(v)}" x2="${x(4)}" y2="${y(v)}" stroke="#e0e9f8"/><text x="36" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
    const pts = rows.map((r) => [Number(r.cells[0]), Number(r.cells[1])]);
    const line = pts.length > 1 ? `<polyline points="${pts.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" stroke="#2456c4" stroke-width="2.5"/>` : '';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="추의 무게와 늘어난 길이 그래프" font-size="12" fill="#1b2340">${grid}
      <line x1="${x(0)}" y1="${y(0)}" x2="${x(4) + 6}" y2="${y(0)}" stroke="#1b2340" stroke-width="1.5"/><line x1="${x(0)}" y1="${y(0)}" x2="${x(0)}" y2="${y(12) - 6}" stroke="#1b2340" stroke-width="1.5"/>
      ${line}${pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="5" fill="#2456c4"/>`).join('')}
      <text x="${W - 4}" y="208" text-anchor="end">추의 무게(N)</text><text x="6" y="12">늘어난 길이(cm)</text></svg>`;
  };

  return {
    aria: '스탠드에 건 용수철에 추를 매다는 3D. 자로 늘어난 길이를 읽어요.',
    controls: [{ key: 'c', label: '추의 수', options: weights.map((w, i) => [i, `${i}개`]) }],
    shape: 'tall',
    initial: { c: 1 },
    scene: { build, view: { theta: -0.12, phi: 1.42, frame: [[-1.25, 0, -0.35], [1.2, 2.62, 0.35]] } },
    readouts: [['w', '추의 무게'], ['l', '늘어난 길이']],
    read: (s) => ({ w: `${weights[s.c]} N`, l: `${cm[s.c]} cm` }),
    live: (s, t) => ({ w: `${weights[s.c]} N`, l: `${(ext(s.c, t) / CM).toFixed(1)} cm` }),
    runLabel: (s) => (s.c ? `추 ${s.c}개 매달기` : '눈금 확인하기'),
    duration: () => DUR,
    columns: ['추의 무게(N)', '늘어난 길이(cm)'],
    row: (s) => ({ id: s.c, order: s.c, cells: [weights[s.c], cm[s.c]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `1 N짜리 추 ${s.c}개를 매달면 용수철이 얼마나 늘어날까요?` : '추가 없을 때 용수철 끝이 자의 0 눈금에 있어요.'),
      running: () => '용수철이 흔들리다가 멈춰요.',
      done: () => '용수철 끝이 가리키는 눈금을 「표에 적기」로 남겨요.',
    },
    autoList: weights.map((_, i) => ({ c: i })),
    autoEnd: '다섯 번을 모두 적었어요. 그래프의 점들이 어떤 모양으로 놓였는지 살펴봐요.',
    note: '추 하나의 무게는 1 N이에요. 화살표는 매달린 추에 작용하는 두 힘이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
