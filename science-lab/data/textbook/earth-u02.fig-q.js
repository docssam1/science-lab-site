// 지구과학 2단원 문제 그림
import { C, svg, SHOTS, imgW, r1, fitQ, RED, BLUE, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, INK, SOFT, DEEP, HOT, COOL, rockDefs, area, wave, section, flat, slope, fold, legend, fossil, column, smooth, depthTemp, sed, cycle } from './earth-u02.fig-lib.js';
import { kmapArt, eraBar } from './earth-u02.fig-c.js';

// ── 1. 상대·절대 연령
const q1Fault = () => {
  const R = rockDefs(['granite']);
  let o = section({ box: [16, 18, 364, 184], layers: [{ k: 'shale', top: flat(138) }, { k: 'sand', top: flat(96) }, { k: 'lime' }], fault: { a: [130, 18], b: [200, 184], drop: 30 } });
  const Qp = [[108, 184], [134, 184], [266, 18], [240, 18]];
  o += R.defs + `<clipPath id="${R.id}q"><rect x="16" y="18" width="348" height="166"/></clipPath><g clip-path="url(#${R.id}q)"><polygon points="${Qp.map(p => p.join(',')).join(' ')}" fill="none" stroke="#a5482f" stroke-width="9" stroke-dasharray="1.6 2.6"/>` + area(Qp, R.fill('granite'), { w: 1.3 }) + '</g>' + rect(16, 18, 348, 166, 'none', `stroke="${INK}" stroke-width="1.3"`);
  o += tag(44, 162, '1', { r: 11, size: 13 }) + tag(44, 118, '2', { r: 11, size: 13 }) + tag(44, 62, '3', { r: 11, size: 13 }) + T(150, 36, 'F', { size: 14, fill: '#8a1f14' }) + tag(210, 74, 'Q', { r: 11, size: 13 });
  o += legend(18, 196, ['shale', 'sand', 'lime'], { gap: 16 }) + legend(250, 196, ['granite'], { gap: 8 });
  return svg(380, 214, o);
};
const q1Correl3 = () => {
  const cols = [
    ['(가)', [{ k: 'sand', h: 28 }, { k: 'lime', h: 30 }, { k: 'tuff', h: 14 }, { k: 'shale', h: 28 }, { k: 'cong', h: 26 }]],
    ['(나)', [{ k: 'sand', h: 28 }, { k: 'lime', h: 30 }, { k: 'tuff', h: 14 }, { k: 'shale', h: 28 }]],
    ['(다)', [{ k: 'shale', h: 30, f: ['grapt'] }, { k: 'sand', h: 28 }, { k: 'lime', h: 30 }, { k: 'tuff', h: 14 }]],
  ];
  let o = '';
  cols.forEach(([n, ls], i) => { const x = 24 + i * 126; o += column(x, 172, 82, ls) + T(x + 41, 192, n, { size: 14 }); });
  o += legend(14, 202, ['shale', 'sand', 'lime'], { gap: 16 }) + legend(228, 202, ['tuff', 'cong'], { gap: 16 }) + fossil('grapt', 30, 232, 0.85) + TS(46, 237, '필석', { size: 12 });
  return svg(390, 244, o);
};
const q1Grid = () => {
  let o = box(20, 10, 180, 160, { fill: '#fff', c: INK, sw: 1.2, rx: 8 });
  const parent = [1, 6, 8, 15];
  for (let j = 0; j < 16; j++) { const cx = 48 + (j % 4) * 41, cy = 33 + Math.floor(j / 4) * 37; o += circ(cx, cy, 13, parent.includes(j) ? '#c2452d' : '#fff', `stroke="${INK}" stroke-width="1.3"`); }
  o += circ(40, 186, 7, '#c2452d', `stroke="${INK}"`) + TS(52, 191, '모원소', { size: 12.5 }) + circ(130, 186, 7, '#fff', `stroke="${INK}"`) + TS(142, 191, '자원소', { size: 12.5 });
  return svg(220, 200, o);
};
const q1AB = () => {
  const G = graph({ x0: 58, y0: 188, w: 272, h: 150, xm: 6, ym: 100, xticks: [0, 1, 2, 3, 4, 5, 6], yticks: [0, 25, 50, 75, 100], yname: '모원소의 비율(%)', xname: '시간(억 년)', grid: true, size: 12.5 });
  const P = half => [0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6].map(t => [G.X(t), G.Y(100 * 0.5 ** (t / half))]);
  let o = G.g + smooth(P(1), { c: HOT, w: 2.8 }) + smooth(P(2), { c: COOL, w: 2.8, dash: '7 4' });
  o += TS(G.X(0.55), G.Y(50) + 26, 'A', { size: 15, fill: HOT }) + TS(G.X(3.2), G.Y(100 * 0.5 ** 1.6) - 8, 'B', { size: 15, fill: COOL });
  return svg(360, 228, o);
};
const q1Dike = () => {
  let o = section({
    box: [16, 16, 366, 186],
    layers: [{ k: 'shale', top: flat(140) }, { k: 'sand' }],
    over: [{ k: 'lime', bot: flat(78), top: flat(16) }],
    intr: [{ k: 'basalt', p: [[220, 186], [240, 186], [224, 120], [212, 70], [196, 70], [208, 122]], bake: true }],
    unc: [flat(78)],
  });
  o += tag(46, 164, '1', { r: 11, size: 13 }) + tag(46, 108, '2', { r: 11, size: 13 }) + tag(46, 46, '3', { r: 11, size: 13 }) + tag(216, 150, 'K', { r: 11, size: 13 });
  o += T(300, 130, 'K: 8000만 년', { size: 13, fill: '#8a2a1a' });
  o += legend(18, 196, ['shale', 'sand', 'lime'], { gap: 14 }) + legend(252, 196, ['basalt'], { gap: 8 });
  return svg(380, 214, o);
};
const q1Lava = () => {
  const R = rockDefs(['shale', 'sand', 'basalt']);
  let o = R.defs;
  const panel = (x, name, sill) => {
    let g = T(x + 90, 16, name, { size: 14 });
    g += rect(x, 26, 180, 150, '#fff', `stroke="${INK}"`);
    g += area([[x, 176], [x, 120], [x + 180, 120], [x + 180, 176]], R.fill('shale'));
    g += area([[x, 76], [x, 26], [x + 180, 26], [x + 180, 76]], R.fill('sand'));
    g += area([[x, 120], [x, 76], [x + 180, 76], [x + 180, 120]], R.fill('basalt'), { w: 1.3 });
    g += line(x + 2, 124, x + 178, 124, { c: '#a5482f', w: 7, dash: '1.6 2.6' });
    if (sill) g += line(x + 2, 72, x + 178, 72, { c: '#a5482f', w: 7, dash: '1.6 2.6' });
    else for (const [dx, dy] of [[30, 66], [70, 70], [118, 64], [150, 69]]) g += `<path d="M${x + dx - 9} ${dy + 4}l8 -10l10 4l-4 9z" fill="#b3aca6" stroke="${INK}" stroke-width="1"/>`;
    g += tag(x + 26, 152, 'X', { r: 11, size: 13 }) + tag(x + 26, 98, 'Y', { r: 11, size: 13 }) + tag(x + 100, 46, 'Z', { r: 11, size: 13 });
    return g;
  };
  o += panel(12, '(가)', true) + panel(228, '(나)', false);
  o += line(104, 192, 140, 192, { c: '#a5482f', w: 7, dash: '1.6 2.6' }) + TS(148, 197, '열을 받아 변한 부분', { size: 12.5 });
  return svg(420, 206, o);
};
const q1Graded = () => {
  let o = `<g transform="rotate(-10 150 100)">` + sed('graded', 40, 44, 220, 52, { flip: true }) + sed('graded', 40, 96, 220, 52, { flip: true }) + `</g>`;
  o += tag(24, 92, 'P', { r: 12, size: 14 }) + tag(28, 148, 'Q', { r: 12, size: 14 }) + line(36, 92, 52, 86, { c: INK, w: 1 }) + line(40, 148, 60, 138, { c: INK, w: 1 });
  o += A(280, 150, 280, 60, { c: DEEP, w: 2.4, head: 9 }) + T(280, 46, '지금의 위', { size: 12.5 });
  return svg(310, 176, o);
};
const q1Correl4 = () => {
  const cols = [
    ['(가)', [{ k: 'shale', h: 30, f: ['grapt'] }, { k: 'lime', h: 30, f: ['fusu'] }, { k: 'shale', h: 30, f: ['ammo'] }, { k: 'lime', h: 30, f: ['numm'] }]],
    ['(나)', [{ k: 'shale', h: 30, f: ['grapt'] }, { k: 'shale', h: 30, f: ['ammo'] }, { k: 'lime', h: 30, f: ['numm'] }]],
    ['(다)', [{ k: 'shale', h: 30, f: ['grapt'] }, { k: 'lime', h: 30, f: ['fusu'] }, { k: 'shale', h: 30, f: ['ammo'] }]],
  ];
  let o = '';
  cols.forEach(([n, ls], i) => { const x = 24 + i * 126; o += column(x, 146, 82, ls) + T(x + 41, 166, n, { size: 14 }); });
  o += legend(20, 176, ['shale', 'lime'], { gap: 16 });
  o += [['grapt', '필석'], ['fusu', '방추충'], ['ammo', '암모나이트'], ['numm', '화폐석']].map(([k, t], i) => fossil(k, 24 + [0, 76, 168, 290][i], 212, 0.85) + TS(38 + [0, 76, 168, 290][i], 217, t, { size: 12 })).join('');
  return svg(390, 226, o);
};
const q1TwoDike = () => {
  let o = section({
    box: [16, 16, 366, 190],
    layers: [{ k: 'shale', top: flat(150) }, { k: 'sand' }],
    over: [{ k: 'lime', bot: flat(110), top: flat(68) }, { k: 'shale', bot: flat(68), top: flat(16) }],
    intr: [{ k: 'granite', p: [[96, 190], [108, 150], [120, 108], [150, 108], [156, 150], [170, 190]] }],
    unc: [flat(110)],
  });
  const R = rockDefs(['basalt']);
  const qp = [[262, 190], [280, 190], [262, 100], [246, 16], [230, 16], [244, 102]];
  o += R.defs + area(qp, R.fill('basalt'), { w: 1.3 });
  o += tag(46, 170, 'A', { r: 11, size: 13 }) + tag(46, 130, 'B', { r: 11, size: 13 }) + tag(46, 88, 'C', { r: 11, size: 13 }) + tag(46, 42, 'D', { r: 11, size: 13 }) + tag(136, 150, 'P', { r: 11, size: 13 }) + tag(256, 90, 'Q', { r: 11, size: 13 });
  o += legend(16, 200, ['shale', 'sand', 'lime'], { gap: 12 }) + legend(238, 200, ['granite'], { gap: 4 }) + legend(314, 200, ['basalt'], { gap: 4 });
  return svg(400, 218, o);
};

