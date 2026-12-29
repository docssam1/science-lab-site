// 3-2 2단원 「지구와 바다」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s32-u02/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d).
// world-eq.jpg·world-ea.jpg 지도는 Natural Earth(퍼블릭 도메인) 땅 모양으로 그렸다. 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s32-u02.shots.js';

const put = shots('s32-u02', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', RED = '#c8322b', SEA = '#4f9fd0', SAND = '#d9b46c';
const DIR = 'https://docssam1.github.io/science-lab-assets/textbook/s32-u02/';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const small = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 500, fill: C.soft, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="#fff" stroke-width="2.6" fill="none"/><path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="2.1" fill="${color}" stroke="#fff" stroke-width=".8"/>`;
let uid = 0;
const photo = (name, x, y, w, h, r = 5) => { const id = `c32p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="${DIR}${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 36 : a ? 22 : 8, isP = name.startsWith('ph-'); return panel(x, 0, cw, h) + (isP ? photo(name, x, 0, cw, h - foot) : put.fit(name, x + 4, 5, cw - 8, h - foot - 7).g) + txt(x + cw / 2, h - (b ? 21 : 7), a, { size, w: 700, fill: C.ink }) + (b ? small(x + cw / 2, h - 6, b) : ''); }).join('')); };
const pair = (a, b, { w = 300, h = 120, ma = '(가)', mb = '(나)', size = 11.5 } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + (n.startsWith('ph-') ? photo(n, x, 21, cw, h - 21, 4) : put.fit(n, x + 5, 19, cw - 10, h - 24).g) + txt(x + 7, 15, m, { size, w: 700, fill: C.ink, anchor: 'start' })).join('')); };
const quad = (list, { w = 300, h = 190 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map((n, i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + (n.startsWith('ph-') ? photo(n, x, y, cw, ch) : put.fit(n, x + 18, y + 4, cw - 22, ch - 8).g) + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]); }).join('')); };
// 화살표
const arrow = (x1, y1, x2, y2, color = G, sw = 3) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, r) => `${(x2 - r * Math.cos(a + d)).toFixed(1)} ${(y2 - r * Math.sin(a + d)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${sw}" fill="none" stroke-linecap="round"/><path d="M${x2} ${y2}L${p(0.5, 9)}L${p(-0.5, 9)}Z" fill="${color}"/>`; };

