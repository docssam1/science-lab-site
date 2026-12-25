// 1-1 4단원 「물질의 상태 변화」 그림에 함께 쓰는 도구. 3D 그림 위에 글자·화살표를 얹고, 입자 모형·그래프를 그린다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m11-u04.shots.js';

export { C, svg, SHOTS };
export const put = shots('m11-u04', SHOTS);
export const r1 = v => +v.toFixed(1);
export const RED = '#c2452d', GRAY = '#5f7d6c', GRID = '#d9cfb8';
export const L = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12.5, w: 700, fill: C.ink, ...o });
export const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
export const LE = (x, y, t, o = {}) => L(x, y, t, { anchor: 'end', ...o });
// 흰 테를 두른 글자(선이나 그림 위에 놓을 때)
export const H = (x, y, t, o = {}) => L(x, y, t, o).replace('<text ', '<text paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" ');
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const box = (x, y, w, h, fill = '#fff') => rect(x, y, w, h, fill, `rx="6" stroke="${C.ink}" stroke-width="1.3"`);
export const dot = (x, y, r = 2.2, c = C.ink) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const tri = (x, y, ux, uy, len = 8, half = 4, c = C.ink) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
export const arr = (x1, y1, x2, y2, { c = C.ink, w = 2, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, h = Math.min(9, n * 0.5);
  return line(x1, y1, x2 - ux * h * 0.8, y2 - uy * h * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, h, h * 0.5, c);
};
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 0.9 }) + dot(x1, y1);
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
// 바닥 가운데를 (x, y)에 두고 같은 배율 k로 놓는다(견주는 그림끼리 같은 크기).
export const stand = (name, x, y, k) => put(name, x, y, k);

// ── 입자 모형
let seq = 0;
export const ball = (x, y, r, shade = ['#7fb2e8', '#2b64a8']) => {
  const id = 'm11p' + (++seq);
  return `<radialGradient id="${id}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${shade[0]}"/><stop offset="1" stop-color="${shade[1]}"/></radialGradient><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="url(#${id})" stroke="#1f3d66" stroke-width=".7"/>`;
};
// 움직임 꼬리: 각도 a(도) 방향으로 움직이는 입자의 뒤에 선 두 줄
export const tail = (x, y, r, a, len = 9) => {
  const t = a * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t);
  return [-0.45, 0.45].map(k => line(x - ux * (r + 2) - uy * r * k, y - uy * (r + 2) + ux * r * k, x - ux * (r + 2 + len) - uy * r * k, y - uy * (r + 2 + len) + ux * r * k, { c: C.soft, w: 1.1 })).join('');
};
// 9개 입자. 상자 안(x,y,w,h)에서 상태별로 놓는다. 고체=규칙, 액체=가깝고 불규칙, 기체=멀고 고르게.
const LIQ = [[-2.55, 0], [-0.5, 0.06], [1.5, 0], [-1.55, -1.75], [0.55, -1.7], [2.55, -1.6], [-2.6, -3.1], [-0.4, -3.45], [1.6, -3.3]];
const GAS = [[0.14, 0.18, 200], [0.52, 0.12, 320], [0.86, 0.24, 60], [0.3, 0.46, 110], [0.68, 0.48, 250], [0.13, 0.76, 340], [0.47, 0.82, 20], [0.82, 0.66, 150], [0.87, 0.89, 290]];
export const parts = (state, x, y, w, h, r = 7, shade) => {
  let o = '';
  const cx = x + w / 2, base = y + h - r - 5;
  if (state === 's') for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) o += ball(cx + (i - 1) * r * 2.05, base - j * r * 2.05, r, shade);
  else if (state === 'l') LIQ.forEach(([a, b]) => { o += ball(cx + a * r, base + b * r, r, shade); });
  else GAS.forEach(([a, b, d]) => { const px = x + 6 + r + a * (w - 2 * r - 12), py = y + 6 + r + b * (h - 2 * r - 12); o += tail(px, py, r, d, r) + ball(px, py, r, shade); });
  return o;
};
// 규칙 배열(고체)의 떨림 표시
export const shake = (x, y, r = 7) => {
  const c = `stroke="${C.soft}" stroke-width="1.2" fill="none" stroke-linecap="round"`;
  return [-1, 1].map(k => `<path d="M${r1(x + k * r * 3.6)} ${r1(y - 7)}q${k * 4} 7 0 14M${r1(x + k * r * 4.5)} ${r1(y - 10)}q${k * 5} 10 0 20" ${c}/>`).join('');
};

