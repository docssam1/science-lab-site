// 5-2 4단원 「자원과 에너지」 교재 그림.
// 3D로 찍은 그림(tools/textbook-3d/s52-u04.scenes.js)에 이름표를 얹고, 표지·그래프·개념 지도는 SVG로 그린다.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s52-u04.shots.js';

const put = shots('s52-u04', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => label(x, y, t, { anchor: 'start' });
const lead = ([x, y], tx, ty) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${C.ink}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.8" fill="${C.ink}"/>`;
const one = (name, w, h, iw = w - 8) => svg(w, h, put.fit(name, (w - iw) / 2, 2, iw, h - 4).g);
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21; return panel(x, 0, cw, h) + put.fit(name, x + 4, 4, cw - 8, h - foot - 14).g + label(x + cw / 2, h - foot + 14, a, { size }) + (b ? label(x + cw / 2, h - 6, b, { size: 11, w: 500, fill: C.soft }) : ''); }).join('')); };
// (가)(나) 또는 ㉠㉡ 기호만 붙인 카드
const marked = (list, marks, { w = 300, h = 120, cols = list.length, gap = 8 } = {}) => { const rows = Math.ceil(list.length / cols), cw = (w - gap * (cols - 1)) / cols, ch = (h - gap * (rows - 1)) / rows; return svg(w, h, list.map((n, i) => { const x = (i % cols) * (cw + gap), y = Math.floor(i / cols) * (ch + gap); return panel(x, y, cw, ch) + put.fit(n, x + 6, y + 18, cw - 12, ch - 22).g + mark(x + 7, y + 15, marks[i]); }).join('')); };

// 재활용: 찌그러뜨린 캔 → 알루미늄 덩어리
const recycle = (x, y, w, h) => put.fit('r-crush', x, y, w * 0.45, h).g + arrow(x + w * 0.46, y + h / 2, x + w * 0.56, y + h / 2, { color: G, width: 2.2 }) + put.fit('r-ingot', x + w * 0.57, y, w * 0.43, h).g;
const three = (names, subs) => { const cw = 156, h = 134; return svg(480, h, names.map((t, i) => { const x = i * (cw + 6); const pic = i === 0 ? put.fit('r-reduce', x + 8, 4, cw - 16, 90).g : i === 1 ? put.fit('r-reuse', x + 8, 4, cw - 16, 90).g : recycle(x + 6, 4, cw - 12, 90); return panel(x, 0, cw, h) + pic + label(x + cw / 2, subs ? 112 : 122, t, { size: 12 }) + (subs ? label(x + cw / 2, 127, subs[i], { size: 11, w: 500, fill: C.soft }) : ''); }).join('')); };

const BAR = ['교실 불 끄기', '개인 컵 쓰기', '종이 뒷면 쓰기', '수도꼭지 잠그기'];
const bars = (data, names) => { const base = 132, H = v => v * 4.6, B = 60; return svg(480, 170, `${panel(0, 0, 480, 170)}<path d="M${B - 8} ${base}H466" stroke="${C.ink}" stroke-width="1"/><path d="M${B - 8} ${base}V18" stroke="${C.ink}" stroke-width="1"/>${[5, 10, 15, 20].map(v => `<path d="M${B - 8} ${base - H(v)}H466" stroke="#d8cdb6" stroke-width=".7"/>` + label(B - 14, base - H(v) + 4, String(v), { anchor: 'end', w: 500 })).join('')}${label(30, 16, '명', { w: 500 })}${names.map((n, i) => { const x = B + 12 + i * 102; return data[i].map((v, k) => `<rect x="${x + k * 32}" y="${base - H(v)}" width="28" height="${H(v)}" rx="2" fill="${k ? G : '#d9a441'}"/>` + label(x + k * 32 + 14, base - H(v) - 4, String(v), { size: 11 })).join('') + label(x + 30, base + 15, n, { size: 11 }); }).join('')}<rect x="368" y="6" width="11" height="11" fill="#d9a441"/>${label(384, 16, '월', { anchor: 'start', w: 500 })}<rect x="412" y="6" width="11" height="11" fill="${G}"/>${label(428, 16, '금', { anchor: 'start', w: 500 })}`); };

