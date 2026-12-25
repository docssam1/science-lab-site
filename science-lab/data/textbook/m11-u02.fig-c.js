// 개념 쪽 그림(l1…~l4…, map)과 두 그림 파일이 함께 쓰는 도구. 사물은 3D·사진 위에 이름표만 얹는다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m11-u02.shots.js';
import { SHOTS as EXTRA } from './m11-u02-fig.shots.js';

export const put = shots('m11-u02', SHOTS), more = shots('m11-u02-fig', EXTRA);
export const fit = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const fitX = (name, x, y, w, h) => more.fit(name, x, y, w, h);
export const INK = C.ink, GRN = '#1f7a52', RED = '#c23a2f';
export const r1 = v => +v.toFixed(1);
export const T = (x, y, s, { size = 11.5, w = 700, fill = INK, anchor = 'middle' } = {}) =>
  `<g style="paint-order:stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size, w, fill, anchor })}</g>`;
export const line = (x1, y1, x2, y2, { c = INK, w = 1, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
export const dot = ([x, y], c = INK, r = 2.3) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}" stroke="#fff" stroke-width=".8"/>`;
export const A = (x1, y1, x2, y2, { c = INK, w = 1.8, dash = '' } = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 7.5, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), s = 3.8;
  return line(x1, y1, bx + Math.cos(a), by + Math.sin(a), { c, w, dash }) + `<path d="M${r1(x2)} ${r1(y2)}L${r1(bx - s * Math.sin(a))} ${r1(by + s * Math.cos(a))}L${r1(bx + s * Math.sin(a))} ${r1(by - s * Math.cos(a))}z" fill="${c}"/>`;
};
// 이름표: (tx, ty)의 글에서 그림 속 점 p까지 선을 긋는다.
export const lab = (p, tx, ty, s, { anchor = 'middle', size = 11.5 } = {}) => {
  const lx = anchor === 'start' ? tx - 3 : anchor === 'end' ? tx + 3 : tx;
  const ly = anchor === 'middle' ? (ty < p[1] ? ty + 4 : ty - size) : ty - 4;
  return line(lx, ly, p[0], p[1], { c: '#4b4335', w: 1 }) + dot(p) + T(tx, ty, s, { anchor, size });
};
// 기호 동그라미와 선
export const mark = (p, tx, ty, s) => line(tx, ty, p[0], p[1], { c: INK, w: 1.1 }) + dot(p)
  + `<circle cx="${r1(tx)}" cy="${r1(ty)}" r="9.5" fill="#fff" stroke="${INK}" stroke-width="1.3"/>` + txt(r1(tx), r1(ty + 4), s, { size: 11.5, w: 800 });
