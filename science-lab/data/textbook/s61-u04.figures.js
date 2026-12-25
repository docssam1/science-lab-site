// 6-1 4단원 「지구의 운동」 교재 그림.
// 방향 약속: 남쪽 하늘 그림은 왼쪽이 동, 오른쪽이 서. 북극 위에서 본 그림은 자전·공전이 모두 시계 반대 방향.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s61-u04.shots.js';
import { CON, fitSky, southView } from './s61-u04.stars.js';

const put = shots('s61-u04', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', NIGHT = '#1d2440', SUN = '#f2a900', RED = '#c8452f', LINE = '#9fb0d8';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const soft = (x, y, t, o = {}) => label(x, y, t, { w: 500, fill: C.soft, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const side = (p, k, x, y, t, d) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + label(x, y, t, { anchor: a }) + (d ? soft(x, y + 14, d, { size: 11.5, anchor: a }) : ''); };
const sun = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r * 1.55}" fill="#ffe9a6" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="${SUN}"/>`;
const n1 = v => +v.toFixed(1);
// 가운데 (cx, cy), 반지름 r인 원 위의 점. 각도는 3시 방향에서 시계 반대 방향으로 잰다.
const on = (cx, cy, r, deg) => [n1(cx + r * Math.cos(deg * Math.PI / 180)), n1(cy - r * Math.sin(deg * Math.PI / 180))];
const turn = (cx, cy, r, a, b, color = RED, width = 1.8) => { const p = on(cx, cy, r, a), q = on(cx, cy, r, b), h = on(cx, cy, r, b - (b > a ? 9 : -9)), dx = q[0] - h[0], dy = q[1] - h[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; return `<path d="M${p[0]} ${p[1]}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 0 : 1} ${q[0]} ${q[1]}" fill="none" stroke="${color}" stroke-width="${width}"/><path d="M${n1(q[0] + ux * 5)} ${n1(q[1] + uy * 5)}L${n1(q[0] - ux * 3 - uy * 4.5)} ${n1(q[1] - uy * 3 + ux * 4.5)}L${n1(q[0] - ux * 3 + uy * 4.5)} ${n1(q[1] - uy * 3 - ux * 4.5)}Z" fill="${color}"/>`; };

// ── 남쪽 하늘(남쪽을 보고 선 모습). base = 지평선 높이, k = 크기
const skyBase = (w, base, fill, marks = true, h = base) => `<rect x="0" y="0" width="${w}" height="${base}" rx="6" fill="${fill}"/><path d="M0 ${base - 6}q${w * 0.12} -10 ${w * 0.25} 0t${w * 0.25} 0t${w * 0.25} 0t${w * 0.25} 0V${base + 2}H0Z" fill="${fill === NIGHT ? '#2b3a2e' : '#8aa56a'}"/>${marks ? [[w * 0.06, '동'], [w / 2, '남'], [w * 0.94, '서']].map(([x, t]) => label(x, base + 17, t, { size: 12.5 })).join('') : ''}`;
const sunPos = (w, base, k, H) => { const [x, y] = southView(H, 0); return [n1(w / 2 + x * k), n1(base - 8 - y * k)]; };
const sunPath = (w, base, k) => { let d = ''; for (let H = -82; H <= 82; H += 4) d += `${d ? 'L' : 'M'}${sunPos(w, base, k, H).join(' ')}`; return `<path d="${d}" fill="none" stroke="#c98a00" stroke-width="1.2" stroke-dasharray="4 3"/>`; };
// 별자리를 남쪽 하늘의 제자리에 그린다(H = 남쪽을 지나는 때를 0으로 한 시간각)
const inSky = (id, H, w, base, k, r = 1) => { const st = CON[id].stars, all = Object.values(st), ra0 = all.reduce((s, q) => s + q[0], 0) / all.length; const at = Object.fromEntries(Object.entries(st).map(([n, q]) => { const [x, y] = southView(H - (q[0] - ra0), q[1]); return [n, [n1(w / 2 + x * k), n1(base - 8 - y * k)]]; })); return CON[id].lines.map(l => `<path d="M${l.split(' ').map(n => at[n].join(' ')).join('L')}" fill="none" stroke="${LINE}" stroke-width="1"/>`).join('') + Object.entries(st).map(([n, q]) => `<circle cx="${at[n][0]}" cy="${at[n][1]}" r="${n1((4.6 - Math.min(q[2], 3.6)) * 0.75 * r)}" fill="#fff6d8"/>`).join(''); };
const orionTop = (H, w, base, k) => { const [x, y] = southView(H, 8); return [n1(w / 2 + x * k), n1(base - 8 - y * k)]; };
// 별자리 하나(또는 여럿)를 네모 칸에
const stars = (ids, x, y, w, h, r = 1) => { const at = fitSky(ids, x, y, w, h); return ids.map(i => CON[i].lines.map(l => `<path d="M${l.split(' ').map(n => at[i][n].join(' ')).join('L')}" fill="none" stroke="${LINE}" stroke-width="1"/>`).join('') + Object.entries(CON[i].stars).map(([n, q]) => `<circle cx="${at[i][n][0]}" cy="${at[i][n][1]}" r="${n1((4.8 - Math.min(q[2], 3.8)) * 0.75 * r)}" fill="#fff6d8"/>`).join('')).join(''); };
const nightBox = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${NIGHT}"/>`;

// ── 북극 위에서 본 지구. 태양 쪽 절반이 밝다(from = 태양이 있는 쪽의 각도)
const topEarth = (cx, cy, r, from = 180) => { const a = on(cx, cy, r, from + 90), b = on(cx, cy, r, from - 90); return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2c4268"/><path d="M${a[0]} ${a[1]}A${r} ${r} 0 0 1 ${b[0]} ${b[1]}Z" fill="#8fc3e8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#24344f" stroke-width="1"/>`; };
const kid = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" stroke="#5a3b00" stroke-width="1.3"/>`;
const sunRays = (x, y1, y2, dir = 1) => [0, 1, 2].map(i => arrow(x, y1 + (y2 - y1) * i / 2, x + 30 * dir, y1 + (y2 - y1) * i / 2, { color: SUN, width: 2 })).join('');
// from 180: 태양이 왼쪽. names = [[각도, 이름]]
const dayRing = (from, names, sunText = '태양 빛') => { const cx = 240, cy = 122, r = 64, left = from === 180; return svg(480, 244, `${panel(0, 0, 480, 244)}${topEarth(cx, cy, r, from)}<circle cx="${cx}" cy="${cy}" r="3.4" fill="#fff"/>${label(cx, cy + 18, '북극', { fill: '#fff' })}${turn(cx, cy, r + 13, 20, 70)}${turn(cx, cy, r + 13, 200, 250)}${names.map(([deg, t]) => { const p = on(cx, cy, r - 1, deg), c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), q = on(cx, cy, r + 25, deg); return kid(p[0], p[1], 7) + label(q[0] + (c > 0.5 ? 0 : c < -0.5 ? 0 : 0), q[1] + (s > 0.5 ? -1 : s < -0.5 ? 10 : 4), t, { size: 12, anchor: c > 0.5 ? 'start' : c < -0.5 ? 'end' : 'middle' }); }).join('')}${sunRays(left ? 24 : 456, 92, 152, left ? 1 : -1)}${label(left ? 46 : 434, 178, sunText)}`); };

// 문제 칸에 들어가는 좁은 판(폭 300)
const dayRingQ = (from, names) => { const cx = 150, cy = 104, r = 54, left = from === 180; return svg(300, 208, `${panel(0, 0, 300, 208)}${topEarth(cx, cy, r, from)}<circle cx="${cx}" cy="${cy}" r="3" fill="#fff"/>${label(cx, cy + 18, '북극', { fill: '#fff' })}${turn(cx, cy, r + 13, 22, 68)}${turn(cx, cy, r + 13, 202, 248)}${names.map(([deg, t]) => { const p = on(cx, cy, r - 1, deg), c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), q = on(cx, cy, r + 17, deg); return kid(p[0], p[1], 7) + label(q[0], q[1] + (s > 0.5 ? -2 : s < -0.5 ? 12 : 5), t, { size: 14, anchor: c > 0.5 ? 'start' : c < -0.5 ? 'end' : 'middle' }); }).join('')}${sunRays(left ? 14 : 286, 76, 132, left ? 1 : -1)}${label(left ? 30 : 270, 154, '태양 빛', { size: 12.5 })}`); };
const ringSmall = marks => { const cx = 150, cy = 101, rx = 66, ry = 40; const pos = deg => [n1(cx + rx * Math.cos(deg * Math.PI / 180)), n1(cy - ry * Math.sin(deg * Math.PI / 180))]; let out = `${panel(0, 0, 300, 202)}<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#9a8a66" stroke-width="1.2" stroke-dasharray="5 4"/>${sun(cx, cy, 12)}${label(cx, cy + 26, '태양', { size: 12 })}`;
  for (const d of [45, 135, 225, 315]) out += arrow(...pos(d - 7), ...pos(d + 7), { color: '#8a6a2a', width: 2 });
  [90, 180, 270, 0].forEach((deg, i) => { const [x, y] = pos(deg); out += topEarth(x, y, 11, (deg + 180) % 360) + tag(x + [-23, 0, -23, 0][i], y + [-2, -23, 2, -23][i], marks[i]); });
  const card2 = (x, y, w, t) => nightBox(x, y, w, 30) + label(x + w / 2, y + 20, t, { size: 12.5, fill: '#fff' });
  return svg(300, 202, out + card2(102, 3, 96, '사자자리') + card2(2, 113, 78, '여름 별자리') + card2(94, 169, 112, '페가수스자리') + card2(221, 113, 76, '오리온')); };

// ── 태양 둘레를 도는 지구와 계절 별자리(북극 위에서 봄). 봄 위, 여름 왼쪽, 가을 아래, 겨울 오른쪽
const SEAT = [[90, '봄', ['leo'], '사자자리'], [180, '여름', ['cygnus', 'lyra', 'aquila'], '백조·거문고|독수리자리'], [270, '가을', ['pegasus'], '페가수스자리'], [0, '겨울', ['orion'], '오리온자리']];
const ringMap = ({ marks = null, cards = true, names = true } = {}) => { const cx = 240, cy = 148, rx = 122, ry = 66; const pos = deg => [n1(cx + rx * Math.cos(deg * Math.PI / 180)), n1(cy - ry * Math.sin(deg * Math.PI / 180))];
  const box = { 90: [192, 0, 96, 40], 180: [0, 112, 92, 50], 270: [192, 232, 96, 40], 0: [388, 112, 92, 50] };
  let out = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#9a8a66" stroke-width="1.2" stroke-dasharray="5 4"/>${sun(cx, cy, 18)}${label(cx, cy + 40, '태양', { size: 14 })}`;
  for (const d of [45, 135, 225, 315]) { const p = pos(d - 6), q = pos(d + 6); out += arrow(p[0], p[1], q[0], q[1], { color: '#8a6a2a', width: 2 }); }
  SEAT.forEach(([deg, season, ids, name], i) => { const [x, y] = pos(deg), [bx, by, bw, bh] = box[deg], from = (deg + 180) % 360;
    out += topEarth(x, y, 15, from) + `<path d="M${x} ${y}l13 0" stroke="${RED}" stroke-width="2"/><circle cx="${x + 13}" cy="${y}" r="2.4" fill="${RED}"/><circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`;
    const off = { 90: [-32, 6], 180: [0, -23], 270: [-32, 6], 0: [0, -23] }[deg]; out += marks ? tag(x + off[0], y + off[1], marks[i]) : label(x + off[0], y + off[1], season, { size: 14 });
    if (cards) { out += nightBox(bx, by, bw, bh) + stars(ids, bx + 8, by + 6, bw - 16, bh - 12, 0.7); if (names) out += name.split('|').map((t, k) => label(bx + bw / 2, by + bh + 16 + k * 17, t, { size: 14 })).join(''); } });
  return svg(480, 296, out); };

const seasonCard = (x, y, w, h, ids, t) => nightBox(x, y, w, h) + stars(ids, x + 12, y + 8, w - 24, h - 16) + label(x + w / 2, y + h + 15, t, { size: 12 });

export const FIG = {
  // ── 01 하루 동안의 변화
  sunwatch: () => { const p = put.fit('sunwatch', 70, 22, 340, 224); const big = { size: 16 }; return svg(480, 250, `${p.g}${label(240, 18, '남 (바라보는 쪽)', big)}${arrow(240, 70, 240, 30, { color: G, width: 2.6 })}${label(30, 150, '동', { size: 20 })}${arrow(108, 144, 52, 144, { color: C.ink, width: 2 })}${label(450, 150, '서', { size: 20 })}${arrow(372, 144, 428, 144, { color: C.ink, width: 2 })}${lead(p.at('glass'), 330, 52)}${label(334, 57, '태양 관측 안경', { ...big, anchor: 'start' })}${lead(p.at('compass'), 404, 214)}${label(408, 219, '나침반', { ...big, anchor: 'start' })}`); },
  dirSouth: () => { const cx = 150; return svg(300, 190, `${panel(0, 0, 300, 190)}${label(cx, 22, '남 (바라보는 쪽)', { size: 12.5 })}${arrow(cx, 92, cx, 34, { color: G, width: 2.4 })}<circle cx="${cx}" cy="112" r="17" fill="#f3cda6"/><path d="M${cx - 17} 112a17 17 0 0 0 34 0Z" fill="#3a2b22"/><path d="M${cx - 34} 142q34 -24 68 0v8h-68Z" fill="#d98a3a"/>${arrow(112, 116, 62, 116, { color: C.ink })}${arrow(188, 116, 238, 116, { color: C.ink })}${label(38, 121, '동', { size: 15 })}${label(262, 121, '서', { size: 15 })}${soft(38, 140, '왼손 쪽')}${soft(262, 140, '오른손 쪽')}${label(cx, 176, '북 (등 뒤)', { size: 12.5 })}`); },
  sunPathDay: () => { const b = 190, k = 112; return svg(480, 214, `${skyBase(480, b, '#dff0fb')}${sunPath(480, b, k)}${[[-60, '오전 8시 30분'], [-30, '10시 30분'], [0, '낮 12시 30분'], [30, '2시 30분'], [60, '오후 4시 30분']].map(([H, t]) => { const [x, y] = sunPos(480, b, k, H); return sun(x, y, 9) + label(x, y + 27, t); }).join('')}${arrow(196, 22, 284, 22, { color: RED, width: 2.4 })}${label(240, 16, '움직이는 방향', { fill: RED })}`); },
  sunQ: () => { const b = 150, k = 68; return svg(300, 174, `${skyBase(300, b, '#dff0fb', false)}${sunPath(300, b, k)}${[[-55, '㉡'], [0, '㉢'], [55, '㉠']].map(([H, t]) => { const [x, y] = sunPos(300, b, k, H); return sun(x, y, 8) + tag(x, y + 25, t); }).join('')}${label(20, 167, '(가)', { size: 12.5 })}${label(150, 167, '남', { size: 12.5 })}${label(280, 167, '(나)', { size: 12.5 })}`); },
  starMove: () => { const b = 196, k = 112; return svg(480, 220, `${skyBase(480, b, NIGHT)}${[-32, 0, 32].map(H => inSky('orion', H, 480, b, k)).join('')}${[[-32, '저녁 7시'], [0, '밤 9시'], [32, '밤 11시']].map(([H, t]) => { const [x, y] = orionTop(H, 480, b, k); return label(x, y - 26, t, { fill: '#ffe9a6' }); }).join('')}${arrow(186, 14, 294, 14, { color: '#ff9d7a', width: 2.2 })}`); },
  starQ: () => { const b = 160, k = 72; return svg(300, 184, `${skyBase(300, b, NIGHT)}${[[-48, '㉢'], [0, '㉠'], [48, '㉡']].map(([H, t]) => { const [x, y] = orionTop(H, 300, b, k); return inSky('orion', H, 300, b, k, 0.8) + tag(x, y - 16, t); }).join('')}`); },
  starOne: () => svg(300, 160, `${nightBox(40, 0, 220, 160)}${stars(['orion'], 60, 12, 180, 136, 1.2)}`),
  program: () => { const p = put.fit('program', 0, 0, 360, 214); return svg(360, 216, p.g); },
  globeSpin: () => { const p = put.fit('globe-spin', 96, 4, 108, 190), o = { size: 15.5 }; const cl = (k, x, y, t) => { const a = x < p.at(k)[0] ? 'end' : 'start'; return lead(p.at(k), x + (a === 'end' ? 4 : -4), y - 5) + label(x, y, t, { ...o, anchor: a }); }; return svg(300, 200, `${p.g}${cl('north', 228, 22, '북극')}${cl('korea', 230, 88, '우리나라')}${cl('spin', 224, 148, '자전 방향')}${label(224, 168, '서 → 동', { ...o, anchor: 'start' })}${cl('south', 72, 176, '남극')}`); },
  globeAxisQ: () => { const p = put.fit('globe-spin', 96, 4, 108, 190); return svg(300, 200, `${p.g}${lead(p.at('north'), 224, 20)}${tag(238, 18, '㉠')}${lead(p.at('spin'), 224, 150)}${tag(238, 150, '㉡')}`); },
  spinTop: () => dayRingPlain(),
  chairExp: () => { const p = put.fit('chair', 0, 22, 360, 180), o = { size: 14 }; const s = p.at('shelf'), q = p.at('plant'), a = p.at('arrow'); return svg(360, 226, `${p.g}${label(s[0], 18, '책장', o)}${lead(s, s[0], 24)}${label(q[0], 18, '화분', o)}${lead(q, q[0], 24)}${label(180, 220, '의자를 돌리는 방향', o)}${lead(a, 180, 204)}`); },
  chairQ: () => { const p = put.fit('chair', 10, 0, 280, 144); return svg(300, 162, `${p.g}${label(150, 157, '의자: 시계 반대 방향')}`); },
  lampDay: () => { const a = put.fit('day-noon', 4, 24, 228, 130), b = put.fit('day-night', 248, 24, 228, 130); return svg(480, 176, `${panel(0, 0, 234, 176)}${panel(246, 0, 234, 176)}${a.g}${b.g}${label(117, 18, '(가) 우리나라가 전등 쪽', { size: 12 })}${label(363, 18, '(나) 반 바퀴 돌린 뒤', { size: 12 })}${label(117, 168, '우리나라는 낮')}${label(363, 168, '우리나라는 밤')}`); },
  lampQ: () => { const a = put.fit('day-night', 20, 4, 260, 150); return svg(300, 158, `${a.g}${side(a, 'korea', 250, 148, '우리나라', '')}`); },
  fourTimes: () => dayRingQ(180, [[180, '낮'], [270, '저녁'], [0, '밤'], [90, '새벽']]),
  fourQ: () => dayRingQ(0, [[90, '㉠'], [180, '㉡'], [270, '㉢'], [0, '㉣']]),
  dawnQ: () => dayRingQ(180, [[90, '(가)'], [270, '(나)']]),

  // ── 02 일 년 동안의 변화
  orbit3d: () => { const p = put.fit('orbit', 20, 0, 440, 280); return svg(480, 282, `${p.g}${[['b0', '여름', -2, 31], ['g1', '가을', -52, 16], ['b2', '겨울', 2, 31], ['g3', '봄', -50, 0]].map(([k, t, dx, dy]) => { const [x, y] = p.at(k); return label(x + dx, y + dy, t, { size: 12.5 }); }).join('')}${side(p, 'n3', 342, 22, '자전축은 늘', '같은 쪽으로 기울어요')}`); },
  ringFull: () => ringMap(),
  ringQ: () => ringSmall(['㉠', '㉡', '㉢', '㉣']),
  seasons: () => svg(480, 268, `${seasonCard(0, 0, 234, 112, ['leo'], '봄 · 사자자리')}${seasonCard(246, 0, 234, 112, ['cygnus', 'lyra', 'aquila'], '여름 · 백조·거문고·독수리자리')}${seasonCard(0, 136, 234, 112, ['pegasus'], '가을 · 페가수스자리')}${seasonCard(246, 136, 234, 112, ['orion', 'gemini'], '겨울 · 오리온·쌍둥이자리')}`),
  summer3: () => svg(480, 176, `${nightBox(0, 0, 480, 176)}${(() => { const at = fitSky(['cygnus', 'lyra', 'aquila'], 90, 14, 300, 150); const p = [at.cygnus.den, at.lyra.veg, at.aquila.alt]; return `<path d="M${p.map(q => q.join(' ')).join('L')}Z" fill="none" stroke="#ffd36a" stroke-width="1" stroke-dasharray="4 3"/>` + stars(['cygnus', 'lyra', 'aquila'], 90, 14, 300, 150, 1.1) + [[at.cygnus.sad, '백조자리', -52, -2, 'end'], [at.lyra.she, '거문고자리', 20, 16, 'start'], [at.aquila.alt, '독수리자리', -44, 6, 'end']].map(([q, t, dx, dy, a]) => label(q[0] + dx, q[1] + dy, t, { anchor: a, fill: '#fff', size: 12 })).join(''); })()}`),
  seasonQ: () => svg(300, 210, [[0, 0, ['pegasus'], '(가)'], [154, 0, ['leo'], '(나)'], [0, 108, ['orion'], '(다)'], [154, 108, ['lyra', 'cygnus', 'aquila'], '(라)']].map(([x, y, ids, t]) => nightBox(x, y, 146, 100) + stars(ids, x + 14, y + 18, 118, 72, 0.85) + label(x + 8, y + 16, t, { anchor: 'start', fill: '#fff' })).join('')),
  role: () => { const p = put.fit('role', 42, 14, 276, 224), o = { size: 15 }; const n = (k, x, y, t) => { const at = p.at(k), a = x < at[0] ? 'end' : 'start'; return lead(at, x + (a === 'end' ? 4 : -4), y - 5) + label(x, y, t, { ...o, anchor: a }); }; return svg(360, 244, `${p.g}${n('k0', 270, 18, '봄')}${n('k1', 40, 62, '여름')}${n('k2', 292, 224, '가을')}${n('k3', 320, 74, '겨울')}${n('earth', 48, 188, '지구')}${n('lamp', 92, 18, '태양(전등)')}`); },
  roleQ: () => { const p = put.fit('role', 30, 0, 240, 164); return svg(300, 166, p.g); },
  orbitQ: () => { const p = put.fit('orbit', 20, 0, 260, 166); return svg(300, 168, p.g); },
  orionMonth: () => { const b = 196, k = 112; return svg(480, 220, `${skyBase(480, b, NIGHT)}${[-44, 0, 44].map(H => inSky('orion', H, 480, b, k)).join('')}${[[-44, '12월 15일'], [0, '2월 1일'], [44, '3월 15일']].map(([H, t]) => { const [x, y] = orionTop(H, 480, b, k); return label(x, y - 24, t, { fill: '#ffe9a6', size: 13 }); }).join('')}`); },
  monthQ: () => { const b = 160, k = 72; return svg(300, 184, `${skyBase(300, b, NIGHT)}${[[-48, '(다)'], [0, '(가)'], [48, '(나)']].map(([H, t]) => { const [x, y] = orionTop(H, 300, b, k); return inSky('orion', H, 300, b, k, 0.8) + label(x, y - 14, t, { fill: '#ffe9a6' }); }).join('')}`); },

  // ── 융합 읽기
  foucault: () => { const p = put.fit('foucault', 120, 0, 240, 232); return svg(480, 234, `${p.g}${side(p, 'wire', 344, 66, '긴 줄', '약 67 m')}${side(p, 'bob', 366, 170, '무거운 추', '약 28 kg')}${side(p, 'trace', 108, 170, '모래에 남는', '추가 지난 자국')}`); },
  leapYears: () => svg(480, 150, `${[['2025', '365일'], ['2026', '365일'], ['2027', '365일'], ['2028', '366일']].map(([y, d], i) => { const x = i * 122, leap = i === 3; return `<rect x="${x}" y="22" width="114" height="92" rx="8" fill="${leap ? '#f7e3a8' : '#f7f2e7'}"/><rect x="${x}" y="22" width="114" height="24" rx="8" fill="${G}"/>${label(x + 57, 39, `${y}년 2월`, { fill: '#fff' })}${label(x + 57, 80, leap ? '29일' : '28일', { size: 22, fill: leap ? RED : C.ink })}${label(x + 57, 102, leap ? '까지(윤년)' : '까지', { size: 11.5 })}${soft(x + 57, 132, `1년 ${d}`)}`; }).join('')}${label(240, 13, '남는 약 4분의 1일이 네 번 모여 하루가 돼요')}`),

  // ── 창의 탐구
  make1: () => { const p = put.fit('make1', 4, 0, 292, 150); return svg(300, 152, p.g); },
  make2: () => { const p = put.fit('make2', 4, 0, 292, 150); return svg(300, 152, p.g); },
  make3: () => { const p = put.fit('make3', 4, 0, 292, 150); return svg(300, 152, p.g); },
  make4: () => { const p = put.fit('make4', 4, 0, 292, 150); return svg(300, 152, p.g); },

  // ── 단원 정리
  sumDay: () => { const b = 118, k = 60; return svg(300, 140, `${skyBase(300, b, '#dff0fb')}${sunPath(300, b, k)}${[-55, 0, 55].map(H => sun(...sunPos(300, b, k, H), 8)).join('')}${arrow(112, 20, 188, 20, { color: RED, width: 2.4 })}${label(150, 80, '하루 동안')}`); },
  sumYear: () => svg(300, 150, `${panel(0, 0, 300, 150)}<ellipse cx="150" cy="76" rx="92" ry="44" fill="none" stroke="#9a8a66" stroke-width="1.2" stroke-dasharray="5 4"/>${sun(150, 76, 12)}${[[90, '봄', 0, -20], [180, '여름', -32, 4], [270, '가을', 0, 24], [0, '겨울', 32, 4]].map(([d, t, dx, dy]) => { const x = 150 + 92 * Math.cos(d * Math.PI / 180), y = 76 - 44 * Math.sin(d * Math.PI / 180); return topEarth(x, y, 9, (d + 180) % 360) + label(x + dx, y + dy, t); }).join('')}${[45, 225].map(d => { const q = a => [150 + 92 * Math.cos(a * Math.PI / 180), 76 - 44 * Math.sin(a * Math.PI / 180)]; return arrow(...q(d - 8), ...q(d + 8), { color: '#8a6a2a', width: 2 }); }).join('')}`),

  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, hide = false, fill = '#e8efe6', color = GD) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const cap = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.soft, anchor: 'start' });
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    const Y = [46, 106, 166];
    return svg(480, 200, `${Y.map(y => link(208, 112, 174, y) + link(272, 112, 306, y)).join('')}<circle cx="240" cy="112" r="34" fill="${G}"/>${txt(240, 109, '지구의', { size: 12, w: 700, fill: '#fff' })}${txt(240, 124, '운동', { size: 12, w: 700, fill: '#fff' })}
      ${label(87, 14, '01 자전', { fill: C.soft })}${label(393, 14, '02 공전', { fill: C.soft })}
      ${cap(6, 30, '지구는 하루에')}${node(0, 33, 174, '서에서 동으로 한 바퀴', true)}${cap(6, 90, '그래서 태양과 별은')}${node(0, 93, 174, '동→남→서로 보여요', false, '#f7eed3', '#6b4a08')}${cap(6, 150, '태양 빛을 받는 쪽은')}${node(0, 153, 174, '낮, 반대쪽은 밤', true)}
      ${cap(312, 30, '지구는 일 년에')}${node(306, 33, 174, '태양 둘레를 한 바퀴', false, '#f7eed3', '#6b4a08')}${cap(312, 90, '계절에 따라')}${node(306, 93, 174, '밤에 보이는 별자리', false, '#f7eed3', '#6b4a08')}${cap(312, 150, '태양과 같은 쪽 별자리는')}${node(306, 153, 174, '볼 수 없어요', true)}`);
  },
};
function dayRingPlain() { const cx = 110, cy = 100, r = 62; return svg(300, 196, `${panel(0, 0, 300, 196)}${topEarth(cx, cy, r, 0)}<circle cx="${cx}" cy="${cy}" r="3.4" fill="#fff"/>${label(cx, cy + 20, '북극', { size: 15, fill: '#fff' })}${turn(cx, cy, r + 14, 30, 150)}${turn(cx, cy, r + 14, 210, 330)}${sun(262, cy, 16)}${label(262, cy + 40, '태양', { size: 15.5 })}${label(cx, 17, '시계 반대 방향', { size: 15.5, fill: RED })}`); }
