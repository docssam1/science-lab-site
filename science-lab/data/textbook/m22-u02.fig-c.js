// 개념 쪽·탐구·융합 읽기·개념 지도 그림. 물건과 몸은 3D 사진 위에 이름표를, 흐름·모형·그래프는 SVG로.
import { C, svg, txt, shot, r1, INK, GRN, RED, BLU, ART, VEN, T, TS, TE, line, path, curve, rect, dot, tri, lead, flow, box, node, lab, mark } from './m22-u02.figkit.js';
import { circuit } from './m22-u02.figparts.js';

const SOFT = C.soft;
const small = { size: 11.5, fill: SOFT };

// ── 01 영양소와 소화
const l1Food = () => {
  const L = [['food-carb', '탄수화물', ['밥·빵·감자']], ['food-protein', '단백질', ['살코기·생선', '달걀·콩']], ['food-fat', '지방', ['식용유·버터', '땅콩']], ['food-vitamin', '바이타민', ['과일·채소']], ['food-mineral', '무기염류', ['우유·멸치', '미역']], ['food-water', '물', ['마시는 물']]];
  let o = '';
  L.forEach(([n, name, foods], i) => {
    const cx = 40 + i * 80;
    o += shot(n, cx - 37, 4, 74, 62).g + T(cx, 82, name, { size: 13, w: 800 }) + foods.map((f, k) => T(cx, 97 + k * 14, f, small)).join('');
  });
  return svg(480, 140, o + path([[6, 121], [6, 125], [234, 125], [234, 121]], { c: RED, w: 1.4 }) + T(120, 137, '에너지를 낸다', { fill: RED, size: 12 })
    + path([[246, 121], [246, 125], [474, 125], [474, 121]], { c: SOFT, w: 1.4 }) + T(360, 137, '에너지를 내지 않는다', { fill: SOFT, size: 12 }));
};
const l1Detect = () => {
  const L = [['one-blue', '녹말', '아이오딘', '청람색'], ['one-orange', '당', '베네딕트+가열', '황적색'], ['one-violet', '단백질', '뷰렛', '보라색'], ['one-pink', '지방', '수단 Ⅲ', '선홍색']];
  return svg(480, 120, L.map(([n, a, b, c], i) => {
    const x = i * 120, s = shot(n, x + 8, 4, 28, 112);
    return s.g + TS(x + 40, 40, a, { size: 13, w: 800 }) + TS(x + 40, 60, b, small) + TS(x + 40, 84, '→ ' + c, { size: 12.5, w: 800 });
  }).join('') + [120, 240, 360].map(x => line(x, 12, x, 108, { c: C.line, dash: '3 3' })).join(''));
};
const l1Digest = () => {
  const a = shot('body-digest', 90, 4, 120, 252);
  const L = (y, t, k, side) => lab(side === 'l' ? 62 : 238, y, t, a.at(k), side, { size: 12.5 });
  return svg(300, 260, a.g + L(34, '입', 'mouth', 'l') + L(32, '침샘', 'saliva', 'r') + L(92, '식도', 'esophagus', 'r') + L(146, '간', 'liver', 'l') + L(176, '쓸개', 'gallbladder', 'l')
    + L(150, '위', 'stomach', 'r') + L(182, '이자', 'pancreas', 'r') + L(216, '소장', 'small', 'r') + L(214, '대장', 'large', 'l') + L(246, '항문', 'anus', 'r'));
};
// 분해되는 단위를 구슬로 나타낸 모형
const beads = (x, y, n, fill, st, r = 5, gap = 10) => Array.from({ length: n }, (_, i) => { const cx = x + (i - (n - 1) / 2) * gap, cy = y + (n > 2 ? (i % 2 ? 2.4 : -2.4) : 0); return (i ? line(cx - gap, y + (n > 2 ? ((i - 1) % 2 ? 2.4 : -2.4) : 0), cx, cy, { c: st, w: 1.4 }) : '') + `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r}" fill="${fill}" stroke="${st}" stroke-width="1.2"/>`; }).join('');
const l1Enzyme = () => {
  const S = ['#f6d67a', '#8a6200'], P = ['#f2a39a', '#8c2f27'], F = ['#cfe5a0', '#4d6b17'];
  const cell = (x, y, w, name, art) => box(x, y, w, 46, '#fbf8ef') + art + txt(x + w / 2, y + 39, name, { size: 12, w: 800 });
  const step = (x1, x2, y, a, b) => flow([[x1, y], [x2, y]], { c: GRN }) + T((x1 + x2) / 2, y - 8, a, { size: 11.5, fill: GRN }) + (b ? T((x1 + x2) / 2, y + 16, b, small) : '');
  let o = '';
  o += cell(4, 8, 96, '녹말', beads(52, 22, 7, ...S)) + step(104, 190, 31, '아밀레이스', '입·소장') + cell(194, 8, 96, '엿당', beads(242, 22, 2, ...S)) + step(294, 380, 31, '소장의 효소', '소장') + cell(384, 8, 92, '포도당', beads(430, 22, 1, ...S));
  o += cell(4, 66, 96, '단백질', beads(52, 80, 7, ...P)) + step(104, 190, 89, '펩신·트립신', '위·소장') + cell(194, 66, 96, '중간 산물', beads(224, 80, 3, ...P, 5, 9) + beads(264, 80, 2, ...P, 5, 9)) + step(294, 380, 89, '소장의 효소', '소장') + cell(384, 66, 92, '아미노산', beads(430, 80, 1, ...P));
  const oil = (x, y, k) => path([[x, y - 8], [x, y + 8]], { c: F[1], w: 3 }) + Array.from({ length: k }, (_, i) => curve([[x, y - 7 + i * 7], [x + 8, y - 10 + i * 7], [x + 16, y - 5 + i * 7], [x + 26, y - 8 + i * 7]], { c: F[1], w: 1.8 })).join('');
  o += cell(4, 124, 96, '지방', oil(38, 138, 3)) + step(104, 270, 147, '라이페이스', '소장') + cell(274, 124, 202, '지방산 + 모노글리세리드', curve([[296, 138], [304, 134], [312, 142], [324, 138]], { c: F[1], w: 1.8 }) + curve([[336, 138], [344, 134], [352, 142], [364, 138]], { c: F[1], w: 1.8 }) + oil(400, 138, 1));
  return svg(480, 180, o);
};
const l1Bile = () => {
  const drop = (x, y, r) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="#f7d560" stroke="#8a6b00" stroke-width="1.3"/><ellipse cx="${r1(x - r * 0.3)}" cy="${r1(y - r * 0.35)}" rx="${r1(r * 0.3)}" ry="${r1(r * 0.18)}" fill="#fff" opacity=".7"/>`;
  const many = [[196, 40], [222, 32], [248, 46], [204, 68], [232, 60], [260, 68], [196, 92], [224, 88], [250, 92], [272, 44], [176, 66]];
  const bits = [[400, 36], [436, 46], [412, 68], [450, 76], [394, 92], [428, 96], [454, 40]];
  return svg(480, 140, drop(54, 62, 42) + T(54, 126, '큰 지방 덩어리', { size: 12 })
    + flow([[104, 62], [160, 62]], { c: GRN }) + T(132, 52, '쓸개즙', { fill: GRN, size: 12 })
    + many.map(([x, y]) => drop(x, y, 11)).join('') + T(228, 126, '작은 지방 방울', { size: 12 })
    + flow([[292, 62], [378, 62]], { c: GRN }) + T(335, 52, '라이페이스', { fill: GRN, size: 12 })
    + bits.map(([x, y], i) => curve([[x - 12, y], [x - 4, y - 5], [x + 4, y + 3], [x + 13, y - 2]], { c: '#4d6b17', w: 2.6 }) + (i % 3 === 0 ? dot(x - 13, y, 3, '#4d6b17') : '')).join('') + T(426, 126, '지방산, 모노글리세리드', { size: 12 }));
};
const l1Villus = () => {
  const a = shot('gut-fold', 2, 30, 140, 96), b = shot('villi', 172, 12, 120, 138), c = shot('villus', 326, 4, 80, 154);
  return svg(480, 180, a.g + b.g + c.g
    + flow([[146, 78], [170, 78]], { c: GRN }) + flow([[296, 78], [322, 78]], { c: GRN })
    + T(72, 172, '소장 안쪽의 주름', { size: 12 }) + T(232, 172, '주름 위의 융털', { size: 12 }) + T(366, 172, '융털 한 개', { size: 12 })
    + lab(420, 62, '모세 혈관', c.at('capillary'), 'r', { size: 12 }) + lab(420, 100, '암죽관', c.at('lacteal'), 'r', { size: 12 }));
};
const l1Route = () => {
  const v = shot('villus', 2, 4, 90, 160);
  const n = (x, y, w, t) => node(x, y, w, 30, t, { fill: '#fbf8ef' });
  const row = (y, mid, midW, c) => n(160, y, midW, mid) + flow([[160 + midW + 2, y + 15], [318, y + 15]], { c }) + n(320, y, 56, '심장') + flow([[378, y + 15], [412, y + 15]], { c }) + n(414, y, 62, '온몸');
  return svg(480, 168, v.g
    + path([v.at('capillary'), [112, 46], [128, 46]], { c: RED, w: 1.6 }) + flow([[128, 46], [158, 46]], { c: RED }) + row(31, '간', 70, RED)
    + path([v.at('lacteal'), [100, 126], [128, 126]], { c: '#8a6200', w: 1.6 }) + flow([[128, 126], [158, 126]], { c: '#8a6200' }) + row(111, '림프관', 100, '#8a6200')
    + TS(94, 66, '모세 혈관', { size: 12, fill: RED }) + TS(94, 146, '암죽관', { size: 12, fill: '#8a6200' })
    + TS(160, 18, '포도당·아미노산·무기염류·바이타민 B·C', { size: 11.5 }) + TS(160, 98, '지방산·모노글리세리드·바이타민 A·D·E·K', { size: 11.5 }));
};

// ── 탐구
const i1Detect = () => {
  const a = shot('dropper-set', 4, 0, 212, 100), b = shot('tubes-before', 40, 98, 140, 68);
  return svg(220, 170, a.g + b.g + TS(2, 112, '시약병', { size: 11.5 }) + TS(2, 160, '시험관', { size: 11.5 }) + TE(218, 112, '스포이트', { size: 11.5 }));
};
const i2Saliva = () => {
  const a = shot('waterbath-ab', 38, 0, 144, 138);
  const [ax, ay] = a.at('a'), [bx, by] = a.at('b'), [tx, ty] = a.at('thermo');
  return svg(220, 170, a.g + lead(34, 30, [ax - 2, ay + 8]) + TE(34, 26, 'A', { size: 13, w: 800 }) + lead(196, 52, [bx + 2, by + 18]) + TS(196, 48, 'B', { size: 13, w: 800 })
    + lab(182, 14, '37 ℃', [tx, ty + 8], 'r', { size: 11.5 }) + T(110, 151, 'A 녹말 용액 + 증류수', { size: 11.5 }) + T(110, 166, 'B 녹말 용액 + 침 용액', { size: 11.5 }));
};
const i3Pulse = () => {
  const a = shot('pulse', 0, 2, 220, 166);
  return svg(220, 170, a.g + lab(44, 40, '두 손가락', a.at('finger'), 'm', { size: 11.5 }) + lab(56, 152, '손목', a.at('wrist'), 'm', { size: 11.5 }) + lab(176, 24, '초시계', a.at('watch'), 'm', { size: 11.5 }));
};
const i4Model = () => {
  const a = shot('lungmodel-0', 62, 2, 96, 166);
  const L = (y, t, k, side) => lab(side === 'l' ? 54 : 168, y, t, a.at(k), side, { size: 11.5 });
  return svg(220, 170, a.g + L(14, '유리관', 'tube', 'r') + L(36, '고무마개', 'stopper', 'r') + L(94, '풍선', 'balloonL', 'l') + L(110, '페트병', 'bottle', 'r') + L(160, '고무막', 'membrane', 'r') + L(160, '손잡이', 'handle', 'l'));
};
const i5Three = () => {
  const a = shot('nephron', 14, 4, 196, 146);
  const P = (k, n, dx, dy) => { const [x, y] = a.at(k); return mark(x + dx, y + dy, n); };
  return svg(220, 170, a.g + P('inArt', '①', 0, 0) + P('bowman', '②', 6, -2) + P('ductEnd', '③', -2, -8)
    + T(110, 166, '① 혈장  ② 원뇨  ③ 오줌', { size: 12 }));
};

// ── 02 순환
const l2Blood = () => {
  const a = shot('blood-tube', 98, 6, 84, 170), b = shot('blood-cells', 206, 18, 266, 160);
  const L = (y, t, k) => lab(92, y, t, [a.at(k)[0] - (a.at(k)[0] - (a.at('mid')[0] - 36)) * 0.5, a.at(k)[1]], 'l', { size: 12.5 });
  return svg(480, 198, a.g + b.g + L(66, '혈장', 'top') + L(118, '백혈구·혈소판', 'mid') + L(150, '적혈구', 'bottom')
    + T(140, 192, '가라앉힌 혈액', small) + T(340, 192, '혈액을 크게 본 모습', small)
    + lab(438, 16, '적혈구', b.at('rbc'), 'm', { size: 12.5 }) + lab(262, 16, '백혈구', b.at('wbc'), 'm', { size: 12.5 }) + lab(332, 16, '혈소판', b.at('platelet2'), 'm', { size: 12.5 }) + lab(392, 16, '혈장', b.at('plasma'), 'm', { size: 12.5 })
    + flow([[182, 92], [204, 92]], { c: GRN }));
};
// 심장 속 흐름 화살표(흰 화살표에 짙은 테두리)
const inHeart = pts => flow(pts, { c: '#1d1a18', w: 4.6, head: 12 }) + flow(pts, { c: '#fff', w: 2.4, head: 9 });
const l2Heart = () => {
  const a = shot('heart-cut', 62, 4, 236, 262);
  const L = (y, t, k, side) => lab(side === 'l' ? 58 : 304, y, t, a.at(k), side, { size: 13 });
  const P = (k, dx = 0, dy = 0) => { const [x, y] = a.at(k); return [x + dx, y + dy]; };
  return svg(360, 270, a.g
    + inHeart([P('ra', 4, 6), P('rv', -6, -12)]) + inHeart([P('la', -4, 6), P('lv', 2, -12)])
    + inHeart([P('rv', 8, 4), P('paTrunk', 0, 6)]) + inHeart([P('lv', 4, -6), P('ao', -2, 80)])
    + inHeart([P('vc', 0, -4), P('vc', 0, 26)]) + inHeart([P('pv', -4, 0), P('pv', -30, 0)])
    + L(58, '대정맥', 'vc', 'l') + L(134, '우심방', 'ra', 'l') + L(172, '판막', 'valveL', 'l') + L(212, '우심실', 'rv', 'l')
    + L(30, '대동맥', 'ao', 'r') + L(92, '폐동맥', 'pa', 'r') + L(126, '폐정맥', 'pv', 'r') + L(176, '좌심방', 'la', 'r') + L(218, '좌심실', 'lv', 'r'));
};
const l2Vessels = () => {
  const a = shot('vessels', 82, 2, 316, 148);
  const [vx] = a.at('vein'), [cx] = a.at('capillary'), [ax] = a.at('artery');
  return svg(480, 180, a.g + T(vx, 164, '정맥', { size: 13, w: 800 }) + T(vx, 178, '얇은 벽, 판막', small) + T(cx, 164, '모세 혈관', { size: 13, w: 800 }) + T(cx, 178, '세포 한 겹', small)
    + T(ax, 164, '동맥', { size: 13, w: 800 }) + T(ax, 178, '두껍고 탄력 있는 벽', small)
    + lab(70, 104, '판막', a.at('valve'), 'l', { size: 12.5 }));
};
const l2Graph = () => {
  const X = v => 46 + v * 130, o = [];
  const area = [[X(0), 108], [X(0.55), 106], [X(1), 98], [X(1.5), 34], [X(2), 98], [X(2.45), 104], [X(3), 106]];
  const speed = [[X(0), 36], [X(0.55), 44], [X(1), 84], [X(1.5), 114], [X(2), 96], [X(2.45), 78], [X(3), 74]];
  o.push(line(X(0), 122, X(3) + 14, 122, { w: 1.3 }), tri(X(3) + 20, 122, 1, 0, 8, 4, INK), line(X(0), 122, X(0), 16, { w: 1.3 }), tri(X(0), 10, 0, -1, 8, 4, INK));
  [1, 2].forEach(i => o.push(line(X(i), 20, X(i), 122, { c: C.line, dash: '4 3' })));
  ['동맥', '모세 혈관', '정맥'].forEach((t, i) => o.push(T(X(i + 0.5), 138, t, { size: 12.5 })));
  o.push(curve(area, { c: GRN, w: 2.6 }), curve(speed, { c: RED, w: 2.6, dash: '7 3' }));
  o.push(TS(X(1.66), 32, '총 단면적', { fill: GRN, size: 12.5 }), TS(X(0.06), 30, '혈액의 속도', { fill: RED, size: 12.5 }), TE(X(0) - 6, 72, '크기', { size: 12 }));
  return svg(480, 150, o.join(''));
};
const l2Circ = () => circuit({ w: 480, h: 270, color: true, chambers: true, names: { pa: '폐동맥', pv: '폐정맥', ao: '대동맥', vc: '대정맥' }, lung: '폐의 모세 혈관', body: '온몸의 모세 혈관', legend: true, extra: T(70, 16, '폐순환', { size: 13, w: 800 }) + T(70, 262, '온몸 순환', { size: 13, w: 800 }) });

// ── 03 호흡
const l3Resp = () => {
  const a = shot('resp', 90, 2, 120, 216);
  const L = (y, t, k, side) => lab(side === 'l' ? 62 : 238, y, t, a.at(k), side, { size: 12.5 });
  return svg(300, 220, a.g + L(34, '코', 'nose', 'l') + L(80, '기관', 'trachea', 'r') + L(128, '기관지', 'bronchus', 'r') + L(130, '폐', 'lung', 'l') + L(168, '갈비뼈', 'rib', 'l') + L(202, '가로막', 'diaphragm', 'l'));
};
const l3Alveoli = () => {
  const a = shot('alveoli', 96, 2, 288, 166);
  return svg(480, 170, a.g + lab(92, 16, '기관지', a.at('bronchiole'), 'l', { size: 12.5 }) + lab(388, 20, '폐포', a.at('alveolus2'), 'r', { size: 12.5 }) + lab(350, 160, '모세 혈관', a.at('capillary'), 'r', { size: 12.5 })
    + T(48, 110, '산소가 적은', { size: 11.5, fill: VEN }) + T(48, 124, '혈액이 들어옴', { size: 11.5, fill: VEN }) + flow([[60, a.at('inBlood')[1] - 2], [a.at('inBlood')[0] + 4, a.at('inBlood')[1] - 2]], { c: VEN })
    + T(434, 90, '산소가 많은', { size: 11.5, fill: ART }) + T(434, 104, '혈액이 나감', { size: 11.5, fill: ART }) + flow([[a.at('outBlood')[0] - 2, a.at('outBlood')[1]], [440, a.at('outBlood')[1]]], { c: ART }));
};
// 옆에서 본 가슴 모식도: 갈비뼈(빗금 막대), 폐, 가로막
export const chest = (x, y, up, { dash = false, fill = true } = {}) => {
  const dx = up ? 12 : 0, dy = up ? -7 : 0, dia = up ? 112 : 92;
  const o = dash ? { c: SOFT, w: 1.8, dash: '5 4' } : { c: INK, w: 2 };
  const body = `M${x + 26} ${y + 18}C${x + 56} ${y + 8} ${x + 108 + dx} ${y + 34 + dy} ${x + 112 + dx} ${y + 78 + dy}C${x + 114 + dx} ${y + 92} ${x + 108 + dx} ${y + 100} ${x + 104 + dx} ${y + 106}C${x + 88} ${y + dia - 28} ${x + 52} ${y + dia - 28} ${x + 24} ${y + dia + 2}C${x + 10} ${y + 80} ${x + 12} ${y + 34} ${x + 26} ${y + 18}z`;
  let s = `<path d="${body}" fill="${fill ? '#f6b7ae' : 'none'}" stroke="${o.c}" stroke-width="1.4"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
  for (let i = 0; i < 4; i++) s += curve([[x + 22, y + 24 + i * 18], [x + 62, y + 30 + i * 18 + dy * 0.6], [x + 116 + dx, y + 50 + i * 16 + dy * 1.6]], { c: dash ? SOFT : '#a8884e', w: dash ? 1.6 : 4, dash: dash ? '5 4' : '' });
  s += curve([[x + 20, y + dia + 8], [x + 62, y + dia - 22], [x + 108 + dx, y + 112]], { c: dash ? SOFT : '#b0432f', w: dash ? 1.8 : 4.5, dash: dash ? '5 4' : '' });
  return s;
};
const l3Motion = () => {
  const panel = (x, up) => chest(x, 2, up) + chest(x, 2, !up, { dash: true, fill: false });
  return svg(480, 150, panel(44, true) + panel(282, false)
    + flow([[24, 14], [66, 24]], { c: BLU, w: 3 }) + T(30, 40, '공기', { fill: BLU, size: 12 })
    + flow([[304, 24], [262, 14]], { c: BLU, w: 3 }) + T(268, 40, '공기', { fill: BLU, size: 12 })
    + flow([[182, 70], [182, 46]], { c: GRN }) + TS(188, 64, '갈비뼈', { size: 12, fill: GRN }) + flow([[106, 102], [106, 128]], { c: RED }) + TS(112, 126, '가로막', { size: 12, fill: RED })
    + flow([[420, 46], [420, 70]], { c: GRN }) + TS(426, 64, '갈비뼈', { size: 12, fill: GRN }) + flow([[344, 128], [344, 102]], { c: RED }) + TS(350, 126, '가로막', { size: 12, fill: RED })
    + T(108, 146, '들숨', { size: 13, w: 800 }) + T(346, 146, '날숨', { size: 13, w: 800 })
    + line(240, 8, 240, 142, { c: C.line, dash: '3 3' }));
};
const l3Model = () => {
  const k = 130 / 6.095, ground = 138;
  const down = shot('lungmodel-down', 118 - 36, ground - 130, 72, 130), up = shot('lungmodel-up', 362 - 36, ground - 4.986 * k, 72, 4.986 * k);
  const R = (y, t, key) => lab(166, y, t, down.at(key), 'r', { size: 11.5 });
  return svg(480, 156, down.g + up.g
    + R(16, '유리관 = 기관·기관지', 'tube') + R(74, '풍선 = 폐', 'balloon') + R(96, '페트병 = 흉강 벽', 'bottle') + R(126, '고무막 = 가로막', 'membrane')
    + T(118, 152, '당길 때 (들숨)', { size: 12.5, w: 800 }) + T(362, 152, '밀 때 (날숨)', { size: 12.5, w: 800 })
    + flow([[64, 108], [64, 138]], { c: RED, w: 3 }) + flow([[416, 140], [416, 112]], { c: RED, w: 3 }));
};
// 폐포와 모세 혈관(기체 교환 모식도). in1: 폐포 → 혈액, out1: 혈액 → 폐포.
export const capillary = (x, y, w, h, { from = VEN, to = ART, id = 'cg' } = {}) => `<defs><linearGradient id="${id}"><stop offset="0.15" stop-color="${from}"/><stop offset="0.85" stop-color="${to}"/></linearGradient></defs>`
  + rect(x, y, w, h, `url(#${id})`, `rx="${h / 2}" opacity=".36"`) + rect(x, y, w, h, 'none', `rx="${h / 2}" stroke="#8c2f27" stroke-width="1.4"`);
