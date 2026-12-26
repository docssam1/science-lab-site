// 고1 통합과학1 2단원 개념 지도·개념 쪽 그림. 3D 그림 위에는 이름표·화살표만 얹고, 입자 모형·그래프·표는 직접 그린다.
import { C, svg, T, TS, TE, A, Q, line, rect, card, circ, dot, lead, flow, tag, img, sub, sup, spectrum, bands, X, electron, atom, shellPos, nucleon, pie, EL, R } from './h1-u02.fig-lib.js';

// ── 개념 지도 ──
const map = (o = {}) => {
  const blank = !!o.blank, ans = !!o.answer;
  const box = (x, y, w, h, fill) => rect(x, y, w, h, fill, `rx="8" stroke="${C.ink}" stroke-width="1.1"`);
  // 빈칸: blank면 점선 칸에 ㉠, answer면 빨간 답
  const slot = (cx, cy, w, mark, word) => !blank ? T(cx, cy + 4.5, word, { size: 12.5, halo: '' })
    : rect(cx - w / 2, cy - 9, w, 18, '#fff', `rx="4" stroke="${C.ink}" stroke-width="1" stroke-dasharray="3.5 2.5"`)
      + (ans ? T(cx, cy + 4.5, word, { size: 12.5, fill: C.n, halo: '' }) : T(cx - w / 2 + 10, cy + 4.5, mark, { size: 12, halo: '' }));
  const t = (x, y, s, size = 12.5) => T(x, y, s, { size, halo: '' });
  let s = '';
  const lab = (y, name, fill) => rect(2, y, 44, 34, fill, 'rx="6"') + T(24, y + 22, name, { size: 12, fill: '#fff', halo: '' });
  // 1줄: 원소는 어디에서 왔나
  s += lab(8, '기원', '#8a5a9e');
  s += box(54, 8, 52, 34, '#efe6f5') + t(80, 30, '빅뱅');
  s += flow(108, 25, 16);
  s += box(126, 2, 72, 46, '#efe6f5') + t(162, 19, '수소') + slot(162, 34, 56, '㉠', '헬륨');
  s += flow(200, 25, 16);
  s += box(218, 8, 36, 34, '#efe6f5') + t(236, 30, '별');
  s += flow(256, 25, 16);
  s += box(274, 8, 80, 34, '#efe6f5') + t(314, 30, '무거운 원소', 12);
  s += flow(356, 25, 16);
  s += box(374, 2, 104, 46, '#efe6f5') + t(426, 21, '태양계·지구') + t(426, 38, '생명');
  // 2줄: 원소의 규칙
  s += lab(77, '규칙', '#3f7fb5');
  s += box(54, 77, 52, 34, '#e3eff8') + t(80, 99, '원소');
  s += flow(108, 94, 16);
  s += box(126, 77, 72, 34, '#e3eff8') + t(162, 99, '주기율표');
  s += flow(200, 94, 16);
  s += box(218, 65, 132, 58, '#e3eff8') + t(284, 84, '전자 배치') + t(284, 99, '↓', 11.5) + slot(284, 110, 94, '㉡', '원자가 전자');
  s += flow(352, 94, 20);
  s += box(374, 63, 104, 28, '#e3eff8') + t(426, 82, '이온 결합');
  s += box(374, 97, 104, 28, '#e3eff8') + t(426, 116, '공유 결합');
  // 3줄: 물질의 구조와 성질
  s += lab(157, '물질', '#3f8a62');
  s += line(426, 127, 426, 141, { w: 1.4, c: '#8a7f6a' }) + line(426, 141, 150, 141, { w: 1.4, c: '#8a7f6a' }) + A(150, 141, 150, 156, { c: '#8a7f6a', w: 1.4 }) + A(276, 141, 276, 156, { c: '#8a7f6a', w: 1.4 });
  s += box(90, 158, 120, 40, '#e4f3e9') + t(150, 174, '지각', 12) + (blank ? '' : '') + (() => !blank ? t(150, 191, '규산염 광물') : slot(132, 187, 56, '㉢', '규산염') + t(180, 191, '광물', 12))();
  s += box(220, 158, 112, 40, '#e4f3e9') + t(276, 174, '생명체', 12) + t(276, 191, '단백질·핵산');
  s += flow(334, 178, 18);
  s += box(354, 158, 124, 40, '#e4f3e9') + t(416, 174, '전기적 성질', 12) + t(416, 191, '도체·부도체·반도체', 11.5);
  return svg(480, 200, s);
};

