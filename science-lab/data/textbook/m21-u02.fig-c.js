// 개념 쪽·탐구·단원 정리·융합 읽기 그림과 개념 지도. 사물·장면은 3D 사진 위에 이름표를, 모형·단면·흐름은 SVG로.
import { C, svg, txt, fit, cover, map, bounds, quakes, volcanoes, r1, INK, GRN, RED, BLU, T, TS, TE, line, path, d, rect, box, dot, arrow, lead, tri, volcano, quake, rnd, mark } from './m21-u02.figkit.js';

// ── 01
const l1System = () => {
  const p = cover('system', 0, 0, 300, 208);
  const tag = (x, y, s) => { const w = s.length * 13 + 12; return box(x - w / 2, y - 12, w, 19, '#fff') + txt(x, y + 2, s, { size: 12.5, w: 800 }); };
  return svg(300, 210, p.g + tag(34, 18, '외권') + tag(150, 52, '기권') + tag(62, 190, '생물권') + tag(76, 108, '지권') + tag(250, 148, '수권'));
};
const l1Inter = () => {
  const P = [['volcano', '화산 분출', '지권 → 기권'], ['inter-wave', '파도가 절벽을 깎음', '수권 → 지권'], ['inter-plant', '식물이 산소를 내보냄', '생물권 → 기권']];
  let o = '';
  P.forEach(([n, a, b], i) => {
    const x = i * 163, p = cover(n, x, 0, 154, 116, { ay: n === 'volcano' ? 0.2 : 0.5 });
    o += p.g + txt(x + 77, 136, a, { size: 13, w: 700 }) + box(x + 22, 144, 110, 22, C.tint, C.line) + txt(x + 77, 160, b, { size: 13.5, w: 800, fill: GRN });
    if (i === 0) o += arrow(x + 100, 58, x + 126, 20, { c: RED, w: 3, halo: true });
    if (i === 1) o += arrow(x + 118, 80, x + 72, 74, { c: RED, w: 3, halo: true });
    if (i === 2) o += arrow(x + 62, 46, x + 118, 24, { c: RED, w: 3, halo: true }) + T(x + 128, 43, '산소', { size: 13, fill: RED });
  });
  return svg(480, 170, o);
};
// 지권 단면: 깊이 비율대로
const l1Layers = () => {
  const cx = 14, cy = 204, R = 192, rr = v => R * v / 6400;
  const q = (r, f, s = 'none', w = 0) => `<path d="M${cx} ${cy}L${cx} ${r1(cy - r)}A${r1(r)} ${r1(r)} 0 0 1 ${r1(cx + r)} ${cy}Z" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const A = 1.02, P = km => [cx + rr(km) * Math.cos(A), cy - rr(km) * Math.sin(A)];
  const names = [['지각', 6382, 22], ['맨틀(고체)', 4700, 70], ['외핵(액체)', 2300, 128], ['내핵(고체)', 700, 170]];
  let o = q(R, '#6b4a34') + q(R - 1.6, '#d9602a') + q(rr(3500), '#f5a32a', '#5a2710', 1) + q(rr(1300), '#ffe27a', '#5a2710', 1);
  names.forEach(([s, km, y]) => { const p = P(km); o += line(p[0], p[1], 206, y - 4, { c: '#fff', w: 2.6 }) + line(p[0], p[1], 206, y - 4, { w: 0.9 }) + dot(p[0], p[1], 2) + TS(209, y, s, { size: 12.5 }); });
  [[0, '0'], [2900, '2900'], [5100, '5100'], [6400, '6400 km']].forEach(([km, s]) => { const y = cy - R + rr(km); o += line(cx - 4, y, cx + 3, y, { w: 1.2 }) + TS(cx + 5, y + (km === 0 ? -1 : 4), km === 0 ? '지표 0' : s, { size: 10.8 }); });
  return svg(300, 210, o);
};
const i1Model = () => {
  const p = cover('compass-paper', 0, 0, 200, 142, { ax: 0.35 });
  return svg(200, 190, p.g + box(8, 150, 184, 36, C.tint, C.line) + txt(100, 165, '1 cm → 400 km', { size: 13, w: 800 }) + txt(100, 180, '반지름 6400 km → 16 cm', { size: 11.5, w: 700, fill: C.soft }));
};
// ── 02
const l2Minerals = () => {
  const L = [['feldspar', '장석'], ['quartz', '석영'], ['biotite', '흑운모'], ['amphibole', '각섬석'], ['pyroxene', '휘석'], ['olivine', '감람석']];
  let o = box(1, 1, 158, 128, '#fff', C.line) + box(163, 1, 316, 128, C.tint, C.line);
  L.forEach(([n, s], i) => { const x = i * 79.6 + 2; o += fit(n, x + 2, 8, 74, 82).g + txt(x + 39, 108, s, { size: 13.5, w: 800 }); });
  return svg(480, 130, o + txt(80, 123, '밝은색 광물', { size: 11.5, w: 700, fill: C.soft }) + txt(321, 123, '어두운색 광물', { size: 11.5, w: 700, fill: C.soft }));
};
const l2Streak = () => {
  const a = fit('streak-yellow', 0, 0, 260, 102), b = fit('streak-dark', 40, 144, 180, 94);
  const L = [['금', '노란색'], ['황동석', '녹흑색'], ['황철석', '검은색']], M = [['자철석', '검은색'], ['적철석', '적갈색']];
  let o = a.g + b.g;
  const two = (x, y, n, s) => txt(x, y, n, { size: 16, w: 800 }) + txt(x, y + 17, s, { size: 15, w: 600 });
  L.forEach(([n, s], i) => { o += two(a.at('min' + (i + 1))[0], 118, n, s); });
  M.forEach(([n, s], i) => { o += two(b.at('min' + (i + 1))[0], 254, n, s); });
  return svg(260, 276, o);
};
// 변성암: 변하기 전 암석 → 변한 뒤 암석
const l2Meta = () => {
  const one = (x, y, shot, name) => fit(shot, x, y, 70, 50).g + txt(x + 35, y + 65, name, { size: 13.5, w: 800 });
  const to = (x, y) => arrow(x, y, x + 24, y, { c: RED, w: 2.8 });
  const o = one(4, 0, 'shale', '이암') + to(84, 26) + one(118, 0, 'schist', '편암') + to(198, 26) + one(232, 0, 'gneiss', '편마암')
    + one(328, 0, 'granite', '화강암') + arrow(324, 26, 308, 26, { c: RED, w: 2.8 })
    + one(4, 80, 'limestone', '석회암') + to(84, 106) + one(118, 80, 'marble', '대리암') + one(232, 80, 'sandstone', '사암') + to(312, 106) + one(346, 80, 'quartzite', '규암');
  return svg(420, 150, o);
};
const l2Hard = () => {
  const p = fit('scratch', 6, 0, 188, 170);
  const s = p.at('scratch'), q = p.at('quartz'), c = p.at('calcite');
  return svg(200, 190, p.g + lead(150, 122, q) + T(160, 136, '석영', { size: 13 }) + lead(40, 40, s) + T(36, 34, '흠집', { size: 13 }) + lead(160, 172, c) + TS(150, 186, '방해석', { size: 13 }));
};
// 마그마가 식는 두 곳
export const magmaSection = (x, y, w, h) => {
  const X = v => r1(x + v * w), Y = v => r1(y + v * h);
  return rect(x, y, w, h * 0.34, '#cfe6f6') + d(`M${X(0)} ${Y(0.34)}L${X(0.3)} ${Y(0.34)}L${X(0.47)} ${Y(0.08)}L${X(0.55)} ${Y(0.08)}L${X(0.72)} ${Y(0.34)}L${X(1)} ${Y(0.34)}L${X(1)} ${Y(1)}L${X(0)} ${Y(1)}Z`, { fill: '#c9a878', c: '#5f4327' })
    + d(`M${X(0)} ${Y(0.55)}Q${X(0.5)} ${Y(0.51)} ${X(1)} ${Y(0.56)}L${X(1)} ${Y(1)}L${X(0)} ${Y(1)}Z`, { fill: '#a98a68', c: 'none' })
    + d(`M${X(0.28)} ${Y(0.9)}C${X(0.22)} ${Y(0.66)} ${X(0.45)} ${Y(0.66)} ${X(0.49)} ${Y(0.62)}L${X(0.5)} ${Y(0.1)}L${X(0.53)} ${Y(0.1)}L${X(0.54)} ${Y(0.62)}C${X(0.62)} ${Y(0.66)} ${X(0.82)} ${Y(0.7)} ${X(0.74)} ${Y(0.9)}C${X(0.6)} ${Y(1)} ${X(0.4)} ${Y(1)} ${X(0.28)} ${Y(0.9)}Z`, { fill: '#e8602a', c: '#8a2a0c' })
    + d(`M${X(0.515)} ${Y(0.09)}C${X(0.6)} ${Y(0.1)} ${X(0.66)} ${Y(0.3)} ${X(0.8)} ${Y(0.33)}`, { c: '#e8602a', w: 5 })
    + rect(x, y, w, h, 'none', `stroke="${C.line}"`);
};
const l2Igneous = () => {
  let o = magmaSection(0, 0, 190, 188) + T(95, 160, '마그마', { size: 13.5 }) + mark(160, 72, '가') + mark(166, 138, '나');
  o += txt(271, 14, '밝은색', { size: 13, w: 800 }) + txt(397, 14, '어두운색', { size: 13, w: 800 });
  const Z = [['zoom-rhyolite', '유문암', 0, 0], ['zoom-basalt', '현무암', 1, 0], ['zoom-granite', '화강암', 0, 1], ['zoom-gabbro', '반려암', 1, 1]];
  Z.forEach(([n, s, i, j]) => { const x = 234 + i * 126, y = 20 + j * 86; o += fit(n, x, y, 66, 66).g + txt(x + 33, y + 79, s, { size: 12.5, w: 700 }); });
  o += TS(194, 42, '(가)', { size: 12 }) + TS(194, 56, '지표 쪽', { size: 11 }) + TS(194, 70, '화산암', { size: 11.5, fill: RED }) + TS(194, 130, '(나)', { size: 12 }) + TS(194, 144, '깊은 곳', { size: 11 }) + TS(194, 158, '심성암', { size: 11.5, fill: RED });
  return svg(480, 190, o);
};
const grains = (x, y, w, h, n, r, seed, fill) => Array.from({ length: n }, (_, i) => `<ellipse cx="${r1(x + 4 + (w - 8) * rnd(seed + i))}" cy="${r1(y + 3 + (h - 6) * rnd(seed + i + 50))}" rx="${r}" ry="${r1(r * 0.7)}" fill="${fill}" stroke="#5a4a36" stroke-width=".6"/>`).join('');
const shell = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 8C-13 4 -11 -8 0 -8C11 -8 13 4 0 8Z" fill="#f4ecd8" stroke="#5a4a36" stroke-width="1"/>${[-6, -2, 2, 6].map(v => `<path d="M0 8L${v} -6" stroke="#5a4a36" stroke-width=".7"/>`).join('')}</g>`;
const l2Sediment = () => {
  let o = '';
  const stage = (i, name, body) => { const x = i * 171; o += body(x) + rect(x, 0, 138, 100, 'none', `stroke="${C.line}"`) + txt(x + 69, 120, name, { size: 13.5, w: 800 }); };
  stage(0, '① 쌓인다', x => rect(x, 0, 138, 100, '#cfe8f7') + rect(x, 66, 138, 34, '#d9bd86') + grains(x, 68, 138, 28, 40, 3.2, 3, '#b89258') + grains(x, 14, 138, 46, 16, 2.4, 9, '#b89258') + [30, 74, 112].map(v => arrow(x + v, 30, x + v, 54, { c: BLU })).join(''));
  stage(1, '② 눌려 다져진다', x => rect(x, 0, 138, 100, '#cfe8f7') + rect(x, 30, 138, 26, '#d9bd86') + grains(x, 31, 138, 24, 34, 3.2, 21, '#b89258') + rect(x, 56, 138, 22, '#b98a5c') + grains(x, 57, 138, 20, 50, 2.6, 41, '#8f6a43') + rect(x, 78, 138, 22, '#9c8a7a') + grains(x, 79, 138, 20, 50, 1.6, 77, '#77685b') + shell(x + 96, 68) + [28, 69, 110].map(v => arrow(x + v, 6, x + v, 27, { c: INK, w: 2.4 })).join(''));
  stage(2, '③ 굳어 퇴적암이 된다', x => rect(x, 0, 138, 100, '#e8dcc0') + rect(x, 24, 138, 26, '#c9a76c') + grains(x, 25, 138, 24, 60, 3.4, 121, '#a8824a') + rect(x, 50, 138, 24, '#a9764c') + grains(x, 51, 138, 22, 60, 3, 141, '#8a5d38') + rect(x, 74, 138, 26, '#85766a') + grains(x, 75, 138, 24, 60, 1.8, 177, '#6c5f55') + shell(x + 96, 63, 0.9) + line(x, 24, x + 138, 24) + line(x, 50, x + 138, 50) + line(x, 74, x + 138, 74));
  o += arrow(142, 50, 166, 50, { c: GRN, w: 3 }) + arrow(313, 50, 337, 50, { c: GRN, w: 3 });
  return svg(480, 126, o);
};
const l2Cycle = () => {
  const node = (x, y, shot, name) => box(x, y, 122, 68) + (shot ? fit(shot, x + 6, y + 3, 110, 44).g : '') + txt(x + 61, y + 62, name, { size: 13.5, w: 800 });
  const arr = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { c: GRN, w: 2.6 });
  let o = node(8, 6, 'granite', '화성암') + node(350, 6, 'sandstone-bed', '퇴적암') + node(350, 184, 'gneiss', '변성암') + node(8, 184, 'volcano', '마그마');
  o += box(188, 14, 104, 44, C.tint) + txt(240, 41, '퇴적물', { size: 13.5, w: 800 });
  o += arr(132, 36, 186, 36) + T(159, 13, '풍화·침식', { size: 11 }) + T(159, 28, '운반', { size: 11 });
  o += arr(294, 36, 348, 36) + T(321, 13, '다져지고', { size: 11 }) + T(321, 28, '굳음', { size: 11 });
  o += arr(396, 76, 396, 182) + T(400, 134, '열·압력', { size: 12, anchor: 'start' });
  o += arr(348, 218, 132, 218) + T(240, 237, '녹음', { size: 12 });
  o += arr(70, 182, 70, 76) + T(74, 134, '식음', { size: 12, anchor: 'start' });
  o += arr(132, 70, 348, 196) + T(252, 120, '열·압력', { size: 12, anchor: 'start' });
  o += arr(348, 70, 294, 58) + T(300, 84, '풍화·침식', { size: 11 });
  return svg(480, 256, o);
};
const i2Tools = () => {
  const p = fit('i2-tools', 0, 22, 200, 130);
  const L = [['hcl', '묽은 염산', 34, 14], ['magnet', '자석', 110, 14], ['loupe', '돋보기', 172, 40], ['plate', '조흔판', 34, 172], ['clips', '클립', 104, 172], ['minerals', '광물', 172, 150]];
  return svg(200, 180, p.g + L.map(([k, s, x, y]) => lead(x, y < 90 ? y + 4 : y - 12, p.at(k)) + T(x, y, s, { size: 12.5 })).join(''));
};
// ── 03
const l3Freeze = () => {
  const L = [['freeze-1', '틈에 물이 스며든다'], ['freeze-2', '얼면 부피가 늘어난다'], ['freeze-3', '되풀이되면 틈이 벌어진다'], ['root-rock', '뿌리가 틈을 넓힌다']];
  return svg(480, 140, L.map(([n, s], i) => { const x = i * 121; return fit(n, x, 0, 115, 112).g + txt(x + 58, 132, s, { size: 11.5, w: 700 }); }).join('') + [117, 238].map(x => arrow(x - 6, 56, x + 10, 56, { c: GRN, w: 2.6 })).join('') + line(360, 8, 360, 134, { c: C.line, dash: '4 3' }));
};
const l3Cave = () => {
  const p = fit('cave', 40, 0, 270, 178);
  const L = [['crack', '빗물·지하수', 8, 34, 'start'], ['cavity', '녹아 생긴 빈 공간', 376, 92, 'end'], ['stalactite', '종유석', 372, 58, 'end'], ['stalagmite', '석순', 8, 150, 'start']];
  return svg(380, 180, p.g + L.map(([k, s, x, y, an]) => { const q = p.at(k); const x1 = an === 'start' ? x + 40 : x - (s.length > 5 ? 74 : 40); return lead(x1, y + 4, q) + (an === 'start' ? TS(x - 6, y, s, { size: 12 }) : TE(x + 4, y, s, { size: 12 })); }).join(''));
};
const iso = (x, y, s, n) => {
  const u = s / n, dx = 0.5, dy = 0.3; let o = d(`M${x} ${y}h${s}v${s}h${-s}Z`, { fill: '#c9bba6' }) + d(`M${x} ${y}l${s * dx} ${-s * dy}h${s}l${-s * dx} ${s * dy}Z`, { fill: '#e4d9c6' }) + d(`M${x + s} ${y}l${s * dx} ${-s * dy}v${s}l${-s * dx} ${s * dy}Z`, { fill: '#a99a84' });
  for (let i = 1; i < n; i++) o += line(x + i * u, y, x + i * u, y + s) + line(x, y + i * u, x + s, y + i * u) + line(x + i * u, y, x + i * u + s * dx, y - s * dy) + line(x + s, y + i * u, x + s + s * dx, y + i * u - s * dy) + line(x + s + i * u * dx, y - i * u * dy, x + s + i * u * dx, y - i * u * dy + s) + line(x + i * u * dx, y - i * u * dy, x + s + i * u * dx, y - i * u * dy);
  return o;
};
const l3Cube = () => svg(420, 140, iso(12, 34, 70, 1) + iso(160, 34, 70, 2) + iso(308, 34, 70, 4)
  + arrow(122, 62, 152, 62, { c: GRN, w: 2.8 }) + arrow(270, 62, 300, 62, { c: GRN, w: 2.8 })
  + [[64, '8 cm 조각 1개'], [212, '4 cm 조각 8개'], [360, '2 cm 조각 64개']].map(([x, s]) => txt(x, 130, s, { size: 13, w: 800 })).join(''));