export const card = (x, y, w, h, fill = C.tint, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
let seq = 0;
const image = (dir, file, x, y, w, h, { r = 6, round = false, pos = 'xMidYMid' } = {}) => {
  const id = `m2p${++seq}`, clip = round ? `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${Math.min(w, h) / 2}"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  return `<clipPath id="${id}">${clip}</clipPath><image href="../assets/textbook/${dir}/${file}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${pos} slice" clip-path="url(#${id})"/>`;
};
export const photo = (name, x, y, w, h, o) => image('m11-u02', `ph-${name}`, x, y, w, h, o);
export const photoX = (name, x, y, w, h, o) => image('m11-u02-fig', `ph-${name}`, x, y, w, h, o);
export const ringImg = (s, x, y, d) => {
  const id = `m2r${++seq}`;
  return `<clipPath id="${id}"><circle cx="${x + d / 2}" cy="${y + d / 2}" r="${d / 2}"/></clipPath><g clip-path="url(#${id})">${s}</g><circle cx="${x + d / 2}" cy="${y + d / 2}" r="${d / 2}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
};

// ── 01 세포
const l1Unit = () => {
  const a = fit('amoeba-zoom', 10, 22, 94, 86), p = fit('paramecium-zoom', 114, 22, 94, 86);
  const h = fit('human-body', 232, 20, 44, 90), pl = fit('whole-plant', 356, 20, 62, 90);
  const q = [262, 62], leaf = pl.at('leaf');
  return svg(480, 130, card(2, 2, 214, 126) + card(222, 2, 256, 126, '#e9f1ea') + a.g + p.g + h.g + pl.g
    + `<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="none" stroke="${INK}" stroke-width="1.1"/>` + line(q[0] + 4, q[1] - 2, 288, 40, { dash: '3 2' }) + line(q[0] + 4, q[1] + 2, 288, 84, { dash: '3 2' })
    + ringImg(`<image href="../assets/textbook/m11-u02/epithelium.webp" x="250" y="30" width="134" height="80"/>`, 286, 34, 58)
    + `<circle cx="${leaf[0]}" cy="${leaf[1]}" r="4" fill="none" stroke="${INK}" stroke-width="1.1"/>` + line(leaf[0] + 3, leaf[1] - 3, 428, 37, { dash: '3 2' }) + line(leaf[0] + 3, leaf[1] + 3, 428, 89, { dash: '3 2' })
    + ringImg(`<image href="../assets/textbook/m11-u02/leaf-section.webp" x="392" y="30" width="118" height="72"/>`, 416, 34, 58)
    + T(109, 15, '세포 하나가 곧 한 생물') + T(350, 15, '많은 세포로 이루어진 생물')
    + T(57, 122, '아메바') + T(161, 122, '짚신벌레') + T(254, 122, '사람') + T(315, 110, '피부의 세포', { size: 11 }) + T(387, 122, '식물') + T(445, 110, '잎의 세포', { size: 11 }));
};
const l1Cells = () => {
  const a = fit('cell-animal', 18, 34, 200, 130), p = fit('cell-plant', 254, 34, 212, 130);
  return svg(480, 190, a.g + p.g + line(240, 8, 240, 182, { c: C.line, dash: '3 3' })
    + T(62, 15, '동물 세포', { size: 13, w: 800 }) + T(294, 15, '식물 세포', { size: 13, w: 800 })
    + lab(a.at('nucleus'), 52, 36, '핵') + lab(a.at('mito'), 190, 30, '미토콘드리아') + lab(a.at('cytoplasm'), 74, 184, '세포질') + lab(a.at('membrane'), 184, 180, '세포막')
    + lab(p.at('nucleus'), 268, 34, '핵') + lab(p.at('mito'), 388, 24, '미토콘드리아') + lab(p.at('membrane'), 454, 40, '세포막') + lab(p.at('wall'), 450, 184, '세포벽') + lab(p.at('chloro'), 340, 184, '엽록체'));
};
// 뿌리털 세포 단면 모식도
const rootHair = (x, y) => `<g transform="translate(${x} ${y})">
  <path d="M8 6H40Q46 6 46 12V22C62 22 90 22 122 24C134 25 134 39 122 40C90 42 62 42 46 42V50Q46 56 40 56H8Q2 56 2 50V12Q2 6 8 6Z" fill="#cfe3b4" stroke="#4f7b33" stroke-width="3" stroke-linejoin="round"/>
  <path d="M10 10H38Q42 10 42 15V25C62 26 92 26 119 27.5C126 29 126 35 119 36.5C92 38 62 38 42 39V47Q42 52 38 52H10Q6 52 6 47V15Q6 10 10 10Z" fill="#eef6df" stroke="#8fb26c" stroke-width="1"/>
  <path d="M15 17Q28 12 34 24Q38 31 62 30Q84 30 90 32Q78 35 58 34Q36 35 32 44Q20 50 13 40Q9 28 15 17Z" fill="#d7ecf6" stroke="#8cbdd6" stroke-width="1"/>
  <ellipse cx="104" cy="31.5" rx="7.5" ry="4.6" fill="#8a68b8" stroke="#5e4190" stroke-width="1.2"/></g>`;
const l1Shapes = () => {
  const r = fit('rbc', 8, 14, 144, 62), n = fit('neuron', 166, 8, 148, 70), e = fit('epithelium', 334, 10, 138, 68), m = fit('muscle-cell', 26, 116, 188, 44);
  const name = (x, y, s, t) => T(x, y, s, { size: 12, w: 800 }) + T(x, y + 14, t, { size: 11, w: 600, fill: C.soft });
  return svg(480, 190, card(2, 2, 156, 108) + card(162, 2, 156, 108) + card(322, 2, 156, 108) + card(2, 114, 236, 74) + card(242, 114, 236, 74)
    + r.g + n.g + e.g + m.g + '<g transform="translate(298 117) scale(.86)">' + rootHair(0, 0) + '</g>'
    + name(80, 90, '적혈구', '가운데가 오목한 원반') + name(240, 90, '신경세포', '긴 돌기') + name(400, 90, '상피세포', '납작하고 빽빽이 붙음')
    + T(120, 168, '근육 세포 · 가늘고 긴 모양', { size: 12 }) + T(360, 184, '뿌리털 세포 · 털처럼 뻗은 모양', { size: 12 }));
};
const l1Scope = () => {
  const m = fit('microscope', 78, 4, 144, 192), at = k => m.at(k);
  return svg(300, 200, m.g
    + lab(at('eyepiece'), 244, 14, '접안렌즈', { anchor: 'start' }) + lab(at('objective'), 228, 86, '대물렌즈', { anchor: 'start' }) + lab(at('stage'), 232, 122, '재물대', { anchor: 'start' })
    + lab(at('diaphragm'), 232, 150, '조리개', { anchor: 'start' }) + lab(at('lamp'), 228, 180, '조명', { anchor: 'start' })
    + lab(at('coarse'), 70, 98, '조동 나사', { anchor: 'end' }) + lab(at('fine'), 70, 150, '미동 나사', { anchor: 'end' }));
};

// ── 02 구성 단계
const l2Animal = () => {
  const items = [['muscle-cell', 4, 34, 78, 28], ['muscle-tissue', 100, 24, 82, 46], ['stomach', 208, 6, 50, 76], ['digestive', 302, 2, 44, 86], ['human-body', 404, 2, 44, 86]];
  const names = [[43, '근육 세포', '세포'], [141, '근육 조직', '조직'], [233, '위', '기관'], [324, '소화계', '기관계'], [426, '사람', '개체']];
  return svg(480, 120, items.map(([n, ...b]) => fit(n, ...b).g).join('') + [86, 188, 272, 368].map(x => A(x, 48, x + 14, 48, { c: GRN, w: 2.4 })).join('')
    + names.map(([x, n, s]) => T(x, 101, n) + card(x - 27, 105, 54, 15, '#e3efe7') + txt(x, 116.5, s, { size: 11.5, w: 800, fill: GRN })).join(''));
};
const l2Stomach = () => {
  const s = fit('stomach', 6, 26, 62, 130);
  const fold = (y, a) => `M86 ${y}C100 ${y - a} 112 ${y + a} 126 ${y}S152 ${y - a} 166 ${y}S194 ${y + a} 208 ${y}`;
  const band = (top, bot, ta, ba, f) => `<path d="${fold(top, ta)}L208 ${bot}C194 ${bot + ba} 180 ${bot - ba} 166 ${bot}S140 ${bot + ba} 126 ${bot}S100 ${bot - ba} 86 ${bot}Z" fill="${f}" stroke="#6b3a33" stroke-width="1.1"/>`;
  let cells = '';
  for (let i = 0; i < 17; i++) { const x = 89.5 + i * 7, y = 44 - 8 * Math.sin((x - 86) / 80 * 2 * Math.PI) ; cells += line(x + 3.5, y - 1, x + 3.5, y + 13, { c: '#c0766a', w: .8 }) + `<circle cx="${r1(x)}" cy="${r1(y + 9)}" r="1.9" fill="#8a5a9c"/>`; }
  let fibres = '';
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = 92 + i * 29 + (j % 2) * 12, y = 98 + j * 10; if (x < 200) fibres += `<path d="M${x} ${y}q11 -5 22 0q-11 5 -22 0z" fill="#d96a60" stroke="#9c3d36" stroke-width=".8"/><ellipse cx="${x + 11}" cy="${y}" rx="3" ry="1.2" fill="#6d2a4c"/>`; }
  const nerve = `<path d="M90 76c14 6 22-6 36 0s24 10 38 2s26 0 42-4M126 76c4 8 12 8 16 12M164 78c6-6 14-4 18-9" fill="none" stroke="#e0a91e" stroke-width="2.4" stroke-linecap="round"/><circle cx="126" cy="76" r="3.6" fill="#f3c53a" stroke="#a87a0c"/>`;
  const q = s.at('wall');
  return svg(300, 180, T(147, 14, '위의 벽을 잘라 크게 본 모습', { size: 12 }) + s.g
    + band(58, 68, 8, 3, '#f6d9c4') + band(68, 90, 3, 2, '#f3e3c4') + band(90, 140, 2, 1, '#eda49a') + band(140, 148, 1, 1, '#f6d9c4')
    + `<path d="${fold(44, 8)}L208 58C194 66 180 50 166 58S140 66 126 58S100 50 86 58Z" fill="#f4b9ae" stroke="#6b3a33" stroke-width="1.1"/>` + cells + nerve + fibres
    + T(147, 30, '음식물이 닿는 안쪽', { size: 11, w: 600, fill: C.soft })
    + `<circle cx="${r1(q[0])}" cy="${r1(q[1])}" r="5" fill="none" stroke="${INK}" stroke-width="1.2"/>` + line(q[0] + 4, q[1] - 4, 86, 46, { dash: '3 2' }) + line(q[0] + 4, q[1] + 4, 86, 146, { dash: '3 2' })
    + lab([204, 50], 224, 46, '상피 조직', { anchor: 'start', size: 11 }) + lab([196, 82], 224, 78, '결합 조직', { anchor: 'start', size: 11 }) + lab([178, 75], 224, 106, '신경 조직', { anchor: 'start', size: 11 }) + lab([190, 128], 224, 138, '근육 조직', { anchor: 'start', size: 11 })
    + T(37, 172, '위') );
};
const l2Leaf = () => {
  const s = fit('leaf-section', 8, 14, 196, 136);
  return svg(300, 180, s.g
    + lab(s.at('upper'), 222, 26, '표피 조직', { anchor: 'start', size: 11 }) + lab(s.at('palisade'), 222, 58, '울타리 조직', { anchor: 'start', size: 11 })
    + lab(s.at('spongy'), 24, 166, '해면 조직', { anchor: 'start', size: 11 }) + lab(s.at('vein'), 222, 94, '잎맥', { anchor: 'start', size: 11 })
    + txt(222, 108, '(물관·체관)', { size: 11, w: 600, anchor: 'start', fill: C.soft }) + lab(s.at('lower'), 130, 172, '표피 조직', { size: 11 }));
};