// ── 01 ① 세 가지 스펙트럼 ──
const l1Spectra = () => {
  let s = '';
  const rows = [[2, '백열전구', 'cont'], [62, '뜨겁고 옅은 기체', 'em'], [122, '저온의 기체를 지남', 'abs']];
  const lines = [434, 486, 589, 656];
  const names = { cont: '연속 스펙트럼', em: '방출 스펙트럼', abs: '흡수 스펙트럼' };
  rows.forEach(([y, name, type], i) => {
    s += card(1, y, 478, 56, i % 2 ? '#f3f6fa' : '#faf7f0');
    const cy = y + 28;
    if (type === 'cont') s += img('bulbLit', 40, y + 1, 52, 40).g + T(66, y + 51, '백열전구', { size: 11.5 });
    if (type === 'em') s += img('dischargeTube', 46, y + 2, 40, 39).g + T(66, y + 51, '뜨거운 옅은 기체', { size: 11.5 });
    if (type === 'abs') s += img('bulbLit', 4, y + 1, 46, 40).g + T(27, y + 51, '백열전구', { size: 11.5 }) + A(50, cy - 6, 62, cy - 6, { c: '#d79a00', w: 2.2 }) + img('gasBox', 62, y + 1, 56, 41).g + T(92, y + 51, '저온의 기체', { size: 11.5 });
    const from = type === 'abs' ? 120 : 96;
    s += A(from, cy - 6, 164, cy - 6, { c: '#d79a00', w: 2.4 });
    s += img('scope', 164, y + 1, 66, 42).g + (i === 0 ? T(197, y + 51, '분광기', { size: 11.5 }) : '');
    s += A(233, cy, 252, cy, { w: 1.8 });
    s += spectrum(256, y + 13, 128, 30, { type, lines });
    s += T(432, cy + 4.5, names[type], { size: 12.5 });
  });
  return svg(480, 180, s);
};

// ── 01 ② 원소의 방출선 ──
const l1Lines = () => {
  const b = bands([
    { name: '수소', type: 'em', lines: [[410, 0.6], 434, 486, 656] },
    { name: '헬륨', type: 'em', lines: [447, 502, 588, 668] },
    { name: '나트륨', type: 'em', lines: [[588.2, 1, 2.2], [590.8, 1, 2.2]] },
  ], { W: 480, left: 70, right: 46, top: 18, h: 32, gap: 8, step: 100, minor: 20, size: 12, nameSize: 13 });
  const x = wl => X(b.left, b.w, wl);
  let s = b.g;
  [410, 434, 486, 656].forEach(v => s += T(x(v), 13, v, { size: 11.5, w: 600 }));
  return svg(480, b.H + 2, s);
};

// ── 01 ③ 입자가 만들어진 차례 ──
const quark = (x, y, c) => circ(x, y, 3.6, c, 'stroke="#4a2a00" stroke-width=".8"');
const Qc = { u: '#f39a2b', d: '#8a5bc4' };
const e = (x, y) => electron(x, y, 3);
const l1Timeline = () => {
  const W = 110, xs = [3, 123, 243, 363];
  const times = ['빅뱅 직후', '1초 이전', '약 3분', '약 38만 년'];
  const names = ['쿼크·전자', '양성자·중성자', '헬륨·수소 원자핵', '원자'];
  let s = '';
  xs.forEach((x, i) => {
    s += T(x + 56, 14, times[i], { size: 12.5 }) + card(x, 20, W, 66, ['#fdeee2', '#fdf2e2', '#eef5ea', '#e8f1f9'][i]) + T(x + 56, 101, names[i], { size: 12 });
    if (i < 3) s += flow(x + 110, 53, 12);
  });
  // ① 쿼크와 전자
  [[18, 34, 'u'], [44, 50, 'd'], [72, 32, 'u'], [94, 62, 'd'], [26, 70, 'd'], [62, 72, 'u'], [88, 40, 'u']].forEach(([a, b, k]) => s += quark(3 + a, b, Qc[k]));
  [[32, 42], [56, 38], [80, 56], [14, 56], [48, 66], [100, 30]].forEach(([a, b]) => s += e(3 + a, b));
  // ② 쿼크 셋 → 양성자·중성자
  const nuc = (cx, cy, q) => circ(cx, cy, 12, q === 'p' ? '#fbd5d1' : '#e3e5ea', `stroke="${q === 'p' ? '#b23a30' : '#6c717b'}" stroke-width="1.1"`) + quark(cx - 4.6, cy - 3, Qc.u) + quark(cx + 4.6, cy - 3, q === 'p' ? Qc.u : Qc.d) + quark(cx, cy + 5, Qc.d);
  s += nuc(123 + 26, 38, 'p') + nuc(123 + 80, 42, 'n') + nuc(123 + 48, 68, 'p');
  [[55, 30], [96, 72], [14, 66]].forEach(([a, b]) => s += e(123 + a, b));
  // ③ 헬륨 원자핵(양성자 2 + 중성자 2)과 수소 원자핵
  const N = (x, y, k) => nucleon(x, y, 6.5, k);
  s += N(243 + 34, 45, 'p') + N(243 + 45, 45, 'n') + N(243 + 34, 56, 'n') + N(243 + 45, 56, 'p');
  s += N(243 + 86, 36, 'p') + N(243 + 80, 70, 'p') + N(243 + 18, 72, 'p');
  [[14, 34], [62, 34], [100, 58], [52, 74]].forEach(([a, b]) => s += e(243 + a, b));
  // ④ 원자
  const ring = (cx, cy, r, ne, core) => circ(cx, cy, r, 'none', 'stroke="#8a7f6a" stroke-width=".9"') + shellPos(cx, cy, r, ne).map(([a, b]) => e(a, b)).join('') + core;
  s += ring(363 + 30, 45, 17, 1, nucleon(393, 45, 5, 'p'));
  s += ring(363 + 78, 60, 19, 2, nucleon(438, 58, 4.5, 'p') + nucleon(444, 58, 4.5, 'n') + nucleon(438, 63.5, 4.5, 'n') + nucleon(444, 63.5, 4.5, 'p'));
  s += A(14, 116, 466, 116, { c: '#8a7f6a', w: 2.2, head: 10 }) + TS(14, 112, '뜨거움', { size: 12, fill: C.nd }) + TE(458, 112, '식음', { size: 12, fill: C.sd });
  // 범례
  s += quark(168, 126, Qc.u) + TS(175, 130, '위 쿼크', { size: 11.5 }) + quark(232, 126, Qc.d) + TS(239, 130, '아래 쿼크', { size: 11.5 }) + e(306, 126) + TS(313, 130, '전자', { size: 11.5 });
  return svg(480, 134, s);
};