// ── 2. 지질시대
const q2Bar = () => {
  const B = eraBar(12, 30, 352, 44);
  let o = B.g;
  o += T(B.X(26), 58, '(가)', { size: 15, halo: '' }) + T(B.X(3.9), 58, '(나)', { size: 12.5, halo: '' }) + T(B.X(1.55), 58, '(다)', { size: 12.5, halo: '' });
  o += line(B.X(0.33), 74, B.X(0.33), 90, { c: INK, w: 1 }) + T(B.X(0.33) - 6, 104, '(라)', { size: 13 });
  o += TS(12, 20, '46억 년 전', { size: 12.5 }) + TE(366, 20, '현재', { size: 12.5 });
  o += line(B.X(0), 30, B.X(0), 24, { c: INK, w: 1 }) + line(B.X(46), 30, B.X(46), 24, { c: INK, w: 1 });
  return svg(376, 112, o);
};
const fosFig = (name, w = 200) => () => { const s = imgW(name, 8, 8, w - 16); return svg(w, r1((w - 16) * SHOTS[name].h / SHOTS[name].w + 16), s.g); };
const q2Ripple = () => svg(300, 130, sed('ripple', 20, 14, 260, 92) + A(12, 106, 12, 20, { c: DEEP, w: 2, head: 7 }) + T(150, 124, '단면(위쪽이 지표)', { size: 12.5, fill: SOFT }));
const q2Grad = () => svg(230, 170, sed('graded', 20, 26, 190, 112, { flip: true }) + T(115, 16, '㉠', { size: 16 }) + T(115, 160, '㉡', { size: 16 }));
const kyrs = [40, 38, 36, 34, 33, 31, 29, 27, 26, 24, 22, 20, 18, 16, 14, 13, 12, 11, 9, 7, 5, 3, 2, 1, 0];
const tvals = [-7, -5, -6, -7.5, 1.5, -3, -6, -7, -2, 0.5, -4, -6, -7.5, -8, -5, 1.5, -2, -5, -6, -7, -6, -8.5, -7, -0.5, 0];
const cvals = [200, 215, 200, 190, 280, 240, 205, 195, 250, 285, 230, 205, 190, 185, 210, 285, 255, 220, 200, 195, 205, 185, 195, 265, 280];
const iceTemp = (y0, h) => {
  const G = graph({ x0: 62, y0, w: 270, h, xm: 40, ym: 4, ylo: -9, xticks: [], yticks: [-8, -4, 0], yname: '기온 편차(℃)', size: 12, grid: true });
  return { G, g: G.g + smooth(kyrs.map((a, i) => [G.X(40 - a), G.Y(tvals[i])]), { c: HOT, w: 2.2 }) };
};
const xaxis = (G, y) => [0, 10, 20, 30, 40].map(a => T(G.X(40 - a), y, String(a), { size: 12 })).join('') + T(197, y + 16, '만 년 전 (0은 현재)', { size: 12 });
const q2Ice = () => { const t = iceTemp(116, 82); return svg(350, 156, t.g + xaxis(t.G, 132)); };
const q2IceCO2 = () => {
  const t = iceTemp(108, 76);
  const G = graph({ x0: 62, y0: 224, w: 270, h: 76, xm: 40, ym: 300, ylo: 160, xticks: [], yticks: [200, 250, 300], yname: 'CO₂ (ppm)', size: 12, grid: true });
  return svg(350, 262, t.g + G.g + smooth(kyrs.map((a, i) => [G.X(40 - a), G.Y(cvals[i])]), { c: COOL, w: 2.2 }) + xaxis(G, 240));
};
const q2Col4 = () => {
  let o = column(60, 182, 108, [{ k: 'lime', h: 40, f: ['trilo'] }, { k: 'shale', h: 40, f: ['ammo'] }, { k: 'sand', h: 40, f: ['numm'] }, { k: 'cong', h: 40, f: ['mammoth'] }]);
  o += tag(40, 162, 'A', { r: 11, size: 13 }) + tag(40, 122, 'B', { r: 11, size: 13 }) + tag(40, 82, 'C', { r: 11, size: 13 }) + tag(40, 42, 'D', { r: 11, size: 13 });
  o += [['trilo', '삼엽충'], ['ammo', '암모나이트'], ['numm', '화폐석'], ['mammoth', '매머드']].map(([k, t], i) => { const x = 18 + (i % 2) * 112, y = 202 + Math.floor(i / 2) * 24; return fossil(k, x, y, 0.8) + TS(x + 14, y + 5, t, { size: 12 }); }).join('');
  return svg(240, 238, o);
};
const q2Four = () => {
  const combos = [['(가)', ['ammo']], ['(나)', ['trilo', 'grapt']], ['(다)', ['numm']], ['(라)', ['fusu']]];
  let o = '';
  combos.forEach(([n, fs], i) => {
    const x = 6 + i * 102;
    o += box(x, 6, 96, 84, { fill: '#e9e4d6', c: INK, sw: 1.2, rx: 8 }) + T(x + 48, 108, n, { size: 14 });
    fs.forEach((f, j) => { o += fossil(f, x + 48 + (fs.length > 1 ? (j ? 22 : -22) : 0), 48, fs.length > 1 ? 1.5 : 2.1); });
  });
  o += [['ammo', '암모나이트'], ['trilo', '삼엽충'], ['grapt', '필석'], ['numm', '화폐석'], ['fusu', '방추충']].map(([k, t], i) => { const x = 16 + [0, 112, 188, 250, 330][i]; return fossil(k, x, 128, 0.75) + TS(x + 13, 133, t, { size: 12 }); }).join('');
  return svg(420, 144, o);
};
const q2Three = () => {
  let o = '';
  const P = [['A', 'crack', false], ['B', 'ripple', false], ['C', 'graded', true]];
  P.forEach(([n, k, flip], i) => { const x = 8 + i * 112; o += sed(k, x, 20, 100, 98, { flip }) + T(x + 50, 136, n, { size: 15 }); });
  o += T(170, 13, '↑ 지금의 위', { size: 12.5, fill: DEEP });
  return svg(340, 144, o);
};

