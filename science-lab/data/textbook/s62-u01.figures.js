// 6-2 1단원 「계절의 변화」 교재 그림.
// 입체 그림은 3D로 찍고(tools/textbook-3d/s62-u01.scenes.js) 이름표만 여기서 얹는다. 그래프와 선 그림은 값을 그대로 계산해 그린다.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s62-u01.shots.js';

const put = shots('s62-u01', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', SUN = '#f2a900', RED = '#c8452f', GOLD = '#b9770e';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const f1 = v => +v.toFixed(1), rad = d => d * Math.PI / 180;
const line = (a, b, color = C.ink, w = 1.2, dash = '') => `<path d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
// 꼭짓점 o에서 두 점 a, b를 향하는 두 변 사이의 각호
const arc = (o, a, b, r, color = RED, w = 1.6) => { const u = p => { const d = Math.hypot(p[0] - o[0], p[1] - o[1]); return [o[0] + (p[0] - o[0]) / d * r, o[1] + (p[1] - o[1]) / d * r]; }; const p = u(a), q = u(b), cross = (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); return `<path d="M${f1(p[0])} ${f1(p[1])}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${f1(q[0])} ${f1(q[1])}" stroke="${color}" stroke-width="${w}" fill="none"/>`; };
const sun = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#ffd964" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc12e"/>`;

// ── 그래프
const TIMES = ['9:30', '10:30', '11:30', '12:30', '13:30', '14:30', '15:30'];
const DAY = { alt: [38, 48, 56, 58, 56, 48, 38], sh: [12.6, 8.9, 6.9, 6.2, 6.9, 8.9, 12.6], tp: [22.5, 24.2, 25.8, 27.1, 28.0, 28.4, 28.1] };
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const YEAR = { alt: [32.4, 41.6, 52.4, 64.1, 72.5, 75.9, 73.0, 64.8, 53.0, 42.0, 32.6, 29.0], len: [599, 661, 728, 802, 860, 886, 864, 806, 732, 663, 601, 574].map(v => v / 60), tp: [-2.0, 0.7, 6.1, 12.6, 18.2, 22.7, 25.3, 26.1, 21.7, 15.0, 7.5, 0.2] };
// 꺾은선그래프 한 칸. ticks가 없으면 세로 눈금 숫자를 쓰지 않는다.
const chart = ({ x, y, w, h, vals, lo, hi, ticks, color, title = '', mark = '', xs, dots = true, values = false, xlab = '', size = 11.5 }) => {
  const L = x + 34, R = x + w - 8, T = y + 18, B = y + h - (xs ? 17 : 6), X = i => L + 8 + (R - L - 16) * i / (vals.length - 1), Y = v => B - (B - T) * (v - lo) / (hi - lo);
  const grid = (ticks || [0, 1, 2, 3].map(i => lo + (hi - lo) * i / 3)).map(t => line([L, Y(t)], [R, Y(t)], '#ded5c2', 0.7) + (ticks ? txt(L - 4, Y(t) + 3.8, t, { size: 10.2, w: 500, fill: C.soft, anchor: 'end' }) : '')).join('');
  return grid + vals.map((_, i) => line([X(i), T], [X(i), B], '#ece5d6', 0.6)).join('') + line([L, T - 4], [L, B], C.ink, 1) + line([L, B], [R, B], C.ink, 1)
    + `<path d="${vals.map((v, i) => (i ? 'L' : 'M') + f1(X(i)) + ' ' + f1(Y(v))).join('')}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/>`
    + (dots ? vals.map((v, i) => `<circle cx="${f1(X(i))}" cy="${f1(Y(v))}" r="2.6" fill="${color}"/>`).join('') : '')
    + (values ? vals.map((v, i) => txt(X(i), Y(v) - 5, v, { size: 9.6, w: 600, fill: color })).join('') : '')
    + (xs ? xs.map((t, i) => txt(X(i), B + 12, t, { size: 10.2, w: 500, fill: C.soft })).join('') : '') + (xlab ? txt(R + 6, B + 12, xlab, { size: 10.2, w: 500, fill: C.soft, anchor: 'end' }) : '')
    + (title ? txt(L + 4, y + 11, title, { size, w: 700, fill: color, anchor: 'start' }) : '') + (mark ? tag(x + 12, y + (h - 12) / 2, mark) : '');
};
const day3 = () => svg(480, 270, [['alt', 30, 66, [30, 40, 50, 60], '태양 고도(°)', RED, null], ['sh', 4, 15, [5, 9, 13], '그림자 길이(cm)', G, null], ['tp', 21, 30.5, [22, 25, 28], '기온(℃)', GOLD, TIMES]].map(([k, lo, hi, ticks, title, color, xs], i) => chart({ x: 0, y: i * 85, w: 480, h: xs ? 100 : 85, vals: DAY[k], lo, hi, ticks, title, color, xs, values: true })).join(''));
const dayQ = () => svg(300, 228, [['alt', 32, 61, RED, '㉠'], ['sh', 4, 14, G, '㉡'], ['tp', 21, 29.5, GOLD, '㉢']].map(([k, lo, hi, color, mark], i) => chart({ x: 0, y: i * 68, w: 300, h: i === 2 ? 90 : 72, vals: DAY[k], lo, hi, color, mark, xs: i === 2 ? TIMES : null })).join(''));

// ── 태양의 길: 남쪽을 보고 조금 위에서 본 하늘. 서울(북위 37.5도)에서 적위마다 실제 길을 계산한다.
const pathFig = (marks) => {
  const W = marks ? 300 : 480, R = marks ? 112 : 160, cx = marks ? 130 : 190, lat = rad(37.5), a = 0.11, cy = R * 1.06 + 14, H = Math.round(cy + R * a + 26), fs = marks ? 11.5 : 12;
  const at = (E, N, U) => [cx - E * R, cy - U * R + N * R * a];
  const sunAt = (dec, h) => { const d = rad(dec), t = rad(h); return [-Math.cos(d) * Math.sin(t), Math.cos(lat) * Math.sin(d) - Math.sin(lat) * Math.cos(d) * Math.cos(t), Math.sin(lat) * Math.sin(d) + Math.cos(lat) * Math.cos(d) * Math.cos(t)]; };
  const ring = Array.from({ length: 73 }, (_, i) => at(Math.sin(rad(i * 5)), Math.cos(rad(i * 5)), 0));
  const ground = `<path d="${ring.map((p, i) => (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1])).join('')}Z" fill="#dfe8cf" stroke="#8fa878" stroke-width="1"/>`;
  const list = [[23.44, RED, '하지', '76°'], [0, GOLD, '춘분과 추분', '52°'], [-23.44, G, '동지', '29°']];
  const paths = list.map(([dec, color]) => { const H0 = Math.acos(-Math.tan(lat) * Math.tan(rad(dec))) * 180 / Math.PI, pts = Array.from({ length: 61 }, (_, i) => at(...sunAt(dec, -H0 + i * H0 / 30))), noon = at(...sunAt(dec, 0)), dir = at(...sunAt(dec, -46)), dir2 = at(...sunAt(dec, -36)); return `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1])).join('')}" fill="none" stroke="${color}" stroke-width="2.4"/>` + arrow(dir[0], dir[1], dir2[0], dir2[1], { color, width: 2.4 }) + sun(f1(noon[0]), f1(noon[1]), 6); }).join('');
  const names = list.map(([dec, color, name, deg], k) => { const noon = at(...sunAt(dec, 0)), tx = marks ? 270 : 372, ty = [26, 66, 106][k]; return line([noon[0] + 8, noon[1] - 1], [tx - 4, ty - 4], color, 0.9) + (marks ? tag(tx + 9, ty - 4, '㉠㉡㉢'[k]) : txt(tx, ty, name, { size: fs, w: 700, fill: color, anchor: 'start' }) + txt(tx, ty + 14, '남중 고도 ' + deg, { size: 10.5, w: 600, fill: C.soft, anchor: 'start' })); }).join('');
  const obs = at(0, 0, 0);
  return svg(W, H, ground + line(at(-1, 0, 0), at(1, 0, 0), '#8fa878', 0.9, '4 3') + line(at(0, -1, 0), at(0, 1, 0), '#8fa878', 0.9, '4 3') + paths + `<circle cx="${obs[0]}" cy="${obs[1] - 12}" r="4" fill="${C.ink}"/><path d="M${obs[0]} ${obs[1] - 8}v9" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>` + names
    + label(f1(at(1, 0, 0)[0] - 10), f1(cy + 4), '동') + label(f1(at(-1, 0, 0)[0] + 10), f1(cy + 4), '서') + label(cx - 14, f1(at(0, -1, 0)[1] - 4), '남') + label(cx, f1(at(0, 1, 0)[1] + 15), '북'));
};

// ── 태양 고도
const altPanel = (x0, alt, name) => { const gy = 148, base = [x0 + 150, gy], H = 56, top = [base[0], gy - H], tip = [base[0] + H / Math.tan(rad(alt)), gy], d = [-Math.cos(rad(alt)), -Math.sin(rad(alt))], s = [top[0] + d[0] * 66, top[1] + d[1] * 66]; return panel(x0, 0, 236, 190) + line([x0 + 12, gy], [x0 + 224, gy], '#a89a7a', 1.4) + line(base, tip, '#4a4034', 4.5) + line(s, tip, SUN, 2) + sun(s[0], s[1], 10) + line(base, top, RED, 4.5) + arc(tip, base, top, 20) + lead([(base[0] + tip[0]) / 2, gy], (base[0] + tip[0]) / 2 - 4, gy + 10) + label((base[0] + tip[0]) / 2 - 8, gy + 19, '그림자', { size: 11 }) + label(base[0] - 8, gy - 22, '막대', { anchor: 'end', size: 11 }) + lead([tip[0] - 16, gy - 7], x0 + 196, 112, RED) + label(x0 + 194, 107, '태양 고도', { fill: RED }) + label(x0 + 118, 184, name); };
const tri = () => { const B = [70, 150], T = [70, 34], S = [222, 150]; return svg(300, 178, `${line([24, 150], [280, 150], '#a89a7a', 1.4)}${line(B, S, '#4a4034', 4.5)}${line(T, S, G, 2)}${line(B, T, RED, 5)}<circle cx="70" cy="34" r="4" fill="#8a8f96"/>${arc(B, T, S, 18, C.ink)}${arc(S, B, T, 26, C.ink)}${arc(T, S, B, 22, C.ink)}${tag(98, 126, '㉠')}${tag(176, 134, '㉡')}${tag(88, 70, '㉢')}${label(58, 96, '막대', { anchor: 'end' })}${label(176, 90, '실')}${label(146, 168, '그림자')}`); };

const gaugeFig = () => svg(480, 136, [1, 2, 3, 4].map((n, i) => { const x = i * 121.5, p = put.fit('gauge' + n, x + 4, 6, 108, 96), key = ['stick', 'string', 'shadow', 'prot'][i], name = ['막대(10 cm)', '실', '그림자', '각도기'][i], q = p.at(key), tx = [x + 66, x + 86, x + 68, x + 88][i], ty = [26, 24, 116, 26][i]; return panel(x, 0, 115.5, 136) + p.g + lead(q, tx, i === 2 ? ty - 9 : ty + 3) + label(tx, ty, name, { size: 11 }) + label(x + 57.75, 130, ['① 막대 세우기', '② 실 매달기', '③ 그림자 끝에 맞추기', '④ 각 재기'][i], { size: 10.2, fill: GD }); }).join(''));

const dayPanel = (name, x, title) => { const p = put.fit(name, x + 8, 22, 142, 138), t = (k, s, dx, dy) => { const [a, b] = p.at(k); return txt(a + dx, b + dy, s, { size: 11.5, w: 700, fill: C.ink }); }; return panel(x, 0, 157, 166) + p.g + t('e', '동', -3, 4) + t('w', '서', 3, 4) + t('s', '남', -10, 4) + t('n', '북', 0, 12) + label(x + 78, 15, title, { fill: GD }); };

const energyPanel = (name, x, w, h, title) => { const p = put.fit(name, x + 8, 24, w - 16, h - 46), l = p.at('l'), inn = p.at('in'), r = p.at('r'); const left = [l[0] - 40, l[1]]; return panel(x, 0, w, h) + p.g + line(left, l, C.ink, 1) + arc(l, left, inn, 17) + label(x + w / 2, 16, title, { fill: GD }) + label(l[0] - 20, l[1] - 12, '남중 고도', { size: 11, fill: RED, anchor: 'end' }) + line([l[0], r[1] + 22], [r[0], r[1] + 22], C.ink, 1) + line([l[0], r[1] + 18], [l[0], r[1] + 26], C.ink, 1) + line([r[0], r[1] + 18], [r[0], r[1] + 26], C.ink, 1); };

const orbitTags = (p, list) => list.map(([k, t, dx, dy]) => { const [a, b] = p.at(k); return tag(a + dx, b + dy, t); }).join('');

export const FIG = {
  // ── 01 하루 동안 태양의 높이
  altDef: () => svg(480, 190, altPanel(0, 32, '태양이 낮게 떠 있을 때') + altPanel(244, 62, '태양이 높이 떠 있을 때')),
  gauge: gaugeFig,
  measure: () => { const p = put.fit('measure', 4, 0, 472, 250), a = p.at('gauge'), b = p.at('thermo'); return svg(480, 272, p.g + lead(a, 108, 252) + label(108, 266, '태양 고도 측정기') + lead(b, 362, 252) + label(362, 266, '그늘에 매단 온도계')); },
  dayGraph: day3,
  transit: () => { const o = [150, 158], foot = [92, 134], top = [92, 46]; return svg(220, 190, `${panel(0, 0, 220, 190)}<ellipse cx="110" cy="152" rx="96" ry="22" fill="#dfe8cf"/><path d="M16 152C24 92 56 46 92 46S186 80 204 152" fill="none" stroke="${SUN}" stroke-width="2" stroke-dasharray="5 4"/>${arrow(30, 98, 45, 72, { color: SUN })}${line(o, foot, '#4a4034', 1.3)}${line(foot, top, '#8d826c', 1, '3 3')}${line(o, top, SUN, 1.6)}${arc(o, foot, top, 26)}${sun(92, 46, 10)}<circle cx="${o[0] + 8}" cy="${o[1] - 28}" r="7" fill="#3a2b22"/><path d="M${o[0] + 8} ${o[1] - 20}v13M${o[0] + 8} ${o[1] - 17}l-8 8M${o[0] + 8} ${o[1] - 17}l8 8M${o[0] + 8} ${o[1] - 7}l-6 10M${o[0] + 8} ${o[1] - 7}l6 10" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" fill="none"/>${label(14, 170, '동', { anchor: 'start' })}${label(206, 170, '서', { anchor: 'end' })}${label(92, 126, '남')}${label(92, 24, '남중한 태양')}${label(136, 112, '남중 고도', { fill: RED, anchor: 'start' })}`); },
  heatFlow: () => svg(480, 176, [['heat1', 0, '① 햇빛이 지표면을 데움', [['ray', '햇빛', 196, 46], ['ground', '지표면', 196, 154]]], ['heat2', 244, '② 지표면이 공기를 데움', [['air', '공기', 206, 40], ['ground', '지표면', 204, 154]]]].map(([n, x, title, L]) => { const p = put.fit(n, x + 8, 20, 190, 130); return panel(x, 0, 236, 176) + p.g + L.map(([k, t, tx, ty]) => lead(p.at(k), x + tx, ty - 4) + label(x + tx + (tx < 60 ? 2 : 8), ty + (tx < 60 ? -7 : 4), t)).join('') + label(x + 118, 170, title, { fill: GD }); }).join('')),
  shadowDay: () => svg(480, 166, dayPanel('shadow-am', 0, '아침 (9:30)') + dayPanel('shadow-noon', 161.5, '한낮 (12:30)') + dayPanel('shadow-pm', 323, '저녁 무렵 (15:30)')),
  altQ: tri,
  stickQ: () => { const p = put.fit('stickQ', 2, 4, 296, 146), A = p.at('a'), B = p.at('b'); return svg(300, 168, p.g + label(A[0] + 10, 163, '(가) 10 cm 막대') + label(B[0] + 22, 163, '(나) 20 cm 막대')); },
  shadowQ: () => { const p = put.fit('shadowQ', 2, 22, 296, 90), A = p.at('a'), B = p.at('b'); return svg(300, 118, p.g + label(A[0] + 4, 15, '(가)', { anchor: 'start', size: 12 }) + label(B[0] + 4, 15, '(나)', { anchor: 'start', size: 12 })); },
  dayGraphQ: dayQ,
  topviewQ: () => svg(240, 200, `${panel(0, 0, 240, 200)}${line([28, 118], [212, 118], '#b7ab8f', 0.9, '4 3')}${line([120, 24], [120, 176], '#b7ab8f', 0.9, '4 3')}${line([120, 118], [120, 70], '#4a4034', 6)}<circle cx="120" cy="118" r="6" fill="${RED}"/>${label(120, 17, '북')}${label(120, 192, '남')}${label(222, 122, '동')}${label(18, 122, '서')}${label(128, 70, '12시 30분 그림자', { anchor: 'start', size: 11.5 })}${label(112, 134, '막대', { anchor: 'end', size: 11.5 })}`),
  wrongQ: () => { const p = put.fit('wrongQ', 46, 2, 220, 180), a = p.at('stick'), b = p.at('hit'); return svg(300, 196, p.g + lead(a, 40, a[1]) + tag(30, a[1], '㉠') + lead(b, b[0] + 26, 186) + tag(b[0] + 36, 186, '㉡')); },
  angbu: () => { const p = put.fit('angbu', 110, 2, 240, 236), s = (k, t, x, y, a) => lead(p.at(k), x, y - 4) + label(x + (a === 'end' ? -4 : 4), y, t, { anchor: a }); return svg(480, 240, p.g + s('needle', '바늘', 108, 180, 'end') + s('hour', '시각선 (세로선)', 366, 56, 'start') + s('season', '절기선 (가로선)', 112, 60, 'end')); },
  // ── 02 계절이 변하는 까닭
  paths: () => pathFig(false),
  pathsQ: () => pathFig(true),
  yearGraph: () => { const x = MONTHS.map(m => m + '월'); return svg(480, 282, chart({ x: 0, y: 0, w: 480, h: 90, vals: YEAR.alt, lo: 24, hi: 82, ticks: [30, 50, 70], title: '태양의 남중 고도(°)', color: RED }) + chart({ x: 0, y: 90, w: 480, h: 90, vals: YEAR.len, lo: 9, hi: 15.6, ticks: [10, 12, 14], title: '낮의 길이(시간)', color: G }) + chart({ x: 0, y: 180, w: 480, h: 102, vals: YEAR.tp, lo: -5, hi: 30, ticks: [0, 10, 20], title: '월평균 기온(℃)', color: GOLD, xs: x })); },
  yearGraphQ: () => svg(300, 214, chart({ x: 0, y: 0, w: 300, h: 100, vals: YEAR.alt, lo: 24, hi: 82, ticks: [30, 50, 70], title: '태양의 남중 고도(°)', color: RED, xs: MONTHS, xlab: '' }) + chart({ x: 0, y: 108, w: 300, h: 106, vals: YEAR.tp, lo: -5, hi: 30, ticks: [0, 10, 20], title: '월평균 기온(℃)', color: GOLD, xs: MONTHS }) + txt(17, 97, '(월)', { size: 10.2, w: 500, fill: C.soft }) + txt(17, 211, '(월)', { size: 10.2, w: 500, fill: C.soft })),
  noonShadow: () => { const p = put.fit('noon', 4, 2, 472, 200), a = p.at('aFoot'), b = p.at('bFoot'), at = p.at('aTip'), bt = p.at('bTip'), as = p.at('aSun'), bs = p.at('bSun'); return svg(480, 214, p.g + arc(at, a, as, 16) + arc(bt, b, bs, 30) + label(at[0] + 7, at[1] - 9, '76°', { fill: RED, anchor: 'start' }) + label(bt[0] - 34, bt[1] - 6, '29°', { fill: RED, anchor: 'end' }) + label(a[0], 212, '여름 한낮', { size: 12, fill: GD }) + label((b[0] + bt[0]) / 2, 212, '겨울 한낮', { size: 12, fill: GD })); },
  flash: () => svg(480, 196, [['flash-v', 0, 170, '수직으로 비출 때'], ['flash-t', 178, 302, '30°로 비출 때']].map(([n, x, w, t]) => { const p = put.fit(n, x + 8, 8, w - 16, 162); return panel(x, 0, w, 196) + p.g + label(x + w / 2, 189, t, { fill: GD }); }).join('')),
  flashQ: () => svg(300, 150, [['flashQ-v', 0, 104, '(가)'], ['flashQ-t', 110, 190, '(나)']].map(([n, x, w, t]) => { const p = put.fit(n, x + 5, 18, w - 10, 126); return panel(x, 0, w, 150) + p.g + label(x + 8, 16, t, { anchor: 'start' }); }).join('')),
  energy: () => svg(480, 196, energyPanel('energy-summer', 0, 236, 196, '여름') + energyPanel('energy-winter', 244, 236, 196, '겨울')),
  orbit: () => { const p = put.fit('orbit', 4, 4, 472, 280); const n = p.at('n0'), k = p.at('k0'); return svg(480, 292, p.g + [['b0', '(가)', 0, 18], ['b1', '(나)', 44, 0], ['b2', '(다)', 0, 18], ['g3', '(라)', 54, -8]].map(([q, t, dx, dy]) => { const [a, b] = p.at(q); return label(a + dx, b + dy, t, { size: 12.5 }); }).join('') + lead(n, n[0] + 20, n[1] - 8) + label(n[0] + 22, n[1] - 8, '자전축', { anchor: 'start' }) + lead(k, k[0] + 14, k[1] + 34) + label(k[0] + 6, k[1] + 46, '우리나라', { anchor: 'start' })); },
  orbitQ: () => { const p = put.fit('orbitQ', 2, 12, 296, 184), n = p.at('n3'); const at = (i, dx, dy, t) => { const [x, y] = p.at('g' + i); return tag(x + dx, y + dy, t); }; const s = p.at('g0'), l = p.at('g2'); return svg(300, 214, p.g + at(0, 0, 31, '㉠') + at(1, 31, -2, '㉡') + at(2, 0, 31, '㉢') + at(3, 31, 6, '㉣') + lead(n, n[0] - 34, n[1] + 8) + label(n[0] - 37, n[1] + 14, '북극', { anchor: 'end' }) + label((s[0] + l[0]) / 2, (s[1] + l[1]) / 2 + 4, '태양', { size: 11.5 })); },
  sydney: () => svg(480, 222, [['sydney', 0, '12월의 시드니'], ['seoul', 244, '12월의 서울']].map(([n, x, t]) => { const p = put.fit(n, x + 8, 8, 220, 188); return panel(x, 0, 236, 222) + p.g + label(x + 118, 214, t, { size: 12, fill: GD }); }).join('')),
  make1: () => { const p = put.fit('make1', 8, 2, 110, 92), a = p.at('win'); return svg(150, 96, p.g + lead(a, 124, a[1] - 6) + label(128, a[1] - 3, '창', { anchor: 'start' })); },
  make2: () => { const p = put.fit('make2', 4, 12, 142, 78), a = p.at('a'), b = p.at('b'); return svg(150, 96, p.g + label(a[0], 10, '3 cm') + label(b[0], 10, '6 cm')); },
  make3: () => { const p = put.fit('make3', 2, 2, 122, 92), a = p.at('eave'); return svg(150, 96, p.g + lead(a, 124, 16) + label(126, 14, '처마', { anchor: 'start' })); },
  make4: () => svg(150, 96, put.fit('make4', 4, 2, 142, 92).g),
  // ── 단원 정리
  daySmall: () => svg(300, 108, chart({ x: 0, y: 0, w: 148, h: 108, vals: DAY.alt, lo: 32, hi: 61, color: RED, title: '태양 고도', xs: ['9:30', '', '', '12:30', '', '', '15:30'] }) + chart({ x: 152, y: 0, w: 148, h: 108, vals: DAY.sh, lo: 4, hi: 14, color: G, title: '그림자 길이', xs: ['9:30', '', '', '12:30', '', '', '15:30'] })),
  energySmall: () => svg(300, 132, energyPanel('energy-summer', 0, 147, 132, '여름') + energyPanel('energy-winter', 153, 147, 132, '겨울')),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, hide = false, fill = '#e8efe6', color = GD) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const cap = (x, y, t) => txt(x, y, t, { size: 10.5, w: 700, fill: C.soft, anchor: 'start' });
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    const Y = [46, 106, 166];
    return svg(480, 200, `${Y.map(y => link(208, 112, 174, y) + link(272, 112, 306, y)).join('')}<circle cx="240" cy="112" r="34" fill="${G}"/>${txt(240, 109, '계절의', { size: 12, w: 700, fill: '#fff' })}${txt(240, 124, '변화', { size: 12, w: 700, fill: '#fff' })}
      ${label(87, 14, '01 하루 동안의 변화', { fill: C.soft, size: 11 })}${label(393, 14, '02 계절이 변하는 까닭', { fill: C.soft, size: 11 })}
      ${cap(6, 30, '태양 고도는')}${node(0, 33, 174, '태양과 지표면이 이루는 각', false, '#f7eed3', '#6b4a08')}${cap(6, 90, '태양 고도가 높으면')}${node(0, 93, 174, '그림자가 짧다', true)}${cap(6, 150, '기온은')}${node(0, 153, 174, '남중 뒤에 가장 높다', false, '#f7eed3', '#6b4a08')}
      ${cap(312, 30, '여름')}${node(306, 33, 174, '남중 고도가 높고 낮이 길다', true)}${cap(312, 90, '남중 고도가 높으면')}${node(306, 93, 174, '받는 에너지가 많다', false, '#f7eed3', '#6b4a08')}${cap(312, 150, '계절 변화의 원인')}${node(306, 153, 174, '자전축이 기울어진 채 공전', true)}`);
  },
};
