// 문항 그림. 답이 되는 이름·방향·색은 적지 않는다(기호만).
import { C, svg, txt, shot, at1, r1, INK, GRN, RED, BLU, ART, VEN, T, TS, TE, line, path, curve, rect, dot, tri, lead, flow, box, node, lab, mark, graph, arrow } from './m22-u02.figkit.js';
import { circuit, nephronPlan } from './m22-u02.figparts.js';
import { chest, capillary, cellPlan } from './m22-u02.fig-c.js';

const SOFT = C.soft;
const M = (x, y, s) => mark(x, y, s);
// 지시선 끝에 기호 동그라미
const pin = (x, y, s, p) => lead(x, y, p) + M(x, y, s);

// ── 검출 반응
const tubeRow = (list, w = 300) => svg(w, 82, list.map(([n, a, b], i) => {
  const cx = (i + 0.5) * w / list.length;
  return shot(n, cx - 14, 2, 28, b ? 44 : 56).g + T(cx, b ? 61 : 74, a, { size: 12.5, w: 800 }) + (b ? T(cx, 77, b, { size: 11.5, fill: SOFT }) : '');
}).join(''));
const t1Tubes = () => tubeRow([['one-brown', '아이오딘', '갈색 그대로'], ['one-orange', '베네딕트', '황적색'], ['one-violet', '뷰렛', '보라색'], ['one-red', '수단 Ⅲ', '변화 없음']], 262);
const n1Tubes = () => tubeRow([['one-blue', '㉠', '청람색'], ['one-pink', '㉡', '선홍색'], ['one-orange', '㉢', '황적색'], ['one-violet', '㉣', '보라색']]);

// ── 소화
const t2Where = () => {
  const X = [0, 90, 160, 230, 300].map((v, i) => [2, 92, 160, 228, 298][i]);
  let o = rect(2, 4, 296, 30, '#f2ecdc') + rect(2, 4, 296, 84, 'none', `stroke="${INK}" stroke-width="1.3"`);
  [34, 52, 70].forEach(y => { o += line(2, y, 298, y, { w: 1 }); });
  [92, 160, 228].forEach(x => { o += line(x, 4, x, 88, { w: 1 }); });
  ['영양소', '입', '위', '소장'].forEach((t, i) => { o += txt([47, 126, 194, 263][i], 24, t, { size: 13, w: 800 }); });
  [['(가)', [1, 0, 1]], ['(나)', [0, 1, 1]], ['(다)', [0, 0, 1]]].forEach(([n, v], i) => {
    const y = 48 + i * 18;
    o += txt(47, y, n, { size: 13, w: 700 }) + v.map((on, k) => on ? `<circle cx="${[126, 194, 263][k]}" cy="${y - 4.5}" r="7" fill="${INK}"/>` : '').join('');
  });
  return svg(300, 92, o);
};
const n1Organs = () => {
  const a = shot('body-digest', 80, 4, 140, 302);
  const P = (x, y, s, k) => pin(x, y, s, a.at(k));
  return svg(300, 310, a.g + P(54, 188, 'A', 'liver') + P(250, 192, 'B', 'stomach') + P(54, 214, 'C', 'gallbladder') + P(250, 226, 'D', 'pancreas') + P(250, 262, 'E', 'small'));
};
const n1Organs2 = () => {
  const a = shot('body-digest', 80, 4, 140, 242);
  return svg(300, 250, a.g + pin(252, 148, 'B', a.at('stomach')));
};
const n1Villus = () => {
  const a = shot('villus', 75, 4, 150, 242);
  return svg(300, 250, a.g + pin(250, 92, '㉠', a.at('capillary')) + pin(250, 148, '㉡', a.at('lacteal')));
};
const d1Temp = () => {
  const G = graph({ w: 300, h: 248, l: 30, t: 30, b: 34, xm: 60, ym: 10, xs: 10, ys: 2, nums: false, xname: '온도(℃)', yname: '10분 동안 생긴 엿당의 양(상댓값)' });
  const nums = [10, 20, 30, 40, 50, 60].map(v => txt(r1(G.X(v)), r1(G.Y(0) + 14), v, { size: 12 })).join('') + txt(G.X(0) - 5, G.Y(0) + 13, '0', { size: 12, anchor: 'end' });
  const pts = [[0, 0.6], [10, 2], [20, 4.2], [30, 7], [37, 9], [42, 7.4], [48, 3.6], [54, 1], [60, 0.1]];
  return svg(300, 248, G.g + nums + curve(G.pts(pts), { c: RED, w: 2.8 }) + [10, 37, 60].map(v => { const y = { 10: 2, 37: 9, 60: 0.1 }[v]; return line(G.X(v), G.Y(0), G.X(v), G.Y(y), { c: SOFT, w: 0.9, dash: '3 3' }) + dot(G.X(v), G.Y(y), 3, RED); }).join('') + T(G.X(37), G.Y(9) - 8, '37 ℃', { size: 11.5 }));
};
const d1Ph = () => {
  const G = graph({ w: 300, h: 224, l: 26, t: 30, b: 34, xm: 12, ym: 10, xs: 2, ys: 2, nums: false, xname: 'pH', yname: '작용 정도(상댓값)' });
  const nums = [2, 4, 6, 8, 10, 12].map(v => txt(r1(G.X(v)), r1(G.Y(0) + 14), v, { size: 12 })).join('') + txt(G.X(0) - 5, G.Y(0) + 13, '0', { size: 12, anchor: 'end' });
  const bell = (m, s) => Array.from({ length: 25 }, (_, i) => { const x = i / 2; return [x, 9 * Math.exp(-(((x - m) / s) ** 2))]; });
  return svg(300, 224, G.g + nums + curve(G.pts(bell(2, 1.5)), { c: INK, w: 2.6 }) + curve(G.pts(bell(8, 1.8)), { c: INK, w: 2.6, dash: '7 3' })
    + T(G.X(2), G.Y(9) - 7, '(가)', { size: 13 }) + T(G.X(8), G.Y(9) - 7, '(나)', { size: 13 }) + [2, 8].map(x => line(G.X(x), G.Y(0), G.X(x), G.Y(9), { c: SOFT, w: 0.9, dash: '3 3' })).join(''));
};
const d1Duct = () => {
  const a = shot('bile-duct', 6, 20, 288, 262);
  const [bx, by] = a.at('block');
  return svg(300, 310, a.g + lab(30, 14, '간', a.at('liver'), 'm', { size: 13 }) + lab(34, 212, '쓸개', a.at('gallbladder'), 'm', { size: 13 }) + lab(276, 142, '이자', a.at('pancreas'), 'm', { size: 13 }) + lab(110, 302, '소장', a.at('intestine'), 'm', { size: 13 })
    + line(bx - 8, by - 6, bx + 8, by + 6, { c: RED, w: 4 }) + line(bx - 8, by + 6, bx + 8, by - 6, { c: RED, w: 4 }) + lead(204, by - 12, [bx + 8, by - 1]) + M(208, by - 14, '㉠'));
};
const routeBox = (x, y, w, t) => node(x, y, w, 34, t, { fill: '#fff', size: 13 });
const d1Route = () => {
  const v = shot('villus', 0, 17, 76, 141);
  const row = (y, sym, mid, mw, from) => path([from, [82, y + 17], [86, y + 17]], { w: 1.4 }) + flow([[82, y + 17], [98, y + 17]], { w: 1.6, head: 8 }) + routeBox(100, y, 46, sym)
    + flow([[148, y + 17], [164, y + 17]], { w: 1.6, head: 8 }) + routeBox(166, y, mw, mid) + flow([[168 + mw, y + 17], [184 + mw, y + 17]], { w: 1.6, head: 8 }) + routeBox(186 + mw, y, 48, '심장');
  return svg(300, 160, v.g + row(26, '㉠', '간', 40, v.at('capillary')) + row(102, '㉡', '림프관', 60, v.at('lacteal')) + T(38, 12, '융털', { size: 12.5 }));
};
const d1Surface = () => {
  const a = shot('tube-smooth', 6, 4, 138, 92), b = shot('tube-folds', 156, 4, 138, 92);
  return svg(300, 120, a.g + b.g + T(75, 114, '(가)', { size: 14, w: 800 }) + T(225, 114, '(나)', { size: 14, w: 800 }));
};