// ── 3. 마그마와 암석
const q3Three = () => {
  let o = rect(8, 24, 464, 170, '#f6ead6', `stroke="${INK}"`) + rect(8, 24, 464, 26, '#bfe0ee');
  o += area([[8, 70], [92, 56], [102, 48], [102, 78], [8, 98]], '#8b8785') + area([[108, 48], [120, 56], [260, 70], [296, 76], [340, 176], [320, 186], [274, 96], [108, 78]], '#8b8785');
  o += area([[296, 76], [330, 50], [380, 34], [472, 38], [472, 94], [322, 92]], '#d9c4a0') + area([[354, 44], [368, 22], [384, 40]], '#8c6d4c');
  o += `<path d="M105 180C80 130 100 100 105 54C110 100 130 130 105 180Z" fill="#f08a5d" stroke="#8a2a1a"/>`;
  o += `<ellipse cx="372" cy="118" rx="20" ry="12" fill="#f08a5d" stroke="#8a2a1a"/>` + A(372, 104, 372, 52, { c: HOT, w: 2.6, head: 8 });
  o += `<path d="M212 190C196 160 200 130 208 100L218 100C224 130 232 160 216 190Z" fill="#f08a5d" stroke="#8a2a1a"/>` + area([[196, 63], [212, 30], [228, 65]], '#8c6d4c') + A(213, 98, 213, 72, { c: HOT, w: 2.4, head: 8 });
  o += tag(132, 108, 'A', { r: 11, size: 13 }) + tag(408, 126, 'B', { r: 11, size: 13 }) + tag(250, 128, 'C', { r: 11, size: 13 });
  o += T(105, 17, '해령', { size: 13 }) + T(212, 17, '열점 화산섬', { size: 13 }) + T(304, 17, '해구', { size: 13 }) + T(420, 17, '대륙', { size: 13 }) + line(304, 22, 299, 70, { c: INK, w: 1 });
  return svg(480, 202, o);
};
const q3Melt = () => {
  const G = depthTemp({ x0: 56, y0: 38, w: 270, h: 176, size: 12.5 });
  const px = G.X(0.62), py = G.Y(100);
  let o = G.g + circ(px, py, 4.6, INK);
  o += A(px, py - 4, G.X(0.6), G.Y(16), { c: DEEP, w: 2.6, head: 9 }) + tag(G.X(0.67), G.Y(50), '①', { r: 10, size: 13 });
  o += A(G.X(0.80) - 4, G.Y(106), G.X(0.57), G.Y(106), { c: '#1f6fb0', w: 2.6, head: 9 }) + tag(G.X(0.73), G.Y(122), '②', { r: 10, size: 13 });
  return svg(360, 308, o);
};
const q3Arrows = () => {
  const G = depthTemp({ x0: 56, y0: 38, w: 250, h: 180, size: 12.5 });
  const px = G.X(0.62), py = G.Y(100);
  let o = G.g + circ(px, py, 5, INK) + TS(px + 8, py - 6, 'X', { size: 14 });
  o += A(px, py - 6, G.X(0.6), G.Y(14), { c: DEEP, w: 2.6, head: 9 }) + T(G.X(0.46), G.Y(34), '(가)', { size: 13 });
  o += A(px, py + 6, px, G.Y(144), { c: DEEP, w: 2.6, head: 9 }) + T(px - 22, G.Y(132), '(나)', { size: 13 });
  o += A(G.X(0.79), G.Y(104), G.X(0.57), G.Y(104), { c: '#1f6fb0', w: 2.6, head: 9 }) + T(G.X(0.86), G.Y(116), '(다) 물', { size: 12.5 });
  return svg(340, 312, o);
};
const q3Aur = () => {
  const R = rockDefs(['shale', 'sand']);
  let o = R.defs + rect(12, 20, 336, 160, R.fill('shale'), `stroke="${INK}"`) + rect(12, 20, 336, 46, R.fill('sand'), `stroke="${INK}"`);
  const m = [[86, 180], [92, 130], [118, 108], [158, 108], [182, 134], [190, 180]];
  o += `<clipPath id="${R.id}a"><rect x="12" y="20" width="336" height="160"/></clipPath><g clip-path="url(#${R.id}a)"><polygon points="${m.map(p => p.join(',')).join(' ')}" fill="none" stroke="#c2452d" stroke-width="22" stroke-opacity=".35" stroke-linejoin="round"/>` + area(m, '#f08a5d', { w: 1.3 }) + '</g>' + T(138, 152, '마그마', { size: 13, halo: '' });
  o += tag(195, 120, '㉠', { r: 12, size: 14 }) + tag(300, 100, '㉡', { r: 12, size: 14 }) + tag(60, 40, '㉢', { r: 12, size: 14 }) + tag(310, 164, '㉣', { r: 12, size: 14 });
  o += TS(14, 14, '지표', { size: 12.5 });
  return svg(360, 190, o);
};
const faultArt = (x, name, drop, w = 160) => section({ box: [x, 30, x + w, 130], layers: [{ k: 'sand', top: flat(104) }, { k: 'shale', top: flat(80) }, { k: 'lime' }], fault: { a: [x + w * 0.38, 30], b: [x + w * 0.66, 130], drop } }) + T(x + w / 2, 18, name, { size: 14 });
const foldArt = (x, name, w = 160) => {
  const f = base => u => base + 22 * Math.cos((u - x) / w * 2 * Math.PI * 1.25 + Math.PI * 0.75);
  return section({ box: [x, 30, x + w, 130], layers: [{ k: 'sand', top: f(112) }, { k: 'shale', top: f(86) }, { k: 'lime', top: f(62) }, { k: 'sand' }] }) + T(x + w / 2, 18, name, { size: 14 });
};
const q3Struct = () => svg(380, 140, faultArt(10, '(가)', 24) + foldArt(206, '(나)'));
const q3Anti = () => {
  const f = base => x => base - 34 * Math.cos((x - 150) / 260 * 2 * Math.PI);
  let o = section({ box: [20, 20, 280, 154], layers: [{ k: 'sand', top: f(142) }, { k: 'shale', top: f(116) }, { k: 'lime' }] });
  o += tag(150, 134, 'A', { r: 11, size: 13 }) + tag(150, 96, 'B', { r: 11, size: 13 }) + tag(150, 48, 'C', { r: 11, size: 13 });
  return svg(300, 166, o);
};
const q3Cycle = () => svg(360, 258, cycle({ ss: '(가)' }, { w: 360, h: 258 }));
const q3FoldFault = () => {
  const f = base => x => base + 22 * Math.cos((x - 20) / 200 * 2 * Math.PI);
  const o = section({ box: [20, 20, 340, 160], layers: [{ k: 'sand', top: f(134) }, { k: 'shale', top: f(108) }, { k: 'lime', top: f(80) }, { k: 'sand' }], fault: { a: [190, 20], b: [240, 160], drop: 30 } });
  return svg(360, 172, o);
};
const q3ABC = () => {
  const names = [['A', '#d8d0c8'], ['B', '#e3d3a4'], ['C', '#d9ccd8'], ['마그마', '#f6b49a']];
  const labs = [['풍화·침식·', '퇴적·속성'], ['변성'], ['용융']];
  let o = '';
  names.forEach(([n, f], i) => { const x = 8 + i * 94; o += box(x, 40, 62, 40, { fill: f, c: INK, sw: 1.3, rx: 10 }) + T(x + 31, 65, n, { size: n.length > 1 ? 13.5 : 17, halo: '' }); });
  labs.forEach((l, i) => { const x = 70 + i * 94; o += A(x + 2, 60, x + 30, 60, { c: DEEP, w: 2.6, head: 9 }) + l.map((t, j) => T(x + 16, 16 + j * 14 + (l.length === 1 ? 8 : 0), t, { size: 12 })).join(''); });
  return svg(360, 94, o);
};

