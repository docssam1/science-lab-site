// 5-2 3단원 「날씨와 우리 생활」 교재 그림. 3D로 찍은 그림(tools/textbook-3d)에 이름표와 화살표만 여기서 얹는다.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s52-u03.shots.js';

const put = shots('s52-u03', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', HOT = '#b4512e', COLD = '#2a6f97';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const small = (x, y, t, o = {}) => txt(x, y, t, { size: 10.2, w: 500, fill: C.soft, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const pill = (x, y, t, { fill = '#fff', color = C.ink, size = 11.5 } = {}) => { const w = t.length * size * 0.92 + 14; return `<rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="20" rx="10" fill="${fill}" stroke="#cdbfa3" stroke-width=".8"/>${txt(x, y + 4, t, { size, w: 700, fill: color })}`; };
const side = (p, k, x, y, t) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }); };
// 가로 카드
const cards = (list, { w = 480, h = 118, gap = 8, marks = null } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 33 : a ? 21 : 6, top = marks ? 18 : 6; return panel(x, 0, cw, h) + put.fit(name, x + 5, top, cw - 10, h - foot - top - 3).g + (a ? txt(x + cw / 2, h - (b ? 19 : 7), a, { size: 11.5, w: 700, fill: C.ink }) : '') + (b ? small(x + cw / 2, h - 6, b) : '') + (marks ? txt(x + 7, 15, marks[i], { size: 11.5, w: 700, fill: C.ink, anchor: 'start' }) : ''); }).join('')); };
// 문제용 2×2
const quad = (list, marks, { w = 260, h = 210 } = {}) => svg(w, h, list.map((name, i) => { const cw = (w - 6) / 2, ch = (h - 6) / 2, x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + put.fit(name, x + 8, y + 16, cw - 16, ch - 20).g + txt(x + 7, y + 14, marks[i], { size: 12, w: 700, fill: C.ink, anchor: 'start' }); }).join(''));
// 구름의 양: 열 칸 동그라미
const skyCircle = (cx, cy, r, n) => { let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#bfe0f3"/>`; for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i * Math.PI / 5, a1 = a0 + Math.PI / 5; s += `<path d="M${cx} ${cy}L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)}A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}Z" fill="#c4c9cf"/>`; } for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; s += `<line x1="${cx}" y1="${cy}" x2="${cx + r * Math.cos(a)}" y2="${cy + r * Math.sin(a)}" stroke="#fff" stroke-width=".8"/>`; } return s + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="1"/>`; };
// 공기 알갱이 상자
const dots = (x, y, w, h, cols, rows, color) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/>`; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) s += `<circle cx="${x + (i + 0.5) * w / cols + ((j * 7 + i * 3) % 5 - 2) * 1.2}" cy="${y + (j + 0.5) * h / rows + ((i * 5 + j) % 4 - 1.5) * 1.3}" r="3.6" fill="${color}"/>`; return s; };
// 바닷가 단면과 바람 화살표. dir: 1 바다 → 육지(낮), -1 육지 → 바다(밤)
// 머리가 작은 화살표(폭 12)
const slim = (x1, y1, x2, y2, { color = GD, width = 3.5, dash = '' } = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), n = Math.sin(a), bx = x2 - 11 * c, by = y2 - 11 * n; return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/><path d="M${x2} ${y2}L${bx + 6 * n} ${by - 6 * c}L${bx - 6 * n} ${by + 6 * c}Z" fill="${color}"/>`; };
// 바닷가 단면. 화살표가 있으면 위쪽을 하늘로 비워 바람을 그린다. night면 육지 → 바다(밤)
// 해와 달은 왼쪽 위 빈 하늘에 둔다(바람 화살표·이름표와 겹치지 않게)
const orb = (night, x, y, r) => night ? `<path d="M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y}A${r * 0.8} ${r * 0.8} 0 0 1 ${x} ${y - r}Z" fill="#f2cf5b"/>` : `<circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="#ffbe2e"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${x + r * 0.95 * Math.cos(a)}" y1="${y + r * 0.95 * Math.sin(a)}" x2="${x + r * 1.3 * Math.cos(a)}" y2="${y + r * 1.3 * Math.sin(a)}" stroke="#f5a623" stroke-width="2.4" stroke-linecap="round"/>`; }).join('');
const coast = (night, { w = 480, h = 236, arrows = true, names = true } = {}) => {
  const top = arrows ? 98 : Math.round(h * 0.26), p = put.fit(night ? 'coast-night' : 'coast-day', 4, top, w - 8, h - top - 4), sx = p.at('sL')[0], lx = p.at('lL')[0];
  let s = panel(0, 0, w, h, night ? '#dbe0ec' : '#eef6fa') + p.g + orb(night, 26, 24, 13);
  if (arrows) { const low = 80, high = 22, from = night ? lx : sx, to = night ? sx : lx, back = { color: '#8a8272', width: 2, dash: '6 4' };
    s += slim(from, low, to, low) + pill((sx + lx) / 2, low - 16, night ? '육풍' : '해풍') + slim(to, high, from, high, back) + slim(to, low - 12, to, high + 8, back) + slim(from, high + 8, from, low - 12, back);
    s += pill(sx - 42, low, night ? '저기압' : '고기압', { color: night ? HOT : COLD }) + pill(lx + 42, low, night ? '고기압' : '저기압', { color: night ? COLD : HOT }); }
  if (names) s += pill(p.at('sea')[0], h - 16, '바다') + pill(p.at('land')[0], h - 16, '육지');
  return svg(w, h, s);
};
const beach = () => { const W = 300, H = 196, T = [6, 9, 12, 15, 18, 21, 24], L = [19, 23, 27, 29, 24, 20, 19], S = [21, 21.5, 22, 23, 23, 22.5, 22], X = i => 46 + i * 39, Y = v => 154 - (v - 16) * 9.6;
  let s = panel(0, 0, W, H); for (let v = 16; v <= 30; v += 2) s += `<line x1="40" x2="${X(6) + 8}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ddd2bb" stroke-width=".8"/>` + small(30, Y(v) + 3.5, String(v));
  T.forEach((t, i) => { s += small(X(i), 170, `${t}시`); });
  const line = (V, color, dash) => `<polyline points="${V.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2.2" ${dash ? 'stroke-dasharray="6 3"' : ''}/>` + V.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="3" fill="${color}"/>`).join('');
  s += line(L, HOT) + line(S, COLD, true) + small(20, 14, '℃') + `<line x1="86" x2="108" y1="185" y2="185" stroke="${HOT}" stroke-width="2.2"/>` + label(112, 189, '육지', { anchor: 'start' }) + `<line x1="170" x2="192" y1="185" y2="185" stroke="${COLD}" stroke-width="2.2" stroke-dasharray="6 3"/>` + label(196, 189, '바다', { anchor: 'start' });
  s += small(X(3), Y(29) - 7, '29', { fill: HOT }) + small(X(3), Y(23) + 14, '23', { fill: COLD }) + small(X(0), Y(19) + 14, '19', { fill: HOT }) + small(X(0), Y(21) - 7, '21', { fill: COLD }) + small(X(6), Y(19) + 14, '19', { fill: HOT }) + small(X(6), Y(22) - 7, '22', { fill: COLD }) + small(X(5), Y(20) + 14, '20', { fill: HOT }) + small(X(5), Y(22.5) - 7, '22.5', { fill: COLD });
  return svg(W, H, s); };
const map1 = (q) => { const W = 300, H = 196;
  // 왼쪽 위에서 오른쪽 아래로 이어지는 해안선
  const coastLine = 'M0 0H214C206 14 190 18 192 32C194 46 214 48 212 62C210 76 186 76 176 90C168 102 182 114 172 126C160 140 138 130 128 144C120 156 134 168 122 180C116 188 106 190 104 196H0Z';
  const rings = (cx, cy) => [18, 31, 44].map(r => `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.22}" ry="${r}" fill="none" stroke="#6f6a58" stroke-width="1"/>`).join('');
  return svg(W, H, `${panel(0, 0, W, H, '#dcebf2')}<path d="${coastLine}" fill="#e9dfc4" stroke="#8f8262" stroke-width="1.4" stroke-linejoin="round"/>${rings(72, 80)}${rings(230, 126)}
  ${txt(72, 86, '고', { size: 18, w: 800, fill: COLD })}${txt(230, 132, '저', { size: 18, w: 800, fill: HOT })}${q ? tag(72, 58, '가') + tag(230, 104, '나') : slim(132, 98, 170, 110) + pill(154, 84, '바람')}`); };
