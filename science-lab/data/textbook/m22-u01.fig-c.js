// 개념 지도·개념 쪽 그림(l1·l2)·읽을거리 그림.
import { C, svg, put, T, TS, TE, halo, line, path, rect, box, dot, arrow, curve, lead, sun, graph, BLUE, RED, GREEN, TINT } from './m22-u01.kit.js';

// 사진 위 자리에서 이름표까지: at = 사진의 자리 이름, (tx, ty) = 글자 자리, anchor = 글자 맞춤
const label = (p, at, tx, ty, t, { anchor = 'middle', dx = 0, dy = -4 } = {}) => {
  const [x, y] = p.at(at), o = anchor === 'start' ? TS : anchor === 'end' ? TE : T;
  return lead(x, y, tx + dx, ty + dy) + o(tx, ty, t);
};

export function map(o = {}) {
  const blank = o.blank, ans = o.answer;
  const slot = (cx, cy, mark, word, w = 76) => blank
    ? box(cx - w / 2, cy - 11, w, 20, { c: RED, sw: 1.4 }) + T(cx, cy + 4, ans ? `${mark} ${word}` : mark, { size: 13, fill: ans ? RED : C.ink })
    : box(cx - w / 2, cy - 11, w, 20, { fill: TINT }) + T(cx, cy + 4, word, { size: 13 });
  let g = box(176, 3, 128, 22, { fill: GREEN, c: GREEN, rx: 11 }) + T(240, 19, '식물과 에너지', { size: 13.5, fill: '#fff' });
  g += box(6, 30, 214, 72) + T(62, 49, '광합성', { size: 14, fill: GREEN }) + slot(164, 45, '㉠', '엽록체')
    + T(113, 75, '이산화 탄소 + 물 (빛에너지)', { size: 12 }) + T(113, 93, '→ 포도당 + 산소', { size: 12 });
  g += box(260, 30, 214, 72) + slot(316, 45, '㉢', '호흡') + T(420, 49, '마이토콘드리아', { size: 12.5 })
    + T(367, 75, '포도당 + 산소', { size: 12 }) + T(367, 93, '→ 이산화 탄소 + 물 + 에너지', { size: 12 });
  g += arrow(222, 56, 258, 56) + arrow(258, 76, 222, 76);
  g += arrow(52, 104, 52, 122);
  const flow = [[6, 92, '포도당'], [120, 92, '녹말(낮)'], [234, 112, null], [368, 106, '생장·저장']];
  for (const [x, w, t] of flow) if (t) g += box(x, 124, w, 24, { fill: TINT }) + T(x + w / 2, 141, t, { size: 13 });
  g += box(234, 124, 112, 24, blank ? { c: RED, sw: 1.4 } : { fill: TINT }) + T(290, 141, blank ? (ans ? '㉡ 설탕' : '㉡') : '설탕', { size: 13, fill: blank && ans ? RED : C.ink });
  g += arrow(100, 136, 118, 136) + arrow(214, 136, 232, 136) + arrow(348, 136, 366, 136) + T(290, 162, '체관으로 이동', { size: 12, w: 600 });
  g += box(6, 165, 214, 19) + T(113, 179, '기공: 기체 출입, 증산 작용', { size: 12 });
  return svg(480, 186, g);
}

