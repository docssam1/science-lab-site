// 중1 힘의 작용 · 탐구 1 — 두 용수철저울로 카드를 양쪽에서 당겨 힘의 평형 조건 찾기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, arrowMesh, swapLabel } from './util.js';

const DUR = 2.4;
// 실이 저울 고리에 닿는 x(카드 가운데에서)
const HAND = 0.76;
// 조건마다 다른 것: 두 실이 카드에 매인 자리(z). 눈금·결과 글은 교재 표에서 읽는다.
const SETUP = [{ zl: 0, zr: 0, shift: 0 }, { zl: 0, zr: 0, shift: 0.38 }, { zl: -0.2, zr: 0.2, shift: 0 }];
const newton = (s) => parseFloat(s) || 0;

export function spec(Q) {
  // [조건, 왼쪽, 오른쪽, 두 실, 카드]
  const R = Q.table.rows;
  const build = ({ THREE, mat, glossMat, label, roundedBoxGeometry, labTable, springScale }) => {
    const g = new THREE.Group();
    g.add(labTable(5, 2.3));
    // 모눈종이
    const cv = document.createElement('canvas'); cv.width = 920; cv.height = 360; const c = cv.getContext('2d');
    c.fillStyle = '#fbfcff'; c.fillRect(0, 0, 920, 360);
    for (let x = 0, i = 0; x <= 920; x += 23, i++) { c.strokeStyle = i % 4 ? '#dbe5f5' : '#a9bede'; c.lineWidth = i % 4 ? 1.5 : 2.5; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 360); c.stroke(); }
    for (let y = 0, i = 0; y <= 360; y += 22.5, i++) { c.strokeStyle = i % 4 ? '#dbe5f5' : '#a9bede'; c.lineWidth = i % 4 ? 1.5 : 2.5; c.beginPath(); c.moveTo(0, y); c.lineTo(920, y); c.stroke(); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.8), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, envMapIntensity: 0.35 }));
    paper.rotation.x = -Math.PI / 2; paper.position.y = 0.006; paper.receiveShadow = true; g.add(paper);

    // 카드와 실을 매는 고리 구멍
    const card = new THREE.Group(); g.add(card);
    const board = new THREE.Mesh(roundedBoxGeometry(0.86, 0.05, 0.56, 0.022), glossMat(0xf5c93c, { roughness: 0.4 })); board.position.y = 0.04; board.castShadow = true; board.receiveShadow = true; card.add(board);
    const inner = new THREE.Mesh(roundedBoxGeometry(0.44, 0.006, 0.34, 0.003), mat(0xffe38a, { roughness: 0.55 })); inner.position.y = 0.067; card.add(inner);
    const ringMat = mat(0xcfd6e2, { metalness: 0.8, roughness: 0.25 });
    for (const x of [-0.36, 0.36]) for (const z of [-0.2, 0, 0.2]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.01, 10, 24), ringMat); h.rotation.x = -Math.PI / 2; h.position.set(x, 0.07, z); h.castShadow = true; card.add(h); }

    // 눕혀 놓은 용수철저울 두 개(갈고리가 카드 쪽)
    const left = springScale({ lying: true, dir: 1, w: 0.66, h: 0.9, color: 0x2456c4 });
    const right = springScale({ lying: true, dir: -1, w: 0.66, h: 0.9, color: 0x1f8a5b });
    g.add(left, right);
    const string = mat(0x3d424f, { roughness: 0.9 });
    const sl = rodMesh(THREE, string, 0.012), sr = rodMesh(THREE, string, 0.012); g.add(sl, sr);
    const fl = arrowMesh(THREE, 0x2456c4, 0.032), fr = arrowMesh(THREE, 0x1f8a5b, 0.032); g.add(fl, fr);
    const nl = swapLabel(THREE, label, { size: 0.19 }), nr = swapLabel(THREE, label, { size: 0.19 }); g.add(nl, nr);
    const hold = label('카드를 잡고 있어요', { size: 0.16 }); hold.position.set(0, 0.2, -0.86); g.add(hold);

    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    g.userData.set = (state, t, { running, ran }) => {
      const S = SETUP[state.c], row = R[state.c], k = ran ? 1 : running ? smooth(0.3, DUR - 0.3, t) : 0;
      const dx = -S.shift * k;
      // 어긋난 실: 두 고리를 잇는 직선 위에 두 매듭이 올 때까지 카드가 돈다
      const a0 = Math.atan2(S.zr - S.zl, 0.72), a1 = Math.atan2(S.zr - S.zl, HAND * 2), turn = (a0 - a1) * k;
      card.position.x = dx; card.rotation.y = turn;
      const knot = (x, z) => V(dx + x * Math.cos(turn) + z * Math.sin(turn), 0.08, -x * Math.sin(turn) + z * Math.cos(turn));
      const pl = knot(-0.36, S.zl), pr = knot(0.36, S.zr);
      const hl = V(dx - HAND, left.hook.y, S.zl), hr = V(dx + HAND, right.hook.y, S.zr);
      left.position.set(hl.x - left.hook.x, 0, S.zl); right.position.set(hr.x - right.hook.x, 0, S.zr);
      sl.set(pl, hl); sr.set(pr, hr);
      const L = newton(row[1]), Rr = newton(row[2]);
      left.setValue(L); right.setValue(Rr);
      nl.set(row[1]); nr.set(row[2]);
      nl.position.set(left.position.x, 0.3, S.zl - 0.6); nr.position.set(right.position.x, 0.3, S.zr - 0.6);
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
    scene: { build, view: { theta: 0, phi: 0.56, frame: [[-2.12, 0, -0.74], [2.12, 0.35, 0.5]] } },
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
