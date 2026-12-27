// 고1 통합과학1 2단원 「물질과 규칙성」 문항·탐구·유형·선택 과목·읽기 그림.
// 문항 그림은 이름 대신 ㉠㉡㉢·(가)(나)를 쓰고, 답에만 나오는 이름·값은 적지 않는다.
import { C, svg, T, TS, TE, A, Q, line, rect, card, circ, dot, tri, lead, flow, tag, img, put, SHOTS, sub, sup, R,
  spectrum, bands, ruler, X, electron, atom, shellPos, nucleon, pie, EL, graph, poly } from './h1-u02.fig-lib.js';

const ink = C.ink, soft = C.soft;
// 별 그림은 둥글게 오려 네모 바탕이 보이지 않게 한다
const starImg = (id, x, y, d) => `<clipPath id="h102-${id}"><circle cx="${x + d / 2}" cy="${y + d / 2}" r="${d / 2 - 1}"/></clipPath><g clip-path="url(#h102-${id})">${img('birthStar', x, y, d, d).g}</g>`;
const space = (name, x, y, w, h) => rect(x, y, w, h, '#030509', 'rx="7"') + img(name, x + 2, y + 2, w - 4, h - 4).g;
const label = (p, name, x, y, o = {}) => { const [a, b] = p; return lead(a, b, x, y) + T(x, y - 6, name, o); };

// ── 01 탐구·유형 ──
const i1Kit = () => svg(220, 130, img('i1Kit', 0, 4, 220, 122).g);

const t1Types = () => {
  const L = [450, 520, 610];
  return svg(360, 132, bands([{ name: '(가)', type: 'cont' }, { name: '(나)', type: 'abs', lines: L }, { name: '(다)', type: 'em', lines: L }],
    { W: 360, left: 40, right: 36, h: 24, gap: 8, step: 100, minor: 20, size: 12.5, nameSize: 13 }).g);
};

const lineSet = (rows, H, o = {}) => {
  const b = bands(rows, { W: 380, left: 62, right: 34, h: 26, gap: 8, step: 50, minor: 10, size: 12.5, nameSize: 13, ...o });
  return svg(380, H || b.H + 2, b.g);
};
const t2Lines = () => lineSet([
  { name: '원소 A', type: 'em', lines: [430, 520, 640] }, { name: '원소 B', type: 'em', lines: [450, 580] },
  { name: '원소 C', type: 'em', lines: [470, 560, 610, 670] }, { name: '별 X', type: 'abs', lines: [430, 450, 520, 580, 640] }]);
const d2Lines = () => lineSet([
  { name: '원소 P', type: 'em', lines: [440, 530, 600] }, { name: '원소 Q', type: 'em', lines: [470, 560] },
  { name: '원소 R', type: 'em', lines: [420, 510, 660] }, { name: '별 Y', type: 'abs', lines: [420, 440, 510, 530, 600, 660] }]);

// ── 01 내신 ──
const d0Tube = () => {
  const t = img('dischargeTube', 14, 2, 66, 104), s0 = img('scope', 168, 18, 108, 78);
  let s = t.g + s0.g;
  s += A(80, 46, 162, 46, { c: '#d79a00', w: 2.6 });
  s += T(47, 120, '방전관', { size: 13 }) + T(224, 120, '분광기', { size: 13 });
  return svg(300, 124, s);
};
const d1Types = () => {
  const L = [440, 490, 600];
  return svg(360, 132, bands([{ name: '(가)', type: 'em', lines: L }, { name: '(나)', type: 'abs', lines: L }, { name: '(다)', type: 'cont' }],
    { W: 360, left: 40, right: 36, h: 24, gap: 8, step: 100, minor: 20, size: 12.5, nameSize: 13 }).g);
};
const d1Setup = () => {
  let s = img('bulbLit', 2, 20, 70, 70).g + img('gasBox', 122, 18, 82, 74).g;
  s += A(68, 52, 122, 52, { c: '#d79a00', w: 2.6 }) + A(204, 52, 290, 52, { c: '#d79a00', w: 2.6 });
  // 보는 곳과 보는 방향
  const eye = (x, y, t, dx, dy) => A(x + dx * 11, y + dy * 11, x + dx * 30, y + dy * 30, { c: ink, w: 1.6, dash: '4 2.5' }) + tag(x, y, t, { r: 10, size: 13 });
  s += eye(108, 31, '㉠', -1, 0) + eye(268, 31, '㉡', -1, 0) + eye(163, 130, '㉢', 0, -1);
  s += T(36, 106, '백열전구', { size: 12.5 }) + T(226, 106, '저온의 기체', { size: 12.5 });
  s += line(204, 92, 212, 98, { w: 0.9 });
  return svg(300, 144, s);
};
const fingerprint = (cx, cy) => {
  let o = '';
  for (let i = 1; i <= 8; i++) {
    const rx = 4.7 * i, ry = 6 * i, dy = i * 0.9 - 6, dash = i < 3 ? '' : ` stroke-dasharray="${12 + i * 7} 5 ${30 + i * 5} 4" stroke-dashoffset="${i * 23}"`;
    o += `<ellipse cx="${cx + (i % 3) - 1}" cy="${cy + dy * 0.6}" rx="${rx}" ry="${ry}" fill="none" stroke="#6b4a36" stroke-width="2.3" stroke-linecap="round"${dash}/>`;
  }
  return o + `<path d="M${cx} ${cy - 4}v3" fill="none" stroke="#6b4a36" stroke-width="2.3" stroke-linecap="round"/>`;
};
const d2Finger = () => {
  let s = fingerprint(48, 56) + T(48, 118, '지문', { size: 13 });
  s += line(100, 8, 100, 112, { c: '#cbbf9f', dash: '4 3' });
  s += T(224, 17, '원소 (가)', { size: 13 }) + spectrum(114, 23, 220, 26, { type: 'em', lines: [410, 434, 486, 656] });
  s += T(224, 69, '원소 (나)', { size: 13 }) + spectrum(114, 75, 220, 26, { type: 'em', lines: [447, 502, 588, 668] });
  s += TE(334, 116, '선스펙트럼', { size: 12, fill: soft });
  return svg(340, 122, s);
};
const d2Mix = () => {
  const x0 = 10, w = 326;
  return svg(380, 66, spectrum(x0, 6, w, 30, { type: 'em', lines: [410, 434, 486, [588.2, 1, 1.8], [590.8, 1, 1.8], 656] }) + ruler(x0, 39, w, { step: 50, minor: 10, size: 12.5 }));
};
const Qc = { u: '#f39a2b', d: '#8a5bc4' };
const quark = (x, y, k) => circ(x, y, 3.6, Qc[k], 'stroke="#4a2a00" stroke-width=".8"');
const hadron = (cx, cy, k) => circ(cx, cy, 11.5, k === 'p' ? '#fbd5d1' : '#e3e5ea', `stroke="${k === 'p' ? '#b23a30' : '#6c717b'}" stroke-width="1.1"`) + quark(cx - 4.4, cy - 3, 'u') + quark(cx + 4.4, cy - 3, k === 'p' ? 'u' : 'd') + quark(cx, cy + 4.8, 'd');
const d3Stages = () => {
  const e = (x, y) => electron(x, y, 3.2);
  let s = '';
  for (let i = 0; i < 4; i++) { s += card(2 + i * 95, 2, 90, 84, '#faf6ee') + T(47 + i * 95, 103, '㉠㉡㉢㉣'[i], { size: 14 }); }
  [[16, 20, 'u'], [44, 34, 'd'], [72, 18, 'u'], [78, 60, 'd'], [24, 56, 'd'], [52, 68, 'u'], [66, 42, 'u'], [14, 74, 'd'], [36, 12, 'u']].forEach(([x, y, k]) => s += quark(2 + x, y, k));
  [[32, 40], [58, 22], [80, 40], [40, 56], [68, 76], [12, 38]].forEach(([x, y]) => s += e(2 + x, y));
  s += hadron(97 + 22, 24, 'p') + hadron(97 + 66, 34, 'n') + hadron(97 + 36, 64, 'p') + hadron(97 + 72, 68, 'p');
  [[46, 18], [12, 46], [60, 52], [82, 14]].forEach(([x, y]) => s += e(97 + x, y));
  const N = (x, y, k) => nucleon(x, y, 6.5, k);
  s += N(192 + 28, 38, 'p') + N(192 + 39, 38, 'n') + N(192 + 28, 49, 'n') + N(192 + 39, 49, 'p') + N(192 + 66, 22, 'p') + N(192 + 70, 66, 'p') + N(192 + 20, 72, 'p');
  [[14, 20], [48, 14], [78, 44], [46, 70], [60, 48]].forEach(([x, y]) => s += e(192 + x, y));
  const at = (cx, cy, r, n, core) => circ(cx, cy, r, 'none', 'stroke="#8a7f6a" stroke-width=".9"') + shellPos(cx, cy, r, n).map(([a, b]) => e(a, b)).join('') + core;
  s += at(287 + 26, 30, 16, 1, nucleon(313, 30, 5, 'p'));
  s += at(287 + 62, 58, 19, 2, N(346, 55, 'p') + N(352, 55, 'n') + N(346, 61, 'n') + N(352, 61, 'p'));
  s += e(120, 118) + TS(128, 122, '전자', { size: 12.5 }) + quark(182, 118, 'u') + quark(190, 118, 'd') + TS(198, 122, '쿼크', { size: 12.5 }) + nucleon(248, 118, 5.5, 'p') + TS(257, 122, '양성자', { size: 12.5 });
  return svg(380, 128, s);
};
const d3Fog = () => {
  let s = card(2, 2, 172, 92, '#faf6ee') + card(186, 2, 172, 92, '#eef3fa');
  const wave = (pts) => `<path d="${pts}" fill="none" stroke="#d99a00" stroke-width="2.4"/>`;
  [[40, 24], [78, 70], [128, 30], [144, 72]].forEach(([x, y]) => s += nucleon(x, y, 8, 'p'));
  [[62, 40], [102, 48], [24, 62], [118, 70], [158, 44], [98, 16], [44, 80]].forEach(([x, y]) => s += electron(x, y, 3.6));
  s += wave('M6 34q5-8 10 0t10 0t10 0t10 0t10 2') + wave('M62 40q0 9 8 8t4 8t10 2t6 8') + tri(94, 70, 0.75, 0.66, 8, 4.5, '#d99a00');
  [[220, 26], [316, 30], [232, 72], [322, 74]].forEach(([x, y]) => s += circ(x, y, 13, 'none', 'stroke="#8a7f6a" stroke-width=".9"') + nucleon(x, y, 6, 'p') + electron(x + 13, y, 3.4));
  s += wave('M192 50' + 'q6-9 12 0t12 0'.repeat(1) + 't12 0'.repeat(9)) + tri(348, 50, 1, 0, 10, 5, '#d99a00');
  s += T(88, 112, '(가)', { size: 14 }) + T(272, 112, '(나)', { size: 14 });
  return svg(360, 118, s);
};
const d4Nucleons = () => {
  let s = card(2, 2, 296, 100, '#faf6ee');
  const pos = [[24, 26], [60, 44], [96, 20], [130, 48], [166, 24], [204, 46], [240, 22], [274, 46], [34, 74], [76, 80], [112, 70], [150, 82], [186, 70], [226, 80], [262, 76], [180, 46]];
  pos.forEach(([x, y], i) => s += nucleon(x, y, 9.5, i === 5 || i === 10 ? 'n' : 'p'));
  s += nucleon(96, 118, 7, 'p') + TS(107, 122.5, '양성자', { size: 12.5 }) + nucleon(176, 118, 7, 'n') + TS(187, 122.5, '중성자', { size: 12.5 });
  return svg(300, 130, s);
};

