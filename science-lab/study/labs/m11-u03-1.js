// 중1 열 · 탐구 1 — 금속 컵의 따뜻한 물과 수조의 찬물, 시간에 따른 온도 재기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 2.6;

// 글과 그래프를 그리는 태블릿 화면 텍스처. key가 같으면 다시 그리지 않는다.
function screenTex(THREE, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  let key = null, fn = null;
  const paint = () => { c.save(); c.clearRect(0, 0, w, h); fn(c, w, h); c.restore(); tex.needsUpdate = true; };
  tex.draw = (k, f) => { if (k === key) return; key = k; fn = f; paint(); };
  document.fonts?.load('800 40px "Pretendard Variable"', '가0℃').then(() => fn && paint()).catch(() => {});
  return tex;
}
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;

export function spec(Q) {
  const times = Q.table.head.slice(1);
  const cupT = Q.table.rows[0].slice(1), tankT = Q.table.rows[1].slice(1);
  const mins = times.map(Number);
  // 지금 실행에서 보여 줄 시각(분)과 두 온도
  const now = (c, t, ran) => {
    const from = Math.max(0, c - 1), k = ran ? 1 : smooth(0.15, DUR - 0.3, t);
    const mix = (a) => Number(a[from]) + (Number(a[c]) - Number(a[from])) * k;
    return { min: mins[from] + (mins[c] - mins[from]) * k, cup: mix(cupT), tank: mix(tankT) };
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, thickGlass }) => {
    const g = new THREE.Group();
    g.add(labTable(3.4, 2.5));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    // 온도를 색으로 (파랑 = 낮음, 빨강 = 높음)
    const STOPS = [[20, 0x2f86e0], [30, 0x6c80e2], [40, 0xa56cc2], [50, 0xd25682], [60, 0xe0402c]];
    const colorAt = (v, out) => {
      let i = 0; while (i < STOPS.length - 2 && v > STOPS[i + 1][0]) i++;
      const [a, ca] = STOPS[i], [b, cb] = STOPS[i + 1];
      return out.set(ca).lerp(new THREE.Color(cb), Math.max(0, Math.min(1, (v - a) / (b - a))));
    };
    // 수조: 네 벽과 바닥이 있는 유리 상자
    const W = 2.3, D = 1.3, H = 0.78;
    const glass = thickGlass(0xdcecf6, 0.12);
    const edge = mat(0x9fbdd6, { roughness: 0.15, metalness: 0.3 });
    add(roundedBoxGeometry(W, 0.05, D, 0.02), glass, 0, 0.03, 0);
    for (const [x, z, w, d] of [[0, D / 2, W, 0.035], [0, -D / 2, W, 0.035], [W / 2, 0, 0.035, D], [-W / 2, 0, 0.035, D]]) {
      add(roundedBoxGeometry(w, H, d, 0.012), glass, x, H / 2, z);
      add(roundedBoxGeometry(w + 0.03, 0.03, d + 0.03, 0.012), edge, x, H, z);
    }
    const tankMat = new THREE.MeshPhysicalMaterial({ color: 0x2f86e0, transparent: true, opacity: 0.38, roughness: 0.05, clearcoat: 1, depthWrite: false });
    const tankW = add(new THREE.BoxGeometry(W - 0.08, 0.52, D - 0.08), tankMat, 0, 0.32, 0);
    tankW.renderOrder = 3;
    add(new THREE.BoxGeometry(W - 0.08, 0.008, D - 0.08), mat(0xbfe0f8, { opacity: 0.55 }), 0, 0.584, 0);
    // 금속 컵과 따뜻한 물
    const cupMetal = new THREE.MeshStandardMaterial({ color: 0xd9dee6, metalness: 0.9, roughness: 0.22, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false });
    const shell = add(new THREE.CylinderGeometry(0.42, 0.37, 0.92, 48, 1, true), cupMetal, 0, 0.53, 0); shell.renderOrder = 6;
    const rimM = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.2 });
    for (const [r, y] of [[0.42, 0.99], [0.37, 0.07]]) { const t = add(new THREE.TorusGeometry(r, 0.022, 10, 56), rimM, 0, y, 0); t.rotation.x = Math.PI / 2; }
    add(new THREE.CylinderGeometry(0.37, 0.37, 0.02, 48), rimM, 0, 0.07, 0);
    const cupMat = new THREE.MeshPhysicalMaterial({ color: 0xe0402c, transparent: true, opacity: 0.8, roughness: 0.08, clearcoat: 1 });
    add(new THREE.CylinderGeometry(0.385, 0.355, 0.72, 48), cupMat, 0, 0.45, 0).renderOrder = 4;
    // 온도 센서 두 개
    const chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    const probe = (x, color, top) => {
      const rod = rodMesh(THREE, chrome, 0.018); rod.set(V(x, 0.2, 0.08), V(x, top, 0.08)); g.add(rod);
      add(new THREE.CylinderGeometry(0.052, 0.052, 0.24, 20), glossMat(color), x, top + 0.1, 0.08);
      const cord = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(x, top + 0.2, 0.08), V(x * 1.15, top + 0.42, -0.25), V(x * 0.9, 1.25, -0.8), V(x * 0.5, 0.9, -0.95)]), 40, 0.015, 8), glossMat(color));
      cord.castShadow = true; g.add(cord);
    };
    probe(0.12, 0xc2452d, 1.1); probe(0.86, 0x2456c4, 1.05);
    // 태블릿
    const tablet = new THREE.Group(); tablet.position.set(0, 1.52, -1.02); tablet.rotation.x = -0.1; g.add(tablet);
    add(roundedBoxGeometry(2.16, 1.3, 0.08, 0.04), glossMat(0x232a3b), 0, 0, 0, tablet);
    const tex = screenTex(THREE, 1024, 600);
    add(new THREE.PlaneGeometry(2.02, 1.18), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, 0.045, tablet);
    add(roundedBoxGeometry(0.5, 0.06, 0.4, 0.02), glossMat(0x2f3b55), 0, 0.03, -1.05);
    const leg = rodMesh(THREE, chrome, 0.03); leg.set(V(0, 0.05, -1.08), V(0, 0.95, -1.08)); g.add(leg);

    const cupL = label('컵 속 물', { size: 0.17 }); cupL.position.set(-0.5, 1.08, 0.35); g.add(cupL);
    const tankL = label('수조 속 물', { size: 0.17 }); tankL.position.set(-0.75, 0.22, 0.82); g.add(tankL);

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, moving = running || ran;
      // 실행 전에는 바로 앞 시각의 상태를 보여 준다
      const v = moving ? now(c, t, ran) : { min: mins[Math.max(0, c - 1)], cup: Number(cupT[Math.max(0, c - 1)]), tank: Number(tankT[Math.max(0, c - 1)]) };
      colorAt(v.cup, cupMat.color); colorAt(v.tank, tankMat.color);
      const blank = !moving && c === 0;
      const done = moving ? c : Math.max(0, c - 1);
      const key = `${c}|${blank}|${v.min.toFixed(2)}|${v.cup.toFixed(0)}|${v.tank.toFixed(0)}`;
      tex.draw(key, (x, W2, H2) => {
        x.fillStyle = '#f7faff'; x.fillRect(0, 0, W2, H2);
        x.textBaseline = 'middle';
        x.fillStyle = '#141b5d'; x.font = FONT(46); x.textAlign = 'left'; x.fillText(`초시계 ${v.min.toFixed(0)}분`, 36, 48);
        const box = (bx, title, val, color) => {
          x.fillStyle = color; x.fillRect(bx, 92, 462, 132);
          x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = FONT(36, 700); x.fillText(title, bx + 231, 122);
          x.font = FONT(76); x.fillText(blank ? '-- ℃' : `${val.toFixed(0)} ℃`, bx + 231, 185);
        };
        box(36, '컵 속 물', v.cup, '#c2452d'); box(526, '수조 속 물', v.tank, '#2456c4');
        const px = (m) => 120 + m * 85, py = (d) => 552 - (d - 10) * 4.8;
        x.strokeStyle = '#d5dff2'; x.lineWidth = 2; x.fillStyle = '#5b6577'; x.font = FONT(30, 700);
        for (const d of [20, 30, 40, 50, 60]) { x.beginPath(); x.moveTo(px(0), py(d)); x.lineTo(px(10), py(d)); x.stroke(); x.textAlign = 'right'; x.fillText(d, 100, py(d)); }
        for (let m = 0; m <= 10; m += 2) { x.beginPath(); x.moveTo(px(m), py(10)); x.lineTo(px(m), py(62)); x.stroke(); x.textAlign = 'center'; x.fillText(`${m}분`, px(m), 578); }
        if (blank) return;
        [[cupT, v.cup, '#c2452d'], [tankT, v.tank, '#2456c4']].forEach(([arr, live, color]) => {
          const pts = [];
          for (let i = 0; i < (moving ? done : done + 1); i++) pts.push([mins[i], Number(arr[i])]);
          if (moving) pts.push([v.min, live]);
          x.strokeStyle = color; x.fillStyle = color; x.lineWidth = 7; x.beginPath();
          pts.forEach(([m, d], i) => (i ? x.lineTo(px(m), py(d)) : x.moveTo(px(m), py(d)))); x.stroke();
          pts.forEach(([m, d]) => { x.beginPath(); x.arc(px(m), py(d), 10, 0, Math.PI * 2); x.fill(); });
        });
      });
    };
    return g;
  };

  // 적은 값으로 그래프를 그린다
  const graph = (rows) => {
    const x = (m) => 40 + m * 26, y = (d) => 176 - (d - 10) * 2.8;
    const grid = [20, 30, 40, 50, 60].map((d) => `<line x1="${x(0)}" y1="${y(d)}" x2="${x(10)}" y2="${y(d)}" stroke="#e0e9f8"/><text x="34" y="${y(d) + 4}" text-anchor="end">${d}</text>`).join('')
      + [0, 2, 4, 6, 8, 10].map((m) => `<text x="${x(m)}" y="192" text-anchor="middle">${m}</text>`).join('');
    const line = (i, color) => {
      const pts = rows.map((r) => [x(Number(r.cells[0])), y(Number(r.cells[i]))]);
      return (pts.length > 1 ? `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="2.5"/>` : '')
        + pts.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="${color}"/>`).join('');
    };
    return `<svg viewBox="0 0 320 212" role="img" aria-label="시간에 따른 두 물의 온도 그래프" font-size="12" fill="#1b2340">${grid}<line x1="${x(0)}" y1="${y(10)}" x2="${x(10) + 6}" y2="${y(10)}" stroke="#1b2340"/><line x1="${x(0)}" y1="${y(10)}" x2="${x(0)}" y2="18" stroke="#1b2340"/>${line(1, '#c2452d')}${line(2, '#2456c4')}<text x="316" y="208" text-anchor="end">시간(분)</text><text x="6" y="12">온도(℃)</text><text x="150" y="12" fill="#c2452d">● 컵 속 물</text><text x="226" y="12" fill="#2456c4">● 수조 속 물</text></svg>`;
  };

  return {
    aria: '찬물이 든 수조에 따뜻한 물이 든 금속 컵을 넣고 온도 센서 두 개로 온도를 재는 3D.',
    controls: [{ key: 'c', label: '재는 시각', options: times.map((m, i) => [i, `${m}분`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.12, phi: 1.1, frame: [[-1.2, 0, -1.0], [1.2, 2.15, 0.72]] } },
    readouts: [['m', '시간'], ['a', '컵 속 물'], ['b', '수조 속 물']],
    read: (s) => ({ m: `${times[s.c]}분`, a: `${cupT[s.c]} ℃`, b: `${tankT[s.c]} ℃` }),
    live: (s, t) => { const v = now(s.c, t, false); return { m: `${v.min.toFixed(0)}분`, a: `${v.cup.toFixed(0)} ℃`, b: `${v.tank.toFixed(0)} ℃` }; },
    runLabel: (s) => (s.c ? `${times[s.c]}분까지 기다리기` : '처음 온도 재기'),
    duration: () => DUR,
    columns: [Q.table.head[0], Q.table.rows[0][0], Q.table.rows[1][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [times[s.c], cupT[s.c], tankT[s.c]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `${times[s.c]}분이 되면 두 물의 온도는 어떻게 될까요?` : '따뜻한 물이 든 컵을 찬물 수조에 넣었어요. 처음 온도는 몇 ℃일까요?'),
      running: () => '시간이 흘러요. 태블릿의 두 온도를 살펴봐요.',
      done: () => '두 온도를 「표에 적기」로 남겨요.',
    },
    autoList: times.map((_, i) => ({ c: i })),
    autoEnd: '여섯 번을 모두 적었어요. 두 온도가 어떻게 가까워졌는지 그래프에서 살펴봐요.',
    note: '2분 간격의 시간은 화면에서 빠르게 흘러요. 물의 색은 온도를 보여 주려고 넣은 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