// ── 순환
const t3Speed = () => {
  const X = v => 26 + v * 56, Y = v => 72 - v * 5;
  const pts = [[0, 9.4], [0.55, 8.6], [1, 4.6], [1.5, 1.6], [2, 3.4], [2.45, 5], [3, 5.4]].map(([u, v]) => [X(u), Y(v)]);
  let o = line(X(0), 74, X(3) + 6, 74, { w: 1.3 }) + tri(X(3) + 12, 74, 1, 0, 8, 4, INK) + line(X(0), 74, X(0), 18, { w: 1.3 }) + tri(X(0), 12, 0, -1, 8, 4, INK) + TS(X(0) + 6, 13, '혈액의 속도', { size: 12 });
  [1, 2].forEach(i => { o += line(X(i), 24, X(i), 74, { c: C.line, dash: '4 3' }); });
  ['㉠', '㉡', '㉢'].forEach((t, i) => { o += T(X(i + 0.5), 91, t, { size: 14, w: 800 }); });
  return svg(212, 96, o + curve(pts, { w: 2.6 }));
};
const t4Circ = () => circuit({ w: 300, h: 156, chambers: true, lung: '㉠', body: '㉡', marks: { heart: '㉢' } }).replace('viewBox="0 0 300 156"', 'viewBox="40 0 220 156"');
const n2Tube = () => {
  const a = shot('blood-tube', 100, 4, 100, 152);
  return svg(300, 160, a.g + lead(204, a.at('top')[1], a.at('top')) + TS(208, a.at('top')[1] + 5, '(가)', { size: 14, w: 800 }));
};
const n2Cells = () => {
  const a = shot('cells-three', 6, 2, 288, 104);
  const [ax] = a.at('a'), [bx] = a.at('b'), [cx] = a.at('c');
  return svg(300, 130, a.g + T(ax, 124, '㉠', { size: 14, w: 800 }) + T(bx, 124, '㉡', { size: 14, w: 800 }) + T(cx + 4, 124, '㉢', { size: 14, w: 800 }));
};
const n2Heart = () => {
  const a = shot('heart-plain', 44, 2, 192, 216);
  const P = (k, s) => { const [x, y] = a.at(k); return M(x, y, s); };
  return svg(280, 220, a.g + P('ra', 'A') + P('la', 'B') + P('rv', 'C') + P('lv', 'D'));
};
const n2Press = () => {
  const X = v => 36 + v * 82, Y = v => 128 - v * 0.82;
  const top = [], n = 70;
  for (let i = 0; i <= n; i++) {
    const u = i / n * 3;
    const base = u < 1 ? 100 - 8 * u : u < 1.7 ? 92 - 72 * ((u - 1) / 0.7) ** 0.8 : u < 2 ? 20 - 10 * ((u - 1.7) / 0.3) : 10 - 6 * (u - 2);
    const amp = u < 1 ? 18 - 8 * u : u < 1.4 ? 10 * (1.4 - u) / 0.4 : 0;
    top.push([X(u), Y(base + amp * Math.sin(u * 30))]);
  }
  let o = line(X(0), 128, X(3) + 6, 128, { w: 1.3 }) + tri(X(3) + 12, 128, 1, 0, 8, 4, INK) + line(X(0), 128, X(0), 18, { w: 1.3 }) + tri(X(0), 12, 0, -1, 8, 4, INK) + TS(X(0) + 6, 14, '혈압', { size: 12 });
  [1, 2].forEach(i => { o += line(X(i), 24, X(i), 128, { c: C.line, dash: '4 3' }); });
  ['A', 'B', 'C'].forEach((t, i) => { o += T(X(i + 0.5), 146, t, { size: 14, w: 800 }); });
  return svg(300, 160, o + path(top, { c: RED, w: 2.2 }) + TE(X(3), 156, '혈관', { size: 11.5 }));
};
const n2Lung = () => circuit({ w: 300, h: 240, lung: '폐', body: '온몸', arrows: false });
const n2Circ = () => circuit({ w: 300, h: 240, lung: '폐', body: '온몸', names: { pa: '㉠', pv: '㉡', ao: '㉢', vc: '㉣' } });
const n2Rbc = () => {
  const a = shot('rbc', 20, 2, 260, 106);
  return svg(300, 130, a.g + T(a.at('top')[0], 124, '겉모양', { size: 12.5 }) + T(a.at('cut')[0], 124, '자른 면', { size: 12.5 }));
};
const d2Valve = () => {
  const a = shot('heart-plain-sys', 24, 26, 232, 248);
  const P = (k, dx = 0, dy = 0) => { const [x, y] = a.at(k); return [x + dx, y + dy]; };
  const A = pts => flow(pts, { c: INK, w: 6, head: 14 }) + flow(pts, { c: '#fff', w: 3, head: 10 });
  return svg(280, 308, a.g + A([P('rv', 8, 6), P('paTrunk', 0, 4)]) + A([P('lv', 2, -4), P('ao', -2, 80)])
    + lab(48, 18, '동맥 쪽 판막', P('semiL', -2, -2), 'm', { size: 12.5 }) + lead(70, 288, P('valveL', 0, 2)) + TS(14, 302, '심방과 심실 사이 판막', { size: 12.5 }));
};
const d2Area = () => {
  const X = v => 28 + v * 86, o = [];
  const area = [[X(0), 122], [X(0.55), 120], [X(1), 112], [X(1.5), 40], [X(2), 110], [X(2.45), 117], [X(3), 119]];
  const speed = [[X(0), 38], [X(0.55), 46], [X(1), 92], [X(1.5), 128], [X(2), 108], [X(2.45), 88], [X(3), 84]];
  o.push(line(X(0), 134, X(3) + 6, 134, { w: 1.3 }), tri(X(3) + 12, 134, 1, 0, 8, 4, INK), line(X(0), 134, X(0), 18, { w: 1.3 }), tri(X(0), 12, 0, -1, 8, 4, INK), TS(X(0) + 6, 13, '크기', { size: 12 }));
  [1, 2].forEach(i => o.push(line(X(i), 22, X(i), 134, { c: C.line, dash: '4 3' })));
  ['(가)', '(나)', '(다)'].forEach((t, i) => o.push(T(X(i + 0.5), 152, t, { size: 13.5, w: 800 })));
  o.push(curve(area, { w: 2.6 }), curve(speed, { w: 2.6, dash: '7 3' }), TS(X(1.7), 34, '총 단면적', { size: 12 }), TS(X(0.05), 32, '혈액의 속도', { size: 12 }));
  return svg(300, 160, o.join(''));
};
const d2Arm = () => {
  const a = shot('arm-inject', 4, 4, 292, 134);
  return svg(300, 160, a.g + lab(72, 152, '정맥', a.at('vein'), 'm', { size: 13 }) + lab(232, 152, '주사기', a.at('syringe'), 'm', { size: 13 }));
};
const d2Circ = () => circuit({ w: 300, h: 372, lung: '폐', body: '(라)', names: { pv: '(가)', vc: '(나)', ao: '(다)' } });
const d2Tie = () => {
  const a = shot('arm-tie', 4, 40, 292, 110);
  return svg(300, 202, a.g + lab(a.at('band')[0], 20, '묶은 끈', a.at('band'), 'm', { size: 13 }) + lab(a.at('vein')[0] + 30, 184, '부푼 정맥', a.at('vein'), 'm', { size: 13 }) + lab(a.at('hand')[0] - 12, 20, '손', a.at('hand'), 'm', { size: 13 }));
};

