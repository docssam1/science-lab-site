// 통합과학1 시스템과 상호작용 · 탐구 2 — 자유 낙하와 수평으로 던진 공을 동시에 놓고 다중 섬광으로 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

// 화면에서 0.1초를 나타내는 시간, 놓기 전 기다리는 시간
const SLOW = 0.8, LEAD = 0.5;
// 1 cm의 길이, 공을 놓는 높이, A와 B가 처음 있는 자리
const UNIT = 0.034, TOP = 3.15, XA = -0.5, XB = 0;

export function spec(Q) {
  // head: 시간(s) · A가 떨어진 거리 · B가 떨어진 거리 · B의 수평 거리
  const H = Q.table.head, R = Q.table.rows;
  const idx = R.map((_, j) => j + 1);
  // 시각 번호 u에서의 값. 낙하 거리는 제곱근이 고르게 늘고, 수평 거리는 고르게 는다.
  const at = (col, u, root) => {
    const v = (n) => (n ? Number(R[n - 1][col]) : 0);
    const a = Math.floor(clamp(u, 0, R.length)), b = Math.min(a + 1, R.length), f = u - a;
    if (!root) return v(a) + (v(b) - v(a)) * f;
    const p = Math.sqrt(v(a)), q = Math.sqrt(v(b));
    return (p + (q - p) * f) ** 2;
  };
  const far = Math.max(...R.map((r) => Number(r[3]))), deep = Math.max(...R.map((r) => Number(r[1])));

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, ball }) => {
    const g = new THREE.Group();
    g.add(labTable(5.4, 1.9));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const steel = mat(0x8d98ac, { metalness: 0.85, roughness: 0.28 });
    const navy = glossMat(0x2a2f3d, { roughness: 0.4 });
    const brass = mat(0xd3a84a, { metalness: 0.85, roughness: 0.25 });
    // 눈금 판: 가로·세로 10 cm마다 선, 20 cm마다 굵은 선
    const L = -30, Rt = far + 12, U0 = -8, D = deep + 8;
    const px = 6;
    const cv = document.createElement('canvas'); cv.width = (Rt - L) * px; cv.height = (D - U0) * px;
    const c = cv.getContext('2d');
    c.fillStyle = '#243046'; c.fillRect(0, 0, cv.width, cv.height);
    const X = (cm) => (cm - L) * px, Y = (cm) => (cm - U0) * px;
    c.lineWidth = 1.5;
    for (let v = -20; v <= Rt; v += 10) { c.strokeStyle = v % 20 ? 'rgba(190,210,240,.22)' : 'rgba(210,228,255,.55)'; c.beginPath(); c.moveTo(X(v), 0); c.lineTo(X(v), cv.height); c.stroke(); }
    for (let v = 0; v <= D; v += 10) { c.strokeStyle = v % 20 ? 'rgba(190,210,240,.22)' : 'rgba(210,228,255,.55)'; c.beginPath(); c.moveTo(0, Y(v)); c.lineTo(cv.width, Y(v)); c.stroke(); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const bw = (Rt - L) * UNIT, bh = (D - U0) * UNIT;
    const board = part(new THREE.PlaneGeometry(bw, bh), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 }), XB + (L + Rt) / 2 * UNIT, TOP - (U0 + D) / 2 * UNIT, -0.24);
    board.castShadow = false;
    part(roundedBoxGeometry(bw + 0.12, bh + 0.12, 0.06, 0.02), navy, board.position.x, board.position.y, -0.28);
    // 낙하 장치: 스탠드, 몸통, A를 잡는 걸쇠, B를 미는 용수철 밀대
    part(new THREE.CylinderGeometry(0.035, 0.035, TOP + 0.15, 20), steel, -0.98, (TOP + 0.15) / 2, 0);
    part(roundedBoxGeometry(0.46, 0.09, 0.5, 0.03), navy, -0.98, 0.045, 0);
    part(roundedBoxGeometry(0.8, 0.2, 0.3, 0.05), glossMat(0x2456c4), -0.6, TOP + 0.22, 0);
    part(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 16), brass, -0.98, TOP + 0.22, 0.17).rotation.x = Math.PI / 2;
    const latch = [-1, 1].map((s) => { const m = part(roundedBoxGeometry(0.035, 0.2, 0.14, 0.012), steel, XA + s * 0.125, TOP + 0.06, 0); return [m, s]; });
    // B를 얹는 받침과 밀대
    part(roundedBoxGeometry(0.28, 0.04, 0.22, 0.012), steel, XB - 0.14, TOP - 0.13, 0);
    part(roundedBoxGeometry(0.05, 0.24, 0.1, 0.012), navy, XB - 0.27, TOP + 0.0, 0);
    const plunger = new THREE.Group(); g.add(plunger);
    const rod = part(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 16), brass, 0, 0, 0, plunger); rod.rotation.z = Math.PI / 2;
    part(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 24), brass, 0.11, 0, 0, plunger).rotation.z = Math.PI / 2;
    // 받이 상자
    const bx = XB + far * UNIT + 0.12, cardboard = mat(0xb98a52, { roughness: 0.9 });
    part(new THREE.BoxGeometry(1.0, 0.04, 0.6), cardboard, bx, 0.02, 0.05);
    [[-0.5, 0.04, 0.6], [0.5, 0.04, 0.6]].forEach(([dx, w, d]) => part(new THREE.BoxGeometry(w, 0.18, d), cardboard, bx + dx, 0.11, 0.05));
    part(new THREE.BoxGeometry(1.0, 0.18, 0.04), cardboard, bx, 0.11, -0.25);
    part(new THREE.BoxGeometry(1.0, 0.1, 0.04), cardboard, bx, 0.07, 0.35);

    const rad = 0.13;
    const tinted = (color, opacity) => {
      const b = ball({ r: rad, kind: 'steel' });
      b.traverse((o) => {
        if (!o.isMesh) return;
        o.material = o.material.clone(); o.material.color.set(color);
        if (opacity < 1) { o.material.transparent = true; o.material.opacity = opacity; o.material.depthWrite = false; o.castShadow = false; }
      });
      g.add(b); return b;
    };
    const cols = [0xffb04a, 0x6fd0ff];
    const balls = cols.map((col) => tinted(col, 1));
    const ghosts = cols.map((col) => [0, ...idx].map(() => tinted(col, 0.68)));
    const put = (b, i, u) => b.position.set(i ? XB + at(3, u, false) * UNIT : XA, TOP - at(i ? 2 : 1, u, true) * UNIT - rad, 0);
    // 같은 시각의 두 공을 잇는 점선(실행이 끝난 뒤)
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xfff08a, toneMapped: false });
    const links = idx.map((n) => {
      const grp = new THREE.Group(); g.add(grp);
      const x1 = XA + rad, x2 = XB + Number(R[n - 1][3]) * UNIT - rad;
      for (let x = x1; x < x2 - 0.04; x += 0.13) part(new THREE.BoxGeometry(0.075, 0.018, 0.012), dashMat, x + 0.04, 0, -0.04, grp);
      grp.position.y = TOP - Number(R[n - 1][1]) * UNIT - rad;
      return grp;
    });
    const la = label('공 A', { size: 0.19 }); la.position.set(XA - 0.05, TOP + 0.55, 0); g.add(la);
    const lb = label('공 B', { size: 0.19 }); lb.position.set(XB + 0.32, TOP + 0.55, 0); g.add(lb);

    g.userData.set = (state, t, { running, ran }) => {
      const j = state.j;
      const u = ran ? j : running ? clamp((t - LEAD) / SLOW, 0, j) : 0;
      const go = running || ran ? smooth(LEAD - 0.12, LEAD, ran ? 9 : t) : 0;
      latch.forEach(([m, s]) => { m.position.x = XA + s * (0.125 + go * 0.1); });
      plunger.position.set(XB - 0.25 + go * 0.15, TOP - rad, 0);
      balls.forEach((b, i) => put(b, i, u));
      ghosts.forEach((list, i) => list.forEach((b, n) => {
        b.visible = (ran || running) && n <= j && n < u - 0.05;
        if (b.visible) put(b, i, n);
      }));
      links.forEach((l, i) => { l.visible = ran && i < j; });
    };
    return g;
  };
  return {
    aria: '눈금 판 앞에서 공 A는 그대로 놓고 공 B는 수평으로 동시에 내보내는 3D. 0.1초마다 지나간 자리를 견줘요.',
    controls: [{ key: 'j', label: '멈출 시각', options: idx.map((j) => [j, `${R[j - 1][0]}초`]) }],
    initial: { j: idx[0] },
    scene: { build, view: { theta: 0, phi: 1.49, frame: [[-1.25, 0, -0.25], [XB + far * UNIT + 0.65, TOP + 0.65, 0.3]] } },
    readouts: [['t', H[0]], ['a', H[1]], ['b', H[2]], ['x', H[3]]],
    read: (s) => { const r = R[s.j - 1]; return { t: r[0], a: r[1], b: r[2], x: r[3] }; },
    runLabel: '두 공 동시에 놓기',
    duration: (s) => LEAD + s.j * SLOW + 0.5,
    columns: H,
    row: (s) => ({ id: s.j, order: s.j, cells: R[s.j - 1].slice() }),
    tips: {
      ready: (s) => `A는 놓고 B는 옆으로 내보내요. ${R[s.j - 1][0]}초에 어느 공이 더 아래에 있을까요?`,
      running: () => '0.1초마다 지나간 자리가 남아요.',
      done: () => '노란 점선과 눈금 판을 살펴보고 「표에 적기」를 눌러요.',
    },
    autoList: idx.map((j) => ({ j })),
    autoEnd: '네 시각을 모두 적었어요. A와 B의 떨어진 거리, B의 수평 거리를 견줘 봐요.',
    note: '눈에 보이도록 느리게 나타내요. 가는 선은 10 cm, 굵은 선은 20 cm 간격이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