// ── 01 실력 ──
const x1Three = () => {
  const L = [430, 480, 590];
  const b = bands([{ name: '(가)', type: 'cont' }, { name: '(나)', type: 'abs', lines: L }, { name: '(다)', type: 'em', lines: L }],
    { W: 360, left: 40, right: 36, h: 34, gap: 12, step: 100, minor: 20, size: 12.5, nameSize: 13 });
  return svg(360, b.H + 2, b.g);
};
const x2Stars = () => lineSet([
  { name: '원소 X', type: 'em', lines: [430, 500, 620] }, { name: '원소 Y', type: 'em', lines: [460, 540] }, { name: '원소 Z', type: 'em', lines: [480, 570, 650] },
  { name: '별 (가)', type: 'abs', lines: [430, 460, 500, 540, 620] }, { name: '별 (나)', type: 'abs', lines: [460, 480, 540, 570, 650] }]);
const x2Far = () => {
  let s = rect(2, 2, 356, 112, '#030509', 'rx="9"');
  s += starImg('far', 8, 6, 104);
  s += circ(60, 58, 40, 'none', 'stroke="#9fc4ff" stroke-width="8" opacity=".35"') + circ(60, 58, 44, 'none', 'stroke="#cfe0ff" stroke-width="1" stroke-dasharray="3 3"');
  s += A(108, 58, 262, 58, { c: '#ffd45c', w: 2.4, dash: '9 6', head: 10 });
  const t = img('telescope', 262, 26, 84, 86);
  s += `<g transform="translate(${2 * 304} 0) scale(-1 1)">${t.g}</g>`;
  s += line(87, 92, 128, 128, { w: 1 }) + dot(87, 92, 2, ink) + TS(130, 134, '별의 대기', { size: 13 }) + T(44, 134, '별', { size: 13 }) + T(304, 134, '망원경', { size: 13 });
  s += line(50, 68, 44, 120, { w: 1 }) + dot(50, 68, 2.2, ink);
  return svg(360, 140, s);
};
const x3Particles = () => {
  let s = '';
  const big = (cx, q) => {
    let o = circ(cx, 46, 38, '#f4f2ec', `stroke="${ink}" stroke-width="1.3"`);
    [[-14, -12], [14, -12], [0, 14]].forEach(([dx, dy], i) => o += circ(cx + dx, 46 + dy, 11.5, Qc[q[i]], 'stroke="#4a2a00" stroke-width="1"'));
    return o;
  };
  s += big(48, ['u', 'u', 'd']) + big(150, ['u', 'd', 'd']);
  s += circ(252, 46, 38, '#f4f2ec', `stroke="${ink}" stroke-width="1.3" stroke-dasharray="3 3"`) + electron(252, 46, 6);
  s += T(48, 104, '㉠', { size: 14 }) + T(150, 104, '㉡', { size: 14 }) + T(252, 104, '㉢', { size: 14 });
  s += circ(72, 124, 7, Qc.u, 'stroke="#4a2a00" stroke-width="1"') + TS(83, 128.5, '위 쿼크', { size: 12.5 }) + circ(170, 124, 7, Qc.d, 'stroke="#4a2a00" stroke-width="1"') + TS(181, 128.5, '아래 쿼크', { size: 12.5 });
  return svg(300, 136, s);
};
const x4Pie = () => {
  const p = pie(120, 92, 78, [{ v: 75, fill: EL.A }, { v: 25, fill: EL.B }]);
  let s = p.g;
  const [ax, ay] = p.at(0, 0.5), [bx, by] = p.at(1, 0.58);
  s += T(ax, ay - 2, 'A', { size: 18, halo: '' }) + T(ax, ay + 18, '75 %', { size: 14, halo: '' }) + T(bx, by - 2, 'B', { size: 18, halo: '' }) + T(bx, by + 18, '25 %', { size: 14, halo: '' });
  return svg(240, 180, s);
};

// ── 02 탐구 ──
const stack = (y, name, parts, x0, w) => {
  let x = x0, o = TE(x0 - 6, y + 17, name, { size: 12.5 });
  for (const [v, fill, sym] of parts) {
    const ww = v / 100 * w;
    o += rect(x, y, ww, 26, fill, `stroke="${ink}" stroke-width=".9"`);
    if (ww >= 17) o += T(x + ww / 2, y + 17.5, sym, { size: 11.5, halo: '' });
    x += ww;
  }
  return o;
};
const i2Abund = () => {
  const x0 = 38, w = 212;
  let s = stack(6, '우주', [[74, EL.H, '수소'], [24, EL.He, '헬륨'], [2, EL.etc, '']], x0, w);
  s += stack(44, '지각', [[47, EL.O, '산소'], [28, EL.Si, '규소'], [8, EL.Al, 'Al'], [5, EL.Fe, ''], [12, EL.etc, '']], x0, w);
  s += stack(82, '사람', [[65, EL.O, '산소'], [18, EL.C, '탄소'], [10, EL.H, '수소'], [3, EL.N, ''], [4, EL.etc, '']], x0, w);
  s += line(x0, 114, x0 + w, 114, { w: 1 });
  for (let v = 0; v <= 100; v += 25) s += line(x0 + v / 100 * w, 114, x0 + v / 100 * w, 119, { w: 1 }) + T(x0 + v / 100 * w, 132, v, { size: 11.5 });
  s += TE(256, 147, '질량 비율(%)', { size: 11.5 });
  const keys = [[EL.Al, '알루미늄'], [EL.Fe, '철'], [EL.N, '질소'], [EL.etc, '그 밖']];
  let kx = 6;
  keys.forEach(([f, n], i) => { s += rect(kx, 155, 11, 11, f, `stroke="${ink}" stroke-width=".8"`) + TS(kx + 14, 165, n, { size: 11.5 }); kx += [84, 46, 56, 50][i]; });
  return svg(260, 172, s);
};