// ── 호흡
const t5Press = () => {
  const X = v => 44 + v * 118, Y = v => 52 - v * 28;
  const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 20; return [X(u), Y(-Math.sin(u * Math.PI))]; });
  let o = line(X(0), 52, X(2) + 10, 52, { w: 1.3 }) + tri(X(2) + 16, 52, 1, 0, 8, 4, INK) + line(X(0), 90, X(0), 16, { w: 1.3 }) + tri(X(0), 10, 0, -1, 8, 4, INK);
  o += TS(X(0) + 6, 13, '폐 속 압력 − 대기압', { size: 12 }) + TE(X(0) - 5, 56, '0', { size: 12 }) + TE(X(0) - 5, 30, '+', { size: 14 }) + TE(X(0) - 5, 84, '−', { size: 14 }) + TE(X(2) + 14, 68, '시간', { size: 12 });
  o += line(X(1), 20, X(1), 88, { c: SOFT, dash: '4 3' }) + T(X(0.5), 101, '(가)', { size: 13, w: 800 }) + T(X(1.5), 101, '(나)', { size: 13, w: 800 });
  return svg(300, 105, o + curve(pts, { w: 2.8 }));
};
const air = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#eef5fa" stroke="#8c2f27" stroke-width="1.5"/>`;
const t6Gas = () => svg(300, 110, air(150, 29, 27) + T(150, 28, '폐포', { size: 13, w: 800 })
  + capillary(20, 76, 260, 30, { from: '#d9d4d0', to: '#d9d4d0', id: 't6' })
  + flow([[128, 44], [128, 94]], { w: 3.2, head: 11 }) + TE(120, 70, '㉠', { size: 15, w: 800 }) + flow([[172, 94], [172, 44]], { w: 3.2, head: 11, dash: '6 3' }) + TS(180, 70, '㉡', { size: 15, w: 800 })
  + TS(24, 72, '모세 혈관', { size: 12 }));