// ── 01 ④ 양성자 14 + 중성자 2 → 헬륨 1 + 수소 12 ──
const l1Ratio = () => {
  let s = card(2, 22, 190, 124, '#faf6ee');
  s += T(97, 16, '양성자 14개 · 중성자 2개', { size: 12.5 });
  const pos = [[20, 44], [52, 38], [86, 46], [122, 36], [160, 48], [34, 70], [68, 66], [104, 72], [140, 64], [174, 76], [22, 100], [56, 96], [90, 104], [126, 96], [160, 106], [78, 130]];
  pos.forEach(([x, y], i) => s += nucleon(x, y, 9, i === 6 || i === 12 ? 'n' : 'p'));
  s += nucleon(112, 134, 6, 'p') + TS(121, 138, '양성자', { size: 11.5 }) + nucleon(166, 134, 6, 'n') + TS(175, 138, '중성자', { size: 11.5 });
  s += flow(198, 84, 28);
  s += card(234, 22, 92, 124, '#eef5ea');
  const h = [[268, 62, 'p'], [290, 62, 'n'], [268, 83, 'n'], [290, 83, 'p']];
  h.forEach(([x, y, k]) => s += nucleon(x + 1, y, 11, k));
  s += T(280, 112, '헬륨 원자핵 1개', { size: 12 }) + T(280, 129, '질량 4', { size: 12, fill: C.sd });
  s += T(337, 88, '+', { size: 20, halo: '' });
  s += card(348, 22, 130, 124, '#e8f1f9');
  for (let i = 0; i < 12; i++) s += nucleon(370 + (i % 4) * 29, 40 + Math.floor(i / 4) * 24, 9, 'p');
  s += T(413, 112, '수소 원자핵 12개', { size: 12 }) + T(413, 129, '질량 12', { size: 12, fill: C.sd });
  return svg(480, 150, s);
};

// ── 02 ① 별의 탄생 ──
const l2Birth = () => {
  let s = '';
  [['solNebula', 2], ['birthProto', 133], ['birthStar', 264]].forEach(([n, x]) => s += rect(x, 2, 104, 104, '#05040a', 'rx="8"') + img(n, x + 2, 4, 100, 100).g);
  s += flow(110, 54, 20) + flow(241, 54, 20);
  s += T(54, 123, '성운', { size: 13 }) + T(185, 123, '원시별', { size: 13 }) + T(316, 123, '주계열성', { size: 13 });
  s += T(119, 40, '중력', { size: 11.5 }) + T(119, 78, '수축', { size: 11.5 }) + T(250, 40, '중력', { size: 11.5 }) + T(250, 78, '수축', { size: 11.5 });
  // 중심 확대: 수소 원자핵 4개 → 헬륨 원자핵 1개
  s += line(318, 55, 383, 18, { w: 0.9, dash: '3 2' }) + line(318, 55, 383, 92, { w: 0.9, dash: '3 2' }) + circ(318, 55, 6, 'none', 'stroke="#fff" stroke-width="1.4"');
  s += rect(382, 6, 96, 100, '#fff8e8', `rx="48" stroke="${C.ink}" stroke-width="1.1"`);
  [[408, 24], [426, 20], [444, 24], [460, 36]].forEach(([x, y]) => s += nucleon(x - 3, y + 2, 6, 'p'));
  s += A(430, 40, 430, 58, { c: C.n, w: 2.2 });
  s += nucleon(424, 70, 7, 'p') + nucleon(436, 70, 7, 'n') + nucleon(424, 81, 7, 'n') + nucleon(436, 81, 7, 'p');
  s += T(430, 123, '수소 핵융합', { size: 12.5, fill: C.nd });
  return svg(480, 130, s);
};

// ── 02 ② 별 내부 ──
const l2Shell = () => {
  const k = 152 / 6.05;
  const big = img('shellBig', 222, 6, 6.1 * k, 152), sun = img('shellSun', 14, 158 - 3.375 * k, 3.4 * k, 3.375 * k);
  let s = big.g + sun.g;
  const lab = (p, x, y, name) => { const [a, b] = p; return line(a, b, x - 4, y, { w: 0.9, c: '#3d382f' }) + dot(a, b, 2, '#1c1a16') + TS(x, y + 4.2, name, { size: 12 }); };
  s += lab(sun.at('h'), 122, 80, '수소') + lab(sun.at('he'), 122, 102, '헬륨') + lab(sun.at('co'), 122, 124, '탄소·산소');
  [['h', '수소'], ['he', '헬륨'], ['c', '탄소'], ['ne', '네온·산소'], ['si', '규소'], ['fe', '철']].forEach(([n, name], i) => s += lab(big.at(n), 400, 26 + i * 22, name));
  s += T(56, 175, '태양 정도의 별', { size: 13 }) + T(298, 175, '질량이 큰 별', { size: 13 });
  return svg(480, 180, s);
};