// ── 02 유형·내신·실력 ──
const tagAt = (p, x, y, t) => { const [a, b] = p; return line(a, b, x - 10, y, { w: 1, c: '#3d382f' }) + dot(a, b, 2.2, '#1c1a16') + tag(x, y, t, { r: 10, size: 13 }); };
const t2Layers = () => {
  const p = img('shellBig', 2, 6, 190, 188);
  let s = p.g;
  s += tagAt(p.at('h'), 234, 30, '㉠') + tagAt(p.at('he'), 234, 76, '㉡') + tagAt(p.at('fe'), 234, 122, '㉢');
  return svg(260, 200, s);
};
// (이름, 값, 색) 원그래프: 이름과 %는 바깥에
const pieOut = (cx, cy, r, parts, { size = 12, start = -90 } = {}) => {
  const p = pie(cx, cy, r, parts.map(([name, v, fill]) => ({ v, fill })), { start });
  let s = p.g;
  parts.forEach(([name, v], i) => {
    if (v >= 17) { const [x, y] = p.at(i, 0.6); s += T(x, y - 1, name, { size, halo: '' }) + T(x, y + size + 1, v + ' %', { size: size - 0.5, halo: '' }); }
  });
  return { g: s, p };
};
const legendRows = (x, y, parts, { size = 12, dy = 16 } = {}) => parts.map(([name, v, fill], i) => rect(x, y + i * dy - 9.5, 10, 10, fill, `stroke="${ink}" stroke-width=".8"`) + TS(x + 14, y + i * dy, `${name} ${v} %`, { size })).join('');
const t2Abund = () => {
  const sets = [['(가)', [['수소', 74, EL.H], ['헬륨', 24, EL.He], ['그 밖', 2, EL.etc]]],
    ['(나)', [['산소', 65, EL.O], ['탄소', 18, EL.C], ['수소', 10, EL.H], ['질소', 3, EL.N], ['그 밖', 4, EL.etc]]],
    ['(다)', [['산소', 47, EL.O], ['규소', 28, EL.Si], ['알루미늄', 8, EL.Al], ['철', 5, EL.Fe], ['그 밖', 12, EL.etc]]]];
  let s = '';
  sets.forEach(([k, parts], i) => {
    const cx = 64 + i * 126;
    const p = pie(cx, 74, 50, parts.map(([, v, fill]) => ({ v, fill })));
    s += T(cx, 16, k, { size: 14 }) + p.g + legendRows(cx - 46, 142, parts, { size: 12.5, dy: 16.5 });
  });
  return svg(380, 214, s);
};
const d2aStar = () => svg(220, 134, rect(30, 2, 160, 130, '#030509', 'rx="9"') + img('starCore', 46, 4, 128, 126).g);
const d2bBirth = () => {
  let s = space('birthProto', 20, 2, 96, 92) + space('birthStar', 244, 2, 96, 92);
  s += A(128, 48, 232, 48, { c: '#8a7f6a', w: 3, head: 12 }) + tag(178, 30, '?', { r: 13, size: 17, c: C.n });
  s += T(68, 112, '원시별', { size: 13.5 }) + T(292, 112, '주계열성', { size: 13.5 });
  return svg(360, 118, s);
};
// 별 단면(반원 모식도): 바깥부터 층 색
const half = (cx, cy, radii, fills) => radii.map((r, i) => `<path d="M${cx} ${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}Z" fill="${fills[i]}" stroke="${ink}" stroke-width="1.1"/>`).join('');
const d2cLayers = () => {
  const cx = 168, cy = 122;
  let s = half(cx, cy, [116, 98, 80, 62, 44, 26], ['#f7e488', '#f3a548', '#dd5540', '#b5458c', '#7654b4', '#8d949e']);
  s += line(cx, cy - 116, cx, cy + 116, { w: 1.4 });
  const t = (r, ang, y, name) => { const a = ang * Math.PI / 180, x = cx - r * Math.cos(a), yy = cy - r * Math.sin(a); return line(x, yy, 206, y, { w: 1, c: '#2a241c' }) + dot(x, yy, 2.4) + tag(216, y, name, { r: 10, size: 13 }); };
  s += t(107, 70, 26, '㉠') + t(71, 62, 66, '㉡') + t(10, 30, 118, '㉢');
  return svg(240, 244, s);
};
const d2dDisk = () => svg(360, 160, rect(70, 2, 220, 156, '#030509', 'rx="9"') + img('solGrains', 72, 4, 216, 152).g);
const d2eHuman = () => {
  const parts = [['㉠', 65, EL.O], ['탄소', 18, EL.C], ['수소', 10, EL.H], ['질소', 3, EL.N], ['그 밖', 4, EL.etc]];
  const p = pie(76, 82, 70, parts.map(([, v, fill]) => ({ v, fill })));
  let s = p.g;
  const [x, y] = p.at(0, 0.55);
  s += T(x, y, '㉠', { size: 18, halo: '' }) + T(x, y + 19, '65 %', { size: 13.5, halo: '' });
  s += legendRows(158, 54, parts.slice(1), { size: 12.5, dy: 20 });
  return svg(240, 168, s);
};
const d2fSpec = () => {
  const x0 = 56, w = 292;
  let s = TE(50, 28, '별빛', { size: 13 });
  s += spectrum(x0, 8, w, 30, { type: 'abs', lines: [410, 434, 486, 588, 656, [517, 0.22, 1.4], [527, 0.18, 1.2], [431, 0.16, 1.2], [630, 0.15, 1.2]] });
  s += [410, 434, 486, 588, 656].map(v => T(X(x0, w, v), 52, v, { size: 11.5, w: 600 })).join('') + TS(X(x0, w, 682), 52, 'nm', { size: 11.5 });
  return svg(360, 58, s);
};
const x2Layers = () => {
  const cx = 150, cy = 100;
  let s = half(cx, cy, [94, 74, 56, 40, 26, 14], ['#d7e9f7', '#b6d6c2', '#f1dca0', '#e9b08c', '#c9a0c9', '#8d949e']);
  s += line(cx, cy - 94, cx, cy + 94, { w: 1.4 });
  const t = (r, ang, y, name) => { const a = ang * Math.PI / 180, x = cx - r * Math.cos(a), yy = cy - r * Math.sin(a); return line(x, yy, 182, y, { w: 1 }) + dot(x, yy, 2.4) + tag(192, y, name, { r: 10, size: 13 }); };
  s += t(84, 66, 24, '㉠') + t(48, 52, 62, '㉡') + t(6, 30, 104, '㉢');
  return svg(260, 200, s);
};
const x2Compare = () => {
  let s = circ(82, 78, 48, '#fffdf6', `stroke="${ink}" stroke-width="1.6"`) + circ(252, 78, 74, '#fffdf6', `stroke="${ink}" stroke-width="1.6"`);
  [32, 16].forEach(r => s += circ(82, 78, r, 'none', 'stroke="#9a9182" stroke-width="1.1" stroke-dasharray="4 4"'));
  [60, 46, 32, 18].forEach(r => s += circ(252, 78, r, 'none', 'stroke="#9a9182" stroke-width="1.1" stroke-dasharray="4 4"'));
  s += T(82, 172, '태양 정도', { size: 14 }) + T(252, 172, '질량이 큼', { size: 14 });
  return svg(360, 182, s);
};
const x2Solar = () => {
  let s = '';
  [['solNebula', '(가)', 2, 2], ['solDisk', '(나)', 122, 2], ['solSystem', '(다)', 62, 128]].forEach(([n, k, x, y]) => { s += space(n, x, y, 116, 100) + T(x + 58, y + 118, k, { size: 13.5 }); });
  return svg(240, 250, s);
};
const x2Density = () => {
  const G = graph({ x0: 42, y0: 150, w: 320, h: 120, xm: 8, ym: 6, ys: 1, xticks: [], yname: '밀도(g/cm³)', size: 12.5, grid: true });
  let s = G.g;
  [['수성', 5.4], ['금성', 5.2], ['지구', 5.5], ['화성', 3.9], ['목성', 1.3], ['토성', 0.7], ['천왕성', 1.3], ['해왕성', 1.6]].forEach(([n, v], i) => {
    const x = G.X(i + 0.5);
    s += rect(x - 12, G.Y(v), 24, 150 - G.Y(v), i < 4 ? '#c98b5e' : '#8fb6dd', `stroke="${ink}" stroke-width="1"`) + T(x, G.Y(v) - 4, v, { size: 12.5, w: 600 }) + T(x, 165, n, { size: 12.5 });
  });
  const br = (a, b, t) => `<path d="M${G.X(a) + 6} 172v6H${G.X(b) - 6}v-6" fill="none" stroke="${ink}" stroke-width="1.2"/>` + T(G.X((a + b) / 2), 194, t, { size: 13 });
  s += br(0, 4, 'A') + br(4, 8, 'B');
  return svg(380, 200, s);
};
const x2Earth = () => {
  const a = [['철', 35, EL.Fe], ['산소', 30, EL.O], ['규소', 15, EL.Si], ['마그네슘', 13, EL.Mg], ['그 밖', 7, EL.etc]];
  const b = [['산소', 47, EL.O], ['규소', 28, EL.Si], ['알루미늄', 8, EL.Al], ['철', 5, EL.Fe], ['그 밖', 12, EL.etc]];
  let s = '';
  [[a, '(가)', 94], [b, '(나)', 278]].forEach(([parts, k, cx]) => {
    const p = pie(cx, 74, 52, parts.map(([, v, fill]) => ({ v, fill })));
    s += T(cx, 15, k, { size: 14 }) + p.g;
    parts.forEach(([, v], i) => { if (v >= 13) { const [x, y] = p.at(i, 0.62); s += T(x, y + 4, v, { size: 12, halo: '' }); } });
    parts.forEach(([n, v, fill], i) => { const x = cx - 80 + (i % 2) * 90, y = 144 + Math.floor(i / 2) * 17; s += rect(x, y - 9.5, 10, 10, fill, `stroke="${ink}" stroke-width=".8"`) + TS(x + 14, y, `${n} ${v} %`, { size: 12.5 }); });
  });
  return svg(370, 186, s);
};
const x2Body = () => {
  const p = img('person', 66, 2, 108, 176);
  let s = p.g;
  const drop = (x, y, c) => `<path d="M${x} ${y - 9}c4 6 6.5 8.500 6.500 11.500a6.500 6.500 0 1 1-13 0c0-3 2.500-5.500 6.500-11.500z" fill="${c}" stroke="${ink}" stroke-width=".9"/>`;
  const [cx, cy] = p.at('chest'), [ax, ay] = p.at('arm'), [lx, ly] = p.at('leg');
  s += line(cx, cy, 44, 50, { w: 1 }) + dot(cx, cy, 2.4, '#fff') + drop(34, 46, '#6fb9e8') + T(34, 70, '물', { size: 13.5 });
  s += line(ax, ay, 196, 72, { w: 1 }) + dot(ax, ay, 2.4, '#fff') + drop(206, 68, '#d9342b') + T(206, 92, '혈액', { size: 13.5 });
  const bone = (x, y) => `<g transform="translate(${x} ${y}) rotate(-35)" fill="#f7f0dc" stroke="${ink}" stroke-width="1"><circle cx="-13" cy="-4" r="4.500"/><circle cx="-13" cy="4" r="4.500"/><circle cx="13" cy="-4" r="4.500"/><circle cx="13" cy="4" r="4.500"/><rect x="-13" y="-3.500" width="26" height="7" stroke="none"/><path d="M-10-3.500H10M-10 3.500H10" fill="none"/></g>`;
  s += line(lx, ly, 44, 128, { w: 1 }) + dot(lx, ly, 2.4, '#fff') + bone(34, 128) + T(34, 156, '뼈', { size: 13.5 });
  return svg(240, 180, s);
};

