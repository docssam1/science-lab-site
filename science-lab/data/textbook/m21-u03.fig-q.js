// 탐구·유형·내신·실력·평가·도전 그림. 문항 그림에는 답(상·정답 광선·색 이름·값)을 적지 않는다.
import { C, svg, put, T, TS, TE, halo, line, path, rect, dot, head, eye, ray, arrow, P, arc, normal, mirrorH, mirrorV, crop, graph, wave, trace, r1, RAY, GRN, GRID, WATER, GLASS } from './m21-u03.kit.js';

const fit = (w, h, name, o = () => '', H = h) => { const s = put.fit(name, 0, 0, w, h); return svg(w, H, s.g + o(s)); };
const tags = (s, list, size = 12) => list.map(([k, t, dx = 0, dy = 0]) => { const p = s.at(k); return halo(p[0] + dx, p[1] + dy, t, { size }); }).join('');

// ── 탐구
const i1Disc = () => fit(220, 200, 'disc-lab', s => {
  const c = s.at('center'), l = s.at('laser');
  return ray([l, c], { w: 2 }) + ray([c, s.at('refract')], { w: 2 }) + ray([c, s.at('reflect')], { w: 1.3, c: '#e0695f' }) + halo(c[0] + 42, c[1] - 7, '수면') + halo(c[0] - 40, c[1] + 26, '물') + halo(l[0] + 36, l[1] - 6, '레이저');
});
const i2Stand = () => fit(220, 110, 'stand-set', () => '');
const i3Lamp = () => fit(220, 180, 'rgb-torch', s => {
  const r = s.at('red'), g = s.at('green'), b = s.at('blue'), cx = (g[0] + b[0]) / 2, cy = (r[1] + g[1] * 2) / 3 + 2, R = 27;
  const paper = rect(cx - 62, cy - 50, 124, 96, '#fbf9f2', `stroke="${C.ink}" stroke-width="1"`);
  const cs = [[cx, cy - 13, '#f2362a'], [cx - 17, cy + 12, '#1fbf3f'], [cx + 17, cy + 12, '#2b55e8']];
  const clip = cs.map(([x, y], i) => `<clipPath id="i3c${i}"><circle cx="${r1(x)}" cy="${r1(y)}" r="${R}"/></clipPath>`).join('');
  const ov = [[0, 1], [1, 2], [2, 0]].map(([i, j]) => `<g clip-path="url(#i3c${i})"><circle cx="${r1(cs[j][0])}" cy="${r1(cs[j][1])}" r="${R}" fill="#cfccc4"/></g>`).join('');
  return `<defs>${clip}</defs>` + paper + cs.map(([x, y, c]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${R}" fill="${c}"/>`).join('') + ov + cs.map(([x, y]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${R}" fill="none" stroke="${C.ink}" stroke-width="1"/>`).join('')
    + halo(s.at('torchRed')[0] + 40, s.at('torchRed')[1] - 8, '빨강') + halo(s.at('torchGreen')[0] + 2, s.at('torchGreen')[1] + 34, '초록') + halo(s.at('torchBlue')[0] - 2, s.at('torchBlue')[1] + 34, '파랑');
});
const i4Tab = () => fit(220, 116, 'mic-tablet', s => {
  const tl = s.at('screenTL'), tr = s.at('screenTR'), bl = s.at('screenBL');
  const at = (u, v) => [tl[0] + (tr[0] - tl[0]) * u + (bl[0] - tl[0]) * v, tl[1] + (tr[1] - tl[1]) * u + (bl[1] - tl[1]) * v];
  return path(Array.from({ length: 121 }, (_, i) => { const u = 0.05 + 0.9 * i / 120; return at(u, 0.5 - 0.3 * Math.sin(i / 120 * 8 * Math.PI)); }), { c: '#7ff0c0', w: 1.6 });
});

// ── 반사·굴절 문항
const mirrorBase = (w = 300) => mirrorH(30, w - 30, 128);
const t1Mirror = () => { const O = [160, 128], a = P(...O, 130, 155); return svg(300, 146, mirrorBase() + ray([a, O]) + arc(...O, 56, 155, 180) + TE(O[0] - 62, O[1] - 7, '25°', { size: 13 }) + TS(a[0] - 8, a[1] - 9, '입사 광선', { size: 13 }) + TE(278, 120, '거울면', { size: 13 })); };
const t1Ray38 = () => { const O = [150, 128], a = P(...O, 122, 142), b = P(...O, 122, 38); return svg(300, 146, mirrorBase() + ray([a, O]) + ray([O, b]) + arc(...O, 46, 0, 38) + TS(O[0] + 52, O[1] - 8, '38°', { size: 13 }) + TE(a[0] + 4, a[1] - 7, '입사 광선', { size: 13 }) + TS(b[0] - 14, b[1] - 7, '반사 광선', { size: 13 })); };
const exMirror = () => { const O = [140, 128], a = P(...O, 132, 25); return svg(300, 146, mirrorBase() + ray([a, O]) + arc(...O, 56, 0, 25) + TS(O[0] + 62, O[1] - 7, '25°', { size: 13 }) + TS(a[0] - 24, a[1] - 9, '입사 광선', { size: 13 }) + TS(32, 120, '거울면', { size: 13 })); };
// 경계면 그림: 후보 광선 셋. 각은 법선에서 잰 값(실제 굴절각에 맞춤)
const water = () => {
  const O = [150, 102];
  const inc = P(...O, 80, -120); // 물속 입사각 30°
  let o = rect(20, 102, 260, 74, WATER) + line(20, 102, 280, 102, { w: 1.6 }) + normal(O[0], 16, 178) + ray([inc, O]) + TS(24, 94, '공기', { size: 13 }) + TS(24, 120, '물', { size: 13 });
  for (const [k, a] of [['(가)', 14], ['(나)', 30], ['(다)', 42]]) { const e = P(...O, 76, 90 - a); o += ray([O, e], { c: C.ink, w: 1.6 }) + T(...P(...O, 90, 90 - a).map((v, i) => i ? v + 3 : v), k, { size: 12 }); }
  return svg(300, 180, o);
};
const glass = () => {
  const O = [130, 68], inc = P(...O, 72, 135);
  let o = rect(20, 68, 260, 98, GLASS) + line(20, 68, 280, 68, { w: 1.6 }) + normal(O[0], 4, 168) + ray([inc, O]) + TS(24, 60, '공기', { size: 13 }) + TS(24, 86, '유리', { size: 13 });
  for (const [k, a] of [['(가)', 28], ['(나)', 45], ['(다)', 62]]) { const e = P(...O, 82, -90 + a), t = P(...O, 98, -90 + a); o += ray([O, e], { c: C.ink, w: 1.6 }) + T(t[0] + 2, t[1] + 3, k, { size: 12 }); }
  return svg(300, 170, o);
};
const n1Flower = () => fit(300, 140, 'see-flower', s => tags(s, [['bulb', '전등', 40, 12], ['obj', '꽃', 26, 4], ['eye', '눈', -8, -16]], 13));
const n1Board = () => svg(320, 196, [['board-a', '(가)'], ['board-b', '(나)'], ['board-c', '(다)'], ['board-d', '(라)']].map(([n, k], i) => { const x = (i % 2) * 162, y = Math.floor(i / 2) * 100, s = put.fit(n, x + 2, y + 6, 154, 86); return s.g + TS(x + 2, y + 14, k, { size: 12.5 }) + (i === 0 ? halo(s.at('bulb')[0] + 22, s.at('bulb')[1] - 6, '전등', { size: 11.5 }) + halo(s.at('obj')[0] + 2, s.at('obj')[1] + 34, '물체', { size: 11.5 }) + halo(s.at('eye')[0] - 8, s.at('eye')[1] - 12, '눈', { size: 11.5 }) : ''); }).join('') + line(160, 8, 160, 192, { c: '#c9c2b0' }) + line(8, 99, 312, 99, { c: '#c9c2b0' }));
const n1Points = () => {
  const O = [150, 132], R = 112, inc = P(...O, 124, 130);
  let o = mirrorH(30, 290, O[1]) + normal(O[0], 10, O[1]) + ray([inc, O]) + arc(...O, 40, 90, 130) + T(O[0] - 17, O[1] - 47, '40°', { size: 12.5 });
  ['A', 'B', 'C', 'D', 'E'].forEach((k, i) => { const a = [15, 28, 40, 55, 70][i], p = P(...O, R, 90 - a); o += dot(p[0], p[1], 3.4) + TS(p[0] + 5, p[1] - 3, k, { size: 12.5 }); });
  return svg(300, 148, o + TS(152, 16, '법선', { size: 12 }) + TE(inc[0] + 2, inc[1] - 7, '입사 광선', { size: 12 }));
};
const n1Five = () => {
  let o = '';
  [['(가)', [-45]], ['(나)', [-30]], ['(다)', [-135]], ['(라)', [-58]], ['(마)', [0]]].forEach(([k, [d]], i) => {
    const x0 = i < 3 ? 2 + i * 100 : 52 + (i - 3) * 100, y0 = i < 3 ? 2 : 108, O = [x0 + 46, y0 + 46];
    o += rect(x0, O[1], 94, 44, WATER) + line(x0, O[1], x0 + 94, O[1], { w: 1.4 }) + normal(O[0], y0 + 2, y0 + 90) + ray([P(...O, 52, 135), O], { w: 1.8 }) + ray([O, P(...O, d === 0 ? 44 : d === -135 ? 50 : 46, d)], { w: 1.8 });
    if (d === 0) o += ray([O, [O[0] + 44, O[1]]], { w: 2.4 });
    o += TS(x0 + 62, y0 + 14, k, { size: 12.5 });
  });
  return svg(300, 204, o + TS(3, 42, '공기', { size: 11.5 }) + TS(3, 62, '물', { size: 11.5 }));
};
const n1Fish = () => fit(300, 160, 'fish-view', s => {
  const E = s.at('eye'), B = s.at('fish'), sl = s.at('surfaceLeft'), ys = sl[1];
  const depth = B[1] - ys, ax = B[0] + 4, A = [ax, ys + depth * 0.5], Cp = [B[0] - 4, Math.min(B[1] + depth * 0.36, 148)];
  return dot(A[0], A[1], 4) + TE(A[0] - 8, A[1] + 4, 'A', { size: 13 }) + TE(B[0] - 22, B[1] + 4, 'B(실제 물고기)', { size: 12 }) + dot(Cp[0], Cp[1], 4) + TE(Cp[0] - 8, Cp[1] + 4, 'C', { size: 13 }) + halo(E[0] - 30, E[1] + 2, '눈', { size: 12.5 });
});
const d1Lamp = () => fit(320, 150, 'see-lamp', s => tags(s, [['bulb', '전등', 40, -10], ['book', '책', 0, 34], ['eye', '눈', -12, -16]], 13));
const d1Two = () => {
  const y0 = 170, O = [110, y0], xr = 180, hit = [xr, y0 - (xr - O[0]) * Math.tan(60 * Math.PI / 180)];
  return svg(320, 196, mirrorH(30, xr, y0) + mirrorV(xr, 12, y0, 1) + normal(O[0], 40, y0) + ray([P(...O, 128, 120), O]) + ray([O, hit]) + arc(...O, 34, 90, 120) + T(O[0] - 12, y0 - 40, '30°', { size: 12.5 }) + TS(36, 190, '거울 (가)', { size: 12.5 }) + TS(xr + 12, 100, '거울 (나)', { size: 12.5 }) + TE(O[0] - 68, 66, '입사 광선', { size: 12 }));
};
const d1Turn = () => {
  const O = [150, 148], inc = P(...O, 135, 30), ref = P(...O, 135, 150), end = 280;
  return svg(320, 190, mirrorH(30, end, O[1]) + ray([inc, O]) + ray([O, ref]) + arc(...O, 58, 0, 30) + TS(O[0] + 64, O[1] - 8, '30°', { size: 13 }) + TE(inc[0] + 10, inc[1] - 9, '입사 광선', { size: 12.5 }) + TS(ref[0] - 8, ref[1] - 9, '반사 광선', { size: 12.5 })
    + arc(...O, 122, -2, -13, { w: 1.6 }) + head(...P(...O, 122, -14), -0.22, 0.975, 7, 3.6) + TS(O[0] + 126, O[1] + 24, '10°', { size: 13 }) + dot(O[0], O[1]) + TS(40, 176, '거울(시계 방향으로 돌린다)', { size: 12 }));
};
const d1Slab = () => {
  const O = [130, 66], h = 76, r = Math.asin(Math.sin(45 * Math.PI / 180) / 1.5), Q = [O[0] + h * Math.tan(r), O[1] + h];
  return svg(320, 190, rect(30, O[1], 260, h, GLASS, `stroke="${C.ink}" stroke-width="1.5"`) + normal(O[0], 8, O[1] + h - 4) + ray([P(...O, 78, 135), O]) + ray([O, Q]) + TS(36, 56, '공기', { size: 13 }) + TS(36, 88, '유리판', { size: 13 }) + TS(36, 164, '공기', { size: 13 }));
};
const d2Body = () => fit(320, 176, 'body-mirror', s => tags(s, [['eye', '눈', 16, -6], ['foot', '발끝', 30, -6], ['mirrorTop', '거울', 26, 14]], 13), 180);
const d2Three = () => svg(300, 132, ['cc-near', 'pm-near', 'cv-near'].map((n, i) => { return crop(n, [0.47, 0, 0.83, 0.82], 2 + i * 100, 0, 96, 110) + T(50 + i * 100, 126, ['(가)', '(나)', '(다)'][i], { size: 13 }); }).join(''));
const t2Two = () => svg(300, 140, ['cc-near', 'cv-near'].map((n, i) => crop(n, [0.47, 0, 0.83, 0.82], 14 + i * 150, 0, 122, 118) + T(75 + i * 150, 136, ['(가)', '(나)'][i], { size: 13 })).join(''));
const t2Clock = () => fit(220, 180, 'mirror-clock');
const n2Grid = () => {
  const u = 28, cx = 150, cy = 98, X = v => cx + v * u, Y = v => cy - v * u;
  let o = '';
  for (let i = -4; i <= 4; i++) o += line(X(i), Y(3), X(i), Y(-3), { c: GRID, w: 0.9 });
  for (let j = -3; j <= 3; j++) o += line(X(-4), Y(j), X(4), Y(j), { c: GRID, w: 0.9 });
  o += mirrorV(cx, Y(3) - 6, Y(-3) + 6, 1) + dot(X(-3), Y(1), 5, RAY) + TE(X(-3) - 7, Y(1) - 5, 'P', { size: 13 });
  [['A', 1, 1], ['B', 2, 1], ['C', 3, -1], ['D', 3, 2], ['E', 3, 1]].forEach(([k, x, y]) => { o += dot(X(x), Y(y), 3.6) + TS(X(x) + 4, Y(y) - 5, k, { size: 12.5 }); });
  return svg(300, 196, o + TS(cx + 10, Y(-3) + 8, '거울', { size: 12 }));
};
const n2Road = () => svg(300, 160, crop('road-near', [0, 0, 1, 0.845], 76, 0, 148, 140) + T(150, 156, '(가)', { size: 13 }));
const n2Lens = () => {
  let o = '';
  [['(가)', false], ['(나)', true]].forEach(([k, conv], i) => {
    const x = 16 + i * 150, lx = x + 56, cy = 70;
    for (const dy of [-22, 0, 22]) { o += ray([[x, cy + dy], [lx - 8, cy + dy]], { w: 1.8 }); o += conv ? ray([[lx + 8, cy + dy], [lx + 44, cy + dy * 0.45], [lx + 66, cy + dy * 0.1]], { w: 1.8, at: 0.4 }) : ray([[lx + 8, cy + dy], [lx + 66, cy + dy * 1.9]], { w: 1.8 }); }
    o += rect(lx - 8, 22, 16, 96, '#b9b3a4', `stroke="${C.ink}" stroke-width="1.3" rx="2"`) + T(x + 60, 144, k, { size: 13 });
  });
  return svg(300, 150, o);
};
const d2Ray = () => {
  const u = 26, x0 = 30, y0 = 14;
  let o = '';
  for (let i = 0; i <= 9; i++) o += line(x0 + i * u, y0, x0 + i * u, y0 + 6 * u, { c: GRID, w: 0.9 });
  for (let j = 0; j <= 6; j++) o += line(x0, y0 + j * u, x0 + 9 * u, y0 + j * u, { c: GRID, w: 0.9 });
  const mx = x0 + 5 * u;
  o += mirrorV(mx, y0, y0 + 6 * u, 1) + dot(x0 + 2 * u, y0 + u, 4.5, RAY) + TE(x0 + 2 * u - 7, y0 + u - 5, 'P', { size: 13 }) + eye(x0 + u - 2, y0 + 5 * u, 0, 1) + TE(x0 + u - 16, y0 + 5 * u - 8, 'E', { size: 13 });
  return svg(300, 186, o + TS(mx + 10, y0 + 6 * u + 14, '거울', { size: 12 }));
};
const d2Mirror = () => fit(300, 152, 'car-mirror', s => { const p = s.at('note'); return rect(p[0] - 104, p[1] - 13, 208, 17, '#eef3f5', 'rx="2" opacity=".93"') + T(p[0], p[1], '사물이 거울에 보이는 것보다 가까이 있음', { size: 10.6 }); });
const d2Text = () => { const a = put.fit('loupe-big', 4, 0, 140, 132), b = put.fit('loupe-small', 156, 0, 140, 132); return svg(300, 150, a.g + b.g + T(70, 147, '렌즈 A', { size: 13 }) + T(222, 147, '렌즈 B', { size: 13 })); };
const exLensView = () => { const a = put.fit('loupe-small', 60, 0, 180, 130); return svg(300, 130, a.g + TE(a.at('rim')[0] - 6, a.at('rim')[1] + 4, '렌즈 X', { size: 13 })); };
const d2Peri = () => fit(320, 196, 'periscope', s => tags(s, [['top', '거울', 50, -2], ['bottom', '거울', 46, -22], ['wall', '담', 0, -10]], 13));

// ── 색
// 겹친 원: 겹친 곳은 색을 숨기고 회색으로 칠한 뒤 기호를 적는다
const venn = (id, cs, marks, names, { w = 300, h = 190, R = 52 } = {}) => {
  const clip = cs.map(([x, y], i) => `<clipPath id="${id}${i}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath>`).join('');
  let ov = '';
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) ov += `<g clip-path="url(#${id}${i})"><circle cx="${cs[j][0]}" cy="${cs[j][1]}" r="${R}" fill="#d6d3cb"/></g>`;
  if (cs.length === 3) ov += `<g clip-path="url(#${id}0)"><g clip-path="url(#${id}1)"><circle cx="${cs[2][0]}" cy="${cs[2][1]}" r="${R}" fill="#ecebe6"/></g></g>`;
  return svg(w, h, `<defs>${clip}</defs>` + cs.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="${R}" fill="${c}"/>`).join('') + ov + cs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${C.ink}" stroke-width="1.3"/>`).join('')
    + marks.map(([x, y, t]) => T(x, y, t, { size: 14 })).join('') + names.map(([x, y, t, a = 'middle']) => T(x, y, t, { size: 13, anchor: a })).join(''));
};
const RGB = [[150, 66, '#f2483a'], [118, 122, '#3fc756'], [182, 122, '#4f74ee']];
const NAMES = [[208, 40, '빨간 빛', 'start'], [62, 140, '초록 빛', 'end'], [238, 140, '파란 빛', 'start']];
const t3Mix = () => venn('t3a', RGB, [[118, 92, '㉠'], [182, 92, '㉡']], NAMES);
const t3Mix2 = () => venn('t3b', RGB, [[150, 147, '㉠'], [118, 92, '㉡'], [150, 108, '㉢']], NAMES);
const exMix = () => venn('exm', RGB, [[150, 147, '㉠']], NAMES);
const n3Two = () => venn('n3t', [[118, 68, '#f2483a'], [182, 68, '#4f74ee']], [[150, 73, '㉠']], [[60, 73, '빨간 빛', 'end'], [240, 73, '파란 빛', 'start']], { h: 136, R: 56 });
const d3Spot = () => venn('d3s', [[118, 68, '#f2483a'], [182, 68, '#c9c6bd']], [], [[60, 73, '손전등 A', 'end'], [240, 73, '손전등 B', 'start']], { h: 136, R: 56 }).replace(/<g clip-path="url\(#d3s0\)">(.*?)fill="#d6d3cb"/, '<g clip-path="url(#d3s0)">$1fill="#f8e12e"');
const n3Toys = () => fit(300, 90, 'toys', s => ['a', 'b', 'c'].map((k, i) => { const p = s.at(k); return T(p[0], 104, ['(가) 초록', '(나) 빨강', '(다) 파랑'][i], { size: 12.5 }); }).join(''), 110);
const pixel = (x, y, on, w = 40, h = 64) => rect(x, y, w, h, '#15181d', 'rx="3"') + ['#f2301f', '#18d33a', '#2446f0'].map((c, i) => rect(x + 4 + i * (w - 8) / 3 + 1.5, y + 6, (w - 8) / 3 - 3, h - 12, on[i] ? c : '#15181d', on[i] ? '' : 'stroke="#8b919c" stroke-width="1" stroke-dasharray="3 2"')).join('');
const n3Pix = () => svg(300, 104, [[1, 0, 1], [0, 1, 1], [1, 1, 0], [1, 1, 1], [1, 0, 0]].map((on, i) => pixel(6 + i * 60, 4, on, 48, 76) + T(30 + i * 60, 98, ['(가)', '(나)', '(다)', '(라)', '(마)'][i], { size: 13 })).join(''));
const d3Pix = () => svg(320, 122, [[1, 1, 0], [0, 0, 1], [1, 1, 1]].map((on, i) => pixel(40 + i * 92, 4, on, 56, 90) + T(68 + i * 92, 114, ['(가)', '(나)', '(다)'][i], { size: 13 })).join('') + TS(2, 52, '빨 초 파', { size: 11.5, fill: '#fff' }));
const d3Word = () => svg(320, 110, rect(60, 8, 200, 94, '#fff', `stroke="${C.ink}" stroke-width="1.3"`) + T(115, 74, '가', { size: 50, w: 800, fill: '#e3261a' }) + T(205, 74, '나', { size: 50, w: 800, fill: '#12a135' }));
const d3Rose = () => fit(300, 170, 'rose-vase', s => tags(s, [['flower', '빨간 장미', 66, 12], ['leaf', '초록 잎', -46, 6]], 13));
const x2Cloth = () => svg(300, 96, [['#f7df17', '노랑'], ['#e0239a', '자홍'], ['#19b9d8', '청록'], ['#ffffff', '흰색']].map(([c, t], i) => rect(30 + i * 60, 8, 60, 60, c, `stroke="${C.ink}" stroke-width="1.3"`) + T(60 + i * 60, 88, t, { size: 13 })).join(''));

// ── 파동 그래프: 값·눈금은 문항과 같다
const G1 = ({ w = 300, h = 160, ym, ys, yl = ys, xm, xs, xl = xs, A, per, unit, xname, extra, cos }) => { const G = graph({ w, h, l: 34, r: 10, t: 24, b: 32, xm, ym, xs, ys, xl, yl, xname, yname: unit }); return svg(w, h, G.g + wave(G, A, per, xm, { c: GRN, cos })); };
const t4Time = () => G1({ ym: 4, ys: 1, yl: 1, xm: 1.5, xs: 0.25, xl: 0.5, A: 3, per: 0.5, unit: '변위(cm)', xname: '시간(초)' });
const t4Dist = () => G1({ ym: 5, ys: 1, yl: 2, xm: 12, xs: 1.5, xl: 3, A: 4, per: 6, unit: '변위(cm)', xname: '거리(m)' });
const n4Dist = () => G1({ h: 170, ym: 3, ys: 1, xm: 8, xs: 1, xl: 2, A: 2, per: 4, unit: '변위(cm)', xname: '거리(m)' });
const n4Time = () => G1({ h: 170, ym: 3, ys: 1, xm: 0.6, xs: 0.1, xl: 0.2, A: 2, per: 0.2, unit: '변위(cm)', xname: '시간(초)' });
const exWave = () => G1({ h: 170, ym: 4, ys: 1, xm: 16, xs: 2, xl: 4, A: 3, per: 8, unit: '변위(cm)', xname: '거리(m)' });
const exTime = () => G1({ h: 170, ym: 3, ys: 1, xm: 1.2, xs: 0.2, xl: 0.2, A: 2, per: 0.4, unit: '변위(cm)', xname: '시간(초)' });
const d4Wave = () => { const G = graph({ w: 300, h: 182, l: 24, r: 10, t: 22, b: 30, xm: 0.03, ym: 1.5, xs: 0.01, ys: 0.5, xl: 0.01, yl: 0, xname: '시간(초)', yname: '변위' }); return svg(300, 192, G.g + wave(G, 1, 0.01, 0.03, { c: GRN })); };
const d4Pair = () => {
  const a = graph({ y: 12, w: 320, h: 148, l: 40, r: 10, t: 18, b: 28, xm: 6, ym: 3, xs: 1, ys: 1, xl: 1, yl: 2, xname: '거리(m)', yname: '변위(cm)' });
  const b = graph({ y: 176, w: 320, h: 148, l: 40, r: 10, t: 18, b: 28, xm: 1.5, ym: 3, xs: 0.25, ys: 1, xl: 0.5, yl: 2, xname: '시간(초)', yname: '변위(cm)' });
  return svg(320, 326, a.g + wave(a, 2, 2, 6, { c: GRN }) + T(170, 12, '(가)', { size: 13 }) + b.g + wave(b, 2, 0.5, 1.5, { c: GRN }) + T(170, 176, '(나)', { size: 13 }));
};
const two = (list, { w = 300, ph = 62, cols = 2 } = {}) => { const cw = w / cols; return svg(w, Math.ceil(list.length / cols) * (ph + 24), list.map(([label, A, n, extra = 0], i) => trace((i % cols) * cw + 6, Math.floor(i / cols) * (ph + 24) + 20, cw - 12, ph, A, n, { extra, label, size: 12.5 })).join('')); };
const t4Two = () => two([['(가)', 0.9, 2], ['(나)', 0.45, 4]]);
const t4Low = () => two([['(가)', 0.7, 4], ['(나)', 0.7, 6], ['(다)', 0.7, 2]], { cols: 3 });
const n4Wave = () => two([['(가)', 0.45, 3], ['(나)', 0.9, 3], ['(다)', 0.45, 6], ['(라)', 0.9, 2]], { w: 320, ph: 70 });
const d4Sound = () => two([['A', 0.9, 3], ['B', 0.45, 3], ['C', 0.9, 6], ['D', 0.9, 3, 0.35]], { w: 320, ph: 70 });
const exSound = () => two([['A', 0.9, 2], ['B', 0.45, 4]], { ph: 80 });
// 위에서 본 물결: 파원에서 동심원이 퍼진다
const n4Water = () => {
  const S = [52, 78];
  let o = '';
  for (let i = 1; i <= 8; i++) { const r = i * 28; o += arc(S[0], S[1], r, Math.min(90, Math.asin(Math.min(1, 70 / r)) * 180 / Math.PI), -Math.min(90, Math.asin(Math.min(1, 70 / r)) * 180 / Math.PI), { c: '#2f79a8', w: 1.6 }); }
  return svg(300, 172, rect(8, 6, 284, 146, WATER, 'rx="6"') + o + dot(S[0], S[1], 6, RAY) + TE(S[0] - 6, S[1] + 22, '파원', { size: 12.5 }) + dot(200, 78, 7, '#2f7a34') + halo(200, 68, '나뭇잎 P', { size: 12.5 }) + arrow(104, 164, 196, 164, { w: 2 }) + TS(202, 169, '퍼지는 방향', { size: 12 }));
};
const n4Ruler = () => fit(300, 132, 'ruler-desk', s => tags(s, [['edge', '책상 끝', 0, 40], ['tip', '자', -20, -20]], 13));
const n4Jar = () => fit(300, 170, 'bell-vacuum', s => tags(s, [['jar', '유리 종', 4, -66], ['pump', '공기 펌프', 0, -44]], 13));
const d4Bottle = () => fit(300, 142, 'bottles');
const d4Cup = () => fit(300, 90, 'string-phone', s => tags(s, [['string', '팽팽한 실', 0, -8]], 13));

// ── 겹침·도전
const stepTwo = () => {
  const u = 22, x0 = 18, y0 = 96, X = v => x0 + v * u, Y = v => y0 - v * 22;
  let o = '';
  for (let i = 0; i <= 12; i++) o += line(X(i), Y(3.5), X(i), Y(-2.5), { c: GRID, w: 0.9 });
  for (let j = -2; j <= 3; j++) o += line(X(0), Y(j), X(12), Y(j), { c: GRID, w: 0.9 });
  const bump = (c, h) => path(Array.from({ length: 41 }, (_, i) => { const v = c - 1.5 + 3 * i / 40; return [X(v), Y(h * Math.cos((v - c) / 1.5 * Math.PI / 2))]; }), { c: GRN, w: 2.6 });
  o += line(X(0), Y(0), X(12), Y(0), { w: 1.3 }) + bump(2.5, 3) + bump(9.5, -2) + dot(X(6), Y(0), 4, RAY) + T(X(6), Y(0) - 8, 'P', { size: 13 });
  o += arrow(X(3.6), Y(2.6), X(5.2), Y(2.6), { w: 2 }) + arrow(X(8.4), Y(-2.2), X(6.8), Y(-2.2), { w: 2 }) + arrow(X(0.6), Y(0), X(0.6), Y(3), { both: true }) + TS(X(0.6) - 2, Y(3) - 5, '3 cm', { size: 12 }) + arrow(X(11.4), Y(0), X(11.4), Y(-2), { both: true }) + TE(X(11.4) + 4, Y(-2) + 15, '2 cm', { size: 12 });
  return svg(300, 162, o + TS(X(0), 158, '모눈 세로 한 칸 = 1 cm', { size: 12 }));
};
const stepSum = () => {
  const bump = (x, y, h, c = GRN, w = 2.4, dash = '') => path(Array.from({ length: 41 }, (_, i) => [x + i * 2.2 - 44, y - h * Math.cos((i - 20) / 20 * Math.PI / 2)]), { c, w, dash });
  const row = (y, h2, t) => [[62, 26], [184, h2]].map(([x, h]) => line(x - 52, y, x + 52, y, { w: 0.9 }) + bump(x, y, h)).join('') + T(123, y + 4, '+', { size: 18 }) + arrow(250, y, 298, y, { w: 2 }) + line(324, y, 440, y, { w: 0.9 }) + bump(382, y, 26 + h2, RAY, 3) + T(240, y + (h2 > 0 ? 22 : 34), t, { size: 13 });
  return svg(480, 170, row(58, 18, '마루 + 마루 → 더 큰 마루') + row(122, -14, '마루 + 골 → 작은 마루'));
};
const x1Mirrors = () => {
  const O = [90, 140];
  return svg(300, 170, mirrorH(O[0], 250, O[1]) + mirrorV(O[0], 14, O[1], -1) + `<circle cx="160" cy="84" r="13" fill="#f7efd8" stroke="${C.ink}" stroke-width="1.4"/><circle cx="160" cy="84" r="5" fill="#f59a1c"/>` + TS(178, 89, '초', { size: 13 }) + T(196, 163, '거울 (가)', { size: 13 }) + TE(76, 70, '거울 (나)', { size: 13 }) + TS(186, 28, '위에서 본 모습', { size: 12 }));
};
const x3Pair = () => {
  const a = graph({ y: 14, w: 300, h: 120, l: 32, r: 10, t: 18, b: 28, xm: 8, ym: 3, xs: 1, ys: 1, xl: 2, yl: 1, xname: '거리(m)', yname: '변위' });
  const b = graph({ y: 150, w: 300, h: 120, l: 32, r: 10, t: 18, b: 28, xm: 1, ym: 3, xs: 0.1, ys: 1, xl: 0.2, yl: 1, xname: '시간(초)', yname: '변위' });
  const key = y => line(176, y, 200, y, { c: GRN, w: 2.4 }) + TS(204, y + 4, 'P', { size: 12 }) + line(228, y, 252, y, { c: RAY, w: 2, dash: '6 4' }) + TS(256, y + 4, 'Q', { size: 12 });
  return svg(300, 270, a.g + wave(a, 1, 4, 8, { c: GRN, cos: true }) + wave(a, 2, 2, 8, { c: RAY, dash: '6 4', w: 2, cos: true }) + TS(70, 14, '(가) t = 0초', { size: 12.5 }) + key(10) + b.g + wave(b, 1, 0.4, 1, { c: GRN, cos: true }) + wave(b, 2, 0.2, 1, { c: RAY, dash: '6 4', w: 2, cos: true }) + TS(70, 150, '(나) x = 0', { size: 12.5 }));
};
const x4Tank = () => {
  const bottom = 172, top = 70, A = [106, top], d = (bottom - top) * Math.tan(32 * Math.PI / 180), Mp = [A[0] + d, bottom], U = [Mp[0] + d, top];
  return svg(300, 202, rect(20, top, 260, bottom - top, WATER) + line(20, top, 280, top, { w: 1.6 }) + line(20, 30, 20, bottom, { w: 2 }) + line(280, 30, 280, bottom, { w: 2 }) + mirrorH(20, 280, bottom)
    + normal(A[0], 8, 124) + ray([P(...A, 74, 135), A, Mp, U]) + arc(...A, 26, 90, 135) + T(A[0] - 17, top - 32, '45°', { size: 12.5 }) + arc(...A, 30, 270, 302) + T(A[0] + 13, top + 46, '32°', { size: 12.5 }) + TS(28, 62, '공기', { size: 13 }) + TS(28, 90, '물', { size: 13 }) + TS(28, 198, '평면거울', { size: 12.5 }));
};
const exSee = () => fit(300, 140, 'see-room', s => tags(s, [['flame', '촛불', 26, 0], ['mirror', '(가) 거울', 0, -30], ['book', '(나) 책', 6, -28], ['eye', '눈', -10, -16]], 12.5));

// ── 더한 문항 그림
const qRefGraph = () => {
  const X = v => 46 + v * 2.9, Y = v => 168 - v * 2.4;
  let o = '';
  for (let v = 0; v <= 80; v += 10) o += line(X(v), Y(0), X(v), Y(60), { c: GRID, w: 0.9 }) + (v % 20 ? '' : T(X(v), Y(0) + 15, String(v), { size: 11.5 }));
  for (let v = 0; v <= 60; v += 10) o += line(X(0), Y(v), X(80), Y(v), { c: GRID, w: 0.9 }) + (v % 20 || !v ? '' : TE(X(0) - 6, Y(v) + 4, String(v), { size: 11.5 }));
  const pts = Array.from({ length: 41 }, (_, i) => { const a = i * 2; return [X(a), Y(Math.asin(Math.sin(a * Math.PI / 180) / 1.333) * 180 / Math.PI)]; });
  o += line(X(0), Y(0), X(80) + 6, Y(0), { w: 1.3 }) + line(X(0), Y(0), X(0), Y(60) - 5, { w: 1.3 }) + path(pts, { c: GRN, w: 2.6 });
  for (const [a, b] of [[20, 15], [40, 29], [60, 41], [80, 48]]) o += dot(X(a), Y(b), 3.6, GRN);
  return svg(300, 200, o + TS(6, 14, '굴절각(°)', { size: 11.5 }) + TE(296, 197, '입사각(°)', { size: 11.5 }));
};
const qCoin = () => { const a = put.fit('coin-empty', 0, 0, 158, 108), b = put.fit('coin-water', 164, 0, 140, 108); return svg(310, 128, a.g + b.g + T(79, 124, '(가) 물을 붓기 전', { size: 12 }) + T(234, 124, '(나) 물을 부은 뒤', { size: 12 })); };
const qLensPair = () => fit(300, 112, 'lens-pair', s => { const a = s.at('convexEdge'), b = s.at('concaveEdge'); return T(a[0], 130, '(가)', { size: 13 }) + T(b[0], 130, '(나)', { size: 13 }); }, 136);
const qWalk = () => {
  const X = v => 42 + v * 40, Y = v => 130 - v * 26;
  let o = '';
  for (let v = 0; v <= 6; v++) o += line(X(v), Y(0), X(v), Y(4.5), { c: GRID, w: 0.9 }) + T(X(v), Y(0) + 15, String(v), { size: 11.5 });
  for (let v = 0; v <= 4; v++) o += line(X(0), Y(v), X(6), Y(v), { c: GRID, w: 0.9 }) + (v ? TE(X(0) - 6, Y(v) + 4, String(v), { size: 11.5 }) : '');
  o += line(X(0), Y(0), X(6) + 6, Y(0), { w: 1.3 }) + line(X(0), Y(0), X(0), Y(4.5) - 4, { w: 1.3 }) + line(X(0), Y(4), X(6), Y(1), { c: GRN, w: 2.8 });
  return svg(300, 165, o + TS(4, 10, '거울까지의 거리(m)', { size: 11.5 }) + TE(296, 162, '시간(초)', { size: 11.5 }));
};
const qEyeGrid = () => {
  const u = 26, cx = 190, y0 = 232, X = v => cx + v * u, Y = v => y0 - v * u;
  let o = '';
  for (let i = -5; i <= 2; i++) o += line(X(i), Y(8.4), X(i), Y(-0.4), { c: GRID, w: 0.9 });
  for (let j = 0; j <= 8; j++) o += line(X(-5), Y(j), X(2), Y(j), { c: GRID, w: 0.9 });
  o += mirrorV(cx, Y(3), Y(1), 1) + eye(X(-4), Y(0), 1, 0) + T(X(-4), Y(0) + 20, 'E', { size: 13 });
  for (const [k, x, y] of [['A', -4, 4], ['B', -2, 8], ['C', -1, 3], ['D', -2, 1]]) o += dot(X(x), Y(y), 4, RAY) + TE(X(x) - 6, Y(y) - 4, k, { size: 13 });
  return svg(300, 262, o + TS(cx + 12, Y(2) + 4, '거울', { size: 12.5 }));
};
// 볼록·오목한 거울에 나란한 빛: 둥근 면의 법선으로 반사 법칙을 그대로 셈한다
const bend = (kind, ox, w) => {
  const R = 150, cy = 70, H = 46, c = kind === 'in' ? ox + w - R : ox + w - 26 + R, sgn = kind === 'in' ? 1 : -1;
  const sx = dy => c + sgn * Math.sqrt(R * R - dy * dy);
  let o = path(Array.from({ length: 41 }, (_, i) => { const dy = -H - 6 + (H + 6) * i / 20; return [sx(dy), cy + dy]; }), { c: C.ink, w: 3.4 });
  for (const dy of [-36, -18, 18, 36]) {
    const M = [sx(dy), cy + dy], n = [(c - M[0]) / R, (cy - M[1]) / R], k = 2 * n[0], d = [1 - k * n[0], -k * n[1]];
    const t = kind === 'in' ? Math.min(110, (M[0] - ox - 8) / -d[0]) : Math.min(64, (M[0] - ox - 8) / -d[0], Math.abs(d[1]) > 0.01 ? ((d[1] < 0 ? M[1] - 6 : 134 - M[1]) / Math.abs(d[1])) : 64);
    o += ray([[ox + 4, M[1]], M], { w: 1.8, at: 0.25 }) + ray([M, [M[0] + d[0] * t, M[1] + d[1] * t]], { w: 1.8, at: 0.6, c: '#8a5a10' });
  }
  return o;
};
const qMirrorRays = () => svg(300, 160, bend('in', 0, 130) + bend('out', 162, 134) + T(70, 154, '거울 X', { size: 13 }) + T(230, 154, '거울 Y', { size: 13 }));
const qSpectrum = () => {
  const bars = (x, v, name) => ['빨강', '초록', '파랑'].map((k, i) => rect(x + 8 + i * 36, 112 - v[i] * 0.86, 24, v[i] * 0.86, ['#e3362a', '#1fa63f', '#2b55d8'][i], `stroke="${C.ink}" stroke-width="1"`) + T(x + 20 + i * 36, 127, k, { size: 11.5 })).join('') + line(x, 112, x + 116, 112, { w: 1.3 }) + line(x, 112, x, 18, { w: 1.3 }) + T(x + 60, 146, name, { size: 13 });
  return svg(300, 152, bars(28, [100, 100, 6], '물체 A') + bars(174, [6, 6, 100], '물체 B') + TS(2, 12, '반사하는 정도(%)', { size: 11.5 }) + TE(24, 30, '100', { size: 11.5 }) + TE(24, 116, '0', { size: 11.5 }));
};
const qPixBar = () => {
  let o = line(52, 112, 270, 112, { w: 1.3 }) + line(52, 112, 52, 18, { w: 1.3 });
  [0, 50, 100].forEach(v => { o += line(52, 112 - v * 0.86, 270, 112 - v * 0.86, { c: GRID, w: 0.9 }) + TE(46, 116 - v * 0.86, String(v), { size: 11.5 }); });
  [0, 100, 100].forEach((v, i) => { const x = 82 + i * 66; o += (v ? rect(x, 112 - v * 0.86, 32, v * 0.86, i === 1 ? '#1fa63f' : '#2b55d8', `stroke="${C.ink}" stroke-width="1"`) : '') + T(x + 16, 128, ['빨강', '초록', '파랑'][i], { size: 12 }); });
  return svg(300, 136, o + TS(4, 12, '밝기(%)', { size: 11.5 }));
};
const qEar = () => fit(300, 196, 'ear-cut', s => { const p = s.at('eardrum'); return line(p[0], p[1] + 16, p[0] - 22, 182, { w: 1 }) + halo(p[0] - 28, 194, '고막', { size: 13 }); });
const qDrum = () => fit(300, 180, 'drum-rice');
const qFork = () => fit(300, 160, 'fork-water');
// 도전: 두 색 전등과 막대의 그림자(위에서 본 모습). 그림자 자리는 직선으로 셈한다
const qShadow = () => {
  const yS = 26, yB = 108, yL = 190, Rd = [70, yL], Gn = [230, yL], Bar = [150, yB], hit = L => L[0] + (Bar[0] - L[0]) * (yL - yS) / (yL - yB);
  const lamp = ([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>`;
  let o = line(10, yS, 290, yS, { w: 2 });
  for (const L of [Rd, Gn]) { const h = hit(L); o += line(L[0], L[1], h, yS, { w: 1, dash: '5 4' }) + rect(h - 14, yS - 6, 28, 12, C.ink); }
  return svg(300, 214, o + dot(Bar[0], Bar[1], 7) + TS(162, 112, '막대', { size: 12.5 }) + lamp(Rd) + lamp(Gn) + T(Rd[0], 210, '빨간 전등', { size: 12.5 }) + T(Gn[0], 210, '초록 전등', { size: 12.5 })
    + T(hit(Gn), 14, '㉠', { size: 13 }) + T(hit(Rd), 14, '㉡', { size: 13 }) + T(150, 46, '㉢', { size: 13 }) + TS(12, 46, '흰 벽', { size: 12 }));
};
const qHalf = () => { const G = graph({ w: 300, h: 140, l: 34, r: 10, t: 24, b: 32, xm: 0.02, ym: 3, xs: 0.002, ys: 1, xl: 0.004, yl: 1, xname: '시간(초)', yname: '변위' }); return svg(300, 140, G.g + wave(G, 2, 0.008, 0.02, { c: GRN })); };
// 대단원 평가에 더한 그림
const e3In = () => { const O = [150, 128], a = P(...O, 118, 90 + 48); return svg(300, 146, mirrorBase() + normal(O[0], 16, O[1]) + ray([a, O]) + arc(...O, 34, 90, 138) + T(O[0] - 18, O[1] - 42, '48°', { size: 13 }) + TS(O[0] + 6, 24, '법선', { size: 12.5 }) + TS(a[0] - 26, a[1] - 9, '입사 광선', { size: 13 }) + TS(230, 120, '거울면', { size: 13 })); };
const e7Body = () => fit(300, 140, 'body-mirror');
const e8Walk = () => svg(300, 96, mirrorV(232, 8, 70, 1) + dot(82, 40, 9) + T(82, 24, '사람', { size: 13 }) + arrow(98, 40, 148, 40, { w: 2.2 }) + T(123, 30, '0.5 m/초', { size: 12 }) + line(10, 70, 290, 70, { w: 1 }) + TS(240, 24, '거울', { size: 13 }) + arrow(82, 82, 232, 82, { both: true }) + T(157, 94, '2 m', { size: 12 }));
const e11Road = () => svg(300, 160, crop('road-near', [0, 0, 1, 0.845], 79, 0, 169, 160));
const e14Paper = () => svg(300, 112, rect(70, 8, 160, 96, '#fff', `stroke="${C.ink}" stroke-width="1.3"`) + T(150, 72, '과학', { size: 44, w: 800, fill: '#141414' }) + TS(236, 30, '흰 종이', { size: 12.5 }) + TE(64, 70, '검은 글씨', { size: 12.5 }) + line(66, 66, 100, 62, { w: 1 }));
const e16Tank = () => fit(300, 132, 'ripple-tank', s => { const p = s.at('source'); return line(p[0] - 4, p[1] + 6, p[0] - 30, p[1] + 34, { w: 1.2 }) + halo(p[0] - 36, p[1] + 46, 'A', { size: 14 }); });

export const FIGQ = { i1Disc, i2Stand, i3Lamp, i4Tab, t1Mirror, t1Ray38, t1Water: water, t1Glass: glass, exMirror, n1Flower, n1Board, n1Points, n1Five, n1Fish, d1Lamp, d1Two, d1Turn, d1Slab,
  d2Body, d2Three, t2Two, t2Clock, n2Grid, n2Road, n2Lens, d2Ray, d2Mirror, d2Text, exLensView, d2Peri,
  t3Mix, t3Mix2, exMix, n3Two, d3Spot, n3Toys, n3Pix, d3Pix, d3Word, d3Rose, x2Cloth,
  t4Time, t4Dist, n4Dist, n4Time, exWave, exTime, d4Wave, d4Pair, t4Two, t4Low, n4Wave, d4Sound, exSound, n4Water, n4Ruler, n4Jar, d4Bottle, d4Cup,
  stepTwo, stepSum, x1Mirrors, x3Pair, x4Tank, exSee,
  qRefGraph, qCoin, qLensPair, qWalk, qEyeGrid, qMirrorRays, qSpectrum, qPixBar, qEar, qFork, qDrum, qShadow, qHalf, e3In, e7Body, e8Walk, e11Road, e14Paper, e16Tank };
