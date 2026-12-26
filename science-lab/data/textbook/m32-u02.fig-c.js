// 중3-2 2단원 「생식과 유전」 개념 그림과 개념 지도.
import { svg, SHOTS, T, path, line, rect, circle, arrow, lab, lead, badge, img, crop, card, box, pedigree, dnaGraph, INK, SOFT, DAD, MOM, RED } from './m32-u02.kit.js';

export const names = (list, y, size = 15) => list.map(([x, s]) => T(x, y, s, { size })).join('');
// 염색체 낱개(3D 상동 염색체 사진에서 하나씩 잘라 쓴다). k = 긴 것/짧은 것, p = 아버지/어머니
const CH = { LD: [0, 0, 0.116, 1], LM: [0.214, 0, 0.33, 1], SD: [0.668, 0, 0.784, 0.575], SM: [0.882, 0, 0.998, 0.575] };
export const chrom = (kind, cx, top, h) => {
  const long = kind[0] === 'L', s = SHOTS['homolog-plain'], [u0, v0, u1, v1] = CH[kind], H = long ? h : h * 0.575, W = H * ((u1 - u0) * s.w) / ((v1 - v0) * s.h);
  return crop('homolog-plain', CH[kind], cx - W / 2, top, W, H).g;
};
// 벌어진 세포 두 개(위·아래)를 하나씩 쓴다.
const TWO = { top: [0, 0, 1, 0.49], bottom: [0, 0.5, 1, 1] };
const half = (name, which, x, y, w, h) => crop(name, TWO[which], x, y, w, h).g;