// ── 03 탐구·유형·내신 ──
const i3Alkali = () => svg(240, 108, img('naWater', 0, 2, 240, 104).g);
const i3Cond = () => {
  const p = img('i3Cond', 0, 30, 240, 92);
  let s = p.g;
  const lab = (spot, t, x, y) => { const [a, b] = p.at(spot); return line(a, b, x, y + 4, { w: 1 }) + dot(a, b, 2.2) + T(x, y, t, { size: 12.5 }); };
  s += lab('electrode', '전극', 204, 18) + lab('bulb', '꼬마전구', 112, 14);
  const [a, b] = p.at('battery');
  s += line(a, b + 6, 46, 136, { w: 1 }) + dot(a, b + 6, 2.2) + T(46, 150, '전지', { size: 12.5 });
  return svg(240, 156, s);
};
const t3Shell = () => {
  const a = (cx, sh, name) => atom(cx, 58, sh, { nucleus: name, nr: 12, r0: 22, dr: 14, er: 4, size: 14 });
  return svg(300, 118, a(80, [2, 8, 2], 'A') + a(222, [2, 7], 'B'));
};
const d3Table = () => {
  const x0 = 56, cw = 62, ch = 38, y0 = 34;
  let s = TS(2, 16, '족', { size: 13 }) + TS(2, 31, '주기', { size: 13 });
  const cols = [[1, 0], [2, 1], [13, 2], [17, 3.6], [18, 4.6]];
  const X0 = k => x0 + k * cw;
  [[1, 0], [2, 1], [17, 3], [18, 4]].forEach(([g, k]) => s += T(X0(k) + cw / 2, 25, g, { size: 14 }));
  s += T(X0(2.5), 25, '…', { size: 14 });
  for (let p = 1; p <= 4; p++) s += T(20, y0 + (p - 1) * ch + 25, p, { size: 14 });
  const cells = [[1, 0], [1, 4], [2, 0], [2, 1], [2, 3], [2, 4], [3, 0], [3, 1], [3, 3], [3, 4], [4, 0], [4, 1]];
  const marks = { '1,0': '㉠', '2,0': '㉡', '3,0': '㉤', '3,3': '㉢', '2,4': '㉣' };
  for (const [p, k] of cells) {
    const m = marks[p + ',' + k], x = X0(k), y = y0 + (p - 1) * ch;
    s += rect(x + 1.500, y + 1.500, cw - 3, ch - 3, m ? '#ffe9a8' : '#f4f2ec', `rx="4" stroke="${ink}" stroke-width="1"`);
    if (m) s += T(x + cw / 2, y + ch / 2 + 6, m, { size: 17, halo: '' });
  }
  return svg(372, 188, s);
};
const d3Oil = () => svg(150, 140, img('oilJar', 20, 2, 110, 136).g);
const d4Mats = () => {
  const a = img('matSilicon', 0, 4, 116, 88), b = img('matCopper', 124, 4, 112, 88), c = img('matGlass', 244, 4, 116, 88);
  return svg(360, 122, a.g + b.g + c.g + T(58, 114, '(가)', { size: 14 }) + T(180, 114, '(나)', { size: 14 }) + T(302, 114, '(다)', { size: 14 }));
};
const shells3 = list => { let s = ''; for (const [cx, sh, k, nuc] of list) s += atom(cx, 54, sh, { nucleus: nuc || '', nr: 11, r0: 19, dr: 12, er: 3.8 }) + T(cx, 116, k, { size: 14 }); return s; };
const d3Shell = () => svg(360, 122, shells3([[58, [2, 1], '(가)'], [176, [2, 2], '(나)'], [298, [2, 8, 1], '(다)']]));
const d3Na = () => {
  const br = (x, r) => `<path d="M${x - r + 6} ${56 - r - 2}H${x - r}V${56 + r + 2}H${x - r + 6}M${x + r - 6} ${56 - r - 2}H${x + r}V${56 + r + 2}H${x + r - 6}" fill="none" stroke="${ink}" stroke-width="1.4"/>`;
  let s = atom(62, 56, [2, 8, 1], { nucleus: '+11', nr: 12, r0: 20, dr: 12, er: 3.8 });
  s += A(118, 56, 176, 56, { c: '#8a7f6a', w: 3, head: 12 }) + tag(146, 36, '?', { r: 12, size: 16, c: C.n });
  s += atom(232, 56, [2, 8], { nucleus: '+11', nr: 12, r0: 20, dr: 12, er: 3.8 }) + br(232, 40) + T(281, 20, '+', { size: 18 });
  s += T(62, 116, 'Na', { size: 14 }) + T(232, 116, 'Na' + sup('+'), { size: 14 });
  return svg(300, 122, s);
};
const ionBall = (x, y, r, fill, t, size = 16) => circ(x, y, r, fill, `stroke="${ink}" stroke-width="1.2"`) + circ(x - r * 0.35, y - r * 0.4, r * 0.18, '#fff', 'opacity=".65"') + T(x, y + size * 0.36, t, { size, halo: '' });
const d3Ions = () => svg(280, 110, ionBall(108, 55, 40, '#f4c07a', 'X' + sup('2+'), 19) + ionBall(197, 55, 50, '#a8d8a0', 'Y' + sup('2−'), 19));
const d3Mols = () => {
  const a = img('molH2O', 6, 6, 104, 74), b = img('molO2', 134, 20, 92, 40), c = img('molCH4', 252, 2, 94, 90);
  return svg(360, 114, a.g + b.g + c.g + T(58, 108, '(가)', { size: 14 }) + T(180, 108, '(나)', { size: 14 }) + T(299, 108, '(다)', { size: 14 }));
};
const d3Co2 = () => svg(280, 84, img('molCO2', 30, 4, 220, 76).g);
const d3N2 = () => svg(220, 90, img('molN2', 20, 6, 180, 78).g);
const d3Hand = () => svg(220, 140, img('wetPlug', 0, 1, 220, 138).g);