const tidePair = (marks, captions) => { const cw = 236, h = captions ? 152 : 136; return svg(480, h, ['tide-in', 'tide-out'].map((n, i) => { const x = i * (cw + 8), p = put.fit(n, x + 6, 18, cw - 12, 112); return panel(x, 0, cw, h) + p.g + (marks ? mark(x + 8, 15, marks[i]) : '') + label(p.at('sea')[0], 34, '바다') + label(p.at('lake')[0], 34, '호수') + (captions ? label(x + cw / 2, h - 7, captions[i]) : ''); }).join('')); };

export const FIG = {
  // ── 01 우리가 쓰는 자원
  resTypes: () => row([['res-water', '물'], ['res-forest', '산림 자원'], ['res-mine', '광물 자원'], ['res-fossil', '화석 연료']], { h: 112 }),
  resQ: () => marked(['res-water', 'res-forest', 'res-mine', 'res-fossil'], ['(가)', '(나)', '(다)', '(라)'], { w: 260, h: 184, cols: 2 }),
  phone: () => { const p = put.fit('phone-open', 150, 4, 168, 172); const side = (k, x, y, a, b) => { const left = x < 240; return lead(p.at(k), x + (left ? 4 : -4), y - 4) + label(x, y, a, { anchor: left ? 'end' : 'start' }) + label(x, y + 14, b, { anchor: left ? 'end' : 'start', size: 11, w: 500, fill: C.soft }); }; return svg(480, 180, `${p.g}${side('screen', 340, 26, '화면 유리', '모래')}${side('board', 340, 78, '회로판', '구리, 금, 석유 원료')}${side('battery', 340, 126, '배터리', '리튬 같은 금속')}${side('back', 132, 150, '뒤판', '석유 원료, 알루미늄')}`); },
  phoneQ: () => { const p = put.fit('phone-open', 70, 4, 160, 176); return svg(300, 184, `${p.g}${[['screen', 262, 24, '㉠'], ['board', 262, 80, '㉡'], ['back', 40, 156, '㉢']].map(([k, x, y, t]) => lead(k === 'board' ? [201, 86] : p.at(k), x + (x < 150 ? 10 : -10), y) + tag(x, y, t)).join('')}`); },
  things: () => row([['it-paper', '종이'], ['it-desk', '나무 책상'], ['it-can', '알루미늄 캔'], ['it-glass', '유리'], ['it-pet', '페트병']], { h: 96, gap: 6 }),
  raws: () => row([['raw-log', '나무'], ['raw-bauxite', '보크사이트'], ['raw-sand', '모래'], ['raw-oil', '석유']], { h: 90 }),
  canQ: () => one('it-can', 150, 112),
  gameBowl: () => { const p = put.fit('game-bowl', 6, 16, 368, 152); return svg(380, 176, `${p.g}${[['bowl', 70, 14, '남아 있는 자원'], ['mine', 316, 14, '쓰기, 채우기 컵'], ['new', 300, 170, '다시 채울 바둑돌']].map(([k, x, y, t]) => lead(p.at(k), x, y + (y < 80 ? 4 : -12)) + label(x, y, t)).join('')}`); },
  renewTime: () => svg(480, 110, `${[['들판의 풀', '몇 달', 46, '#86ad58'], ['숲의 나무', '수십 년', 150, '#3f7a52']].map(([a, b, len, c], i) => { const y = 6 + i * 34; return label(96, y + 18, a, { anchor: 'end' }) + `<rect x="106" y="${y + 4}" width="${len}" height="20" rx="4" fill="${c}"/>` + label(106 + len + 8, y + 19, b, { anchor: 'start', w: 500 }); }).join('')}${label(96, 92, '석유, 석탄', { anchor: 'end' })}<path d="M106 78H296l16 10-16 10H106Z" fill="#4a3f36"/><path d="M203 74q-7 7 0 14t0 14h13q7-7 0-14t0-14Z" fill="#fff"/><path d="M203 74q-7 7 0 14t0 14M216 74q-7 7 0 14t0 14" stroke="#4a3f36" stroke-width="1.2" fill="none"/>${label(320, 93, '수백만 년보다 오래', { anchor: 'start', w: 500 })}`),
  three: () => three(['줄이기', '다시 쓰기', '재활용'], ['컵, 장바구니', '꽃병, 연필꽂이', '캔을 녹여 새 원료']),
  threeQ: () => svg(260, 232, `${panel(0, 0, 126, 112)}${put.fit('r-reduce', 6, 18, 114, 90).g}${mark(7, 15, '(가)')}${panel(134, 0, 126, 112)}${put.fit('r-reuse', 140, 14, 114, 94).g}${mark(141, 15, '(나)')}${panel(0, 120, 260, 112)}${recycle(14, 136, 232, 90)}${mark(7, 135, '(다)')}`),
  petSteps: () => row([['pet-1', '① 비우고 헹구기'], ['pet-2', '② 라벨 떼기'], ['pet-3', '③ 찌그러뜨리기'], ['pet-4', '④ 플라스틱 통에']], { h: 104 }),
  petQ: () => marked(['pet-2', 'pet-4', 'pet-1', 'pet-3'], ['㉠', '㉡', '㉢', '㉣'], { w: 260, h: 204, cols: 2 }),
  bins: () => { const p = put.fit('bins', 4, 0, 372, 150); return svg(380, 172, `${p.g}${[['paper', '종이'], ['can', '캔'], ['glass', '유리'], ['pet', '플라스틱']].map(([k, t]) => label(p.at(k)[0], 167, t, { size: 12 })).join('')}`); },
  gameBowlE: () => one('game-bowl', 230, 108),
  phonePile: () => one('phone-pile', 220, 118),
  medals: () => { const p = put.fit('medals', 60, 2, 360, 176); return svg(480, 198, `${p.g}${[['gold', '금메달'], ['silver', '은메달'], ['bronze', '동메달']].map(([k, t]) => label(p.at(k)[0], 193, t, { size: 12 })).join('')}`); },

  // ── 02 재생에너지와 아껴 쓰기
  re1: () => row([['re-pv', '태양광'], ['re-heat', '태양열'], ['re-wind', '풍력'], ['re-dam', '수력']], { h: 122 }),
  re2: () => row([['re-tide', '해양(조력)'], ['re-geo', '지열'], ['re-bio', '바이오']], { w: 440, h: 118 }),
  reQ: () => marked(['re-wind', 're-pv', 're-dam', 're-geo'], ['(가)', '(나)', '(다)', '(라)'], { w: 260, h: 214, cols: 2 }),
  region: () => { const p = put.fit('region', 4, 4, 472, 226); return svg(480, 250, `${p.g}${[['a', 66, 40, '(가) 언덕 마을'], ['b', 250, 244, '(나) 들판 마을'], ['c', 406, 40, '(다) 바닷가 마을']].map(([k, x, y, t]) => lead(p.at(k), x, y + (y < 100 ? 5 : -13)) + label(x, y, t, { size: 12 })).join('')}`); },
  energyLabel: () => svg(180, 188, `${panel(0, 0, 180, 188, '#fffdf8')}<rect x="1" y="1" width="178" height="186" rx="5" fill="none" stroke="${C.ink}" stroke-width="1"/>${label(90, 20, '에너지 소비 효율 등급', { size: 12 })}${['#1f7a3f', '#7ba838', '#e0b52c', '#e07b2a', '#c23b2c'].map((c, i) => { const y = 32 + i * 24, len = 48 + i * 16; return `<path d="M12 ${y}H${12 + len}l10 10-10 10H12Z" fill="${c}"/>` + label(22, y + 15, String(i + 1), { fill: '#fff', size: 13 }); }).join('')}${label(156, 44, '덜 써요', { size: 11 })}${arrow(156, 54, 156, 148, { color: C.soft, width: 1.4 })}${label(150, 168, '많이 써요', { size: 11 })}`),
  lamps: () => svg(260, 108, [['lamp-inc', '백열전구'], ['lamp-led', 'LED 전구']].map(([n, t], i) => panel(i * 134, 0, 126, 108) + put.fit(n, i * 134 + 6, 4, 114, 82).g + label(i * 134 + 63, 102, t)).join('')),
  houseCut: () => { const p = put.fit('house-cut', 80, 2, 190, 148); const side = (k, x, y, t) => { const left = x < 180; return lead(p.at(k), x + (left ? 4 : -4), y - 4) + label(x, y, t, { anchor: left ? 'end' : 'start' }); }; return svg(360, 152, `${p.g}${side('roof', 270, 34, '지붕 단열재')}${side('wall', 270, 108, '벽 단열재')}${side('light', 270, 72, 'LED 전등')}${side('window', 76, 60, '닫힌 창')}${side('curtain', 76, 108, '두꺼운 커튼')}`); },
  practice: () => row([['p-light', '빈 교실 불 끄기'], ['p-water', '물 아껴 쓰기'], ['p-walk', '걷거나 자전거 타기']], { w: 440, h: 112 }),
  weekBar: () => bars([[18, 22], [9, 17], [7, 13], [15, 21]], BAR),
  weekBarQ: () => { const base = 176, H = v => v * 7; return svg(260, 214, `${panel(0, 0, 260, 214)}<path d="M28 ${base}H254M28 ${base}V24" stroke="${C.ink}" stroke-width="1" fill="none"/>${[5, 10, 15, 20].map(v => `<path d="M28 ${base - H(v)}H254" stroke="#d8cdb6" stroke-width=".7"/>` + label(24, base - H(v) + 4, String(v), { anchor: 'end', w: 500 })).join('')}${label(14, 18, '명', { w: 500 })}${[['불 끄기', 16, 20], ['수도꼭지', 14, 17], ['개인 컵', 8, 17], ['종이 뒷면', 10, 15]].map(([n, a, b], i) => { const x = 34 + i * 56; return [a, b].map((v, k) => `<rect x="${x + k * 23}" y="${base - H(v)}" width="21" height="${H(v)}" rx="2" fill="${k ? G : '#d9a441'}"/>` + label(x + k * 23 + 10.5, base - H(v) - 4, String(v))).join('') + label(x + 22, base + 17, n); }).join('')}<rect x="164" y="8" width="11" height="11" fill="#d9a441"/>${label(180, 18, '월', { anchor: 'start', w: 500 })}<rect x="208" y="8" width="11" height="11" fill="${G}"/>${label(224, 18, '금', { anchor: 'start', w: 500 })}`); },
  tideQ: () => svg(260, 290, ['tide-in', 'tide-out'].map((n, i) => { const y = i * 147, p = put.fit(n, 6, y + 16, 248, 124); return panel(0, y, 260, 143) + p.g + mark(8, y + 15, ['(가)', '(나)'][i]) + label(p.at('sea')[0], y + 32, '바다') + label(p.at('lake')[0], y + 32, '호수'); }).join('')),
  damOne: () => one('re-dam', 240, 148),
  sihwa: () => tidePair(null, ['밀물 때: 터빈을 돌려 발전', '썰물 때: 수문으로 내보내기']),

  // ── 창의 탐구
  make1: () => one('make1', 150, 92, 140), make2: () => one('make2', 150, 92, 140), make3: () => one('make3', 150, 92, 136), make4: () => one('make4', 150, 92, 144),

  // ── 정리
  sumRes: () => row([['res-water', '물'], ['res-forest', '산림'], ['res-mine', '광물'], ['res-fossil', '화석 연료']], { w: 440, h: 88 }),
  sumCycle: () => svg(440, 76, ['r-reduce', 'r-reuse', 'r-crush'].map((n, i) => panel(i * 149, 0, 142, 76) + put.fit(n, i * 149 + 6, 4, 130, 68).g).join('')),
  sumRe: () => svg(440, 76, ['re-pv', 're-wind', 're-tide'].map((n, i) => panel(i * 149, 0, 142, 76) + put.fit(n, i * 149 + 6, 4, 130, 68).g).join('')),
  sumEff: () => svg(440, 76, ['lamp-led', 'house-cut', 'p-light'].map((n, i) => panel(i * 149, 0, 142, 76) + put.fit(n, i * 149 + 6, 4, 130, 68).g).join('')),
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, fill, color, hide = false) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    const A = '#f7eed3', AC = '#6b4a08', B = '#e8efe6';
    return svg(480, 176, `${link(206, 96, 180, 40)}${link(206, 96, 180, 96)}${link(206, 96, 180, 152)}${link(274, 96, 300, 40)}${link(274, 96, 300, 96)}${link(274, 96, 300, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${label(240, 93, '자원과', { size: 12, fill: '#fff' })}${label(240, 108, '에너지', { size: 12, fill: '#fff' })}
      ${label(90, 14, '01 우리가 쓰는 자원', { fill: C.soft, size: 11 })}${label(390, 14, '02 재생에너지와 아껴 쓰기', { fill: C.soft, size: 11 })}
      ${node(0, 27, 180, '물, 산림, 광물 자원', A, AC)}${node(0, 83, 180, '화석 연료: 석탄, 석유', A, AC, true)}${node(0, 139, 180, '줄이기, 다시 쓰기, 재활용', A, AC, true)}
      ${node(300, 27, 180, '햇빛, 풍력, 지열 에너지', B, GD, true)}${node(300, 83, 180, '효율: 1등급, 단열', B, GD)}${node(300, 139, 180, '실천: 기록하고 나누기', B, GD)}`);
  },
};