const l3Soil = () => {
  const p = fit('soil', 2, 6, 180, 188);
  const L = [['topsoil', '겉흙', 0.16], ['subsoil', '속흙', 0.42], ['parent', '모질물', 0.65], ['bedrock', '기반암', 0.88]];
  return svg(260, 200, p.g + L.map(([k, s]) => { const q = p.at(k); return lead(204, q[1], q) + TS(207, q[1] + 5, s, { size: 13.5 }); }).join(''));
};
const i4Egg = () => {
  const p = fit('egg-vinegar', 0, 4, 200, 124);
  return svg(200, 160, p.g + T(p.at('whole')[0], 146, '큰 조각', { size: 13 }) + T(p.at('crushed')[0], 146, '잘게 부순 것', { size: 13 }));
};
// ── 04
const l4Pangaea = () => {
  const L = [['globe-pangaea', '하나로 모인 대륙(판게아)'], ['globe-split', '갈라지기 시작'], ['globe-now', '현재']];
  return svg(480, 172, L.map(([n, s], i) => { const x = i * 170; return fit(n, x, 0, 140, 140).g + txt(x + 70, 164, s, { size: 12.5, w: 800 }); }).join('') + arrow(142, 70, 168, 70, { c: GRN, w: 3 }) + arrow(312, 70, 338, 70, { c: GRN, w: 3 }));
};
const l4Plate = () => {
  const o = rect(0, 0, 420, 52, '#cfe6f6') + d('M0 52H130L170 30L200 46L226 22L262 52H420V70H0Z', { fill: '#b98f62', c: '#5f4327' }) + rect(0, 70, 300, 46, '#8d7a68') + rect(0, 116, 300, 54, '#d9702f') + rect(300, 70, 120, 46, '#8d7a68') + rect(300, 116, 120, 54, '#d9702f')
    + line(0, 70, 300, 70, { c: '#3b2a18', dash: '6 3' }) + line(0, 116, 420, 116, { c: '#3b1606', w: 2.4 });
  return svg(420, 170, o + T(70, 66, '지각', { size: 13.5 }) + T(70, 98, '맨틀의 윗부분', { size: 13.5 }) + T(100, 148, '그 아래 맨틀(조금씩 흐르듯 움직임)', { size: 12.5 })
    + d('M306 56h10v58h-10', { c: INK, w: 1.8 }) + TS(322, 82, '판', { size: 17 }) + TS(322, 100, '약 100 km', { size: 12.5 })
    + arrow(130, 14, 210, 14, { c: RED, w: 3, halo: true }) + TS(216, 19, '판의 이동', { size: 12.5, fill: RED }) + arrow(230, 158, 300, 158, { c: '#fff', w: 2.6 }));
};
const l4Map = () => {
  const m = map('world-base', 0, 0, 480), b = [0, 0, 480, m.h];
  const N = [['유라시아판', 75, 58], ['태평양판', 200, 8], ['북아메리카판', 258, 52], ['남아메리카판', 312, -18], ['아프리카판', 15, 5], ['인도-오스트레일리아판', 108, -28], ['남극판', 90, -63]];
  const k = m.P(127.5, 36.5);
  return svg(480, m.h, m.g + bounds(m, b) + N.map(([s, lo, la]) => { const [x, y] = m.P(lo, la); return T(x, y, s, { size: 11.5 }); }).join('') + dot(k[0], k[1], 4.6, '#fff') + dot(k[0], k[1], 3, BLU) + T(k[0] + 7, k[1] - 6, '우리나라', { size: 11.5, fill: BLU, anchor: 'start' }));
};
const l4Quake = () => {
  const a = map('world-base', 0, 18, 236), b = map('world-base', 244, 18, 236);
  return svg(480, a.h + 20, a.g + b.g + quakes(a, [0, 18, 236, a.h], { r: 1.4 }) + volcanoes(b, [244, 18, 236, b.h], { r: 3.2 }) + txt(118, 12, '지진(점)', { size: 13, w: 800 }) + txt(362, 12, '화산(세모)', { size: 13, w: 800 }));
};
const i5Layers = () => {
  let o = '';
  [['지진', 'q'], ['화산', 'v'], ['판의 경계', 'b']].forEach(([s, k], i) => { const x = 4 + i * 16, y = 4 + i * 50, m = map('world-base', x, y, 130), box_ = [x, y, 130, m.h]; o += m.g + (k === 'q' ? quakes(m, box_, { r: 1 }) : k === 'v' ? volcanoes(m, box_, { r: 2.4 }) : bounds(m, box_, { w: 1.1 })) + TS(x + 137, y + 34, s, { size: 12.5 }); });
  return svg(220, 160, o);
};
const i5Result = () => {
  const m = map('world-base', 0, 0, 300, { lon: [95, 195], lat: [50, 22] });
  const P = [[124, 22.5], [129, 27], [133, 31.5], [138.5, 34], [142.5, 36.5], [144, 40], [146, 43], [152, 46.5], [159, 51]];
  let o = '';
  const seg = (i, t) => [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t];
  for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 9; j++) { const [a, b] = seg(i, j / 9), [x, y] = m.P(a + (rnd(i * 20 + j) - 0.5) * 2.6, b + (rnd(i * 20 + j + 7) - 0.5) * 2); if (x > 3 && x < 297 && y > 3 && y < m.h - 3) o += quake(x, y); }
  o += path(P.map(p => m.P(...p)).filter(([x, y]) => y > 0 && y < m.h), { c: INK, w: 1.3, dash: '6 3' });
  // 화산은 판의 경계에서 대륙 쪽으로 떨어진 땅 위(일본·쿠릴의 실제 화산 위치)
  [[130.66, 31.6], [131.1, 32.9], [138.73, 35.4], [138.5, 36.4], [140.1, 37.6], [141, 39.85], [142.7, 43.4], [147.9, 45.1]].forEach(([a, b]) => { const [x, y] = m.P(a, b); if (y > 7 && y < m.h - 7) o += volcano(x, y, 4.2); });
  return svg(300, m.h, m.g + o);
};
// ── 마무리
const steamWeg = () => {
  const a = fit('globe-pangaea', 14, 0, 150, 150), b = fit('globe-now', 256, 0, 150, 150);
  return svg(420, 172, a.g + b.g + arrow(178, 75, 244, 75, { c: GRN, w: 3.4 }) + T(211, 62, '갈라져 이동', { size: 12.5 }) + txt(89, 168, '하나의 대륙', { size: 13.5, w: 800 }) + txt(331, 168, '지금의 대륙', { size: 13.5, w: 800 }));
};
const sumLayers = () => {
  const p = fit('earth-cut', 0, 4, 160, 172);
  return svg(220, 180, p.g + [['crust', '지각', 34], ['mantle', '맨틀', 66], ['outer', '외핵', 118], ['inner', '내핵', 150]].map(([k, s, y]) => lead(180, y - 4, p.at(k)) + TS(183, y, s, { size: 13.5 })).join(''));
};
const sumPlate = () => svg(220, 150, rect(0, 0, 220, 150, '#cfe6f6', 'rx="6"') + d('M0 44H40L76 22L100 40L124 20L156 44H220V150H0Z', { fill: '#b98f62', c: '#5f4327' }) + rect(0, 64, 220, 44, '#8d7a68') + rect(0, 108, 220, 42, '#d9702f') + line(0, 108, 220, 108, { c: '#3b1606', w: 2.6 })
  + T(62, 59, '지각', { size: 14 }) + T(80, 92, '맨틀의 윗부분', { size: 14 }) + T(100, 135, '그 아래 맨틀', { size: 14 }) + d('M172 30h10v76h-10', { c: INK, w: 1.8 }) + TS(190, 74, '판', { size: 18 }));
