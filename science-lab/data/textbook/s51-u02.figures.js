// 5-1 2단원 「빛의 성질」 교재 그림. 3D로 찍은 그림(tools/textbook-3d)에 이름표와 글자만 얹는다.
// 거울 속 「과학」 글자 문제(cardQ)만 SVG 글자로 직접 그린다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s51-u02.shots.js';

const put = shots('s51-u02', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const soft = (x, y, t, o = {}) => txt(x, y, t, { size: 10.4, w: 500, fill: C.soft, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${C.ink}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${C.ink}"/>`;
// 이름표: 그림 속 자리에서 (x, y)까지 줄을 긋고 글자를 쓴다
const side = (p, k, x, y, t, d) => { const [ax] = p.at(k), a = x < ax ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }) + (d ? txt(x, y + 13, d, { size: 10.2, w: 500, fill: C.soft, anchor: a }) : ''); };
const put1 = (n, x, y, w, h) => put.fit(n, x, y, w, h).g;
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5, sub = 10.2 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21; return panel(x, 0, cw, h) + put1(name, x + 6, 6, cw - 12, h - foot - 9) + txt(x + cw / 2, h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) + (b ? soft(x + cw / 2, h - 6, b, { size: sub }) : ''); }).join('')); };
// (가)(나) 두 칸 (문제용)
const pairQ = (list, { w = 300, h = 120 } = {}) => { const n = list.length, cw = (w - 8 * (n - 1)) / n; return svg(w, h, list.map((name, i) => { const x = i * (cw + 8); return panel(x, 0, cw, h) + put1(name, x + 5, 20, cw - 10, h - 26) + mark(x + 7, 15, ['(가)', '(나)', '(다)'][i]); }).join('')); };
// ㉠~㉣ 네 칸 (문제용)
const quad = (list, { w = 300, h = 200 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map((n, i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + put1(n, x + 26, y + 6, cw - 34, ch - 12) + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]); }).join('')); };
// 빛줄기 끝의 ㉠~㉣
const picks = (name, w, h, box) => { const p = put.fit(name, ...box); return svg(w, h, p.g + [0, 1, 2, 3].map(i => tag(...p.at('p' + i), '㉠㉡㉢㉣'[i])).join('')); };
const letter = (cx, t) => ({ plain: `<text x="${cx}" y="62" font-size="30" font-weight="800" fill="#b4322a" text-anchor="middle">${t}</text>`, mirror: `<g transform="translate(${cx} 62) scale(-1 1)"><text font-size="30" font-weight="800" fill="#b4322a" text-anchor="middle">${t}</text></g>`, flip: `<g transform="translate(${cx} 40) scale(1 -1)"><text font-size="30" font-weight="800" fill="#b4322a" text-anchor="middle">${t}</text></g>`, turn: `<g transform="translate(${cx} 40) rotate(180)"><text font-size="30" font-weight="800" fill="#b4322a" text-anchor="middle">${t}</text></g>` });

