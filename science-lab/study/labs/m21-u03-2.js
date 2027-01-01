// 중2 빛과 파동 · 탐구 2 — 세 가지 거울에 인형을 비추어 가까울 때와 멀 때의 상 관찰하기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 2.6;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;

export function spec(Q) {
  const R = Q.table.rows, head = Q.table.head;
  const names = R.map((r) => r[0]);
  // 표의 글에 따라 상의 크기와 방향을 정한다
  const look = (text) => ({
    size: text.startsWith('더 작게') ? 0.36 : text.startsWith('작게') ? 0.6 : text.startsWith('크게') ? 1.55 : 1,
    flip: text.includes('거꾸로'),
  });

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, lathe }) => {
    const g = new THREE.Group();
    g.add(labTable(4.2, 3.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    // 인형: 빨간 고깔모자, 한 손에 노란 풍선
    const doll = new THREE.Group(); g.add(doll);
    add(new THREE.CylinderGeometry(0.17, 0.27, 0.46, 32), glossMat(0x2456c4), 0, 0.31, 0, doll);
    for (const x of [-0.11, 0.11]) add(new THREE.SphereGeometry(0.1, 20, 14), glossMat(0x3b2a20), x, 0.07, 0.05, doll).scale.set(1, 0.7, 1.3);
    add(new THREE.SphereGeometry(0.24, 32, 24), mat(0xf6c9a0, { roughness: 0.6 }), 0, 0.76, 0, doll);
    add(new THREE.ConeGeometry(0.2, 0.42, 32), glossMat(0xd8342a), 0, 1.16, 0, doll);
    add(new THREE.SphereGeometry(0.055, 16, 12), glossMat(0xffffff), 0, 1.39, 0, doll);
    for (const x of [-0.085, 0.085]) add(new THREE.SphereGeometry(0.03, 12, 10), glossMat(0x14161c), x, 0.8, -0.23, doll);
    const arm = (side, y1) => { const r = rodMesh(THREE, mat(0xf6c9a0, { roughness: 0.6 }), 0.045); r.set(V(side * 0.16, 0.46, 0), V(side * 0.38, y1, 0)); doll.add(r); };
    arm(-1, 0.28); arm(1, 0.68);
    add(new THREE.SphereGeometry(0.13, 24, 18), glossMat(0xf7c31d), 0.42, 0.83, 0, doll).scale.y = 1.18;
    // 거울: 금색 틀, 받침
    const MY = 1.42, MR = 0.98, MX = 0.32, MZ = -0.9;
    const gold = mat(0xd9a93f, { metalness: 0.9, roughness: 0.25 });
    add(new THREE.CylinderGeometry(MR, MR, 0.1, 72), gold, MX, MY, MZ - 0.07).rotation.x = Math.PI / 2;
    add(new THREE.TorusGeometry(MR, 0.075, 16, 90), gold, MX, MY, MZ);
    add(new THREE.CylinderGeometry(0.07, 0.07, MY - MR, 20), gold, MX, (MY - MR) / 2, MZ - 0.07);
    add(roundedBoxGeometry(0.9, 0.1, 0.45, 0.04), glossMat(0x2f3b55), MX, 0.05, MZ - 0.07);
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = 640; const c = cv.getContext('2d');
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    add(new THREE.CircleGeometry(MR - 0.04, 72), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), MX, MY, MZ + 0.005);
    // 거울 덮개(누르기 전에는 가려 둔다)
    const cover = new THREE.Group(); g.add(cover);
    add(new THREE.CylinderGeometry(MR + 0.09, MR + 0.09, 0.05, 72), mat(0x7a3550, { roughness: 0.95 }), 0, 0, 0, cover).rotation.x = Math.PI / 2;
    add(new THREE.SphereGeometry(0.08, 20, 14), gold, 0, MR - 0.12, 0.07, cover);
    let mark = '';
    // 거울 속에 비친 인형(바라보는 쪽이 앞얼굴)
    const figure = () => {
      const oval = (x, y, rx, ry, fill) => { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
      const line = (x1, y1, x2, y2) => { c.strokeStyle = '#f6c9a0'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
      // 원점은 인형 몸의 가운데
      line(-36, 40, -95, 85); line(36, 40, 98, -12);
      oval(104, -45, 34, 40, '#f7c31d');
      c.fillStyle = '#2456c4'; c.beginPath(); c.moveTo(-40, 15); c.lineTo(40, 15); c.lineTo(66, 128); c.lineTo(-66, 128); c.closePath(); c.fill();
      oval(-27, 135, 26, 17, '#3b2a20'); oval(27, 135, 26, 17, '#3b2a20');
      oval(0, -30, 56, 56, '#f6c9a0');
      c.fillStyle = '#d8342a'; c.beginPath(); c.moveTo(-48, -68); c.lineTo(48, -68); c.lineTo(0, -160); c.closePath(); c.fill();
      oval(0, -162, 13, 13, '#fff');
      oval(-19, -38, 7, 9, '#14161c'); oval(19, -38, 7, 9, '#14161c');
      c.strokeStyle = '#a4452f'; c.lineWidth = 5; c.beginPath(); c.arc(0, -18, 17, 0.2, Math.PI - 0.2); c.stroke();
    };
    const draw = (title, img) => {
      const key = `${title}|${img ? `${img.size.toFixed(2)}${img.flip}` : ''}`;
      if (key === mark) return; mark = key;
      const bg = c.createLinearGradient(0, 0, 640, 640);
      bg.addColorStop(0, '#f2f8ff'); bg.addColorStop(0.5, '#c3d6ea'); bg.addColorStop(1, '#8fa9c6');
      c.fillStyle = bg; c.fillRect(0, 0, 640, 640);
      if (img) {
        c.save(); c.translate(320, 335); c.scale(img.size * 1.35, (img.flip ? -1 : 1) * img.size * 1.35); figure(); c.restore();
      }
      c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 16; c.lineCap = 'round';
      c.beginPath(); c.arc(320, 320, 268, Math.PI * 1.08, Math.PI * 1.4); c.stroke();
      tex.needsUpdate = true;
    };
    const name = label('가까울 때', { size: 0.16 }), far = label('멀 때', { size: 0.16 });
    name.position.set(-1.68, 0.08, 0.15); far.position.set(-1.68, 0.08, 1.1); g.add(name, far);
    const spot = mat(0x2456c4, { emissive: 0x2456c4, emissiveIntensity: 0.25 });
    for (const z of [0.15, 1.1]) add(new THREE.TorusGeometry(0.33, 0.015, 10, 56), spot, -0.95, 0.012, z).rotation.x = Math.PI / 2;
    const plate = document.createElement('canvas'); plate.width = 256; plate.height = 128; const p = plate.getContext('2d');
    const pt = new THREE.CanvasTexture(plate); pt.colorSpace = THREE.SRGBColorSpace;
    add(roundedBoxGeometry(0.62, 0.34, 0.06, 0.03), gold, 1.5, 0.18, -0.35);
    add(new THREE.PlaneGeometry(0.54, 0.27), new THREE.MeshBasicMaterial({ map: pt, toneMapped: false }), 1.5, 0.18, -0.315);
    let plated = '';

    g.userData.set = (state, t, { running, ran }) => {
      const m = state.m, d = state.d;
      if (plated !== names[m]) {
        plated = names[m];
        p.fillStyle = '#fff'; p.fillRect(0, 0, 256, 128); p.fillStyle = '#141b5d'; p.font = FONT(72); p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillText(names[m], 128, 68); pt.needsUpdate = true;
      }
      const open = ran ? 1 : running ? smooth(0.1, 0.9, t) : 0;
      // 인형은 가까운 자리에서 시작해 고른 자리로 간다
      const go = d === 2 ? (ran ? 1 : running ? smooth(0.8, DUR - 0.2, t) : 0) : 0;
      doll.position.set(-0.95, 0, 0.15 + 0.95 * go);
      doll.rotation.y = -0.35;
      cover.position.set(MX + open * 0.25, MY + open * 2.6, MZ + 0.12);
      cover.visible = open < 0.98;
      const near = look(R[m][1]), farLook = look(R[m][2]);
      const size = d === 2 ? near.size + (farLook.size - near.size) * go : near.size;
      const flip = d === 2 ? (go > 0.5 ? farLook.flip : near.flip) : near.flip;
      draw(names[m], open > 0.02 ? { size, flip } : null);
    };
    return g;
  };

  return {
    aria: '세 가지 거울 가운데 하나를 골라 인형을 가까이 또는 멀리 두고 거울 속 상을 보는 3D.',
    controls: [
      { key: 'm', label: '거울', options: names.map((v, i) => [i, `${v} 거울`]) },
      { key: 'd', label: '인형 위치', options: [[1, head[1]], [2, head[2]]] },
    ],
    initial: { m: 0, d: 1 },
    scene: { build, view: { theta: 0.24, phi: 1.32, frame: [[-2.05, 0, -1.05], [1.75, 2.48, 1.3]] } },
    readouts: [['m', '거울'], ['d', '거리'], ['i', '상']],
    read: (s) => ({ m: names[s.m], d: head[s.d], i: R[s.m][s.d] }),
    runLabel: (s) => (s.d === 2 ? '덮개를 걷고 멀리 옮기기' : '덮개를 걷고 비춰 보기'),
    duration: (s) => (s.d === 2 ? DUR : 1.8),
    columns: ['거울', '거리', '상'],
    row: (s) => ({ id: `${s.m}-${s.d}`, order: s.m * 2 + s.d, cells: [names[s.m], head[s.d], R[s.m][s.d]] }),
    tips: {
      ready: (s) => `${names[s.m]} 거울에 비친 인형은 ${head[s.d]} 어떤 모습일까요?`,
      running: () => '거울 속 인형의 크기와 방향을 살펴봐요.',
      done: () => '거울 속 상의 크기와 방향을 「표에 적기」로 남겨요.',
    },
    autoList: names.flatMap((_, m) => [{ m, d: 1 }, { m, d: 2 }]),
    autoEnd: '여섯 가지를 모두 적었어요. (가), (나), (다)가 어떤 거울인지 상의 모습으로 찾아 봐요.',
    note: '세 거울은 겉모습을 똑같이 그렸어요. 상의 크기는 견주기 쉽게 나타냈어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