const mapFig = (o = {}) => {
  const blank = o.blank, ans = o.answer;
  const node = (x, y, w, s, fill = '#fff', col = INK) => box(x, y, w, 26, fill, GRN) + txt(x + w / 2, y + 17.5, s, { size: 12.5, w: 700, fill: col });
  const B = (x, y, w, m, word) => blank ? node(x, y, w, ans ? `${m} ${word}` : m, '#fff', ans ? RED : INK) : node(x, y, w, word);
  const h = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: GRN, w: 1.5 });
  return svg(480, 202,
    node(196, 4, 88, '지구계', C.tint) + h(240, 30, 240, 42) + h(100, 42, 380, 42) + [100, 240, 380].map(x => h(x, 42, x, 52)).join('')
    + node(56, 52, 88, '지권', C.tint) + node(196, 52, 88, '수권·기권') + node(324, 52, 112, '생물권·외권')
    + h(100, 78, 100, 90) + h(32, 90, 320, 90) + [32, 92, 152, 212, 320].map(x => h(x, 90, x, 100)).join('')
    + node(6, 100, 52, '지각') + node(66, 100, 52, '맨틀') + B(126, 100, 52, '㉠', '외핵') + node(186, 100, 52, '내핵') + node(284, 100, 72, '암석', C.tint)
    + h(320, 126, 320, 136) + h(246, 136, 438, 136) + [246, 312, 378, 438].map(x => h(x, 136, x, 144)).join('')
    + node(218, 144, 56, '화성암') + node(284, 144, 56, '퇴적암') + B(350, 144, 56, '㉡', '변성암') + node(416, 144, 44, '광물')
    + node(6, 144, 52, '풍화', C.tint) + arrow(60, 157, 90, 157, { c: GRN }) + node(92, 144, 52, '토양')
    + node(6, 174, 100, '대륙 이동', C.tint) + arrow(108, 187, 150, 187, { c: GRN }) + B(152, 174, 60, '㉢', '판') + arrow(214, 187, 268, 187, { c: GRN }) + node(270, 174, 140, '화산대·지진대'));
};
export const FIGC = { l1System, l1Inter, l1Layers, i1Model, l2Minerals, l2Streak, l2Meta, l2Hard, l2Igneous, l2Sediment, l2Cycle, i2Tools, l3Freeze, l3Cave, l3Cube, l3Soil, i4Egg, l4Pangaea, l4Plate, l4Map, l4Quake, i5Layers, i5Result, steamWeg, sumLayers, sumPlate, map: mapFig };