// ── 4. 우리나라
const q4Fossil = () => {
  const { K, g } = kmapArt({ w: 280, lon: [125.0, 130.2], lat: [33.0, 38.75], reg: false });
  let o = g + K.frame;
  const [px, py] = K.P(128.3, 34.92);
  o += circ(px, py, 5, '#c2452d', `stroke="#fff" stroke-width="1.6"`) + tag(px + 30, py + 14, '㉠', { r: 12, size: 14 }) + line(px + 6, py + 3, px + 19, py + 10, { c: INK, w: 1 });
  return svg(280, r1(K.h), o);
};
const q4Cone = () => {
  const panel = (x, name, art) => rect(x, 24, 112, 96, '#eaf5fb', `stroke="${INK}"`) + T(x + 56, 16, name, { size: 12.5 }) + art(x);
  const sea = x => rect(x, 84, 112, 36, '#86c0da');
  let o = panel(6, '① 물속 분출', x => sea(x) + `<path d="M${x + 56} 118L${x + 42} 96L${x + 70} 96Z" fill="#8c6d4c"/>` + [[x + 56, 70, 17], [x + 40, 56, 12], [x + 74, 52, 13]].map(([a, b, r]) => circ(a, b, r, '#cfc8c0', 'stroke="#6b625a"')).join('') + A(x + 56, 96, x + 56, 72, { c: HOT, w: 2.6, head: 8 }));
  o += panel(124, '② 화산재가 쌓임', x => sea(x) + area([[x + 14, 120], [x + 36, 58], [x + 48, 70], [x + 64, 70], [x + 76, 58], [x + 98, 120]], '#c9a873') + [78, 92, 106].map(y => smooth([[x + 24 + (y - 78) * -0.3, y], [x + 56, y - 6], [x + 88 + (y - 78) * 0.3, y]], { c: '#8d6e45', w: 1.4 })).join(''));
  o += panel(242, '③ 파도에 깎임', x => sea(x) + area([[x + 24, 100], [x + 30, 66], [x + 46, 58], [x + 52, 72], [x + 66, 72], [x + 78, 58], [x + 92, 70], [x + 92, 100]], '#c9a873') + [78, 90].map(y => line(x + 25, y, x + 92, y, { c: '#8d6e45', w: 1.4 })).join('') + smooth([[x + 4, 100], [x + 18, 92], [x + 32, 100], [x + 46, 92], [x + 60, 100]], { c: '#fff', w: 2.4 }));
  o += A(119, 72, 123, 72, { c: DEEP, w: 3, head: 7 }) + A(237, 72, 241, 72, { c: DEEP, w: 3, head: 7 });
  return svg(360, 126, o);
};
const q4Cliff = () => {
  let o = rect(8, 8, 344, 184, '#dfeef7', `stroke="${INK}"`);
  const cols = ['#d8c9a0', '#b9a57c', '#e8dcb4', '#a89270', '#d8c9a0', '#b9a57c', '#e8dcb4', '#a89270', '#d8c9a0'];
  let y = 36;
  cols.forEach((c, i) => { const h = 12 + (i % 3) * 3; o += area([[60 + (i % 2) * 10, y], [340, y], [340, y + h], [52 + (i % 3) * 9, y + h]], c, { w: 1 }); y += h; });
  o += rect(8, y - 6, 344, 192 - y + 6, '#6fb0d0');
  for (let k = 0; k < 2; k++) o += smooth([[12, y + 4 + k * 12], [40, y - 6 + k * 12], [70, y + 4 + k * 12], [100, y - 6 + k * 12], [130, y + 4 + k * 12]], { c: '#fff', w: 2.6 });
  return svg(360, 200, o);
};
const q4Two = () => {
  let o = T(100, 16, '(가) 지역', { size: 14 }) + T(290, 16, '(나) 지역', { size: 14 });
  o += column(50, 160, 100, [{ k: 'lime', h: 40, f: ['trilo'] }, { k: 'lime', h: 40, f: ['trilo', 'grapt'] }, { k: 'shale', h: 36 }]);
  o += column(240, 160, 100, [{ k: 'shale', h: 40, f: ['track'] }, { k: 'sand', h: 40 }, { k: 'shale', h: 36, f: ['track'] }]);
  for (const y of [100, 108]) o += smooth([[242, y], [255, y - 4], [268, y], [281, y - 4], [294, y], [307, y - 4], [320, y], [333, y - 4]], { c: '#6b5c45', w: 1.6 });
  o += line(343, 100, 352, 86, { c: INK, w: 1 }) + T(362, 80, '연흔', { size: 12.5 });
  o += legend(30, 172, ['lime', 'shale', 'sand'], { gap: 16 });
  o += [['trilo', '삼엽충'], ['grapt', '필석'], ['track', '공룡 발자국']].map(([k, t], i) => fossil(k, 34 + i * 110, 204, 0.85) + TS(48 + i * 110, 209, t, { size: 12 })).join('');
  return svg(390, 218, o);
};
const q4Hantan = () => {
  const R = rockDefs(['granite', 'basalt']);
  let o = R.defs + area([[10, 190], [10, 66], [92, 66], [134, 156], [196, 158], [240, 72], [350, 70], [350, 190]], R.fill('granite'), { w: 1.3 });
  o += area([[92, 66], [240, 72], [196, 158], [134, 156]], R.fill('basalt'), { w: 1.3 });
  o += area([[140, 66], [196, 68], [182, 134], [166, 152], [150, 134]], '#cfe6ef', { w: 1.1 }) + smooth([[154, 134], [166, 146], [178, 134]], { c: '#3d85a8', w: 3 });
  for (const [x, a, b] of [[104, 76, 112], [118, 80, 130], [208, 84, 130], [224, 80, 112]]) o += line(x, a, x, b, { c: '#4a4441', w: 1.2 });
  o += T(58, 130, '화강암', { size: 13 }) + T(296, 130, '화강암', { size: 13 }) + T(110, 48, '현무암', { size: 13 }) + T(168, 46, '강', { size: 13, fill: COOL }) + line(108, 54, 118, 76, { c: INK, w: 1 });
  return svg(360, 198, o);
};