const rbcs = (x, y, n, gap) => Array.from({ length: n }, (_, i) => `<ellipse cx="${r1(x + i * gap)}" cy="${y}" rx="8" ry="6" fill="#d8574c" stroke="#8c2f27"/><ellipse cx="${r1(x + i * gap)}" cy="${y}" rx="3" ry="2.2" fill="#b83c33"/>`).join('');
const l3Exchange = () => {
  const o2 = (x1, y1, x2, y2) => flow([[x1, y1], [x2, y2]], { c: RED, w: 3.2, head: 11 });
  const co2 = (x1, y1, x2, y2) => flow([[x1, y1], [x2, y2]], { c: VEN, w: 3.2, head: 11, dash: '6 3' });
  let o = `<circle cx="116" cy="70" r="60" fill="#e8f4fb" stroke="#8c2f27" stroke-width="1.4"/>` + T(116, 46, '폐포', { size: 13, w: 800 })
    + capillary(12, 150, 208, 46, { from: VEN, to: ART, id: 'exA' }) + rbcs(40, 184, 6, 30)
    + o2(90, 100, 90, 170) + TE(84, 142, '산소', { size: 12.5, fill: RED }) + co2(142, 170, 142, 100) + TS(148, 142, '이산화 탄소', { size: 12.5, fill: VEN })
    + flow([[14, 212], [216, 212]], { c: SOFT, w: 1.6 }) + T(116, 226, '폐의 모세 혈관', { size: 12 });
  o += capillary(260, 40, 208, 46, { from: ART, to: VEN, id: 'exB' }) + rbcs(288, 52, 6, 30)
    + [0, 1, 2].map(i => box(262 + i * 70, 140, 64, 60, '#fbeacb', { r: 12 }) + `<circle cx="${294 + i * 70}" cy="182" r="9" fill="#c9a0c8" stroke="#6d4a70"/>`).join('')
    + o2(318, 66, 318, 162) + TE(312, 122, '산소', { size: 12.5, fill: RED }) + co2(398, 162, 398, 66) + TS(404, 122, '이산화 탄소', { size: 12.5, fill: VEN })
    + flow([[262, 26], [466, 26]], { c: SOFT, w: 1.6 }) + T(364, 18, '온몸의 모세 혈관', { size: 12 }) + T(364, 216, '조직 세포', { size: 12 });
  return svg(480, 228, o + line(240, 8, 240, 220, { c: C.line, dash: '3 3' }));
};