const hiLoBody = () => { const col = (x, n, name, color) => { let s = ''; for (let j = 0; j < n; j++) for (let i = 0; i < 4; i++) s += `<circle cx="${x - 27 + i * 18 + ((j % 2) * 5)}" cy="${112 - j * 14}" r="3.8" fill="${color}"/>`; return s + pill(x, 138, name); }; return svg(480, 154, `${panel(0, 0, 480, 154)}<line x1="20" x2="460" y1="121" y2="121" stroke="#8a6b45" stroke-width="3"/>${col(90, 7, '(가) 고기압', COLD)}${col(240, 5, '(나) 중간', '#6f8f7a')}${col(390, 3, '(다) 저기압', HOT)}${small(240, 16, '점이 많을수록 위에서 누르는 공기가 많아 기압이 높아요')}`); };
const threeFig = (marks) => { const p = put.fit('scape-all', 8, 4, 388, 250), d = put.fit('meadow', 372, 176, 104, 66); const pts = [['cloud', 430, 46, marks ? '㉠' : '구름'], ['fog', 430, 122, marks ? '㉡' : '안개']];
  return svg(480, 254, `${panel(0, 0, 480, 254, '#eef4f6')}${p.g}<rect x="368" y="170" width="108" height="78" rx="6" fill="#fff" stroke="#cdbfa3"/>${d.g}<path d="M${p.at('grass')[0]} ${p.at('grass')[1]}L368 205" stroke="${C.ink}" stroke-width=".9"/><circle cx="${p.at('grass')[0]}" cy="${p.at('grass')[1]}" r="2" fill="${C.ink}"/>${pts.map(([k, x, y, t]) => lead(p.at(k), x - 18, y) + (marks ? tag(x, y, t) : pill(x, y, t))).join('')}${marks ? tag(462, 162, '㉢') : pill(446, 164, '이슬')}`); };