const n3Resp = () => {
  const a = shot('resp', 50, 2, 150, 304);
  return svg(260, 308, a.g + lead(228, a.at('diaphragm')[1] + 20, a.at('diaphragm')) + M(232, a.at('diaphragm')[1] + 22, '㉠'));
};
const n3Chest = () => svg(260, 246, `<g transform="translate(30 6) scale(1.6)">${chest(0, 0, true)}${chest(0, 0, false, { dash: true, fill: false })}</g>`
  + line(40, 232, 66, 232, { c: SOFT, w: 1.8, dash: '5 4' }) + TS(72, 236, '처음', { size: 12 }) + line(140, 232, 166, 232, { w: 2 }) + TS(172, 236, '들숨 때', { size: 12 }));
const n3Model = () => {
  const a = shot('lungmodel-0', 108, 2, 84, 136);
  const [hx, hy] = a.at('handle');
  return svg(300, 140, a.g + flow([[hx + 30, hy - 26], [hx + 30, hy + 2]], { c: RED, w: 4, head: 13 }) + lab(96, 130, '손잡이', a.at('handle'), 'l', { size: 12.5 }) + lab(96, 90, '풍선', a.at('balloonL'), 'l', { size: 12.5 }) + lab(206, 30, '유리관', a.at('tube'), 'r', { size: 12.5 }));
};
const n3Lime = () => {
  const a = shot('one-clear', 70, 0, 40, 100), b = shot('one-milk', 190, 0, 40, 100);
  return svg(300, 120, a.g + b.g + T(90, 115, '(가) 맑다', { size: 13.5, w: 800 }) + T(210, 115, '(나) 뿌옇게 흐리다', { size: 13.5, w: 800 }));
};
const n3Tissue = () => svg(300, 160,
  capillary(16, 14, 268, 42, { from: '#d9d4d0', to: '#d9d4d0', id: 'n3t' }) + TS(30, 40, '모세 혈관', { size: 12 })
  + [0, 1, 2].map(i => box(46 + i * 72, 104, 66, 44, '#fbeacb', { r: 10 }) + `<circle cx="${96 + i * 72}" cy="134" r="7" fill="#c9a0c8" stroke="#6d4a70"/>`).join('') + T(150, 158, '조직 세포', { size: 12 })
  + flow([[134, 34], [134, 120]], { w: 3.2, head: 11 }) + TE(126, 86, '㉠', { size: 15, w: 800 }) + flow([[190, 120], [190, 34]], { w: 3.2, head: 11, dash: '6 3' }) + TS(198, 86, '㉡', { size: 15, w: 800 }));