// ── 04 배설과 세포호흡
const l4Waste = () => {
  const n = (x, y, w, t, fill = '#fbf8ef') => node(x, y, w, 26, t, { fill });
  const a = (x1, y1, x2, y2) => flow([[x1, y1], [x2, y2]], { c: GRN, w: 1.8, head: 8 });
  return svg(480, 170,
    n(2, 10, 86, '탄수화물') + n(2, 40, 86, '지방') + n(2, 118, 86, '단백질')
    + n(120, 10, 90, '이산화 탄소', '#e9eef8') + n(120, 58, 90, '물', '#e3f1f8') + n(120, 130, 90, '암모니아', '#f8ece3')
    + a(90, 23, 118, 23) + a(90, 27, 118, 66) + a(90, 53, 118, 71) + a(90, 49, 118, 28)
    + a(90, 124, 118, 32) + a(90, 128, 118, 76) + a(90, 134, 118, 143)
    + a(212, 23, 368, 32) + node(370, 22, 106, 44, '폐 (날숨)', { fill: '#fbf8ef' })
    + a(212, 66, 368, 54) + a(212, 72, 368, 88) + n(370, 76, 106, '피부 (땀)') + a(212, 78, 368, 114)
    + a(212, 143, 238, 143) + n(240, 130, 96, '간 → 요소', '#f3e3d2') + a(338, 140, 368, 124) + n(370, 106, 106, '콩팥 (오줌)'));
};
const l4Urinary = () => {
  const a = shot('body-urine', 70, 2, 120, 196);
  return svg(300, 200, a.g + lab(214, 66, '콩팥', a.at('kidneyL'), 'r', { size: 13 }) + lab(214, 112, '오줌관', a.at('ureter'), 'r', { size: 13 }) + lab(214, 144, '방광', a.at('bladder'), 'r', { size: 13 }) + lab(214, 178, '요도', a.at('urethra'), 'r', { size: 13 }));
};
const l4Nephron = () => {
  const k = shot('kidney-cut', 66, 2, 140, 188), n = shot('nephron', 236, 6, 180, 180);
  return svg(480, 210, k.g + n.g
    + lab(56, 36, '겉질', k.at('cortex'), 'l', { size: 12.5 }) + lab(56, 92, '속질', k.at('medulla'), 'l', { size: 12.5 }) + lab(56, 140, '콩팥 깔때기', k.at('pelvis'), 'l', { size: 12.5 }) + lab(56, 178, '오줌관', k.at('ureter'), 'l', { size: 12.5 })
    + lab(236, 18, '사구체', n.at('glomerulus'), 'l', { size: 12.5 }) + lab(236, 176, '보먼주머니', n.at('capsule'), 'm', { size: 12.5 }) + lab(424, 24, '세뇨관', n.at('tubule2'), 'r', { size: 12.5 })
    + T(122, 206, '콩팥', { size: 13, w: 800 }) + T(330, 206, '네프론', { size: 13, w: 800 }));
};
const l4Form = () => nephronPlan({ w: 480, h: 180, names: true });
import { nephronPlan } from './m22-u02.figparts.js';

