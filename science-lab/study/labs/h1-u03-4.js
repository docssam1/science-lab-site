// 통합과학1 시스템과 상호작용 · 탐구 4 — 감자 막대를 용액에 담갔다 꺼내 질량을 재고, 양파 표피 세포를 현미경으로 보기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

// 저울 → 비커 → 담그기 → 닦고 저울로, 각 구간이 끝나는 시각
const T_IN = 1.0, T_SOAK = 3.6, T_OUT = 4.6, T_END = 5.2;

export function spec(Q) {
  // head: 용액 · 증류수 · 0.5 % · 1.0 % · 5 % / rows: 처음 질량, 30분 뒤 질량, 질량 변화(%)
  const H = Q.table.head, R = Q.table.rows;
  const names = H.slice(1);
  const num = (s) => Number(String(s).replace('−', '-').replace('+', ''));
  const before = (c) => num(R[0][c + 1]), after = (c) => num(R[1][c + 1]);
  // 양파 표피는 증류수와 가장 진한 소금물에서만 본다
  const onion = (c) => c === 0 || c === names.length - 1;
  const solName = (c) => (c === 0 ? names[c] : `${names[c]} 소금물`);

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, beaker, digitalBalance, microscope }) => {
    const g = new THREE.Group();
    g.add(labTable(5.2, 2.2));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const XB = -1.5, XC = -0.1, XM = 1.35;
    const scale = digitalBalance(); scale.position.set(XB, 0, 0.2); g.add(scale);
    const cup = beaker({ r: 0.47, h: 1.05, level: 0.8, tint: 0x7fc4ef, opacity: 0.24 }); cup.position.set(XC, 0, 0.1); g.add(cup);
    // 소금 알갱이(진할수록 많이 가라앉아 보이게)
    const salts = [];
    for (let i = 0; i < 60; i++) {
      const a = i * 2.4, r = 0.4 * Math.sqrt((i + 0.5) / 60);
      const s = part(new THREE.BoxGeometry(0.028, 0.02, 0.028), mat(0xffffff, { roughness: 0.4 }), XC + Math.cos(a) * r, 0.07, 0.1 + Math.sin(a) * r);
      s.rotation.y = a; salts.push(s);
    }
    // 감자 막대: 노란 속살
    const flesh = glossMat(0xf1d774, { roughness: 0.55, clearcoat: 0.35 });
    const potato = part(roundedBoxGeometry(0.22, 0.6, 0.22, 0.03), flesh, 0, 0, 0);
    // 시계: 30분
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const c = cv.getContext('2d');
    const ctex = new THREE.CanvasTexture(cv); ctex.colorSpace = THREE.SRGBColorSpace;
    const clock = new THREE.Group(); clock.position.set(XC - 0.55, 1.75, -0.2); g.add(clock);
    part(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 48), glossMat(0x2456c4), 0, 0, -0.045, clock).rotation.x = Math.PI / 2;
    part(new THREE.CircleGeometry(0.26, 48), new THREE.MeshBasicMaterial({ map: ctex, toneMapped: false }), 0, 0, 0.001, clock);
    let clockKey = -1;
    const drawClock = (k) => {
      const q = Math.round(k * 60);
      if (q === clockKey) return; clockKey = q;
      c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 256);
      c.fillStyle = 'rgba(36,86,196,.28)'; c.beginPath(); c.moveTo(128, 128); c.arc(128, 128, 112, -Math.PI / 2, -Math.PI / 2 + Math.PI * (q / 60)); c.fill();
      c.strokeStyle = '#1b2340'; c.lineWidth = 8;
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); c.lineTo(128 + Math.cos(a) * 116, 128 + Math.sin(a) * 116); c.stroke(); }
      const a = -Math.PI / 2 + Math.PI * (q / 60);
      c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.cos(a) * 88, 128 + Math.sin(a) * 88); c.stroke();
      ctex.needsUpdate = true;
    };
    // 현미경과 둥근 시야
    const micro = microscope(); micro.position.set(XM - 0.35, 0, 0.25); micro.rotation.y = -0.5; g.add(micro);
    const R0 = 0.72;
    const dv = document.createElement('canvas'); dv.width = dv.height = 640;
    const d = dv.getContext('2d');
    const dtex = new THREE.CanvasTexture(dv); dtex.colorSpace = THREE.SRGBColorSpace; dtex.anisotropy = 8;
    const disc = new THREE.Group(); disc.position.set(XM + 0.45, 1.65, -0.1); g.add(disc);
    part(new THREE.CircleGeometry(R0, 64), new THREE.MeshBasicMaterial({ map: dtex, toneMapped: false }), 0, 0, 0.002, disc);
    part(new THREE.TorusGeometry(R0, 0.045, 16, 72), glossMat(0x2a2f3d), 0, 0, 0, disc);
    const handle = rodMesh(THREE, mat(0x8d98ac, { metalness: 0.7, roughness: 0.3 }), 0.022); g.add(handle);
    handle.set(new THREE.Vector3(XM - 0.28, 1.3, 0.1), new THREE.Vector3(XM + 0.45 - R0 * 0.72, 1.65 - R0 * 0.69, -0.1));
    // 세포 그림: p = 0(담그기 전) → 1(담근 뒤)
    const roundBox = (x, y, w, h, r) => { d.beginPath(); d.moveTo(x + r, y); d.arcTo(x + w, y, x + w, y + h, r); d.arcTo(x + w, y + h, x, y + h, r); d.arcTo(x, y + h, x, y, r); d.arcTo(x, y, x + w, y, r); d.closePath(); };
    let cellKey = '';
    const drawCells = (ci, p, arrows) => {
      const key = `${ci}|${p.toFixed(2)}|${arrows}`;
      if (key === cellKey) return; cellKey = key;
      d.save(); d.beginPath(); d.arc(320, 320, 320, 0, Math.PI * 2); d.clip();
      d.fillStyle = '#fbf7fb'; d.fillRect(0, 0, 640, 640);
      if (!onion(ci)) {
        d.fillStyle = '#5b6680'; d.textAlign = 'center'; d.font = '800 46px Pretendard, sans-serif';
        d.fillText('양파 표피는', 320, 280); d.fillText(`${names[0]}와 ${names[names.length - 1]}에서`, 320, 345); d.fillText('관찰해요', 320, 410);
        d.restore(); dtex.needsUpdate = true; return;
      }
      const W = 250, Hh = 128, salt = ci !== 0;
      for (let row = -1; row < 6; row++) for (let col = -1; col < 4; col++) {
        const x = col * W - (row % 2 ? W / 2 : 0) + 70, y = row * Hh + 20;
        // 세포벽
        d.fillStyle = '#eef6e4'; d.fillRect(x, y, W, Hh);
        d.strokeStyle = '#4d7a3a'; d.lineWidth = 10; d.strokeRect(x, y, W, Hh);
        // 세포막에 싸인 속: 처음에는 벽에 거의 붙어 있다
        const gapX = salt ? 14 + p * 52 : 14 - p * 5, gapY = salt ? 13 + p * 20 : 13 - p * 4;
        roundBox(x + gapX, y + gapY, W - gapX * 2, Hh - gapY * 2, salt ? 22 + p * 30 : 22);
        d.fillStyle = salt ? `rgb(${Math.round(186 - 60 * p)},${Math.round(108 - 60 * p)},${Math.round(178 - 30 * p)})` : `rgb(${Math.round(186 + 20 * p)},${Math.round(108 + 40 * p)},${Math.round(178 + 20 * p)})`;
        d.fill(); d.strokeStyle = '#5c1c5c'; d.lineWidth = 6; d.stroke();
        d.fillStyle = '#4a1648'; d.beginPath(); d.arc(x + W * 0.38, y + Hh / 2, 13, 0, Math.PI * 2); d.fill();
      }
      if (arrows) {
        // 가운데 세포에서 물이 알짜로 이동한 방향
        d.strokeStyle = d.fillStyle = '#0b66d8'; d.lineWidth = 13; d.lineCap = 'round';
        [[320, 150, 0, 1], [320, 505, 0, -1], [120, 320, 1, 0], [520, 320, -1, 0]].forEach(([x, y, ux, uy]) => {
          const s = salt ? -1 : 1, ax = x - ux * 45 * s, ay = y - uy * 45 * s, bx = x + ux * 45 * s, by = y + uy * 45 * s;
          d.beginPath(); d.moveTo(ax, ay); d.lineTo(bx - ux * 20 * s, by - uy * 20 * s); d.stroke();
          d.beginPath(); d.moveTo(bx + ux * 8 * s, by + uy * 8 * s); d.lineTo(bx - ux * 30 * s - uy * 27, by - uy * 30 * s - ux * 27); d.lineTo(bx - ux * 30 * s + uy * 27, by - uy * 30 * s + ux * 27); d.fill();
        });
      }
      d.restore(); dtex.needsUpdate = true;
    };
    const ls = label('전자저울', { size: 0.17 }); ls.position.set(XB, 1.25, 0.2); g.add(ls);
    const lm = label('현미경으로 본 양파 표피', { size: 0.17 }); lm.position.set(XM + 0.45, 2.58, -0.1); g.add(lm);
    const solLabels = names.map((n, i) => { const l = label(solName(i), { size: 0.17 }); l.position.set(XC, 0.35, 0.85); g.add(l); return l; });

    g.userData.set = (state, t, { running, ran }) => {
      const ci = state.c;
      const now = ran ? T_END : running ? t : 0;
      const soak = clamp((now - T_IN) / (T_SOAK - T_IN));
      // 질량 변화를 길이와 굵기에 눈에 보이게 크게 나타낸다
      const ratio = 1 + (after(ci) / before(ci) - 1) * soak;
      const sy = 1 + (ratio - 1) * 1.1, sx = 1 + (ratio - 1) * 0.8;
      potato.scale.set(sx, sy, sx);
      const onPan = new THREE.Vector3(XB, scale.panY + 0.3 * sy, 0.1), inCup = new THREE.Vector3(XC, 0.07 + 0.3 * sy, 0.1);
      const move = (a, b, k) => { potato.position.lerpVectors(a, b, smooth(0, 1, k)); potato.position.y += Math.sin(Math.PI * clamp(k)) * 1.1; };
      if (now <= T_IN) move(onPan, inCup, now / T_IN);
      else if (now <= T_SOAK) potato.position.copy(inCup);
      else move(inCup, onPan, (now - T_SOAK) / (T_OUT - T_SOAK));
      const away = clamp(Math.hypot(potato.position.x - XB, potato.position.y - onPan.y) / 0.12);
      const reading = away > 0.2 ? '0.0 g' : now >= T_OUT ? `${R[1][ci + 1]} g` : `${R[0][ci + 1]} g`;
      scale.setReading(reading);
      const conc = ci / (names.length - 1);
      cup.setTint(ci ? 0x9fc9dd : 0x7fc4ef, 0.24 + conc * 0.1);
      salts.forEach((s, i) => { s.visible = i < ci * 20; });
      solLabels.forEach((l, i) => { l.visible = i === ci; });
      drawClock(soak);
      drawCells(ci, soak, ran);
    };
    return g;
  };
  return {
    aria: '감자 막대를 전자저울에서 재고 고른 용액에 30분 담갔다가 다시 재는 3D. 옆의 둥근 시야에 양파 표피 세포가 보여요.',
    controls: [{ key: 'c', label: H[0], options: names.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.05, phi: 1.33, frame: [[-2.1, 0, -0.2], [2.55, 2.75, 0.5]] } },
    readouts: [['s', H[0]], ['a', R[0][0]], ['b', R[1][0]], ['d', R[2][0]]],
    read: (s) => ({ s: names[s.c], a: R[0][s.c + 1], b: R[1][s.c + 1], d: R[2][s.c + 1] }),
    live: (s, t) => ({ s: names[s.c], a: R[0][s.c + 1], b: t < T_OUT ? '담그는 중' : R[1][s.c + 1], d: '?' }),
    runLabel: '감자 30분 담그기',
    duration: () => T_END,
    columns: [H[0], R[0][0], R[1][0], R[2][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [H[s.c + 1], R[0][s.c + 1], R[1][s.c + 1], R[2][s.c + 1]] }),
    tips: {
      ready: (s) => `감자 막대를 ${solName(s.c)}에 담가요. 질량은 어떻게 될까요?`,
      running: () => '30분이 빠르게 지나가요. 저울 숫자를 잘 봐요.',
      done: (s) => (onion(s.c) ? '저울 숫자와 세포 모양을 보고 「표에 적기」를 눌러요. 파란 화살표는 물이 더 많이 움직인 방향이에요.' : '저울 숫자를 보고 「표에 적기」를 눌러요.'),
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '네 용액을 모두 적었어요. 질량 변화의 부호가 어디에서 바뀌는지 찾아봐요.',
    note: '30분은 짧게 줄였고, 감자의 길이와 굵기 변화는 눈에 보이게 크게 그렸어요. 흰 알갱이는 소금이 많이 든 정도를 나타낸 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