const d3Vol = () => {
  const G = graph({ w: 300, h: 224, l: 28, t: 30, b: 34, xm: 10, ym: 10, xs: 2, ys: 2, nums: false, grid: false, xname: '시간', yname: '폐의 부피' });
  const pts = Array.from({ length: 33 }, (_, i) => { const u = i / 4; return [u, 2.5 + 5.5 * (1 - Math.cos(u / 8 * 2 * Math.PI)) / 2]; });
  return svg(300, 224, G.g + curve(G.pts(pts), { c: INK, w: 2.8 }) + line(G.X(4), G.Y(0), G.X(4), G.Y(9), { c: SOFT, dash: '4 3' }) + line(G.X(8), G.Y(0), G.X(8), G.Y(9), { c: SOFT, dash: '4 3' })
    + T(G.X(2), G.Y(0) - 8, 'A', { size: 14, w: 800 }) + T(G.X(6), G.Y(0) - 8, 'B', { size: 14, w: 800 }));
};
const d3Model = () => {
  const k = 160 / 6.095, ground = 166;
  const H = { 'lungmodel-0': 5.381, 'lungmodel-down': 6.095, 'lungmodel-up': 4.986 };
  return svg(300, 196, ['lungmodel-0', 'lungmodel-down', 'lungmodel-up'].map((n, i) => {
    const h = H[n] * k, w = 3.2 * k, cx = 50 + i * 100;
    return shot(n, cx - w / 2, ground - (n === 'lungmodel-0' ? 1.1494 : n === 'lungmodel-down' ? 1.0147 : 1.2405) * h, w, h).g + T(cx, 190, ['(가)', '(나)', '(다)'][i], { size: 13.5, w: 800 });
  }).join(''));
};
const gasPair = (y, a, b) => flow([[118, y[0]], [118, y[1]]], { w: 3.2, head: 11 }) + TE(110, (y[0] + y[1]) / 2 + 5, a, { size: 15, w: 800 }) + flow([[182, y[1]], [182, y[0]]], { w: 3.2, head: 11, dash: '6 3' }) + TS(190, (y[0] + y[1]) / 2 + 5, b, { size: 15, w: 800 });
const d3Exch = () => svg(300, 310,
  air(150, 58, 52) + T(150, 42, '폐포', { size: 13, w: 800 }) + capillary(20, 120, 260, 34, { from: '#d9d4d0', to: '#d9d4d0', id: 'd3a' }) + TS(24, 112, '모세 혈관', { size: 12 }) + gasPair([74, 136], 'A', 'B')
  + line(6, 166, 294, 166, { c: C.line, dash: '4 3' })
  + capillary(20, 182, 260, 34, { from: '#d9d4d0', to: '#d9d4d0', id: 'd3b' }) + TS(24, 232, '모세 혈관', { size: 12 })
  + [0, 1, 2].map(i => box(46 + i * 72, 250, 66, 42, '#fbeacb', { r: 10 }) + `<circle cx="${96 + i * 72}" cy="278" r="7" fill="#c9a0c8" stroke="#6d4a70"/>`).join('') + T(150, 306, '조직 세포', { size: 12 }) + gasPair([200, 266], 'C', 'D'));
const d3Part = () => svg(300, 112,
  capillary(20, 24, 260, 34, { from: '#d9d4d0', to: '#d9d4d0', id: 'd3p' })
  + flow([[96, 12], [204, 12]], { w: 2.4, head: 10 }) + T(56, 17, '㉠', { size: 15, w: 800 }) + T(244, 17, '㉡', { size: 15, w: 800 })
  + box(88, 72, 124, 34, '#f4efe2', { dash: '5 4' }) + T(150, 94, '어느 부분?', { size: 13, w: 800 }));
const d3Btb = () => {
  const a = shot('btb-blow', 6, 2, 176, 184);
  return svg(300, 190, a.g + lab(196, 172, '파란색 BTB 용액', a.at('liquid'), 'r', { size: 12.5 }));
};

// 도전: 폐의 부피와 압력을 한 시간 축에
const x2Breath = () => {
  const X = v => 46 + v * 116;
  const axis = (y0, top) => line(X(0), y0, X(2) + 8, y0, { w: 1.3 }) + tri(X(2) + 14, y0, 1, 0, 8, 4, INK) + line(X(0), y0 + (top ? 0 : 38), X(0), y0 - (top ? 70 : 38), { w: 1.3 }) + tri(X(0), y0 - (top ? 76 : 44), 0, -1, 8, 4, INK);
  const u = Array.from({ length: 41 }, (_, i) => i / 20);
  const vol = u.map(t => [X(t), 80 - 14 - 44 * (1 - Math.cos(t * Math.PI)) / 2]);
  const pre = u.map(t => [X(t), 160 + 30 * Math.sin(t * Math.PI)]);
  return svg(300, 222, axis(80, true) + axis(160, false) + TS(X(0) + 6, 10, '폐의 부피', { size: 12 }) + TS(X(0) + 6, 112, '폐 속 압력 − 대기압', { size: 12 })
    + TE(X(0) - 5, 164, '0', { size: 12 }) + TE(X(0) - 5, 134, '+', { size: 14 }) + TE(X(0) - 5, 194, '−', { size: 14 }) + TE(X(2) + 14, 176, '시간', { size: 12 })
    + line(X(1), 18, X(1), 196, { c: SOFT, dash: '4 3' }) + curve(vol, { w: 2.8 }) + curve(pre, { w: 2.8 }) + T(X(0.5), 214, '(가)', { size: 13, w: 800 }) + T(X(1.5), 214, '(나)', { size: 13, w: 800 }));
};