// ── 03 실력 ──
const x3Shells = () => svg(250, 208, (() => {
  let s = '';
  [[60, 50, [2, 1], 'A'], [186, 50, [2, 8], 'B'], [60, 156, [2, 8, 1], 'C'], [186, 156, [2, 8, 7], 'D']].forEach(([cx, cy, sh, k]) => s += atom(cx, cy, sh, { nucleus: k, nr: 11, r0: 19, dr: 14, er: 4.2, size: 14 }));
  return s;
})());
const x3Alk = () => svg(360, 138, (() => {
  let s = '';
  [[46, [2, 1], 'Li'], [136, [2, 8, 1], 'Na'], [272, [2, 8, 8, 1], 'K']].forEach(([cx, sh, k]) => s += atom(cx, 62, sh, { nucleus: k, nr: 11, r0: 18, dr: 12, er: 3.6, size: 12.5 }));
  return s;
})());
const x3MN = () => svg(300, 122, atom(80, 60, [2, 8, 2], { nucleus: 'M', nr: 12, r0: 21, dr: 15, er: 4, size: 14 }) + atom(222, 60, [2, 8, 7], { nucleus: 'N', nr: 12, r0: 21, dr: 15, er: 4, size: 14 }));
const bondFig = (atoms, bonds, er = 3.4) => {
  // atoms: [x, y, 바깥 반지름, 안쪽 전자 수, 홀로 전자 수]; bonds: [i, j, 쌍]
  let s = '';
  for (const [x, y, r] of atoms) s += circ(x, y, r, 'rgba(120,160,210,.12)', 'stroke="#6b6150" stroke-width="1.1"');
  for (const [x, y, , inner] of atoms) {
    s += circ(x, y, 3.6, '#8a5a3a', `stroke="${ink}" stroke-width=".8"`);
    if (inner) s += circ(x, y, 13, 'none', 'stroke="#8a7f6a" stroke-width=".9"') + shellPos(x, y, 13, inner).map(([a, b]) => electron(a, b, 2.8)).join('');
  }
  const used = atoms.map(() => []);
  for (const [i, j, n] of bonds) {
    const [x1, y1, r1] = atoms[i], [x2, y2, r2] = atoms[j], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const a = (d * d + r1 * r1 - r2 * r2) / (2 * d), mx = x1 + ux * a, my = y1 + uy * a;
    for (let k = 0; k < n; k++) {
      const off = (k - (n - 1) / 2) * 9, px = mx - uy * off, py = my + ux * off;
      s += electron(px - ux * 4, py - uy * 4, er) + electron(px + ux * 4, py + uy * 4, er);
    }
    used[i].push(Math.atan2(uy, ux)); used[j].push(Math.atan2(-uy, -ux));
  }
  atoms.forEach(([x, y, r, , lone], i) => {
    if (!lone) return;
    const dist = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))), chosen = [...used[i]];
    for (let p = 0; p < lone / 2; p++) {
      let best = 0, bd = -1;
      for (let k = 0; k < 72; k++) { const a = k * Math.PI / 36 - Math.PI, m = Math.min(...chosen.map(b => dist(a, b))); if (m > bd + 1e-6) { bd = m; best = a; } }
      chosen.push(best);
      for (const k of [-1, 1]) { const a = best + k * 4.2 / r; s += electron(x + r * Math.cos(a), y + r * Math.sin(a), er); }
    }
  });
  return s;
};
const x3Cov = () => {
  let s = bondFig([[44, 52, 22, 0, 0], [76, 52, 22, 0, 0]], [[0, 1, 1]], 4.2);
  s += bondFig([[161, 52, 31, 2, 4], [209, 52, 31, 2, 4]], [[0, 1, 2]], 4.2);
  s += bondFig([[64, 158, 31, 2, 4], [31, 186, 21, 0, 0], [97, 186, 21, 0, 0]], [[0, 1, 1], [0, 2, 1]], 4.2);
  s += bondFig([[161, 170, 31, 2, 2], [209, 170, 31, 2, 2]], [[0, 1, 3]], 4.2);
  s += [[60, 112, '(가)'], [185, 112, '(나)'], [64, 228, '(다)'], [185, 228, '(라)']].map(([x, y, t]) => T(x, y, t, { size: 14 })).join('');
  return svg(250, 236, s);
};
const x3O2 = () => {
  const o = cx => circ(cx, 55, 17, 'none', 'stroke="#8a7f6a" stroke-width="1"') + circ(cx, 55, 36, 'none', 'stroke="#8a7f6a" stroke-width="1"')
    + shellPos(cx, 55, 17, 2).map(([a, b]) => electron(a, b, 3.6)).join('') + shellPos(cx, 55, 36, 6).map(([a, b]) => electron(a, b, 3.6)).join('') + circ(cx, 55, 8, '#f08a7d', `stroke="${ink}" stroke-width="1"`) + T(cx, 108, '산소', { size: 13.500 });
  return svg(220, 114, o(58) + o(162));
};
const x3Melt = () => {
  const G = graph({ x0: 46, y0: 126, w: 232, h: 92, xm: 1000, ym: 6, xs: 200, ys: 2, yfmt: () => '', xticks: [0, 200, 400, 600, 1000], yticks: [0, 2, 4, 6], xname: '온도(℃)', yname: '전류', size: 12 });
  let s = G.g;
  s += line(G.X(801), G.Y(0), G.X(801), G.Y(5.600), { dash: '4 3', w: 1.100 }) + T(G.X(801), G.Y(0) + 15.600, '801', { size: 12, fill: C.nd });
  s += poly([[G.X(0), G.Y(0) - 1], [G.X(801), G.Y(0) - 1], [G.X(815), G.Y(3.600)], [G.X(870), G.Y(4.400)], [G.X(950), G.Y(5.100)]], { c: C.n, w: 3 });
  return svg(320, 164, s);
};

