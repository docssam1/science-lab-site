// 중2 물질의 특성 · 탐구 2 — 금속 조각의 질량을 저울로 재고, 눈금실린더에 담가 늘어난 눈금으로 부피를 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, swapLabel } from './util.js';

const DUR = 5.4;
const COLOR = { A: 0xdfe4ea, B: 0x6d727c, C: 0xc4876a, D: 0xdfe4ea };

export function spec(Q) {
  const ids = Q.table.head.slice(1);
  const [M, V0, V1] = [0, 1, 2].map((i) => Q.table.rows[i].slice(1));
  const names = Q.table.rows.map((r) => r[0]);

  const build = ({ THREE, mat, label, labTable, graduatedCylinder, digitalBalance, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(4.9, 2.2));
    const BX = -1.15, CX = 0.05;
    const bal = digitalBalance({ reading: '0.0 g' }); bal.position.set(BX, 0, 0.1); g.add(bal);
    const cylH = 2.3, R = 0.3;
    const grad = graduatedCylinder({ h: cylH, r: R, max: 100, level: 1, tint: 0x3f9ff0, opacity: 0.5 }); grad.position.set(CX, 0, 0.1); g.add(grad);
    // 처음 눈금 표시 고리
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R + 0.03, 0.012, 8, 72), mat(0xd8342a, { roughness: 0.3 }));
    ring.rotation.x = Math.PI / 2; ring.position.set(CX, grad.yOf(Number(V0[0])), 0.1); g.add(ring);

    // 금속 조각 네 개(부피에 비례한 길이)
    const pieces = ids.map((id, i) => {
      const h = (Number(V1[i]) - Number(V0[i])) * 0.028 + 0.02;
      const m = new THREE.MeshPhysicalMaterial({ color: COLOR[id], metalness: 0.82, roughness: 0.3, clearcoat: 0.4, envMapIntensity: 1.2 });
      const p = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, h, 48), m); body.castShadow = true;
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 8, 24), m); hook.position.y = h / 2 + 0.03;
      p.add(body, hook); p.userData.h = h; p.userData.home = new THREE.Vector3(-2.38 + (i % 2) * 0.43, h / 2, i < 2 ? 0.65 : -0.05);
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d');
      c.fillStyle = '#1b2340'; c.font = '900 92px Pretendard, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(id, 64, 68);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const letter = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false }));
      letter.position.set(0, 0, 0.18); letter.renderOrder = 12; p.add(letter);
      g.add(p); return p;
    });
    const thread = rodMesh(THREE, mat(0x4a4f5b, { roughness: 0.8 }), 0.008); g.add(thread);

    // 눈금 확대 판
    const cv = document.createElement('canvas'); cv.width = 560; cv.height = 900;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const board = new THREE.Group(); board.position.set(1.44, 0, 0.05); board.rotation.y = -0.08; g.add(board);
    const frame = new THREE.Mesh(roundedBoxGeometry(1.36, 2.14, 0.07, 0.03), mat(0x2f3b55, { roughness: 0.4 })); frame.position.y = 1.14; frame.castShadow = true;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 2.06), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.set(0, 1.14, 0.037);
    board.add(frame, face);
    let shown = '';
    const LO = 40, HI = 75, Y = (ml) => 860 - ((ml - LO) / (HI - LO)) * 720;
    const draw = (ml, start) => {
      const key = ml.toFixed(1); if (key === shown) return; shown = key;
      const c = cv.getContext('2d');
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 560, 900);
      c.fillStyle = '#1b2340'; c.font = '800 54px Pretendard, sans-serif'; c.textAlign = 'center'; c.fillText('눈금 크게 보기', 280, 80);
      c.fillStyle = '#eef5fd'; c.fillRect(150, 110, 260, 770);
      const y = Y(ml);
      c.fillStyle = '#8cc4f6'; c.beginPath(); c.moveTo(150, y - 12); c.quadraticCurveTo(280, y + 14, 410, y - 12); c.lineTo(410, 880); c.lineTo(150, 880); c.fill();
      c.strokeStyle = '#14639f'; c.lineWidth = 8; c.beginPath(); c.moveTo(150, y - 12); c.quadraticCurveTo(280, y + 14, 410, y - 12); c.stroke();
      c.strokeStyle = c.fillStyle = '#1b2340'; c.textAlign = 'right'; c.font = '800 48px Pretendard, sans-serif';
      for (let v = LO; v <= HI; v++) {
        const big = v % 10 === 0, mid = v % 5 === 0;
        c.lineWidth = big ? 7 : mid ? 5 : 3; c.beginPath(); c.moveTo(150, Y(v)); c.lineTo(150 + (big ? 110 : mid ? 80 : 50), Y(v)); c.stroke();
        if (mid) c.fillText(String(v), 132, Y(v) + 16);
      }
      c.setLineDash([16, 12]); c.strokeStyle = '#d8342a'; c.lineWidth = 6; c.beginPath(); c.moveTo(150, Y(start)); c.lineTo(420, Y(start)); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#d8342a'; c.textAlign = 'left'; c.font = '800 40px Pretendard, sans-serif'; c.fillText('처음', 430, Y(start) + 14);
      c.fillStyle = '#14639f'; c.beginPath(); c.moveTo(416, y); c.lineTo(450, y - 20); c.lineTo(450, y + 20); c.fill();
      c.font = '900 44px Pretendard, sans-serif';
      if (Math.abs(ml - start) > 1.5) c.fillText(ml.toFixed(1), 458, y + 15);
      tex.needsUpdate = true;
    };
    const tag = swapLabel(THREE, label, { size: 0.19 }); tag.position.set(BX, 0.95, 0.1); g.add(tag);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.i, now = ran ? DUR : running ? t : 0;
      const p = pieces[i], h = p.userData.h, v0 = Number(V0[i]), v1 = Number(V1[i]);
      const onPan = smooth(0.1, 0.9, now), lift = smooth(2.2, 3.0, now), over = smooth(3.0, 3.6, now), down = smooth(3.6, 4.8, now);
      pieces.forEach((q) => { q.position.copy(q.userData.home); });
      const home = p.userData.home, panY = bal.panY + h / 2, hiY = cylH + h / 2 + 0.16, restY = 0.13 + h / 2;
      let x = home.x + (BX - home.x) * onPan, y = home.y + (panY - home.y) * onPan + Math.sin(Math.PI * onPan) * 0.45, z = home.z + (0.1 - home.z) * onPan;
      if (lift > 0) { y = panY + (hiY - panY) * lift; x = BX + (CX - BX) * over; }
      if (down > 0) { x = CX; y = hiY + (restY - hiY) * down; }
      p.position.set(x, y, z);
      // 잠긴 만큼 물이 올라가요
      const waterY = grad.yOf(v0 + (v1 - v0) * clamp(down));
      const sunk = down > 0 ? clamp((waterY - (y - h / 2)) / h) : 0;
      const ml = v0 + (v1 - v0) * sunk;
      grad.setMl(ml);
      draw(ml, v0);
      thread.visible = lift > 0.01;
      if (thread.visible) thread.set(new THREE.Vector3(x, y + h / 2 + 0.05, z), new THREE.Vector3(x, Math.max(y + h / 2 + 0.06, cylH + 0.42), z));
      bal.setReading(onPan > 0.98 && lift < 0.02 ? `${M[i]} g` : '0.0 g');
      tag.set(now > 0.9 ? `${ids[i]} 조각 ${M[i]} g` : `${ids[i]} 조각`);
    };
    return g;
  };
  return {
    aria: '전자저울, 물이 든 눈금실린더, 금속 조각 네 개가 놓인 3D. 조각의 질량을 재고 실에 매달아 물에 담가 눈금 변화를 읽어요.',
    controls: [{ key: 'i', label: '금속 조각', options: ids.map((id, i) => [i, id]) }],
    initial: { i: 0 },
    scene: { build, view: { theta: 0, phi: 1.22, frame: [[-2.55, 0, -0.35], [2.15, 2.72, 0.9]] } },
    readouts: [['m', names[0]], ['a', names[1]], ['b', names[2]]],
    read: (s) => ({ m: M[s.i], a: V0[s.i], b: V1[s.i] }),
    live: (s, t) => ({ m: t > 0.9 ? M[s.i] : '재는 중', a: V0[s.i], b: '읽는 중' }),
    runLabel: '질량 재고 물에 담그기',
    duration: () => DUR,
    columns: [Q.table.head[0], ...names],
    row: (s) => ({ id: s.i, order: s.i, cells: [ids[s.i], M[s.i], V0[s.i], V1[s.i]] }),
    tips: {
      ready: (s) => `눈금실린더의 물은 ${V0[s.i]} mL예요. ${ids[s.i]} 조각을 담그면 눈금이 어떻게 될까요?`,
      running: () => '저울 숫자를 먼저 보고, 물 높이가 올라가는 것을 살펴봐요.',
      done: () => '늘어난 눈금이 조각의 부피예요. 「표에 적기」를 누르고 밀도를 구해 봐요.',
    },
    autoList: ids.map((_, i) => ({ i })),
    autoEnd: '네 조각을 모두 적었어요. 질량 ÷ 부피를 구해 같은 금속끼리 묶어 봐요.',
    note: '오른쪽 판은 눈금실린더의 눈금을 크게 나타낸 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