// ── 배설과 세포호흡
const n4Urinary = () => {
  const a = shot('body-urine', 90, 2, 120, 176);
  return svg(300, 180, a.g + pin(62, 58, 'A', a.at('kidney')) + pin(240, 98, 'B', a.at('ureter')) + pin(240, 130, 'C', a.at('bladder')) + pin(240, 162, 'D', a.at('urethra')));
};
const chain = (list, x, y, w, gap, dir) => list.map((t, i) => node(x, y + i * gap, w, 28, t, { fill: '#fff', size: 12.5 }) + (i < list.length - 1 ? flow([[x + w / 2, y + i * gap + 28], [x + w / 2, y + (i + 1) * gap]], { w: 1.6, head: 8 }) : '')).join('');
const n4Waste = () => svg(300, 202, chain(['단백질 분해', '암모니아'], 20, 30, 110, 56) + flow([[130, 100], [168, 100]], { w: 1.6, head: 8 }) + box(170, 82, 60, 36, '#fff', { dash: '5 4', sw: 1.6 }) + txt(200, 105, '㉠', { size: 16, w: 800 })
  + flow([[232, 100], [252, 100]], { w: 1.6, head: 8 }) + node(254, 86, 44, 28, '요소', { size: 12.5 }) + flow([[276, 116], [276, 146]], { w: 1.6, head: 8 }) + node(232, 148, 66, 28, '콩팥', { size: 12.5 }) + flow([[230, 162], [200, 162]], { w: 1.6, head: 8 }) + node(146, 148, 52, 28, '오줌', { size: 12.5 }));
const n4Neph = () => {
  const a = shot('nephron', 22, 8, 244, 232);
  const P = (x, y, s, k) => pin(x, y, s, a.at(k));
  const lbl = (x, y, s, k) => lead(x, y, a.at(k)) + T(x, y + 5, s, { size: 13.5, w: 800 });
  return svg(300, 248, a.g + lbl(34, 130, '(가)', 'capsule') + lbl(190, 14, '(나)', 'tubule') + lbl(120, 228, '(다)', 'peri') + lbl(281, 112, '(라)', 'duct'));
};
const n4Graph = () => {
  const groups = [['㉠', [8, 0, 0]], ['㉡', [0.1, 0.1, 0]], ['㉢', [0.03, 0.03, 2]]];
  const Y = v => v <= 0.2 ? 188 - v * 420 : v <= 2 ? 188 - 84 - (v - 0.2) * 24 : 188 - 127 - (v - 2) * 4;
  const fills = ['#cfc6b4', '#fff', '#5b544a'];
  let o = line(34, 188, 298, 188, { w: 1.3 }) + line(34, 188, 34, 26, { w: 1.3 }) + TS(4, 14, '양(g/100 mL)', { size: 11.5 });
  o += path([[29, 92], [39, 86]], { w: 1.2 }) + path([[29, 98], [39, 92]], { w: 1.2 });
  groups.forEach(([n, vs], g) => {
    const x0 = 42 + g * 88;
    vs.forEach((v, i) => {
      const x = x0 + i * 27, top = Y(v);
      o += rect(x, top, 20, 188 - top, fills[i], `stroke="${INK}" stroke-width="1.2"`) + T(x + 10, top - 4, String(v), { size: 11.5 });
    });
    o += txt(x0 + 37, 205, n, { size: 14, w: 800 });
  });
  ['혈장', '원뇨', '오줌'].forEach((t, i) => { o += rect(68 + i * 70, 212, 12, 10, fills[i], `stroke="${INK}"`) + TS(84 + i * 70, 222, t, { size: 12 }); });
  return svg(300, 225, o);
};
const n4Cell = () => svg(300, 202, cellPlan({ w: 300, h: 202, a: '㉠', b: '㉡', uses: false, cx: 130 }).o + flow([[130, 164], [130, 182]], { c: RED, w: 4, head: 12 }) + TS(140, 184, '에너지', { size: 12.5, fill: RED, w: 800 }));
// 기관계 물질 이동(이름 대신 A~D)
const bodyMap = (w, h, [dig, cir, res, exc]) => {
  const big = (x, y, s, t) => box(x, y, 74, 44, '#fbf8ef', { sw: 1.6 }) + txt(x + 37, y + 28, s, { size: 17, w: 800 });
  const a = pts => flow(pts, { w: 1.8, head: 9 });
  const cy = h - 34;
  let o = big(14, 92, dig) + big(113, 92, cir) + big(212, 46, res) + big(212, 168, exc);
  o += box(78, cy - 4, 144, 34, '#fdf0d8') + txt(150, cy + 18, '조직 세포', { size: 13, w: 800 });
  o += a([[51, 40], [51, 90]]) + TS(58, 56, '음식물', { size: 12 }) + a([[90, 114], [111, 114]]) + T(100, 82, '영양소', { size: 12 });
  o += a([[240, 6], [240, 44]]) + TE(234, 22, '산소', { size: 12 }) + a([[262, 44], [262, 6]]) + TS(266, 16, '이산화', { size: 12 }) + TS(266, 30, '탄소', { size: 12 });
  o += a([[210, 58], [174, 92]]) + TE(188, 66, '산소', { size: 12 }) + a([[184, 100], [214, 84]]) + TS(204, 106, '이산화 탄소', { size: 12 });
  o += a([[188, 130], [230, 166]]) + TS(214, 142, '요소·물', { size: 12 }) + a([[250, 214], [250, 238]]) + TS(256, 232, '오줌', { size: 12 });
  o += a([[132, 138], [132, cy - 6]]) + TE(126, (138 + cy) / 2, '영양소', { size: 12 }) + TE(126, (138 + cy) / 2 + 15, '산소', { size: 12 });
  o += a([[168, cy - 6], [168, 138]]) + TS(174, (138 + cy) / 2 + 12, '이산화 탄소', { size: 12 }) + TS(174, (138 + cy) / 2 + 27, '노폐물', { size: 12 });
  return svg(w, h, o);
};
const n4Sys = () => bodyMap(300, 280, ['A', 'C', 'B', 'D']);
const d4Map = () => bodyMap(300, 310, ['A', 'B', 'C', 'D']);
const d4Flow = () => svg(300, 182,
  node(8, 14, 110, 42, ['원뇨', '하루 180 L'], { size: 13 }) + flow([[118, 35], [164, 35]], { w: 2, head: 10 }) + node(166, 14, 126, 42, '세뇨관·집합관', { size: 13, fill: '#fbeec6' })
  + flow([[229, 58], [229, 118]], { w: 2, head: 10 }) + node(166, 120, 126, 42, ['오줌', '하루 1.5 L'], { size: 13 })
  + flow([[166, 52], [112, 112]], { w: 2, head: 10, dash: '6 3' }) + node(8, 114, 104, 42, ['재흡수', '하루 ? L'], { size: 13, fill: '#eef5ea' }));