const pairShots = (a, b, { w = 300, h = 150, ma = '(가)', mb = '(나)', fill = '#f7f2e7' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h, fill) + put.fit(n, x + 6, 18, cw - 12, h - 24).g + txt(x + 8, 15, m, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' })).join('')); };
const dewCups = (w = 440, h = 176) => { const a = put.fit('cup-cold', 46, 6, 130, 140), b = put.fit('cup-room', 266, 6, 130, 140); return svg(w, h, `${panel(0, 0, 216, h)}${panel(224, 0, 216, h)}${a.g}${b.g}${side(a, 'drop', 188, 92, '물방울')}${label(108, 166, '얼음물이 든 컵')}${label(332, 166, '실온의 물이 든 컵')}`); };

export const FIG = {
  tools: () => cards([['i-thermo', '기온', '온도계'], ['i-hygro', '습도', '습도계'], ['i-vane', '풍향', '풍향계'], ['i-anemo', '풍속', '풍속계'], ['i-gauge', '강수량', '우량계']], { h: 128 }),
  toolsQ: () => quad(['i-thermo', 'i-hygro', 'i-gauge', 'i-anemo'], ['㉠', '㉡', '㉢', '㉣']),
  sky: () => svg(440, 112, [[70, 2, '맑음', '구름의 양 2'], [220, 7, '구름 많음', '구름의 양 7'], [370, 10, '흐림', '구름의 양 10']].map(([x, n, a, b]) => skyCircle(x, 40, 34, n) + label(x, 92, a, { size: 12 }) + small(x, 106, b)).join('')),
  skyQ: () => svg(264, 104, [[44, 7, '(가)'], [132, 10, '(나)'], [220, 2, '(다)']].map(([x, n, t]) => skyCircle(x, 44, 40, n) + label(x, 100, t, { size: 12 })).join('')),
  life: () => cards([['laundry', '빨래 말리기'], ['humid', '가습기'], ['kid-warm', '추운 날'], ['kid-sun', '더운 날']], { h: 126 }),
  kidQ: () => quad(['laundry', 'humid', 'kid-warm', 'kid-sun'], ['(가)', '(나)', '(다)', '(라)']),
  farm: () => { const p = put.fit('greenhouse', 4, 4, 292, 130); return svg(300, 154, `${panel(0, 0, 300, 154)}${p.g}${label(150, 148, '비바람을 막는 온실', { size: 11.5 })}`); },
  dewLab: () => dewCups(),
  dewQ: () => pairShots('cup-cold', 'cup-room', { h: 150 }),
  fogLab: () => { const a = put.fit('jar-ice', 22, 6, 138, 150), b = put.fit('jar-plain', 236, 6, 128, 144); return svg(380, 182, `${panel(0, 0, 214, 182)}${panel(220, 0, 160, 182)}${a.g}${b.g}${side(a, 'ice', 162, 26, '얼음')}${side(a, 'fog', 162, 84, '뿌연 곳')}${side(a, 'water', 152, 160, '따뜻한 물')}${label(84, 177, '얼음 접시를 올린 병')}${label(300, 177, '접시 없이 둔 병')}`); },
  fogQ: () => pairShots('jar-ice', 'jar-plain', { h: 156 }),
  three: () => threeFig(false),
  threeQ: () => { const p = put.fit('scape-all', 4, 4, 262, 180), d = put.fit('meadow', 170, 196, 108, 58); const g = p.at('grass'); return svg(300, 260, `${panel(0, 0, 300, 260, '#eef4f6')}${p.g}<rect x="164" y="192" width="120" height="64" rx="6" fill="#fff" stroke="#cdbfa3"/>${d.g}<path d="M${g[0]} ${g[1]}L176 192" stroke="${C.ink}" stroke-width=".9"/><circle cx="${g[0]}" cy="${g[1]}" r="2" fill="${C.ink}"/>${lead(p.at('cloud'), 270, 24)}${tag(282, 24, '㉠')}${lead(p.at('fog'), 270, 90)}${tag(282, 90, '㉡')}${tag(148, 224, '㉢')}`); },
  dewPics: () => cards([['meadow', '풀잎에 맺힌 이슬'], ['web', '거미줄에 맺힌 이슬']], { w: 400, h: 128 }),
  sumThree: () => cards([['meadow', ''], ['scape-fog', ''], ['cloud', '']], { h: 100 }),
  sumSea: () => coast(false, { h: 170, arrows: false }),
  seaQ: () => coast(false, { h: 210, arrows: false }),
  sumTown: () => cards([['town-sun', ''], ['town-rain', '']], { w: 340, h: 118 }),
  cheugugi: () => { const p = put.fit('cheugugi', 160, 4, 140, 162); return svg(480, 172, `${p.g}${side(p, 'pot', 318, 42, '측우기')}${side(p, 'base', 318, 134, '받침돌')}`); },
  airBox: () => svg(360, 154, `${panel(0, 0, 360, 154)}${dots(34, 10, 126, 112, 6, 6, COLD)}${dots(200, 10, 126, 112, 4, 4, HOT)}${label(97, 141, '차가운 공기: 더 무거움')}${label(263, 141, '따뜻한 공기: 더 가벼움')}`),
  airBoxQ: () => svg(300, 130, `${panel(0, 0, 300, 130)}${dots(28, 8, 108, 96, 4, 4, '#6f7f8c')}${dots(164, 8, 108, 96, 6, 6, '#6f7f8c')}${label(82, 122, '(가)')}${label(218, 122, '(나)')}`),
  hiLo: () => hiLoBody(),
  windFlow: () => svg(480, 108, `${panel(0, 0, 480, 108)}<line x1="20" x2="460" y1="82" y2="82" stroke="#8a6b45" stroke-width="3"/>${pill(78, 56, '고기압', { color: COLD, size: 12.5 })}${pill(402, 56, '저기압', { color: HOT, size: 12.5 })}${slim(128, 56, 352, 56)}${label(240, 40, '바람', { size: 12.5 })}${small(78, 99, '기압이 주위보다 높은 곳')}${small(402, 99, '기압이 주위보다 낮은 곳')}`),
  modelLab: () => { const p = put.fit('model', 40, 4, 320, 200); return svg(400, 226, `${panel(0, 0, 400, 226)}${p.g}${side(p, 'lamp', 300, 24, '전등')}${label(p.at('sand')[0], 218, '모래')}${label(p.at('water')[0], 218, '물')}${side(p, 'th', 34, 60, '')}${small(34, 56, '온도계', { anchor: 'middle' })}`); },
  modelQ: () => { const p = put.fit('model', 14, 2, 272, 170); return svg(300, 190, `${panel(0, 0, 300, 190)}${p.g}${label(p.at('sand')[0], 184, '모래')}${label(p.at('water')[0], 184, '물')}`); },
  seaDay: () => coast(false),
  seaNight: () => coast(true),
  coastDayQ: () => coast(false, { w: 300, h: 160, arrows: false }),
  coastNightQ: () => coast(true, { h: 210, arrows: false }),
  beachGraphQ: () => beach(),
  towns: () => cards([['town-sun', '고기압이 덮은 마을', '맑고 비가 거의 없음'], ['town-rain', '저기압이 덮은 마을', '구름이 많고 비가 옴']], { w: 440, h: 196 }),
  townsQ: () => pairShots('town-sun', 'town-rain', { w: 400, h: 170 }),
  weatherMap: () => map1(false),
  mapQ: () => map1(true),
  ship: () => { const p = put.fit('ship', 0, 0, 240, 180); return svg(240, 184, p.g); },
  make1: () => svg(200, 150, put.fit('make1', 4, 4, 192, 142).g),
  make2: () => svg(200, 150, put.fit('make2', 4, 4, 192, 142).g),
  make3: () => svg(200, 150, put.fit('make3', 4, 4, 192, 142).g),
  make4: () => svg(200, 150, put.fit('make4', 4, 4, 192, 142).g),
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 101, '날씨', { size: 13, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 기상 요소와 물방울', { fill: C.soft, size: 11 })}${label(393, 14, '02 기압과 바람', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '기상 요소: 기온, 습도, 바람', B)}${node(0, 83, 168, '응결: 이슬, 안개, 구름', { ...B, hide: true })}${node(0, 139, 168, '생활: 옷, 건강, 농사', B)}
      ${node(306, 27, 174, '바람: 고기압 → 저기압', { hide: true })}${node(306, 83, 174, '낮 해풍, 밤 육풍')}${node(306, 139, 174, '저기압: 흐림, 비', { hide: true })}`);
  },
};