// 세포호흡
export const cellPlan = ({ w = 480, h = 212, a = '포도당(영양소)', b = '산소', uses = true, cx = w / 2 } = {}) => {
  const cy = uses ? 92 : h / 2, cw = w > 400 ? 160 : 96;
  const rx = cw / 2 + 8, ry = uses ? 66 : 62;
  const mito = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${deg})"><ellipse rx="17" ry="9" fill="#f2b46e" stroke="#8a4d12" stroke-width="1.2"/><path d="M-12 0q4 -8 7 0t7 0t7 0" fill="none" stroke="#8a4d12" stroke-width="1.2"/></g>`;
  const inX = cx - rx, outX = cx + rx;
  const side = w > 400 ? 118 : 66;
  const arrowIn = y => flow([[inX - 46, y], [inX + 8, y]], { c: GRN, w: 3, head: 11 });
  const arrowOut = y => flow([[outX - 8, y], [outX + 46, y]], { c: VEN, w: 3, head: 11 });
  let o = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fdf0d8" stroke="#8a6a34" stroke-width="2"/>`
    + mito(cx - rx * 0.48, cy - 26, -20) + mito(cx + rx * 0.46, cy + 26, -28) + mito(cx - rx * 0.36, cy + 34, 24)
    + `<circle cx="${cx + rx * 0.36}" cy="${cy - 30}" r="14" fill="#c9a0c8" stroke="#6d4a70"/>`
    + T(cx, cy + 6, '세포호흡', { size: 14, w: 800 });
  o += arrowIn(cy - 24) + TE(inX - 50, cy - 20, a, { size: 12.5 }) + arrowIn(cy + 24) + TE(inX - 50, cy + 28, b, { size: 12.5 });
  o += arrowOut(cy - 24) + TS(outX + 50, cy - 20, '이산화 탄소', { size: 12.5 }) + arrowOut(cy + 24) + TS(outX + 50, cy + 28, '물', { size: 12.5 });
  if (uses) {
    o += flow([[cx, cy + ry - 4], [cx, cy + ry + 20]], { c: RED, w: 4, head: 12 }) + TS(cx + 10, cy + ry + 18, '에너지', { size: 12.5, fill: RED, w: 800 });
    const U = ['체온 유지', '근육 운동', '생장'];
    o += U.map((t, i) => node(cx - 150 + i * 104, h - 28, 92, 24, t, { fill: '#fdeaea' })).join('');
  }
  return { o, cx, cy, rx, ry };
};
const l4Cell = () => svg(480, 212, cellPlan().o);
const l4Systems = () => {
  const card = (x, y, name, key, w = 126, h = 74) => box(x, y, w, h, '#fbf8ef') + shot(key, x + 4, y + 4, 48, h - 8).g + T(x + 54 + (w - 58) / 2, y + h / 2 + 5, name, { size: 13, w: 800 });
  const a = (pts, c = GRN) => flow(pts, { c, w: 2.2, head: 9 });
  let o = card(8, 26, '소화계', 'body-digest') + card(346, 26, '호흡계', 'resp') + card(346, 152, '배설계', 'body-urine');
  o += box(188, 34, 104, 132, '#fdeaea') + shot('heart-cut', 206, 44, 68, 82).g + T(240, 148, '순환계', { size: 13, w: 800 });
  o += box(150, 208, 180, 34, '#fdf0d8') + T(240, 230, '온몸의 조직 세포', { size: 13, w: 800 });
  o += a([[30, 6], [30, 24]]) + TS(36, 18, '음식물', { size: 11.5 });
  o += a([[136, 62], [186, 62]]) + T(161, 54, '영양소', { size: 11.5 });
  o += a([[344, 48], [294, 48]]) + T(319, 40, '산소', { size: 11.5 });
  o += a([[294, 82], [344, 82]], VEN) + T(320, 98, '이산화', { size: 11.5 }) + T(320, 111, '탄소', { size: 11.5 });
  o += a([[410, 24], [410, 8]], VEN) + a([[384, 8], [384, 24]]) + TE(380, 18, '산소', { size: 11.5 }) + TS(414, 18, '이산화 탄소', { size: 11.5 });
  o += a([[294, 152], [344, 180]], VEN) + TE(314, 184, '요소·물', { size: 11.5 });
  o += a([[410, 228], [410, 250]], VEN) + TS(416, 246, '오줌', { size: 11.5 });
  o += a([[214, 168], [214, 206]]) + TE(208, 184, '영양소', { size: 11.5 }) + TE(208, 197, '산소', { size: 11.5 });
  o += a([[266, 206], [266, 168]], VEN) + TS(278, 186, '이산화 탄소', { size: 11.5 }) + TS(278, 199, '노폐물', { size: 11.5 });
  return svg(480, 265, o);
};