// ── 대단원 평가 · 도전
const x1Sec = () => {
  let o = section({
    box: [16, 16, 366, 186],
    layers: [{ k: 'sand', top: flat(150) }, { k: 'shale' }],
    over: [{ k: 'lime', bot: flat(92), top: flat(16) }],
    intr: [{ k: 'granite', p: [[196, 186], [204, 148], [210, 100], [236, 90], [248, 130], [260, 186]] }],
    unc: [flat(92)],
  });
  for (const x of [120, 160, 290, 322]) o += `<path d="M${x - 7} 88l6-9l9 4l-4 7z" fill="#d3cbbb" stroke="${INK}" stroke-width="1"/>`;
  o += tag(46, 168, 'A', { r: 11, size: 13 }) + tag(46, 120, 'B', { r: 11, size: 13 }) + tag(46, 52, 'C', { r: 11, size: 13 }) + tag(230, 132, 'P', { r: 11, size: 13 });
  o += legend(16, 196, ['sand', 'shale', 'lime'], { gap: 14 }) + legend(264, 196, ['granite'], { gap: 8 });
  return svg(380, 214, o);
};
const x2Correl = () => {
  const cols = [
    ['(가)', [{ k: 'lime', h: 32 }, { k: 'tuff', h: 14 }, { k: 'sand', h: 30 }, { k: 'cong', h: 30 }]],
    ['(나)', [{ k: 'lime', h: 32 }, { k: 'tuff', h: 14 }, { k: 'shale', h: 34 }]],
    ['(다)', [{ k: 'shale', h: 34 }, { k: 'lime', h: 32 }, { k: 'tuff', h: 14 }]],
  ];
  let o = '';
  cols.forEach(([n, ls], i) => { const x = 24 + i * 126; o += column(x, 148, 82, ls) + T(x + 41, 168, n, { size: 14 }); });
  o += legend(14, 178, ['shale', 'sand', 'lime'], { gap: 16 }) + legend(228, 178, ['tuff', 'cong'], { gap: 16 });
  return svg(390, 196, o);
};
const x3Curve = () => {
  const G = graph({ x0: 56, y0: 180, w: 232, h: 138, xm: 12, ym: 100, xticks: [0, 3, 6, 9, 12], yticks: [0, 25, 50, 75, 100], yname: 'X의 비율(%)', xname: '시간(억 년)', grid: true, size: 12.5 });
  const P = [0, 1, 2, 3, 4, 5, 6, 7.5, 9, 10.5, 12].map(t => [G.X(t), G.Y(100 * 0.5 ** (t / 3))]);
  return svg(310, 220, G.g + smooth(P, { c: HOT, w: 2.8 }) + TS(G.X(1.6), G.Y(70) - 8, 'X', { size: 15, fill: HOT }));
};
const x5Struct = () => svg(360, 138, sed('cross', 16, 10, 150, 100) + sed('crack', 194, 10, 150, 100) + T(91, 130, '(가)', { size: 14 }) + T(269, 130, '(나)', { size: 14 }));
const x6Melt = () => {
  const G = depthTemp({ x0: 52, y0: 38, w: 210, h: 160, wet: false, size: 12.5 });
  const a = [G.X(0.60), G.Y(95)], b = [G.X(0.59), G.Y(20)];
  let o = G.g + circ(...a, 4.6, INK) + circ(...b, 4.6, INK) + A(a[0], a[1] - 6, b[0], b[1] + 8, { c: DEEP, w: 2.6, head: 9 });
  o += TS(a[0] + 9, a[1] + 4, 'A', { size: 15 }) + TS(b[0] + 9, b[1] + 2, 'B', { size: 15 });
  return svg(290, 266, o);
};
const x7Fault = () => {
  let o = section({ box: [20, 24, 340, 170], layers: [{ k: 'sand', top: flat(128) }, { k: 'shale', top: flat(90) }, { k: 'lime' }], fault: { a: [130, 24], b: [220, 170], drop: 32 } });
  o += tag(270, 70, 'A', { r: 12, size: 14 }) + tag(66, 70, 'B', { r: 12, size: 14 }) + T(232, 186, 'F', { size: 15, fill: '#8a1f14' });
  o += legend(20, 192, ['sand', 'shale', 'lime'], { gap: 16 });
  return svg(360, 210, o);
};
const x8Gorge = () => {
  const s = imgW('gorge', 4, 4, 352);
  const [px, py] = s.at('basalt');
  return svg(360, r1(352 * SHOTS.gorge.h / SHOTS.gorge.w + 8), s.g + tag(px, py, '㉠', { r: 13, size: 15 }));
};
const x9Cycle = () => svg(360, 258, cycle({}, { w: 360, h: 258 }));
const y1Complex = () => {
  let o = section({
    box: [16, 16, 376, 196],
    layers: [{ k: 'sand', top: flat(158) }, { k: 'shale' }],
    over: [{ k: 'lime', bot: flat(74), top: flat(16) }],
    intr: [{ k: 'granite', p: [[76, 196], [86, 150], [100, 100], [138, 100], [148, 150], [160, 196]] }],
    fault: { a: [70, 16], b: [178, 196], drop: 22 },
    unc: [flat(74)],
  });
  const R = rockDefs(['basalt']);
  const qp = [[300, 196], [318, 196], [300, 130], [290, 74], [274, 74], [282, 130]];
  o += R.defs + area(qp, R.fill('basalt'), { w: 1.3 });
  o += tag(40, 176, 'A', { r: 11, size: 13 }) + tag(40, 116, 'B', { r: 11, size: 13 }) + tag(40, 46, 'C', { r: 11, size: 13 }) + tag(118, 160, 'P', { r: 11, size: 13 }) + tag(292, 118, 'Q', { r: 11, size: 13 }) + T(128, 94, 'F', { size: 14, fill: '#8a1f14' });
  o += T(68, 92, 'P: 6억 년', { size: 12.5, fill: '#8a2a1a' }) + T(340, 110, 'Q: 2억 년', { size: 12.5, fill: '#8a2a1a' });
  o += legend(16, 206, ['sand', 'shale', 'lime'], { gap: 12 }) + legend(238, 206, ['granite'], { gap: 6 }) + legend(320, 206, ['basalt'], { gap: 4 });
  return svg(400, 224, o);
};
const y2Three = () => {
  const cols = [
    ['(가)', [{ k: 'lime', h: 40, f: ['trilo'] }, { k: 'shale', h: 40, f: ['ammo'] }]],
    ['(나)', [{ k: 'shale', h: 40, f: ['ammo'] }]],
    ['(다)', [{ k: 'lime', h: 40, f: ['coral'] }, { k: 'sand', h: 40, f: ['track'] }]],
  ];
  let o = '';
  cols.forEach(([n, ls], i) => { const x = 24 + i * 126; o += column(x, 100, 82, ls) + T(x + 41, 120, n, { size: 14 }); });
  o += legend(14, 130, ['lime', 'shale', 'sand'], { gap: 16 });
  o += [['trilo', '삼엽충'], ['ammo', '암모나이트'], ['coral', '산호'], ['track', '공룡 발자국']].map(([k, t], i) => { const x = 20 + [0, 90, 200, 270][i]; return fossil(k, x, 164, 0.85) + TS(x + 14, 169, t, { size: 12 }); }).join('');
  return svg(390, 178, o);
};
const y3FoldUnc = () => {
  const f = base => x => base + 30 * Math.cos((x - 90) / 210 * 2 * Math.PI);
  let o = section({
    box: [16, 20, 344, 176],
    layers: [{ k: 'sand', top: f(150) }, { k: 'shale', top: f(122) }, { k: 'lime' }],
    over: [{ k: 'cong', bot: flat(68), top: flat(20) }],
    unc: [flat(68)],
  });
  o += tag(40, 168, 'A', { r: 11, size: 13 }) + tag(40, 132, 'B', { r: 11, size: 13 }) + tag(40, 94, 'C', { r: 11, size: 13 }) + tag(40, 42, 'D', { r: 11, size: 13 });
  o += legend(16, 186, ['sand', 'shale', 'lime', 'cong'], { gap: 10 });
  return svg(360, 204, o);
};
const y4Column = () => {
  const G = graph({ x0: 52, y0: 172, w: 200, h: 130, xm: 10, ym: 100, xticks: [], yticks: [], yname: '기둥의 폭', xname: '식는 빠르기', size: 12.5 });
  const pts2 = [[1.2, 82], [2, 70], [2.8, 66], [3.6, 52], [4.6, 48], [5.4, 38], [6.4, 34], [7.4, 27], [8.6, 24], [9.4, 19]];
  let o = G.g + pts2.map(([x, y]) => dot(G.X(x), G.Y(y), 4, HOT)).join('') + smooth([[1, 82], [3, 62], [5, 43], [7, 30], [9.6, 19]].map(([x, y]) => [G.X(x), G.Y(y)]), { c: SOFT, w: 1.6, dash: '6 4' });
  o += T(G.X(1.2), 190, '느림', { size: 12 }) + T(G.X(8.6), 190, '빠름', { size: 12 }) + TE(46, G.Y(84), '넓다', { size: 12 }) + TE(46, G.Y(18), '좁다', { size: 12 });
  return svg(290, 214, o);
};

const RAW = {
  q1Fault, q1Correl3, q1Grid, q1AB, q1Dike, q1Lava, q1Graded, q1Correl4, q1TwoDike,
  q2Bar, q2Ammo: fosFig('fos-ammo'), q2Coral: fosFig('fos-coral'), q2Ripple, q2Grad, q2Ice, q2IceCO2, q2Col4, q2Four, q2Three,
  q3Three, q3Melt, q3Arrows, q3Aur, q3Struct, q3Anti, q3Cycle, q3FoldFault, q3ABC,
  q4Fossil, q4Cone, q4Cliff, q4Two, q4Hantan,
  x1Sec, x2Correl, x3Curve, x4Trilo: fosFig('fos-trilo'), x5Struct, x6Melt, x7Fault, x8Gorge, x9Cycle,
  y1Complex, y2Three, y3FoldUnc, y4Column,
};
export const FIGQ = Object.fromEntries(Object.entries(RAW).map(([k, f]) => [k, fitQ(f)]));