// ── 03 생물다양성과 분류
const l3Three = () => {
  const head = (x, s, t) => card(x, 2, 156, 116) + T(x + 78, 16, s, { size: 12, w: 800 }) + T(x + 78, 112, t, { size: 11, w: 600, fill: C.soft });
  const sea = card(86, 66, 68, 34, '#cfe6ef') + fit('kelp', 90, 68, 26, 31).g + fit('jellyfish', 118, 70, 34, 27).g;
  return svg(480, 120, head(2, '생태계의 다양함', '숲 · 연못 · 바다') + head(162, '종의 다양함', '한 곳에 사는 여러 종') + head(322, '같은 종 안의 다양함', '무당벌레의 여러 무늬')
    + fit('forest-a', 8, 22, 82, 48).g + fit('open', 76, 24, 80, 42).g + fit('moss', 14, 70, 64, 30).g + sea
    + photo('frog', 168, 22, 70, 39) + photo('dragonfly', 242, 22, 70, 39) + photo('fern', 168, 64, 70, 38) + photo('mushroom', 242, 64, 70, 38)
    + photo('ladybug1', 328, 22, 70, 39) + photo('ladybug2', 402, 22, 70, 39) + photo('ladybug3', 328, 64, 70, 38) + photo('ladybug4', 402, 64, 70, 38));
};
const l3Two = () => svg(480, 130, fit('forest-a', 14, 4, 196, 106).g + fit('forest-b', 270, 4, 196, 106).g + line(240, 8, 240, 122, { c: C.line, dash: '3 3' })
  + T(112, 125, '(가) 네 종이 5그루씩', { size: 12 }) + T(368, 125, '(나) 소나무 17그루, 다른 세 종 1그루씩', { size: 12 }));
