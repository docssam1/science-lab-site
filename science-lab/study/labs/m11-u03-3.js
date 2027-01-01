// 중1 열 · 탐구 3 — 같은 질량의 물과 식용유를 가열판에서 함께 가열하며 온도 재기(비열).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

const DUR = 2.6;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;

// 화면 텍스처. key가 같으면 다시 그리지 않는다.
function screenTex(THREE, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  let key = null, fn = null;
  const paint = () => { c.save(); c.clearRect(0, 0, w, h); fn(c, w, h); c.restore(); tex.needsUpdate = true; };
  tex.draw = (k, f) => { if (k === key) return; key = k; fn = f; paint(); };
  document.fonts?.load('800 40px "Pretendard Variable"', '가0℃').then(() => fn && paint()).catch(() => {});
  return tex;
}

export function spec(Q) {
  const times = Q.table.head.slice(1);
  const water = Q.table.rows[0].slice(1), oil = Q.table.rows[1].slice(1);
  const mins = times.map(Number);
  const now = (c, t, ran) => {
    const from = Math.max(0, c - 1), k = ran ? 1 : smooth(0.15, DUR - 0.3, t);
    const mix = (a) => Number(a[from]) + (Number(a[c]) - Number(a[from])) * k;
    return { min: mins[from] + (mins[c] - mins[from]) * k, w: mix(water), o: mix(oil) };
  };
  const last = mins.length - 1;

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, hotPlate, beaker, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(3.6, 2.6));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const plate = hotPlate(); plate.scale.setScalar(1.45); g.add(plate);
    const TOP = plate.topY * 1.45;
    const bx = 0.38;
    const cups = [[-bx, 0x3f9be8, 0.34, 0.4], [bx, 0xf0b21e, 0.7, 0.44]].map(([x, tint, opacity, level]) => {
      const b = beaker({ r: 0.31, h: 0.72, level, tint, opacity }); b.position.set(x, TOP, -0.07); g.add(b); return b;
    });
    // 온도 센서와 선
    const chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    [[-bx, 0xc2452d], [bx, 0xc2452d]].forEach(([x, color], i) => {
      const color2 = i ? 0x22262f : 0x2456c4;
      const rod = rodMesh(THREE, chrome, 0.016); rod.set(V(x, TOP + 0.1, -0.07), V(x, TOP + 0.98, -0.07)); g.add(rod);
      add(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 20), glossMat(color2), x, TOP + 1.06, -0.07);
      const curve = new THREE.CatmullRomCurve3([V(x, TOP + 1.15, -0.07), V(x * 1.5, TOP + 1.35, -0.35), V(x * 2.3, 1.0, -0.75), V(x * 1.4, 0.9, -1.0)]);
      const cord = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.014, 8), glossMat(color2)); cord.castShadow = true; g.add(cord);
    });
    // 태블릿(온도 그래프)
    const tablet = new THREE.Group(); tablet.position.set(0, 2.02, -1.03); tablet.rotation.x = -0.08; g.add(tablet);
    add(roundedBoxGeometry(2.3, 1.36, 0.08, 0.04), glossMat(0x232a3b), 0, 0, 0, tablet);
    const tex = screenTex(THREE, 1024, 590);
    add(new THREE.PlaneGeometry(2.16, 1.245), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, 0.045, tablet);
    const leg = rodMesh(THREE, chrome, 0.035); leg.set(V(0, 0.05, -1.1), V(0, 1.4, -1.1)); g.add(leg);
    add(roundedBoxGeometry(0.6, 0.07, 0.4, 0.03), glossMat(0x2f3b55), 0, 0.035, -1.1);
    const wl = label('물', { size: 0.18 }); wl.position.set(-bx, TOP + 0.24, 0.42); g.add(wl);
    const ol = label('식용유', { size: 0.18 }); ol.position.set(bx, TOP + 0.24, 0.42); g.add(ol);
    // 데워질 때 피어오르는 아지랑이
    const haze = puffCloud(24, { color: 0xffd9b0, opacity: 0.35, soft: 0.9 }); g.add(haze);

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, moving = running || ran;
      const p = Math.max(0, c - 1);
      const v = moving ? now(c, t, ran) : { min: mins[p], w: Number(water[p]), o: Number(oil[p]) };
      const blank = !moving && c === 0;
      const heating = (running && c > 0) || (!running && c > 0);
      plate.setOn(heating);
      cups[0].setLevel(0.4); cups[1].setLevel(0.44);
      const done = moving ? c : p;
      tex.draw(`${c}|${blank}|${v.min.toFixed(1)}|${v.w.toFixed(0)}|${v.o.toFixed(0)}`, (x, W, H) => {
        x.fillStyle = '#f7faff'; x.fillRect(0, 0, W, H);
        x.textBaseline = 'middle'; x.textAlign = 'left';
        x.fillStyle = '#141b5d'; x.font = FONT(42); x.fillText(`초시계 ${v.min.toFixed(0)}분`, 36, 40);
        const box = (bx0, title, val, color) => {
          x.fillStyle = color; x.fillRect(bx0, 74, 462, 118);
          x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = FONT(32, 700); x.fillText(title, bx0 + 231, 100);
          x.font = FONT(68); x.fillText(blank ? '-- ℃' : `${val.toFixed(0)} ℃`, bx0 + 231, 155);
        };
        box(36, '물', v.w, '#2456c4'); box(526, '식용유', v.o, '#c98a00');
        const top = Math.max(...water.map(Number), ...oil.map(Number)) + 5;
        const px = (m) => 120 + m * (840 / mins[last]), py = (d) => 536 - (d - 10) * (316 / (top - 10));
        x.strokeStyle = '#d5dff2'; x.lineWidth = 2; x.fillStyle = '#5b6577'; x.font = FONT(28, 700);
        for (let d = 20; d <= top - 5; d += 10) { x.beginPath(); x.moveTo(px(0), py(d)); x.lineTo(px(mins[last]), py(d)); x.stroke(); x.textAlign = 'right'; x.fillText(d, 100, py(d)); }
        mins.forEach((m) => { x.beginPath(); x.moveTo(px(m), py(10)); x.lineTo(px(m), py(top)); x.stroke(); x.textAlign = 'center'; x.fillText(`${m}분`, px(m), 566); });
        if (blank) return;
        [[water, v.w, '#2456c4'], [oil, v.o, '#c98a00']].forEach(([arr, live, color]) => {
          const pts = [];
          for (let i = 0; i < (moving ? done : done + 1); i++) pts.push([mins[i], Number(arr[i])]);
          if (moving) pts.push([v.min, live]);
          x.strokeStyle = color; x.fillStyle = color; x.lineWidth = 8; x.beginPath();
          pts.forEach(([m, d], i) => (i ? x.lineTo(px(m), py(d)) : x.moveTo(px(m), py(d)))); x.stroke();
          pts.forEach(([m, d]) => { x.beginPath(); x.arc(px(m), py(d), 10, 0, Math.PI * 2); x.fill(); });
        });
      });
      let n = 0;
      if (heating && moving) for (let i = 0; i < 24; i++) {
        const u = (i * 0.21 + t * 0.35) % 1, side = i % 2 ? 1 : -1;
        haze.userData.set(n++, side * bx + Math.sin(i * 3.1) * 0.2, TOP + 0.55 + u * 0.55, -0.07 + Math.cos(i * 1.7) * 0.18, 0.12 + u * 0.14, clamp(1 - u) * 0.5);
      }
      haze.userData.commit(n);
    };
    return g;
  };

  const graph = (rows) => {
    const top = 60, x = (m) => 40 + m * 66, y = (d) => 176 - (d - 10) * 2.8;
    const grid = [20, 30, 40, 50, 60].map((d) => `<line x1="${x(0)}" y1="${y(d)}" x2="${x(4)}" y2="${y(d)}" stroke="#e0e9f8"/><text x="34" y="${y(d) + 4}" text-anchor="end">${d}</text>`).join('')
      + [0, 1, 2, 3, 4].map((m) => `<text x="${x(m)}" y="192" text-anchor="middle">${m}</text>`).join('');
    const line = (i, color) => {
      const pts = rows.map((r) => [x(Number(r.cells[0])), y(Number(r.cells[i]))]);
      return (pts.length > 1 ? `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="2.5"/>` : '')
        + pts.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="${color}"/>`).join('');
    };
    return `<svg viewBox="0 0 320 212" role="img" aria-label="물과 식용유의 시간에 따른 온도 그래프" font-size="12" fill="#1b2340">${grid}<line x1="${x(0)}" y1="${y(10)}" x2="${x(4) + 6}" y2="${y(10)}" stroke="#1b2340"/><line x1="${x(0)}" y1="${y(10)}" x2="${x(0)}" y2="${y(top) - 6}" stroke="#1b2340"/>${line(1, '#2456c4')}${line(2, '#c98a00')}<text x="316" y="208" text-anchor="end">시간(분)</text><text x="6" y="12">온도(℃)</text><text x="180" y="12" fill="#2456c4">● 물</text><text x="228" y="12" fill="#c98a00">● 식용유</text></svg>`;
  };

  return {
    aria: '가열판 위의 물 비커와 식용유 비커에 온도 센서를 꽂고 가열하며 태블릿으로 온도를 읽는 3D.',
    controls: [{ key: 'c', label: '재는 시각', options: times.map((m, i) => [i, `${m}분`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.14, phi: 1.12, frame: [[-1.2, 0, -1.05], [1.2, 2.72, 0.68]] } },
    readouts: [['m', '시간'], ['w', '물'], ['o', '식용유']],
    read: (s) => ({ m: `${times[s.c]}분`, w: `${water[s.c]} ℃`, o: `${oil[s.c]} ℃` }),
    live: (s, t) => { const v = now(s.c, t, false); return { m: `${v.min.toFixed(0)}분`, w: `${v.w.toFixed(0)} ℃`, o: `${v.o.toFixed(0)} ℃` }; },
    runLabel: (s) => (s.c ? `${times[s.c]}분까지 가열하기` : '처음 온도 재기'),
    duration: () => DUR,
    columns: [Q.table.head[0], Q.table.rows[0][0], Q.table.rows[1][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [times[s.c], water[s.c], oil[s.c]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `${times[s.c]}분 동안 가열하면 물과 식용유 가운데 어느 쪽이 더 뜨거워질까요?` : '물 200 g과 식용유 200 g을 가열판에 올렸어요. 처음 온도를 재요.'),
      running: () => '가열판이 두 비커를 함께 데워요. 태블릿의 두 온도를 살펴봐요.',
      done: () => '두 온도를 「표에 적기」로 남겨요.',
    },
    autoList: times.map((_, i) => ({ c: i })),
    autoEnd: '다섯 번을 모두 적었어요. 같은 시간 동안 두 액체의 온도가 각각 몇 ℃ 올랐는지 견줘 봐요.',
    note: '1분 간격의 시간은 화면에서 빠르게 흘러요. 두 비커는 가열판 가운데에서 같은 거리에 있어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
