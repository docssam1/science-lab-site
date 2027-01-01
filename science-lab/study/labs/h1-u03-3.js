// 통합과학1 시스템과 상호작용 · 탐구 3 — 같은 높이에서 달걀을 떨어뜨려, 딱딱한 바닥과 솜 상자에서 멈추는 시간과 힘 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, arrowMesh } from './util.js';

// 떨어지는 시간, 딱딱한 바닥에서 멈추는 데 화면에서 걸리는 시간
const FALL = 1.3, HARD = 0.1;
const DROP = 2.2, EGG = 0.25, XE = -0.55;

export function spec(Q) {
  // head: 바닥 · 멈추는 시간 · 운동량 변화량 · 평균 힘
  const H = Q.table.head, R = Q.table.rows;
  const times = R.map((r) => Number(r[1])), forces = R.map((r) => Number(r[3]));
  const short = Math.min(...times);
  // 화면에서 멈추는 시간은 표의 시간에 비례한다
  const stopShow = (c) => HARD * times[c] / short;
  const maxT = Math.max(...times), maxF = Math.max(...forces);
  const soft = (c) => times[c] > short;
  // 솜 상자 속에서 달걀이 처음 닿는 높이와 멈추는 높이(밑면)
  const TOUCH = 0.62, REST = 0.22;

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, cottonBall }) => {
    const g = new THREE.Group();
    g.add(labTable(4.6, 2.0));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const steel = mat(0x8d98ac, { metalness: 0.85, roughness: 0.28 });
    const navy = glossMat(0x2a2f3d, { roughness: 0.4 });
    // 비닐 깔개와 딱딱한 타일 바닥
    part(roundedBoxGeometry(1.7, 0.02, 1.2, 0.008), glossMat(0xb9d7ef, { roughness: 0.25 }), XE, 0.01, 0);
    const tile = part(roundedBoxGeometry(0.9, 0.06, 0.8, 0.012), mat(0xaeb6c2, { roughness: 0.45 }), XE, 0.04, 0);
    // 높이 표시 막대(벽에 표시한 1.8 m)
    part(new THREE.CylinderGeometry(0.03, 0.03, DROP + 0.3, 16), steel, XE - 0.75, (DROP + 0.3) / 2, -0.2);
    part(roundedBoxGeometry(0.4, 0.07, 0.4, 0.025), navy, XE - 0.75, 0.035, -0.2);
    for (let i = 1; i <= 9; i++) part(new THREE.BoxGeometry(i === 9 ? 0.2 : 0.1, 0.022, 0.02), i === 9 ? glossMat(0xd23b30) : navy, XE - 0.75 + (i === 9 ? 0.1 : 0.05), 0.07 + DROP * i / 9, -0.17);
    // 종이 상자(앞면을 잘라 속이 보이게)와 솜
    const box = new THREE.Group(); box.position.set(XE, 0.07, 0); g.add(box);
    const card = mat(0xc39257, { roughness: 0.92 });
    part(new THREE.BoxGeometry(0.86, 0.04, 0.72), card, 0, 0.02, 0, box);
    [-0.43, 0.43].forEach((x) => part(new THREE.BoxGeometry(0.035, 0.66, 0.72), card, x, 0.33, 0, box));
    part(new THREE.BoxGeometry(0.86, 0.66, 0.035), card, 0, 0.33, -0.36, box);
    part(new THREE.BoxGeometry(0.86, 0.14, 0.035), card, 0, 0.07, 0.36, box);
    const cottons = [];
    for (let i = 0; i < 46; i++) {
      const row = Math.floor(i / 16), k = i % 16;
      const x = -0.32 + (k % 4) * 0.213 + (row % 2) * 0.05 + ((i * 7) % 5) * 0.008;
      const z = -0.25 + Math.floor(k / 4) * 0.165;
      const b = cottonBall({ r: 0.115 + ((i * 3) % 4) * 0.006 });
      b.userData.home = [x, 0.05 + row * 0.15, z];
      box.add(b); cottons.push(b);
    }
    // 달걀: 돌려 깎은 모양
    const shellMat = glossMat(0xf0d3a8, { roughness: 0.4, clearcoat: 0.5 });
    const profile = (from, to) => {
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const a = from + (to - from) * i / 24, y = -Math.cos(a);
        pts.push(new THREE.Vector2(Math.max(0.0001, Math.sin(a) * EGG * (1 - 0.1 * y)), EGG * 1.3 * (y + 1)));
      }
      return pts;
    };
    const egg = part(new THREE.LatheGeometry(profile(0, Math.PI), 48), shellMat, XE, 0, 0);
    // 깨진 달걀: 껍데기 두 조각 + 흰자 + 노른자
    const broken = new THREE.Group(); broken.position.set(XE, 0.07, 0); g.add(broken);
    const inner = shellMat.clone(); inner.side = THREE.DoubleSide;
    const h1 = part(new THREE.LatheGeometry(profile(0, Math.PI * 0.5), 14), inner, -0.27, 0.07, 0.12, broken);
    h1.rotation.set(0.25, 0, 1.05);
    const h2 = part(new THREE.LatheGeometry(profile(Math.PI * 0.5, Math.PI), 14), inner, 0.3, -0.17, -0.06, broken);
    h2.rotation.set(-0.2, 0, -1.3); h2.position.y = -0.08;
    const white = new THREE.Shape();
    for (let i = 0; i <= 40; i++) {
      const a = i / 40 * Math.PI * 2, r = 0.34 + 0.07 * Math.sin(a * 5) + 0.04 * Math.cos(a * 3);
      if (i) white.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.8); else white.moveTo(Math.cos(a) * r, Math.sin(a) * r * 0.8);
    }
    const puddle = part(new THREE.ShapeGeometry(white), new THREE.MeshPhysicalMaterial({ color: 0xfbf6e4, roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.86 }), 0, 0.006, 0.02, broken);
    puddle.rotation.x = -Math.PI / 2;
    const yolk = part(new THREE.SphereGeometry(0.13, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), glossMat(0xffb000, { roughness: 0.15, clearcoat: 1 }), 0.03, 0.012, 0.06, broken);
    yolk.scale.y = 0.62;
    // 낙하 중 잔상
    const ghostMat = new THREE.MeshBasicMaterial({ color: 0xf0c27c, transparent: true, opacity: 0.28, depthWrite: false });
    const ghosts = [0.25, 0.45, 0.65, 0.83].map((k) => { const m = part(egg.geometry, ghostMat, XE, 0, 0); m.castShadow = false; m.userData.k = k; return m; });
    const force = arrowMesh(THREE, 0xd8402f, 0.04); g.add(force);
    // 힘-시간 그래프 판
    const cv = document.createElement('canvas'); cv.width = 720; cv.height = 620;
    const c = cv.getContext('2d');
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const board = part(new THREE.PlaneGeometry(2.1, 2.1 * 620 / 720), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 1.0, 1.55, 0);
    board.castShadow = false;
    part(roundedBoxGeometry(2.2, 2.1 * 620 / 720 + 0.1, 0.06, 0.02), navy, 1.0, 1.55, -0.04);
    part(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 16), steel, 1.0, 0.38, -0.06);
    part(roundedBoxGeometry(0.8, 0.07, 0.45, 0.025), navy, 1.0, 0.035, -0.06);
    let drawn = '';
    const plot = (state, k, done) => {
      const key = `${state.c}|${k.toFixed(3)}|${done}`;
      if (key === drawn) return;
      drawn = key;
      c.fillStyle = '#f8fafd'; c.fillRect(0, 0, 720, 620);
      const X = (s) => 90 + s / (maxT * 1.5) * 590, Y = (f) => 520 - f / (maxF * 1.15) * 420;
      c.strokeStyle = '#1b2340'; c.lineWidth = 6; c.beginPath(); c.moveTo(90, 70); c.lineTo(90, 520); c.lineTo(690, 520); c.stroke();
      c.fillStyle = '#1b2340'; c.font = '800 40px Pretendard, sans-serif'; c.textAlign = 'left';
      c.fillText('바닥이 미는 힘', 40, 48);
      c.textAlign = 'right'; c.fillText('시간', 700, 505);
      if (k > 0) {
        const t1 = times[state.c] * k, f = forces[state.c];
        c.fillStyle = 'rgba(216,64,47,.45)'; c.strokeStyle = '#b8301f'; c.lineWidth = 6;
        c.fillRect(X(0), Y(f), X(t1) - X(0), Y(0) - Y(f));
        c.strokeRect(X(0), Y(f), X(t1) - X(0), Y(0) - Y(f));
      }
      if (done) {
        const f = forces[state.c], t1 = times[state.c];
        c.fillStyle = '#b8301f'; c.font = '800 44px Pretendard, sans-serif'; c.textAlign = 'left';
        c.fillText(`${R[state.c][3]} N`, Math.max(100, X(t1) + 12), Math.max(110, Y(f) + 10));
        c.fillStyle = '#1b2340'; c.fillText(`${R[state.c][1]}초`, Math.max(100, X(t1) - 40), 580);
      }
      tex.needsUpdate = true;
    };
    const la = label('떨어뜨리는 높이', { size: 0.17 }); la.position.set(XE - 0.85, 1.15, -0.1); g.add(la);
    const lb = label('충격을 받는 시간', { size: 0.17 }); lb.position.set(1.0, 2.62, 0); g.add(lb);

    g.userData.set = (state, t, { running, ran }) => {
      const isSoft = soft(state.c), stop = stopShow(state.c);
      const floorY = isSoft ? TOUCH : 0.07;
      const u = ran ? 1 : running ? clamp(t / FALL) : 0;
      const k = ran ? 1 : running ? clamp((t - FALL) / stop) : 0;
      box.visible = isSoft; tile.visible = !isSoft;
      // 등가속도로 떨어진 뒤, 상자에서는 천천히 멈춘다
      let y = DROP + 0.07 - (DROP + 0.07 - floorY) * u * u;
      if (isSoft) y -= (TOUCH - REST) * (1 - (1 - k) * (1 - k));
      const crack = !isSoft && (ran || (running && t >= FALL + stop * 0.5));
      egg.visible = !crack; broken.visible = crack;
      egg.position.y = y;
      const press = isSoft ? clamp((TOUCH - y) / (TOUCH - REST)) : 0;
      cottons.forEach((b) => {
        const [x, cy, z] = b.userData.home;
        const near = clamp(1 - Math.hypot(x, z) / 0.42);
        const sink = press * near * Math.max(0, cy - 0.02) * 0.95;
        b.position.set(x * (1 + press * near * 0.18), cy - sink, z);
        b.scale.y = 1 - press * near * 0.35;
      });
      ghosts.forEach((m) => {
        m.visible = running && u > m.userData.k + 0.04 && t < FALL + stop;
        m.position.y = DROP + 0.07 - (DROP + 0.07 - floorY) * m.userData.k * m.userData.k;
      });
      const hit = running && t >= FALL && t <= FALL + stop;
      const len = (hit || ran) ? 0.2 + 0.75 * forces[state.c] / maxF : 0;
      force.set(new THREE.Vector3(XE + 0.62, 0.07, 0.25), new THREE.Vector3(0, 1, 0), len);
      plot(state, k, ran);
    };
    return g;
  };
  return {
    aria: '같은 높이에서 날달걀을 딱딱한 바닥이나 솜을 깐 상자 속에 떨어뜨리고 힘과 시간 그래프를 그리는 3D.',
    controls: [{ key: 'c', label: H[0], options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.4, frame: [[XE - 0.9, 0, -0.2], [2.05, 2.8, 0.3]] } },
    readouts: [['f', H[0]], ['t', H[1]], ['p', H[2]], ['n', H[3]]],
    read: (s) => { const r = R[s.c]; return { f: r[0], t: r[1], p: r[2], n: r[3] }; },
    live: (s) => ({ f: R[s.c][0], t: '재는 중', p: '재는 중', n: '재는 중' }),
    runLabel: '달걀 떨어뜨리기',
    duration: (s) => FALL + stopShow(s.c) + 0.9,
    columns: H,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c].slice() }),
    tips: {
      ready: (s) => `같은 높이에서 「${R[s.c][0]}」에 떨어뜨려요. 달걀은 어떻게 될까요?`,
      running: () => '바닥에 닿은 뒤 멈추기까지를 잘 봐요.',
      done: () => '그래프의 가로(시간)와 세로(힘)를 보고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '두 경우를 적었어요. 같은 것과 다른 것을 표에서 찾아봐요.',
    note: '떨어지는 모습과 부딪치는 순간은 느리게 보여 줘요. 두 바닥에서 멈추는 시간의 비는 표 그대로예요. 빨간 화살표는 바닥이 미는 힘이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