// 지도: 가로 10칸 × 세로 5칸. 칸에서 더 넓은 쪽이 육지인 칸(Natural Earth 땅 모양으로 셈, 넓이가 바르게 보이는 지도)
const LAND = [[1, 2, 3, 4, 7, 8], [0, 1, 2, 3], [1, 9], [1, 4, 9], []];
const gridLines = (x, y, w, h, cols, rows, color) => { let s = ''; for (let i = 0; i <= cols; i++) s += `<path d="M${x + w * i / cols} ${y}V${y + h}" stroke="${color}" stroke-width=".9" fill="none"/>`; for (let j = 0; j <= rows; j++) s += `<path d="M${x} ${y + h * j / rows}H${x + w}" stroke="${color}" stroke-width=".9" fill="none"/>`; return s; };
const cells = (x, y, s, sh, land, cols, rows) => { let o = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) o += `<rect x="${x + i * s}" y="${y + j * sh}" width="${s}" height="${sh}" fill="${land[j].includes(i) ? SAND : '#8cc4e4'}" stroke="#fff" stroke-width="1.2"/>`; return o; };
const worldMap = (x, y, w, h, file = 'world-eq') => `<image href="${DIR}${file}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;

// 물 높이 그래프. v는 0시부터 세 시간마다 잰 값(m)
const graph = (v, { w = 480, h = 160, marks = [] } = {}) => { const x0 = 46, x1 = w - 34, y0 = h - 30, y1 = 22, X = i => x0 + (x1 - x0) * i / 8, Y = m => y0 - (y0 - y1) * m / 8;
  let s = panel(0, 0, w, h);
  for (let m = 0; m <= 8; m += 2) s += `<path d="M${x0} ${Y(m)}H${x1}" stroke="#d9d2c0" stroke-width=".8"/>` + small(x0 - 8, Y(m) + 4, String(m), { anchor: 'end' });
  v.forEach((m, i) => { s += small(X(i), y0 + 16, String(i * 3)); });
  let d = `M${X(0)} ${Y(v[0])}`; for (let i = 1; i < v.length; i++) { const c = (X(i) - X(i - 1)) / 2; d += `C${X(i - 1) + c} ${Y(v[i - 1])} ${X(i) - c} ${Y(v[i])} ${X(i)} ${Y(v[i])}`; }
  s += `<path d="${d}" stroke="${SEA}" stroke-width="2.4" fill="none"/>` + v.map((m, i) => `<circle cx="${X(i)}" cy="${Y(m)}" r="3" fill="${GD}"/>`).join('');
  s += marks.map(([i, t]) => tag(X(i), Y(v[i]) - 15, t)).join('');
  return svg(w, h, s + small(12, 15, '물 높이(m)', { anchor: 'start' }) + small(w - 6, y0 + 16, '(시)', { anchor: 'end' })); };

// 바닷가 전체 그림. 위아래에 이름표 자리를 둔다
const coastFig = (items, { w = 480 } = {}) => { const k0 = w / 480; items = items.map(([k, x, ...r]) => [k, x * k0, ...r]); const ih = w * SHOTS.coast.h / SHOTS.coast.w, p = put.fit('coast', 0, 24, w, ih); const h = ih + 50;
  return svg(w, h, p.g + items.map(([k, x, top, t, isTag]) => { const ty = top ? 15 : h - 8, a = p.at(k); return lead(a, x, top ? 21 : h - 24) + (isTag ? tag(x, top ? 12 : h - 14, t) : label(x, ty, t)); }).join('')); };

export const FIG = {
  // ── 공기(대기)
  airEarth: () => { const p = put.fit('globe-air', 2, 2, 150, 150); return svg(226, 156, p.g + lead(p.at('air'), 154, 14) + label(158, 18, '대기(공기)', { anchor: 'start' }) + lead(p.at('earth'), 158, 108) + label(162, 112, '지구', { anchor: 'start' })); },
  airRoles: () => row([['air-breath', '숨 쉬기'], ['air-rain', '구름과 비'], ['air-wind', '바람'], ['air-meteor', '별똥별']], { h: 106 }),
  moonEarth: () => pair('globe-air', 'globe-moon', { w: 230, h: 126, ma: '지구', mb: '달', size: 15 }),
  moonEarthS: () => pair('globe-air', 'globe-moon', { w: 160, h: 96, ma: '지구', mb: '달', size: 15 }),
  astro: () => { const p = put.fit('astronaut', 30, 0, 240, 162); return svg(300, 162, p.g); },
  moonQ: () => pair('globe-asia', 'globe-moon', { h: 162 }),
  airQ: () => row([['air-breath', '(가)'], ['air-wind', '(나)'], ['air-rain', '(다)']], { w: 300, h: 92 }),
  // ── 육지와 바다
  globeViews: () => row([['globe-asia', '아시아 쪽'], ['globe-pacific', '태평양 쪽'], ['globe-africa', '아프리카 쪽'], ['globe-south', '남극 쪽']], { h: 126 }),
  globeQ: () => row([['globe-asia', '(가)'], ['globe-pacific', '(나)'], ['globe-africa', '(다)'], ['globe-south', '(라)']], { w: 300, h: 96, gap: 4 }),
  gridMap: () => svg(480, 142, worldMap(0, 0, 236, 118, 'world-ea') + gridLines(0, 0, 236, 118, 10, 5, '#fff') + cells(244, 0, 23.6, 23.6, LAND, 10, 5) + label(118, 135, '① 지도에 칸 긋기') + label(362, 135, '② 더 넓은 쪽 색 칠하기')),
  gridQ: () => svg(300, 184, cells(75, 4, 30, 30, [[0, 1], [1, 2], [1], [], [4, 3]], 5, 5) + `<rect x="92" y="166" width="13" height="13" fill="${SAND}"/>` + label(110, 177, '육지', { anchor: 'start' }) + `<rect x="170" y="166" width="13" height="13" fill="#8cc4e4"/>` + label(188, 177, '바다', { anchor: 'start' })),
  // ── 바닷물과 육지의 물
  evapSet: () => { const W = 222, H = W * SHOTS['evap-heat'].h / SHOTS['evap-heat'].w, H0 = W * SHOTS['evap-before'].h / SHOTS['evap-before'].w, ph = H + 40; const one = (n, x, h, t) => { const p = put.fit(n, x + 6, ph - 28 - h, W, h); return panel(x, 0, 234, ph) + p.g + label(p.at('sea')[0], ph - 9, '바닷물', { size: 13 }) + label(p.at('tap')[0], ph - 9, '수돗물', { size: 13 }) + mark(x + 7, 15, t); }; return svg(480, ph, one('evap-before', 0, H0, '①') + one('evap-heat', 246, H, '②')); },
  evapAfter: () => { const p = put.fit('evap-after', 6, 2, 468, 156); return svg(480, 184, panel(0, 0, 480, 184) + p.g + label(p.at('sea')[0], 176, '바닷물을 담았던 접시', { size: 15 }) + label(p.at('tap')[0], 176, '수돗물을 담았던 접시', { size: 15 })); },
  evapQ: () => { const p = put.fit('evap-after', 4, 30, 292, 100); return svg(300, 134, panel(0, 0, 300, 134) + p.g + tag(p.at('seaDish')[0] + 8, 15, '(가)') + tag(p.at('tapDish')[0] + 8, 15, '(나)')); },
  evapHeatS: () => { const p = put.fit('evap-heat', 4, 4, 292, 108); return svg(300, 116, panel(0, 0, 300, 116) + p.g); },
  evapDraw: () => { const p = put.fit('evap-before', 100, 0, 280, 80); const box = (x, t) => `<rect x="${x}" y="90" width="234" height="164" rx="8" fill="#fff" stroke="${C.soft}" stroke-width="1" stroke-dasharray="4 3"/>` + label(x + 10, 108, t, { size: 12, anchor: 'start' }); return svg(480, 256, p.g + box(1, '바닷물 접시 (끓인 뒤)') + box(245, '수돗물 접시 (끓인 뒤)')); },
  tideDraw: () => { const box = (x, t) => `<rect x="${x}" y="1" width="234" height="184" rx="8" fill="#fff" stroke="${C.soft}" stroke-width="1" stroke-dasharray="4 3"/>` + label(x + 10, 20, t, { size: 12, anchor: 'start' }); return svg(480, 186, box(1, '밀물 때') + box(245, '썰물 때')); },
  sampleQ: () => { const p = put.fit('sample', 40, 2, 220, 118); return svg(300, 140, panel(0, 0, 300, 140) + p.g + label(p.at('a')[0], 134, '(가) 바닷물') + label(p.at('b')[0], 134, '(나) 강물')); },
  // ── 육지와 바다의 모습, 생물
  landMany: () => row([['land-mountain', '산'], ['land-field', '들'], ['land-river', '강'], ['land-lake', '호수']], { h: 98 }),
  landMore: () => row([['land-desert', '사막'], ['land-glacier', '빙하'], ['sea-open', '바다와 섬']], { w: 360, h: 98 }),
  lifeSea: () => row([['ph-dolphin', '돌고래'], ['ph-turtle', '바다거북'], ['ph-coral', '산호']], { w: 420, h: 112 }),
  landQ: () => quad(['land-mountain', 'land-desert', 'land-glacier', 'sea-open']),
  lifeQ: () => quad(['ph-turtle', 'ph-dolphin', 'ph-carp', 'ph-coral']),
  carpTank: () => { const p = put.fit('tank', 4, 2, 292, 126); return svg(300, 146, panel(0, 0, 300, 146) + p.g + label(p.at('bowl')[0], 140, '붕어', { size: 13 }) + label(p.at('tank')[0], 140, '바닷물 어항', { size: 13 })); },
  // ── 바닷가 지형
  coastAll: () => coastFig([['cliff', 44, true, '절벽'], ['beach', 214, true, '모래사장'], ['mud', 376, true, '갯벌'], ['cave', 62, false, '동굴'], ['pillar', 152, false, '기둥 모양 바위'], ['sea', 290, false, '바다']]),
  coastQ: () => coastFig([['cliff', 44, true, '㉠', 1], ['beach', 214, true, '㉡', 1], ['mud', 376, true, '㉢', 1]], { w: 300 }),
  coastRock: () => row([['coast-cliff', '절벽'], ['coast-cave', '동굴'], ['coast-arch', '구멍 난 바위']], { h: 116 }),
  coastRockQ: () => row([['coast-cliff', '절벽'], ['coast-cave', '동굴'], ['coast-arch', '구멍 난 바위']], { w: 300, h: 98, gap: 4, size: 13 }),
  coastSoft: () => pair('coast-beach', 'coast-mud', { w: 480, h: 164, ma: '모래사장', mb: '갯벌' }),
  beachQ: () => { const p = put.fit('coast-beach', 30, 2, 240, 156); return svg(300, 160, p.g); },
  cliffBeach: () => pair('coast-cliff', 'coast-beach', { h: 126 }),
  // ── 밀물과 썰물
  tidePair: () => pair('tide-high', 'tide-low', { w: 480, h: 182, ma: '밀물로 물이 가장 높이 들어온 때', mb: '썰물로 물이 가장 많이 빠진 때' }),
  tideQ: () => pair('tide-low', 'tide-high', { h: 122 }),
  tideGraph: () => graph([1, 4, 7, 4, 1, 4, 7, 4, 1]),
  tideGraphQ: () => graph([4, 6, 4, 2, 4, 6, 4, 2, 4], { w: 300, h: 150 }),
  tideTrip: () => graph([6, 4, 2, 4, 6, 4, 2, 4, 6], { w: 330, h: 140 }),
  // ── 갯벌의 생물과 가치
  mudLife: () => row([['ph-crab', '흰발농게'], ['ph-goby', '짱뚱어'], ['ph-clam', '바지락'], ['ph-saltwort', '퉁퉁마디']], { h: 108 }),
  values: () => row([['v-birds', '새의 쉼터'], ['v-harvest', '먹을거리'], ['v-filter', '물 깨끗이'], ['v-storm', '파도 막기']], { h: 100 }),
  birdsS: () => { const p = put.fit('v-birds', 40, 2, 220, 140); return svg(300, 144, p.g); },
  valueQ: () => quad(['v-birds', 'v-harvest', 'v-kids', 'v-filter']),
  // ── 지키기와 알리기
  threats: () => row([['p-reclaim', '흙으로 메우기'], ['p-trash', '버려진 쓰레기']], { w: 480, h: 122 }),
  reclaimS: () => { const p = put.fit('p-reclaim', 20, 2, 260, 134); return svg(300, 138, p.g); },
  trashS: () => { const p = put.fit('p-trash', 30, 2, 240, 118); return svg(300, 122, p.g); },
  poster: () => svg(230, 190, `<rect x="2" y="2" width="226" height="186" rx="8" fill="#fbf6e8" stroke="${G}" stroke-width="2"/>` + label(115, 24, '갯벌은 생물의 집', { size: 14, fill: GD }) + photo('ph-crab', 14, 34, 96, 74) + put.fit('v-birds', 116, 34, 100, 74).g + label(115, 128, '게, 조개, 새가 함께 살아요') + `<rect x="14" y="140" width="202" height="38" rx="6" fill="${G}"/>` + label(115, 156, '부탁해요', { fill: '#fff' }) + label(115, 171, '쓰레기는 꼭 가져가 주세요', { fill: '#fff' })),
  // ── 탐험선, 세계 일주
  route: () => { const w = 480, h = 240, P = (lon, lat) => [(lon + 180) / 360 * w, (90 - lat) / 180 * h];
    const line = pts => `<path d="M${pts.map(([a, b]) => P(a, b).map(n => n.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M${pts.map(([a, b]) => P(a, b).map(n => n.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${RED}" stroke-width="2" stroke-linejoin="round"/>`;
    const go = (a, b) => arrow(...P(...a), ...P(...b), RED, 2);
    const num = (lon, lat, t) => { const [x, y] = P(lon, lat); return tag(x, y, t); };
    return svg(w, h, worldMap(0, 0, w, h) + line([[-6, 37], [-17, 27], [-25, 8], [-35, -8], [-42, -23], [-57, -36], [-66, -48], [-70, -53], [-76, -50], [-80, -35], [-100, -20], [-140, -10], [-180, 3]]) + line([[180, 3], [144, 13], [124, 10], [127, 1], [124, -10], [90, -30], [50, -40], [18, -37], [5, -20], [-18, 0], [-24, 16], [-28, 32], [-6, 37]]) + go([-25, 8], [-35, -8]) + go([-100, -20], [-140, -10]) + go([90, -30], [50, -40]) + label(...P(-130, -30), '태평양', { fill: '#fff', size: 13 }) + label(...P(-17, -30), '대서양', { fill: '#fff', size: 13 }) + label(...P(76, -16), '인도양', { fill: '#fff', size: 13 }) + num(2, 45, '①') + num(-72, -68, '②') + num(130, 28, '③') + num(-42, 44, '④')); },
  // ── 한국의 갯벌
  korea: () => { const P = (lon, lat) => [112 + (lon - 124.2) * 31.6, 12 + (43.05 - lat) * 40];
    // 서해안 → 남해안 → 동해안(남쪽)
    const south = [[126.4, 37.75], [126.62, 37.45], [126.85, 37.0], [126.5, 37.0], [126.15, 36.75], [126.35, 36.6], [126.32, 36.4], [126.52, 36.3], [126.68, 36.02], [126.5, 35.95], [126.68, 35.78], [126.45, 35.64], [126.7, 35.55], [126.5, 35.45], [126.38, 35.25], [126.45, 35.08], [126.3, 34.92], [126.45, 34.75], [126.28, 34.65], [126.5, 34.3], [126.72, 34.55], [127.0, 34.46], [127.2, 34.74], [127.48, 34.45], [127.4, 34.72], [127.5, 34.88], [127.62, 34.84], [127.74, 34.62], [127.78, 34.92], [128.05, 34.95], [128.3, 34.82], [128.62, 34.92], [128.62, 35.08], [128.9, 35.05], [129.1, 35.1], [129.35, 35.35], [129.45, 35.52], [129.45, 35.95], [129.58, 36.08], [129.4, 36.02], [129.4, 36.3], [129.46, 36.75], [129.4, 37.05], [129.21, 37.43]];
    // 동해안(북쪽) → 두만강·압록강 → 서해안(북쪽), Natural Earth 1:110m
    const north = [[128.35, 38.61], [127.78, 39.05], [127.39, 39.21], [127.5, 39.32], [127.53, 39.76], [127.97, 40.03], [128.63, 40.19], [129.19, 40.66], [129.71, 40.88], [129.67, 41.6], [129.97, 41.94], [130.4, 42.28], [130.78, 42.22], [129.99, 42.99], [129.6, 42.42], [128.05, 41.99], [128.21, 41.47], [127.34, 41.5], [126.87, 41.82], [126.18, 41.11], [125.08, 40.57], [124.27, 39.93], [124.74, 39.66], [125.32, 39.55], [125.39, 39.39], [125.13, 38.85], [125.22, 38.67], [124.99, 38.55], [124.71, 38.11], [125.24, 37.86], [125.28, 37.67], [125.57, 37.75], [125.69, 37.94], [126.17, 37.75]];
    const pts = south.concat(north).map(([a, b]) => P(a, b)), n = pts.length, f = v => v.toFixed(1);
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < n; i++) { const [a, b, c, e] = [-1, 0, 1, 2].map(k => pts[(i + k + n) % n]); d += `C${f(b[0] + (c[0] - a[0]) / 7)} ${f(b[1] + (c[1] - a[1]) / 7)} ${f(c[0] - (e[0] - b[0]) / 7)} ${f(c[1] - (e[1] - b[1]) / 7)} ${f(c[0])} ${f(c[1])}`; }
    const land = `fill="#dfe8c8" stroke="${G}" stroke-width="1.1" stroke-linejoin="round"`;
    const isle = (lon, lat, rx, ry) => { const [x, y] = P(lon, lat); return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" ${land}/>`; };
    const name = (lon, lat, dx, dy, t) => { const [x, y] = P(lon, lat); return label(x + dx, y + dy, t); };
    const site = (lon, lat, ty, t, tx = 92) => { const [x, y] = P(lon, lat), a = tx < x ? 'end' : 'start'; return lead([x, y], tx, ty - 4) + label(a === 'end' ? tx - 3 : tx + 3, ty, t, { anchor: a }); };
    const sea = (lon, lat, t) => small(...P(lon, lat), t);
    return svg(440, 420, panel(0, 0, 440, 420, '#d6ecf7') + `<path d="${d}Z" ${land}/>` + isle(126.55, 33.38, 14, 7) + isle(126.12, 34.82, 3, 2.4) + isle(125.95, 34.72, 2.4, 2) + isle(126.2, 34.68, 2, 1.8) + isle(130.87, 37.5, 4, 3.4) + isle(131.87, 37.24, 2.4, 2)
      + name(126.55, 33.38, 42, 4, '제주도') + name(130.87, 37.5, -2, -10, '울릉도') + name(131.87, 37.24, 4, 17, '독도')
      + site(126.62, 36.0, 284, '서천 갯벌') + site(126.5, 35.55, 316, '고창 갯벌') + site(126.12, 34.82, 350, '신안 갯벌') + site(127.45, 34.85, 380, '보성·순천 갯벌', 290)
      + sea(124.6, 36.9, '서해') + sea(130.3, 39.6, '동해') + sea(128.0, 33.8, '남해')); },
  // ── 만들기
  make1: () => { const p = put.fit('make1', 0, 0, 150, 130); return svg(150, 130, p.g); },
  make2: () => { const p = put.fit('make2', 0, 0, 150, 130); return svg(150, 130, p.g); },
  make3: () => { const p = put.fit('make3', 0, 0, 150, 130); return svg(150, 130, p.g); },
  make4: () => { const p = put.fit('make4', 0, 0, 150, 130); return svg(150, 130, p.g); },
  // ── 단원 정리의 작은 그림
  sumAir: () => row([['globe-air', ''], ['air-breath', ''], ['air-rain', ''], ['globe-pacific', '']], { h: 82 }),
  sumWater: () => { const p = put.fit('evap-after', 110, 0, 260, 86); return svg(480, 108, panel(100, 0, 280, 108) + p.g + label(p.at('sea')[0], 102, '바닷물') + label(p.at('tap')[0], 102, '수돗물')); },
  sumCoast: () => row([['coast-cliff', ''], ['coast-cave', ''], ['coast-beach', ''], ['coast-mud', '']], { h: 82 }),
  sumMud: () => row([['tide-high', ''], ['tide-low', ''], ['v-birds', '']], { h: 86 }),
  map: ({ blank = false, answer = false } = {}) => { const nodes = [[86, 30, '대기', '지구를 둘러싼 공기', 1], [86, 88, '육지와 바다', '바다가 더 넓다', 0], [86, 146, '바닷물', '짜고 남는 것이 있다', 1], [394, 30, '바닷가 지형', '절벽, 모래사장', 0], [394, 88, '밀물과 썰물', '물 높이가 바뀐다', 0], [394, 146, '갯벌', '생물의 터전', 1]];
    return svg(480, 176, nodes.map(([x, y]) => `<path d="M240 88L${x} ${y}" stroke="${G}" stroke-width="1.4"/>`).join('') + `<circle cx="240" cy="88" r="46" fill="${G}"/>` + label(240, 85, '지구와', { size: 14, fill: '#fff' }) + label(240, 103, '바다', { size: 14, fill: '#fff' }) + nodes.map(([x, y, a, b, hide]) => `<rect x="${x - 82}" y="${y - 24}" width="164" height="48" rx="9" fill="#fbf6e8" stroke="${G}" stroke-width="1.2"/>` + (hide && blank ? (answer ? label(x, y - 4, a, { size: 13, fill: RED }) : `<rect x="${x - 46}" y="${y - 18}" width="92" height="19" rx="4" fill="#fff" stroke="${C.soft}" stroke-width=".8" stroke-dasharray="3 3"/>`) : label(x, y - 4, a, { size: 13 })) + small(x, y + 15, b)).join('')); },
};
