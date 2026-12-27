// 3-1 3단원 「식물의 생활」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s31-u03/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d). 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s31-u03.shots.js';

const put = shots('s31-u03', SHOTS);
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.8" fill="${color}"/>`;
let uid = 0;
const photo = (name, x, y, w, h, r = 5) => { const id = `p3p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="https://docssam1.github.io/science-lab-assets/textbook/s31-u03/${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5, sub = 10.2 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21, isP = name.startsWith('ph-'); return panel(x, 0, cw, h) + (isP ? photo(name, x, 0, cw, h - foot, 5) : put.fit(name, x + 7, 6, cw - 14, h - foot - 10).g) + txt(x + cw / 2, h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) + (b ? txt(x + cw / 2, h - 6, b, { size: sub, w: 500, fill: C.soft }) : ''); }).join('')); };
const pair = (a, b, { w = 300, h = 140, ma = '(가)', mb = '(나)' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + (n.startsWith('ph-') ? photo(n, x, 21, cw, h - 21, 4) : put.fit(n, x + 6, 20, cw - 12, h - 27).g) + mark(x + 7, 15, m)).join('')); };
const four = (names, { w = 300, h = 122, marks = '㉠㉡㉢㉣' } = {}) => { const n = names.length, cw = (w - 6 * (n - 1)) / n; return svg(w, h, names.map((name, i) => { const x = i * (cw + 6); return panel(x, 0, cw, h) + (name.startsWith('ph-') ? photo(name, x, 24, cw, h - 24, 4) : put.fit(name, x + 4, 24, cw - 8, h - 30).g) + tag(x + 13, 12, marks[i]); }).join('')); };
// 그림 안 자리에서 바깥 글자로 선을 긋는다
const grid = (names, { w = 300, ch = 112, marks = '㉠㉡㉢㉣' } = {}) => { const cw = (w - 6) / 2, n = names.length; return svg(w, Math.ceil(n / 2) * (ch + 6) - 6, names.map((name, i) => { const x = n % 2 && i === n - 1 ? (w - cw) / 2 : (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + (name.startsWith('ph-') ? photo(name, x, y, cw, ch, 4) : put.fit(name, x + 4, y + 6, cw - 8, ch - 12).g) + tag(x + 13, y + 12, marks[i]); }).join('')); };
const side = (p, k, x, y, t, d, size = 11.5) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size, w: 700, fill: C.ink, anchor: a }) + (d ? txt(x, y + 14, d, { size: 10.2, w: 500, fill: C.soft, anchor: a }) : ''); };
const marks = (p, list) => list.map(([k, x, y, t]) => lead(p.at(k), x, y) + tag(x, y, t)).join('');
const card = (x, y, w, h, name, t, size = 11.5) => panel(x, y, w, h) + (name.startsWith('ph-') ? photo(name, x, y, w, h - 19, 4) : put.fit(name, x + 5, y + 4, w - 10, h - 26).g) + label(x + w / 2, y + h - 6, t, { size });
const only = (name, w, h) => svg(w, h, put.fit(name, 2, 2, w - 4, h - 4).g);
const arrow = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${(x2 - 7 * Math.cos(a + d)).toFixed(1)} ${(y2 - 7 * Math.sin(a + d)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}M${q(0.5)}L${x2} ${y2}L${q(-0.5)}" stroke="#2f6b4a" stroke-width="1.6" fill="none"/>`; };