// ── 융합 읽기
const steamBottle = () => {
  const a = shot('steam-bottle', 72, 2, 160, 128);
  return svg(300, 130, a.g + lab(64, 40, '위액', a.at('juice'), 'l', { size: 12 }) + lab(64, 72, '고기 조각', a.at('meat'), 'l', { size: 12 }) + lab(64, 112, '따뜻한 모래', a.at('sand'), 'l', { size: 12 }) + lab(240, 24, '온도계', a.at('thermo'), 'r', { size: 12 }));
};

// ── 개념 지도
const map = (o = {}) => {
  const blank = o.blank, ans = o.answer;
  const nd = (x, y, w, h, name, sub, fill = '#fbf8ef') => box(x, y, w, h, fill) + txt(x + w / 2, y + (sub ? h / 2 - 2 : h / 2 + 4.5), name, { size: 13, w: 800 }) + (sub ? txt(x + w / 2, y + h / 2 + 13, sub, small) : '');
  const word = (w, m) => blank ? (ans ? `${m} ${w}` : m) : w;
  const tc = blank && ans ? RED : INK;
  const lbl = (x, y, t, o2 = {}) => T(x, y, t, { size: 11.5, ...o2 });
  const a = (pts) => flow(pts, { c: GRN, w: 1.6, head: 8 });
  let s = nd(4, 8, 96, 36, '소화계', '영양소 흡수') + nd(4, 56, 96, 36, '배설계', '노폐물 배설') + nd(4, 108, 96, 36, '호흡계', '기체 교환');
  s += box(194, 46, 90, 56, '#e6efe6') + txt(239, 72, word('순환계', '㉠'), { size: 13, w: 800, fill: tc }) + txt(239, 90, '물질 운반', small);
  s += nd(372, 46, 104, 56, '세포호흡', '조직 세포', '#fdf0d8');
  s += a([[102, 24], [192, 52]]) + lbl(152, 30, '영양소');
  s += a([[192, 74], [102, 74]]) + lbl(147, 68, (blank ? word('요소', '㉢') : '요소') + '·물', { fill: tc });
  s += a([[102, 116], [192, 90]]) + lbl(122, 101, word('산소', '㉡'), { fill: tc }) + a([[192, 100], [102, 134]]) + lbl(162, 132, '이산화 탄소');
  s += a([[286, 60], [370, 60]]) + lbl(328, 52, '영양소·산소') + a([[370, 90], [286, 90]]) + lbl(328, 106, '이산화 탄소') + lbl(328, 120, '노폐물');
  return svg(480, 150, s);
};

export const FIGC = { l1Food, l1Detect, l1Digest, l1Enzyme, l1Bile, l1Villus, l1Route, i1Detect, i2Saliva, i3Pulse, i4Model, i5Three, l2Blood, l2Heart, l2Vessels, l2Graph, l2Circ, l3Resp, l3Alveoli, l3Motion, l3Model, l3Exchange, l4Waste, l4Urinary, l4Nephron, l4Form, l4Cell, l4Systems, steamBottle, map };
