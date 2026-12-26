// 중3-2 3단원 「재해·재난과 안전」 탐구·유형·문제 그림. 사물·장면은 3D 그림 위에 기호·화살표만, 그래프·지도는 SVG.
import { C, svg, txt } from '../../textbook/figures.js';
import { r1, G, GREY, GRID, L, LS, LE, img, line, rect, dot, arrow, lead, chip, path, compass, wind, windArea, place, goArrow } from './m32-u03.kit.js';

const card = (x, y, w, h) => rect(x, y, w, h, '#fbf9f4', `rx="7" stroke="${GRID}" stroke-width="1"`);
// 칸마다 3D 그림 하나와 기호
const cell = (name, mark, x, y, w, h, { pad = 4, top = 0 } = {}) => card(x, y, w, h) + img(name, x + pad, y + pad + top, w - pad * 2, h - pad * 2 - top).g + chip(x + 15, y + 13, mark);

// ── 그래프 틀
const graph = ({ x0, y0, w, h, xm, ym, xs, ys, xname, yname, xf = v => v, yf = v => v, xticks }) => {
  const X = v => x0 + v / xm * w, Y = v => y0 - v / ym * h;
  let g = '';
  for (let v = ys; v <= ym + 1e-9; v += ys) g += line(x0, Y(v), x0 + w, Y(v), { c: GRID, w: 0.8 });
  g += arrow(x0, y0, x0 + w + 14, y0, { w: 1.3 }) + arrow(x0, y0, x0, y0 - h - 14, { w: 1.3 });
  for (let v = 0; v <= ym + 1e-9; v += ys) g += LE(x0 - 5, Y(v) + 4, yf(+v.toFixed(3)), { size: 11.5, w: 600 }) + (v ? line(x0 - 3, Y(v), x0, Y(v)) : '');
  for (const v of xticks || Array.from({ length: Math.round(xm / xs) }, (_, i) => (i + 1) * xs)) g += line(X(v), y0, X(v), y0 + 3) + L(X(v), y0 + 15, xf(+v.toFixed(3)), { size: 11.5, w: 600 });
  g += LS(2, y0 - h - 18, yname, { size: 12 }) + LE(x0 + w + 18, y0 + 31, xname, { size: 12 });
  return { g, X, Y };
};
const pulse = (gr, t, f, { c = C.ink, fill = 'none', dash = '', w = 2.4 } = {}) => path([[gr.X(0), gr.Y(0)], [gr.X(t / 2), gr.Y(f)], [gr.X(t), gr.Y(0)]], { c, fill, dash, w });