// ── 그래프 틀
export const graph = ({ w, h, l = 44, r = 16, t = 22, b = 34, x0 = 0, xm, y0 = 0, ym, xs = 1, ys = 10, xl = xs, yl = ys, xname, yname, xticks, yticks }) => {
  const X = v => l + (v - x0) / (xm - x0) * (w - l - r), Y = v => h - b - (v - y0) / (ym - y0) * (h - t - b);
  let o = '';
  for (let v = x0; v <= xm + 1e-9; v += xs) o += line(X(v), Y(y0), X(v), Y(ym), { c: GRID, w: 0.8 });
  for (let v = y0; v <= ym + 1e-9; v += ys) o += line(X(x0), Y(v), X(xm), Y(v), { c: GRID, w: 0.8 });
  const xt = xticks ?? Array.from({ length: Math.floor((xm - x0) / xl + 1e-9) + 1 }, (_, i) => +(x0 + i * xl).toFixed(2));
  const yt = yticks ?? Array.from({ length: Math.floor((ym - y0) / yl + 1e-9) + 1 }, (_, i) => +(y0 + i * yl).toFixed(2));
  const m = v => String(v).replace('-', '−');
  for (const v of xt) o += L(X(v), Y(y0) + 14, m(v), { size: 11.5, w: 600 });
  for (const v of yt) o += LE(X(x0) - 6, Y(v) + 4, m(v), { size: 11.5, w: 600 });
  o += line(X(x0), Y(y0), X(xm) + 6, Y(y0), { w: 1.4 }) + line(X(x0), Y(y0), X(x0), Y(ym) - 6, { w: 1.4 });
  o += LE(w - 3, h - 4, xname, { size: 11.5 }) + LS(3, 12, yname, { size: 11.5 });
  return { g: o, X, Y };
};
export const path = (G, pts, { c = C.ink, w = 2.6, dash = '' } = {}) => `<path d="M${pts.map(p => `${r1(G.X(p[0]))} ${r1(G.Y(p[1]))}`).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// 그래프에서 값을 읽을 수 있게 긋는 가로 점선
export const level = (G, v, x = 0) => line(G.X(0), G.Y(v), G.X(x), G.Y(v), { c: C.soft, w: 1, dash: '4 3' });
// 구간 나누기와 구간 이름
export const spans = (G, bounds, names, ytop, ybot = 0) => {
  let o = '';
  bounds.slice(1, -1).forEach(v => { o += line(G.X(v), G.Y(ybot), G.X(v), G.Y(ytop), { c: C.soft, w: 0.9, dash: '2 3' }); });
  names.forEach((n, i) => { if (n) o += H(G.X((bounds[i] + bounds[i + 1]) / 2), G.Y(ytop) + 4, n, { size: 12 }); });
  return o;
};

// ── 세 상태 사이의 화살표(왼쪽 아래 a, 오른쪽 아래 b, 위 c)
// names: 여섯 화살표의 글자 { ab, ba, bc, cb, ac, ca }, color: 화살표마다 색
export const cycle = ({ w, h, nodes, names, colors = {}, dashes = {}, bw = 92, bh = 72, legend = '' }) => {
  const A = [bw / 2 + 6, h - bh / 2 - (legend ? 26 : 8)], B = [w - bw / 2 - 6, A[1]], Cc = [w / 2, bh / 2 + 6];
  let o = '';
  const node = (p, s) => box(p[0] - bw / 2, p[1] - bh / 2, bw, bh) + s(p[0] - bw / 2, p[1] - bh / 2, bw, bh);
  o += node(A, nodes[0]) + node(B, nodes[1]) + node(Cc, nodes[2]);
  const one = (key, p, q, pos, anchor) => {
    o += arr(p[0], p[1], q[0], q[1], { c: colors[key] ?? C.ink, w: 2.4, dash: dashes[key] ?? '' });
    o += H(pos[0], pos[1], names[key], { anchor, size: 13, fill: colors[key] ?? C.ink });
  };
  // 아래 두 화살표
  const x1 = A[0] + bw / 2 + 6, x2 = B[0] - bw / 2 - 6, ya = A[1] - 11, yb = A[1] + 11;
  one('ab', [x1, ya], [x2, ya], [(x1 + x2) / 2, ya - 6], 'middle');
  one('ba', [x2, yb], [x1, yb], [(x1 + x2) / 2, yb + 16], 'middle');
  // 왼쪽 빗변: a ↔ c
  const top = Cc[1] + 4, low = A[1] - bh / 2 - 5;
  const lx = Cc[0] - bw / 2 - 6;
  one('ac', [A[0] - 16, low], [lx - 4, top - 12], [(A[0] - 16 + lx) / 2 - 8, (low + top - 12) / 2 - 2], 'end');
  one('ca', [lx + 2, top + 10], [A[0] + 18, low], [(lx + A[0] + 18) / 2 + 8, (top + low) / 2 + 12], 'start');
  // 오른쪽 빗변: c ↔ b
  const rx = Cc[0] + bw / 2 + 6;
  one('cb', [rx + 4, top - 12], [B[0] + 16, low], [(B[0] + 16 + rx) / 2 + 8, (low + top - 12) / 2 - 2], 'start');
  one('bc', [B[0] - 18, low], [rx - 2, top + 10], [(rx + B[0] - 18) / 2 - 8, (top + low) / 2 + 12], 'end');
  return svg(w, h, o + legend);
};
