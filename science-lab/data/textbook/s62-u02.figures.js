// 6-2 2단원 「물질의 연소」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s62-u02/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d). 이름표와 글자만 여기서 얹는다.
// 되풀이해 쓰는 그림은 4-2 3단원(석회수)과 4-2 4단원(이산화 탄소 줄이기)의 3D 그림이다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s62-u02.shots.js';
import { SHOTS as GAS } from './s42-u03.shots.js';
import { SHOTS as CLI } from './s42-u04.shots.js';

const put = shots('s62-u02', SHOTS), gas = shots('s42-u03', GAS), cli = shots('s42-u04', CLI);
const G = '#2f6b4a', GD = '#1e4631', RED = '#b5402c';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
let uid = 0;
const photo = (name, x, y, w, h, r = 5) => { const id = `b2p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="https://docssam1.github.io/science-lab-assets/textbook/s62-u02/${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
// 지시선과 이름
const side = (p, k, x, y, t) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + label(x, y, t, { anchor: a }); };
// 한 줄 카드 [[그림, 이름]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5 } = {}) => { const cw = (w - gap * (list.length - 1)) / list.length; return svg(w, h, list.map(([n, t], i) => { const x = i * (cw + gap), foot = t ? 21 : 0; return panel(x, 0, cw, h) + put.fit(n, x + 6, 6, cw - 12, h - foot - 10).g + (t ? label(x + cw / 2, h - 7, t, { size }) : ''); }).join('')); };
// 기호가 붙은 두 칸
const two = (a, b, { w = 300, h = 140, ma = '(가)', mb = '(나)', pa = put, pb = put } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0, pa], [b, mb, cw + 8, pb]].map(([n, m, x, p]) => panel(x, 0, cw, h) + p.fit(n, x + 8, 20, cw - 16, h - 26).g + mark(x + 8, 15, m)).join('')); };
const single = (n, w, h) => svg(w, h, put.fit(n, 4, 2, w - 8, h - 4).g);
// 불꽃 그림(선 그림)
const flameIcon = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-30C3-18 17-12 17 3C17 14 9 20 0 20S-17 14-17 3C-17-12-3-18 0-30Z" fill="#e4641c"/><path d="M0-13C2-5 10-2 10 7C10 14 5 18 0 18S-10 14-10 7C-10-2-2-5 0-13Z" fill="#ffc62e"/><path d="M0 2C1 6 5 8 5 12C5 16 2 17 0 17S-5 16-5 12C-5 8-1 6 0 2Z" fill="#fff6c8"/></g>`;
const triangle = (small) => {
  const A = [115, 20], B = [26, 156], D = [204, 156];
  const tri = `<path d="M${A}L${D}L${B}Z" fill="#fbf0d6" stroke="${C.ink}" stroke-width="1.6" stroke-linejoin="round"/>`;
  if (small) return svg(230, 176, tri + flameIcon(115, 110, 1.35));
  const chip = (x, y, w, t) => `<rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="22" rx="11" fill="${G}"/>${label(x, y + 2.5, t, { fill: '#fff' })}`;
  return svg(230, 190, tri + flameIcon(115, 112, 1.25) + chip(62, 62, 66, '탈 물질') + chip(176, 62, 48, '산소')
    + `<rect x="26" y="164" width="178" height="24" rx="12" fill="${G}"/>${label(66, 180, '발화점 이상의', { fill: '#fff' })}<rect x="126" y="167" width="62" height="18" rx="4" fill="#fff"/>`);
};
const YEARS = [1960, 1970, 1980, 1990, 2000, 2010, 2020], PPM = [317, 326, 339, 354, 370, 390, 414];
const graph = (ys, vs, { w = 480, h = 190 } = {}) => {
  const L = 44, R = w - 10, T = 24, Bt = h - 28, X = y => L + 18 + (y - 1960) / 60 * (R - L - 54), Y = v => Bt - (v - 300) / 120 * (Bt - T);
  const grid = [300, 340, 380, 420].map(v => `<path d="M${L} ${Y(v)}H${R}" stroke="${v === 300 ? C.ink : '#d9cfb9'}" stroke-width="1"/>${label(L - 6, Y(v) + 4, v, { anchor: 'end', w: 500 })}`).join('');
  return svg(w, h, panel(0, 0, w, h) + grid + label(10, 14, '(ppm)', { anchor: 'start', w: 500 })
    + `<polyline points="${ys.map((y, i) => `${X(y)},${Y(vs[i])}`).join(' ')}" fill="none" stroke="${RED}" stroke-width="2"/>`
    + ys.map((y, i) => `<circle cx="${X(y)}" cy="${Y(vs[i])}" r="3.2" fill="${RED}"/>${label(X(y), Y(vs[i]) - 8, vs[i])}${label(X(y), Bt + 17, y, { w: 500 })}`).join('') + label(R - 1, Bt + 17, '(해)', { anchor: 'end', w: 500, size: 11 }));
};

export const FIG = {
  // ── 01 물질의 변화와 연소
  mix: () => { const p = put.fit('mix', 4, 4, 472, 184); return svg(480, 214, `${p.g}${label(p.at('a')[0] + 34, 208, '(가) 물과 소금')}${label(p.at('b')[0] + 36, 208, '(나) 식초와 베이킹 소다')}${label(p.at('dish')[0], 208, '(가)에서 남은 소금')}`); },
  changes: () => { const L = [['ch-paper', '색종이 접기'], ['ch-ice', '얼음 녹기'], ['ch-salt', '소금 녹이기'], ['ch-egg', '달걀 삶기'], ['ch-bread', '빵 굽기'], ['ch-wood', '나무 태우기']]; return svg(480, 228, L.map(([n, t], i) => { const x = (i % 3) * 162, y = Math.floor(i / 3) * 116; return panel(x, y, 156, 110) + put.fit(n, x + 12, y + 7, 132, 76).g + label(x + 78, y + 102, t); }).join('')); },
  twoFlames: () => { const p = put.fit('twoFlames', 90, 2, 300, 170); return svg(480, 176, `${p.g}${side(p, 'candle', 100, 130, '양초')}${side(p, 'lamp', 388, 140, '알코올램프')}`); },
  burnLife: () => row([['stove', '가스레인지'], ['fireplace', '벽난로'], ['oillamp', '등잔'], ['cake', '생일 초']], { h: 122 }),
  jars: () => { const p = put.fit('jars', 20, 2, 440, 176); return svg(480, 200, `${p.g}${label(p.at('small')[0], 194, '500 mL')}${label(p.at('big')[0], 194, '1000 mL')}${label(p.at('watch')[0], 194, '초시계')}`); },
  o2tube: () => { const p = put.fit('o2tube', 4, 16, 212, 160); return svg(220, 180, `${p.g}${lead(p.at('tube'), 118, 14)}${label(116, 12, '기체 검지관', { anchor: 'middle' })}`); },
  match: () => { const p = put.fit('match', 110, 2, 260, 214); return svg(480, 218, `${p.g}${side(p, 'head', 102, 40, '머리 부분')}${side(p, 'wood', 382, 40, '나무 부분')}${side(p, 'plate', 392, 92, '철판')}${side(p, 'lamp', 382, 180, '알코올램프')}`); },
  triangle: () => triangle(false),
  triangleSmall: () => triangle(true),
  sugarQ: () => two('sugar-a', 'sugar-b', { h: 140 }),
  flamesQ: () => { const p = put.fit('twoFlames', 40, 2, 220, 130); return svg(300, 150, `${p.g}${label(p.at('f1')[0], 146, '양초')}${label(p.at('f2')[0], 146, '알코올')}`); },
  jarsQ: () => { const p = put.fit('jarsQ', 40, 2, 220, 150); return svg(300, 168, `${p.g}${label(p.at('a')[0] + 16, 165, '(가)')}${label(p.at('b')[0] + 22, 165, '(나)')}`); },
  matchQ: () => { const p = put.fit('match', 70, 2, 160, 140); return svg(300, 144, `${p.g}${[['head', 48, 18, '㉠'], ['wood', 252, 18, '㉡']].map(([k, x, y, t]) => lead(p.at(k), x + (x < 150 ? 9 : -9), y) + tag(x, y, t)).join('')}`); },
  lampQ: () => single('lampQ', 180, 160),
  wickQ: () => single('wickQ', 220, 140),
  davy: () => { const p = put.fit('davy', 4, 2, 192, 190); return svg(300, 196, `${p.g}${[['net', 52, '금속 그물'], ['flame', 112, '불꽃'], ['tank', 168, '기름통']].map(([k, y, t]) => lead(p.at(k), 206, y - 4, '#a5967a') + label(210, y, t, { anchor: 'start' })).join('')}`); },

  // ── 02 연소한 뒤에 생기는 물질
  products: () => { const a = put.fit('wet-a', 14, 6, 128, 164), b = put.fit('wet-b', 258, 6, 170, 158); return svg(480, 176, `${panel(0, 0, 236, 176)}${panel(244, 0, 236, 176)}${a.g}${b.g}${lead(a.at('paper'), 148, 52)}${label(152, 48, '염화 코발트', { anchor: 'start' })}${label(152, 63, '종이', { anchor: 'start' })}${side(b, 'lime', 428, 22, '석회수')}`); },
  weigh: () => { const p = put.fit('weigh', 60, 2, 180, 172); return svg(300, 176, `${p.g}${label(p.at('lcd')[0], p.at('lcd')[1] + 4, '45.0 g', { size: 12 })}`); },
  before: () => { const a = put.fit('bf-before', 40, 6, 140, 108), b = put.fit('bf-after', 250, 6, 200, 108); return svg(480, 138, `${panel(0, 0, 220, 138)}${panel(228, 0, 252, 138)}${a.g}${b.g}${label(110, 131, '연소 전: 흰 초')}${label(354, 131, '연소 후: 물방울과 흐려진 석회수')}`); },
  co2Graph: () => graph(YEARS, PPM),
  damage: () => {
    const cell = (x, y) => panel(x, y, 236, 132);
    const inset = (name, x, y) => photo(name, x, y, 82, 60, 4) + `<rect x="${x}" y="${y}" width="82" height="60" rx="4" fill="none" stroke="#fff" stroke-width="1.6"/>` + label(x + 41, y + 73, '건강할 때', { size: 11, w: 500 });
    return svg(480, 272, cell(0, 0) + cell(244, 0) + cell(0, 140) + cell(244, 140)
      + put.fit('coral-white', 6, 6, 140, 102).g + inset('ph-coral', 148, 10) + label(118, 124, '오스트레일리아 바다의 산호')
      + photo('ph-bear', 244, 0, 236, 110) + label(362, 124, '북극 바다의 북극곰')
      + put.fit('fir-dead', 6, 146, 140, 102).g + inset('ph-abies', 148, 150) + label(118, 264, '한라산의 구상나무')
      + put.fit('shells', 262, 152, 200, 92).g + label(362, 264, '바닷속 조개'));
  },
  share: () => svg(480, 196, put.fit('share', 30, 2, 420, 192).g),
  solutions: () => { const L = [[cli, 'en-solar', '햇빛과 바람으로 전기', 'en-wind'], [cli, 'do-plant', '숲 가꾸기'], [cli, 'do-bike', '자전거 타기'], [cli, 'do-light', '쓰지 않는 전등 끄기']]; return svg(480, 126, L.map(([p, n, t, n2], i) => { const x = i * 122; return panel(x, 0, 114, 126) + (n2 ? p.fit(n, x + 3, 36, 66, 62).g + p.fit(n2, x + 62, 6, 50, 94).g : p.fit(n, x + 6, 6, 102, 94).g) + label(x + 57, 118, t, { size: 11 }); }).join('')); },
  cobaltQ: () => { const p = put.fit('wet-a', 26, 2, 120, 150); return svg(220, 156, `${p.g}${lead(p.at('paper'), 150, 40)}${label(153, 37, '푸른색', { anchor: 'start' })}${label(153, 52, '염화 코발트', { anchor: 'start' })}${label(153, 67, '종이', { anchor: 'start' })}`); },
  limeQ: () => two('lime-clear', 'lime-milk', { h: 134, ma: '처음', mb: '흔든 뒤', pa: gas, pb: gas }),
  co2GraphQ: () => graph([1960, 1980, 2000, 2020], [317, 339, 370, 414], { w: 340, h: 172 }),
  alcoholQ: () => { const a = put.fit('alc-a', 30, 4, 110, 140), b = put.fit('alc-b', 180, 4, 100, 140); return svg(300, 164, `${a.g}${b.g}${label(85, 160, '알코올램프를 덮은 통')}${label(230, 160, '알코올 불꽃과 집기병')}`); },
  coralQ: () => single('coral-white', 200, 108),
  keeling: () => { const p = put.fit('keeling', 4, 6, 292, 180); return svg(300, 196, `${p.g}${label(p.at('obs')[0], 194, '관측소')}${label(p.at('curve')[0] - 12, p.at('curve')[1] - 12, '킬링 곡선', { anchor: 'end', fill: RED })}`); },
  // ── 창의 탐구
  make1: () => single('make1', 150, 110), make2: () => single('make2', 150, 110), make3: () => single('make3', 150, 110), make4: () => single('make4', 150, 110),
  // ── 단원 정리
  productsSmall: () => { const a = put.fit('res-a', 8, 4, 104, 112), b = gas.fit('lime-milk', 130, 4, 104, 112); return svg(242, 120, `${panel(0, 0, 119, 120)}${panel(123, 0, 119, 120)}${a.g}${b.g}`); },
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 18, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x2, y2, x1) => `<path d="M${x1} 112C${(x1 + x2) / 2} 112 ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    const head = (x, y, t) => label(x, y, t, { fill: C.soft, size: 11 });
    return svg(480, 202, `${[54, 112, 174].map(y => link(186, y, 208) + link(294, y, 272)).join('')}
      <circle cx="240" cy="112" r="34" fill="${G}"/>${txt(240, 109, '물질의', { size: 12, w: 700, fill: '#fff' })}${txt(240, 124, '연소', { size: 12, w: 700, fill: '#fff' })}
      ${head(93, 12, '01 성질의 변화와 연소')}${head(387, 12, '02 연소한 뒤')}
      ${node(0, 40, 186, '성질이 달라지는 변화', B)}${head(93, 92, '연소')}${node(0, 98, 186, '빛과 열을 내며 탐', B)}${head(93, 154, '연소의 조건')}${node(0, 160, 186, '탈 물질, 산소, 발화점 이상의 온도', { ...B, hide: true })}
      ${head(387, 34, '생기는 물질')}${node(294, 40, 186, '물과 이산화 탄소', { hide: true })}${head(387, 92, '이산화 탄소가 늘면')}${node(294, 98, 186, '지구의 기온이 올라간다', { hide: true })}${head(387, 154, '줄이는 방법')}${node(294, 160, 186, '연료 아끼기, 숲 가꾸기')}`);
  },
};
