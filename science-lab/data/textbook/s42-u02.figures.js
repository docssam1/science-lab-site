// 4-2 2단원 「생물과 환경」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s42-u02/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d). 이름표, 화살표, 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s42-u02.shots.js';

const put = shots('s42-u02', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', AR = '#a3541f';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${C.ink}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.9" fill="${C.ink}" stroke="#fff" stroke-width=".7"/>`;
let uid = 0;
const photo = (name, x, y, w, h, r = 5) => { const id = `u22p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="https://docssam1.github.io/science-lab-assets/textbook/s42-u02/${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
const pic = (n, x, y, w, h) => n.startsWith('ph-') ? photo(n, x, y, w, h) : put.fit(n, x, y, w, h).g;
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5, sub = 10.2 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = (a ? 20 : 4) + (b ? 13 : 0), isP = name.startsWith('ph-'); return panel(x, 0, cw, h) + pic(name, x + (isP ? 3 : 2), isP ? 3 : 2, cw - (isP ? 6 : 4), h - foot - (isP ? 3 : 2)) + (a ? label(x + cw / 2, h - foot + 14, a, { size }) : '') + (b ? label(x + cw / 2, h - 6, b, { size: sub, w: 500 }) : ''); }).join('')); };
// 두 단 카드 (문제용 2×2)
const quad = (list, { w = 300, h = 210 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map(([n, m], i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch, '#fbf8f0') + pic(n, x + 3, y + 3, cw - 6, ch - 6) + tag(x + 13, y + 13, m); }).join('')); };
// 3D 그림 + 이름표. items: [자리, 글자 x, 글자 y, 말, 설명]
const tagged = (name, box, items, W, H) => { const p = put.fit(name, ...box); return svg(W, H, p.g + items.map(([k, x, y, t, d]) => { const right = x > p.at(k)[0]; return lead(p.at(k), x + (right ? -3 : 3), y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: right ? 'start' : 'end' }) + (d ? txt(x, y + 13, d, { size: 10.2, w: 500, fill: C.soft, anchor: right ? 'start' : 'end' }) : ''); }).join('')); };
const signs = (name, box, items, W, H) => { const p = put.fit(name, ...box); return svg(W, H, p.g + items.map(([k, x, y, t]) => { const [px, py] = p.at(k), a = Math.atan2(py - y, px - x); return lead([px, py], x + 9 * Math.cos(a), y + 9 * Math.sin(a)) + tag(x, y, t); }).join('')); };

// ── 먹이 관계. nodes: { key: [x, y, 사진, 이름] }, 화살표는 먹히는 쪽 → 먹는 쪽
const head = (x, y, a, c = AR) => `<path d="M${x} ${y}L${x - 8 * Math.cos(a - .42)} ${y - 8 * Math.sin(a - .42)}L${x - 8 * Math.cos(a + .42)} ${y - 8 * Math.sin(a + .42)}Z" fill="${c}"/>`;
const link = (p, q, r1, r2, width = 1.7) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), x1 = p[0] + (r1 + 1.5) * Math.cos(a), y1 = p[1] + (r1 + 1.5) * Math.sin(a), x2 = q[0] - (r2 + 2.5) * Math.cos(a), y2 = q[1] - (r2 + 2.5) * Math.sin(a); return `<path d="M${x1} ${y1}L${x2 - 5 * Math.cos(a)} ${y2 - 5 * Math.sin(a)}" stroke="${AR}" stroke-width="${width}" fill="none"/>${head(x2, y2, a)}`; };
const node = (x, y, img, name, r) => { const w = name.length * 11 + 8; return `<circle cx="${x}" cy="${y}" r="${r + 1.5}" fill="#fff" stroke="${G}" stroke-width="1.4"/>${photo(img, x - r, y - r, 2 * r, 2 * r, r)}<rect x="${x - w / 2}" y="${y + r - 6}" width="${w}" height="15" rx="7.5" fill="#fffdf8" stroke="#c9bda5" stroke-width=".8"/>${label(x, y + r + 5, name, { size: 11 })}`; };
const net = (nodes, edges, r = 24) => edges.map(([a, b]) => { const [p, q] = [nodes[a], nodes[b]], up = p[1] - q[1] > 1.2 * Math.abs(p[0] - q[0]); return link(p, q, r, r + (up ? 14 : 0)); }).join('') + Object.values(nodes).map(([x, y, i, n]) => node(x, y, i, n, r)).join('');
const WEB = [['rice', 'hopper'], ['rice', 'sparrow'], ['foxtail', 'hopper'], ['foxtail', 'sparrow'], ['hopper', 'sparrow'], ['hopper', 'frog'], ['sparrow', 'kestrel'], ['sparrow', 'snake'], ['frog', 'snake'], ['frog', 'kestrel']];
const FOOD = { rice: ['ph-rice', '벼'], foxtail: ['ph-foxtail', '강아지풀'], hopper: ['ph-hopper', '메뚜기'], sparrow: ['ph-sparrow', '참새'], frog: ['ph-frog', '개구리'], snake: ['ph-snake', '구렁이'], kestrel: ['ph-kestrel', '황조롱이'] };
const twoWaysQ = () => { const A = { g: [52, 40, 'ph-foxtail', '풀'], h: [150, 40, 'ph-hopper', '메뚜기'], f: [248, 40, 'ph-frog', '개구리'] };
  const B = { g: [40, 162, 'ph-foxtail', '풀'], h: [146, 112, 'ph-hopper', '메뚜기'], s: [146, 164, 'ph-spider', '거미'], w: [146, 216, 'ph-worm', '지렁이'], f: [256, 162, 'ph-frog', '개구리'] };
  return svg(300, 244, panel(0, 0, 300, 72) + panel(0, 80, 300, 164) + net(A, [['g', 'h'], ['h', 'f']], 22) + net(B, [['g', 'h'], ['h', 'f'], ['s', 'f'], ['w', 'f']], 19) + mark(5, 14, '(가)') + mark(5, 96, '(나)')); };
const at = pos => Object.fromEntries(Object.entries(pos).map(([k, [x, y]]) => [k, [x, y, ...FOOD[k]]]));
// (가) 먹이가 한 가지, (나) 먹이가 여러 가지
const twoWays = (caps) => { const N1 = { g: [42, 98, 'ph-foxtail', '풀'], h: [118, 98, 'ph-hopper', '메뚜기'], f: [194, 98, 'ph-frog', '개구리'] };
  const N2 = { g: [280, 98, 'ph-foxtail', '풀'], h: [358, 46, 'ph-hopper', '메뚜기'], s: [358, 102, 'ph-spider', '거미'], w: [358, 158, 'ph-worm', '지렁이'], f: [440, 102, 'ph-frog', '개구리'] };
  return svg(480, caps ? 204 : 190, panel(0, 0, 232, 190) + panel(248, 0, 232, 190) + net(N1, [['g', 'h'], ['h', 'f']], 22) + net(N2, [['g', 'h'], ['h', 'f'], ['s', 'f'], ['w', 'f']], 20) + mark(8, 17, '(가)') + mark(256, 17, '(나)') + (caps ? label(116, 202, '개구리의 먹이가 한 가지') + label(364, 202, '개구리의 먹이가 세 가지') : '')); };
const acts4 = [['act-recycle', '분리배출'], ['act-bike', '자전거 타기'], ['act-cup', '양치 컵 쓰기'], ['act-bag', '장바구니 쓰기']];

export const FIG = {
  // ── 생태계의 구성
  forest: () => tagged('forest', [64, 0, 340, 248], [['sun', 62, 26, '햇빛'], ['deer', 58, 100, '고라니'], ['mushroom', 58, 182, '버섯'], ['rock', 58, 232, '바위'], ['tree', 414, 44, '나무'], ['water', 414, 150, '물'], ['worm', 414, 196, '지렁이'], ['soil', 414, 232, '흙']], 480, 250),
  forestQ: () => signs('forest', [40, 0, 320, 234], [['tree', 382, 40, '㉠'], ['water', 382, 140, '㉡'], ['mushroom', 20, 156, '㉢'], ['rock', 188, 224, '㉣'], ['worm', 20, 212, '㉤']], 400, 236),
  ecoKinds: () => row([['eco-pond', '강'], ['eco-sea', '바다'], ['eco-garden', '화단']], { h: 122 }),
  sortLab: () => row([['ph-clover', '토끼풀'], ['ph-oak', '참나무'], ['ph-hopper', '메뚜기'], ['ph-sparrow', '참새'], ['ph-frog', '개구리'], ['ph-mushroom', '버섯']], { h: 96, gap: 6, size: 11 }),
  roles: () => row([['ph-clover', '생산자', '토끼풀'], ['ph-hopper', '소비자', '메뚜기'], ['ph-mushroom', '분해자', '버섯']], { h: 138, size: 12, sub: 10.8 }),
  rolesQ: () => svg(400, 108, [['ph-clover', '㉠'], ['ph-sparrow', '㉡'], ['ph-mushroom', '㉢'], ['ph-hopper', '㉣']].map(([n, m], i) => photo(n, i * 101, 0, 97, 108) + tag(i * 101 + 13, 13, m)).join('')),
  litter: () => svg(200, 118, put.fit('litter', 0, 0, 200, 118).g),
  flytrap: () => svg(240, 128, photo('ph-flytrap', 0, 0, 240, 128)),
  // ── 먹이 관계
  chain: () => { const n = at({ rice: [48, 40], hopper: [176, 40], frog: [304, 40], snake: [432, 40] }); return svg(480, 82, net(n, [['rice', 'hopper'], ['hopper', 'frog'], ['frog', 'snake']], 30)); },
  web: () => svg(480, 286, net(at({ rice: [66, 248], foxtail: [216, 248], hopper: [384, 222], sparrow: [186, 128], frog: [424, 100], snake: [306, 34], kestrel: [74, 46] }), WEB, 28)),
  board: () => { const p = put.fit('board', 40, 0, 400, 256); const K = ['rice', 'foxtail', 'hopper', 'sparrow', 'frog', 'snake', 'kestrel'];
    const box = Object.fromEntries(K.map(k => { const a = p.at(k + '_tl'), b = p.at(k + '_br'); return [k, { c: p.at(k), x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] }]; }));
    const edge = (A, B) => { const dx = B.c[0] - A.c[0], dy = B.c[1] - A.c[1], cut = R => Math.min(R.w / 2 / Math.abs(dx || 1e-6), R.h / 2 / Math.abs(dy || 1e-6)); const s = cut(A), e = cut(B), x1 = A.c[0] + dx * s, y1 = A.c[1] + dy * s, x2 = B.c[0] - dx * e, y2 = B.c[1] - dy * e; return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${AR}" stroke-width="1.8" fill="none"/>${head(x2, y2, Math.atan2(dy, dx))}<circle cx="${x1}" cy="${y1}" r="2.4" fill="${AR}"/>`; };
    return svg(480, 258, p.g + K.map(k => { const b = box[k], [img, n] = FOOD[k]; return photo(img, b.x + 3, b.y + 3, b.w - 6, b.h - 18, 2) + label(b.c[0], b.y + b.h - 4, n, { size: 10.5 }); }).join('') + WEB.map(([a, b]) => edge(box[a], box[b])).join('')); },
  compare: () => twoWays(true),
  compareQ: () => twoWaysQ(),
  webQ: () => { const n = { oak: [62, 222, 'ph-oak', '참나무'], maple: [240, 222, 'ph-maple', '단풍나무'], chip: [40, 128, 'ph-chipmunk', '다람쥐'], larva: [160, 150, 'ph-larva', '애벌레'], tit: [252, 112, 'ph-tit', '박새'], owl: [82, 34, 'ph-owl', '올빼미'], snake: [220, 34, 'ph-snake', '구렁이'] };
    return svg(300, 256, net(n, [['oak', 'chip'], ['oak', 'larva'], ['maple', 'larva'], ['larva', 'tit'], ['tit', 'owl'], ['tit', 'snake'], ['chip', 'snake'], ['chip', 'owl']], 22)); },
  seaQ: () => svg(300, 214, put.fit('eco-sea', 0, 0, 300, 214).g),
  pondQ: () => svg(360, 232, put.fit('eco-pond', 0, 0, 360, 232).g),
  isleQ: () => { const A = { hare: [42, 100, 'ph-hare', '토끼'], fox: [150, 100, 'ph-fox', '여우'] }, B = { hare: [278, 46, 'ph-hare', '토끼'], vole: [278, 102, 'ph-vole', '들쥐'], bird: [278, 158, 'ph-sparrow', '새'], fox: [422, 102, 'ph-fox', '여우'] };
    return svg(480, 190, panel(0, 0, 200, 190, '#f4efe0') + panel(216, 0, 264, 190, '#f4efe0') + net(A, [['hare', 'fox']], 25) + net(B, [['hare', 'fox'], ['vole', 'fox'], ['bird', 'fox']], 21) + mark(8, 17, '(가) 섬') + mark(224, 17, '(나) 섬')); },
  wolfRow: () => row([['ph-wolf', '늑대'], ['ph-elk', '엘크'], ['ph-willow', '버드나무'], ['ph-beaver', '비버']], { h: 112 }),
  // ── 사람의 활동과 생태계
  pollute: () => row([['pol-air', '대기오염'], ['pol-water', '수질오염'], ['pol-soil', '토양오염']], { h: 140, size: 12 }),
  polluteQ: () => svg(300, 330, [['pol-air', '㉠'], ['pol-water', '㉡'], ['pol-soil', '㉢']].map(([n, m], i) => { const y = i * 111; return panel(20, y, 260, 107, '#fbf8f0') + pic(n, 40, y + 3, 220, 101) + tag(33, y + 14, m); }).join('')),
  spread: () => { const p = put.fit('spread', 0, 14, 200, 120); const t = (k, x, y, s) => lead(p.at(k), x, y > p.at(k)[1] ? y - 10 : y + 3) + label(x, y, s, { size: 11 }); return svg(200, 152, p.g + t('smoke', 26, 11, '매연') + t('rain', 172, 34, '비') + t('field', 68, 148, '밭') + t('river', 150, 148, '강')); },
  turtle: () => svg(200, 118, photo('ph-turtle', 0, 0, 200, 118)),
  river: () => { const p = put.fit('river3', 0, 0, 480, 204); return svg(480, 228, p.g + [['up', 66, '산골짜기'], ['town', 238, '마을 앞'], ['sew', 402, '하수가 흘러드는 곳']].map(([k, x, s]) => lead(p.at(k), x, 210) + label(x, 222, s)).join('')); },
  habitat: () => row([['hab-road', '집과 도로를 지은 숲'], ['hab-tide', '갯벌을 메운 곳']], { h: 172 }),
  save: () => row([['plant', '하수 처리장'], ['eco-bridge', '생태 통로'], ['wetland', '습지 보호 구역']], { h: 126 }),
  restore: () => svg(480, 178, [['bank-wall', 0, '콘크리트로 덮은 강가'], ['bank-nature', 254, '흙과 돌, 물풀이 있는 강가']].map(([n, x, s]) => panel(x, 0, 226, 178) + pic(n, x + 3, 3, 220, 150) + label(x + 113, 170, s)).join('') + `<path d="M230 80h12v-7l11 12-11 12v-7h-12z" fill="${AR}"/>`),
  crane: () => svg(200, 98, put.fit('crane', 0, 0, 200, 98).g),
  moleQ: () => tagged('mole', [0, 14, 300, 108], [['spray', 62, 11, '농약'], ['worm', 92, 138, '지렁이'], ['mole', 232, 138, '두더지']], 300, 144),
  roadQ: () => svg(300, 364, [['hab-road', 0, '(가)'], ['eco-bridge', 184, '(나)']].map(([n, y, m]) => panel(20, y, 260, 180, '#fbf8f0') + pic(n, 23, y + 4, 254, 172) + mark(28, y + 17, m)).join('')),
  roadCut: () => svg(320, 232, put.fit('hab-road', 0, 0, 320, 232).g),
  stork: () => { const p = put.fit('stork', 0, 0, 440, 234); return svg(480, 252, p.g + [['stork', 452, 40, '황새'], ['pool', 452, 190, '둠벙'], ['paddy', 26, 248, '논']].map(([k, x, y, s]) => lead(p.at(k), x + (x > 240 ? -12 : 10), y - 4) + label(x, y, s)).join('')); },
  // ── 실천
  acts: () => row(acts4, { h: 126 }),
  actsQ: () => quad(acts4.map(([n], i) => [n, '㉠㉡㉢㉣'[i]]), { w: 400, h: 232 }),
  make1: () => svg(150, 100, put.fit('make1', 4, 2, 142, 96).g), make2: () => svg(150, 100, put.fit('make2', 4, 2, 142, 96).g), make3: () => svg(150, 100, put.fit('make3', 4, 2, 142, 96).g), make4: () => svg(150, 100, put.fit('make4', 4, 2, 142, 96).g),
  // ── 단원 정리
  groups: () => row([['ph-clover', '생산자'], ['ph-sparrow', '소비자'], ['ph-mushroom', '분해자']], { h: 100 }),
  map: ({ blank = false, answer = false } = {}) => {
    const box = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.5"` : ''}/>` + (blank && hide ? (answer ? label(x + w / 2, y + 18, t, { fill: C.red || '#c2452d', size: 11 }) : '') : label(x + w / 2, y + 18, t, { fill: color, size: 11 }));
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const curve = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 180, `${curve(206, 98, 176, 42)}${curve(206, 98, 176, 98)}${curve(206, 98, 176, 154)}${curve(274, 98, 304, 42)}${curve(274, 98, 304, 98)}${curve(274, 98, 304, 154)}
      <circle cx="240" cy="98" r="35" fill="${G}"/>${txt(240, 95, '생물과', { size: 12, w: 700, fill: '#fff' })}${txt(240, 110, '환경', { size: 12, w: 700, fill: '#fff' })}
      ${label(88, 14, '01 생태계와 먹이 관계', { fill: C.soft, size: 11 })}${label(392, 14, '02 사람의 활동과 보전', { fill: C.soft, size: 11 })}
      ${box(0, 28, 176, '생물 요소, 비생물 요소', B)}${box(0, 84, 176, '생산자, 소비자, 분해자', { ...B, hide: true })}${box(0, 140, 176, '먹이사슬, 먹이그물', { ...B, hide: true })}
      ${box(304, 28, 176, '환경오염: 공기, 물, 흙', { hide: true })}${box(304, 84, 176, '생태계 보전과 복원')}${box(304, 140, 176, '토의하고 실천하기')}`);
  },
};