const l3Variation = () => svg(480, 120, photo('clam1', 8, 2, 148, 98) + [1, 2, 3, 4, 5, 6].map((n, i) => photo(`ladybug${n}`, 176 + (i % 3) * 101, 2 + Math.floor(i / 3) * 50, 97, 46)).join('')
  + T(82, 115, '바지락: 껍데기 무늬', { size: 12 }) + T(325, 115, '무당벌레: 날개의 색과 점무늬', { size: 12 }));
const l3Fox = () => {
  const a = fit('fox-fennec', 44, 6, 150, 98), b = fit('fox-arctic', 286, 6, 150, 98);
  return svg(480, 130, card(2, 2, 234, 126, '#f8ecd3') + card(244, 2, 234, 126, '#e4eff6') + a.g + b.g
    + lab(a.at('ear'), 210, 28, '큰 귀') + lab(b.at('ear'), 452, 28, '작은 귀')
    + T(119, 121, '사막여우: 더운 곳, 몸의 열을 잘 내보냄', { size: 11.5 }) + T(361, 121, '북극여우: 추운 곳, 몸의 열을 덜 잃음', { size: 11.5 }));
};
const l3Mule = () => svg(200, 140, fit('horse', 6, 2, 78, 56).g + fit('donkey', 124, 10, 66, 48).g + fit('mule', 62, 66, 80, 58).g
  + T(100, 40, '×', { size: 18, w: 800 }) + A(46, 72, 66, 90) + A(156, 72, 136, 90)
  + T(44, 68, '말(암)', { size: 12 }) + T(157, 68, '당나귀(수)', { size: 12 }) + T(102, 136, '노새', { size: 12, w: 800 }));
