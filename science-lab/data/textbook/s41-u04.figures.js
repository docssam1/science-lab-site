// 4-1 4단원 「다양한 생물과 우리 생활」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s41-u04/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d). 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s41-u04.shots.js';

const put = shots('s41-u04', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const left = (x, y, t, o = {}) => label(x, y, t, { anchor: 'start', ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
let uid = 0;
// 사진을 네모 칸에 꽉 채운다
const photo = (name, x, y, w, h, r = 5) => { const id = `u4p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="https://docssam1.github.io/science-lab-assets/textbook/s41-u04/${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
const pic = (n, x, y, w, h) => n.startsWith('ph-') ? photo(n, x, y, w, h) : put.fit(n, x, y, w, h).g;
// 사진 위에 올리는 동그란 기호
const badge = (x, y, t) => tag(x, y, t);
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 10, size = 11.5, sub = 10.2 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21, isP = name.startsWith('ph-'); return panel(x, 0, cw, h) + (isP ? photo(name, x, 0, cw, h - foot, 5) : put.fit(name, x + 7, 6, cw - 14, h - foot - 9).g) + txt(x + cw / 2, h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) + (b ? txt(x + cw / 2, h - 6, b, { size: sub, w: 500, fill: C.soft }) : ''); }).join('')); };
const pair = (a, b, { w = 300, h = 120, ma = '(가)', mb = '(나)' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + (n.startsWith('ph-') ? photo(n, x, 21, cw, h - 21, 4) : put.fit(n, x + 6, 20, cw - 12, h - 27).g) + mark(x + 7, 15, m)).join('')); };
const quad = (list, { w = 300, h = 190, size = 11.5 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map(([n, t], i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6), foot = t ? 20 : 0; return panel(x, y, cw, ch) + (n.startsWith('ph-') ? photo(n, x, y, cw, ch - foot) : put.fit(n, x + 24, y + 5, cw - 34, ch - (t ? 26 : 10)).g) + badge(x + 13, y + 13, '㉠㉡㉢㉣'[i]) + (t ? label(x + cw / 2, y + ch - 6, t, { size }) : ''); }).join('')); };
const side = (p, k, x, y, t, d) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }) + (d ? txt(x, y + 14, d, { size: 10.2, w: 500, fill: C.soft, anchor: a }) : ''); };

export const FIG = {
  // ── 균류
  fungiLab: () => row([['ph-mushroom', '버섯'], ['ph-gill', '갓의 안쪽'], ['ph-bread', '빵에 핀 곰팡이'], ['mold-zoom', '확대한 곰팡이']], { h: 116 }),
  mushParts: () => { const p = put.fit('mushroom-cut', 96, 2, 288, 196); return svg(480, 200, `${p.g}${side(p, 'cap', 400, 40, '갓', '')}${side(p, 'under', 400, 74, '주름', '갓의 안쪽')}${side(p, 'stem', 400, 112, '자루', '')}${side(p, 'thread', 82, 158, '균사', '가는 실 모양')}`); },
  moldParts: () => { const p = put.fit('mold-zoom', 60, 2, 172, 172); return svg(300, 176, `${p.g}${side(p, 'head', 240, 40, '포자', '')}${side(p, 'thread', 240, 146, '균사', '')}`); },
  moldQ: () => { const p = put.fit('mold-zoom', 40, 2, 180, 180); return svg(300, 184, `${p.g}${[['spore', 262, 16, '㉠'], ['thread', 262, 142, '㉡']].map(([k, x, y, t]) => (k === 'spore' ? `<circle cx="174" cy="35" r="5" fill="none" stroke="${C.ink}" stroke-width=".9"/><path d="M178.9 33.9L${x - 10} ${y}" stroke="${C.ink}" stroke-width=".9" fill="none"/>` : lead(p.at(k), x - 10, y)) + tag(x, y, t)).join('')}`); },
  fungiPlant: () => { const a = put.fit('mushroom-cut', 8, 8, 218, 150), b = put.fit('plant', 290, 8, 118, 150); return svg(480, 184, `${panel(0, 0, 234, 184)}${panel(246, 0, 234, 184)}${a.g}${b.g}${side(b, 'flower', 412, 34, '꽃', '')}${side(b, 'leaf', 412, 88, '잎', '')}${side(b, 'root', 412, 146, '뿌리', '')}${label(117, 176, '버섯 (균류)', { size: 12 })}${label(349, 176, '식물', { size: 12 })}`); },
  fungiPlantQ: () => pair('mushroom-cut', 'plant', { h: 134 }),
  fungiMany: () => row([['ph-enoki', '나무에 난 버섯'], ['ph-fly', '독이 있는 광대버섯'], ['ph-orange', '귤에 핀 곰팡이']], { h: 126 }),
  micro: () => { const p = put.fit('microscope', 84, 2, 142, 206); return svg(300, 210, `${p.g}${[['eye', 232, 22, '접안렌즈'], ['obj', 78, 96, '대물렌즈'], ['stage', 78, 140, '재물대'], ['lamp', 78, 186, '조명'], ['knob', 236, 158, '조절 나사']].map(([k, x, y, t]) => side(p, k, x, y, t, '')).join('')}`); },
  microQ: () => { const p = put.fit('microscope', 84, 2, 142, 206); return svg(300, 210, `${p.g}${[['eye', 248, 22, '㉠'], ['obj', 62, 96, '㉡'], ['stage', 62, 140, '㉢']].map(([k, x, y, t]) => lead(p.at(k), x + (x < 150 ? 10 : -10), y) + tag(x, y, t)).join('')}`); },
  // ── 원생생물
  protLab: () => row([['algae-dish', '해캄 (맨눈)'], ['ph-spiro', '해캄 (확대)'], ['ph-shoe', '짚신벌레 (확대)']], { h: 128 }),
  protParts: () => { const a = put.fit('spiro-zoom', 62, 2, 150, 150), b = put.fit('shoe-zoom', 316, 2, 150, 150); return svg(480, 176, `${a.g}${b.g}${side(a, 'band', 56, 44, '초록색 띠', '')}${side(a, 'wall', 56, 118, '마디', '')}${side(b, 'hair', 308, 60, '가는 털', '')}${label(137, 170, '해캄', { size: 12 })}${label(391, 170, '짚신벌레', { size: 12 })}`); },
  // 두 단 사이에 들어가는 좁은 그림은 글자가 작아지지 않게 폭을 줄여 짠다
  protTwo: () => { const a = put.fit('spiro-zoom', 60, 2, 106, 106), b = put.fit('shoe-zoom', 222, 2, 106, 106); return svg(330, 128, `${a.g}${b.g}${side(a, 'band', 54, 34, '초록색 띠', '')}${side(a, 'wall', 54, 92, '마디', '')}${side(b, 'hair', 216, 40, '가는 털', '')}${label(113, 123, '해캄', { size: 12 })}${label(275, 123, '짚신벌레', { size: 12 })}`); },
  microS: () => { const p = put.fit('microscope', 48, 2, 112, 162); return svg(212, 166, `${p.g}${[['eye', 158, 20, '접안렌즈'], ['obj', 50, 74, '대물렌즈'], ['stage', 46, 110, '재물대'], ['lamp', 46, 146, '조명'], ['knob', 164, 122, '조절 나사']].map(([k, x, y, t]) => side(p, k, x, y, t, '')).join('')}`); },
  petriS: () => { const p = put.fit('petri', 2, 26, 140, 108); return svg(224, 140, `${p.g}${side(p, 'mold', 142, 22, '푸른곰팡이', '')}${side(p, 'ring', 148, 72, '세균 없는 곳', '')}${side(p, 'germ', 148, 124, '세균', '')}`); },
  cheese: () => svg(150, 96, put.fit('cheese', 4, 2, 142, 92).g),
  green: () => svg(150, 104, photo('ph-green', 0, 0, 150, 104)),
  protQ: () => pair('ph-spiro', 'ph-shoe', { h: 122 }),
  protMany: () => row([['ph-euglena', '유글레나'], ['ph-bell', '종벌레'], ['ph-volvox', '볼복스']], { h: 126 }),
  pond: () => svg(240, 150, put.fit('pond', 4, 2, 232, 146).g),
  // ── 세균
  germs: () => row([['germ-round', '공 모양'], ['germ-rod', '막대 모양'], ['germ-spiral', '나선 모양']], { h: 148, size: 12 }),
  germsQ: () => { const X = [50, 150, 250]; return svg(300, 122, ['germ-round', 'germ-rod', 'germ-spiral'].map((n, i) => put.fit(n, X[i] - 46, 2, 92, 92).g + tag(X[i], 110, '㉠㉡㉢'[i])).join('')); },
  places: () => row([['place-soil', '흙'], ['place-water', '물'], ['place-door', '문손잡이'], ['place-phone', '휴대 전화']], { h: 106 }),
  groups: () => row([['ph-mushroom', '균류', '버섯, 곰팡이'], ['ph-spiro', '원생생물', '해캄, 짚신벌레'], ['germ-rod', '세균', '공·막대·나선 모양']], { h: 140, size: 12, sub: 10.8 }),
  groupsQ: () => quad([['ph-enoki', '버섯'], ['ph-shoe', '짚신벌레'], ['germ-round', '공 모양 세균'], ['ph-orange', '곰팡이']], { h: 194 }),
  leeuwen: () => { const p = put.fit('leeuwenhoek', 160, 2, 128, 214); return svg(480, 220, `${p.g}${side(p, 'lens', 320, 52, '렌즈', '작은 구슬 모양 유리')}${side(p, 'pin', 126, 40, '바늘 끝', '관찰할 것을 꽂는 곳')}${side(p, 'screw', 320, 146, '나사', '돌려서 자리를 맞춰요')}`); },
  // ── 우리 생활에 미치는 영향
  foods: () => row([['doenjang', '된장'], ['kimchi', '김치'], ['yogurt', '요구르트'], ['loaf', '빵']], { h: 104 }),
  helpNature: () => svg(480, 140, `${panel(0, 0, 234, 140)}${panel(246, 0, 234, 140)}${put.fit('decay', 14, 6, 206, 108).g}${put.fit('pond', 260, 6, 206, 108).g}${label(117, 132, '죽은 식물을 분해하는 버섯')}${label(363, 132, '원생생물이 사는 연못')}`),
  harms: () => row([['ph-bread', '상한 음식'], ['tooth', '충치'], ['ph-mildew', '식물의 병'], ['red-tide', '적조']], { h: 106 }),
  prevent: () => row([['foot-soap', '비누로 손 씻기'], ['fridge', '음식물 냉장 보관'], ['cook', '음식물 익혀 먹기']], { h: 122 }),
  lifeQ: () => quad([['ph-bread', '빵이 상함'], ['yogurt', '요구르트'], ['tooth', '충치'], ['decay', '낙엽 분해']], { h: 194 }),
  preventQ: () => quad([['foot-soap', ''], ['fridge', ''], ['cook', ''], ['ph-orange', '']], { h: 184 }),
  dough: () => { const at = [['dough-start', 0, '처음'], ['dough-cold', 164, '찬물 반죽, 40분 뒤'], ['dough-warm', 328, '따뜻한 물 반죽, 40분 뒤']]; return svg(480, 172, at.map(([n, x, t]) => panel(x, 0, 152, 172) + put(n, x + 74, 140, 45).g + label(x + 76, 164, t, { size: 11 })).join('')); },
  doughQ: () => svg(300, 150, [['dough-cold', 0, '(가)'], ['dough-warm', 154, '(나)']].map(([n, x, m]) => panel(x, 0, 146, 150) + put(n, x + 74, 140, 42).g + mark(x + 7, 15, m)).join('')),
  yeast: () => { const p = put.fit('yeast-zoom', 34, 2, 150, 150); return svg(240, 154, `${p.g}`); },
  petri: () => { const p = put.fit('petri', 20, 4, 176, 142); return svg(300, 150, `${p.g}${side(p, 'mold', 204, 26, '푸른곰팡이', '')}${side(p, 'ring', 204, 74, '세균이 없는 곳', '')}${side(p, 'germ', 204, 122, '세균', '')}`); },
  petriQ: () => { const p = put.fit('petri', 30, 2, 200, 152); return svg(300, 156, `${p.g}${[['mold', 266, 24, '㉠'], ['ring', 266, 74, '㉡'], ['germ', 266, 124, '㉢']].map(([k, x, y, t]) => lead(p.at(k), x - 10, y) + tag(x, y, t)).join('')}`); },
  uses: () => { const L = [['use-medicine', '질병을 치료하는 약', '곰팡이, 세균'], ['use-water', '더러운 물 정화', '세균, 원생생물'], ['use-fuel', '생물 연료', '원생생물'], ['use-food', '건강식품', '원생생물'], ['use-pest', '생물 농약', '세균, 곰팡이'], ['use-plastic', '잘 분해되는 플라스틱', '세균']]; return svg(480, 246, L.map(([n, a, b], i) => { const x = (i % 3) * 163.4, y = Math.floor(i / 3) * 126; return panel(x, y, 153, 120) + put.fit(n, x + 12, y + 6, 129, 76).g + txt(x + 76.5, y + 99, a, { size: 11.5, w: 700, fill: C.ink }) + txt(x + 76.5, y + 113, b, { size: 10.2, w: 500, fill: C.soft }); }).join('')); },
  usesQ: () => quad([['use-medicine', '치료 약'], ['use-water', '물 정화'], ['use-fuel', '생물 연료'], ['use-pest', '생물 농약']], { h: 192 }),
  jang: () => { const L = [['meju-make', '① 메주 빚기'], ['meju-hang', '② 매달아 띄우기'], ['meju-brine', '③ 소금물에 담그기'], ['jang-done', '④ 된장과 간장']]; return row(L, { h: 108, size: 11 }); },
  make1: () => svg(150, 92, put.fit('make1', 20, 2, 110, 88).g), make2: () => svg(150, 92, put.fit('make2', 20, 2, 110, 88).g), make3: () => svg(150, 92, put.fit('make3', 20, 2, 110, 88).g), make4: () => svg(150, 92, put.fit('make4', 10, 2, 130, 88).g),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '다양한', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '생물', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 작은 생물의 특징', { fill: C.soft, size: 11 })}${label(393, 14, '02 우리 생활과 생물', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '균류: 버섯, 곰팡이', { ...B, hide: true })}${node(0, 83, 168, '원생생물: 해캄, 짚신벌레', { ...B, hide: true })}${node(0, 139, 168, '세균: 매우 작고 단순함', B)}
      ${node(306, 27, 174, '이로움: 발효 음식, 분해')}${node(306, 83, 174, '해로움: 질병, 상한 음식', { hide: true })}${node(306, 139, 174, '생명과학의 이용: 약, 연료')}`);
  },
};