// ── 02 ③ 별에서 나와 다시 별로 ──
const l2Super = () => {
  let s = img('shellBig', 6, 10, 90, 90).g;
  s += rect(124, 4, 112, 100, '#05040a', 'rx="8"') + img('supernova', 126, 6, 108, 96).g;
  s += rect(264, 4, 96, 100, '#05040a', 'rx="8"') + img('solNebula', 266, 6, 92, 96).g;
  s += rect(388, 4, 88, 100, '#05040a', 'rx="8"') + img('solSystem', 390, 6, 84, 96).g;
  s += flow(101, 54, 19) + flow(240, 54, 19) + flow(364, 54, 19);
  s += T(51, 118, '질량이 큰 별', { size: 12.5 }) + T(180, 118, '초신성 폭발', { size: 12.5 }) + T(312, 118, '성운', { size: 12.5 }) + T(432, 118, '새 별·행성', { size: 12.5 });
  s += `<path d="M432 122V135Q432 140 426 140H58Q51 140 51 134V127" fill="none" stroke="#8a7f6a" stroke-width="2"/>` + A(51, 131, 51, 122, { c: '#8a7f6a', w: 2 });
  s += T(242, 135, '다시 별이 된다', { size: 11.5, fill: C.soft });
  return svg(480, 144, s);
};

// ── 02 ④ 태양계가 만들어지는 차례 ──
const l2Solar = () => {
  let s = '';
  [['solNebula', 2, '성운'], ['solDisk', 123, '회전하는 원반'], ['solGrains', 244, '원시 태양·미행성체'], ['solSystem', 365, '태양과 행성']].forEach(([n, x, name], i) => {
    s += rect(x, 2, 113, 96, '#05040a', 'rx="8"') + img(n, x + 2, 4, 109, 92).g;
    s += tag(x + 12, 13, '①②③④'[i], { r: 9.5, size: 13 });
    s += T(x + 56.5, 114, name, { size: 12 });
    if (i < 3) s += flow(x + 114, 50, 8);
  });
  const spin = (cx, cy) => `<path d="M${cx - 34} ${cy}A34 11 0 0 0 ${cx + 30} ${cy + 5.5}" fill="none" stroke="#fff" stroke-width="1.8"/>` + `<path d="M${cx + 36} ${cy + 1}L${cx + 26} ${cy + 3}L${cx + 32} ${cy + 10}z" fill="#fff"/>`;
  s += spin(179, 80) + spin(300, 80);
  return svg(480, 120, s);
};

// ── 02 ⑤ 우주·지구·사람의 원소 비율 ──
const l2Abund = () => {
  let s = '';
  const sets = [
    ['우주', 74, [[74, EL.H, '수소'], [24, EL.He, '헬륨'], [2, EL.etc, '그 밖']]],
    ['지구 전체', 0, [[35, EL.Fe, '철'], [30, EL.O, '산소'], [15, EL.Si, '규소'], [13, EL.Mg, '마그네슘'], [7, EL.etc, '그 밖']]],
    ['사람', 0, [[65, EL.O, '산소'], [18, EL.C, '탄소'], [10, EL.H, '수소'], [3, EL.N, '질소'], [4, EL.etc, '그 밖']]],
  ];
  sets.forEach(([name, , parts], i) => {
    const cx = 80 + i * 160, cy = 68, r = 46;
    const p = pie(cx, cy, r, parts.map(([v, fill]) => ({ v, fill })));
    s += T(cx, 15, name, { size: 13.5 }) + p.g;
    parts.forEach(([v], j) => { if (v >= 9) { const [x, y] = p.at(j, 0.66); s += T(x, y + 4, v, { size: 11.5, halo: '' }); } });
    const cols = parts.map((q, j) => [q, j]);
    cols.forEach(([[v, fill, nm], j]) => {
      const col = j < 3 ? 0 : 1, row = j < 3 ? j : j - 3, x = cx - 70 + col * 78 + (parts.length <= 3 ? 40 : 0), y = 128 + row * 16;
      s += rect(x, y - 9, 10, 10, fill, `stroke="${C.ink}" stroke-width=".8"`) + TS(x + 14, y, `${nm} ${v} %`, { size: 11.5, w: 600 });
    });
  });
  return svg(480, 170, s);
};