const l3Five = () => {
  const col = (i, name, color) => card(2 + i * 96, 2, 92, 156, '#f7f2e7') + card(2 + i * 96, 2, 92, 17, color) + txt(48 + i * 96, 14.5, name, { size: 11.5, w: 800 });
  const nm = (i, y, s) => T(48 + i * 96, y, s, { size: 11 });
  return svg(480, 160, col(0, '원핵생물계', '#e6dccb') + col(1, '원생생물계', '#cfe6ef') + col(2, '균계', '#efdcc8') + col(3, '식물계', '#d9ebc9') + col(4, '동물계', '#f3d9d2')
    + fit('ecoli-zoom', 8, 40, 80, 80).g + nm(0, 136, '대장균')
    + photo('shoe', 104, 23, 80, 52) + nm(1, 87, '짚신벌레') + card(104, 92, 80, 50, '#e1f0f5') + fit('kelp', 118, 93, 52, 48).g + nm(1, 154, '미역')
    + photo('mushroom', 200, 23, 80, 52) + nm(2, 87, '느타리') + photo('mold', 200, 92, 80, 50) + nm(2, 154, '귤에 핀 곰팡이')
    + photo('fern', 296, 23, 80, 52) + nm(3, 87, '고사리') + photo('dandelion', 296, 92, 80, 50) + nm(3, 154, '민들레')
    + photo('dragonfly', 392, 23, 80, 52) + nm(4, 87, '잠자리') + photo('frog', 392, 92, 80, 50) + nm(4, 154, '개구리'));
};

// ── 04 보전
const l4Use = () => {
  const col = (i, s, t) => T(48 + i * 96, 110, s, { size: 12, w: 800 }) + T(48 + i * 96, 125, t, { size: 11, w: 600, fill: C.soft });
  return svg(480, 130, [0, 1, 2, 3, 4].map(i => card(2 + i * 96, 2, 92, 126)).join('')
    + photoX('rice', 8, 8, 80, 86) + card(104, 8, 80, 86, '#fff') + fitX('cotton', 106, 10, 76, 82).g + card(200, 8, 80, 86, '#fff') + fitX('silkworm', 202, 10, 76, 82).g
    + card(296, 8, 80, 86, '#fff') + fitX('penicillium', 298, 10, 76, 82).g + photoX('willow', 392, 8, 80, 86)
    + col(0, '벼', '식량') + col(1, '목화', '옷감(면)') + col(2, '누에', '옷감(비단)') + col(3, '푸른곰팡이', '약(페니실린)') + col(4, '버드나무', '약(아스피린)'));
};
const node = (x, y, s, w = 46) => `<rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="20" rx="10" fill="#fff" stroke="${GRN}" stroke-width="1.4"/>` + txt(x, y + 4.2, s, { size: 11.5, w: 700 });
const eat = (a, b, pad = 25) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), k = Math.min(Math.abs(pad / (dx / L || 1e-3)), Math.abs(12 / (dy / L || 1e-3))); return A(a[0] + dx / L * k, a[1] + dy / L * k, b[0] - dx / L * (k + 1), b[1] - dy / L * (k + 1), { c: '#4b4335', w: 1.3 }); };
const l4Web = () => {
  const chain = [[30, 56], [90, 56], [150, 56], [202, 56]];
  const N = { 풀: [262, 94], 벼: [262, 40], 메뚜기: [330, 26], 애벌레: [330, 62], 쥐: [330, 100], 참새: [392, 34], 개구리: [392, 72], 뱀: [448, 84], 매: [448, 22] };
  const E = [['벼', '메뚜기'], ['풀', '메뚜기'], ['풀', '애벌레'], ['벼', '쥐'], ['벼', '참새'], ['메뚜기', '참새'], ['애벌레', '참새'], ['메뚜기', '개구리'], ['애벌레', '개구리'], ['개구리', '뱀'], ['쥐', '뱀'], ['쥐', '매'], ['참새', '매'], ['뱀', '매']];
  return svg(480, 120, card(2, 2, 228, 116) + card(234, 2, 244, 116, '#e9f1ea') + T(116, 18, '먹이 사슬', { size: 12, w: 800 })
    + ['풀', '메뚜기', '개구리', '뱀'].map((s, i) => node(...chain[i], s, i === 1 || i === 2 ? 46 : 34)).join('') + [[47, 67], [113, 127], [173, 185]].map(([a, b]) => A(a, 56, b, 56, { c: '#4b4335', w: 1.5 })).join('')
    + T(116, 92, '화살표: 먹히는 생물 → 먹는 생물', { size: 11, w: 600, fill: C.soft })
    + E.map(([a, b]) => eat(N[a], N[b], 23)).join('') + Object.entries(N).map(([s, p]) => node(...p, s, s.length > 1 ? 44 : 30)).join('') + T(410, 114, '먹이 그물', { size: 12, w: 800 }));
};
const l4Threat = () => {
  const cell = (x, y, name, fx, s, t) => card(x, y, 156, 76, '#f7f2e7') + fx(name, x + 6, y + 3, 144, 54).g + T(x + 78, y + 72, t ? `${s} · ${t}` : s, { size: 11.5 });
  return svg(480, 160, cell(2, 2, 'cut-forest', fitX, '서식지 파괴', '베어 낸 숲') + cell(162, 2, 'trawl-net', fit, '남획', '바닥 그물') + cell(322, 2, 'nutria', fitX, '외래 생물', '뉴트리아')
    + cell(82, 82, 'plastic', fitX, '환경 오염', '갯벌의 쓰레기') + cell(242, 82, 'bleach', fitX, '기후 변화', '하얗게 된 산호'));
};
const l4Corridor = () => {
  const s = fit('eco-bridge', 2, 2, 296, 146);
  return svg(300, 150, s.g + lab(s.at('bridge'), 258, 22, '생태 통로', { size: 12 }) + lab(s.at('road'), 252, 138, '도로', { size: 12 }));
};

