// 고2 물리 전기와 자기 · 탐구 1 — (−)로 대전한 막대를 매단 은박 공에 가까이 해 전기장 살피기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, arrowMesh } from './util.js';

const DUR = 3.2;
// 1 cm의 화면 길이, 실 길이, 매단 점 높이
const CM = 0.14, L = 1.55, PY = 2.4;

export function spec(Q) {
  const dist = Q.table.head.slice(1);
  const moved = Q.table.rows[0].slice(1);
  const D = dist.map(Number), S = moved.map(Number);
  const SIDES = ['왼쪽', '오른쪽'];
  // 막대 끝의 거리(cm): 멀리서 다가온다
  const FAR = 12.4;
  const rodAt = (i, t) => FAR + (D[i] - FAR) * smooth(0.2, 2.0, t);
  // 가까워질수록 표의 값 쪽으로 밀리며 잠깐 흔들린다
  const pushAt = (i, t) => {
    const k = clamp((FAR - rodAt(i, t)) / (FAR - D[i]));
    const wob = t > 2.0 ? 0.22 * Math.exp(-3 * (t - 2.0)) * Math.sin(11 * (t - 2.0)) : 0;
    return S[i] * k ** 3 * (1 + wob);
  };

  const build = ({ THREE, mat, glossMat, label, labTable, ringStand, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(4.8, 1.9));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const BY = PY - L;
    const stand = ringStand({ h: PY + 0.34, armY: PY + 0.12, armLen: 0.5 });
    stand.rotation.y = -Math.PI / 2; stand.position.set(0, 0, -stand.tip.x); g.add(stand);
    // 모눈종이(cm 눈금): 공 뒤에 세운다
    const cv = document.createElement('canvas'); cv.width = 1120; cv.height = 420; const c = cv.getContext('2d');
    const W = 2.4, H = 0.9, per = (CM / W) * 1120, zx = 560;
    c.fillStyle = '#fbfcff'; c.fillRect(0, 0, 1120, 420);
    for (let i = -16; i <= 16; i++) {
      const x = zx + (i / 2) * per;
      c.strokeStyle = i % 2 ? '#d5e1f4' : '#8fa8d6'; c.lineWidth = i % 2 ? 2 : 4;
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 330); c.stroke();
    }
    for (let y = 330; y >= 0; y -= per / 2) { c.strokeStyle = '#d5e1f4'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y); c.lineTo(1120, y); c.stroke(); }
    c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 44px "Pretendard Variable", "Pretendard", sans-serif';
    for (let i = -8; i <= 8; i += 1) if (i % 2 === 0) c.fillText(String(Math.abs(i)), zx + i * per, 372);
    c.strokeStyle = '#d8342a'; c.lineWidth = 6; c.beginPath(); c.moveTo(zx, 0); c.lineTo(zx, 332); c.stroke();
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const paper = part(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.14 }), 0, BY - 0.12, -0.34);
    paper.castShadow = false;
    const edge = glossMat(0x2f3b55);
    part(roundedBoxGeometry(W + 0.08, 0.05, 0.06, 0.015), edge, 0, BY - 0.12 - H / 2, -0.34);
    for (const s of [-1, 1]) part(new THREE.CylinderGeometry(0.018, 0.018, BY - 0.55, 12), mat(0xcfd6e2, { metalness: 0.85, roughness: 0.25 }), s * 1.05, (BY - 0.55) / 2, -0.35);

    // 은박 공과 실
    const foil = new THREE.MeshStandardMaterial({ color: 0xdde3ec, metalness: 0.95, roughness: 0.3, flatShading: true, envMapIntensity: 1.6 });
    const geo = new THREE.IcosahedronGeometry(0.115, 3);
    const p = geo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const k = 1 + 0.035 * Math.sin(v.x * 83) * Math.sin(v.y * 71) * Math.sin(v.z * 97);
      p.setXYZ(i, v.x * k, v.y * k, v.z * k);
    }
    const ball = part(geo, foil, 0, BY, 0);
    const ghost = part(new THREE.SphereGeometry(0.115, 24, 18), new THREE.MeshBasicMaterial({ color: 0x8fa0c4, transparent: true, opacity: 0.22, depthWrite: false }), 0, BY, -0.02);
    ghost.castShadow = false;
    const thread = rodMesh(THREE, mat(0x3d424f), 0.008); g.add(thread);
    const sign = (to, size) => {
      const o = new THREE.Group(); to.add(o);
      part(new THREE.BoxGeometry(size, size * 0.24, 0.012), new THREE.MeshBasicMaterial({ color: 0x0b1a4a }), 0, 0, 0, o).castShadow = false;
      return o;
    };
    const ballSign = sign(g, 0.09);

    // 플라스틱 막대(끝이 공 쪽)
    const rod = new THREE.Group(); g.add(rod);
    const plastic = glossMat(0x8fb4e8, { roughness: 0.25 });
    const body = part(new THREE.CylinderGeometry(0.075, 0.075, 0.6, 32), plastic, 0.3, 0, 0, rod); body.rotation.z = Math.PI / 2;
    part(new THREE.SphereGeometry(0.075, 28, 20), plastic, 0, 0, 0, rod);
    const grip = part(new THREE.CylinderGeometry(0.095, 0.095, 0.24, 24), glossMat(0x2f3b55), 0.66, 0, 0, rod); grip.rotation.z = Math.PI / 2;
    for (let k = 0; k < 3; k++) { const o = sign(rod, 0.08); o.position.set(0.12 + k * 0.17, 0, 0.079); }

    // 털가죽
    const fur = new THREE.Group(); fur.position.set(-1.55, 0, 0.5); g.add(fur);
    part(roundedBoxGeometry(0.62, 0.08, 0.42, 0.04), mat(0x8a5a3a, { roughness: 1 }), 0, 0.04, 0, fur);
    const hair = mat(0xa8754e, { roughness: 1 });
    for (let i = 0; i < 220; i++) {
      const x = -0.28 + ((i * 0.6180339) % 1) * 0.56, z = -0.18 + ((i * 0.7548776) % 1) * 0.36;
      const h = part(new THREE.ConeGeometry(0.012, 0.085, 5), hair, x, 0.11, z, fur);
      h.rotation.set(Math.sin(i * 7.1) * 0.5, 0, Math.sin(i * 3.7) * 0.5);
    }

    const force = arrowMesh(THREE, 0xc2452d, 0.03); g.add(force);
    const tags = new Map();
    const fl = label('전기력', { size: 0.17 }); g.add(fl);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, side = state.side ? 1 : -1;
      const moving = running || ran;
      const d = ran ? D[i] : running ? rodAt(i, t) : FAR;
      const s = ran ? S[i] : running ? pushAt(i, t) : 0;
      // side가 -1이면 막대가 왼쪽에서 오고 공은 오른쪽으로 밀린다
      const dx = -side * s * CM;
      const a = Math.asin(clamp(dx / L, -0.9, 0.9));
      const at = V(Math.sin(a) * L, PY - Math.cos(a) * L, 0);
      ball.position.copy(at); ball.rotation.z = a;
      ballSign.position.set(at.x, at.y, 0.125);
      thread.set(V(0, PY, 0), V(at.x, at.y + 0.1, 0));
      ghost.visible = moving && s > 0.1;
      // 막대 끝과 (밀려난) 공 사이가 표의 거리가 되게 놓는다
      rod.position.set(side * (d - s) * CM, BY, 0);
      rod.rotation.y = side > 0 ? 0 : Math.PI;
      rod.children.forEach((o) => { if (o.isGroup) { o.position.z = side > 0 ? 0.079 : -0.079; } });
      force.set(V(at.x - side * 0.13, at.y, 0.06), V(-side, 0, 0), ran ? 0.16 + S[i] * 0.16 : 0);
      fl.visible = ran; fl.position.set(at.x - side * (0.45 + S[i] * 0.08), at.y + 0.28, 0);
      tags.forEach((l) => { l.visible = false; });
      if (ran) {
        const text = `${moved[i]} cm 밀려남`;
        if (!tags.has(text)) { const l = label(text, { size: 0.17 }); g.add(l); tags.set(text, l); }
        const l = tags.get(text); l.visible = true; l.position.set(at.x, BY - 0.74, 0.1);
      }
    };
    return g;
  };
  return {
    aria: '실에 매단 (−) 은박 공에 (−)로 대전한 막대를 가까이 하는 3D. 모눈종이로 밀려난 거리를 재요.',
    controls: [
      { key: 'c', label: '막대 끝과 공의 거리', options: dist.map((v, i) => [i, `${v} cm`]) },
      { key: 'side', label: '가까이 하는 쪽', options: SIDES.map((n, i) => [i, n]) },
    ],
    initial: { c: 0, side: 0 },
    scene: { build, view: { theta: 0, phi: 1.38, frame: [[-2.35, 0, -0.4], [2.35, 2.75, 0.5]] } },
    readouts: [['d', '막대 끝과 공의 거리'], ['s', '밀려난 거리'], ['dir', '밀린 방향']],
    read: (s) => ({ d: `${dist[s.c]} cm`, s: `${moved[s.c]} cm`, dir: SIDES[s.side ? 0 : 1] }),
    live: (s, t) => ({ d: `${rodAt(s.c, t).toFixed(1)} cm`, s: `${pushAt(s.c, t).toFixed(1)} cm`, dir: '보는 중' }),
    runLabel: '막대 가까이 하기',
    duration: () => DUR,
    columns: ['가까이 한 쪽', Q.table.head[0], Q.table.rows[0][0]],
    freeCells: [0],
    row: (s) => ({ id: s.side * 10 + s.c, order: s.side * 10 + s.c, cells: [SIDES[s.side], dist[s.c], moved[s.c]] }),
    tips: {
      ready: (s) => `(−)막대를 ${SIDES[s.side]}에서 ${dist[s.c]} cm까지 가져가면 (−)공은 어느 쪽으로 얼마나 밀릴까요?`,
      running: () => '막대를 천천히 가까이 해요. 공과 빨간 처음 위치선을 잘 봐요.',
      done: () => '모눈종이에서 밀려난 거리를 읽고 「표에 적기」로 남겨요.',
    },
    autoList: [...dist.map((_, i) => ({ c: i, side: 0 })), { c: dist.length - 1, side: 1 }],
    autoEnd: '모두 적었어요. 거리가 달라질 때와 막대를 반대쪽에서 가져갈 때를 견줘 봐요.',
    note: '공은 먼저 막대에 한 번 닿게 해 (−)로 대전했어요. 모눈의 큰 칸은 1 cm예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