// ── 04 ──
const i4Dna = () => svg(240, 150, img('i4Dna', 0, 0, 240, 150).g);
const t4Silicate = () => {
  const a = img('silIso', 4, 6, 132, 90), b = img('silSingle', 150, 22, 138, 58), c = img('silSheet', 310, 2, 96, 100);
  return svg(420, 126, a.g + b.g + c.g + T(70, 120, '(가)', { size: 15 }) + T(219, 120, '(나)', { size: 15 }) + T(358, 120, '(다)', { size: 15 }));
};
const d4aTetra = () => svg(180, 140, img('silTetra', 20, 4, 140, 132).g);
const d4bChain = () => svg(360, 150, img('silSingle', 6, 3, 348, 145).g);
const BEAD = ['#d9443a', '#f2a12e', '#f2d43a', '#3d9b52', '#2f9fb0', '#2f6fd0', '#8a4fc0', '#d8679f'];
const bead = (x, y, c, r = 12) => circ(x, y, r, c, 'stroke="#3a2a1a" stroke-width=".9"') + circ(x - r * 0.33, y - r * 0.36, r * 0.27, '#fff', 'opacity=".7"');
const chain = (pts, cols, r) => poly(pts, { c: '#b9b2a2', w: 5 }) + pts.map(([x, y], i) => bead(x, y, BEAD[cols[i % cols.length]], r)).join('');
const d4cBeads = () => svg(340, 80, chain(Array.from({ length: 11 }, (_, i) => [22 + i * 29.600, 40 + 17 * Math.sin(i * 1.05)]), [0, 3, 5, 1, 6, 2, 4, 7, 0, 5, 3], 13));
const water = (x, y) => circ(x - 7.500, y + 5.500, 4.800, '#fff', `stroke="${ink}" stroke-width=".9"`) + circ(x + 7.500, y + 5.500, 4.800, '#fff', `stroke="${ink}" stroke-width=".9"`) + circ(x, y, 7.500, '#e0493f', `stroke="${ink}" stroke-width=".9"`);
const chainWater = (name) => {
  const pts = Array.from({ length: 8 }, (_, i) => [24 + i * 36, 62 + 9 * Math.sin(i * 1.3)]);
  let s = chain(pts, [0, 3, 5, 1, 6, 2, 4, 7], 13);
  s += TS(298, 68, '⋯', { size: 24 });
  [1, 3, 5].forEach(i => { const x = (pts[i - 1][0] + pts[i][0]) / 2; s += water(x, 18) + A(x, 44, x, 29, { w: 1.200, head: 5 }); });
  s += TS(236, 20, name, { size: 13 });
  return s;
};
const d4cChain = () => svg(340, 90, chainWater('물 분자'));
const d4dNucleo = () => {
  const p = img('nucleotide', 6, 8, 228, 96);
  let s = p.g;
  [['phosphate', '㉠'], ['sugar', '㉡'], ['base', '㉢']].forEach(([k, t]) => { const [x, y] = p.at(k); s += line(x, y + 12, x, 112, { w: 1 }) + tag(x, 124, t, { r: 11, size: 14 }); });
  return svg(240, 140, s);
};
const d4eWire = () => {
  let s = rect(4, 4, 292, 130, '#fbeedd', `rx="10" stroke="#a5642a" stroke-width="2"`);
  const ion = (x, y) => circ(x, y, 11, '#e49a5a', `stroke="${ink}" stroke-width="1"`) + T(x, y + 4.8, '+', { size: 14, halo: '' });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) s += ion(30 + c * 48, 27 + r * 42);
  [[24, 48], [78, 49], [130, 46], [180, 50], [226, 47], [262, 49], [40, 90], [92, 88], [142, 92], [196, 89], [248, 91], [112, 15], [204, 124]]
    .forEach(([x, y]) => s += electron(x, y, 4.2) + A(x + 6, y, x + 24, y, { w: 1.4, head: 5.5 }));
  s += ion(70, 151) + TS(86, 155.5, '구리 원자핵(과 안쪽 전자)', { size: 12 }) + electron(246, 151, 4.5) + TS(255, 155.5, '전자', { size: 12 });
  return svg(300, 166, s);
};
const d4fUse = () => {
  const a = img('useLed', 4, 6, 116, 104), b = img('useSolar', 128, 6, 118, 104), c = img('useDiode', 250, 30, 108, 60);
  return svg(360, 136, a.g + b.g + c.g + tag(62, 122, '㉠', { r: 11, size: 14 }) + tag(187, 122, '㉡', { r: 11, size: 14 }) + tag(304, 122, '㉢', { r: 11, size: 14 }));
};
const d4gChip = () => svg(300, 110, img('sandChip', 0, 2, 300, 107).g);
// 사면체를 위에서 본 삼각형 모식도
const triS = (x, y, a, up) => { const h = a * 0.866; const pts = up ? [[x - a / 2, y + h / 3], [x + a / 2, y + h / 3], [x, y - h * 2 / 3]] : [[x - a / 2, y - h / 3], [x + a / 2, y - h / 3], [x, y + h * 2 / 3]]; return `<path d="M${pts.map(p => p.map(R).join(' ')).join('L')}z" fill="#bfe3ea" stroke="#1f6273" stroke-width="1.3"/>` + pts.map(([px, py]) => circ(px, py, a * 0.13, '#e0493f', `stroke="${ink}" stroke-width=".8"`)).join('') + circ(x, y, a * 0.13, '#d9c07e', `stroke="${ink}" stroke-width=".8"`); };
const x4Silicate = () => {
  const O = (x, y, r = 4) => circ(x, y, r, '#e0493f', `stroke="${ink}" stroke-width=".7"`);
  const Si = (x, y, r = 4) => circ(x, y, r, '#d9c07e', `stroke="${ink}" stroke-width=".7"`);
  const tri3 = pts => `<path d="M${pts.map(p => p.map(R).join(' ')).join('L')}z" fill="#bfe3ea" stroke="#1f6273" stroke-width="1.3"/>`;
  const unit = (pts, r) => tri3(pts) + pts.map(([x, y]) => O(x, y, r)).join('') + Si((pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3, r);
  let s = '';
  // (가) 단일 사슬: 위·아래를 번갈아 꼭짓점 하나씩 함께 쓴다
  const a = 29, h = a * 0.866;
  for (let i = 0; i < 5; i++) { const x = 10 + i * a, up = i % 2 === 0; s += unit([[x, 62], [x + a, 62], [x + a / 2, up ? 62 - h : 62 + h]], 4.4); }
  // (나) 독립
  [[188, 32, true], [238, 52, false], [190, 82, false], [236, 96, true]].forEach(([x, y, u]) => s += unit(u ? [[x - 16, y + 9], [x + 16, y + 9], [x, y - 18]] : [[x - 16, y - 9], [x + 16, y - 9], [x, y + 18]], 4.4));
  // (다) 판: 사면체마다 산소 3개를 이웃과 함께 써 육각형 고리를 만든다
  const e = 19, cx = 324, cy = 42, q = Math.sqrt(3), done = [];
  for (const [hx, hy] of [[cx, cy], [cx + 2 * e, cy], [cx + e, cy + q * e]]) for (let k = 0; k < 6; k++) {
    const v = n => [hx + e * Math.cos(n * Math.PI / 3), hy + e * Math.sin(n * Math.PI / 3)];
    const t = (k * 60 + 30) * Math.PI / 180, pts = [v(k), v(k + 1), [hx + q * e * Math.cos(t), hy + q * e * Math.sin(t)]];
    const mx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3, my = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
    if (!done.some(d => Math.hypot(d.m[0] - mx, d.m[1] - my) < 5)) done.push({ m: [mx, my], pts });
  }
  s += done.map(d => tri3(d.pts)).join('') + done.map(d => d.pts.map(([x, y]) => O(x, y, 3.2)).join('') + Si(d.m[0], d.m[1], 3.2)).join('');
  s += T(82, 134, '(가)', { size: 15 }) + T(213, 134, '(나)', { size: 15 }) + T(343, 134, '(다)', { size: 15 });
  s += O(130, 150, 5.5) + TS(139, 155, '산소', { size: 13 }) + Si(204, 150, 5.5) + TS(213, 155, '규소', { size: 13 });
  return svg(420, 162, s);
};
const x4Water = () => {
  const G = graph({ x0: 44, y0: 216, w: 222, h: 190, xlo: 0, ylo: 0, xm: 10, ym: 10, xs: 1, ys: 1, yfmt: v => v % 2 ? '' : v, xname: '아미노산 수(개)', yname: '빠진 물 분자 수(개)', size: 12 });
  let s = G.g;
  for (let n = 2; n <= 10; n++) s += circ(G.X(n), G.Y(n - 1), 4.200, C.s, `stroke="${ink}" stroke-width=".8"`);
  return svg(300, 258, s);
};
const x4Two = () => {
  const a = img('proteinA', 20, 4, 140, 108), b = img('proteinB', 200, 4, 140, 108);
  return svg(360, 136, a.g + b.g + T(90, 130, '(가)', { size: 14.500 }) + T(270, 130, '(나)', { size: 14.500 }));
};
const x4Temp = () => {
  const G = graph({ x0: 40, y0: 150, w: 230, h: 112, xm: 10, ym: 10, xs: 2, ys: 2, xfmt: () => '', yfmt: () => '', xname: '온도', yname: '전류', size: 13 });
  const P = f => Array.from({ length: 41 }, (_, i) => { const t = i / 4; return [G.X(t), G.Y(f(t))]; });
  let s = G.g + poly(P(t => 9 - 0.19 * t), { c: C.ink, w: 3 }) + poly(P(t => 0.25 + 0.055 * t ** 2), { c: C.s, w: 3, dash: '8 5' });
  s += T(G.X(9.300), G.Y(8.100), 'X', { size: 16 }) + T(G.X(9.500), G.Y(4.200), 'Y', { size: 16, fill: C.sd });
  return svg(320, 188, s);
};
const lattice = (x0, name, center, extra) => {
  let s = '';
  const g = 58, cx = x0 + g, cy = 70;
  for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) {
    const x = cx + c * g, y = cy + r * g * 0.92;
    // 결합 하나 = 전자 두 개
    for (const [dx, dy, ok] of [[1, 0, c < 1], [0, 1, r < 1]]) {
      if (!ok) continue;
      const x2 = x + dx * g, y2 = y + dy * g * 0.92;
      s += line(x, y, x2, y2, { w: 1.200, c: '#9a9182' });
      const mx = (x + x2) / 2, my = (y + y2) / 2, px = dy ? 4.600 : 0, py = dx ? 4.600 : 0;
      const hole = extra === 'hole' && r === 0 && c === 0 && dx === 1;
      s += hole ? electron(mx - px, my - py, 3.400) + circ(mx + px, my + py, 4.200, '#fff', `stroke="${C.n}" stroke-width="1.700" stroke-dasharray="2.500 1.500"`) : electron(mx - px, my - py, 3.400) + electron(mx + px, my + py, 3.400);
    }
  }
  for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) {
    const x = cx + c * g, y = cy + r * g * 0.92, mid = !r && !c;
    s += circ(x, y, 14, mid ? center : '#c9ced8', `stroke="${ink}" stroke-width="1.200"`) + T(x, y + 5, mid ? name : 'Si', { size: 14, halo: '' });
  }
  if (extra === 'e') s += circ(cx + 22, cy - 22, 7, 'none', `stroke="${C.n}" stroke-width="1.700"`) + electron(cx + 22, cy - 22, 3.600);
  return s;
};
const x4Doping = () => svg(400, 174, lattice(34, 'P', '#f6c445', 'e') + lattice(250, 'B', '#94d3a8', 'hole') + T(92, 168, '(가)', { size: 15 }) + T(308, 168, '(나)', { size: 15 }));
const x4Lamp = () => {
  let s = rect(2, 2, 146, 166, '#dcefff', 'rx="9"') + rect(152, 2, 146, 166, '#1b2247', 'rx="9"');
  s += img('lampDay', 8, 4, 134, 140).g + img('lampNight', 158, 4, 134, 140).g;
  s += T(75, 160, '낮', { size: 14 }) + T(225, 160, '밤', { size: 14 });
  return svg(300, 170, s);
};