const d4Beans = () => {
  const a = shot('beans', 4, 2, 292, 150);
  return svg(300, 182, a.g + T(a.at('germ')[0], 168, '싹 튼 콩', { size: 12.5, w: 800 }) + T(a.at('boiled')[0], 168, '삶은 콩', { size: 12.5, w: 800 }) + T(a.at('lime1')[0], 168, '석회수', { size: 12.5, w: 800 }) + T(a.at('lime2')[0] - 6, 168, '석회수', { size: 12.5, w: 800 }));
};
const d4Waste = () => {
  const nd = (x, y, w, t, o = {}) => node(x, y, w, 30, t, { size: 12.5, ...o });
  const a = pts => flow(pts, { w: 1.6, head: 8 });
  return svg(300, 279,
    nd(6, 124, 52, '세포', { fill: '#fdf0d8' })
    + path([[58, 134], [72, 134], [72, 41], [80, 41]], { w: 1.6 }) + a([[72, 41], [88, 41]]) + a([[58, 139], [88, 139]]) + path([[58, 144], [72, 144], [72, 225]], { w: 1.6 }) + a([[72, 225], [88, 225]])
    + nd(90, 26, 38, '㉠') + a([[130, 41], [228, 41]]) + nd(230, 26, 64, '폐')
    + nd(90, 124, 38, '㉡') + a([[130, 139], [146, 139]]) + nd(148, 124, 36, '간') + a([[186, 139], [198, 139]]) + nd(200, 124, 40, '요소') + a([[242, 139], [252, 139]]) + nd(254, 124, 42, '콩팥')
    + nd(90, 210, 38, '㉢') + a([[130, 219], [228, 191]]) + nd(230, 176, 64, '콩팥') + a([[130, 225], [228, 225]]) + nd(230, 210, 64, '폐') + a([[130, 231], [228, 259]]) + nd(230, 244, 64, '피부'));
};

// ── 평가
const e1Organs = () => {
  const a = shot('body-digest', 80, 4, 140, 302);
  const L = (x, y, s, k) => lead(x, y, a.at(k)) + T(x + (x < 150 ? -16 : 16), y + 5, s, { size: 13.5, w: 800 });
  return svg(300, 310, a.g + L(72, 40, '(가)', 'mouth') + L(234, 182, '(나)', 'stomach') + L(234, 260, '(다)', 'small') + L(70, 250, '(라)', 'large'));
};
const e3Villus = () => {
  const a = shot('villus', 66, 6, 168, 298);
  return svg(300, 310, a.g + pin(262, 114, '㉠', a.at('capillary')) + pin(262, 182, '㉡', a.at('lacteal')));
};
const e2Amount = () => {
  const G = graph({ w: 300, h: 310, l: 26, t: 30, b: 46, xm: 8, ym: 10, xs: 2, ys: 2, nums: false, grid: false, xname: '소화관', yname: '남아 있는 영양소의 양' });
  const stop = [[1, '입'], [3, '식도'], [5, '위'], [7, '소장']];
  const c = (p, o) => curve(G.pts(p), { w: 2.8, ...o });
  return svg(300, 310, G.g + [2, 4, 6].map(x => line(G.X(x), G.Y(0), G.X(x), G.Y(10), { c: C.line, dash: '4 3' })).join('')
    + stop.map(([x, t]) => txt(r1(G.X(x)), r1(G.Y(0) + 16), t, { size: 12.5, w: 700 })).join('')
    + c([[0, 9.4], [0.5, 9.3], [1.5, 7.4], [2, 7], [3.5, 7], [6, 6.8], [6.8, 2.6], [8, 0.1]], {})
    + c([[0, 8.4], [2, 8.4], [4, 8.3], [4.8, 6.8], [6, 5.6], [6.8, 2], [8, 0.1]], { dash: '8 4' })
    + c([[0, 6], [3, 6], [6, 6], [6.6, 4], [7.3, 1.2], [8, 0.1]], { dash: '2 4' })
    + T(G.X(1.9), G.Y(7) + 16, 'A', { size: 14, w: 800 }) + T(G.X(4.3), G.Y(8.3) - 8, 'B', { size: 14, w: 800 }) + T(G.X(3), G.Y(6) + 16, 'C', { size: 14, w: 800 }));
};
const e4Cell = () => {
  const a = shot('rbc', 30, 6, 240, 102);
  return svg(300, 130, a.g + T(a.at('top')[0], 124, '(가) 겉모양', { size: 12.5, w: 800 }) + T(a.at('cut')[0], 124, '(가) 자른 면', { size: 12.5, w: 800 }));
};
const e5Heart = () => {
  const a = shot('heart-plain', 24, 26, 232, 262);
  const [x, y] = a.at('rv');
  return svg(280, 308, a.g + M(x, y, 'A'));
};
const e6Circ = () => circuit({ w: 300, h: 336, lung: '폐', body: '온몸', arrows: false, marks: { rv: '(가)' } });
const e7Alv = () => svg(300, 248, air(150, 82, 74) + T(150, 66, '폐포', { size: 14, w: 800 })
  + capillary(14, 160, 272, 46, { from: '#d9d4d0', to: '#d9d4d0', id: 'e7' }) + rbcsMono(46, 183, 8, 30)
  + flow([[18, 226], [78, 226]], { w: 2.4, head: 10 }) + T(30, 244, '㉠', { size: 15, w: 800 }) + flow([[222, 226], [282, 226]], { w: 2.4, head: 10 }) + T(270, 244, '㉡', { size: 15, w: 800 }) + T(150, 230, '혈액이 흐르는 방향', { size: 12 }));