export const FIG = {
  // ── 잎 관찰
  collect: () => only('collect', 480, 210),
  leafParts: () => { const p = put.fit('leaf-parts', 70, 4, 100, 196), t = (k, x, y, v) => side(p, k, x, y, v, '', 13.5); return svg(240, 204, `${p.g}${t('vein', 182, 40, '잎맥')}${t('blade', 52, 74, '잎몸')}${t('edge', 178, 108, '가장자리')}${t('stalk', 182, 182, '잎자루')}${t('tip', 52, 24, '잎의 끝')}`); },
  leafPartsQ: () => { const p = put.fit('leaf-parts', 100, 4, 100, 196); return svg(300, 204, `${p.g}${marks(p, [['blade', 62, 74, '㉠'], ['vein', 236, 44, '㉡'], ['stalk', 236, 176, '㉢']])}`); },
  // ── 잎의 생김새
  shapeRow: () => row([['ph-ginkgo', '은행나무', '부채 모양'], ['ph-maple', '단풍나무', '손바닥 모양'], ['ph-pine', '스트로브잣나무', '바늘 모양'], ['ph-persimmon', '감나무', '달걀 모양']], { h: 136 }),
  edgePair: () => svg(300, 164, `${card(0, 0, 146, 164, 'leaf-tooth', '톱니 모양')}${card(154, 0, 146, 164, 'leaf-smooth', '매끈한 모양')}`),
  veinPair: () => svg(300, 164, `${card(0, 0, 146, 164, 'leaf-net', '그물 모양 잎맥')}${card(154, 0, 146, 164, 'leaf-para', '나란한 잎맥')}`),
  onePairQ: () => pair('leaf-smooth', 'leaf-comp', { h: 150 }),
  onePair: () => svg(300, 164, `${card(0, 0, 146, 164, 'leaf-smooth', '잎몸이 한 장')}${card(154, 0, 146, 164, 'leaf-comp', '작은 잎 여러 장')}`),
  veinQ: () => pair('leaf-para', 'leaf-net', { h: 150 }),
  leafSetQ: () => four(['leaf-tooth', 'leaf-smooth', 'leaf-palm', 'leaf-long'], { h: 130 }),
  leafPhotoQ: () => grid(['ph-persimmon', 'ph-cherry', 'ph-pine', 'ph-maple'], { ch: 96 }),
  leafSetWide: () => four(['leaf-tooth', 'leaf-smooth', 'leaf-palm', 'leaf-long'], { w: 540, h: 172 }),
  // ── 분류
  classTree: () => svg(480, 232, `${panel(130, 0, 220, 30, '#e4efe2')}${label(240, 20, '잎의 가장자리가 톱니 모양인가요?', { size: 12 })}${arrow(190, 32, 120, 56)}${arrow(290, 32, 360, 56)}${label(146, 45, '그렇다', { size: 11.5, anchor: 'end' })}${label(336, 45, '그렇지 않다', { size: 11.5, anchor: 'start' })}${card(0, 60, 114, 170, 'leaf-tooth', '벚나무 잎')}${card(120, 60, 114, 170, 'leaf-palm', '단풍나무 잎')}${card(246, 60, 114, 170, 'leaf-smooth', '감나무 잎')}${card(366, 60, 114, 170, 'leaf-long', '대나무 잎')}`),
  // ── 풀과 나무
  fieldFig: () => { const p = put.fit('field', 4, 0, 392, 220); return svg(480, 224, `${p.g}${side(p, 'crown', 412, 34, '나무', '')}${side(p, 'trunk', 412, 126, '굵은 줄기', '')}${side(p, 'grass', 30, 70, '풀', '')}${side(p, 'herb', 180, 70, '풀', '')}`); },
  herbTree: () => row([['ph-dandelion', '서양민들레', '풀'], ['ph-clover', '토끼풀', '풀'], ['ph-pinetree', '소나무', '나무'], ['ph-ginkgotree', '은행나무', '나무']], { h: 140 }),
  herbTreeNames: () => row([['ph-dandelion', '서양민들레'], ['ph-clover', '토끼풀'], ['ph-pinetree', '소나무'], ['ph-ginkgotree', '은행나무']], { h: 124 }),
  herbTreeQ: () => grid(['ph-clover', 'ph-pinetree', 'ph-dandelion', 'ph-ginkgotree'], { ch: 96 }),
  // ── 강과 연못
  pondFig: () => { const p = put.fit('pond', 2, 24, 476, 222); return svg(480, 250, `${p.g}${[['emergent', 66, 12, '잎이 물 위로'], ['floatleaf', 188, 40, '잎이 물 위에 뜸'], ['submerged', 278, 12, '물속에 잠김'], ['floating', 402, 40, '물 위에 떠서']].map(([k, x, y, t]) => lead(p.at(k), x, y + 6) + label(x, y + 2, t)).join('')}`); },
  pondQ: () => { const p = put.fit('pond', 2, 22, 296, 138); return svg(300, 164, `${p.g}${marks(p, [['emergent', 30, 12, '㉠'], ['floatleaf', 110, 24, '㉡'], ['submerged', 184, 12, '㉢'], ['floating', 262, 24, '㉣']])}`); },
  waterRow: () => row([['ph-typha', '부들', '잎이 물 위로'], ['ph-lily', '수련', '잎이 물 위에'], ['ph-hydrilla', '검정말', '물속에 잠김'], ['ph-duckweed', '개구리밥', '물 위에 떠서']], { h: 134 }),
  waterQ: () => grid(['ph-hydrilla', 'ph-lily', 'ph-duckweed', 'ph-typha'], { ch: 96 }),
  waterNames: () => row([['ph-typha', '부들'], ['ph-lily', '수련'], ['ph-hydrilla', '검정말'], ['ph-duckweed', '개구리밥']], { h: 118 }),
  hyPhoto: () => svg(300, 220, photo('ph-hyacinth', 0, 0, 300, 220)),
  // ── 부레옥잠
  hyFig: () => { const p = put.fit('hy-tank', 4, 2, 170, 196), t = (k, x, y, v) => side(p, k, x, y, v, '', 17); return svg(240, 200, `${p.g}${t('leaf', 184, 26, '잎몸')}${t('petiole', 184, 80, '잎자루')}${t('root', 190, 162, '뿌리')}`); },
  petFaceOnly: () => svg(300, 162, put.fit('pet-face', 70, 2, 156, 156).g),
  petFaceQ: () => { const p = put.fit('pet-face', 66, 2, 156, 156); return svg(300, 162, `${p.g}${marks(p, [['hole', 250, 40, '㉠']])}`); },
  squeeze: () => only('squeeze', 300, 206),
  petLab: () => svg(480, 176, `${card(0, 0, 264, 176, 'pet-cut', '잎자루를 가로로 자르기', 15)}${card(272, 0, 208, 176, 'squeeze', '물속에서 눌러 보기', 15)}`),
  // ── 사막·바닷가·높은 산
  desertFig: () => { const p = put.fit('desert', 4, 4, 372, 232), t = (k, x, y, v) => side(p, k, x, y, v, '', 18); return svg(480, 258, `${p.g}${t('spine', 392, 70, '가시')}${t('stem', 392, 134, '굵은 줄기')}${t('root', 80, 236, '뿌리')}`); },
  cactusCut: () => only('cactus-cut', 300, 158),
  cactusPhotos: () => row([['ph-saguaro', '사와로선인장'], ['ph-spine', '선인장의 가시']], { w: 220, h: 140, size: 14, gap: 6 }),
  cactusWide: () => row([['ph-saguaro', '사와로선인장'], ['ph-spine', '부채선인장의 가시']], { w: 440, h: 190 }),
  coastFig: () => { const p = put.fit('coast', 4, 24, 472, 204); return svg(480, 232, `${p.g}${[['rose', 72, 12, '해당화'], ['morning', 176, 36, '갯메꽃'], ['salt', 262, 12, '퉁퉁마디'], ['sea', 312, 46, '바다']].map(([k, x, y, t]) => lead(p.at(k), x, y + 7) + label(x, y + 2, t, { size: 18 })).join('')}`); },
  alpineFig: () => { const p = put.fit('alpine', 52, 2, 200, 160), t = (k, x, y, s, a) => lead(p.at(k), x, y + 4) + label(x, y, s, { size: 14.5, anchor: a }); return svg(280, 164, `${p.g}${t('plant', 62, 34, '키 작은 풀', 'end')}${t('rock', 226, 30, '바위', 'start')}`); },
  habitatQ: () => grid(['ph-saguaro', 'ph-morning', 'ph-hydrilla'], { ch: 96, marks: '㉠㉡㉢' }),
  // ── 생활 속 활용
  velcroFig: () => svg(480, 172, `${card(0, 0, 150, 172, 'ph-burr', '도꼬마리 열매')}${arrow(154, 76, 170, 76)}${card(174, 0, 128, 172, 'burr3d', '갈고리 가시')}${arrow(306, 76, 322, 76)}${card(326, 0, 154, 172, 'velcro', '찍찍이의 갈고리와 고리')}`),
  lotusFig: () => svg(480, 164, `${card(0, 0, 158, 164, 'ph-lotusdrop', '연잎 위 물방울')}${card(166, 0, 158, 164, 'lotus-zoom', '작은 돌기(크게 본 모습)')}${card(332, 0, 148, 164, 'raincoat', '젖지 않는 우산 천')}`),
  samaraFig: () => svg(480, 156, `${card(0, 0, 184, 156, 'ph-samara', '단풍나무 열매')}${card(192, 0, 140, 156, 'samara-fall', '돌며 떨어지기')}${card(340, 0, 140, 156, 'copter', '날개 모형')}`),
  velcroQ: () => { const p = put.fit('velcro', 30, 2, 240, 148); return svg(300, 154, `${p.g}${marks(p, [['hook', 16, 112, '㉠'], ['loop', 16, 42, '㉡']])}`); },
  lotusPhoto: () => svg(300, 150, photo('ph-lotusdrop', 0, 0, 300, 150)),
  samaraShot: () => only('samara', 300, 150),
  sumLeaf: () => svg(480, 96, ['leaf-tooth', 'leaf-smooth', 'leaf-palm', 'leaf-long'].map((n, i) => panel(i * 122, 0, 114, 96) + put.fit(n, i * 122 + 6, 5, 102, 86).g).join('')),
  sumUse: () => svg(480, 96, `${photo('ph-lotusdrop', 0, 0, 236, 96)}${panel(244, 0, 236, 96)}${put.fit('samara', 250, 5, 224, 86).g}`),
  // ── 융합 읽기
  mestral: () => svg(460, 176, `${card(0, 0, 186, 176, 'ph-burr', '도꼬마리 열매')}${arrow(196, 80, 216, 80)}${card(226, 0, 234, 176, 'velcro', '찍찍이를 크게 본 모습')}`),
  chochung: () => only('chochung', 440, 250),
  // ── 창의 탐구
  make1: () => only('make1', 220, 130), make2: () => only('make2', 220, 130), make3: () => only('make3', 220, 140), make4: () => only('make4', 220, 140),
  // ── 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const box = (x, y, w, t, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${o.fill || '#f7f2e7'}" stroke="${o.stroke || '#cfc6ae'}"/>${txt(x + w / 2, y + 17.5, t, { size: 11.5, w: 700, fill: o.color || C.ink })}`;
    // 빈칸 세 곳: 학생용은 (  ), 교사용은 붉은 정답
    const b = (x, y, w, pre, word, post = '') => {
      if (!blank) return box(x, y, w, pre + word + post);
      const wd = t => [...t].reduce((n, c) => n + (c === ' ' ? 3 : c === '→' ? 11 : 10.2), 0), pw = wd(pre), bw = 70, x0 = x + (w - pw - bw) / 2;
      return `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="#f7f2e7" stroke="#cfc6ae"/>${txt(x0 + pw - 2, y + 17.5, pre.trim(), { size: 11.5, w: 700, fill: C.ink, anchor: 'end' })}<rect x="${x0 + pw + 2}" y="${y + 3.5}" width="${bw}" height="19" rx="5" fill="#fff" stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"/>${answer ? txt(x0 + pw + 2 + bw / 2, y + 17.5, word, { size: 11.5, w: 700, fill: '#c2452d' }) : ''}`;
    };
    const line = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" stroke="#2f6b4a" stroke-width="1.2" fill="none"/>`;
    return svg(480, 214, `${line(92, 107, 120, 53)}${line(92, 107, 120, 161)}${[18, 53, 88].map(y => line(238, 53, 262, y)).join('')}${[126, 161, 196].map(y => line(238, 161, 262, y)).join('')}
    ${box(6, 94, 86, '식물의 생활', { fill: '#1e4631', stroke: '#1e4631', color: '#fff' })}${box(120, 40, 118, '잎으로 분류', { fill: '#e4efe2' })}${box(120, 148, 118, '사는 곳과 활용', { fill: '#e4efe2' })}
    ${box(262, 5, 212, '잎몸 · 잎맥 · 잎자루')}${b(262, 40, 212, '잎을 나눌 때 정하는 ', '분류 기준')}${box(262, 75, 212, '풀과 나무')}
    ${b(262, 113, 212, '부레옥잠 잎자루 속 ', '공기')}${box(262, 148, 212, '사막 · 바닷가 · 높은 산')}${b(262, 183, 212, '도꼬마리 열매 → ', '찍찍이')}`);
  },
};
