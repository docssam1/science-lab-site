// 중1 기체의 성질 · 탐구 2 — 압력 센서를 이은 주사기의 피스톤을 눌러 부피와 압력 재기(보일 법칙).
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 2.6, ML = 60, K = 1.6, SHIFT = -0.55;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
// 주사기 안 눈금의 시작점과 전체 길이(주사기 기구 안 좌표)
const X0 = -0.8, SPAN = 1.17;

// 화면 텍스처. key가 같으면 다시 그리지 않는다.
function screenTex(THREE, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  let key = null, fn = null;
  const paint = () => { c.save(); c.clearRect(0, 0, w, h); fn(c, w, h); c.restore(); tex.needsUpdate = true; };
  tex.draw = (k, f) => { if (k === key) return; key = k; fn = f; paint(); };
  document.fonts?.load('800 40px "Pretendard Variable"', '가0L').then(() => fn && paint()).catch(() => {});
  return tex;
}
// 0과 1 사이를 오가는 값(입자가 벽에 튕기는 모양)
const tri = (u) => 1 - Math.abs((((u % 2) + 2) % 2) - 1);

export function spec(Q) {
  const vols = Q.table.head.slice(1), press = Q.table.rows[0].slice(1);
  const V = vols.map(Number), P = press.map(Number);
  const maxP = Math.max(...P);
  const volAt = (c, t, ran) => { const p = c ? V[c - 1] : V[0]; return ran ? V[c] : p + (V[c] - p) * smooth(0.3, DUR - 0.5, t); };
  // 실행 중 압력: 표의 값 사이를 부피에 맞춰 잇는다
  const presAt = (c, v) => {
    if (!c) return P[0];
    const k = (V[c - 1] - v) / (V[c - 1] - V[c]);
    return P[c - 1] + (P[c] - P[c - 1]) * k;
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, syringe }) => {
    const g = new THREE.Group();
    g.add(labTable(5.1, 2.4));
    const Vec = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const sy = syringe({ ml: ML, volume: V[0] }); sy.scale.setScalar(K); sy.position.x = SHIFT; g.add(sy);
    const axis = sy.axisY * K;
    // 압력 센서
    const sensorX = sy.port.x * K + SHIFT - 0.05;
    add(roundedBoxGeometry(0.52, 0.36, 0.44, 0.07), glossMat(0x1f8a5b), sensorX, 0.18, -0.68);
    add(new THREE.SphereGeometry(0.04, 20, 14), mat(0x8ff0a8, { emissive: 0x4fe27a, emissiveIntensity: 1 }), sensorX + 0.14, 0.38, -0.54);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 20), glossMat(0x2f3b55), sensorX, 0.41, -0.68);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([Vec(sy.port.x * K + SHIFT, axis, 0), Vec(sensorX - 0.22, axis, -0.02), Vec(sensorX - 0.3, 0.62, -0.4), Vec(sensorX, 0.52, -0.68), Vec(sensorX, 0.42, -0.68)]), 60, 0.038, 10),
      new THREE.MeshPhysicalMaterial({ color: 0xbfe0ee, transparent: true, opacity: 0.62, roughness: 0.1, clearcoat: 1 }));
    g.add(tube);
    // 태블릿
    const tablet = new THREE.Group(); tablet.position.set(0.1, 1.72, -0.86); tablet.rotation.x = -0.08; g.add(tablet);
    add(roundedBoxGeometry(2.3, 1.42, 0.08, 0.04), glossMat(0x232a3b), 0, 0, 0, tablet);
    const tex = screenTex(THREE, 900, 545);
    add(new THREE.PlaneGeometry(2.16, 1.31), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, 0.045, tablet);
    const chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    const leg = rodMesh(THREE, chrome, 0.035); leg.set(Vec(0.1, 0.05, -0.93), Vec(0.1, 1.1, -0.93)); g.add(leg);
    add(roundedBoxGeometry(0.6, 0.07, 0.42, 0.03), glossMat(0x2f3b55), 0.1, 0.035, -0.93);
    // 주사기 속 공기 입자(크게 그린 것)
    const partMat = mat(0x2f6fe0, { emissive: 0x2456c4, emissiveIntensity: 0.45, roughness: 0.4 });
    const dots = Array.from({ length: 34 }, () => add(new THREE.SphereGeometry(0.032, 14, 10), partMat, 0, 0, 0));
    const name = label('압력 센서', { size: 0.18 }); name.position.set(sensorX - 0.05, 0.82, -0.62); g.add(name);

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, moving = running || ran;
      const v = moving ? volAt(c, t, ran) : c ? V[c - 1] : V[0];
      sy.setVolume(v);
      const p = moving ? presAt(c, v) : c ? P[c - 1] : P[0];
      const blank = !moving && c === 0;
      const a = (X0 + 0.04) * K + SHIFT, b = (X0 + SPAN * v / ML - 0.03) * K + SHIFT, r = 0.125 * K;
      dots.forEach((d, i) => {
        const time = moving ? t : 0;
        d.position.set(a + (b - a) * tri(i * 0.618 + time * (0.9 + (i % 5) * 0.14)), axis - r + 2 * r * tri(i * 0.381 + time * (1.1 + (i % 4) * 0.17)), -r * 0.8 + 1.6 * r * tri(i * 0.237 + time * (0.8 + (i % 3) * 0.2)));
      });
      tex.draw(`${c}|${blank}|${v.toFixed(1)}|${p.toFixed(2)}`, (x, W, H) => {
        x.fillStyle = '#f7faff'; x.fillRect(0, 0, W, H);
        x.textBaseline = 'middle'; x.textAlign = 'center';
        x.fillStyle = '#141b5d'; x.fillRect(24, 20, 852, 150);
        x.fillStyle = '#b8c8ee'; x.font = FONT(38, 700); x.fillText('압력', 140, 95);
        x.fillStyle = '#fff'; x.font = FONT(104); x.fillText(blank ? '-- 기압' : `${p.toFixed(1)} 기압`, 520, 100);
        const px = (u) => 110 + (u - 20) * 15, py = (q) => 490 - q * (270 / (maxP + 0.4));
        x.strokeStyle = '#d5dff2'; x.lineWidth = 2; x.fillStyle = '#5b6577'; x.font = FONT(28, 700);
        for (const q of [0, 1, 2]) { x.beginPath(); x.moveTo(px(20), py(q)); x.lineTo(px(62), py(q)); x.stroke(); x.textAlign = 'right'; x.fillText(q, 92, py(q)); }
        V.forEach((u) => { x.textAlign = 'center'; x.fillText(u, px(u), 520); });
        x.fillText('부피(mL)', 820, 520);
        if (blank) return;
        const pts = [];
        for (let i = 0; i < (moving ? c : c); i++) pts.push([V[i], P[i]]);
        pts.push(moving ? [v, p] : [V[Math.max(0, c - 1)], P[Math.max(0, c - 1)]]);
        x.strokeStyle = '#2456c4'; x.fillStyle = '#2456c4'; x.lineWidth = 7; x.beginPath();
        pts.forEach(([u, q], i) => (i ? x.lineTo(px(u), py(q)) : x.moveTo(px(u), py(q)))); x.stroke();
        pts.forEach(([u, q]) => { x.beginPath(); x.arc(px(u), py(q), 10, 0, Math.PI * 2); x.fill(); });
      });
    };
    return g;
  };

  const graph = (rows) => {
    const x = (u) => 46 + (u - 20) * 6.2, y = (q) => 176 - q * 55;
    const grid = [0, 1, 2].map((q) => `<line x1="${x(20)}" y1="${y(q)}" x2="${x(62)}" y2="${y(q)}" stroke="#e0e9f8"/><text x="38" y="${y(q) + 4}" text-anchor="end">${q}</text>`).join('')
      + [20, 30, 40, 50, 60].map((u) => `<text x="${x(u)}" y="192" text-anchor="middle">${u}</text>`).join('');
    const pts = rows.map((r) => [Number(r.cells[0]), Number(r.cells[1])]).sort((a, b) => a[0] - b[0]);
    const line = pts.length > 1 ? `<polyline points="${pts.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" stroke="#2456c4" stroke-width="2.5"/>` : '';
    return `<svg viewBox="0 0 320 212" role="img" aria-label="부피와 압력의 그래프" font-size="12" fill="#1b2340">${grid}<line x1="${x(20)}" y1="${y(0)}" x2="${x(62) + 6}" y2="${y(0)}" stroke="#1b2340"/><line x1="${x(20)}" y1="${y(0)}" x2="${x(20)}" y2="18" stroke="#1b2340"/>${line}${pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="4.5" fill="#2456c4"/>`).join('')}<text x="316" y="208" text-anchor="end">부피(mL)</text><text x="6" y="12">압력(기압)</text></svg>`;
  };

  return {
    aria: '압력 센서를 이은 눈금 주사기의 피스톤을 눌러 부피를 줄이며 태블릿으로 압력을 읽는 3D.',
    controls: [{ key: 'c', label: '맞출 부피', options: vols.map((v, i) => [i, `${v} mL`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.22, frame: [[-2.5, 0, -0.9], [2.4, 2.45, 0.4]] } },
    readouts: [['v', '부피'], ['p', '압력']],
    read: (s) => ({ v: `${vols[s.c]} mL`, p: `${press[s.c]} 기압` }),
    live: (s, t) => { const v = volAt(s.c, t, false); return { v: `${v.toFixed(0)} mL`, p: `${presAt(s.c, v).toFixed(1)} 기압` }; },
    runLabel: (s) => (s.c ? `${vols[s.c]} mL까지 누르기` : '압력 읽기'),
    duration: () => DUR,
    idle: () => true,
    columns: [Q.table.head[0], Q.table.rows[0][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [vols[s.c], press[s.c]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `피스톤을 눌러 ${vols[s.c]} mL가 되면 압력은 어떻게 될까요?` : `피스톤이 ${vols[0]} mL에 있어요. 먼저 압력을 읽어요.`),
      running: () => '피스톤을 천천히 눌러요. 압력과 입자의 모습을 살펴봐요.',
      done: () => '부피와 압력을 「표에 적기」로 남겨요.',
    },
    autoList: vols.map((_, i) => ({ c: i })),
    autoEnd: '다섯 번을 모두 적었어요. 부피가 줄 때 압력이 어떻게 달라졌는지 그래프에서 살펴봐요.',
    note: '파란 점은 주사기 속 공기 입자를 크게 그린 것이에요. 온도는 그대로예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