// ── 선택 과목·읽기 ──
const stSize = () => {
  let s = '';
  [[44, [2, 1], 'Li', '2·1'], [124, [2, 8, 1], 'Na', '2·8·1'], [244, [2, 8, 8, 1], 'K', '2·8·8·1']].forEach(([cx, sh, k, t]) => s += atom(cx, 62, sh, { nucleus: k, nr: 11, r0: 18, dr: 12, er: 3.600 }) + T(cx, 135, t, { size: 13, fill: C.sd }));
  return svg(320, 142, s);
};
const steamPlate = () => svg(340, 185, img('steamPlate', 0, 0, 340, 185).g);
const stPayne = () => {
  let s = rect(2, 2, 296, 104, '#030509', 'rx="9"');
  s += img('shellSun', 8, 6, 96, 96).g;
  s += A(106, 54, 134, 54, { c: '#ffd45c', w: 2.400 });
  const lines = [397, 410, 422, 434, 447, 452, 471, 486, 495, 517, 527, 547, 588, 615, 656, 668];
  [24, 48, 72].forEach((y, i) => s += spectrum(140, y, 148, 15, { type: 'abs', lines: lines.filter((v, k) => (k + i) % 3 !== 0 && v >= 400).map((v, k) => [v, 0.9, k % 3 ? 1.200 : 2]) }));
  return svg(300, 108, s);
};

// ── 대단원 평가 ──
const e1Spec = () => {
  const L = [440, 490, 600];
  return svg(360, 132, bands([{ name: '(가)', type: 'abs', lines: L }, { name: '(나)', type: 'cont' }, { name: '(다)', type: 'em', lines: L }],
    { W: 360, left: 40, right: 36, h: 24, gap: 8, step: 100, minor: 20, size: 12.5, nameSize: 13 }).g);
};
const e2Lines = () => lineSet([
  { name: '원소 A', type: 'em', lines: [440, 520, 600] }, { name: '원소 B', type: 'em', lines: [470, 560, 640] },
  { name: '원소 C', type: 'em', lines: [410, 490, 580] }, { name: '별', type: 'abs', lines: [410, 440, 490, 520, 580, 600] }]);
const e3Clock = () => {
  const cx = 120, cy = 100, r = 72;
  let s = circ(cx, cy, r, '#fdfbf4', `stroke="${ink}" stroke-width="2.200"`);
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, k = i % 5 ? 0.93 : 0.87; s += line(cx + Math.sin(a) * r * k, cy - Math.cos(a) * r * k, cx + Math.sin(a) * r * 0.97, cy - Math.cos(a) * r * 0.97, { w: i % 5 ? 0.8 : 1.500 }); }
  const b = 18 * Math.PI / 180;
  s += `<path d="M${cx} ${cy}L${cx} ${cy - r * 0.84}A${r * 0.84} ${r * 0.84} 0 0 1 ${R(cx + Math.sin(b) * r * 0.84)} ${R(cy - Math.cos(b) * r * 0.84)}z" fill="#f6c445" opacity=".65"/>`;
  s += line(cx, cy, cx + Math.sin(b) * r * 0.8, cy - Math.cos(b) * r * 0.8, { w: 3 }) + line(cx, cy, cx, cy - r * 0.8, { w: 1.200, dash: '4 3' }) + dot(cx, cy, 4);
  [[88, 92, 'p'], [96, 128, 'n'], [146, 118, 'p'], [134, 146, 'p'], [160, 92, 'n'], [72, 112, 'p'], [112, 150, 'p']].forEach(([x, y, k]) => s += nucleon(x, y, 6, k));
  s += line(cx, cy - r, cx - 34, cy - r - 12, { w: 1 }) + TE(cx - 36, cy - r - 9, '빅뱅', { size: 13.500 });
  const x3 = cx + Math.sin(b) * r, y3 = cy - Math.cos(b) * r;
  s += line(x3, y3, x3 + 20, y3 - 14, { w: 1 }) + TS(x3 + 22, y3 - 12, '약 3분', { size: 13.500 });
  return svg(240, 178, s);
};
const boxT = (x, y, w, t, fill = '#efe6f5', h = 30) => rect(x, y, w, h, fill, `rx="7" stroke="${ink}" stroke-width="1.100"`) + T(x + w / 2, y + h / 2 + 4.800, t, { size: 13, halo: '' });
const e5Life = () => {
  let s = boxT(105, 4, 90, '성운') + boxT(105, 56, 90, '원시별') + boxT(100, 108, 100, '주계열성', '#fff1c9');
  s += flow(150, 37, 15, '#8a7f6a', 90) + flow(150, 89, 15, '#8a7f6a', 90);
  s += Q(98, 123, 62, 126, 62, 166, { c: '#8a7f6a', w: 2.2, head: 9 }) + Q(202, 123, 238, 126, 238, 166, { c: '#8a7f6a', w: 2.2, head: 9 });
  s += boxT(20, 170, 84, '㉠', '#ffd9c2') + flow(62, 204, 18, '#8a7f6a', 90) + boxT(20, 226, 84, '백색 왜성', '#eef1f6');
  s += boxT(196, 170, 84, '초거성', '#ffd9c2') + flow(238, 204, 18, '#8a7f6a', 90) + boxT(196, 226, 84, '㉡', '#fde2e2');
  s += TE(52, 138, '왼쪽 길', { size: 12.5, fill: soft }) + TS(248, 138, '오른쪽 길', { size: 12.5, fill: soft });
  return svg(300, 262, s);
};
const e7Form = () => {
  let s = '';
  [['solGrains', '㉠'], ['solNebula', '㉡'], ['solSystem', '㉢'], ['solDisk', '㉣']].forEach(([n, k], i) => { s += space(n, 2 + (i % 2) * 180, 2 + Math.floor(i / 2) * 116, 176, 112) + tag(18 + (i % 2) * 180, 18 + Math.floor(i / 2) * 116, k, { r: 12, size: 15 }); });
  return svg(360, 232, s);
};
const e8Abund = () => {
  const sets = [['지각', 92, [['㉠', 47, EL.O], ['규소', 28, EL.Si], ['알루미늄', 8, EL.Al], ['철', 5, EL.Fe], ['그 밖', 12, EL.etc]]],
    ['사람', 278, [['㉠', 65, EL.O], ['탄소', 18, EL.C], ['수소', 10, EL.H], ['질소', 3, EL.N], ['그 밖', 4, EL.etc]]]];
  let s = '';
  for (const [name, cx, parts] of sets) {
    const p = pie(cx, 78, 56, parts.map(([, v, fill]) => ({ v, fill })));
    s += T(cx, 15, name, { size: 14 }) + p.g;
    const [x, y] = p.at(0, 0.55);
    s += T(x, y, '㉠', { size: 17, halo: '' }) + T(x, y + 17, parts[0][1] + ' %', { size: 12.500, halo: '' });
    parts.slice(1).forEach(([n, v, fill], i) => { const lx = cx - 80 + (i % 2) * 92, ly = 152 + Math.floor(i / 2) * 18; s += rect(lx, ly - 9.500, 10, 10, fill, `stroke="${ink}" stroke-width=".8"`) + TS(lx + 14, ly, `${n} ${v} %`, { size: 12.500 }); });
  }
  return svg(370, 180, s);
};
const oneShell = (sh, name, w, h, cy) => atom(w / 2, cy, sh, { nucleus: name, nr: 14, r0: 25, dr: 17, er: 4.800, size: 16 });
const e10Shell = () => svg(180, 140, oneShell([2, 8, 2], 'X', 180, 140, 70));
const e11Shell = () => svg(190, 176, oneShell([2, 8, 8, 1], 'Y', 190, 176, 88));
const e12Mols = () => {
  const a = img('molH2', 16, 18, 80, 50), b = img('molH2O', 126, 6, 82, 68), c = img('molNH3', 14, 104, 86, 70), d = img('molCH4', 128, 100, 78, 76);
  const key = [['H', '#f4f4f0'], ['O', '#d93a2f'], ['C', '#23262b'], ['N', '#2a62c9']].map(([k, f], i) => circ(56 + i * 36, 214, 6, f, `stroke="${ink}" stroke-width=".9"`) + TS(65 + i * 36, 218.5, k, { size: 12.5 })).join('');
  return svg(224, 224, a.g + b.g + c.g + d.g + T(56, 90, '(가)', { size: 14 }) + T(167, 90, '(나)', { size: 14 }) + T(56, 192, '(다)', { size: 14 }) + T(167, 192, '(라)', { size: 14 }) + key);
};
const e14Sil = () => {
  const a = img('silIso', 4, 6, 186, 128), b = img('silSheet', 228, 0, 122, 140);
  return svg(360, 162, a.g + b.g + T(96, 158, '(가)', { size: 14 }) + T(290, 158, '(나)', { size: 14 }));
};
const e15Chain = () => svg(340, 90, chainWater('물 분자'));
const e16Dna = () => {
  const p = img('dna', 0, 0, 100, 298);
  return svg(300, 108, `<g transform="translate(1 104) rotate(-90)">${p.g}</g>`);
};
const e17Items = () => {
  const a = img('matCopper', 4, 10, 120, 76), b = img('useChip', 136, 4, 120, 88), c = img('rubberGlove', 84, 122, 92, 96);
  return svg(260, 246, a.g + b.g + c.g + tag(64, 104, '㉠', { r: 11, size: 14 }) + tag(196, 104, '㉡', { r: 11, size: 14 }) + tag(130, 232, '㉢', { r: 11, size: 14 }));
};
// LED 한 개만 보이게 자른다
const e18Led = () => {
  const s0 = SHOTS.useLed, h = 130, w = h * s0.w / s0.h;
  return svg(160, 140, `<svg x="37" y="5" width="86" height="${h}" viewBox="0 0 ${R(w * 0.46)} ${h}" overflow="hidden"><image href="https://docssam1.github.io/science-lab-assets/textbook/h1-u02/useLed.webp" x="0" y="0" width="${R(w)}" height="${h}"/></svg>`);
};
const e19Ions = () => svg(260, 92, ionBall(130, 46, 30, '#f4c07a', 'Mg' + sup('2+'), 15) + ionBall(62, 46, 37, '#a8d8a0', 'F' + sup('−'), 17) + ionBall(198, 46, 37, '#a8d8a0', 'F' + sup('−'), 17));
const e20Body = () => {
  const a = img('person', 12, 2, 76, 124), b = img('proteinA', 108, 26, 86, 70);
  const [x, y] = a.at('chest');
  return svg(200, 130, a.g + b.g + circ(x, y, 9, 'none', `stroke="#fff" stroke-width="1.800"`) + line(x + 9, y, 110, 60, { w: 1.100, dash: '3 2' }));
};