// ── 탐구 활동
const i1Work = () => {
  const a = img('data-desk', 14, 4, 272, 172), s = a.at('screen');
  return svg(300, 178, a.g + lead(s[0] - 20, s[1] + 12, 62, 26) + LE(58, 30, '표', { size: 13 }) + lead(s[0] + 18, s[1] + 4, 240, 14) + LS(244, 19, '막대', { size: 13 }) + LS(244, 35, '그래프', { size: 13 }));
};
const i1Bars = () => {
  const data = [['1~2월', 0, 0, 12], ['3~4월', 1, 0, 0], ['5~6월', 8, 0, 0], ['7~8월', 31, 9, 0], ['9~10월', 9, 6, 0], ['11~12월', 0, 0, 7]];
  const x0 = 40, y0 = 138, H = 112, W = 428, Y = v => y0 - v / 35 * H;
  const fills = ['#1f4d35', 'url(#m32u03h)', '#fff'], names = ['호우', '태풍', '대설'];
  let o = `<defs><pattern id="m32u03h" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#cfe0d4"/><path d="M1 0V5" stroke="#2f6b4a" stroke-width="2"/></pattern></defs>`;
  for (let v = 0; v <= 35; v += 5) o += (v ? line(x0, Y(v), x0 + W, Y(v), { c: GRID, w: 0.8 }) : '') + LE(x0 - 6, Y(v) + 4, v, { size: 11.5, w: 600 });
  o += line(x0, y0, x0 + W, y0, { w: 1.3 }) + line(x0, y0, x0, Y(35) - 6, { w: 1.3 }) + LS(2, 13, '피해 횟수(회)', { size: 12 });
  data.forEach(([name, ...v], i) => {
    const cx = x0 + W / 6 * (i + 0.5), bw = 17;
    v.forEach((n, k) => { if (!n) return; const x = cx - bw * 1.5 + bw * k; o += rect(x, Y(n), bw - 1.5, y0 - Y(n), fills[k], `stroke="${C.ink}" stroke-width="1"`) + L(x + (bw - 1.5) / 2, Y(n) - 4, n, { size: 11.5 }); });
    o += L(cx, y0 + 17, name, { size: 12, w: 600 });
  });
  names.forEach((n, k) => { const x = 252 + k * 66; o += rect(x, 4, 13, 11, fills[k], `stroke="${C.ink}" stroke-width="1"`) + LS(x + 17, 14, n, { size: 12 }); });
  return svg(480, 160, o);
};
const i2Poster = () => {
  let o = rect(1, 1, 298, 160, '#fff', `rx="6" stroke="${G}" stroke-width="2.4"`) + rect(8, 8, 284, 28, G, 'rx="4"') + txt(150, 27, '지진, 우리 반', { size: 15, w: 800, fill: '#fff' });
  [['quake-before', '평소'], ['quake-under', '흔들릴 때'], ['quake-after', '멈춘 뒤']].forEach(([n, t], i) => { const x = 8 + i * 96; o += card(x, 41, 92, 112) + L(x + 46, 57, t, { size: 13, fill: G }) + img(n, x + 2, 62, 88, 88).g; });
  return svg(300, 162, o);
};

// ── 유형
const t1Curve = () => {
  const v = [4, 10, 26, 48, 35, 20, 10, 5];
  const gr = graph({ x0: 34, y0: 150, w: 240, h: 112, xm: 8, ym: 60, xs: 1, ys: 10, xname: '시간(주)', yname: '새 환자 수(명)' });
  let o = gr.g + path(v.map((n, i) => [gr.X(i + 1), gr.Y(n)]), { c: G, w: 2.4 });
  const off = [[-2, -8], [-6, -8], [-11, -5], [0, -8], [11, -5], [11, -5], [6, -8], [4, -8]];
  v.forEach((n, i) => { o += dot(gr.X(i + 1), gr.Y(n), 3, G) + L(gr.X(i + 1) + off[i][0], gr.Y(n) + off[i][1], n, { size: 12 }); });
  return svg(300, 184, o);
};

