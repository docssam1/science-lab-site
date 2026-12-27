// 6-1 3단원 「식물의 구조와 기능」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s61-u03/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d). 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s61-u03.shots.js';

const put = shots('s61-u03', SHOTS);
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const soft = (x, y, t, o = {}) => label(x, y, t, { size: 10.5, w: 500, fill: C.soft, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.9" fill="${color}" stroke="#fff" stroke-width=".6"/>`;
let uid = 0;
const LINE = '#c9bda5';
const photo = (name, x, y, w, h, r = 5) => { const id = `s613p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="https://docssam1.github.io/science-lab-assets/textbook/s61-u03/${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
const pic = (n, x, y, w, h, r) => n.startsWith('ph-') ? photo(n, x, y, w, h, r) : put.fit(n, x, y, w, h).g;
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 120, gap = 8, size = 11.5, sub = 10.4 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21, isP = name.startsWith('ph-'); return panel(x, 0, cw, h) + (isP ? photo(name, x, 0, cw, h - foot) : put.fit(name, x + 6, 6, cw - 12, h - foot - 9).g) + label(x + cw / 2, h - (b ? 19 : 7), a, { size }) + (b ? soft(x + cw / 2, h - 5, b, { size: sub }) : ''); }).join('')); };
const pair = (a, b, { w = 300, h = 140, ma = '(가)', mb = '(나)' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + (n.startsWith('ph-') ? photo(n, x, 21, cw, h - 21, 4) : put.fit(n, x + 6, 19, cw - 12, h - 25).g) + label(x + 7, 15, m, { anchor: 'start' })).join('')); };
// 그림 속 자리에서 (x, y)의 글자로 긋는 이름표
const side = (p, k, x, y, t, d, size = 11.5) => { const q = p.at(k), end = x < q[0], dx = end ? 4 : -4, a = end ? 'end' : 'start'; return lead(q, x + dx, y - size * 0.35) + label(x, y, t, { anchor: a, size }) + (d ? soft(x, y + size + 2, d, { anchor: a, size: Math.max(10.5, size - 2.5) }) : ''); };
const sym = (p, k, x, y, t) => lead(p.at(k), x, y) + tag(x, y, t);
const chip = (x, y, w, t, fill = '#eef3e4') => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${fill}" stroke="${C.ink}" stroke-width="1"/>` + label(x + w / 2, y + 17, t);

// 현미경으로 본 모습: 벽돌처럼 이어진 세포
const cells = (cx, cy, R) => {
  const id = `s613c${++uid}`; let b = '', row = 0;
  const h = R * 0.3, w = R * 0.78;
  for (let y = cy - R; y < cy + R; y += h, row++) for (let x = cx - R - w + (row % 2) * w * 0.5 + (row % 3) * 4; x < cx + R; x += w) {
    b += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(w - 1).toFixed(1)}" height="${(h - 1).toFixed(1)}" rx="4" fill="#f9e3e8" stroke="#a0415f" stroke-width="2"/>`;
    const nx = x + w * (0.25 + ((row * 7 + Math.round(x)) % 5) * 0.1);
    b += `<ellipse cx="${nx.toFixed(1)}" cy="${(y + h * 0.52).toFixed(1)}" rx="${(h * 0.24).toFixed(1)}" ry="${(h * 0.2).toFixed(1)}" fill="#a62f5c"/>`;
  }
  return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#${id})">${b}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#2b3830" stroke-width="3.5"/>`;
};
const arrowPath = (pts, color) => `<path d="M${pts.map(p => p.join(' ')).join(' L')}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` + arrow(...pts[pts.length - 2].map((v, i) => v * 0.2 + pts[pts.length - 1][i] * 0.8), ...pts[pts.length - 1], { color, width: 3 });

export const FIG = {
  // ── 세포
  cellLab: () => { const a = put.fit('onion-peel', 4, 8, 172, 112), b = put.fit('slide', 184, 12, 140, 104); return svg(480, 148, `${panel(0, 0, 178, 148)}${panel(183, 0, 142, 148)}${panel(330, 0, 150, 148)}${a.g}${b.g}${cells(405, 63, 58)}${label(89, 141, '① 겉껍질 벗기기')}${label(254, 141, '② 표본 만들기')}${label(405, 141, '③ 현미경으로 본 모습')}`); },
  cellLabel: () => { const p = put.fit('cell3d', 96, 2, 270, 172); return svg(480, 178, `${p.g}${side(p, 'wall', 382, 40, '세포벽', '바깥의 두꺼운 벽', 17)}${side(p, 'membrane', 382, 124, '세포막', '안쪽의 얇은 막', 17)}${side(p, 'nucleus', 86, 60, '핵', '둥근 부분', 17)}`); },
  cellQ: () => { const p = put.fit('cell3d', 30, 4, 230, 148); return svg(300, 160, `${p.g}${sym(p, 'wall', 280, 30, '㉠')}${sym(p, 'membrane', 280, 92, '㉡')}${sym(p, 'nucleus', 20, 42, '㉢')}`); },
  cellViewQ: () => svg(220, 144, cells(110, 72, 68)),
  slideQ: () => { const p = put.fit('slide', 36, 2, 220, 140); return svg(300, 146, `${p.g}${side(p, 'cover', 236, 26, '덮개 유리', '')}${side(p, 'slide', 236, 138, '받침 유리', '')}`); },
  cellLabQ: () => { const a = put.fit('onion-peel', 6, 6, 250, 130), b = put.fit('scope', 290, 4, 180, 138); return svg(480, 148, `${panel(0, 0, 262, 148)}${panel(268, 0, 212, 148)}${a.g}${b.g}`); },

  // ── 뿌리
  cupsLab: () => { const a = put.fit('cups-start', 4, 20, 226, 134), b = put.fit('cups-after', 250, 20, 226, 134); const names = p => soft(p.at('a')[0], 16, '뿌리 있음') + soft(p.at('b')[0], 16, '뿌리 자름'); return svg(480, 176, `${panel(0, 0, 234, 176)}${panel(246, 0, 234, 176)}${a.g}${b.g}${names(a)}${names(b)}${label(117, 169, '처음: 물 높이가 같아요')}${label(363, 169, '2~3일 뒤: 물 높이가 달라요')}`); },
  cupsQ: () => { const p = put.fit('cups-after', 8, 4, 284, 186); return svg(300, 212, `${p.g}${label(p.at('a')[0], 206, '(가) 뿌리 있음')}${label(p.at('b')[0], 206, '(나) 뿌리 자름')}`); },
  roothair: () => { const p = put.fit('roothair', 4, 4, 96, 160); return svg(170, 168, `${p.g}${side(p, 'hair', 104, 58, '뿌리털', '')}${side(p, 'tip', 104, 150, '뿌리 끝', '')}`); },
  roothairQ: () => { const p = put.fit('roothair', 70, 2, 120, 196); return svg(300, 200, `${p.g}${side(p, 'hair', 200, 80, '뿌리털', '')}`); },
  storeRoots: () => row([['carrot', '당근'], ['radish', '무'], ['sweetpotato', '고구마']], { h: 124 }),
  storeQ: () => row([['carrot', '당근'], ['radish', '무'], ['sweetpotato', '고구마'], ['potato', '감자']], { w: 300, h: 92, gap: 5 }),
  rootQ: () => pair('root-tap', 'root-fib', { h: 150 }),

  // ── 줄기
  dyeLab: () => row([['lily-before', '① 흰 백합 꽂기'], ['lily-after', '② 몇 시간 뒤 꽃잎'], ['celery-dye', '셀러리도 물들어요']], { h: 156 }),
  stemCut: () => { const list = [['lily-cross', '백합 줄기, 가로'], ['lily-long', '백합 줄기, 세로'], ['celery-cross', '셀러리, 가로'], ['celery-long', '셀러리, 세로']]; return row(list, { h: 116, gap: 6 }); },
  stemQ: () => { const p = put.fit('lily-cross', 40, 4, 160, 132); return svg(230, 142, `${p.g}${side(p, 'dot', 196, 24, '붉은 점', '')}`); },
  celeryQ: () => svg(240, 120, put.fit('celery-cross', 10, 6, 220, 108).g),
  lilyQ: () => pair('lily-before', 'lily-after', { h: 160 }),
  dyeQ: () => pair('celery-cross', 'celery-long', { w: 480, h: 130 }),
  stemShapes: () => row([['ph-sunflower', '곧은줄기', '해바라기'], ['twine', '감는줄기', '나팔꽃'], ['ph-creep', '기는줄기', '갯메꽃'], ['potato', '저장하는 줄기', '감자']], { h: 160, gap: 6 }),
  potatoFig: () => { const a = put.fit('potato', 70, 8, 140, 92), b = put.fit('sweetpotato', 286, 4, 150, 100); return svg(480, 122, `${panel(0, 0, 234, 122)}${panel(246, 0, 234, 122)}${a.g}${b.g}${side(a, 'bud', 56, 30, '싹이 나는 눈', '')}${label(117, 115, '감자 (줄기)')}${label(363, 115, '고구마 (뿌리)')}`); },
  potatoQ: () => pair('potato', 'sweetpotato', { h: 120, ma: '감자', mb: '고구마' }),
  stemKindQ: () => row([['twine', '나팔꽃'], ['ph-sunflower', '해바라기'], ['potato', '감자'], ['sweetpotato', '고구마']], { w: 300, h: 118, gap: 5 }),

  // ── 광합성
  leafLab: () => row([['foil-plant', '① 잎 일부 가리기'], ['alcohol', '② 초록색 빼기'], ['iodine-stripe', '③ 용액 떨어뜨리기']], { h: 148 }),
  photoFlow: () => { const box = (x, y, w, h, fill, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${LINE}" stroke-width="1"/>`; const to = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { color: '#a8987a', width: 1.8 }); return svg(480, 96, `${box(4, 4, 96, 26, '#f7eed3', 13)}${label(52, 21, '빛')}${box(4, 35, 96, 26, '#e8efe6', 13)}${label(52, 52, '이산화 탄소')}${box(4, 66, 96, 26, '#e8efe6', 13)}${label(52, 83, '물')}${to(106, 17, 168, 40)}${to(106, 48, 168, 48)}${to(106, 79, 168, 56)}<circle cx="222" cy="48" r="40" fill="#2f6b4a"/>${label(222, 47, '잎', { size: 15, fill: '#fff' })}${soft(222, 65, '광합성', { fill: '#fff' })}${to(268, 48, 340, 48)}${box(348, 22, 128, 52, '#f7eed3', 14)}${label(412, 45, '양분', { size: 14 })}${soft(412, 63, '녹말로 저장')}`); },
  photoQ: () => { const p = put.fit('foil-plant', 70, 2, 160, 132); return svg(300, 136, `<circle cx="34" cy="30" r="15" fill="#f4c33a"/>${arrow(52, 40, 86, 58, { color: '#d89b16' })}${label(34, 62, '햇빛')}${p.g}`); },
  iodineQ: () => { const p = put.fit('iodine-stripe', 42, 2, 210, 176); const [x, y] = p.at('leaf'); return svg(300, 182, `${p.g}${lead([x + 14, y - 36], 262, 26)}${tag(262, 26, '㉠')}${lead([x - 6, y - 4], 270, 92)}${tag(270, 92, '㉡')}${lead([x - 24, y + 34], 254, 160)}${tag(254, 160, '㉢')}`); },
  stripeQ: () => { const p = put.fit('iodine-stripe', 36, 2, 170, 140); const [x, y] = p.at('leaf'); return svg(300, 146, `${p.g}${lead([x - 4, y - 2], 208, 70)}${label(212, 74, '가렸던 곳', { anchor: 'start' })}`); },
  alcoholQ: () => { const p = put.fit('alcohol', 70, 2, 140, 160); return svg(300, 166, `${p.g}${side(p, 'alcohol', 236, 50, '알코올', '')}${side(p, 'water', 236, 112, '뜨거운 물', '')}${side(p, 'leaf', 62, 70, '잎', '')}`); },
  foodQ: () => { const p = put.fit('plant', 70, 2, 150, 170); return svg(300, 176, `${p.g}${side(p, 'leaf', 232, 76, '잎', '')}${side(p, 'stem', 58, 100, '줄기', '')}${side(p, 'root', 232, 146, '뿌리', '')}`); },

  // ── 증산
  bagLab: () => { const a = put.fit('bag-leaf', 40, 6, 180, 182), b = put.fit('bag-noleaf', 280, 6, 180, 182); return svg(480, 212, `${panel(0, 0, 234, 212)}${panel(246, 0, 234, 212)}${a.g}${b.g}${side(a, 'dew', 176, 34, '물방울', '', 16)}${label(117, 204, '잎이 있는 가지')}${label(363, 204, '잎을 뗀 가지')}`); },
  bagQ: () => pair('bag-leaf', 'bag-noleaf', { h: 190 }),
  upQ: () => svg(150, 160, put.fit('bag-leaf', 20, 2, 110, 156).g),
  stomata: () => { const open = (x, y, s) => `<g transform="translate(${x} ${y}) rotate(${s})"><path d="M0 -13C-12 -13 -12 13 0 13C-5 6 -5 -6 0 -13Z" fill="#6f9d3e" stroke="#355a1e" stroke-width="1.2"/><path d="M0 -13C12 -13 12 13 0 13C5 6 5 -6 0 -13Z" fill="#6f9d3e" stroke="#355a1e" stroke-width="1.2"/></g>`; const wall = [[0, 30, 56, 44], [56, 8, 60, 52], [116, 24, 60, 50], [10, 74, 62, 50], [72, 60, 56, 58], [128, 74, 54, 48], [30, 124, 70, 44], [100, 120, 66, 48]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="17" fill="#dcebc0" stroke="#86a95a" stroke-width="1.6"/>`).join(''); const id = `s613c${++uid}`; return svg(180, 196, `<clipPath id="${id}"><rect x="0" y="0" width="180" height="168" rx="8"/></clipPath><g clip-path="url(#${id})"><rect width="180" height="168" fill="#cfe2ae"/>${wall}${open(66, 66, 20)}${open(124, 112, -35)}${open(132, 34, 65)}</g>${lead([66, 66], 30, 176)}${label(34, 190, '기공')}${soft(120, 190, '잎 뒷면을 크게 본 모습')}`); },
  stomataQ: () => { const id = `s613c${++uid}`, c = (x, y) => `<rect x="${x}" y="${y}" width="52" height="34" rx="14" fill="#dcebc0" stroke="#86a95a" stroke-width="1.5"/>`; const open = (x, y) => `<path d="M${x} ${y - 14}C${x - 14} ${y - 14} ${x - 14} ${y + 14} ${x} ${y + 14}C${x - 5} ${y + 6} ${x - 5} ${y - 6} ${x} ${y - 14}ZM${x} ${y - 14}C${x + 14} ${y - 14} ${x + 14} ${y + 14} ${x} ${y + 14}C${x + 5} ${y + 6} ${x + 5} ${y - 6} ${x} ${y - 14}Z" fill="#6f9d3e" stroke="#355a1e" stroke-width="1.2"/>`; return svg(220, 116, `<clipPath id="${id}"><rect width="220" height="116" rx="8"/></clipPath><g clip-path="url(#${id})"><rect width="220" height="116" fill="#cfe2ae"/>${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(i => c(i * 54 - (r % 2) * 26, r * 38 + 2)).join('')).join('')}${open(80, 58)}${open(158, 34)}</g>`); },

  // ── 꽃
  flowerParts: () => { const p = put.fit('flower-cut', 66, 2, 210, 172); return svg(360, 180, `${p.g}${side(p, 'stigma', 282, 20, '암술', '', 16)}${side(p, 'anther', 286, 56, '수술', '끝에 꽃밥', 16)}${side(p, 'ovary', 282, 116, '씨방', '속에 밑씨', 16)}${side(p, 'sepal', 282, 162, '꽃받침', '', 16)}${side(p, 'petal', 58, 46, '꽃잎', '', 16)}`); },
  flowerQ: () => { const p = put.fit('flower-cut', 40, 2, 220, 176); return svg(300, 182, `${p.g}${sym(p, 'stigma', 276, 20, '㉠')}${sym(p, 'anther', 282, 68, '㉡')}${sym(p, 'sepal', 276, 162, '㉢')}`); },
  sepalQ: () => { const p = put.fit('flower-cut', 40, 2, 220, 176); return svg(300, 182, `${p.g}${sym(p, 'sepal', 276, 150, '㉠')}`); },
  pollinate: () => svg(480, 214, [['ph-bee', '곤충', '꿀벌'], ['bird-flower', '새', '동백꽃과 동박새'], ['wind-corn', '바람', '옥수수'], ['water-flower', '물', '나사말']].map(([n, a, b], i) => { const x = (i % 2) * 244, y = Math.floor(i / 2) * 110; return panel(x, y, 236, 104) + (n.startsWith('ph-') ? photo(n, x, y, 150, 104) : put.fit(n, x + 4, y + 4, 144, 96).g) + label(x + 193, y + 48, a, { size: 13 }) + soft(x + 193, y + 67, b); }).join('')),
  beeQ: () => svg(300, 190, photo('ph-bee', 0, 0, 300, 190)),

  // ── 열매와 씨
  fruitGrow: () => { const p = put.fit('apple-half', 330, 4, 120, 108); return svg(480, 134, `${photo('ph-appleflower', 0, 0, 140, 112)}${photo('ph-apple', 170, 0, 140, 112)}${panel(340, 0, 140, 112)}${put.fit('apple-half', 352, 4, 116, 104).g}${arrow(144, 56, 166, 56)}${arrow(314, 56, 336, 56)}${label(70, 128, '사과꽃')}${label(240, 128, '사과')}${label(410, 128, '속의 씨')}`); },
  disperse: () => row([['ph-dandelion', '민들레'], ['maple-seed', '단풍나무'], ['ph-cocklebur', '도꼬마리'], ['ph-tomato', '방울토마토'], ['pod', '콩']], { h: 112, gap: 6 }),
  burQ: () => svg(220, 150, photo('ph-cocklebur', 0, 0, 220, 150)),
  appleQ: () => { const p = put.fit('apple-half', 50, 4, 180, 178); return svg(300, 186, `${p.g}${side(p, 'seed', 248, 88, '씨', '')}`); },
  twoQ: () => pair('ph-dandelion', 'ph-cocklebur', { w: 480, h: 150, ma: '민들레 씨', mb: '도꼬마리 열매' }),

  // ── 융합 읽기
  hookeFig: () => { const a = put.fit('hooke', 6, 6, 290, 190), b = put.fit('cork', 304, 40, 170, 130); return svg(480, 204, `${panel(0, 0, 300, 204)}${panel(306, 0, 174, 204)}${a.g}${b.g}${side(a, 'tube', 252, 30, '현미경', '')}${label(393, 190, '코르크와 얇은 조각')}`); },
  cottonFig: () => { const p = put.fit('cotton', 110, 2, 230, 196); return svg(480, 202, `${p.g}${side(p, 'cotton', 356, 56, '솜', '씨에 붙은 긴 털')}${side(p, 'shell', 112, 140, '벌어진 열매', '')}`); },

  // ── 만들기
  make1: () => svg(230, 150, put.fit('make1', 4, 4, 222, 142).g),
  make2: () => svg(230, 150, put.fit('make2', 4, 4, 222, 142).g),
  make3: () => svg(230, 150, put.fit('make3', 4, 4, 222, 142).g),
  make4: () => svg(230, 150, put.fit('make4', 4, 4, 222, 142).g),

  // ── 정리
  sumFruit: () => row([['ph-rose', '해당화꽃'], ['ph-rosehip', '해당화 열매'], ['ph-acorn', '도토리'], ['ph-cucumber', '오이']], { h: 112, gap: 6 }),
  sumCell: () => svg(300, 100, `${panel(0, 0, 146, 100)}${panel(154, 0, 146, 100)}${put.fit('cell3d', 6, 6, 134, 88).g}${put.fit('roothair', 160, 4, 134, 92).g}`),
  sumLeaf: () => svg(300, 100, `${panel(0, 0, 146, 100)}${panel(154, 0, 146, 100)}${put.fit('iodine-stripe', 6, 4, 134, 92).g}${put.fit('bag-leaf', 160, 3, 134, 94).g}`),
  groups: () => row([['twine', '감는줄기'], ['ph-sunflower', '곧은줄기'], ['ph-creep', '기는줄기'], ['potato', '저장하는 줄기']], { h: 112, gap: 6 }),
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, fill, color, hide) => { const empty = hide && (blank || answer); return `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${empty ? '#fff' : fill}"${empty ? ` stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>` + (empty && !answer ? '' : label(x + w / 2, y + 17, t, { fill: empty ? '#c8322b' : color })); };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${LINE}" stroke-width="1.4"/>`;
    const rows = [['뿌리', '물 흡수', true], ['줄기', '물이 지나는 통로', false], ['잎', '광합성', true], ['꽃', '꽃가루받이', false], ['열매', '씨 보호와 퍼뜨리기', true]];
    return svg(480, 176, `${rows.map(([a, b, h], i) => { const y = 3 + i * 36; return link(140, 88, 184, y + 13) + link(260, y + 13, 294, y + 13) + node(184, y, 76, a, '#f7eed3', '#6b4a08') + node(294, y, 160, b, '#e8efe6', '#1e4631', h); }).join('')}<circle cx="98" cy="88" r="44" fill="#2f6b4a"/>${label(98, 85, '식물의', { fill: '#fff', size: 13 })}${label(98, 102, '구조와 기능', { fill: '#fff', size: 13 })}`);
  },
};