const e21Spec = () => {
  const x0 = 56, w = 292;
  let s = TE(50, 34, '별빛', { size: 13 }) + spectrum(x0, 8, w, 42, { type: 'abs', lines: [430, 486, 517, 589, 656] }) + ruler(x0, 53, w, { step: 50, minor: 10, size: 12.5 });
  return svg(392, 80, s);
};
const e22Shell = () => svg(300, 140, atom(76, 60, [2, 8, 1], { nucleus: 'Na', nr: 13, r0: 22, dr: 14, er: 4, size: 14 }) + atom(218, 60, [2, 8, 7], { nucleus: 'Cl', nr: 13, r0: 22, dr: 14, er: 4, size: 14 }) + T(76, 134, '나트륨 원자', { size: 13 }) + T(218, 134, '염소 원자', { size: 13 }));
const e23Min = () => {
  const a = img('minQuartz', 14, 4, 134, 108), b = img('minBiotite', 186, 4, 134, 108);
  return svg(340, 134, a.g + b.g + T(81, 128, '석영', { size: 14 }) + T(253, 128, '흑운모', { size: 14 }));
};

// ── 도전 ──
const x5Stars = () => lineSet([
  { name: '원소 P', type: 'em', lines: [430, 520, 600] }, { name: '원소 Q', type: 'em', lines: [460, 560] }, { name: '원소 R', type: 'em', lines: [490, 640] },
  { name: '별 (가)', type: 'abs', lines: [430, 460, 520, 560, 600] }, { name: '별 (나)', type: 'abs', lines: [460, 490, 560, 640] }, { name: '별 (다)', type: 'abs', lines: [430, 520, 600] }]);
const x5Nucle = () => {
  let s = card(2, 2, 296, 100, '#faf6ee');
  const pos = [[22, 24], [52, 46], [84, 20], [112, 44], [142, 22], [172, 46], [202, 22], [232, 44], [262, 24], [280, 56], [28, 66], [62, 82], [96, 68], [128, 82], [160, 70], [194, 84], [226, 70], [258, 82], [200, 54], [72, 50]];
  pos.forEach(([x, y], i) => s += nucleon(x, y, 9.500, i === 3 || i === 14 || i === 17 ? 'n' : 'p'));
  s += nucleon(96, 118, 7, 'p') + TS(107, 122.500, '양성자', { size: 12.500 }) + nucleon(176, 118, 7, 'n') + TS(187, 122.500, '중성자', { size: 12.500 });
  return svg(300, 130, s);
};
const x5Mols = () => {
  const b = (x, y, r, fill, t) => ionBall(x, y, r, fill, t, r > 18 ? 17 : 14);
  const cx = 120, cy = 62;
  let s = b(cx, cy, 25, '#c9a0c9', 'E') + [[cx, cy - 35], [cx - 35, cy], [cx + 35, cy], [cx, cy + 35]].map(([x, y]) => b(x, y, 15, '#f4f2ec', 'H')).join('');
  s += b(80, 176, 24, '#f3b0a5', 'O') + b(160, 176, 24, '#f3b0a5', 'O') + b(120, 176, 25, '#c9a0c9', 'E');
  s += T(120, 132, 'EH' + sub(4), { size: 15 }) + T(120, 226, 'EO' + sub(2), { size: 15 });
  return svg(240, 234, s);
};
const x5Dna = () => {
  let s = TS(2, 27, '첫째 가닥', { size: 13 }) + TS(2, 85, '둘째 가닥', { size: 13 });
  s += rect(70, 8, 224, 14, '#d9d3c3', `rx="6" stroke="${ink}" stroke-width="1"`) + rect(70, 86, 224, 14, '#9aa6b6', `rx="6" stroke="${ink}" stroke-width="1"`);
  for (let i = 0; i < 16; i++) { const x = 76 + i * 13.600; s += rect(x, 22, 7, 31, '#cfc6ae', `stroke="${ink}" stroke-width=".8"`) + rect(x, 55, 7, 31, '#c3cbd6', `stroke="${ink}" stroke-width=".8"`) + line(x + 3.500, 53, x + 3.500, 55, { w: 1.600 }); }
  return svg(300, 108, s);
};
const x5StarRock = () => {
  const p = img('shellBig', 6, 6, 170, 168);
  let s = p.g + tagAt(p.at('fe'), 198, 156, '㉠');
  s += line(216, 14, 216, 166, { c: '#cbbf9f', dash: '4 3' });
  s += img('minQuartz', 232, 16, 130, 120).g;
  s += T(92, 192, '별의 내부 층', { size: 13.500 }) + T(297, 160, '규산염 광물', { size: 13.500 }) + T(297, 179, '(석영)', { size: 13 });
  return svg(370, 200, s);
};
const x5Cond = () => {
  const a = img('condMetal', 2, 4, 176, 100), b = img('i3Cond', 184, 26, 176, 78);
  return svg(360, 130, a.g + b.g + T(90, 124, '(가)', { size: 14.500 }) + T(272, 124, '(나)', { size: 14.500 }));
};
const x5Bars = () => {
  const G = graph({ x0: 46, y0: 190, w: 196, h: 156, xm: 3, ym: 10, ys: 2, xticks: [], yname: '전류(상대값)', size: 13 });
  let s = G.g;
  [['A', 9.400], ['B', 4.600], ['C', 0.800]].forEach(([k, v], i) => { const x = G.X(i + 0.5); s += rect(x - 19, G.Y(v), 38, 190 - G.Y(v), '#8fb6dd', `stroke="${ink}" stroke-width="1.100"`) + T(x, 208, k, { size: 14 }); });
  return svg(266, 216, s);
};

export const FIGQ = {
  i1Kit, t1Types, t2Lines, d0Tube, d1Types, d1Setup, d2Finger, d2Lines, d2Mix, d3Stages, d3Fog, d4Nucleons,
  x1Three, x2Far, x2Stars, x3Particles, x4Pie, i2Abund, t2Layers, t2Abund, d2aStar, d2bBirth, d2cLayers, d2dDisk, d2eHuman, d2fSpec,
  x2Layers, x2Compare, x2Solar, x2Density, x2Earth, x2Body, i3Alkali, i3Cond, t3Shell, d3Table, d3Oil, d4Mats, d3Shell, d3Na, d3Ions, d3Mols, d3Co2, d3Hand, d3N2,
  x3Shells, x3Alk, x3MN, x3Cov, x3O2, x3Melt, i4Dna, t4Silicate, d4aTetra, d4bChain, d4cBeads, d4cChain, d4dNucleo, d4eWire, d4fUse, d4gChip,
  x4Silicate, x4Water, x4Two, x4Temp, x4Doping, x4Lamp, stSize, steamPlate, stPayne,
  e1Spec, e2Lines, e3Clock, e5Life, e7Form, e8Abund, e10Shell, e11Shell, e12Mols, e14Sil, e15Chain, e16Dna, e17Items, e18Led, e19Ions, e20Body, e21Spec, e22Shell, e23Min,
  x5Stars, x5Nucle, x5Mols, x5Dna, x5StarRock, x5Cond, x5Bars,
};
