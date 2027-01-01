// 생명과학 생명의 연속성과 다양성 · 탐구 3 — 초록 천 위 색 종이를 「새」가 집고, 남은 비율대로 다시 채우는 자연선택 모의실험.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

// 집기 → 다시 채우기
const T_PICK = 3.6, T_FILL = 5.2, T_END = 5.6;
const COLS = 10, ROWS = 6, STEP = 0.36, RAD = 0.15;

export function spec(Q) {
  // head: 세대 · 초록 · 주황 · 흰
  const H = Q.table.head, R = Q.table.rows;
  const colors = H.slice(1);
  const N = R.map((r) => r.slice(1).map(Number));
  const TOTAL = N[0].reduce((a, b) => a + b, 0);
  const HEX = { 초록: 0x57a845, 주황: 0xf28a1e, 흰: 0xf7f7f2 };
  const rnd = (n) => { const v = Math.sin(n * 12.9898 + 4.1414) * 43758.5453; return v - Math.floor(v); };
  // 자리 60곳(살짝 흐트러뜨린 격자)
  const spots = Array.from({ length: COLS * ROWS }, (_, i) => [
    (i % COLS - (COLS - 1) / 2) * STEP + (rnd(i) - 0.5) * 0.07,
    (Math.floor(i / COLS) - (ROWS - 1) / 2) * STEP + (rnd(i + 99) - 0.5) * 0.07,
  ]);
  const shuffled = (list, seed) => {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(seed + i * 7.3) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // 세대마다: 처음 놓인 색, 새가 집어 가는 자리, 다시 채운 뒤의 색
  let field = shuffled(N[0].flatMap((n, c) => Array(n).fill(c)), 3);
  const gens = R.map((_, j) => {
    const before = field.slice();
    if (j === 0) return { before, picked: [], after: before };
    // 살아남는 조각 수: 이 세대에서 표의 비율이 되도록 절반을 남긴다
    const keep = N[j].map((n) => Math.round(n / 2));
    const picked = [];
    colors.forEach((_, c) => {
      const mine = shuffled(before.map((v, i) => (v === c ? i : -1)).filter((i) => i >= 0), j * 100 + c);
      picked.push(...mine.slice(0, Math.max(0, mine.length - keep[c])));
    });
    const fill = shuffled(colors.flatMap((_, c) => Array(N[j][c] - Math.min(keep[c], before.filter((v) => v === c).length)).fill(c)), j * 31);
    const after = before.slice();
    const order = shuffled(picked, j * 57);
    order.forEach((i, k) => { after[i] = fill[k]; });
    field = after;
    return { before, picked: order, after };
  });

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, beaker }) => {
    const g = new THREE.Group();
    g.add(labTable(5.6, 2.9));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    // 초록 천: 올이 보이는 무늬
    const cv = document.createElement('canvas'); cv.width = 768; cv.height = 480;
    const c = cv.getContext('2d');
    c.fillStyle = '#4b9a3d'; c.fillRect(0, 0, 768, 480);
    for (let i = 0; i < 7000; i++) {
      c.fillStyle = ['#3f8a33', '#5aad48', '#468f38', '#62b552'][i % 4];
      c.fillRect(rnd(i) * 768, rnd(i + 5000) * 480, i % 2 ? 9 : 3, i % 2 ? 3 : 9);
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const W = COLS * STEP + 0.3, D = ROWS * STEP + 0.3;
    part(roundedBoxGeometry(W, 0.05, D, 0.02), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), -0.35, 0.025, 0);
    const XF = -0.35;
    const paper = colors.map((n) => mat(HEX[n] ?? 0x999999, { roughness: 0.75 }));
    const edge = mat(0x24381f, { roughness: 0.9 });
    const geo = new THREE.CylinderGeometry(RAD, RAD, 0.022, 36);
    const rim = new THREE.TorusGeometry(RAD, 0.008, 6, 36);
    const discs = spots.map(([x, z], i) => {
      const d = part(geo, paper[0], XF + x, 0.065, z);
      const r = part(rim, edge, 0, 0.008, 0, d); r.rotation.x = Math.PI / 2; r.castShadow = false;
      return d;
    });
    // 컵과 집게
    const XC = XF + W / 2 + 0.55;
    const cup = beaker({ r: 0.38, h: 0.6, level: 0 }); cup.position.set(XC, 0, 0.35); g.add(cup);
    const inCup = Array.from({ length: 40 }, (_, i) => {
      const a = rnd(i + 500) * Math.PI * 2, r = Math.sqrt(rnd(i + 600)) * 0.2;
      const d = part(geo, paper[0], XC + Math.cos(a) * r, 0.06 + i * 0.012, 0.35 + Math.sin(a) * r);
      d.rotation.set((rnd(i) - 0.5) * 0.5, 0, (rnd(i + 3) - 0.5) * 0.5);
      return d;
    });
    const steel = mat(0xdfe4ec, { metalness: 0.85, roughness: 0.18 });
    const armA = rodMesh(THREE, steel, 0.022), armB = rodMesh(THREE, steel, 0.022); g.add(armA, armB);
    const lc = label('「새」가 집은 조각 컵', { size: 0.18 }); lc.position.set(XC, 1.05, 0.35); g.add(lc);
    const lg = label('초록 천', { size: 0.18 }); lg.position.set(XF - W / 2 + 0.35, 0.3, -D / 2 - 0.05); g.add(lg);

    g.userData.set = (state, t, { running, ran }) => {
      const j = state.j, gen = gens[j], now = ran ? T_END : running ? t : 0;
      const put = (d, c) => { d.material = paper[c]; };
      let tip = null;
      if (j === 0) {
        // 1세대: 20개씩 흩어 놓는다
        discs.forEach((d, i) => {
          const k = smooth(0.2 + (i / TOTAL) * 3.6, 0.7 + (i / TOTAL) * 3.6, now);
          put(d, gen.after[i]);
          d.visible = k > 0.01;
          d.position.set(XF + spots[i][0], 0.065 + (1 - k) * 0.7, spots[i][1]);
        });
        inCup.forEach((d) => { d.visible = false; });
      } else {
        const n = gen.picked.length, each = (T_PICK - 0.2) / n;
        discs.forEach((d, i) => {
          put(d, gen.before[i]); d.visible = true;
          d.position.set(XF + spots[i][0], 0.065, spots[i][1]);
        });
        inCup.forEach((d) => { d.visible = false; });
        gen.picked.forEach((i, k) => {
          const u = clamp((now - 0.2 - k * each) / Math.max(each, 0.22));
          const d = discs[i];
          if (u >= 1) {
            if (k < inCup.length) { inCup[k].visible = true; put(inCup[k], gen.before[i]); }
            // 빈 자리에 새 조각을 채운다
            const f = smooth(T_PICK + (k / n) * (T_FILL - T_PICK - 0.4), T_PICK + 0.4 + (k / n) * (T_FILL - T_PICK - 0.4), now);
            put(d, gen.after[i]);
            d.visible = f > 0.01;
            d.position.y = 0.065 + (1 - f) * 0.7;
          } else if (u > 0) {
            const x = d.position.x + (XC - d.position.x) * u, z = d.position.z + (0.35 - d.position.z) * u;
            d.position.set(x, 0.065 + Math.sin(Math.PI * u) * 0.75 + u * 0.6, z);
            if (!tip || u < 0.9) tip = d.position.clone();
          }
        });
      }
      const show = !!tip && running;
      armA.visible = armB.visible = show;
      if (show) {
        const top = tip.clone().add(new THREE.Vector3(0.3, 0.85, 0.25));
        armA.set(tip.clone().add(new THREE.Vector3(-RAD * 0.75, 0.02, 0)), top);
        armB.set(tip.clone().add(new THREE.Vector3(RAD * 0.75, 0.02, 0)), top);
      }
    };
    return g;
  };
  // 표에 적은 세대의 색 비율 막대그래프
  const CSS = { 초록: '#4b9a3d', 주황: '#f28a1e', 흰: '#ffffff' };
  const graph = (rows) => {
    if (!rows.length) return '';
    const bars = rows.map((row, i) => {
      const nums = row.cells.slice(1).map(Number), sum = nums.reduce((a, b) => a + b, 0);
      let y = 130;
      const parts = nums.map((v, c) => {
        const h = (v / sum) * 110; y -= h;
        return `<rect x="${52 + i * 70}" y="${y.toFixed(1)}" width="40" height="${h.toFixed(1)}" fill="${CSS[colors[c]] ?? '#999'}" stroke="#46506a" stroke-width="1"/>`;
      }).join('');
      return `${parts}<text x="${72 + i * 70}" y="148" text-anchor="middle" font-size="12" fill="#1b2340">${row.cells[0]}세대</text>`;
    }).join('');
    const legend = colors.map((n, c) => `<rect x="338" y="${30 + c * 24}" width="14" height="14" fill="${CSS[n] ?? '#999'}" stroke="#46506a"/><text x="358" y="${42 + c * 24}" font-size="12" fill="#1b2340">${n}</text>`).join('');
    return `<svg viewBox="0 0 400 156" width="100%" style="max-width:460px" role="img" aria-label="세대에 따른 색의 비율 그래프"><text x="6" y="24" font-size="11" fill="#5a6376">100%</text><text x="18" y="133" font-size="11" fill="#5a6376">0%</text><line x1="40" y1="20" x2="40" y2="130" stroke="#8791a8"/><line x1="40" y1="130" x2="325" y2="130" stroke="#8791a8"/>${bars}${legend}</svg>`;
  };
  return {
    aria: '초록 천 위의 초록·주황·흰 색 종이 가운데 눈에 띄는 조각을 집게로 집고 다시 채우며 색의 비율이 바뀌는 것을 보는 3D.',
    controls: [{ key: 'j', label: H[0], options: R.map((r, i) => [i, `${r[0]}세대`]) }],
    initial: { j: 0 },
    scene: { build, view: { theta: 0, phi: 0.6, frame: [[-2.3, 0, -1.3], [2.5, 0.8, 1.3]] } },
    readouts: [['g', H[0]], ...colors.map((n, c) => [`c${c}`, n])],
    read: (s) => Object.fromEntries([['g', R[s.j][0]], ...colors.map((n, c) => [`c${c}`, R[s.j][c + 1]])]),
    live: (s) => Object.fromEntries([['g', R[s.j][0]], ...colors.map((n, c) => [`c${c}`, '?'])]),
    runLabel: (s) => (s.j === 0 ? '색 조각 흩어 놓기' : '「새」가 30초 동안 집기'),
    duration: () => T_END,
    columns: H,
    row: (s) => ({ id: s.j, order: s.j, cells: R[s.j].slice() }),
    after: graph,
    tips: {
      ready: (s) => (s.j === 0 ? '세 가지 색 조각을 같은 수로 흩어 놓아요. 초록 천 위에서는 어느 색이 눈에 잘 띌까요?' : `${R[s.j - 1][0]}세대의 천이에요. 「새」가 집고 나면 어떤 색이 늘어날까요?`),
      running: (s) => (s.j === 0 ? `${TOTAL}개를 천 위에 흩어 놓아요.` : '눈에 잘 띄는 조각이 많이 잡혀요. 남은 색의 비율대로 다시 채워요.'),
      done: () => '색마다 몇 개가 되었는지 보고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ j: i })),
    autoEnd: '네 세대를 모두 적었어요. 그래프에서 어느 색의 비율이 늘었는지 살펴봐요.',
    note: '30초 동안의 집기는 짧게 줄였어요. 수는 다시 채운 뒤 천에 있는 색별 개수예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
