// 중1 기체의 성질 · 탐구 3 — 끝을 막은 주사기를 물에 담그고 물 온도를 높이며 부피 재기(샤를 법칙).
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 2.8, ML = 60, X0 = -0.8, SPAN = 1.17;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;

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
const tri = (u) => 1 - Math.abs((((u % 2) + 2) % 2) - 1);

export function spec(Q) {
  const temps = Q.table.head.slice(1), vols = Q.table.rows[0].slice(1);
  const T = temps.map(Number), V = vols.map(Number);
  const lo = Math.floor(V[0]) - 2, hi = Math.ceil(V[V.length - 1]) + 2;
  const now = (c, t, ran) => {
    const p = Math.max(0, c - 1), k = ran ? 1 : smooth(0.2, DUR - 0.4, t);
    return { temp: T[p] + (T[c] - T[p]) * k, vol: V[p] + (V[c] - V[p]) * k };
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, syringe, beaker, hotPlate, thermometer, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(3.9, 2.0));
    const Vec = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const BX = -0.55;
    const plate = hotPlate(); plate.scale.setScalar(1.35); plate.position.x = BX; g.add(plate);
    const TOP = plate.topY * 1.35;
    const cup = beaker({ r: 0.68, h: 1.35, level: 1.15, tint: 0x5fb0ea, opacity: 0.22 }); cup.position.set(BX, TOP, -0.07); g.add(cup);
    // 주사기: 세워서 막은 주둥이가 아래로 가게
    const sy = syringe({ ml: ML, volume: V[0] }); sy.rotation.z = Math.PI / 2;
    const ax = BX - 0.2;
    sy.position.set(ax + sy.axisY, TOP + 1.1, -0.07); g.add(sy);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 20), glossMat(0xc2452d), ax, TOP + 0.09, -0.07);
    // 고정 장치
    const chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    const post = rodMesh(THREE, chrome, 0.035); post.set(Vec(BX + 0.98, 0.05, -0.3), Vec(BX + 0.98, TOP + 1.7, -0.3)); g.add(post);
    add(roundedBoxGeometry(0.42, 0.08, 0.5, 0.03), glossMat(0x2f3b55), BX + 0.98, 0.04, -0.3);
    const arm = rodMesh(THREE, chrome, 0.026); arm.set(Vec(BX + 0.98, TOP + 1.53, -0.3), Vec(ax + 0.28, TOP + 1.53, -0.08)); g.add(arm);
    add(roundedBoxGeometry(0.12, 0.14, 0.14, 0.03), glossMat(0x2f3b55), BX + 0.98, TOP + 1.53, -0.3);
    const th = thermometer({ min: 0, max: 100, h: 1.75, temp: T[0] }); th.scale.setScalar(0.95); th.position.set(BX + 0.42, TOP + 0.04, -0.14); g.add(th);
    // 눈금 확대판
    const board = new THREE.Group(); board.position.set(1.3, 1.42, 0); board.rotation.y = -0.16; g.add(board);
    add(roundedBoxGeometry(1.14, 2.2, 0.1, 0.06), glossMat(0x2456c4), 0, 0, -0.05, board);
    const tex = screenTex(THREE, 500, 1000);
    add(new THREE.PlaneGeometry(1.03, 2.08), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, 0.008, board);
    const stem = rodMesh(THREE, chrome, 0.04); stem.set(Vec(1.3, 0.05, -0.12), Vec(1.3, 0.45, -0.12)); g.add(stem);
    add(roundedBoxGeometry(0.6, 0.07, 0.4, 0.03), glossMat(0x2f3b55), 1.3, 0.035, -0.12);
    const lblz = label('눈금 확대', { size: 0.17 }); lblz.position.set(1.3, 2.74, 0); g.add(lblz);
    // 공기 입자
    const partMat = mat(0x2f6fe0, { emissive: 0x2456c4, emissiveIntensity: 0.5 });
    const dots = Array.from({ length: 20 }, () => add(new THREE.SphereGeometry(0.026, 12, 10), partMat, 0, 0, 0));
    const bubbles = puffCloud(22, { color: 0xffffff, opacity: 0.8, soft: 0.3 }); g.add(bubbles);

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, moving = running || ran, p = Math.max(0, c - 1);
      const v = moving ? now(c, t, ran) : { temp: T[p], vol: V[p] };
      sy.setVolume(v.vol);
      th.setTemp(v.temp);
      const heating = c > 0;
      plate.setOn(heating);
      // 입자: 온도가 높을수록 빠르게
      const speed = 0.4 + (v.temp - T[0]) / 55;
      const time = moving ? t : 0;
      const y0 = TOP + 0.33, y1 = TOP + 0.3 + SPAN * v.vol / ML - 0.03;
      dots.forEach((d, i) => {
        d.position.set(ax - 0.12 + 0.24 * tri(i * 0.618 + time * speed * (1.7 + (i % 5) * 0.2)), y0 + (y1 - y0) * tri(i * 0.381 + time * speed * (1.4 + (i % 4) * 0.22)), -0.07 - 0.1 + 0.2 * tri(i * 0.237 + time * speed * (1.5 + (i % 3) * 0.3)));
      });
      let n = 0;
      const amount = Math.max(0, Math.round((v.temp - 35) / 45 * 22));
      for (let i = 0; i < Math.min(22, amount); i++) {
        const u = (i * 0.173 + time * 0.5) % 1, a = i * 2.4, r = 0.25 + 0.34 * ((i * 0.37) % 1);
        bubbles.userData.set(n++, BX + Math.cos(a) * r, TOP + 0.08 + u * 1.05, -0.07 + Math.sin(a) * r, 0.035 + u * 0.03, 0.75);
      }
      bubbles.userData.commit(n);
      tex.draw(`${c}|${v.vol.toFixed(2)}|${v.temp.toFixed(0)}`, (x, W, H) => {
        x.fillStyle = '#f7faff'; x.fillRect(0, 0, W, H);
        x.textBaseline = 'middle'; x.textAlign = 'center';
        x.fillStyle = '#141b5d'; x.font = FONT(52); x.fillText(`물 ${v.temp.toFixed(0)} °C`, W / 2, 50);
        const y = (u) => H - 70 - (u - lo) * ((H - 200) / (hi - lo));
        x.fillStyle = '#d9ecfa'; x.fillRect(190, y(hi), 190, y(lo) - y(hi));
        // 피스톤: 아래 면이 눈금을 가리킨다
        const py = y(v.vol);
        x.fillStyle = '#2456c4'; x.fillRect(268, y(hi) - 20, 34, py - y(hi) + 20);
        x.fillStyle = '#262a33'; x.fillRect(190, py - 54, 190, 54);
        x.strokeStyle = '#d8342a'; x.lineWidth = 7; x.beginPath(); x.moveTo(150, py); x.lineTo(400, py); x.stroke();
        x.strokeStyle = '#1b2340'; x.fillStyle = '#1b2340'; x.font = FONT(38);
        x.textAlign = 'right';
        for (let u = lo; u <= hi; u++) {
          const big = u % 2 === 0;
          x.lineWidth = big ? 6 : 3; x.beginPath(); x.moveTo(190, y(u)); x.lineTo(big ? 150 : 166, y(u)); x.stroke();
          if (big) x.fillText(u, 130, y(u));
        }
        x.textAlign = 'center'; x.font = FONT(36, 700); x.fillText('mL', 100, y(hi) - 44);
        x.fillStyle = '#d8342a'; x.font = FONT(44); x.textAlign = 'left'; x.fillText('◀', 404, py + 2);
      });
    };
    return g;
  };

  const graph = (rows) => {
    const x = (d) => 46 + d * 3.2, y = (u) => 176 - (u - lo) * (150 / (hi - lo));
    const grid = [28, 30, 32, 34, 36].map((u) => `<line x1="${x(0)}" y1="${y(u)}" x2="${x(80)}" y2="${y(u)}" stroke="#e0e9f8"/><text x="38" y="${y(u) + 4}" text-anchor="end">${u}</text>`).join('')
      + [0, 20, 40, 60, 80].map((d) => `<text x="${x(d)}" y="192" text-anchor="middle">${d}</text>`).join('');
    const pts = rows.map((r) => [Number(r.cells[0]), Number(r.cells[1])]);
    const line = pts.length > 1 ? `<polyline points="${pts.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" stroke="#2456c4" stroke-width="2.5"/>` : '';
    return `<svg viewBox="0 0 320 212" role="img" aria-label="온도와 부피의 그래프" font-size="12" fill="#1b2340">${grid}<line x1="${x(0)}" y1="${y(lo)}" x2="${x(80) + 6}" y2="${y(lo)}" stroke="#1b2340"/><line x1="${x(0)}" y1="${y(lo)}" x2="${x(0)}" y2="18" stroke="#1b2340"/>${line}${pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="4.5" fill="#2456c4"/>`).join('')}<text x="316" y="208" text-anchor="end">온도(°C)</text><text x="6" y="12">부피(mL)</text></svg>`;
  };

  return {
    aria: '끝을 막은 눈금 주사기를 비커의 물에 담그고 가열하며 온도와 부피를 읽는 3D.',
    controls: [{ key: 'c', label: '물의 온도', options: temps.map((v, i) => [i, `${v} °C`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.12, phi: 1.34, frame: [[-1.35, 0, -0.5], [1.9, 2.95, 0.4]] } },
    readouts: [['t', '물의 온도'], ['v', '부피']],
    read: (s) => ({ t: `${temps[s.c]} °C`, v: `${vols[s.c]} mL` }),
    live: (s, t) => { const v = now(s.c, t, false); return { t: `${v.temp.toFixed(0)} °C`, v: `${v.vol.toFixed(1)} mL` }; },
    runLabel: (s) => (s.c ? `${temps[s.c]} °C까지 가열하기` : '부피 읽기'),
    duration: () => DUR,
    idle: () => true,
    columns: [Q.table.head[0], Q.table.rows[0][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [temps[s.c], vols[s.c]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `물을 ${temps[s.c]} °C까지 데우면 피스톤은 어떻게 될까요?` : `물이 ${temps[0]} °C일 때 피스톤의 눈금을 먼저 읽어요.`),
      running: () => '물을 데워요. 피스톤이 멈출 때까지 눈금을 살펴봐요.',
      done: () => '온도와 부피를 「표에 적기」로 남겨요.',
    },
    autoList: temps.map((_, i) => ({ c: i })),
    autoEnd: '네 번을 모두 적었어요. 온도가 오를 때마다 부피가 얼마씩 달라졌는지 견줘 봐요.',
    note: '오른쪽 판은 피스톤 눈금을 크게 본 것이에요. 파란 점은 공기 입자를 크게 그린 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
