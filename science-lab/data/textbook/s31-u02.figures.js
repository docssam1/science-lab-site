// 3-1 2단원 「동물의 생활」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s31-u02/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d/s31-u02.scenes.js). 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s31-u02.shots.js';

const put = shots('s31-u02', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.9" fill="${color}"/>`;
let uid = 0;
// 사진을 네모 칸에 꽉 채운다
const photo = (name, x, y, w, h, r = 5) => { const id = `s31p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="https://docssam1.github.io/science-lab-assets/textbook/s31-u02/${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
const pic = (n, x, y, w, h) => n.startsWith('ph-') ? photo(n, x, y, w, h) : put.fit(n, x, y, w, h).g;
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5, sub = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 36 : a ? 21 : 0, isP = name.startsWith('ph-'); return panel(x, 0, cw, h) + (isP ? photo(name, x, 0, cw, h - foot) : put.fit(name, x + 6, 5, cw - 12, h - foot - 8).g) + (a ? txt(x + cw / 2, h - (b ? 21 : 6), a, { size, w: 700, fill: C.ink }) : '') + (b ? txt(x + cw / 2, h - 6, b, { size: sub, w: 500, fill: C.soft }) : ''); }).join('')); };
const pair = (a, b, { w = 300, h = 120, ma = '(가)', mb = '(나)' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + (n.startsWith('ph-') ? photo(n, x, 22, cw, h - 22, 4) : put.fit(n, x + 6, 22, cw - 12, h - 28).g) + label(x + 7, 16, m, { anchor: 'start' })).join('')); };
const quad = (list, { w = 300, h = 190 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map((n, i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + pic(n, x, y, cw, ch) + tag(x + 14, y + 14, '㉠㉡㉢㉣'[i]); }).join('')); };
const single = (n, w, h) => svg(w, h, panel(0, 0, w, h) + pic(n, 0, 0, w, h));
const box = (x, y, w, t, { fill = '#e8efe6', color = GD, h = 26, stroke = '' } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.1"` : ''}/>` + (t ? txt(x + w / 2, y + h / 2 + 4, t, { size: 12, w: 700, fill: color }) : '');
const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}V${(y1 + y2) / 2}H${x2}V${y2}" fill="none" stroke="#b9ab8c" stroke-width="1.4"/>`;
const to = (x1, y, x2) => `<path d="M${x1} ${y}H${x2 - 7}" stroke="${G}" stroke-width="2.4" fill="none"/><path d="M${x2} ${y}l-9 -5v10z" fill="${G}"/>`;
// 일본왕개미 사진 위의 자리(원본 1400×933 기준)
const ANT = { antenna: [1115, 368], head: [853, 437], chest: [634, 394], belly: [372, 415], leg: [590, 656] };
const antAt = (x, y, w) => ({ g: photo('ph-ant', x, y, w, w * 933 / 1400), at: k => [x + ANT[k][0] * w / 1400, y + ANT[k][1] * w / 1400] });
const like = (from, a, shot, b) => svg(480, 108, panel(0, 0, 190, 108) + pic(from, 6, 3, 178, 84) + label(95, 102, a) + to(200, 50, 272) + panel(282, 0, 198, 108) + put.fit(shot, 292, 4, 178, 80).g + label(381, 102, b));
const names = (p, list) => list.map(([k, tx, ty, t, a = 'middle']) => lead(p.at(k), tx, ty) + label(tx, ty + (ty < p.at(k)[1] ? -4 : 13), t, { anchor: a })).join('');

export const FIG = {
  // ── 01 관찰과 분류
  around: () => row([['ph-sparrow', '참새', '나무와 지붕'], ['ph-ant', '일본왕개미', '화단의 흙'], ['ph-snail', '달팽이', '축축한 담장 밑'], ['ph-pondfrog', '참개구리', '연못 둘레']], { h: 126 }),
  tools: () => row([['loupe', '돋보기'], ['viewbox', '확대경 관찰 통'], ['note', '관찰 기록장']], { h: 104 }),
  sortCards: () => row([['ph-sparrow', '참새'], ['ph-swallowtail', '호랑나비'], ['ph-ant', '개미'], ['ph-snail', '달팽이'], ['ph-crucian', '붕어'], ['ph-treefrog', '청개구리'], ['ph-snake', '누룩뱀'], ['ph-chipmunk', '다람쥐']], { h: 76, gap: 5, size: 10.5 }),
  antParts: () => { const p = antAt(90, 0, 300); return svg(480, 200, `${p.g}${[['antenna', 424, 40, '더듬이', 'start'], ['head', 424, 130, '머리', 'start'], ['chest', 56, 30, '가슴', 'end'], ['belly', 56, 86, '배', 'end'], ['leg', 56, 160, '다리', 'end']].map(([k, x, y, t, a]) => lead(p.at(k), x + (a === 'start' ? -4 : 4), y - 4) + label(x, y, t, { anchor: a, size: 12 })).join('')}`); },
  antQ: () => { const p = antAt(0, 0, 252); return svg(300, 170, `${p.g}${[['antenna', 278, 30, '㉠'], ['leg', 278, 126, '㉡']].map(([k, x, y, t]) => lead(p.at(k), x - 10, y) + tag(x, y, t)).join('')}`); },
  covers: () => row([['ph-magpie', '까치', '깃털'], ['ph-waterdeer', '고라니', '털'], ['ph-snake', '누룩뱀', '비늘'], ['ph-treefrog', '청개구리', '매끈한 피부']], { h: 128 }),
  coverQ: () => quad(['ph-magpie', 'ph-waterdeer', 'ph-snake', 'ph-treefrog']),
  criteria: () => { const two = (x, a, b) => photo(a, x, 78, 108, 70) + photo(b, x + 114, 78, 108, 70); return svg(480, 168, `${link(240, 28, 120, 54)}${link(240, 28, 360, 54)}${box(160, 2, 160, '날개가 있는가?', { fill: G, color: '#fff' })}${box(84, 46, 72, '예')}${box(324, 46, 72, '아니요', { fill: '#f7eed3', color: '#6b4a08' })}${two(9, 'ph-swallowtail', 'ph-sparrow')}${two(249, 'ph-worm', 'ph-snake')}${label(63, 164, '호랑나비')}${label(177, 164, '참새')}${label(303, 164, '지렁이')}${label(417, 164, '누룩뱀')}`); },
  twoStep: () => { const card = (x, n, t) => photo(n, x, 134, 74, 54) + label(x + 37, 202, t); return svg(480, 208, `${link(240, 28, 166, 46)}${link(240, 28, 400, 46)}${box(160, 2, 160, '다리가 있는가?', { fill: G, color: '#fff' })}${box(130, 46, 72, '예')}${box(364, 46, 72, '아니요', { fill: '#f7eed3', color: '#6b4a08' })}${link(166, 72, 83, 108)}${link(166, 72, 243, 108)}${box(86, 78, 160, '날개가 있는가?', { fill: G, color: '#fff', h: 22 })}${box(47, 106, 72, '예', { h: 22 })}${box(207, 106, 72, '아니요', { fill: '#f7eed3', color: '#6b4a08', h: 22 })}<path d="M400 72V120M359 134V120H439V134" fill="none" stroke="#b9ab8c" stroke-width="1.4"/>${card(4, 'ph-sparrow', '참새')}${card(84, 'ph-cabbage', '배추흰나비')}${card(164, 'ph-ant', '개미')}${card(244, 'ph-chipmunk', '다람쥐')}${card(322, 'ph-snake', '누룩뱀')}${card(402, 'ph-worm', '지렁이')}`); },
  twoStepQ: () => svg(300, 150, `${link(150, 28, 100, 46)}${link(150, 28, 250, 46)}${box(80, 2, 140, '다리가 있는가?', { fill: G, color: '#fff' })}${box(74, 46, 52, '예')}${box(220, 46, 62, '아니요', { fill: '#f7eed3', color: '#6b4a08' })}${link(100, 72, 46, 122)}${link(100, 72, 150, 122)}${box(34, 80, 132, '날개가 있는가?', { fill: G, color: '#fff', h: 22 })}${label(34, 116, '예')}${label(167, 116, '아니요')}${box(16, 122, 60, '(가)', { fill: '#fff', stroke: C.ink })}${box(120, 122, 60, '(나)', { fill: '#fff', stroke: C.ink })}${link(250, 72, 250, 122)}${box(220, 122, 60, '(다)', { fill: '#fff', stroke: C.ink })}`),
  sortQ: () => quad(['ph-swallowtail', 'ph-spider', 'ph-dragonfly', 'ph-worm']),
  legQ: () => quad(['ph-chipmunk', 'ph-snake', 'ph-ant', 'ph-crucian']),
  sizeQ: () => row([['ph-ladybug', ''], ['ph-ant', ''], ['ph-chipmunk', ''], ['ph-waterdeer', '']], { w: 300, h: 66, gap: 4 }),
  antSpider: () => pair('ph-ant', 'ph-spider', { h: 130, ma: '개미', mb: '거미' }),
  kingTrain: () => { const p = put.fit('bullet', 186, 14, 290, 130); return svg(480, 168, `${panel(0, 0, 176, 168)}${photo('ph-kingfisher', 0, 0, 176, 146)}${label(88, 162, '물총새')}${panel(184, 0, 296, 168)}${p.g}${label(332, 162, '앞부분이 길쭉한 고속 열차')}`); },
  // ── 02 사는 곳과 생활 방식
  landCut: () => { const p = put.fit('land-cut', 66, 4, 348, 208); return svg(480, 218, `${p.g}${[['grass', 424, 66, '땅 위', 'start'], ['mole', 56, 120, '두더지', 'end'], ['tunnel', 56, 176, '굴', 'end'], ['ant', 424, 140, '개미집', 'start'], ['worm', 424, 196, '지렁이', 'start']].map(([k, x, y, t, a]) => lead(p.at(k), x + (a === 'start' ? -4 : 4), y - 4) + label(x, y, t, { anchor: a, size: 12 })).join('')}`); },
  landAnimals: () => row([['ph-chipmunk', '다람쥐'], ['ph-waterdeer', '고라니'], ['ph-mole', '두더지'], ['ph-molecricket', '땅강아지']], { h: 100 }),
  undergroundQ: () => quad(['ph-mole', 'ph-waterdeer', 'ph-molecricket', 'ph-chipmunk']),
  snakeQ: () => single('ph-snake', 300, 118),
  diggers: () => pair('ph-mole', 'ph-molecricket', { h: 112, ma: '두더지', mb: '땅강아지' }),
  pondCut: () => { const p = put.fit('pond-cut', 66, 2, 348, 196); return svg(480, 200, `${p.g}${[['water', 424, 76, '물', 'start'], ['reed', 424, 36, '갈대', 'start'], ['fish', 56, 130, '붕어', 'end'], ['bottom', 424, 170, '바닥의 흙', 'start'], ['leaf', 56, 66, '물에 뜬 잎', 'end']].map(([k, x, y, t, a]) => lead(p.at(k), x + (a === 'start' ? -4 : 4), y - 4) + label(x, y, t, { anchor: a, size: 12 })).join('')}`); },
  waterAnimals: () => row([['ph-carp', '잉어'], ['ph-otter', '수달'], ['ph-diving', '물방개'], ['ph-strider', '소금쟁이']], { h: 96 }),
  coastAnimals: () => row([['ph-fiddler', '흰발농게'], ['ph-mudfish', '짱뚱어'], ['ph-octopus', '문어'], ['ph-dolphin', '돌고래']], { h: 96 }),
  coastQ: () => { const p = put.fit('tidal-flat', 2, 22, 296, 112); const [mx, my] = p.at('mud'); return svg(300, 138, `${p.g}${lead([mx, my], 262, 18)}${label(262, 14, '(가)', { size: 12 })}`); },
  seaQ: () => quad(['ph-dolphin', 'ph-crucian', 'ph-octopus', 'ph-otter']),
  skyAnimals: () => row([['ph-swallow', '제비', '새'], ['ph-dragonfly', '잠자리', '얇은 날개 4장'], ['ph-bat', '관박쥐', '얇은 막으로 된 날개']], { h: 126 }),
  desertIce: () => row([['desert', '사막'], ['ph-camel', '낙타'], ['polar', '극지방'], ['ph-polarbear', '북극곰'], ['ph-penguin', '황제펭귄']], { h: 90, gap: 6 }),
  camelQ: () => single('ph-camel', 300, 150),
  foxes: () => { const a = put.fit('fennec', 60, 2, 150, 104), b = put.fit('arcticfox', 300, 2, 150, 104); return svg(480, 124, `${panel(0, 0, 236, 124)}${panel(244, 0, 236, 124)}${a.g}${b.g}${label(118, 119, '사막여우 — 큰 귀')}${label(362, 119, '북극여우 — 작은 귀')}`); },
  foxQ: () => pair('fennec', 'arcticfox', { h: 130, ma: '사막여우', mb: '북극여우' }),
  likeFin: () => like('duckfoot', '오리의 물갈퀴', 'fins', '오리발'),
  likeSuction: () => like('ph-octopus', '문어의 빨판', 'suction', '흡착판'),
  likeGrapple: () => like('talon', '수리의 발', 'grapple', '집게 차'),
  grappleQ: () => single('grapple', 300, 180),
  seok: () => { const a = put.fit('measure', 8, 6, 224, 148), b = put.fit('specimens', 250, 6, 224, 148); return svg(480, 178, `${panel(0, 0, 236, 178)}${panel(244, 0, 236, 178)}${a.g}${b.g}${label(118, 171, '자로 날개 길이 재기')}${label(362, 171, '모아 둔 나비 표본')}`); },
  // ── 탐구
  make1: () => svg(228, 130, put.fit('make1', 2, 2, 224, 126).g),
  make2: () => svg(228, 130, put.fit('make2', 2, 2, 224, 126).g),
  make3: () => svg(228, 130, put.fit('make3', 2, 2, 224, 126).g),
  make4: () => svg(228, 130, put.fit('make4', 2, 2, 224, 126).g),
  // ── 정리
  sumObserve: () => row([['ph-sparrow', ''], ['ph-ant', ''], ['ph-snail', ''], ['ph-worm', '']], { h: 62 }),
  sumLandWater: () => row([['ph-molecricket', ''], ['ph-mole', ''], ['ph-crucian', ''], ['ph-octopus', '']], { h: 62 }),
  sumSkyCold: () => row([['ph-swallow', ''], ['ph-camel', ''], ['fennec', ''], ['arcticfox', '']], { h: 62 }),
  sumThings: () => row([['fins', ''], ['suction', ''], ['grapple', ''], ['bullet', '']], { h: 62 }),
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const cur = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${cur(206, 96, 172, 40)}${cur(206, 96, 172, 96)}${cur(206, 96, 172, 152)}${cur(274, 96, 308, 40)}${cur(274, 96, 308, 78)}${cur(274, 96, 308, 116)}${cur(274, 96, 308, 154)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '동물의', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '생활', { size: 12, w: 700, fill: '#fff' })}
      ${label(86, 14, '01 관찰과 분류', { fill: C.soft })}${label(394, 14, '02 사는 곳', { fill: C.soft })}
      ${node(0, 27, 172, '관찰: 돋보기, 확대경', B)}${node(0, 83, 172, '기준: 다리 수·날개·더듬이', { ...B, hide: true })}${node(0, 139, 172, '누가 해도 같은 결과', B)}
      ${node(308, 27, 172, '땅 위: 다람쥐, 고라니')}${node(308, 65, 172, '땅속: 두더지, 땅강아지', { hide: true })}${node(308, 103, 172, '물: 붕어, 문어', { hide: true })}${node(308, 141, 172, '사막·극지방: 낙타, 북극곰')}`);
  },
};
