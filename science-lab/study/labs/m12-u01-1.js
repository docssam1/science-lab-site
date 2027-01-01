// 중1 힘의 작용 · 탐구 1 — 두 용수철저울로 카드를 양쪽에서 당겨 힘의 평형 조건 찾기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, arrowMesh, swapLabel } from './util.js';

const DUR = 2.4;
// 조건마다 다른 것: 두 실이 카드에 매인 자리(z). 눈금·결과 글은 교재 표에서 읽는다.
const SETUP = [{ zl: 0, zr: 0, shift: 0 }, { zl: 0, zr: 0, shift: 0.38 }, { zl: -0.2, zr: 0.2, shift: 0 }];
const newton = (s) => parseFloat(s) || 0;

export function spec(Q) {
  const R = Q.table.rows;   // [조건, 왼쪽, 오른쪽, 두 실, 카드]
  const build = ({ THREE, mat, label, roundedBoxGeometry, labTable }) => {
    const g = new THREE.Group();
    g.add(labTable(4.4, 2.2));
    const cv = document.createElement('canvas'); cv.width = 760; cv.height = 360; const c = cv.getContext('2d');
    c.fillStyle = '#fbfcff'; c.fillRect(0, 0, 760, 360); c.strokeStyle = '#c9d6ee'; c.lineWidth = 2;
    for (let x = 0; x <= 760; x += 38) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 360); c.stroke(); }
    for (let y = 0; y <= 360; y += 36) { c.beginPath(); c.moveTo(0, y); c.lineTo(760, y); c.stroke(); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.8), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
    paper.rotation.x = -Math.PI / 2; paper.position.y = 0.006; paper.receiveShadow = true; g.add(paper);

    const card = new THREE.Group(); g.add(card);
    const board = new THREE.Mesh(roundedBoxGeometry(0.86, 0.05, 0.56, 0.02), mat(0xf4d35e, { roughness: 0.6 })); board.position.y = 0.04; board.castShadow = true; card.add(board);
    for (const x of [-0.36, 0.36]) for (const z of [-0.2, 0, 0.2]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.008, 8, 20), mat(0x8a6d1d)); h.rotation.x = -Math.PI / 2; h.position.set(x, 0.07, z); card.add(h); }

    const scale = (color) => {
      const s = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.62, 32), mat(color, { roughness: 0.35 })); body.rotation.z = Math.PI / 2; body.position.y = 0.11; body.castShadow = true; s.add(body);
      const window_ = new THREE.Mesh(roundedBoxGeometry(0.42, 0.015, 0.09, 0.005), mat(0xffffff)); window_.position.y = 0.212; s.add(window_);
      for (let i = 0; i <= 5; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.004, i % 5 ? 0.04 : 0.07), mat(0x1b2340)); m.position.set(-0.18 + i * 0.072, 0.222, 0); s.add(m); }
      const needle = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.012, 0.085), mat(0xc2452d)); needle.position.y = 0.226; s.add(needle);
      s.needle = needle; g.add(s); return s;
    };
    const left = scale(0x2456c4), right = scale(0x1f8a5b);
    const string = mat(0x4a4f5c, { roughness: 0.9 });
    const sl = rodMesh(THREE, string, 0.01), sr = rodMesh(THREE, string, 0.01); g.add(sl, sr);
    const fl = arrowMesh(THREE, 0x2456c4, 0.03), fr = arrowMesh(THREE, 0x1f8a5b, 0.03); g.add(fl, fr);
    const nl = swapLabel(THREE, label, { size: 0.17 }), nr = swapLabel(THREE, label, { size: 0.17 }); g.add(nl, nr);
    const hold = label('카드를 잡고 있어요', { size: 0.15 }); hold.position.set(0, 0.42, -0.45); g.add(hold);

    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    g.userData.set = (state, t, { running, ran }) => {
      const S = SETUP[state.c], row = R[state.c], k = ran ? 1 : running ? smooth(0.3, DUR - 0.3, t) : 0;
      const HAND = 1.06;   // 실이 저울 고리에 닿는 x
      const dx = -S.shift * k;
      // 어긋난 실: 두 고리를 잇는 직선 위에 두 매듭이 올 때까지 카드가 돈다
      const a0 = Math.atan2(S.zr - S.zl, 0.72), a1 = Math.atan2(S.zr - S.zl, HAND * 2), turn = (a0 - a1) * k;
      card.position.x = dx; card.rotation.y = turn;
      const knot = (x, z) => V(dx + x * Math.cos(turn) + z * Math.sin(turn), 0.08, -x * Math.sin(turn) + z * Math.cos(turn));
      const pl = knot(-0.36, S.zl), pr = knot(0.36, S.zr);
      const hl = V(dx - HAND, 0.11, S.zl), hr = V(dx + HAND, 0.11, S.zr);
      left.position.set(hl.x - 0.31, 0, S.zl); right.position.set(hr.x + 0.31, 0, S.zr);
      sl.set(pl, hl); sr.set(pr, hr);
      const L = newton(row[1]), Rr = newton(row[2]);
      left.needle.position.x = -0.18 + L * 0.072; right.needle.position.x = 0.18 - Rr * 0.072;
      nl.set(row[1]); nr.set(row[2]);
      nl.position.set(left.position.x, 0.46, S.zl); nr.position.set(right.position.x, 0.46, S.zr);
      // 힘 화살표(길이는 눈금에 비례). 매듭에서 고리 쪽으로
      const show = ran || (running && t > 0.15);
      fl.set(V(pl.x, 0.3, pl.z), V(hl.x - pl.x, 0, hl.z - pl.z), show ? L * 0.16 : 0);
      fr.set(V(pr.x, 0.3, pr.z), V(hr.x - pr.x, 0, hr.z - pr.z), show ? Rr * 0.16 : 0);
      hold.visible = !running && !ran;
    };
    return g;
  };
  return {
    aria: '두 용수철저울로 카드를 양쪽에서 당기는 3D. 손을 놓으면 카드가 움직이는지 살펴봐요.',
    controls: [{ key: 'c', label: '당기는 방법', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 0.7, frame: [[-1.8, 0, -0.75], [1.8, 0.55, 0.75]] } },
    readouts: [['l', '왼쪽 눈금'], ['r', '오른쪽 눈금'], ['line', '두 실'], ['card', '카드']],
    read: (s) => ({ l: R[s.c][1], r: R[s.c][2], line: R[s.c][3], card: R[s.c][4] }),
    live: (s) => ({ l: R[s.c][1], r: R[s.c][2], line: SETUP[s.c].zl === SETUP[s.c].zr ? '일직선' : '어긋남', card: '?' }),
    runLabel: '손 놓기',
    duration: () => DUR,
    columns: ['당기는 방법', ...Q.table.head.slice(1)],
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0]}처럼 당기고 카드를 잡고 있어요. 손을 놓으면 어떻게 될까요?`,
      running: () => '손을 놓았어요. 카드를 잘 봐요.',
      done: () => '두 눈금과 두 실의 모양, 카드의 움직임을 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 가지를 모두 적었어요. 카드가 움직이지 않은 것은 어느 것인지, 무엇이 같았는지 살펴봐요.',
    note: '화살표 길이는 당기는 힘의 크기예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
export const _test = { SETUP, clamp };