function l1Cell() {
  const p = put.fit('cellChl', 72, 4, 334, 134);
  return svg(480, 140, p.g
    + label(p, 'wall', 40, 20, '세포벽') + label(p, 'vacuole', 40, 72, '액포') + label(p, 'nucleus', 40, 128, '핵')
    + label(p, 'chl', 232, 16, '엽록체') + label(p, 'b_granum', 436, 40, '엽록체를') + T(436, 55, '크게 본 모습')
    + label(p, 'b_chlC', 436, 104, '초록색 색소') + T(436, 119, '(엽록소)'));
}
function l1Leaf() {
  const p = put.fit('leafCut', 84, 6, 312, 178);
  const L = (at, y, t) => label(p, at, 6, y, t, { anchor: 'start', dx: t.length * 11.2, dy: -4 });
  const R = (at, y, t) => label(p, at, 474, y, t, { anchor: 'end', dx: -t.length * 11.4, dy: -4 });
  return svg(480, 190, p.g + L('upper', 36, '위 표피') + L('pali', 74, '책상 조직') + L('spongy', 124, '해면 조직') + L('lower', 162, '아래 표피')
    + R('gap', 44, '빈틈') + R('xylem', 90, '물관(파랑)') + R('phloem', 130, '체관(주황)') + R('stoma2', 174, '기공')
    + halo(440, 70, '잎맥', { size: 12.5 }));
}
function l1Equation() {
  const node = (x, w, a, b) => box(x, 36, w, 46, { fill: TINT }) + T(x + w / 2, b ? 56 : 64, a, { size: 13.5 }) + (b ? T(x + w / 2, 73, b, { size: 11.5, w: 600, fill: '#4a4337' }) : '');
  return svg(480, 100, node(4, 100, '이산화 탄소', '기공으로') + T(113, 64, '+', { size: 17 }) + node(122, 82, '물', '뿌리→물관')
    + arrow(208, 59, 290, 59, { w: 2.4 }) + sun(249, 18, 9) + TS(266, 16, '빛에너지', { size: 12 }) + T(249, 52, '엽록체', { size: 12.5, fill: GREEN }) + node(294, 78, '포도당') + T(385, 64, '+', { size: 17 }) + node(397, 78, '산소'));
}
function l1Starch() {
  let g = '';
  const items = [['foilLeaf', '① 일부를 가려', '빛 비추기'], ['bathLeaf', '② 에탄올에', '넣어 중탕'], ['rinseLeaf', '③ 물에', '헹구기'], ['iodLeaf', '④ 아이오딘', '용액 떨어뜨리기']];
  items.forEach(([n, a, b], i) => {
    const x = i * 122, p = put.fit(n, x + 2, 2, 108, 90);
    g += p.g + T(x + 56, 108, a, { size: 12 }) + T(x + 56, 123, b, { size: 12 });
    if (i < 3) g += arrow(x + 108, 48, x + 122, 48);
  });
  return svg(480, 128, g);
}
function l1Oxygen() {
  const p = put.fit('funnel', 62, 4, 180, 134), a = put.fit('splintGlow', 326, 22, 40, 100), b = put.fit('splintFire', 424, 22, 48, 100);
  return svg(480, 140, p.g + label(p, 'gas', 262, 20, '모인 기체', { anchor: 'start', dx: -4 }) + label(p, 'tube', 262, 46, '시험관', { anchor: 'start', dx: -4 })
    + label(p, 'funnel', 262, 114, '깔때기', { anchor: 'start', dx: -4 }) + label(p, 'plant', 50, 124, '검정말', { anchor: 'end', dx: 4 })
    + a.g + b.g + arrow(370, 72, 420, 72) + T(396, 64, '기체 속에', { size: 12 }) + T(346, 136, '꺼져 가는 불씨', { size: 12 }) + T(446, 136, '되살아남', { size: 12 }));
}
function l1Factor() {
  const one = (x, xname, o, pts) => {
    const g = graph({ w: 156, h: 136, l: 16, r: 14, t: 22, b: 32, y1: 80, yname: '', xname, ...o });
    return `<g transform="translate(${x} 0)">${g.g}${g.curve(pts, { c: GREEN, w: 2.8 })}${TS(20, 16, '광합성량', { size: 12 })}</g>`;
  };
  return svg(480, 140, one(2, '빛의 세기', { x1: 10 }, [[0, 0], [2, 26], [4, 48], [6, 58], [8, 60], [10, 60]])
    + one(162, '이산화 탄소 농도', { x1: 10 }, [[0, 0], [2, 30], [4, 50], [6, 58], [8, 60], [10, 60]])
    + one(322, '온도(℃)', { x1: 50, xt: [10, 20, 30, 40, 50] }, [[5, 6], [10, 16], [20, 36], [30, 60], [35, 68], [40, 46], [45, 14], [50, 3]]));
}
function l1Stoma() {
  const p = put.fit('stomaPair', 116, 2, 248, 90);
  return svg(480, 112, p.g
    + label(p, 'guardTO', 56, 20, '공변세포', { dx: 30 }) + label(p, 'chlTO', 56, 52, '엽록체', { dx: 24 }) + label(p, 'wallO', 56, 86, '두꺼운 안쪽 벽', { dx: 46 })
    + label(p, 'poreC', 424, 28, '기공(닫힘)', { dx: -34 }) + label(p, 'epiC', 424, 76, '표피 세포', { dx: -30 })
    + T(p.at('cO')[0], 107, '열림') + T(p.at('cC')[0], 107, '닫힘'));
}
function l1Transp() {
  const p = put.fit('plantPath', 150, 2, 170, 166);
  const [rx, ry] = p.at('root'), [vx, vy] = p.at('vessel'), [lx, ly] = p.at('leaf');
  let g = p.g + arrow(vx - 24, ry + 2, vx - 4, ry - 14, { c: BLUE, w: 2.6 }) + arrow(vx + 16, vy + 30, vx + 16, vy - 30, { c: BLUE, w: 2.6 });
  for (const [a, b, c, d] of [[196, 30, 156, 8], [284, 34, 324, 12], [280, 58, 322, 56]]) g += arrow(a, b, c, d, { c: BLUE, w: 1.8, dash: '4 3' });
  g += TE(140, ry - 4, '① 뿌리에서', { size: 12.5 }) + TE(140, ry + 12, '물 흡수', { size: 12.5 }) + line(144, ry, rx - 12, ry, { w: 0.9 })
    + TE(140, vy - 4, '② 줄기의 물관을', { size: 12.5 }) + TE(140, vy + 12, '따라 올라감', { size: 12.5 }) + lead(vx - 4, vy, 144, vy)
    + TS(340, 90, '③ 잎까지 도달', { size: 12.5 }) + lead(2 * vx - lx - 4, ly, 336, 86)
    + TS(334, 20, '④ 기공에서', { size: 12.5 }) + TS(334, 36, '수증기로 나감', { size: 12.5 }) + TS(334, 52, '(증산 작용)', { size: 12.5 });
  return svg(480, 170, g);
}
function l2Resp() {
  const a = put.fit('limeRigAfter', 4, 2, 200, 114), b = put.fit('thermos', 262, 0, 200, 118);
  return svg(480, 140, a.g + b.g + line(240, 6, 240, 134, { c: '#bbb', dash: '4 4' })
    + T(108, 134, '어둠 속 시금치의 공기 → 석회수 흐림', { size: 12.5 }) + T(362, 134, '싹 트는 콩(왼쪽)의 온도가 높음', { size: 12.5 }));
}
function l2Cycle() {
  const chl = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="58" ry="32" fill="#cfe6b4" stroke="${GREEN}" stroke-width="2"/>` + [-30, -4, 22].map(d => [0, 1, 2].map(k => rect(x + d, y - 13 + k * 9, 16, 6, '#3f7f2c', 'rx="3"')).join('')).join('');
  const mito = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="58" ry="32" fill="#f6d2b8" stroke="#a5492f" stroke-width="2"/><path d="M${x - 44} ${y - 6}q9 -22 18 0q9 22 18 0q9 -22 18 0q9 22 18 0q9 -22 16 -2" fill="none" stroke="#a5492f" stroke-width="2.2"/>`;
  return svg(480, 150, chl(118, 80) + mito(362, 80) + T(118, 132, '엽록체(광합성)', { size: 13 }) + T(362, 132, '마이토콘드리아(호흡)', { size: 13 })
    + curve(146, 46, 240, -4, 334, 46, { w: 2.4 }) + T(240, 34, '포도당 + 산소', { size: 13 }) + curve(334, 114, 240, 164, 146, 114, { w: 2.4 }) + T(240, 130, '이산화 탄소 + 물', { size: 13 })
    + sun(22, 24, 9) + arrow(34, 36, 66, 62, { c: '#b8860b', w: 2.4 }) + TS(4, 58, '빛에너지', { size: 12.5 })
    + arrow(424, 70, 472, 46, { c: RED, w: 2.4 }) + TE(476, 30, '에너지', { size: 12.5 }));
}
function l2DayNight() {
  const leaf = (x, y, fill) => `<path d="M${x - 70} ${y}C${x - 40} ${y - 50} ${x + 30} ${y - 46} ${x + 70} ${y}C${x + 30} ${y + 46} ${x - 40} ${y + 50} ${x - 70} ${y}Z" fill="${fill}" stroke="${GREEN}" stroke-width="1.8"/>`;
  const node = (x, y, t, w, h, sw) => box(x - w / 2, y - h / 2, w, h, { sw, rx: 7 }) + T(x, y + 4.5, t, { size: 12.5 });
  let g = leaf(120, 80, '#dcefc8') + leaf(360, 80, '#d7dde8') + line(240, 6, 240, 144, { c: '#bbb', dash: '4 4' });
  g += sun(24, 20, 9) + T(120, 16, '빛이 센 낮', { size: 13.5 }) + T(360, 16, '밤', { size: 13.5 }) + `<path d="M455 9a12 12 0 1 0 8 20a10 10 0 0 1-8 -20z" fill="#6b6150"/>`;
  g += node(120, 66, '광합성(큼)', 90, 26, 2.6) + node(120, 98, '호흡(작음)', 76, 20, 1) + node(360, 80, '호흡만', 76, 26, 1.8);
  g += arrow(8, 70, 66, 70, { w: 4.4 }) + TS(6, 56, '이산화 탄소', { size: 12 }) + arrow(174, 94, 232, 94, { w: 4.4 }) + TE(234, 116, '산소', { size: 12.5 });
  g += arrow(248, 70, 312, 76, { w: 2 }) + TS(248, 56, '산소', { size: 12.5 }) + arrow(408, 84, 472, 94, { w: 2 }) + TE(476, 116, '이산화 탄소', { size: 12 });
  g += T(120, 142, '흡수: 이산화 탄소, 방출: 산소', { size: 12 }) + T(360, 142, '흡수: 산소, 방출: 이산화 탄소', { size: 12 });
  return svg(480, 150, g);
}
function l2Path() {
  let g = `<path d="M6 70C30 24 100 24 140 68C102 112 34 114 6 70Z" fill="#dcefc8" stroke="${GREEN}" stroke-width="1.8"/>`
    + T(72, 60, '포도당', { size: 13 }) + arrow(72, 66, 72, 79) + T(72, 93, '녹말(낮)', { size: 13 });
  g += box(172, 56, 124, 28, { fill: '#fbe3c8', c: '#b35d13' }) + T(234, 75, '설탕이 되어', { size: 13 }) + T(234, 47, '체관', { size: 13 }) + T(234, 104, '(주로 밤)', { size: 12, w: 600 }) + arrow(144, 70, 170, 70, { w: 2.6 }) + arrow(298, 70, 322, 70, { w: 2.6 });
  const items = [['storeSweetpotato', '뿌리', 330, 4], ['storePotato', '줄기', 408, 4], ['storeGrape', '열매', 330, 66], ['storeSoybean', '씨', 408, 66]];
  for (const [n, t, x, y] of items) g += put.fit(n, x, y, 68, 42).g + T(x + 34, y + 57, t, { size: 12.5 });
  g += T(234, 134, '호흡에 쓰고, 자라는 데 쓰고, 남으면 저장', { size: 12.5 });
  return svg(480, 140, g);
}
function l2Store() {
  const items = [['storeSweetpotato', '고구마'], ['storePotato', '감자'], ['storeOnion', '양파'], ['storeGrape', '포도'], ['storeSugarcane', '사탕수수'], ['storeSoybean', '콩'], ['storePeanut', '땅콩'], ['storeRice', '벼']];
  let g = '';
  items.forEach(([n, t], i) => { const x = (i % 4) * 120, y = Math.floor(i / 4) * 92; g += put.fit(n, x + 14, y + 2, 92, 68).g + T(x + 60, y + 85, t, { size: 13 }); });
  return svg(480, 182, g);
}
function steamJar() {
  const p = put.fit('jarsPriestley', 0, 0, 480, 218);
  const [a] = p.at('jara'), [b] = p.at('jarb'), [c] = p.at('jarc');
  return svg(480, 240, p.g + T(a, 234, '(가) 쥐') + T(b, 234, '(나) 쥐 + 박하') + T(c, 234, '(다) 박하'));
}
export const FIGC = { map, l1Cell, l1Leaf, l1Equation, l1Starch, l1Oxygen, l1Factor, l1Stoma, l1Transp, l2Resp, l2Cycle, l2DayNight, l2Path, l2Store, steamJar };