// ── 바람 지도: 사람마다 갈 수 있는 세 방향
const DIR = { 북: [0, -1], 남: [0, 1], 동: [1, 0], 서: [-1, 0] };
const choicesAt = ([x, y], dirs, len = 36) => dirs.map(([mark, d]) => {
  const [ux, uy] = DIR[d], x2 = x + ux * len, y2 = y + uy * len;
  return goArrow(x + ux * 9, y + uy * 9, x2, y2) + chip(x2 + ux * 11, y2 + uy * 11, mark, { size: 12, w: 19 });
}).join('');
const person = ([x, y], t, dx, dy) => dot(x, y, 6.5, G) + L(x + dx, y + dy, t, { size: 14 });
const t2Wind = () => {
  const O = [150, 108], P = [232, 108], Q = [72, 108];
  return svg(300, 164, rect(1, 1, 298, 162, '#f4f1e8', 'rx="8"') + windArea(O[0], O[1], 297, 58, 158) + wind(22, 26, 92, 26) + L(57, 16, '바람', { size: 12.5, fill: GREY }) + compass(270, 36)
    + place(O, 'O', { dy: 26 }) + choicesAt(P, [['㉠', '서'], ['㉡', '동'], ['㉢', '북']], 30) + choicesAt(Q, [['㉠', '서'], ['㉡', '동'], ['㉢', '북']], 30) + person(P, 'P', 0, 24) + person(Q, 'Q', 0, 24));
};
const qWindNS = () => {
  const O = [150, 66], A = [150, 136];
  return svg(300, 208, rect(1, 1, 298, 206, '#f4f1e8', 'rx="8"') + windArea(O[0], O[1], 0, 0, 0).replace(/<path[^>]*>/, `<path d="M150 66L96 206H204z" fill="#e4e0ea" opacity=".75"/>`) + wind(58, 20, 58, 92) + L(32, 58, '바람', { size: 12.5, fill: GREY }) + compass(256, 46)
    + place(O, 'O', { dx: 22, dy: 5 }) + choicesAt(A, [['㉠', '북'], ['㉡', '동'], ['㉢', '남']], 34) + person(A, 'A', -18, 5));
};
const eWind = () => {
  const O = [150, 146], P = [150, 74];
  return svg(300, 204, rect(1, 1, 298, 202, '#f4f1e8', 'rx="8"') + `<path d="M150 146L94 1H206z" fill="#e4e0ea" opacity=".75"/>` + wind(58, 178, 58, 106) + L(32, 146, '바람', { size: 12.5, fill: GREY }) + compass(256, 46)
    + place(O, 'O', { dx: 22, dy: 5 }) + choicesAt(P, [['㉠', '서'], ['㉡', '남'], ['㉢', '북']], 34) + person(P, 'P', 19, 18));
};