function rbcsMono(x, y, n, gap) { return Array.from({ length: n }, (_, i) => `<ellipse cx="${x + i * gap}" cy="${y}" rx="9" ry="7" fill="#fff" stroke="${INK}" stroke-width="1.1"/><ellipse cx="${x + i * gap}" cy="${y}" rx="3.5" ry="2.5" fill="none" stroke="${INK}"/>`).join(''); }
const e8Model = () => {
  const k = 160 / 6.095, ground = 166, w = 3.2 * k;
  const one = (n, c, hh, cx) => shot(n, cx - w / 2, ground - c * hh * k, w, hh * k).g;
  return svg(300, 196, one('lungmodel-0', 1.1494, 5.381, 70) + one('lungmodel-down', 1.0147, 6.095, 230) + flow([[126, 90], [174, 90]], { c: GRN, w: 4, head: 14 }) + T(70, 190, '(가)', { size: 13.5, w: 800 }) + T(230, 190, '(나)', { size: 13.5, w: 800 }));
};
const e9Waste = () => svg(300, 279,
  node(20, 18, 110, 32, '단백질 분해', { size: 13 }) + flow([[75, 50], [75, 74]], { w: 1.8, head: 9 }) + node(20, 76, 110, 32, '암모니아', { size: 13 }) + flow([[130, 92], [172, 92]], { w: 1.8, head: 9 })
  + box(174, 72, 100, 40, '#fff', { dash: '5 4', sw: 1.6 }) + txt(224, 98, '㉠', { size: 17, w: 800 }) + flow([[224, 112], [224, 138]], { w: 1.8, head: 9 }) + node(174, 140, 100, 32, '요소', { size: 13 })
  + flow([[224, 172], [224, 198]], { w: 1.8, head: 9 }) + node(174, 200, 100, 32, '콩팥', { size: 13 }) + flow([[172, 216], [134, 216]], { w: 1.8, head: 9 }) + node(20, 200, 112, 32, '방광', { size: 13 }) + flow([[76, 232], [76, 254]], { w: 1.8, head: 9 }) + T(76, 272, '몸 밖으로', { size: 12.5 }));
const e10Neph = () => nephronPlan({ w: 300, h: 248, step: ['(가)', '(나)', '(다)'] });
const x1Clamp = () => {
  const a = shot('lungmodel-clamp', 90, 2, 120, 232);
  const [hx, hy] = a.at('handle');
  return svg(300, 245, a.g + lab(62, 110, '㉠', a.at('balloonL'), 'l', { size: 16 }) + lab(62, 68, '집게', a.at('clamp'), 'l', { size: 12.5 }) + flow([[hx - 40, hy - 30], [hx - 40, hy + 6]], { c: RED, w: 4.5, head: 14 }) + TE(hx - 55, hy - 8, '당긴다', { size: 12.5, fill: RED })
    + lab(236, 120, '풍선', a.at('balloon'), 'r', { size: 12.5 }) + lab(236, 210, '고무막', a.at('membrane'), 'r', { size: 12.5 }));
};

export const FIGQ = { t1Tubes, t2Where, n1Tubes, n1Organs, n1Organs2, n1Villus, d1Temp, d1Ph, d1Duct, d1Route, d1Surface, t3Speed, t4Circ, n2Tube, n2Cells, n2Heart, n2Press, n2Lung, n2Circ, n2Rbc, d2Valve, d2Area, d2Arm, d2Circ, d2Tie, t5Press, t6Gas, n3Resp, n3Chest, n3Model, n3Lime, n3Tissue, d3Vol, d3Model, d3Exch, d3Part, d3Btb, n4Urinary, n4Waste, n4Neph, n4Graph, n4Cell, n4Sys, d4Flow, d4Map, d4Beans, d4Waste, e1Organs, e3Villus, e2Amount, e4Cell, e5Heart, e6Circ, e7Alv, e8Model, e9Waste, e10Neph, x1Clamp, x2Breath };