export const FIGC = {
  l1Cubes: () => {
    const p = img('agar-three', 10, 0, 620, 205);
    let g = p.g;
    [['c1', '한 변 1 cm'], ['c2', '한 변 2 cm'], ['c3', '한 변 3 cm']].forEach(([a, s]) => { const [x] = p.at(a); g += T(x, 222, s, { size: 16 }); });
    return svg(640, 230, g);
  },
  l1Chrom: () => {
    let g = '';
    // 핵 속의 풀어진 DNA
    g += circle(108, 112, 96, '#f3e9f7', '#6a4a8c', 3) + crop('chrom-form', [0, 0, 0.14, 1], 66, 40, 84, 146).g;
    g += T(108, 232, '간기: 실처럼 풀림', { size: 15 }) + lab([95, 74], 14, 26, 'DNA', { size: 15 }) + lab([192, 66], 196, 24, '핵', { size: 15 });
    g += arrow(212, 112, 262, 112, { color: SOFT, width: 3.2 }) + T(237, 96, '복제', { size: 14 });
    g += crop('chrom-form', [0.34, 0, 0.56, 1], 268, 36, 110, 156).g + T(322, 232, '복제된 뒤', { size: 15 });
    g += arrow(390, 112, 440, 112, { color: SOFT, width: 3.2 }) + T(415, 96, '응축', { size: 14 });
    const s = SHOTS['chrom-x'], k = 164 / s.h, x0 = 490, y0 = 34;
    g += img('chrom-x', x0, y0, s.w * k, 164).g;
    const at = a => [x0 + s.at[a][0] * s.w * k, y0 + s.at[a][1] * 164];
    g += T(x0 + s.w * k / 2, 232, '염색체', { size: 16 });
    g += lab([x0 + 14, y0 + 30], 448, 24, '염색 분체', { size: 15, anchor: 'middle' }) + lead([x0 + s.w * k - 14, y0 + 30], 484, 20);
    g += T(322, 262, '복제된 두 가닥의 염색 분체는 유전 정보가 같다', { size: 15, fill: SOFT });
    return svg(640, 280, g);
  },
  l1Mitosis: () => {
    const cell = (n, cx, cy, w = 172) => img(n, cx - w / 2, cy - 62, w, 124);
    let g = '';
    const a = cell('mit-inter', 110, 66), b = cell('mit-pro', 320, 66), c = cell('mit-meta', 530, 66);
    const d = cell('mit-ana', 110, 210), e = cell('mit-telo', 320, 210, 190), f = cell('mit-daughter', 530, 210, 196);
    g += a.g + b.g + c.g + d.g + e.g + f.g;
    g += names([[110, '① 간기'], [320, '② 전기'], [530, '③ 중기']], 143) + names([[110, '④ 후기'], [320, '⑤ 말기'], [530, '딸세포 2개']], 286);
    g += arrow(197, 66, 232, 66, { color: SOFT }) + arrow(407, 66, 442, 66, { color: SOFT }) + arrow(199, 210, 221, 210, { color: SOFT }) + arrow(419, 210, 432, 210, { color: SOFT });
    g += lab(c.uv(0.27, 0.35), 418, 16, '방추사', { size: 14, anchor: 'middle' });
    g += lab(a.uv(0.73, 0.33), 205, 16, '핵막', { size: 14, anchor: 'middle' });
    return svg(640, 290, g);
  },
  l1Cyto: () => {
    let g = box(4, 4, 312, 272) + box(324, 4, 312, 272);
    g += T(160, 30, '동물 세포', { size: 17 }) + T(480, 30, '식물 세포', { size: 17 });
    const a = img('mit-telo', 20, 56, 280, 160); g += a.g;
    const [fx, fy] = a.at('furrow'), [gx, gy] = a.at('furrow2');
    g += arrow(fx, fy - 26, fx, fy + 4, { color: INK, width: 3.4, h: 13 }) + arrow(gx, gy + 26, gx, gy - 4, { color: INK, width: 3.4, h: 13 });
    g += T(160, 256, '바깥에서 안으로 잘록해진다', { size: 16 });
    const b = img('plant-telo', 385, 46, 190, 180); g += b.g;
    const [px] = b.uv(0.5, 0.5), y1 = b.uv(0.5, 0.3)[1], y2 = b.uv(0.5, 0.7)[1];
    g += arrow(px, y1, px, b.uv(0.5, 0.07)[1], { color: INK, width: 3.4, h: 13 }) + arrow(px, y2, px, b.uv(0.5, 0.92)[1], { color: INK, width: 3.4, h: 13 });
    g += lab(b.uv(0.5, 0.55), 580, 212, '세포판', { size: 16 });
    g += T(480, 256, '안에서 바깥으로 세포판이 생긴다', { size: 16 });
    return svg(640, 280, g);
  },
  l2Homolog: () => {
    let g = '';
    const s = SHOTS['homolog-bands'], H = 236, k = H / s.h, W = s.w * k, x0 = (640 - W) / 2, y0 = 34;
    g += img('homolog-bands', x0, y0, W, H).g;
    const at = a => [x0 + s.at[a][0] * W, y0 + s.at[a][1] * H];
    const [lx] = at('longDad'), [mx] = at('longMom'), [sx] = at('shortDad'), [tx] = at('shortMom');
    g += T((lx + mx) / 2, 22, '긴 상동 염색체 한 쌍', { size: 15 }) + T((sx + tx) / 2, 22, '짧은 상동 염색체 한 쌍', { size: 15 });
    g += lab(at('longDadB'), x0 - 40, y0 + H * 0.18 + 5, '유전자 자리', { size: 15, anchor: 'end' });
    g += lab(at('longDadD'), x0 - 40, y0 + H * 0.72 + 5, '유전자 자리', { size: 15, anchor: 'end' });
    g += line(at('longDadB')[0] + 20, at('longDadB')[1], at('longMomB')[0] - 20, at('longMomB')[1], { stroke: SOFT, width: 1.5, dash: '5 4' });
    g += line(at('longDadD')[0] + 20, at('longDadD')[1], at('longMomD')[0] - 20, at('longMomD')[1], { stroke: SOFT, width: 1.5, dash: '5 4' });
    g += rect(x0 + W * 0.45, y0 + H - 54, 18, 18, DAD, INK, 1) + T(x0 + W * 0.45 + 26, y0 + H - 40, '아버지에게서', { size: 15, anchor: 'start' });
    g += rect(x0 + W * 0.45, y0 + H - 24, 18, 18, MOM, INK, 1) + T(x0 + W * 0.45 + 26, y0 + H - 10, '어머니에게서', { size: 15, anchor: 'start' });
    return svg(640, 290, g);
  },
  l2Meiosis1: () => {
    let g = '';
    g += img('mei-pro1', 48, 4, 218, 128).g + img('mei-meta1', 372, 4, 218, 128).g;
    g += img('mei-ana1', 48, 156, 218, 118).g;
    g += half('mei-telo1', 'top', 330, 158, 146, 116) + half('mei-telo1', 'bottom', 484, 158, 146, 116);
    g += names([[157, '① 전기: 2가 염색체가 생긴다'], [481, '② 중기: 2가 염색체가 가운데로']], 148) + names([[157, '③ 후기: 상동 염색체가 갈라진다'], [481, '④ 말기: 세포 2개']], 294);
    g += arrow(296, 68, 346, 68, { color: SOFT, width: 3 }) + arrow(296, 215, 322, 215, { color: SOFT, width: 3 });
    g += lab([175, 46], 244, 16, '2가 염색체', { size: 14 });
    return svg(640, 300, g);
  },
  l2Meiosis2: () => {
    let g = '';
    const W = 120;
    g += img('mei-telo1', 6, 30, W, 192).g + img('mei-meta2', 172, 30, W, 192).g + img('mei-ana2', 338, 30, W, 192).g + img('mei-gametes', 504, 62, 132, 126).g;
    g += names([[66, '세포 2개'], [232, '중기'], [398, '후기'], [570, '생식세포 4개']], 20, 16);
    g += arrow(130, 126, 166, 126, { color: SOFT, width: 3 }) + arrow(296, 126, 332, 126, { color: SOFT, width: 3 }) + arrow(462, 126, 498, 126, { color: SOFT, width: 3 });
    g += T(398, 236, '염색 분체가 갈라진다', { size: 15, fill: SOFT });
    return svg(640, 240, g);
  },
  l2Dna: () => {
    const G = dnaGraph({ x: 60, y: 30, w: 440, h: 200, xr: [0, 10], pts: [[0, 2], [1.2, 2], [2.8, 4], [5, 4], [5.4, 2], [7.4, 2], [7.8, 1], [10, 1]], size: 14 });
    let g = G.g;
    for (const [a, b, s] of [[0, 3.2, '간기'], [3.2, 5.4, '감수 1분열'], [5.4, 7.8, '감수 2분열']]) {
      g += path(`M${G.X(a) + 3} 246v8H${G.X(b) - 3}v-8`, { stroke: INK, width: 1.6 }) + T((G.X(a) + G.X(b)) / 2, 272, s, { size: 14 });
    }
    g += T(G.X(2), G.Y(4) - 8, '복제', { size: 13, fill: SOFT });
    for (const t of [3.2, 5.4, 7.8]) g += line(G.X(t), 30, G.X(t), 230, { stroke: SOFT, width: 1.2, dash: '4 4' });
    return svg(520, 300, g);
  },
  l2Gamete: () => {
    let g = '';
    const egg = crop('sperm-egg', [0, 0, 0.505, 1], 110, 8, 210, 204); g += egg.g;
    const sp = crop('sperm-egg', [0.715, 0.3, 1, 0.72], 420, 76, 130, 90); g += sp.g;
    g += T(60, 116, '난자', { size: 20 }) + lead(egg.at('cytoplasm'), 82, 110);
    g += lab(egg.at('eggNucleus'), 60, 40, '핵', { size: 17, anchor: 'middle' });
    g += T(480, 196, '정자', { size: 20 }) + lab(sp.at('head'), 396, 62, '머리', { size: 17, anchor: 'middle' }) + lab(sp.at('tail'), 590, 86, '꼬리', { size: 17, anchor: 'middle' });
    return svg(640, 220, g);
  },
  l2Cleavage: () => {
    let g = '';
    [[1, '수정란'], [2, '2세포'], [4, '4세포'], [8, '8세포'], [16, '16세포']].forEach(([n, s], i) => {
      const cx = 62 + i * 129;
      g += img('cleave-' + n, cx - 56, 44, 112, 112).g + T(cx, 186, s, { size: 17 });
      if (i) g += arrow(cx - 72, 100, cx - 57, 100, { color: SOFT, width: 2.6, h: 9 });
    });
    g += T(320, 222, '세포 수는 늘고, 세포 하나는 작아진다. 전체 크기는 거의 그대로이다.', { size: 15, fill: SOFT });
    return svg(640, 230, g);
  },
  l3Pea: () => {
    const cols = [['씨 모양', 'trait-seed-shape', '둥글다', '주름지다'], ['씨 색', 'trait-seed-color', '황색', '녹색'], ['꽃 색', 'trait-flower-color', '보라색', '흰색'], ['꼬투리 모양', 'trait-pod-shape', '매끈하다', '잘록하다'], ['꼬투리 색', 'trait-pod-color', '녹색', '황색'], ['꽃 위치', 'trait-flower-pos', '잎겨드랑이', '줄기 끝'], ['줄기 키', 'trait-height', '크다', '작다']];
    let g = rect(0, 0, 640, 30, '#efe7d2');
    cols.forEach(([h, shot, a, b], i) => {
      const x = i * (640 / 7), cx = x + 320 / 7;
      if (i) g += line(x, 0, x, 300, { stroke: '#d8cfba', width: 1.4 });
      g += T(cx, 20, h, { size: 14, halo: 0 });
      const small = shot.startsWith('trait-seed');
      const top = small ? 70 : 40, hh = small ? 58 : 100;
      g += crop(shot, [0, 0, 0.5, 1], x + 4, top, 640 / 7 - 8, hh).g + crop(shot, [0.5, 0, 1, 1], x + 4, top + 134, 640 / 7 - 8, hh).g;
      g += T(cx, 160, a, { size: 13.5 }) + T(cx, 294, b, { size: 13.5 });
    });
    g += line(0, 170, 640, 170, { stroke: '#8d836c', width: 1.4 });
    return svg(640, 300, g);
  },
  l3Cross1: () => {
    let g = T(24, 62, '어버이', { size: 16, anchor: 'start' }) + T(24, 232, '잡종 1대', { size: 16, anchor: 'start' });
    g += img('seed-ry', 190, 20, 72, 72).g + img('seed-wy', 420, 20, 72, 72).g + T(341, 66, '×', { size: 28, halo: 0 });
    g += T(226, 112, '순종 둥근 씨 RR', { size: 16 }) + T(456, 112, '순종 주름진 씨 rr', { size: 16 });
    g += path('M226 122v16H456v-16', { width: 2 }) + arrow(341, 138, 341, 188, { width: 2.6 });
    g += T(356, 170, '생식세포 R, r', { size: 15, anchor: 'start', fill: SOFT });
    [0, 1, 2, 3].forEach(i => { g += img('seed-ry', 182 + i * 86, 194, 66, 66).g; });
    g += T(341, 282, '모두 둥근 씨, 유전자형 Rr', { size: 17 });
    return svg(640, 290, g);
  },
  l3Cross2: () => {
    let g = T(20, 30, '잡종 1대', { size: 16, anchor: 'start' }) + img('seed-ry', 100, 6, 40, 40).g + T(166, 32, 'Rr × Rr (자가 수분)', { size: 17, anchor: 'start' });
    const X = 190, Y = 92, W = 150, H = 82;
    g += T(X + W, 68, '꽃가루', { size: 15, fill: SOFT }) + T(96, Y + H + 6, '밑씨', { size: 15, fill: SOFT });
    g += rect(X, Y, W * 2, H * 2, '#fff', INK, 2) + line(X + W, Y, X + W, Y + H * 2, { width: 1.4 }) + line(X, Y + H, X + W * 2, Y + H, { width: 1.4 });
    ['R', 'r'].forEach((s, i) => { g += badge(X + W * (i + 0.5), 74, s, 19) + badge(X - 34, Y + H * (i + 0.5), s, 19); });
    [['RR', 0, 0, 'ry'], ['Rr', 1, 0, 'ry'], ['Rr', 0, 1, 'ry'], ['rr', 1, 1, 'wy']].forEach(([t, i, j, sd]) => {
      g += img('seed-' + sd, X + W * i + 24, Y + H * j + 14, 54, 54).g + T(X + W * i + 112, Y + H * j + 49, t, { size: 21 });
    });
    g += T(320, 282, '둥근 씨 : 주름진 씨 = 3 : 1', { size: 18 });
    return svg(640, 290, g);
  },
  l3Dihybrid: () => {
    let g = img('seed-ry', 26, 14, 50, 50).g + T(96, 46, '×', { size: 22, halo: 0 }) + img('seed-wg', 116, 14, 50, 50).g;
    g += T(51, 86, 'RRYY', { size: 16 }) + T(141, 86, 'rryy', { size: 16 });
    g += arrow(184, 40, 236, 40, { color: SOFT, width: 3 }) + img('seed-ry', 248, 14, 50, 50).g + T(273, 86, 'RrYy', { size: 16 });
    g += T(318, 36, '둥글고 황색', { size: 15, anchor: 'start', fill: SOFT }) + T(318, 58, '씨만 나온다', { size: 15, anchor: 'start', fill: SOFT });
    g += path('M273 96v18H120v8', { width: 2 }) + arrow(120, 118, 120, 142, { width: 2 }) + T(290, 118, '잡종 1대를 자가 수분', { size: 15, anchor: 'start' });
    [['ry', '둥글고 황색', 9], ['rg', '둥글고 녹색', 3], ['wy', '주름지고 황색', 3], ['wg', '주름지고 녹색', 1]].forEach(([sd, s, n], i) => {
      const cx = 84 + i * 158;
      g += img('seed-' + sd, cx - 27, 140, 54, 54).g + T(cx, 214, s, { size: 15 }) + T(cx, 236, n, { size: 19, fill: RED });
    });
    for (let i = 0; i < 3; i++) g += T(163 + i * 158, 236, ':', { size: 19, halo: 0 });
    return svg(640, 240, g);
  },
  l3Chromo: () => {
    let g = circle(320, 92, 84, '#f6e7d8', '#8a4c66', 5);
    g += chrom('LD', 272, 40, 108) + chrom('LM', 302, 40, 108) + chrom('SD', 342, 62, 108) + chrom('SM', 372, 62, 108);
    g += badge(272, 66, 'R', 17) + badge(302, 66, 'r', 17) + badge(342, 82, 'Y', 17) + badge(372, 82, 'y', 17);
    g += T(520, 30, 'RrYy인 세포', { size: 17 });
    [['RY', 'LD', 'SD'], ['Ry', 'LD', 'SM'], ['rY', 'LM', 'SD'], ['ry', 'LM', 'SM']].forEach(([s, a, b], i) => {
      const cx = 92 + i * 152;
      g += arrow(320 + (cx - 320) * 0.3, 176, cx, 192, { color: SOFT, width: 2, h: 9 });
      g += circle(cx, 231, 37, '#f6e7d8', '#8a4c66', 3.4) + chrom(a, cx - 11, 206, 50) + chrom(b, cx + 13, 217, 50);
      g += T(cx, 286, s, { size: 18 });
    });
    return svg(640, 290, g);
  },
  l4Twins: () => {
    let g = box(4, 4, 308, 262) + box(328, 4, 308, 262);
    g += T(158, 30, '1란성 쌍둥이', { size: 18 }) + T(482, 30, '2란성 쌍둥이', { size: 18 });
    const egg = (cx, y) => crop('sperm-egg', [0, 0, 0.505, 1], cx - 22, y, 44, 44).g;
    const sperm = (cx, y) => crop('sperm-egg', [0.715, 0.3, 1, 0.72], cx - 22, y, 44, 30).g;
    const zy = (n, cx, y, s = 48) => img(n, cx - s / 2, y, s, s).g;
    const kid = (cx, s) => card(cx - 44, 222, 88, 32, [s], { size: 15, fill: '#fff' });
    g += egg(132, 40) + sperm(188, 48) + T(242, 58, '난자 1개', { size: 13, fill: SOFT }) + T(242, 76, '정자 1개', { size: 13, fill: SOFT });
    g += arrow(158, 90, 158, 104, { color: SOFT, h: 9 }) + zy('cleave-1', 158, 106);
    g += arrow(140, 156, 112, 170, { color: SOFT, h: 9 }) + arrow(176, 156, 204, 170, { color: SOFT, h: 9 }) + zy('cleave-1', 102, 166, 42) + zy('cleave-1', 214, 166, 42);
    g += T(158, 195, '둘로 나뉨', { size: 13, fill: SOFT });
    g += arrow(102, 209, 102, 221, { color: SOFT, h: 8 }) + arrow(214, 209, 214, 221, { color: SOFT, h: 8 }) + kid(102, '아이 ①') + kid(214, '아이 ②');
    g += egg(414, 40) + sperm(456, 48) + egg(524, 40) + sperm(566, 48);
    g += arrow(434, 90, 428, 108, { color: SOFT, h: 9 }) + arrow(550, 90, 556, 108, { color: SOFT, h: 9 }) + zy('cleave-1', 428, 110) + zy('cleave-1', 556, 110);
    g += T(492, 140, '수정란 2개', { size: 13, fill: SOFT });
    g += arrow(428, 164, 428, 219, { color: SOFT, h: 10 }) + arrow(556, 164, 556, 219, { color: SOFT, h: 10 }) + kid(428, '아이 ①') + kid(556, '아이 ②');
    return svg(640, 270, g);
  },
  l4Symbols: () => {
    let g = '';
    const sq = (x, y, f = '#fff') => rect(x - 18, y - 18, 36, 36, f, INK, 2.2), ci = (x, y, f = '#fff') => circle(x, y, 18, f, INK, 2.2);
    g += sq(40, 40) + T(68, 47, '남자', { size: 17, anchor: 'start' }) + ci(150, 40) + T(178, 47, '여자', { size: 17, anchor: 'start' });
    g += sq(40, 108, '#4a4034') + ci(92, 108, '#4a4034') + T(120, 115, '조사하는 형질이 나타남', { size: 17, anchor: 'start' });
    g += sq(388, 40) + line(406, 40, 470, 40, { width: 2.2 }) + ci(488, 40) + T(520, 47, '부부', { size: 17, anchor: 'start' });
    g += sq(388, 108) + line(406, 108, 470, 108, { width: 2.2 }) + ci(488, 108) + path('M438 108v28M400 156v-20h76v20', { width: 2.2 }) + sq(400, 174) + ci(476, 174);
    g += T(520, 163, '자녀', { size: 17, anchor: 'start' });
    return svg(640, 200, g);
  },
  l4PedEx: () => {
    let g = pedigree([
      { n: 1, s: 'm', x: 170, y: 52, on: true }, { n: 2, s: 'f', x: 310, y: 52 },
      { n: 3, s: 'm', x: 170, y: 176 }, { n: 4, s: 'f', x: 310, y: 176, on: true },
    ], [[1, 2, [3, 4]]], { S: 46, fs: 18 });
    g += T(30, 58, '1세대', { size: 16, anchor: 'start', fill: SOFT }) + T(30, 182, '2세대', { size: 16, anchor: 'start', fill: SOFT });
    g += rect(382, 196, 20, 20, '#4a4034', INK, 1.6) + T(408, 212, '부착형', { size: 15, anchor: 'start' });
    g += rect(382, 164, 20, 20, '#fff', INK, 1.6) + T(408, 180, '분리형', { size: 15, anchor: 'start' });
    return svg(480, 240, g);
  },
  l4Abo: () => {
    let g = '';
    [['A', 'O', 'A형'], ['B', 'O', 'B형'], ['A', 'B', 'AB형'], ['O', 'O', 'O형']].forEach(([a, b, t], i) => {
      const cx = 80 + i * 160;
      g += chrom('LD', cx - 20, 40, 190) + chrom('LM', cx + 20, 40, 190);
      g += line(cx - 34, 74, cx + 34, 74, { stroke: SOFT, width: 1.4, dash: '4 3' });
      g += badge(cx - 52, 74, a, 19) + badge(cx + 52, 74, b, 19) + lead([cx - 24, 74], cx - 38, 74) + lead([cx + 24, 74], cx + 38, 74);
      g += T(cx, 260, `${a}${b}: ${t}`, { size: 19 });
      if (i) g += line(i * 160, 20, i * 160, 260, { stroke: '#d8cfba', width: 1.4 });
    });
    g += T(320, 20, '혈액형 유전자는 상동 염색체의 같은 자리에 있다', { size: 15, fill: SOFT });
    return svg(640, 280, g);
  },
  l4Spread: () => {
    let g = T(150, 24, '보조개', { size: 18 }) + T(470, 24, '키', { size: 18 });
    g += line(40, 240, 270, 240) + line(40, 240, 40, 50) + line(350, 240, 610, 240) + line(350, 240, 350, 50);
    g += rect(76, 130, 56, 110, '#b9d4bd', INK, 1.8) + rect(178, 90, 56, 150, '#e8d9b0', INK, 1.8) + T(104, 262, '있음', { size: 16 }) + T(206, 262, '없음', { size: 16 });
    const hs = [8, 20, 42, 78, 122, 156, 122, 78, 42, 20, 8];
    hs.forEach((h, i) => { g += rect(366 + i * 21, 240 - h, 21, h, '#e8d9b0', INK, 1.2); });
    g += path('M' + hs.map((h, i) => `${376.5 + i * 21} ${236 - h}`).join('L'), { stroke: RED, width: 2.2 });
    g += T(366, 262, '작다', { size: 16, anchor: 'start' }) + T(597, 262, '크다', { size: 16, anchor: 'end' });
    g += T(34, 44, '사람 수', { size: 14, anchor: 'start', fill: SOFT }) + T(344, 44, '사람 수', { size: 14, anchor: 'start', fill: SOFT });
    g += T(155, 290, '뚜렷하게 두 모습', { size: 16 }) + T(480, 290, '연속해서 이어지는 모습', { size: 16 });
    return svg(640, 300, g);
  },
  l4Sex: () => {
    let g = '';
    const X = 122, Y = 76, W = 114, H = 64;
    g += T(X + W, 24, '아버지 XY', { size: 21 }) + T(40, Y + H - 10, '어머니', { size: 22 }) + T(40, Y + H + 18, 'X′X', { size: 21 });
    g += rect(X, Y, W * 2, H * 2, '#fff', INK, 2) + line(X + W, Y, X + W, Y + H * 2) + line(X, Y + H, X + W * 2, Y + H);
    g += T(X + W * 0.5, 64, 'X', { size: 21 }) + T(X + W * 1.5, 64, 'Y', { size: 21 }) + T(X - 14, Y + H * 0.5 + 7, 'X′', { size: 21, anchor: 'end' }) + T(X - 14, Y + H * 1.5 + 7, 'X', { size: 21, anchor: 'end' });
    [['X′X', '딸(보인자)', 0, 0], ['X′Y', '아들(색맹)', 1, 0], ['XX', '딸', 0, 1], ['XY', '아들', 1, 1]].forEach(([t, s, i, j]) => {
      g += T(X + W * (i + 0.5), Y + H * j + 28, t, { size: 22 }) + T(X + W * (i + 0.5), Y + H * j + 54, s, { size: 21, fill: j === 0 ? RED : INK });
    });
    g += T(X + W, 232, '색맹 유전자 = X′', { size: 22, fill: SOFT });
    return svg(360, 240, g);
  },
  map: (o = {}) => {
    const red = o.answer ? RED : INK;
    const node = (x, y, w, h, s, fill = '#fff') => box(x, y, w, h, fill) + s.map((t, i) => T(x + w / 2, y + h / 2 + 4.6 + (i - (s.length - 1) / 2) * 15, t, { size: 13, halo: 0 })).join('');
    const key = (x, y, w, h, s, mark) => o.blank
      ? box(x, y, w, h, '#fff', RED) + T(x + 6, y + h / 2 + 5, mark, { size: 13, anchor: 'start', halo: 0 }) + (o.answer ? T(x + w / 2 + 8, y + h / 2 + 5, s, { size: 13, fill: RED, halo: 0 }) : '')
      : box(x, y, w, h, '#f7eed4') + T(x + w / 2, y + h / 2 + 5, s, { size: 13, halo: 0 });
    let g = '';
    // 세포분열과 생식
    g += node(6, 56, 86, 34, ['세포분열'], '#e3efe4');
    g += path('M92 73h14M106 30v86M106 30h16M106 116h16', { width: 1.8 });
    g += node(122, 13, 92, 34, ['체세포분열']) + key(122, 99, 92, 34, '감수 분열', '㉠');
    g += arrow(214, 30, 238, 30, { width: 1.8, h: 8 }) + node(240, 7, 150, 46, ['딸세포 2개', '염색체 수 그대로']);
    g += arrow(214, 116, 238, 116, { width: 1.8, h: 8 }) + node(240, 93, 124, 46, ['생식세포 4개', '염색체 수 절반']);
    g += arrow(364, 116, 392, 116, { width: 1.8, h: 8 }) + T(378, 104, '수정', { size: 12, halo: 0 });
    g += node(394, 99, 66, 34, ['수정란']) + arrow(460, 116, 488, 116, { width: 1.8, h: 8 }) + T(474, 104, '난할', { size: 12, halo: 0 });
    g += node(490, 99, 58, 34, ['배아']) + arrow(548, 116, 570, 116, { width: 1.8, h: 8 }) + node(572, 99, 62, 34, ['개체']);
    // 멘델과 사람의 유전
    g += node(6, 176, 106, 34, ['멘델의 원리'], '#e3efe4');
    g += path('M112 193h6V166h173v10M153 166v10M222 166v10', { width: 1.6 }) + node(124, 176, 58, 34, ['우열']) + key(188, 176, 68, 34, '분리', '㉡') + node(262, 176, 58, 34, ['독립']);
    g += node(328, 176, 94, 34, ['사람의 유전'], '#e3efe4') + path('M422 193h10M432 193v-27h174v12M476 166v12M541 166v12', { width: 1.6 });
    g += key(444, 176, 66, 34, '가계도', '㉢') + node(514, 176, 56, 34, ['쌍둥이']) + node(576, 176, 60, 34, ['혈액형']);
    g += arrow(188, 135, 188, 164, { color: SOFT, width: 1.8, h: 8 }) + T(195, 155, '유전 물질이 전해짐', { size: 12, anchor: 'start', fill: SOFT, halo: 0 });
    return svg(640, 225, g);
  },
};