// ── 힘-시간 그래프
const sec = v => (v ? +v.toFixed(3) : 0);
const t2Egg = () => {
  const gr = graph({ x0: 38, y0: 150, w: 232, h: 114, xm: 0.05, ym: 600, xs: 0.01, ys: 120, xname: '시간(초)', yname: '힘(N)', xf: sec });
  return svg(300, 184, gr.g + pulse(gr, 0.05, 120, { c: G, dash: '7 4' }) + pulse(gr, 0.01, 600) + LS(gr.X(0.006) + 6, gr.Y(600) + 5, 'A', { size: 14 }) + L(gr.X(0.03), gr.Y(120) - 8, 'B', { size: 14, fill: G }));
};
const qForce = () => {
  const gr = graph({ x0: 40, y0: 160, w: 232, h: 122, xm: 0.2, ym: 2400, xs: 0.05, ys: 600, xname: '시간(초)', yname: '힘(N)', xf: sec });
  return svg(300, 194, gr.g + pulse(gr, 0.2, 600, { c: G, dash: '7 4' }) + pulse(gr, 0.05, 2400) + LS(gr.X(0.031), gr.Y(2400) + 6, 'A', { size: 14 }) + L(gr.X(0.11), gr.Y(600) - 7, 'B', { size: 14, fill: G }));
};
const eForce = () => {
  const gr = graph({ x0: 40, y0: 180, w: 232, h: 142, xm: 0.12, ym: 1800, xs: 0.02, ys: 300, xname: '시간(초)', yname: '힘(N)', xf: sec });
  return svg(300, 214, gr.g + pulse(gr, 0.12, 300, { c: G, dash: '2 3', w: 2.8 }) + pulse(gr, 0.05, 720, { c: '#8a5a20', dash: '8 4' }) + pulse(gr, 0.02, 1800)
    + LS(gr.X(0.0125), gr.Y(1800) + 6, 'X', { size: 14 }) + LS(gr.X(0.028), gr.Y(720) - 2, 'Y', { size: 14, fill: '#8a5a20' }) + L(gr.X(0.08), gr.Y(300) - 6, 'Z', { size: 14, fill: G }));
};
const xDummy = () => {
  const gr = graph({ x0: 40, y0: 228, w: 232, h: 190, xm: 0.12, ym: 2000, xs: 0.03, ys: 500, xname: '시간(초)', yname: '힘(N)', xf: sec });
  return svg(300, 262, gr.g + line(gr.X(0), gr.Y(1500), gr.X(0.12), gr.Y(1500), { c: C.nd, w: 1.6, dash: '6 4' }) + LE(gr.X(0.12), gr.Y(1500) - 6, '1500 N', { size: 12, fill: C.nd })
    + pulse(gr, 0.12, 500, { c: G, dash: '2 3', w: 2.8 }) + pulse(gr, 0.06, 1000, { c: '#8a5a20', dash: '8 4' }) + pulse(gr, 0.03, 2000)
    + LS(gr.X(0.0175), gr.Y(2000) + 6, '(가)', { size: 13 }) + LS(gr.X(0.034), gr.Y(1000) - 2, '(나)', { size: 13, fill: '#8a5a20' }) + L(gr.X(0.078), gr.Y(500) - 4, '(다)', { size: 13, fill: G }));
};
const qCurves = () => {
  const A = [8, 25, 70, 120, 80, 40, 18, 8], B = [5, 12, 22, 35, 45, 40, 30, 20];
  const gr = graph({ x0: 36, y0: 204, w: 236, h: 168, xm: 8, ym: 140, xs: 1, ys: 20, xname: '시간(주)', yname: '새 환자 수(명)' });
  const pts = v => v.map((n, i) => [gr.X(i + 1), gr.Y(n)]);
  let o = gr.g + line(gr.X(0), gr.Y(60), gr.X(8), gr.Y(60), { c: C.nd, w: 1.5, dash: '6 4' }) + LE(gr.X(8) + 18, gr.Y(60) - 21, '돌볼 수 있는', { size: 12, fill: C.nd }) + LE(gr.X(8) + 18, gr.Y(60) - 6, '수 60명', { size: 12, fill: C.nd })
    + path(pts(A), { c: C.ink, w: 2.2 }) + path(pts(B), { c: G, w: 2.2, dash: '7 4' });
  const oa = [[-4, -9], [-10, -5], [-11, -3], [0, -8], [11, -4], [2, -9], [-3, 15], [10, 2]];
  const ob = [[12, 4], [9, 13], [10, 13], [10, 14], [0, 16], null, [4, -8], [3, -8]];
  A.forEach((n, i) => { o += dot(gr.X(i + 1), gr.Y(n), 3) + L(gr.X(i + 1) + oa[i][0], gr.Y(n) + oa[i][1], n, { size: 11.5 }); });
  B.forEach((n, i) => { o += rect(gr.X(i + 1) - 3, gr.Y(n) - 3, 6, 6, G) + (ob[i] ? L(gr.X(i + 1) + ob[i][0], gr.Y(n) + ob[i][1], n, { size: 11.5, fill: G }) : ''); });
  o += LS(gr.X(4) + 12, gr.Y(114), 'A', { size: 14 }) + LS(gr.X(8) + 9, gr.Y(20) + 3, 'B', { size: 14, fill: G });
  return svg(300, 238, o);
};