// ── 개념 지도
const map = ({ blank, answer } = {}) => {
  const box = (x, y, w, s, fill = '#fff', h = 24) => card(x, y, w, h, fill, GRN) + txt(x + w / 2, y + h / 2 + 4.2, s, { size: 11.5, w: 700 });
  const hole = (x, y, w, sym, word) => card(x, y, w, 24, '#fff7d9', '#b8860b') + txt(x + w / 2, y + 16.2, blank ? (answer ? `${sym} ${word}` : sym) : word, { size: 11.5, w: 800, fill: blank && answer ? RED : INK });
  const a = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { c: '#4b4335', w: 1.4 });
  const head = (y, s) => card(2, y, 58, 24, '#dcebe0') + txt(31, y + 16.2, s, { size: 11.5, w: 800 });
  return svg(480, 190, head(14, '동물') + box(70, 14, 44, '세포') + a(114, 26, 128, 26) + box(128, 14, 44, '조직') + a(172, 26, 186, 26) + box(186, 14, 80, '기관') + a(266, 26, 280, 26) + box(280, 14, 80, '기관계') + a(360, 26, 374, 26) + box(374, 14, 44, '개체')
    + head(52, '식물') + box(70, 52, 44, '세포') + a(114, 64, 128, 64) + box(128, 52, 44, '조직') + a(172, 64, 186, 64) + hole(186, 52, 80, '㉠', '조직계') + a(266, 64, 280, 64) + box(280, 52, 80, '기관') + a(360, 64, 374, 64) + box(374, 52, 44, '개체')
    + head(102, '분류') + hole(70, 102, 44, '㉡', '종') + ['속', '과', '목', '강', '문', '계'].map((s, i) => a(114 + i * 58, 114, 128 + i * 58, 114) + box(128 + i * 58, 102, 44, s)).join('')
    + T(268, 141, '종이 가장 작은 단위, 계가 가장 큰 단위', { size: 11, w: 600, fill: C.soft })
    + head(156, '보전') + box(70, 156, 84, '생물다양성') + a(154, 168, 168, 168) + box(168, 156, 76, '위협 원인', '#f7e0da') + txt(250, 172, ':', { size: 12, w: 800 })
    + box(258, 156, 66, '서식지 파괴') + box(327, 156, 38, '남획') + hole(368, 156, 62, '㉢', '외래 생물') + box(433, 156, 45, '오염'));
};

export const FIGC = { l1Unit, l1Cells, l1Shapes, l1Scope, l2Animal, l2Stomach, l2Leaf, l3Three, l3Two, l3Variation, l3Fox, l3Mule, l3Five, l4Use, l4Web, l4Threat, l4Corridor, map };