export const FIG = {
  // ── 보는 것과 빛
  darkLab: () => svg(480, 196, [['dark-off', 0, '손전등을 껐을 때'], ['dark-on', 244, '손전등을 켰을 때']].map(([n, x, t]) => panel(x, 0, 236, 196) + put1(n, x + 14, 6, 208, 166) + label(x + 118, 188, t)).join('')),
  sources: () => svg(480, 244, [[['src-sun', '태양'], ['src-lamp', '전등'], ['src-candle', '촛불']], [['src-moon', '달'], ['src-mirror', '거울'], ['src-book', '책']]].map((list, r) => { const y = r * 124; return panel(0, y, 480, 118, r ? '#f4f1ea' : '#f7eed3') + `<rect x="8" y="${y + 30}" width="96" height="58" rx="8" fill="#fff"/>` + label(56, y + 55, '스스로 빛을', { size: 11.5 }) + label(56, y + 72, r ? '내지 않아요' : '내요 (광원)', { size: 11.5 }) + list.map(([n, t], i) => put1(n, 122 + i * 118, y + 6, 100, 88) + label(172 + i * 118, y + 111, t)).join(''); }).join('')),
  seePath: () => { const p = put.fit('see-a', 72, 0, 300, 204); return svg(480, 208, p.g + side(p, 'lamp', 62, 34, '전등', '광원') + side(p, 'apple', 62, 148, '사과', '빛을 되비춰요') + side(p, 'eye', 394, 92, '눈', '빛이 들어와요')); },
  holesLab: () => svg(480, 164, [['holes-on', 0, '구멍이 한 줄로 놓였을 때'], ['holes-off', 244, '가운데 판을 옆으로 옮겼을 때']].map(([n, x, t]) => panel(x, 0, 236, 164) + put1(n, x + 4, 6, 228, 130) + label(x + 118, 155, t)).join('')),
  shadowFig: () => { const p = put.fit('shadow', 62, 0, 230, 164); return svg(360, 166, p.g + side(p, 'lamp', 52, 52, '손전등', '') + side(p, 'toy', 134, 18, '장난감', '') + side(p, 'sh', 304, 62, '그림자', '')); },
  windowFig: () => svg(240, 176, put1('window', 6, 2, 228, 172)),
  // ── 반사와 거울
  mirLab: () => row([['mir-a', '조금 비스듬히'], ['mir-b', '더 비스듬히'], ['mir-c', '많이 비스듬히']], { h: 128 }),
  mirBack: () => { const p = put.fit('mir-back', 30, 2, 420, 172); return svg(480, 178, p.g + side(p, 'toy', 108, 14, '뒤에 있는 인형', '') + side(p, 'eye', 208, 164, '눈', '') + side(p, 'mir', 420, 20, '거울', '')); },
  kidMir: () => svg(480, 190, [['mir-kid', 0, 244, '오른손을 들어 보아요'], ['mir-card', 252, 228, '글자 카드를 비춰 보아요']].map(([n, x, w, t]) => panel(x, 0, w, 190) + put1(n, x + 8, 8, w - 16, 156) + label(x + w / 2, 182, t)).join('')),
  ambFig: () => row([['amb-front', '앞에서 본 구급차'], ['amb-mirror', '앞차 옆 거울에 비친 모습']], { w: 360, h: 132 }),
  mirUses: () => row([['use-wash', '세면대 거울'], ['use-car', '자동차 옆 거울'], ['use-road', '도로 반사경'], ['use-dent', '치과 거울']], { h: 118 }),
  // ── 굴절
  tankLab: () => row([['tank-v', '수면에 똑바로'], ['tank-a', '공기에서 물로'], ['tank-w', '물에서 공기로']], { h: 154 }),
  glassFig: () => svg(240, 176, put1('glass-block', 4, 2, 232, 172)),
  coinFig: () => row([['coin-dry', '물을 붓기 전'], ['coin-wet', '물을 부은 뒤']], { w: 330, h: 132 }),
  coinWhy: () => { const p = put.fit('coin-why', 78, 2, 300, 172); return svg(480, 178, p.g + side(p, 'seem', 68, 78, '보이는 동전', '') + side(p, 'real', 68, 150, '실제 동전', '') + side(p, 'eye', 390, 20, '눈', '') + side(p, 'top', 390, 82, '수면', '여기에서 꺾여요')); },
  stickFig: () => row([['stick-dry', '물이 없을 때'], ['stick-wet', '물을 부었을 때']], { w: 330, h: 140 }),
  // ── 렌즈
  lensShapes: () => svg(480, 170, [['lens-convex', 0, '볼록 렌즈', '가운데가 두꺼워요'], ['lens-concave', 244, '오목 렌즈', '가운데가 얇아요']].map(([n, x, t, d]) => panel(x, 0, 236, 170) + put1(n, x + 12, 8, 212, 122) + label(x + 118, 148, t, { size: 12 }) + soft(x + 118, 163, d, { size: 10.8 })).join('')),
  rayLab: () => row([['ray-none', '렌즈가 없을 때'], ['ray-convex', '볼록 렌즈'], ['ray-concave', '오목 렌즈']], { h: 94 }),
  magFig: () => row([['mag', '돋보기로 본 글자'], ['drop', '물방울 아래의 글자']], { w: 330, h: 140 }),
  lensUses: () => row([['tool-mag', '돋보기'], ['tool-glass', '안경'], ['tool-cam', '사진기'], ['tool-micro', '현미경'], ['tool-tele', '망원경']], { h: 112 }),
  periFig: () => { const p = put.fit('peri', 70, 2, 152, 190); return svg(300, 196, p.g + side(p, 'm1', 222, 16, '위 거울', '') + side(p, 'm2', 222, 188, '아래 거울', '') + soft(34, 188, '눈', { size: 11.5 }) + label(262, 58, '물체에서', { size: 11 }) + label(262, 72, '온 빛', { size: 11 })); },
  // ── 융합 읽기
  rjukan: () => { const p = put.fit('rjukan', 40, 2, 400, 232); return svg(480, 238, p.g + side(p, 'sun', 40, 56, '해', '') + side(p, 'mir', 440, 30, '거울', '') + side(p, 'town', 420, 220, '마을 광장', '')); },
  fres: () => svg(480, 178, [['fres-solid', 0, '두꺼운 렌즈'], ['fres-step', 166, '프레넬 렌즈'], ['lighthouse', 332, '등대']].map(([n, x, t]) => panel(x, 0, 148 + (x === 332 ? 0 : 10), 178) + put1(n, x + 4, 8, 140 + (x === 332 ? 0 : 10), 144) + label(x + (x === 332 ? 74 : 79), 169, t)).join('')),
  // ── 창의 탐구
  make1: () => svg(150, 108, put1('mk-1', 20, 2, 110, 104)), make2: () => svg(150, 108, put1('mk-2', 20, 2, 110, 104)), make3: () => svg(150, 108, put1('mk-3', 20, 2, 110, 104)), make4: () => svg(150, 108, put1('mk-4', 8, 2, 134, 104)),
  // ── 문제용
  srcQ: () => quad(['src-sun', 'src-moon', 'src-candle', 'src-book'], { h: 184 }),
  seeQ: () => pairQ(['see-a', 'see-b', 'see-c'], { w: 300, h: 112 }),
  holesQ: () => svg(300, 164, put1('holes-q', 2, 2, 296, 160)),
  shadowQ: () => svg(300, 168, put1('shadow', 30, 2, 240, 164)),
  windowQ: () => svg(240, 168, put1('window', 16, 2, 208, 164)),
  mirQ: () => picks('mir-q', 300, 236, [2, 4, 284, 228]),
  kidQ: () => svg(240, 184, put1('mir-kid', 4, 2, 232, 180)),
  cardQ: () => svg(300, 180, ['plain', 'flip', 'mirror', 'turn'].map((k, i) => { const x = (i % 2) * 153, y = Math.floor(i / 2) * 92; return `<g transform="translate(${x} ${y})">${panel(0, 0, 147, 86)}<rect x="34" y="20" width="94" height="58" rx="4" fill="#f7e7b8"/>${letter(81, '과학')[k].replace(/y="62"/, 'y="60"')}${mark(8, 17, ['(가)', '(나)', '(다)', '(라)'][i])}</g>`; }).join('')),
  ambQ: () => svg(240, 168, put1('amb-front', 4, 2, 232, 164)),
  toolsQ: () => quad(['use-wash', 'tool-mag', 'use-road', 'tool-cam'], { h: 206 }),
  tankQ: () => picks('tank-q', 300, 224, [6, 2, 276, 204]),
  tankWQ: () => svg(240, 196, put1('tank-w', 6, 2, 228, 192)),
  coinQ: () => pairQ(['coin-dry', 'coin-wet'], { h: 126 }),
  stickQ: () => svg(240, 172, put1('stick-wet', 6, 2, 228, 168)),
  lensPairQ: () => pairQ(['lens-concave', 'lens-convex'], { h: 112 }),
  rayQ: () => { const p = put.fit('ray-convex', 2, 2, 296, 130), [x, y] = p.at('lens'); return svg(300, 134, p.g + `<rect x="${x - 17}" y="${y - 2}" width="34" height="102" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="1.1" stroke-dasharray="3 2.4"/>` + txt(x, y + 55, '?', { size: 17, w: 800 })); },
  dropQ: () => svg(240, 140, put1('drop', 4, 2, 232, 136)),
  seeBlank: () => svg(300, 196, put1('see-0', 6, 2, 288, 192)),
  holesOffQ: () => svg(300, 164, put1('holes-off', 2, 2, 296, 160)),
  periQ: () => { const p = put.fit('peri-0', 92, 2, 116, 186); return svg(300, 192, p.g + lead(p.at('m1'), 208, 20) + label(236, 24, '거울') + lead(p.at('m2'), 208, 150) + label(236, 154, '거울') + tag(268, p.at('in')[1] + 26, '㉠') + tag(36, p.at('eye')[1] - 24, '㉡')); },
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '빛의', { size: 12.5, w: 700, fill: '#fff' })}${txt(240, 108, '성질', { size: 12.5, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 빛과 거울', { fill: C.soft, size: 11 })}${label(393, 14, '02 꺾이는 빛과 렌즈', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '광원: 태양, 전등, 촛불', B)}${node(0, 83, 168, '곧게 나아감: 직진', { ...B, hide: true })}${node(0, 139, 168, '거울에서 반사', { ...B, hide: true })}
      ${node(306, 27, 174, '경계에서 꺾임: 굴절', { hide: true })}${node(306, 83, 174, '볼록 렌즈: 빛을 모음')}${node(306, 139, 174, '오목 렌즈: 빛을 퍼뜨림')}`);
  },
};
