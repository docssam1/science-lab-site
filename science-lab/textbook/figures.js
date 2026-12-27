// 교재 그림 도구. 사진 대신 직접 그린 그림을 쓴다(저작권 걱정 없이 인쇄할 수 있게).
// 그림은 모두 viewBox 기준 좌표이고, 글자는 지면 글꼴을 물려받는다.
export const C = {
  ink: '#2a241c', soft: '#6b6150', line: '#c9bda2', n: '#E5483F', nd: '#B9352E', s: '#2F7DD1', sd: '#205FA6',
  steel: '#A4AEBC', steelD: '#6F7B8C', wood: '#E3B983', woodD: '#B98B52', water: '#CFE8F7', waterD: '#8CC3E6',
  paper: '#FFFFFF', tint: '#f7f2e7', green: '#2E9E6B', yellow: '#F6C445', skin: '#F6D2B8',
};
export const svg = (w, h, body, cls = '') =>
  `<svg class="tb-svg ${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" font-family="inherit">${body}</svg>`;
const g = (t, body) => `<g transform="${t}">${body}</g>`;
export const txt = (x, y, s, { size = 11, w = 600, fill = C.ink, anchor = 'middle' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
// 화살표: 색 이름마다 머리 모양을 따로 둔다.
const head = (id, color) =>
  `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker>`;
let seq = 0;
export function arrow(x1, y1, x2, y2, { color = C.ink, width = 2.2, dash = '' } = {}) {
  const id = 'tbh' + (++seq);
  return `<defs>${head(id, color)}</defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
}
// 막대자석. flip이면 왼쪽이 S극. mark가 false면 극 글자를 뺀다(극을 모르는 자석).
export function bar(x, y, w, h, { flip = false, mark = true, plain = false } = {}) {
  const [a, b] = flip ? [C.s, C.n] : [C.n, C.s];
  const [la, lb] = flip ? ['S', 'N'] : ['N', 'S'];
  const r = Math.min(3, h / 5);
  const fs = Math.min(h * 0.62, 15);
  const body = plain
    ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#B8C0CC"/>`
    : `<path d="M${x + r} ${y}H${x + w / 2}V${y + h}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}z" fill="${a}"/>
       <path d="M${x + w / 2} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1-${r} ${r}H${x + w / 2}z" fill="${b}"/>`;
  return `${body}<rect x="${x + 2}" y="${y + 1.5}" width="${w - 4}" height="${h * 0.22}" rx="${r}" fill="#fff" opacity=".22"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${C.ink}" stroke-width="1.3"/>
    ${mark && !plain ? txt(x + w * 0.14, y + h / 2 + fs * 0.36, la, { size: fs, w: 800, fill: '#fff' }) + txt(x + w * 0.86, y + h / 2 + fs * 0.36, lb, { size: fs, w: 800, fill: '#fff' }) : ''}`;
}
// 세로로 선 막대자석(위쪽 극을 top으로 정한다).
export function barV(x, y, w, h, { top = 'N', mark = true } = {}) {
  const [a, b] = top === 'N' ? [C.n, C.s] : [C.s, C.n];
  const fs = Math.min(w * 0.62, 14);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h / 2}" fill="${a}"/><rect x="${x}" y="${y + h / 2}" width="${w}" height="${h / 2}" fill="${b}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="none" stroke="${C.ink}" stroke-width="1.3"/>
    ${mark ? txt(x + w / 2, y + h * 0.16 + fs * 0.36, top, { size: fs, w: 800, fill: '#fff' }) + txt(x + w / 2, y + h * 0.84 + fs * 0.36, top === 'N' ? 'S' : 'N', { size: fs, w: 800, fill: '#fff' }) : ''}`;
}
// 철 클립
export function clip(x, y, s = 1, rot = 0, color = C.steelD) {
  return g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`,
    `<path d="M-4 -9V8a4.5 4.5 0 0 0 9 0V-10a3.4 3.4 0 0 0-6.8 0V6a1.6 1.6 0 0 0 3.2 0V-6" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round"/>`);
}
export function horseshoe(x, y, s = 1) {
  return g(`translate(${x} ${y}) scale(${s})`,
    `<path d="M0 0V34a22 22 0 0 0 22 22" fill="none" stroke="${C.n}" stroke-width="15"/>
     <path d="M44 0V34a22 22 0 0 1-22 22" fill="none" stroke="${C.s}" stroke-width="15"/>
     <path d="M-7.5 0V34a29.5 29.5 0 0 0 59 0V0H36.5V34a14.5 14.5 0 0 1-29 0V0z" fill="none" stroke="${C.ink}" stroke-width="1.3" stroke-linejoin="round"/>
     <rect x="-7.5" y="0" width="15" height="9" fill="#E9EDF2" stroke="${C.ink}" stroke-width="1.3"/><rect x="36.5" y="0" width="15" height="9" fill="#E9EDF2" stroke="${C.ink}" stroke-width="1.3"/>
     ${txt(0, 26, 'N', { size: 11, w: 800, fill: '#fff' })}${txt(44, 26, 'S', { size: 11, w: 800, fill: '#fff' })}`);
}
// 동전 모양 자석(비스듬히 본 모습). 윗면이 top 극.
export function coin(x, y, rx = 22, th = 9, { top = 'N', mark = true } = {}) {
  const ry = rx * 0.42, [a, b, bd] = top === 'N' ? [C.n, C.s, C.sd] : [C.s, C.n, C.nd];
  return `<path d="M${x - rx} ${y}v${th}a${rx} ${ry} 0 0 0 ${rx * 2} 0v-${th}" fill="${b}" stroke="${C.ink}" stroke-width="1.3"/>
    <path d="M${x - rx} ${y + th * 0.5}a${rx} ${ry} 0 0 0 ${rx * 2} 0" fill="none" stroke="${bd}" stroke-width="1" opacity=".0"/>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${a}" stroke="${C.ink}" stroke-width="1.3"/>
    ${mark ? txt(x, y + 4, top, { size: 11, w: 800, fill: '#fff' }) : ''}`;
}
// 고리 자석(비스듬히 본 모습)
export function ring(x, y, rx = 26, th = 10, { top = 'N', mark = false } = {}) {
  const ry = rx * 0.42, [a, b] = top === 'N' ? [C.n, C.s] : [C.s, C.n];
  return `<path d="M${x - rx} ${y}v${th}a${rx} ${ry} 0 0 0 ${rx * 2} 0v-${th}" fill="${b}" stroke="${C.ink}" stroke-width="1.3"/>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${a}" stroke="${C.ink}" stroke-width="1.3"/>
    <ellipse cx="${x}" cy="${y}" rx="${rx * 0.36}" ry="${ry * 0.36}" fill="#fff" stroke="${C.ink}" stroke-width="1.3"/>
    <path d="M${x - rx * 0.36} ${y}a${rx * 0.36} ${ry * 0.36} 0 0 1 ${rx * 0.72} 0" fill="#D5DBE4" stroke="none"/>
    <ellipse cx="${x}" cy="${y}" rx="${rx * 0.36}" ry="${ry * 0.36}" fill="none" stroke="${C.ink}" stroke-width="1.3"/>
    ${mark ? txt(x + rx * 0.68, y + 4, top, { size: 9, w: 800, fill: '#fff' }) : ''}`;
}
// 둥근기둥 모양 자석(눕힌 모습)
export function rod(x, y, w = 70, h = 16) {
  const rx = h * 0.3;
  return `<path d="M${x} ${y}H${x + w / 2}V${y + h}H${x}a${rx} ${h / 2} 0 0 1 0-${h}z" fill="${C.n}"/>
    <path d="M${x + w / 2} ${y}H${x + w}a${rx} ${h / 2} 0 0 1 0 ${h}H${x + w / 2}z" fill="${C.s}"/>
    <path d="M${x} ${y}H${x + w}a${rx} ${h / 2} 0 0 1 0 ${h}H${x}a${rx} ${h / 2} 0 0 1 0-${h}z" fill="none" stroke="${C.ink}" stroke-width="1.3"/>
    <ellipse cx="${x + w}" cy="${y + h / 2}" rx="${rx}" ry="${h / 2}" fill="${C.sd}" stroke="${C.ink}" stroke-width="1.3"/>
    <rect x="${x + 2}" y="${y + 2}" width="${w - 6}" height="${h * 0.2}" rx="2" fill="#fff" opacity=".25"/>`;
}
// 나침반. deg는 바늘의 빨간 끝(N극)이 가리키는 방향(위쪽이 0, 시계 방향).
export function compass(cx, cy, r = 26, deg = 0, { letters = true } = {}) {
  const ticks = [0, 45, 90, 135, 180, 225, 270, 315].map(a => {
    const k = a % 90 ? 0.9 : 0.87, p = a * Math.PI / 180;
    return `<line x1="${cx + Math.sin(p) * r * k}" y1="${cy - Math.cos(p) * r * k}" x2="${cx + Math.sin(p) * r * 0.96}" y2="${cy - Math.cos(p) * r * 0.96}" stroke="${C.soft}" stroke-width="${a % 90 ? 0.8 : 1.3}"/>`;
  }).join('');
  const L = letters && r >= 20 ? [['북', 0, -1], ['동', 1, 0], ['남', 0, 1], ['서', -1, 0]].map(([t, dx, dy]) =>
    txt(cx + dx * r * 0.72, cy + dy * r * 0.72 + r * 0.085, t, { size: r * 0.23, w: 700, fill: C.soft })).join('') : '';
  const nl = letters && r >= 20 ? r * 0.54 : r * 0.72, nw = r * 0.14;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><circle cx="${cx}" cy="${cy}" r="${r * 0.94}" fill="none" stroke="#DCE2EA" stroke-width="${r * 0.07}"/>
    ${ticks}${L}${g(`rotate(${deg} ${cx} ${cy})`,
      `<path d="M${cx} ${cy - nl}L${cx + nw} ${cy}H${cx - nw}z" fill="${C.n}" stroke="${C.ink}" stroke-width=".9" stroke-linejoin="round"/>
       <path d="M${cx} ${cy + nl}L${cx + nw} ${cy}H${cx - nw}z" fill="${C.s}" stroke="${C.ink}" stroke-width=".9" stroke-linejoin="round"/>`)}
    <circle cx="${cx}" cy="${cy}" r="${Math.max(1.6, r * 0.07)}" fill="#fff" stroke="${C.ink}" stroke-width=".9"/>`;
}
// 기호 동그라미(㉠ 같은 표시를 그림 위에 붙일 때)
export const tag = (x, y, t, color = C.ink) =>
  `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${color}" stroke-width="1.3"/>${txt(x, y + 4, t, { size: 11, w: 700, fill: color })}`;
export const cap = (x, y, t, o = {}) => txt(x, y, t, { size: 10.5, w: 600, fill: C.soft, ...o });
// 스탠드(자석을 매달 때)
export function stand(x, y, h = 120, arm = 70) {
  return `<rect x="${x - 26}" y="${y}" width="60" height="7" rx="2" fill="#8792A3" stroke="${C.ink}" stroke-width="1.2"/>
    <rect x="${x - 2.5}" y="${y - h}" width="5" height="${h}" fill="#C3CAD5" stroke="${C.ink}" stroke-width="1.1"/>
    <rect x="${x - 2.5}" y="${y - h}" width="${arm}" height="5" fill="#C3CAD5" stroke="${C.ink}" stroke-width="1.1"/>
    <rect x="${x - 5}" y="${y - h - 2}" width="10" height="9" rx="2" fill="#6F7B8C" stroke="${C.ink}" stroke-width="1.1"/>`;
}
export const table = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="8" rx="2" fill="${C.wood}" stroke="${C.ink}" stroke-width="1.2"/>`;

// 3D로 찍은 그림을 놓는 도구. put(이름, x, y, k): 장면의 바닥 가운데가 (x, y)에 오도록, 3D 1단위를 k로 줄여 놓는다.
// g는 그림, at(자리 이름)은 이름표가 가리킬 좌표.
// put.fit(이름, x, y, w, h): 그 네모 안에 꽉 차게, 가운데에 놓는다.
export const shots = (unit, S) => {
  const get = name => { const s = S[name]; if (!s) throw new Error('3D 그림이 없어요: ' + name); return s; };
  const put = (name, x, y, k) => {
  const s = get(name);
  const w = s.w * k, h = s.h * k, x0 = x - s.at.c[0] * w, y0 = y - s.at.c[1] * h, r = v => +v.toFixed(1);
  return { g: `<image href="https://docssam1.github.io/science-lab-assets/textbook/${unit}/${name}.webp" x="${r(x0)}" y="${r(y0)}" width="${r(w)}" height="${r(h)}"/>`,
    has: a => !!s.at[a], at: a => { if (!s.at[a]) throw new Error(name + '에 자리가 없어요: ' + a); return [r(x0 + s.at[a][0] * w), r(y0 + s.at[a][1] * h)]; } };
  };
  put.fit = (name, x, y, w, h) => { const s = get(name), k = Math.min(w / s.w, h / s.h); return put(name, x + (w - s.w * k) / 2 + s.at.c[0] * s.w * k, y + (h - s.h * k) / 2 + s.at.c[1] * s.h * k, k); };
  return put;
};