// ── 문제: 3D 장면에 기호
const qScene = () => svg(300, 104, ['rain-field', 'rain-flood', 'rain-paddy'].map((n, i) => cell(n, ['(가)', '(나)', '(다)'][i], i * 101, 1, 98, 102, { pad: 2, top: 10 })).join(''));
const qTank = () => {
  const a = img('tank', 2, 6, 296, 140);
  const tag = (k, mark, x, y) => { const [px, py] = a.at(k); return lead(px, py, x, y) + chip(x, y, mark); };
  return svg(300, 166, a.g + tag('rust', '(가)', 66, 154) + tag('crack', '(나)', 140, 154) + tag('valve', '(다)', 198, 154) + tag('joint', '(라)', 256, 154) + tag('sign', '(마)', 270, 16));
};
const qRoutes = () => svg(300, 232, [['rt-cough', '(가)'], ['rt-handle', '(나)'], ['rt-food', '(다)'], ['rt-mosquito', '(라)']].map(([n, m], i) => cell(n, m, (i % 2) * 151 + 1, Math.floor(i / 2) * 116 + 1, 147, 112)).join(''));
const five = (list, H, o) => list.map(([n, m], i) => cell(n, m, i < 3 ? i * 101 + 1 : 51 + (i - 3) * 101, i < 3 ? 1 : H + 4, 97, H, o)).join('');
const qHands = () => svg(300, 206, five([['wash-close', '(가)'], ['sleeve-close', '(나)'], ['cook', '(다)'], ['share-cup', '(라)'], ['vaccine', '(마)']], 100, { pad: 2, top: 8 }));
const qStorm = () => svg(300, 206, five([['st-drain', '(가)'], ['st-window', '(나)'], ['st-pot', '(다)'], ['st-river', '(라)'], ['st-kit', '(마)']], 100, { pad: 2, top: 4 }));
const qBag = () => svg(300, 174, five([['it-flash', '(가)'], ['it-radio', '(나)'], ['it-whistle', '(다)'], ['it-water', '(라)'], ['it-kit', '(마)']], 84, { pad: 6, top: 10 }));
const qRoom = () => {
  const a = img('quake-room', 1, 20, 298, 122);
  const at = (fx, fy) => [1 + 298 * fx, 20 + 1.6 + 118.8 * fy];
  const over = (m, fx, fy) => { const [x, y] = at(fx, fy); return lead(x, y, x, 12) + chip(x, 12, m); };
  const [tx, ty] = at(0.405, 0.74);
  return svg(300, 156, a.g + over('(가)', 0.118, 0.3) + over('(나)', 0.3, 0.38) + over('(라)', 0.548, 0.3) + over('(마)', 0.766, 0.45) + lead(tx, ty, tx, 144) + chip(tx, 144, '(다)'));
};
const qGarage = () => {
  const a = img('garage', 1, 2, 298, 129);
  const tag = (k, m, x, y) => { const [px, py] = a.at(k); return lead(px, py, x, y) + chip(x, y, m); };
  return svg(300, 152, a.g + tag('stairs', '(가)', 30, 140) + tag('lift', '(나)', 86, 140) + tag('car', '(다)', 150, 140) + tag('panel', '(라)', 196, 140) + tag('pump', '(마)', 252, 140));
};
const qMat = () => {
  const list = [['mat-brick', '(가)', '벽돌 벽'], ['mat-wood', '(나)', '나무판'], ['mat-sponge', '(다)', '두꺼운 스펀지'], ['mat-steel', '(라)', '철판'], ['mat-rock', '(마)', '바위']];
  return svg(300, 248, list.map(([n, m, t], i) => {
    const x = i < 4 ? (i % 2) * 151 + 1 : 76, y = Math.floor(i / 2) * 83 + 1;
    const a = img(n, x + 2, y + 16, 143, 58), c = a.at('cart');
    return card(x, y, 147, 80) + chip(x + 15, y + 13, m) + LS(x + 30, y + 17, t, { size: 12 }) + a.g + arrow(c[0] - 8, c[1] - 6, c[0] + 26, c[1] - 6, { c: C.nd, w: 2.4 });
  }).join(''));
};
const qBelt = () => svg(300, 104, [['belt-on', '안전띠를 맴'], ['belt-off', '안전띠를 매지 않음']].map(([n, t], i) => card(i * 151 + 1, 1, 147, 102) + img(n, i * 151 + 3, 4, 143, 76).g + L(i * 151 + 74, 96, t, { size: 13 })).join(''));
const qJump = () => {
  const k = 143 / 6.22;
  return svg(300, 134, [['jump-floor', '(가) 맨바닥', '멈추는 시간 0.05초'], ['jump-mat', '(나) 두꺼운 매트', '멈추는 시간 0.4초']].map(([n, t, s], i) => {
    const x = i * 151 + 1, h = n === 'jump-mat' ? 3.38 * k : 2.95 * k;
    return card(x, 1, 147, 132) + L(x + 73, 17, t, { size: 13 }) + img(n, x + 2, 100 - h, 143, h).g + L(x + 73, 120, s, { size: 13, fill: G });
  }).join(''));
};
const qFlood = () => svg(300, 196, img('flood-village', 1, -2, 298, 215).g);
const qVolcano = () => {
  const a = img('volcano', 0, 6, 300, 152), [x, y] = a.at('ash');
  return svg(300, 160, a.g + lead(x + 14, y, 268, 20) + chip(268, 20, '(가)', { size: 13 }));
};
const qChain = () => {
  const box = (x, w, lines, strong) => rect(x, 8, w, 54, strong ? '#fff' : '#f1f6f2', `rx="8" stroke="${G}" stroke-width="${strong ? 2.2 : 1.3}"${strong ? ' stroke-dasharray="6 4"' : ''}`) + lines.map((t, i) => txt(x + w / 2, 35 + (i - (lines.length - 1) / 2) * 17 + 5, t, { size: strong ? 18 : 13, w: 800 })).join('');
  return svg(300, 70, box(2, 74, ['많은 비']) + arrow(80, 35, 100, 35, { c: G, w: 2.6 }) + box(104, 104, ['비탈의 흙이', '물을 머금음']) + arrow(212, 35, 232, 35, { c: G, w: 2.6 }) + box(236, 62, ['㉠'], true));
};
const qShelter = () => {
  const O = [56, 98], P = [160, 98];
  const house = ([x, y], w, h, t, dx, dy, anchor = 'middle') => rect(x - w / 2 + 3, y - h / 2 + 3, w, h, '#c9c2b4') + rect(x - w / 2, y - h / 2, w, h, '#fff', `stroke="${C.ink}" stroke-width="1.6"`) + rect(x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 'none', `stroke="${C.ink}" stroke-width=".8"`) + L(x + dx, y + dy, t, { size: 12.5, anchor });
  const cellar = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#d8d2c4" stroke="${C.ink}" stroke-width="1.6"/>` + path([[x - 6, y - 5], [x, y - 5], [x, y], [x + 6, y], [x + 6, y + 5]], { w: 1.6 });
  return svg(300, 208, rect(1, 1, 298, 206, '#f4f1e8', 'rx="8"') + windArea(O[0], O[1], 297, 52, 144) + wind(20, 28, 90, 28) + L(55, 18, '바람', { size: 12.5, fill: GREY }) + compass(268, 38)
    + place(O, 'O', { dy: 27 }) + person(P, 'P', 0, -13) + house([246, 98], 34, 28, '(가) 5층', 0, 31) + house([160, 164], 34, 28, '(나) 5층', 0, 31) + cellar(90, 172) + L(90, 199, '(다) 지하실', { size: 12.5 }));
};
const xTown = () => {
  const F = [150, 130], P = [202, 82];
  const house = ([x, y], t, dy) => rect(x - 14, y - 9, 34, 26, '#c9c2b4') + rect(x - 17, y - 13, 34, 26, '#fff', `stroke="${C.ink}" stroke-width="1.6"`) + rect(x - 13, y - 9, 26, 18, 'none', `stroke="${C.ink}" stroke-width=".8"`) + L(x, y + dy, t, { size: 12.5 });
  const factory = `<path d="M128 140V122l13 8v-8l13 8v-8h18v18z" fill="#cbc6bb" stroke="${C.ink}" stroke-width="1.6"/>` + rect(160, 108, 8, 15, '#cbc6bb', `stroke="${C.ink}" stroke-width="1.4"`) + L(150, 156, '공장', { size: 13 });
  const road = (d) => `<path d="${d}" stroke="#fff" stroke-width="9" fill="none"/>`;
  return svg(300, 262, rect(1, 1, 298, 260, '#eef0e6', 'rx="8"') + road('M1 130H299') + road('M150 1V261') + `<path d="M150 130L204 30L262 92z" fill="#e4e0ea" opacity=".85"/>` + wind(76, 204, 124, 156) + L(116, 198, '바람', { size: 12.5, fill: GREY }) + compass(34, 130)
    + factory + person(P, 'P', -14, -5) + house([252, 40], '(가) 5층', 29) + house([250, 216], '(나) 3층', 29) + house([48, 216], '(다) 지하실', 29) + house([48, 40], '(라) 1층', 29));
};
const xFlood = () => {
  const site = (x, y, m, n, p) => rect(x - 50, y - 30, 100, 60, '#fff', `rx="7" stroke="${C.ink}" stroke-width="1.4"`) + txt(x, y - 11, m, { size: 14, w: 800 }) + txt(x, y + 7, `잠김 ${n}번`, { size: 13, w: 600 }) + txt(x, y + 23, `주민 ${p}명`, { size: 13, w: 600 });
  return svg(300, 262, rect(1, 1, 298, 260, '#eef0e6', 'rx="8"') + `<path d="M1 114C60 98 110 136 170 122S250 102 299 116V140C250 126 230 148 170 148S60 124 1 140z" fill="#bcd7e6" stroke="#6f9ab3" stroke-width="1"/>` + L(150, 140, '하천', { size: 13, fill: '#2f5f7a' })
    + site(74, 52, '(가)', 9, 1200) + site(226, 52, '(나)', 1, 80) + site(74, 212, '(다)', 8, 900) + site(226, 212, '(라)', 2, 1500));
};
const xWeek = () => {
  const data = [[1, 5], [2, 10], [2, 14], [1, 11]];
  const x0 = 36, y0 = 170, H = 128, W = 246, Y = v => y0 - v / 16 * H;
  let o = '';
  for (let v = 0; v <= 16; v += 4) o += (v ? line(x0, Y(v), x0 + W, Y(v), { c: GRID, w: 0.8 }) : '') + LE(x0 - 5, Y(v) + 4, v, { size: 11.5, w: 600 });
  o += line(x0, y0, x0 + W, y0, { w: 1.3 }) + line(x0, y0, x0, Y(16) - 6, { w: 1.3 }) + LS(2, 14, '새 환자 수(명)', { size: 12 });
  data.forEach((v, i) => {
    const cx = x0 + W / 4 * (i + 0.5);
    v.forEach((n, k) => { const x = cx - 22 + 22 * k; o += rect(x, Y(n), 20, y0 - Y(n), k ? '#fff' : G, `stroke="${C.ink}" stroke-width="1.2"`) + L(x + 10, Y(n) - 4, n, { size: 12 }); });
    o += L(cx, y0 + 17, `${i + 1}주`, { size: 12, w: 600 });
  });
  [['1학년', G], ['3학년', '#fff']].forEach(([t, f], k) => { const x = 168 + k * 66; o += rect(x, 5, 13, 11, f, `stroke="${C.ink}" stroke-width="1.2"`) + LS(x + 17, 15, t, { size: 12 }); });
  return svg(300, 194, o);
};
const steamQuake = () => {
  const one = (n, t, x) => card(x, 1, 147, 164) + L(x + 73, 18, t, { size: 13 }) + img(n, x + 4, 24, 139, 136).g;
  return svg(300, 166, one('steel-plain', '보강 전', 1) + one('steel-braced', '대각선 보강 후', 152));
};

export const FIGQ = { i1Work, i1Bars, i2Poster, t1Curve, t2Wind, t2Egg, qRoutes, qCurves, qScene, qTank, qHands, qMat, qJump, qFlood, qVolcano, qStorm, qGarage, qBelt, qBag, qChain, qRoom, qWindNS, qShelter, qForce, steamQuake, eWind, eForce, xTown, xDummy, xFlood, xWeek };