// ── 03 ① 주기율표(1~20번) ──
const l3Table = () => {
  const sym = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  const groups = [1, 2, 13, 14, 15, 16, 17, 18];
  const place = z => z === 1 ? [1, 1] : z === 2 ? [1, 18] : z <= 10 ? [2, z <= 4 ? z - 2 : z + 8] : z <= 18 ? [3, z <= 12 ? z - 10 : z] : [4, z - 18];
  const metal = new Set([3, 4, 11, 12, 13, 19, 20]), semi = new Set([5, 14]);
  const col = z => metal.has(z) ? '#f9d9a5' : semi.has(z) ? '#cfe3c2' : '#cfe4f5';
  const x0 = 34, cw = 42, ch = 36, y0 = 30;
  let s = TS(2, 17, '족', { size: 12 }) + TS(2, 30, '주기', { size: 12 });
  groups.forEach((g, i) => s += T(x0 + i * cw + cw / 2, 20, g, { size: 12.5 }));
  for (let p = 1; p <= 4; p++) s += T(16, y0 + (p - 1) * ch + ch / 2 + 9, p, { size: 12.5 });
  sym.forEach((m, k) => {
    const z = k + 1, [p, g] = place(z), i = groups.indexOf(g), x = x0 + i * cw, y = y0 + (p - 1) * ch;
    s += rect(x + 1, y + 1, cw - 2, ch - 2, col(z), `rx="3" stroke="${C.ink}" stroke-width="1"`) + TS(x + 4, y + 11, z, { size: 11, w: 600, halo: '' }) + T(x + cw / 2, y + 29, m, { size: 15, halo: '' });
  });
  const lx = 386;
  [['#f9d9a5', '금속'], ['#cfe4f5', '비금속'], ['#cfe3c2', '준금속']].forEach(([f, n], i) => s += rect(lx, 40 + i * 24, 16, 16, f, `rx="3" stroke="${C.ink}" stroke-width="1"`) + TS(lx + 22, 53 + i * 24, n, { size: 12.5 }));
  s += TS(lx, 130, '1족(수소 빼고):', { size: 11.5 }) + TS(lx, 145, '알칼리 금속', { size: 11.5 }) + TS(lx, 164, '17족: 할로젠', { size: 11.5 }) + TS(lx, 180, '18족: 비활성 기체', { size: 11.5 });
  return svg(480, 190, s);
};

// ── 03 ② 알칼리 금속과 할로젠 ──
const l3Family = () => {
  const a = img('alkaliJars', 0, 0, 236, 80), h = img('halogens', 244, 0, 236, 82);
  let s = a.g + h.g;
  [['li', '리튬'], ['na', '나트륨'], ['k', '칼륨']].forEach(([n, name]) => s += T(a.at(n)[0], 92, name, { size: 12.5 }));
  [['cl', '염소'], ['br', '브로민'], ['i', '아이오딘']].forEach(([n, name]) => s += T(h.at(n)[0], 92, name, { size: 12.5 }));
  s += line(240, 6, 240, 148, { c: '#cbbf9f', dash: '4 3' });
  const c = img('naCut', 22, 98, 140, 56);
  s += c.g;
  const [x, y] = c.at('cut');
  s += line(x, y, 176, 116, { w: 0.9 }) + dot(x, y, 1.8) + TS(178, 114, '자른 면: 은빛', { size: 11.5 }) + TS(178, 130, '곧 흐려진다', { size: 11.5 });
  s += T(362, 118, '모두 원자 두 개가', { size: 12 }) + T(362, 135, '짝을 이룬 분자', { size: 12 });
  return svg(480, 154, s);
};

// ── 03 ③ 전자 배치 ──
const l3Shell = () => {
  let s = '';
  const list = [['He', 2, [2], 42], ['Li', 3, [2, 1], 124], ['O', 8, [2, 6], 212], ['Na', 11, [2, 8, 1], 312], ['Cl', 17, [2, 8, 7], 428]];
  for (const [name, z, sh, cx] of list) {
    s += atom(cx, 60, sh, { nucleus: '+' + z, nr: 12, r0: 20, dr: 13, er: 3.6, size: 11.5 });
    s += T(cx, 130, name, { size: 14 }) + T(cx, 147, sh.join('·'), { size: 12.5, fill: C.sd });
  }
  return svg(480, 150, s);
};

// ── 03 ④ 이온 결합 ──
const l3Ion = () => {
  const a = (cx, sh, z, o = {}) => atom(cx, 64, sh, { nucleus: '+' + z, nr: 11, r0: 18, dr: 11, er: 3.4, ...o });
  let s = a(52, [2, 8, 1], 11) + a(160, [2, 8, 7], 17);
  s += Q(94, 56, 104, 14, 138, 34, { c: C.n, w: 2.2, head: 9 }) + T(106, 14, '전자 1개 이동', { size: 12, fill: C.nd });
  s += flow(214, 64, 30);
  const br = (x, r) => `<path d="M${x - r + 6} ${64 - r - 4}H${x - r - 1}V${64 + r + 4}H${x - r + 6}M${x + r - 6} ${64 - r - 4}H${x + r + 1}V${64 + r + 4}H${x + r - 6}" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
  s += a(294, [2, 8], 11) + br(294, 34) + T(335, 28, '+', { size: 17 });
  s += a(402, [2, 8, 8], 17) + br(402, 45) + T(454, 20, '−', { size: 17 });
  s += T(52, 129, 'Na (2·8·1)', { size: 12.5 }) + T(160, 129, 'Cl (2·8·7)', { size: 12.5 }) + T(294, 129, 'Na' + sup('+') + ' (2·8)', { size: 12.5 }) + T(402, 129, 'Cl' + sup('−') + ' (2·8·8)', { size: 12.5 });
  return svg(480, 140, s);
};

// ── 03 ⑤ 공유 결합 ──
const molShell = (atoms, bonds, { dot: er = 3.1 } = {}) => {
  // atoms: [x, y, 바깥 반지름, 안 껍질 전자 수, 원소 기호, 홀로 전자 수]; bonds: [i, j, 쌍 수]
  let s = '';
  for (const [x, y, r] of atoms) s += circ(x, y, r, 'rgba(120,160,210,.12)', `stroke="#6b6150" stroke-width="1"`);
  atoms.forEach(([x, y, , inner, sym]) => {
    if (inner) s += circ(x, y, 12.5, 'none', 'stroke="#8a7f6a" stroke-width=".9"') + shellPos(x, y, 12.5, inner).map(([a, b]) => electron(a, b, 2.6)).join('');
    s += T(x, y + 4.2, sym, { size: 12, halo: inner ? '' : '#fff' });
  });
  const used = atoms.map(() => []);
  for (const [i, j, n] of bonds) {
    const [x1, y1, r1] = atoms[i], [x2, y2, r2] = atoms[j], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const a = (d * d + r1 * r1 - r2 * r2) / (2 * d), mx = x1 + ux * a, my = y1 + uy * a;
    const gap = n === 3 ? 7.6 : n === 2 ? 8.4 : 0;
    for (let k = 0; k < n; k++) {
      const off = (k - (n - 1) / 2) * gap;
      const px = mx - uy * off, py = my + ux * off;
      s += electron(px - ux * 3.6, py - uy * 3.6, er) + electron(px + ux * 3.6, py + uy * 3.6, er);
    }
    used[i].push(Math.atan2(uy, ux)); used[j].push(Math.atan2(-uy, -ux));
  }
  atoms.forEach(([x, y, r, , , lone], i) => {
    if (!lone) return;
    const pairs = lone / 2, taken = used[i];
    const cand = Array.from({ length: 72 }, (_, k) => k * Math.PI / 36 - Math.PI);
    const dist = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
    // 결합 쪽을 뺀 빈 곳에 고르게
    const chosen = [...taken];
    for (let p = 0; p < pairs; p++) {
      let best = null, bd = -1;
      for (const a of cand) { const m = Math.min(...chosen.map(b => dist(a, b))); if (m > bd + 1e-6) { bd = m; best = a; } }
      chosen.push(best);
      for (const k of [-1, 1]) { const a = best + k * 3.9 / r; s += electron(x + r * Math.cos(a), y + r * Math.sin(a), er); }
    }
  });
  return s;
};
const l3Cov = () => {
  let s = '';
  // H2
  s += molShell([[42, 56, 19, 0, 'H'], [70, 56, 19, 0, 'H']], [[0, 1, 1]]);
  // O2
  s += molShell([[142, 56, 27, 2, 'O', 4], [184, 56, 27, 2, 'O', 4]], [[0, 1, 2]]);
  // H2O
  s += molShell([[287, 44, 27, 2, 'O', 4], [258, 67, 18, 0, 'H'], [316, 67, 18, 0, 'H']], [[0, 1, 1], [0, 2, 1]]);
  // CH4
  s += molShell([[412, 54, 27, 2, 'C', 0], [412, 19, 16, 0, 'H'], [447, 54, 16, 0, 'H'], [412, 89, 16, 0, 'H'], [377, 54, 16, 0, 'H']], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]);
  const names = [['H' + sub(2), 56, '1쌍'], ['O' + sub(2), 163, '2쌍'], ['H' + sub(2) + 'O', 287, '2쌍'], ['CH' + sub(4), 412, '4쌍']];
  names.forEach(([n, x, k]) => s += T(x, 121, n, { size: 14 }) + T(x, 137, k, { size: 12, fill: C.sd }));
  s += line(56, 56, 56, 92, { w: 0.9 }) + dot(56, 56, 1.6) + T(64, 103, '공유 전자쌍', { size: 11.5 });
  return svg(480, 140, s);
};

// ── 03 ⑥ 전기 전도성 ──
const l3Cond = () => {
  let s = '';
  const list = [['i3Cond', '고체 소금', false], ['condSaltWater', '소금물', true], ['condSugarSolid', '고체 설탕', false], ['condSugarWater', '설탕물', false]];
  list.forEach(([n, name, on], i) => {
    const x = 1 + i * 120;
    s += card(x, 2, 116, 110, on ? '#fff5d6' : '#f3f1ea');
    s += img(n, x + 1, 4, 114, 64).g;
    s += T(x + 58, 127, name, { size: 12.5 }) + T(x + 58, 143, on ? '전구 켜짐' : '전구 꺼짐', { size: 12, fill: on ? C.nd : C.soft });
  });
  const ion = (x, y, p) => circ(x, y, p ? 8.5 : 11, p ? '#b98be0' : '#7fcf86', `stroke="${C.ink}" stroke-width=".9"`) + T(x, y + 3.6, p ? 'Na' + sup('+') : 'Cl' + sup('−'), { size: 9, halo: '' });
  const salt = (x, y) => { let o = ''; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) o += ion(x + c * 19, y + r * 19, (r + c) % 2 === 0); return o; };
  s += salt(30, 82);
  [[138, 84, 1], [168, 78, 0], [196, 86, 1], [146, 104, 0], [178, 102, 1], [208, 100, 0]].forEach(([x, y, p]) => s += ion(x, y, p));
  const sugar = (x, y) => `<path d="M${x - 9} ${y}l4.5-7.8h9l4.5 7.8-4.5 7.8h-9z" fill="#f4e7b5" stroke="${C.ink}" stroke-width=".9"/>`;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) s += sugar(270 + c * 19, 82 + r * 19);
  [[382, 84], [414, 98], [446, 80], [458, 104], [396, 106]].forEach(([x, y]) => s += sugar(x, y));
  return svg(480, 148, s);
};

// ── 04 ① 규산염 사면체와 결합 구조 ──
const l4Tetra = () => {
  let s = card(1, 2, 128, 196, '#eef6f6');
  const t = img('silTetra', 8, 34, 114, 118);
  s += t.g;
  const [sx, sy] = t.at('si'), [ox, oy] = t.at('o4'), [o2x, o2y] = t.at('o2');
  s += line(sx, sy, 110, 66, { w: 0.9 }) + dot(sx, sy, 1.8) + TS(100, 62, '규소', { size: 12.5 });
  s += line(ox, oy, 96, 28, { w: 0.9 }) + dot(ox, oy, 1.8) + TS(98, 30, '산소', { size: 12.5 });
  s += T(65, 172, '규산염 사면체', { size: 13 }) + T(65, 189, '규소 1 + 산소 4', { size: 11.5, w: 600 });
  const put1 = (n, x, y, w, h, name, shares = []) => {
    const p = img(n, x, y, w, h);
    let o = p.g;
    for (const k of shares) if (p.has(k)) { const [a, b] = p.at(k); o += circ(a, b, 4.6, 'none', `stroke="${C.ink}" stroke-width="1.3"`); }
    return o + T(x + w / 2, y + h + 14, name, { size: 12.5 });
  };
  s += put1('silIso', 138, 2, 104, 76, '독립형');
  s += put1('silSingle', 250, 8, 112, 66, '단일 사슬', ['share1', 'share2', 'share3', 'share4', 'share5']);
  s += put1('silDouble', 368, 2, 110, 76, '이중 사슬', ['share1', 'share2', 'share3', 'share4', 'share5', 'share6', 'share7', 'share8', 'share9', 'share10', 'share11', 'share12', 'share13']);
  s += put1('silSheet', 160, 100, 96, 80, '판');
  s += put1('silFrame', 274, 100, 92, 80, '망상');
  s += circ(392, 128, 4.6, 'none', `stroke="${C.ink}" stroke-width="1.3"`) + TS(402, 132, '함께 쓰는', { size: 11.5 }) + TS(402, 147, '산소', { size: 11.5 });
  s += T(306, 215, '사면체끼리 산소를 함께 써서 여러 구조를 만든다', { size: 11.5, w: 600, fill: C.soft });
  return svg(480, 219, s);
};

// ── 04 ② 아미노산에서 단백질까지 ──
const BEAD = ['#d9443a', '#f2a12e', '#f2d43a', '#3d9b52', '#2f9fb0', '#2f6fd0', '#8a4fc0', '#d8679f'];
const bead = (x, y, c, r = 9) => circ(x, y, r, c, 'stroke="#3a2a1a" stroke-width=".8"') + circ(x - r * 0.33, y - r * 0.36, r * 0.27, '#fff', 'opacity=".7"');
const l4Protein = () => {
  let s = '';
  [[16, 40, 0], [44, 26, 3], [64, 56, 5], [26, 74, 6], [52, 92, 2], [78, 30, 1], [84, 78, 4]].forEach(([x, y, c]) => s += bead(x, y, BEAD[c]));
  s += flow(98, 64, 22);
  const p = img('peptide', 122, 14, 216, 90);
  s += p.g;
  const [wx, wy] = p.at('water2');
  s += TS(wx + 26, 14, '빠져나오는 물', { size: 11.5 }) + line(wx + 4, wy - 3, wx + 24, 10, { w: 0.9 });
  s += flow(344, 64, 22);
  s += img('proteinA', 370, 12, 108, 98).g;
  s += T(50, 128, '아미노산', { size: 13 }) + T(230, 128, '펩타이드 결합으로 이어진 사슬', { size: 13 }) + T(424, 128, '단백질(입체)', { size: 13 });
  s += T(230, 145, '결합 하나가 생길 때마다 물 분자 1개', { size: 11.5, w: 600, fill: C.soft });
  return svg(480, 150, s);
};

// ── 04 ③ 핵산 ──
const BC = { A: '#d9443a', T: '#f2c12e', G: '#3d9b52', C: '#2f6fd0', U: '#8a4fc0' };
const chip = (x, y, b) => circ(x, y, 9, BC[b], `stroke="${C.ink}" stroke-width=".8"`) + T(x, y + 4.2, b, { size: 11.5, halo: '', fill: b === 'T' ? C.ink : '#fff' });
const l4Nucleic = () => {
  let s = card(1, 2, 182, 186, '#faf6ee') + T(92, 20, '뉴클레오타이드', { size: 13 });
  const n = img('nucleotide', 8, 40, 168, 70);
  s += n.g;
  const [px, py] = n.at('phosphate'), [sx, sy] = n.at('sugar'), [bx, by] = n.at('base');
  s += line(px, py + 6, px, 122, { w: 0.9 }) + T(px, 136, '인산', { size: 12.5 }) + line(sx, sy + 8, sx, 122, { w: 0.9 }) + T(sx, 136, '당', { size: 12.5 }) + line(bx, by + 10, bx, 122, { w: 0.9 }) + T(bx, 136, '염기', { size: 12.5 });
  s += T(92, 164, '핵산의 단위체', { size: 11.5, w: 600, fill: C.soft }) + T(92, 179, '인산·당·염기 1 : 1 : 1', { size: 11.5, w: 600, fill: C.soft });
  const d = img('dna', 196, 2, 80, 176);
  s += d.g + T(236, 188, 'DNA', { size: 13 });
  const r = img('rna', 390, 16, 80, 150);
  s += r.g + T(430, 188, 'RNA', { size: 13 });
  s += T(330, 20, '염기의 짝', { size: 12.5 });
  [['A', 'T'], ['G', 'C']].forEach(([a, b], i) => { const y = 40 + i * 26; s += chip(312, y, a) + line(321, y, 339, y, { w: 1.4, dash: '3 2' }) + chip(348, y, b); });
  s += T(330, 104, 'RNA의 염기', { size: 12.5 });
  ['A', 'U', 'G', 'C'].forEach((b, i) => s += chip(300 + i * 20, 124, b));
  s += T(330, 148, '(T 대신 U)', { size: 11.5 });
  return svg(480, 192, s);
};

// ── 04 ④ 도체·부도체·반도체 ──
const l4Cond = () => {
  let s = '';
  const panel = (x, name, mat, kind) => {
    let o = card(x, 2, 152, 104, ['#fbeedd', '#eef0f2', '#e9eef8'][kind]);
    const core = kind === 0 ? '#e49a5a' : kind === 1 ? '#b9d8e6' : '#b9bfd0';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const cx = x + 26 + c * 34, cy = 24 + r * 30;
      if (kind === 2) { if (c < 3) o += line(cx, cy, cx + 34, cy, { w: 2, c: '#9aa0b0' }); if (r < 2) o += line(cx, cy, cx, cy + 30, { w: 2, c: '#9aa0b0' }); }
    }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const cx = x + 26 + c * 34, cy = 24 + r * 30;
      o += circ(cx, cy, 8, core, `stroke="${C.ink}" stroke-width="1"`) + T(cx, cy + 3.8, '+', { size: 11, halo: '' });
      if (kind === 1) o += electron(cx + 10.5, cy - 4, 2.8) + electron(cx - 10.5, cy + 4, 2.8);
    }
    const free = kind === 0 ? [[12, 40, 1], [43, 13, 0.3], [43, 38, -0.6], [77, 40, 0.8], [77, 12, 2.6], [111, 38, 0.2], [111, 66, -2.4], [43, 68, 2.2], [13, 68, -0.2], [145, 42, 1.6], [80, 70, 3.6], [60, 54, 0]] : kind === 2 ? [[60, 40, 0.4], [112, 70, -0.7]] : [];
    for (const [a, b, t] of free) { const ex = x + a, ey = b; o += electron(ex, ey, 3.4) + A(ex + 4.5 * Math.cos(t), ey + 4.5 * Math.sin(t), ex + 14 * Math.cos(t), ey + 14 * Math.sin(t), { w: 1, head: 4 }); }
    o += T(x + 76, 122, `${name} — ${mat}`, { size: 13 }) + T(x + 76, 138, ['자유 전자가 많다', '자유 전자가 거의 없다', '자유 전자가 조금 있다'][kind], { size: 11.5, w: 600, fill: C.soft });
    return o;
  };
  s += panel(2, '도체', '구리', 0) + panel(164, '부도체', '유리', 1) + panel(326, '반도체', '규소', 2);
  return svg(480, 142, s);
};

// ── 04 ⑤ 반도체의 쓰임 ──
const l4Use = () => {
  let s = '';
  [['useDiode', '다이오드', '전류를 한 방향으로'], ['useLed', '발광 다이오드(LED)', '전류 → 빛'], ['useSolar', '태양 전지', '빛 → 전류'], ['useChip', '집적 회로', '작은 칩에 회로를 모음']].forEach(([n, name, what], i) => {
    const x = 2 + i * 120;
    s += card(x, 2, 114, 104, '#f3f1ea') + img(n, x + 6, 8, 102, 92).g;
    s += T(x + 57, 124, name, { size: 12.5 }) + T(x + 57, 141, what, { size: 11.5, w: 600, fill: C.soft });
  });
  return svg(480, 146, s);
};

export const FIGC = { map, l1Spectra, l1Lines, l1Timeline, l1Ratio, l2Birth, l2Shell, l2Super, l2Solar, l2Abund, l3Table, l3Family, l3Shell, l3Ion, l3Cov, l3Cond, l4Tetra, l4Protein, l4Nucleic, l4Cond, l4Use };
