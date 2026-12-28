// 생명과학 2단원 개념·탐구·정리 그림
import { C, svg, SHOTS, put, imgW, leads, r1, fitQ, RED, BLUE, GRN, T, TS, TE, P, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, person, AP, smooth, node, inhibit, elbow, mk, neuron } from './bio-u02.fig-lib.js';

const SOFT = C.soft, PUR = '#7b4aa8', ORG = '#c9731e';

// ── 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['신경 신호', '#e6f1ea', '#2e7d52', ['휴지·활동 전위', ['말이집 신경은', '도약 전도', '㉠'], '시냅스: 화학 물질', '약물의 영향']],
    ['신경계', '#e8eefb', '#2f5fb0', ['중추: 뇌·척수', ['항상성의 중추는', '시상 하부', '㉡'], '반사궁', '교감·부교감']],
    ['항상성', '#fbeedd', '#a85d16', ['신경+호르몬', ['결과가 원인을 억제', '음성 피드백', '㉢'], '혈당·체온', 'ADH와 삼투압']],
    ['방어와 백신', '#f2e8f6', '#7b4a9a', ['선천 면역', ['다시 온 항원을', '기억 세포', '㉣'], '항체·혈액형', '백신으로 예방']],
  ];
  const w = 108, gap = 16;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 198, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 13.5, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 6, y, w - 12, 40, { fill: '#fff', c, sw: 1, rx: 7 }) + P(cx, y + 15, pre, { size: 11.5, w: 600 });
        if (blank) o += box(cx - 40, y + 20, 80, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + P(cx, y + 33, answer ? word : mark, { size: 12, fill: answer ? RED : SOFT });
        else o += P(cx, y + 33, word, { size: 12.5, fill: c });
        y += 44;
      } else { o += box(x + 6, y, w - 12, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + P(cx, y + 22, it, { size: 11.5 }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: SOFT, w: 2.4, head: 7 });
  });
  return svg(480, 202, o);
}

// ── 1. 신경 신호
const l1Neuron = () => {
  const g = imgW('neuron', 20, 34, 440);
  let o = g.g + leads(g, [['dendrite', 40, 20, '가지 돌기'], ['soma', 62, 224, '신경 세포체'], ['nucleus', 150, 24, '핵'], ['axon', 190, 222, '축삭 돌기'], ['myelin', 318, 30, '말이집'], ['node', 240, 30, '랑비에 결절'], ['terminal', 440, 222, '축삭 말단']]);
  return svg(480, 236, o);
};
const l1Three = () => {
  const g = imgW('chain', 6, 34, 468);
  let o = g.g + leads(g, [['skin', 34, 176, '피부(감각기)'], ['sensory', 120, 40, '감각 뉴런'], ['inter', 232, 176, '연합 뉴런'], ['motor', 320, 40, '운동 뉴런'], ['muscle', 432, 176, '근육(반응기)']]);
  o += T(250, 22, '척수(중추)', { size: 12, fill: SOFT });
  o += A(70, 196, 206, 196, { c: RED, w: 2 }) + T(138, 212, '자극의 정보', { size: 12, fill: RED }) + A(262, 196, 398, 196, { c: BLUE, w: 2 }) + T(330, 212, '명령', { size: 12, fill: BLUE });
  return svg(480, 220, o);
};
const l1Membrane = () => {
  const y = 96, h = 40;
  let o = box(2, 2, 476, 206, { fill: '#f6fbfd', c: C.line, rx: 10 }) + rect(3, y + h, 474, 209 - y - h - 4, '#fff6ea');
  for (let x = 8; x < 472; x += 12) o += circ(x, y + 5, 5, '#e8b56a') + circ(x, y + h - 5, 5, '#e8b56a') + line(x, y + 10, x, y + h - 10, { c: '#d9a457', w: 1.4 });
  const prot = (x, fill) => box(x - 26, y - 8, 22, h + 16, { fill, c: C.ink, sw: 1.2, rx: 8 }) + box(x + 4, y - 8, 22, h + 16, { fill, c: C.ink, sw: 1.2, rx: 8 });
  // Na+-K+ 펌프
  o += box(70, y - 10, 70, h + 20, { fill: '#c7b2e2', c: C.ink, sw: 1.2, rx: 14 }) + P(105, y + h / 2 + 4.5, '펌프', { size: 12.5 });
  o += A(90, y + h + 26, 90, y - 28, { c: RED, w: 2.6 }) + A(122, y - 26, 122, y + h + 28, { c: BLUE, w: 2.6 });
  o += T(82, y - 34, '3Na⁺', { size: 12.5, fill: RED }) + T(134, y + h + 44, '2K⁺', { size: 12.5, fill: BLUE }) + T(162, y + h + 20, 'ATP 사용', { size: 11.5, fill: SOFT });
  // K+ 통로(일부 열림)
  o += prot(258, '#a9d3b7') + A(258, y + h + 22, 258, y - 22, { c: BLUE, w: 2.4 }) + T(258, y - 28, 'K⁺', { size: 12.5, fill: BLUE }) + T(258, y + h + 52, 'K⁺ 통로(열림)', { size: 11.5 });
  // Na+ 통로(닫힘)
  o += prot(380, '#f0b6a8') + rect(370, y + 6, 20, 14, '#c2452d', 'rx="3"') + T(380, y + h + 52, 'Na⁺ 통로(닫힘)', { size: 11.5 });
  o += TS(12, 24, '세포 밖  Na⁺ 많음', { size: 12.5 }) + TS(12, 200, '세포 안  K⁺ 많음', { size: 12.5 });
  [180, 320, 440].forEach(x => { o += T(x, y - 14, '＋ ＋', { size: 14, fill: RED }) + T(x, y + h + 22, '− −', { size: 14, fill: BLUE }); });
  const ions = [[180, 40, 'Na⁺', RED], [218, 60, 'Na⁺', RED], [318, 30, 'Na⁺', RED], [430, 44, 'Na⁺', RED], [340, 56, 'Na⁺', RED], [455, 70, 'Na⁺', RED], [200, 182, 'K⁺', BLUE], [306, 190, 'K⁺', BLUE], [420, 180, 'K⁺', BLUE], [455, 196, 'K⁺', BLUE], [30, 170, 'K⁺', BLUE]];
  for (const [x, yy, t, c] of ions) o += circ(x, yy - 4, 11, '#fff', `stroke="${c}" stroke-width="1.2"`) + P(x, yy, t, { size: 10.5, fill: c });
  return svg(480, 210, o);
};
export const apAxes = (x0, y0, w, h, { xm = 4, xticks = [1, 2, 3, 4], yticks = [-80, -70, -55, 0, 30], xname = '시간(ms)', yname = '막전위(mV)' } = {}) => {
  const X = v => x0 + v / xm * w, Y = v => y0 - (v + 90) / 130 * h;
  // −70과 −80 눈금 글자는 가까우면 위아래로 벌린다
  const gap = Math.max(0, 14 - (Y(-80) - Y(-70))) / 2, nudge = v => v === -70 ? -gap : v === -80 ? gap : 0;
  let o = '';
  for (const v of yticks) o += line(x0, Y(v), x0 + w, Y(v), { c: '#e0d8c6', w: 0.9 }) + TE(x0 - 7, Y(v) + 4.5 + nudge(v), v > 0 ? '+' + v : String(v).replace('-', '−'), { size: 12, w: 600 });
  for (const v of xticks) o += line(X(v), y0, X(v), y0 + 4, { w: 1.1 }) + T(X(v), y0 + 17, v, { size: 12, w: 600 });
  o += T(X(0), y0 + 17, '0', { size: 12, w: 600 });
  o += A(x0, y0, x0 + w + 16, y0, { w: 1.4, head: 8 }) + A(x0, y0, x0, y0 - h - 14, { w: 1.4, head: 8 });
  o += TE(x0 + w + 16, y0 + 32, xname, { size: 12 }) + TS(x0 - 34, y0 - h - 22, yname, { size: 12 });
  return { g: o, X, Y };
};
const curveOf = (G, t0 = 0.6, o = {}) => smooth([[G.X(0), G.Y(-70)], ...AP.map(([t, v]) => [G.X(t + t0), G.Y(v)]), [G.X(4), G.Y(-70)]], o);
const l1AP = () => {
  const G = apAxes(60, 220, 370, 170);
  let o = G.g + line(60, G.Y(-55), 430, G.Y(-55), { c: ORG, w: 1.4, dash: '6 4' }) + TS(336, G.Y(-55) - 5, '역치', { size: 12.5, fill: ORG });
  o += curveOf(G);
  const lab = (t, v, x, y, s) => line(G.X(t), G.Y(v), x, y, { c: SOFT, w: 1 }) + dot(G.X(t), G.Y(v), 2.6) + T(x, y - 3, s, { size: 12.5 });
  o += lab(0.25, -70, 84, 196, '분극') + lab(1.36, -5, 128, 74, '탈분극') + lab(2.08, -20, 312, 74, '재분극') + lab(2.62, -79, 372, 205, '과분극') + lab(1.6, 30, 250, 40, '활동 전위의 정점');
  return svg(480, 256, o);
};
const l1Freq = () => {
  const panel = (x, name, stim, n) => {
    let o = box(x, 2, 150, 160, { fill: '#fcfbf7', c: C.line }) + T(x + 75, 20, name, { size: 12.5, halo: '' });
    o += TS(x + 8, 40, '자극', { size: 11.5, fill: SOFT }) + line(x + 10, 62, x + 30, 62, { w: 1.6 }) + line(x + 30, 62, x + 30, 62 - stim, { c: RED, w: 1.6 }) + line(x + 30, 62 - stim, x + 130, 62 - stim, { c: RED, w: 1.6 }) + line(x + 130, 62 - stim, x + 130, 62, { c: RED, w: 1.6 }) + line(x + 130, 62, x + 140, 62, { w: 1.6 });
    o += TS(x + 8, 82, '막전위', { size: 11.5, fill: SOFT }) + line(x + 10, 140, x + 140, 140, { c: SOFT, w: 1, dash: '3 3' }) + TE(x + 144, 154, '−70 mV', { size: 10.5, fill: SOFT });
    let d = `M${x + 10} 140`;
    if (!n) d += `L${x + 32} 140Q${x + 48} 124 ${x + 70} 140L${x + 140} 140`;
    else { for (let i = 0; i < n; i++) { const a = x + 32 + i * (98 / n); d += `L${a} 140L${a + 5} 92L${a + 9} 146L${a + 13} 140`; } d += `L${x + 140} 140`; }
    return o + path(d, { c: BLUE, w: 2 });
  };
  return svg(480, 166, panel(2, '역치보다 약한 자극', 10, 0) + panel(165, '약한 자극(역치 이상)', 18, 2) + panel(328, '강한 자극', 30, 5));
};
const axonTube = (x, y, w, h, fill = '#fbeccb') => box(x, y, w, h, { fill, c: '#b7955c', sw: 1.4, rx: h / 2 });
const l1Prop = () => {
  let o = '';
  const row = (y, at, t) => {
    let s = TS(4, y - 18, t, { size: 12.5 }) + axonTube(30, y, 420, 36);
    s += rect(30 + at * 420 / 5, y + 1, 84, 34, '#f7c7bd', 'opacity=".85"');
    for (let i = 0; i < 5; i++) { const cx = 30 + 42 + i * 84, act = i === at; s += T(cx, y - 4, act ? '− − −' : '＋ ＋ ＋', { size: 13, fill: act ? BLUE : RED }) + T(cx, y + 23, act ? '＋ ＋ ＋' : '− − −', { size: 13, fill: act ? RED : BLUE }); }
    return s;
  };
  o += row(34, 2, '① 가운데를 자극하면 그 부위가 탈분극한다');
  o += A(192, 78, 160, 78, { c: ORG, w: 2 }) + A(286, 78, 318, 78, { c: ORG, w: 2 }) + T(240, 96, '국소 전류가 양쪽으로', { size: 12, fill: ORG });
  o += TS(4, 118, '② 이웃 부위가 탈분극하고, 처음 부위는 재분극한다', { size: 12.5 }) + axonTube(30, 136, 420, 36);
  o += rect(114, 137, 84, 34, '#f7c7bd', 'opacity=".85"') + rect(282, 137, 84, 34, '#f7c7bd', 'opacity=".85"') + rect(198, 137, 84, 34, '#d6e4f5', 'opacity=".9"');
  for (let i = 0; i < 5; i++) { const cx = 72 + i * 84, act = i === 1 || i === 3; o += T(cx, 132, act ? '− − −' : '＋ ＋ ＋', { size: 13, fill: act ? BLUE : RED }) + T(cx, 159, act ? '＋ ＋ ＋' : '− − −', { size: 13, fill: act ? RED : BLUE }); }
  o += A(112, 190, 60, 190, { c: RED, w: 2.4 }) + A(368, 190, 420, 190, { c: RED, w: 2.4 }) + T(240, 194, '활동 전위의 이동', { size: 12, fill: RED });
  return svg(480, 204, o);
};
const l1Salta = () => {
  let o = TS(4, 18, '말이집 신경(도약 전도)', { size: 12.5 }) + axonTube(10, 52, 460, 16);
  const nodes = [70, 160, 250, 340, 430];
  for (let i = 0; i < 5; i++) { const x = i ? nodes[i - 1] + 6 : 10, w = nodes[i] - 6 - x; o += box(x, 44, w, 32, { fill: '#f7ecd0', c: '#b7955c', rx: 14 }); }
  o += box(436, 44, 34, 32, { fill: '#f7ecd0', c: '#b7955c', rx: 14 });
  for (let i = 0; i < 4; i++) o += Q(nodes[i], 40, (nodes[i] + nodes[i + 1]) / 2, 10, nodes[i + 1], 40, { c: RED, w: 2.2 });
  o += T(160, 94, '랑비에 결절', { size: 12 }) + line(160, 84, 160, 70, { c: SOFT, w: 1 }) + T(292, 64, '말이집', { size: 12, halo: '' });
  o += TS(4, 122, '민말이집 신경', { size: 12.5 }) + axonTube(10, 148, 460, 24);
  for (let i = 0; i < 11; i++) o += Q(30 + i * 40, 144, 50 + i * 40, 124, 70 + i * 40, 144, { c: BLUE, w: 1.8, head: 6 });
  return svg(480, 180, o);
};
const l1Synapse = () => {
  const g = imgW('synapse', 130, 6, 224);
  let o = g.g + leads(g, [['terminal', 70, 100, '축삭 말단'], ['mito', 70, 54, '미토콘드리아'], ['release', 62, 164, '소포가 막과|합쳐짐'], ['post', 62, 236, '시냅스 이후|뉴런'], ['vesicle', 420, 104, '시냅스 소포'], ['nt', 424, 164, '신경 전달|물질'], ['cleft', 418, 200, '시냅스 틈'], ['receptor', 424, 232, '수용체']]);
  o += A(400, 24, 400, 74, { c: RED, w: 3 }) + TS(408, 52, '흥분 전달', { size: 12, fill: RED });
  return svg(480, 260, o);
};
const i1Sites = () => {
  let o = box(70, 6, 160, 90, { fill: '#fbe0b0', c: '#c98a2f', rx: 26 }) + T(150, 24, '시냅스 이전 뉴런', { size: 12 });
  for (const [x, y] of [[112, 46], [150, 56], [188, 44]]) o += circ(x, y, 12, '#fff', `stroke="#c98a2f" stroke-width="1.4"`) + [-4, 3, 0].map((d, i) => dot(x + d, y + (i - 1) * 4, 2.2, PUR)).join('');
  o += box(70, 132, 160, 46, { fill: '#cfe9dc', c: '#4e9a77', rx: 16 }) + T(150, 171, '시냅스 이후 뉴런', { size: 12 });
  for (const x of [110, 150, 190]) o += path(`M${x - 9} 128v10h18v-10`, { c: BLUE, w: 3 });
  for (let i = 0; i < 12; i++) o += dot(100 + i * 9 + (i % 3) * 3, 108 + (i % 4) * 5, 2.6, PUR);
  o += A(150, 70, 150, 100, { c: PUR, w: 2.4 }) + mk(176, 84, '㉠') + mk(218, 130, '㉡');
  o += box(232, 98, 52, 22, { fill: '#f2e8f6', c: PUR, rx: 10 }) + T(258, 113, '효소', { size: 11.5, halo: '' }) + A(214, 110, 230, 110, { c: SOFT, w: 1.6, head: 6 }) + mk(258, 82, '㉢');
  o += Q(92, 112, 40, 92, 68, 56, { c: ORG, w: 2.2 }) + mk(34, 80, '㉣');
  o += TS(10, 196, '㉠ 방출 ㉡ 수용체 ㉢ 분해 ㉣ 재흡수', { size: 12 });
  return svg(290, 204, o);
};

// ── 2. 신경계
const l2Nervous = () => {
  const g = put.fit('nervous', 60, 4, 180, 372);
  let o = g.g + leads(g, [['brain', 252, 34, '뇌', 'start'], ['cord', 248, 150, '척수', 'start'], ['peripheral', 258, 206, '말초 신경', 'start'], ['rib', 46, 112, '척수 신경'], ['leg', 252, 300, '신경', 'start']]);
  o += box(4, 12, 74, 24, { fill: '#fbe4df', c: '#d9503f' }) + T(41, 29, '중추', { size: 12.5, halo: '', fill: '#b8382a' }) + box(4, 42, 74, 24, { fill: '#e2ecf8', c: '#2f74c0' }) + T(41, 59, '말초', { size: 12.5, halo: '', fill: '#245e9e' });
  return svg(320, 380, o);
};
const l2Lobes = () => {
  const g = imgW('lobes', 78, 6, 330);
  let o = g.g + leads(g, [['frontal', 38, 68, '전두엽'], ['parietal', 424, 24, '두정엽'], ['occipital', 446, 124, '후두엽'], ['temporal', 52, 208, '측두엽'], ['cerebellum', 440, 252, '소뇌'], ['stem', 176, 292, '뇌줄기']]);
  return svg(480, 306, o);
};
const l2Brain = () => {
  const g = imgW('brain', 82, 0, 252);
  let o = g.g + leads(g, [['cerebrum', 46, 40, '대뇌'], ['callosum', 372, 38, '뇌량'], ['diencephalon', 370, 90, '간뇌(시상·|시상 하부)'], ['pituitary', 42, 172, '뇌하수체'], ['midbrain', 374, 134, '중뇌'], ['pons', 40, 214, '뇌교'], ['medulla', 370, 200, '연수'], ['cerebellum', 376, 166, '소뇌'], ['cord', 362, 248, '척수']]);
  return svg(410, 286, o);
};
const butterfly = (cx, cy, s = 1) => {
  const p = (x, y) => `${r1(cx + x * s)} ${r1(cy + y * s)}`;
  return path(`M${p(-6, -8)}C${p(-18, -34)} ${p(-30, -48)} ${p(-42, -42)}C${p(-46, -28)} ${p(-30, -10)} ${p(-30, 2)}C${p(-30, 14)} ${p(-52, 30)} ${p(-42, 44)}C${p(-28, 52)} ${p(-14, 30)} ${p(-6, 12)}L${p(6, 12)}C${p(14, 30)} ${p(28, 52)} ${p(42, 44)}C${p(52, 30)} ${p(30, 14)} ${p(30, 2)}C${p(30, -10)} ${p(46, -28)} ${p(42, -42)}C${p(30, -48)} ${p(18, -34)} ${p(6, -8)}Z`, { fill: '#d8b0aa', c: '#9c6d66', w: 1.2 });
};
export const cordSection = (cx, cy, s = 1) => `<ellipse cx="${cx}" cy="${cy}" rx="${92 * s}" ry="${74 * s}" fill="#f6ead2" stroke="#b79a68" stroke-width="1.6"/>` + butterfly(cx, cy, s * 1.05) + circ(cx, cy + 2, 3 * s, '#8d6a64');
const l2Cord = () => {
  const cx = 250, cy = 112;
  let o = cordSection(cx, cy);
  // 후근(위)과 전근(아래): 왼쪽
  o += path(`M${cx - 40} ${cy - 40}C${cx - 90} ${cy - 62} ${cx - 130} ${cy - 40} ${cx - 160} ${cy - 6}`, { c: '#4a76b8', w: 7 }) + `<ellipse cx="${cx - 126}" cy="${cy - 37}" rx="17" ry="12" fill="#7fa4d8" stroke="#35598f" stroke-width="1.3"/>`;
  o += path(`M${cx - 36} ${cy + 40}C${cx - 90} ${cy + 58} ${cx - 130} ${cy + 36} ${cx - 160} ${cy - 6}`, { c: '#c45c4c', w: 7 });
  o += path(`M${cx - 160} ${cy - 6}L${cx - 206} ${cy - 6}`, { c: '#8a7560', w: 10 });
  o += A(cx - 202, cy - 18, cx - 168, cy - 18, { c: BLUE, w: 2 }) + A(cx - 168, cy + 8, cx - 202, cy + 8, { c: RED, w: 2 });
  o += T(cx - 108, cy - 70, '후근(감각 신경)', { size: 12, fill: '#35598f' }) + line(cx - 122, cy - 50, cx - 122, cy - 63, { c: SOFT, w: 1 });
  o += T(cx - 120, cy - 17, '신경절', { size: 11.5 }) + T(cx - 110, cy + 74, '전근(운동 신경)', { size: 12, fill: '#a03f32' });
  o += line(cx + 62, cy - 34, cx + 122, cy - 54, { c: SOFT, w: 1 }) + TS(cx + 126, cy - 52, '백색질(겉)', { size: 12.5 });
  o += line(cx + 28, cy + 4, cx + 122, cy + 20, { c: SOFT, w: 1 }) + TS(cx + 126, cy + 24, '회색질(속)', { size: 12.5 });
  o += T(cx, cy - 82, '등 쪽', { size: 11.5, fill: SOFT }) + T(cx, cy + 92, '배 쪽', { size: 11.5, fill: SOFT });
  return svg(480, 212, o);
};
const l2Reflex = () => {
  const cx = 102, cy = 92;
  let o = cordSection(cx, cy, 0.9) + T(cx, cy + 90, '척수', { size: 12.5 });
  // 다리와 근육
  o += path('M230 38Q300 46 388 78L402 110Q320 112 236 96Z', { fill: '#f3d0ae', c: C.woodD, w: 1.4 });
  o += `<ellipse cx="300" cy="62" rx="56" ry="14" fill="#c95a52" stroke="#8e342e" stroke-width="1.2" transform="rotate(8 300 62)"/>` + T(300, 42, '허벅지 근육', { size: 12 });
  o += path('M388 78Q414 84 412 108L446 186L424 196L398 110Z', { fill: '#f3d0ae', c: C.woodD, w: 1.4 });
  o += path('M444 80l-26 16', { c: C.ink, w: 3 }) + box(436, 68, 24, 16, { fill: '#9aa5b3', c: C.ink, rx: 4 }) + T(430, 56, '고무망치', { size: 12 });
  // 감각·운동 뉴런
  o += path(`M330 70C280 6 190 -2 150 40L${cx + 24} ${cy - 24}`, { c: '#4a76b8', w: 3 }) + circ(182, 22, 9, '#7fa4d8', 'stroke="#35598f" stroke-width="1.2"') + A(146, 46, cx + 26, cy - 26, { c: '#4a76b8', w: 3 });
  o += path(`M${cx + 24} ${cy + 24}C160 150 250 140 290 74`, { c: '#c45c4c', w: 3 }) + A(284, 86, 292, 70, { c: '#c45c4c', w: 3 }) + circ(cx + 26, cy + 22, 7, '#d9786a', 'stroke="#a03f32"');
  o += line(cx + 26, cy - 22, cx + 26, cy + 18, { c: PUR, w: 2 });
  o += T(226, 14, '감각 뉴런', { size: 12.5, fill: '#35598f' }) + T(224, 150, '운동 뉴런', { size: 12.5, fill: '#a03f32' });
  o += A(cx - 40, cy - 40, cx - 40, 8, { c: SOFT, w: 1.8, dash: '5 3' }) + TS(cx - 34, 14, '대뇌로', { size: 11.5, fill: SOFT });
  return svg(480, 196, o);
};
const l2Auto = () => {
  let o = '';
  const rows = [['체성', 40, null], ['교감', 108, 170], ['부교감', 176, 340]];
  o += box(2, 14, 62, 196, { fill: '#fbe4df', c: '#d9503f' }) + T(33, 108, '중추', { size: 12.5, halo: '' }) + T(33, 126, '신경계', { size: 12.5, halo: '' });
  for (const [name, y, gx] of rows) {
    o += TS(70, y - 18, name + ' 신경', { size: 12.5 });
    const organ = name === '체성' ? '골격근' : '심장 등';
    o += box(408, y - 17, 68, 34, { fill: '#f2e8f6', c: PUR }) + T(442, y + 5, organ, { size: 12, halo: '' });
    if (!gx) o += line(64, y, 396, y, { c: C.ink, w: 2.6 }) + circ(74, y, 7, '#F0B45C', 'stroke="#b7792e"') + A(380, y, 406, y, { w: 2.6 }) + T(384, y - 8, '아세틸콜린', { size: 11.5, anchor: 'end' });
    else {
      o += line(64, y, gx - 8, y, { c: C.ink, w: 2.6 }) + circ(74, y, 7, '#F0B45C', 'stroke="#b7792e"') + circ(gx + 10, y, 12, '#F0B45C', 'stroke="#b7792e" stroke-width="1.4"') + line(gx + 22, y, 396, y, { c: C.ink, w: 2.6 }) + A(380, y, 406, y, { w: 2.6 });
      o += line(gx - 8, y - 6, gx - 8, y + 6, { c: PUR, w: 3 }) + T(gx - 14, y - 8, '아세틸콜린', { size: 11.5, fill: PUR, anchor: 'end' }) + T(gx + 10, y + 28, '신경절', { size: 11.5, fill: SOFT });
      o += T(384, y - 8, name === '교감' ? '노르에피네프린' : '아세틸콜린', { size: 11.5, fill: name === '교감' ? RED : PUR, anchor: 'end' });
    }
  }
  return svg(480, 212, o);
};
const i2Tablet = () => {
  let o = box(6, 6, 288, 208, { fill: '#2a3646', c: '#1d2430', rx: 18 }) + box(20, 18, 260, 184, { fill: '#eef4f8', c: '#1d2430', rx: 8 });
  const g = imgW('lobes', 66, 34, 168);
  o += g.g + box(28, 26, 68, 22, { fill: '#fff', c: BLUE }) + T(62, 41, 'AR 뇌', { size: 12, halo: '' });
  for (const [x, t] of [[28, '돌리기'], [110, '자르기'], [192, '이름 보기']]) o += box(x, 172, 76, 24, { fill: '#fff', c: SOFT, rx: 10 }) + T(x + 38, 188, t, { size: 12, halo: '' });
  return svg(300, 220, o);
};

// ── 3. 항상성
const l3Glands = () => {
  const g = imgW('glands', 70, 4, 200);
  let o = g.g + leads(g, [['pituitary', 300, 36, '뇌하수체'], ['thyroid', 304, 86, '갑상샘'], ['pancreas', 40, 196, '이자'], ['adrenal', 306, 176, '부신'], ['kidney', 302, 244, '콩팥']]);
  o += T(44, 30, '시상 하부는', { size: 11.5, fill: SOFT }) + T(44, 46, '뇌 속 위쪽', { size: 11.5, fill: SOFT });
  return svg(340, 312, o);
};
const l3Thyroid = () => {
  let o = node(170, 24, 150, '시상 하부', { fill: '#efe4f7', c: PUR }) + node(170, 90, 150, '뇌하수체 전엽', { fill: '#fdeccb', c: ORG }) + node(170, 156, 150, '갑상샘', { fill: '#fbe0dc', c: '#c94a5e' }) + node(170, 222, 150, '세포의 물질대사 ↑', { fill: '#e2f0e6', c: GRN });
  for (const [y, t] of [[41, 'TRH'], [107, 'TSH'], [173, '티록신']]) o += A(170, y, 170, y + 30, { c: C.ink, w: 2.4 }) + TS(178, y + 19, t, { size: 12.5 });
  o += inhibit([[245, 156], [330, 156], [330, 90], [252, 90]]) + inhibit([[330, 100], [360, 100], [360, 24], [252, 24]]);
  o += T(412, 120, '음성', { size: 12.5, fill: RED }) + T(412, 138, '피드백(억제)', { size: 12.5, fill: RED });
  return svg(480, 244, o);
};
const l3Glucose = () => {
  let o = node(66, 134, 104, '혈당량|조절의 기준', { fill: '#fff6dd', c: ORG, h: 46 });
  o += TS(6, 20, '혈당량이 높을 때', { size: 12.5, fill: BLUE }) + node(176, 46, 96, '이자 β세포', { c: BLUE, fill: '#e8eefb' }) + node(294, 46, 80, '인슐린', { c: BLUE, fill: '#e8eefb' }) + node(420, 46, 112, '세포 흡수 ↑|간에 저장', { c: BLUE, fill: '#e8eefb', h: 42 });
  o += A(225, 46, 252, 46, { c: BLUE }) + A(335, 46, 362, 46, { c: BLUE }) + T(420, 82, '혈당량 ↓', { size: 12.5, fill: BLUE });
  o += TS(6, 250, '혈당량이 낮을 때', { size: 12.5, fill: RED }) + node(176, 176, 96, '이자 α세포', { c: RED, fill: '#fbe4df' }) + node(294, 176, 80, '글루카곤', { c: RED, fill: '#fbe4df' }) + node(420, 176, 112, '간의 글리코젠|분해', { c: RED, fill: '#fbe4df', h: 42 });
  o += A(225, 176, 252, 176, { c: RED }) + A(335, 176, 362, 176, { c: RED }) + T(420, 212, '혈당량 ↑', { size: 12.5, fill: RED });
  o += node(176, 232, 96, '부신 속질', { c: RED, fill: '#fbe4df' }) + node(294, 232, 92, '에피네프린', { c: RED, fill: '#fbe4df' }) + A(225, 232, 244, 232, { c: RED }) + elbow([[341, 232], [356, 232], [368, 192]], { c: RED });
  o += node(66, 224, 80, '시상 하부', { fill: '#efe4f7', c: PUR }) + A(108, 224, 126, 232, { c: PUR }) + T(122, 214, '교감', { size: 11.5, fill: PUR }) + A(84, 208, 126, 182, { c: PUR });
  o += A(106, 112, 138, 62, { c: BLUE }) + A(108, 156, 132, 172, { c: RED });
  o += node(66, 62, 80, '시상 하부', { fill: '#efe4f7', c: PUR }) + A(108, 62, 126, 52, { c: PUR }) + T(118, 82, '부교감', { size: 11.5, fill: PUR });
  return svg(480, 260, o);
};
const l3Meal = () => {
  const x0 = 52, y0 = 172, w = 370, h = 130, X = t => x0 + t / 4 * w, Y = v => y0 - v / 100 * h;
  let o = A(x0, y0, x0 + w + 16, y0, { w: 1.4 }) + A(x0, y0, x0, y0 - h - 14, { w: 1.4 }) + TS(4, 20, '상댓값', { size: 12 }) + TE(x0 + w + 16, y0 + 34, '식사 뒤 시간(시간)', { size: 12 });
  for (const t of [0, 1, 2, 3, 4]) o += line(X(t), y0, X(t), y0 + 4) + T(X(t), y0 + 18, t, { size: 12, w: 600 });
  const c = (pts, col, dash) => smooth(pts.map(([t, v]) => [X(t), Y(v)]), { c: col, dash });
  o += c([[0, 40], [0.5, 70], [1, 90], [1.5, 68], [2, 50], [3, 42], [4, 40]], RED) + c([[0, 20], [0.5, 55], [1, 82], [1.5, 66], [2, 40], [3, 24], [4, 20]], BLUE) + c([[0, 50], [0.5, 36], [1, 24], [1.5, 28], [2, 38], [3, 47], [4, 50]], GRN, '7 4');
  o += line(236, 26, 262, 26, { c: RED, w: 3 }) + TS(268, 30, '혈당량', { size: 12 }) + line(316, 26, 342, 26, { c: BLUE, w: 3 }) + TS(348, 30, '인슐린', { size: 12 }) + line(398, 26, 424, 26, { c: GRN, w: 3, dash: '7 4' }) + TS(430, 30, '글루카곤', { size: 12 });
  return svg(480, 210, o);
};
export const skinPair = (names = ['추울 때', '더울 때'], sub = true) => {
  const a = imgW('skinCold', 4, 28, 226), b = imgW('skinHot', 250, 34, 226);
  let o = a.g + b.g + T(117, 18, names[0], { size: 13.5 }) + T(363, 18, names[1], { size: 13.5 });
  if (sub) {
    o += leads(a, [['vessel', 60, 214, '혈관이 좁다'], ['muscle', 180, 214, '털이 선다']]) + leads(b, [['vessel', 296, 214, '혈관이 넓다'], ['drop', 432, 214, '땀']]);
  }
  return { o, a, b };
};
const l3Skin = () => svg(480, 224, skinPair().o);
const l3Temp = () => {
  let o = node(240, 22, 196, '시상 하부: 체온 감지', { fill: '#efe4f7', c: PUR });
  o += A(176, 38, 112, 62, { c: BLUE }) + A(304, 38, 368, 62, { c: RED }) + T(112, 48, '낮으면', { size: 12.5, fill: BLUE }) + T(368, 48, '높으면', { size: 12.5, fill: RED });
  const cold = ['피부 혈관 수축', '골격근 떨림', '물질대사 ↑'], hot = ['피부 혈관 확장', '땀 분비 ↑', '물질대사 ↓'];
  cold.forEach((t, i) => { o += node(100, 82 + i * 36, 160, t, { fill: '#e8eefb', c: BLUE, h: 28 }); });
  hot.forEach((t, i) => { o += node(380, 82 + i * 36, 160, t, { fill: '#fbe4df', c: RED, h: 28 }); });
  o += T(240, 100, '열 발산 ↓', { size: 12, fill: BLUE }) + T(240, 118, '열 생산 ↑', { size: 12, fill: BLUE }) + T(240, 148, '열 발산 ↑', { size: 12, fill: RED }) + T(240, 166, '열 생산 ↓', { size: 12, fill: RED });
  o += A(100, 170, 190, 196, { c: BLUE }) + A(380, 170, 290, 196, { c: RED }) + node(240, 208, 120, '체온 일정', { fill: '#fff6dd', c: ORG });
  return svg(480, 228, o);
};
const l3ADH = () => {
  let o = node(74, 40, 128, '혈장 삼투압 ↑|(땀, 짠 음식)', { fill: '#fff6dd', c: ORG, h: 46 }) + node(228, 40, 100, '시상 하부', { fill: '#efe4f7', c: PUR }) + node(392, 40, 128, '뇌하수체 후엽', { fill: '#fdeccb', c: ORG });
  o += A(140, 40, 176, 40) + A(280, 40, 326, 40);
  o += A(392, 57, 392, 96) + TS(400, 80, 'ADH', { size: 12.5 }) + node(392, 116, 128, '콩팥:|물 재흡수 ↑', { fill: '#e8eefb', c: BLUE, h: 42 });
  o += A(328, 116, 284, 116) + node(228, 116, 110, '오줌량 ↓|진한 오줌', { fill: '#e8eefb', c: BLUE, h: 42 });
  o += A(170, 116, 132, 116) + node(74, 116, 112, '삼투압 ↓', { fill: '#e2f0e6', c: GRN });
  o += A(228, 57, 228, 76, { c: PUR }) + node(228, 80, 86, '갈증', { c: PUR, h: 0 }) ;
  o += inhibit([[74, 98], [74, 68]]) + TS(80, 90, '억제', { size: 12, fill: RED });
  return svg(480, 142, o.replace(node(228, 80, 86, '갈증', { c: PUR, h: 0 }), node(228, 76, 70, '갈증', { c: PUR, fill: '#efe4f7', h: 22 })));
};
const l3Water = () => {
  const x0 = 56, y0 = 168, w = 340, h = 124, X = t => x0 + t / 120 * w, Y = v => y0 - v / 100 * h;
  let o = A(x0, y0, x0 + w + 14, y0, { w: 1.4 }) + A(x0, y0, x0, y0 - h - 14, { w: 1.4 }) + TS(4, 18, '상댓값', { size: 12 }) + TE(x0 + w + 14, y0 + 34, '마신 뒤 시간(분)', { size: 12 });
  for (const t of [0, 30, 60, 90, 120]) o += line(X(t), y0, X(t), y0 + 4) + T(X(t), y0 + 18, t, { size: 12, w: 600 });
  const c = (pts, col, dash) => smooth(pts.map(([t, v]) => [X(t), Y(v)]), { c: col, dash });
  o += line(X(8), y0, X(8), y0 - h, { c: SOFT, w: 1, dash: '3 3' }) + T(X(8) + 30, y0 - h - 4, '물 1 L', { size: 12, fill: SOFT });
  o += c([[0, 18], [15, 20], [30, 60], [45, 84], [60, 62], [90, 30], [120, 20]], BLUE) + c([[0, 80], [15, 78], [30, 30], [45, 14], [60, 24], [90, 58], [120, 76]], ORG, '7 4');
  o += line(410, 60, 432, 60, { c: BLUE, w: 3 }) + TS(410, 78, '오줌 양', { size: 12 }) + line(410, 104, 432, 104, { c: ORG, w: 3, dash: '7 4' }) + TS(410, 122, '오줌', { size: 12 }) + TS(410, 138, '삼투압', { size: 12 });
  return svg(480, 206, o);
};
const i3Watch = () => {
  const g = imgW('watch', 4, 20, 292);
  return svg(300, 184, g.g + box(120, 148, 150, 28, { fill: '#fff', c: SOFT, rx: 12 }) + T(195, 167, '♥ 심박수 · 피부 온도', { size: 12, halo: '' }) + leads(g, [['screen', 196, 14, '건강 기기']]));
};
const i3Graph = () => {
  const xs = ['쉼', '운동5', '운동10', '회복5', '회복10'], hr = [72, 128, 142, 96, 78], bt = [36.5, 36.8, 37.2, 37.0, 36.7];
  const panel = (y0, title, vals, lo, hi, ticks, col) => {
    const x0 = 56, w = 230, h = 84, X = i => x0 + 18 + i * (w - 24) / 4, Y = v => y0 - (v - lo) / (hi - lo) * h;
    let o = TS(6, y0 - h - 10, title, { size: 12 }) + line(x0, y0, x0 + w, y0, { w: 1.3 }) + line(x0, y0, x0, y0 - h, { w: 1.3 });
    for (const t of ticks) o += line(x0, Y(t), x0 + w, Y(t), { c: '#e0d8c6', w: 0.9 }) + TE(x0 - 6, Y(t) + 4, t, { size: 11.5, w: 600 });
    o += poly(vals.map((v, i) => [X(i), Y(v)]), { c: col, w: 2.6 }) + vals.map((v, i) => dot(X(i), Y(v), 3.4, col)).join('');
    o += xs.map((t, i) => T(X(i), y0 + 15, t, { size: 11.5, w: 600 })).join('');
    return o;
  };
  return svg(300, 248, panel(108, '심박수(회/분)', hr, 60, 150, [60, 90, 120, 150], RED) + panel(226, '체온(℃)', bt, 36.2, 37.5, ['36.5', '37.0', '37.5'], BLUE));
};

// ── 4. 방어 작용
const l4Germs = () => {
  const g = imgW('germs', 4, 8, 472);
  let o = g.g + [['bacteria', '세균'], ['virus', '바이러스'], ['protozoa', '원생생물'], ['fungi', '균류'], ['prion', '변형 프라이온']].map(([a, t]) => T(g.at(a)[0], 124, t, { size: 12.5 })).join('');
  return svg(480, 132, o);
};
const l4Phago = () => {
  const g = imgW('phago', 40, 12, 400);
  let o = g.g + leads(g, [['nucleus', 62, 36, '핵'], ['germ', 420, 206, '세균'], ['pseudo', 408, 20, '세포의 팔(위족)'], ['phagosome', 204, 16, '삼킨 세균'], ['digest', 190, 226, '분해되는 세균']]);
  o += T(70, 216, '대식 세포', { size: 13.5, fill: PUR });
  return svg(480, 238, o);
};
const l4Adaptive = () => {
  let o = node(58, 30, 100, '병원체|(항원)', { fill: '#fbe4df', c: RED, h: 42 }) + node(196, 30, 112, '대식 세포가|항원 제시', { fill: '#efe4f7', c: PUR, h: 42 }) + node(362, 30, 112, '보조 T 림프구', { fill: '#fff6dd', c: ORG, h: 34 });
  o += A(110, 30, 138, 30) + A(254, 30, 304, 30);
  o += T(112, 76, '세포성 면역', { size: 13, fill: BLUE }) + T(372, 76, '체액성 면역', { size: 13, fill: GRN });
  o += elbow([[362, 48], [362, 60], [116, 60], [116, 66]], { c: ORG }) + A(362, 48, 372, 64, { c: ORG });
  o += node(116, 104, 150, '세포독성 T 림프구', { fill: '#e8eefb', c: BLUE }) + node(372, 104, 130, 'B 림프구', { fill: '#e2f0e6', c: GRN });
  o += A(116, 120, 116, 148, { c: BLUE }) + A(372, 120, 372, 148, { c: GRN });
  o += node(116, 168, 160, '감염된 세포를 직접 제거', { fill: '#e8eefb', c: BLUE }) + node(372, 168, 110, '형질 세포', { fill: '#e2f0e6', c: GRN });
  o += A(372, 184, 372, 212, { c: GRN }) + node(372, 228, 130, '항체 분비', { fill: '#e2f0e6', c: GRN });
  o += node(214, 228, 156, '기억 T·B 세포(오래 남음)', { fill: '#fff6dd', c: ORG, size: 11.5 }) + A(196, 184, 204, 212, { c: SOFT, dash: '4 3' }) + A(316, 116, 270, 212, { c: SOFT, dash: '4 3' });
  return svg(480, 246, o);
};
const l4Antibody = () => {
  const g = imgW('antibody', 34, 8, 232);
  let o = g.g + leads(g, [['heavy', 248, 150, '긴 사슬', 'start'], ['light', 34, 100, '짧은 사슬'], ['siteR', 238, 90, '항원 결합|부위', 'start'], ['antigen', 250, 22, '항원', 'start'], ['other', 34, 14, '맞지 않는 항원', 'start']]);
  return svg(320, 196, o);
};
const l4Response = () => {
  const x0 = 50, y0 = 172, w = 380, h = 136, X = d => x0 + d / 70 * w, Y = v => y0 - v / 100 * h;
  let o = A(x0, y0, x0 + w + 16, y0, { w: 1.4 }) + A(x0, y0, x0, y0 - h - 12, { w: 1.4 }) + TS(4, 18, '항체 농도', { size: 12 }) + TE(x0 + w + 16, y0 + 34, '시간(일)', { size: 12 });
  for (const t of [0, 10, 20, 30, 40, 50, 60]) o += line(X(t), y0, X(t), y0 + 4) + T(X(t), y0 + 18, t, { size: 12, w: 600 });
  o += smooth([[0, 1], [5, 2], [10, 12], [15, 26], [20, 22], [28, 12], [40, 8], [43, 16], [47, 70], [52, 92], [58, 86], [65, 76], [70, 70]].map(([d, v]) => [X(d), Y(v)]));
  o += A(X(0), y0 - 24, X(0), y0 - 4, { c: RED, w: 2.6 }) + A(X(40), y0 - 40, X(40), Y(10), { c: RED, w: 2.6 });
  o += T(X(5), y0 - 36, '1차 주사', { size: 12, fill: RED }) + T(X(40), y0 - 52, '2차 주사', { size: 12, fill: RED });
  o += T(X(17), Y(34), '1차 면역 반응', { size: 12.5 }) + T(X(52), Y(100), '2차 면역 반응', { size: 12.5 });
  return svg(480, 208, o);
};
export const yAb = (x, y, s = 1, c = BLUE, shape = 'v') => {
  const p = (a, b) => `${r1(x + a * s)} ${r1(y + b * s)}`;
  return path(`M${p(0, 22)}L${p(0, 4)}L${p(-13, -12)}M${p(0, 4)}L${p(13, -12)}`, { c, w: 4.6 * s })
    + (shape === 'v' ? path(`M${p(-19, -12)}L${p(-13, -18)}L${p(-8, -11)}M${p(8, -11)}L${p(13, -18)}L${p(19, -12)}`, { c, w: 2 * s }) : '');
};
const l4Lock = () => {
  const tri = (x, y) => path(`M${x} ${y + 9}L${x - 10} ${y - 8}L${x + 10} ${y - 8}Z`, { fill: '#e8803a', c: C.ink, w: 1.2 });
  const sq = (x, y) => box(x - 9, y - 9, 18, 18, { fill: '#7aa84a', c: C.ink, rx: 2 });
  let o = T(120, 16, '맞는 모양 → 결합', { size: 12.5 }) + T(350, 16, '다른 모양 → 결합하지 않음', { size: 12.5 });
  o += yAb(100, 90, 1.4) + tri(82, 58) + tri(118, 58) + yAb(160, 112, 1.2) + tri(145, 85) + tri(175, 85);
  o += yAb(320, 90, 1.4) + sq(380, 46) + sq(362, 90) + yAb(420, 116, 1.2) + sq(300, 40);
  o += line(240, 24, 240, 144, { c: C.line, w: 1 });
  return svg(480, 148, o);
};
export const rbc = (x, y, r = 26, ag = []) => {
  let o = circ(x, y, r, '#e98579', `stroke="#a23a30" stroke-width="1.4"`) + circ(x, y, r * 0.42, '#d96a5e');
  const n = 8;
  ag.forEach(() => {});
  if (ag.length) for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, kind = ag[i % ag.length], px = x + Math.cos(a) * (r + 4), py = y + Math.sin(a) * (r + 4);
    o += kind === 'A' ? path(`M${r1(px)} ${r1(py - 5)}L${r1(px - 5)} ${r1(py + 4)}L${r1(px + 5)} ${r1(py + 4)}Z`, { fill: '#e8a53a', c: C.ink, w: 0.8 }) : rect(px - 4, py - 4, 8, 8, '#5aa06a', `stroke="${C.ink}" stroke-width=".8"`);
  }
  return o;
};
const ab = (x, y, kind) => {
  const col = kind === 'α' ? '#d88a1c' : '#3f8a52';
  return path(`M${x} ${y + 14}v-9l-8-8M${x} ${y + 5}l8-8`, { c: col, w: 3 }) + (kind === 'α' ? path(`M${x - 12} ${y - 4}l4-5 4 5M${x + 4} ${y - 4}l4-5 4 5`, { c: col, w: 1.6 }) : path(`M${x - 12} ${y - 3}v-6h8v6M${x + 4} ${y - 3}v-6h8v6`, { c: col, w: 1.6 }));
};
const l4Agg = () => {
  let o = '';
  [['A형', ['A'], ['β']], ['B형', ['B'], ['α']], ['AB형', ['A', 'B'], []], ['O형', [], ['α', 'β']]].forEach(([name, ag, an], i) => {
    const cx = 60 + i * 120;
    o += box(cx - 56, 2, 112, 168, { fill: '#fcfbf7', c: C.line }) + T(cx, 20, name, { size: 13.5, halo: '' }) + rbc(cx, 66, 26, ag);
    if (!an.length) o += T(cx, 130, '응집소 없음', { size: 12, fill: SOFT });
    else an.forEach((k, j) => { const x = cx + (an.length > 1 ? (j ? 22 : -22) : 0); o += ab(x, 122, k) + T(x, 154, '응집소 ' + k, { size: 11.5 }); });
  });
  o += path('M16 184h12l-6-9z', { fill: '#e8a53a', c: C.ink, w: 0.8 }) + TS(34, 185, '응집원 A', { size: 12 }) + rect(114, 175, 9, 9, '#5aa06a', `stroke="${C.ink}" stroke-width=".8"`) + TS(130, 185, '응집원 B', { size: 12 }) + TS(212, 185, '짝이 맞는 A–α, B–β가 만나면 응집', { size: 12 });
  return svg(480, 194, o);
};
export const well = (x, y, clump, r = 22) => {
  let o = circ(x, y, r, '#fff', `stroke="${C.soft}" stroke-width="1.4"`);
  if (clump) for (const [dx, dy, s] of [[-8, -7, 6], [7, -9, 5], [-2, 2, 7], [10, 6, 5], [-11, 8, 5], [1, 13, 4]]) o += circ(x + dx * r / 22, y + dy * r / 22, s * r / 22, '#b8342a', 'stroke="#7e1f17" stroke-width=".8"');
  else o += circ(x, y, r * 0.82, '#e8938a', 'opacity=".9"');
  return o;
};
const l4Slide = () => {
  let o = T(62, 18, '혈액형', { size: 12.5 }) + T(176, 18, '항 A 혈청', { size: 12.5 }) + T(290, 18, '항 B 혈청', { size: 12.5 });
  [['A형', 1, 0], ['B형', 0, 1], ['AB형', 1, 1], ['O형', 0, 0]].forEach(([n, a, b], i) => {
    const y = 52 + i * 50;
    o += T(62, y + 5, n, { size: 13 }) + well(176, y, a) + well(290, y, b) + TS(322, y + 5, a && b ? '둘 다 응집' : a ? '항 A에 응집' : b ? '항 B에 응집' : '응집 없음', { size: 12 }) + line(20, y + 25, 460, y + 25, { c: C.line, w: 1 });
  });
  return svg(480, 232, o);
};
const l4Vaccine = () => {
  const g = imgW('vaccine', 6, 6, 244);
  return svg(256, 160, g.g + leads(g, [['vial', 36, 152, '백신 병', 'start'], ['syringe', 190, 152, '주사기']]));
};
const l4Herd = () => {
  const grid = (x0, immune, infected, title) => {
    let o = T(x0 + 110, 16, title, { size: 12.5 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const k = r * 6 + c, col = infected.includes(k) ? '#c2452d' : immune.includes(k) ? '#3f8a62' : '#9aa5b3';
      o += person(x0 + 20 + c * 36, 62 + r * 38, 32, col);
    }
    return o;
  };
  let o = grid(0, [3, 10, 14, 19], [7, 8, 1, 2, 9, 13, 15, 16, 20], '면역을 가진 사람이 적을 때') + grid(250, [0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 13, 15, 16, 18, 19, 20, 22, 23], [7], '많을 때');
  o += line(240, 22, 240, 182, { c: C.line, w: 1 });
  [['#c2452d', '감염', 110], ['#3f8a62', '면역', 200], ['#9aa5b3', '면역 없음', 290]].forEach(([c, t, x]) => { o += circ(x, 196, 6, c) + TS(x + 10, 200, t, { size: 12 }); });
  return svg(480, 208, o);
};
const i4Plate = () => {
  const g = imgW('plate', 22, 20, 270);
  let o = g.g;
  const col = [['a', '항 A'], ['b', '항 B'], ['rh', '항 Rh']];
  for (const [k, t] of col) o += pill(g.at(k)[0], 14, t, { size: 12 });
  const [, y1] = g.at('a');
  ['(가)', '(나)'].forEach((t, i) => { o += T(34, y1 + i * 29 + 7, t, { size: 12 }); });
  return svg(300, 182, o);
};
const st1MRNA = () => {
  let o = box(4, 30, 96, 96, { fill: '#f7ecd0', c: ORG, rx: 48 }) + path('M28 82q10-18 20 0t20 0t16-8', { c: PUR, w: 3 }) + T(52, 144, 'mRNA + 지질', { size: 12 }) + A(104, 78, 130, 78);
  o += box(134, 10, 210, 136, { fill: '#eef6f0', c: GRN, rx: 40 }) + T(239, 28, '우리 몸의 세포', { size: 12, fill: GRN });
  o += `<ellipse cx="302" cy="104" rx="30" ry="24" fill="#cbb8e2" stroke="#7b4aa8"/>` + T(302, 108, '핵', { size: 12, halo: '' });
  o += path('M150 84q10-18 20 0t20 0t18-6', { c: PUR, w: 3 }) + circ(182, 86, 12, '#e8b56a', 'stroke="#b7792e"') + T(178, 118, '리보솜', { size: 12 });
  o += A(198, 76, 222, 56) + path('M228 40l10 8-4 12h-12l-4-12z', { fill: '#e8803a', c: C.ink, w: 1.2 }) + T(258, 58, '표면 단백질', { size: 12, anchor: 'start' });
  o += A(348, 78, 372, 78) + node(424, 62, 100, '면역계가|알아봄', { fill: '#e8eefb', c: BLUE, h: 42 }) + A(424, 84, 424, 104) + node(424, 122, 100, '항체·|기억 세포', { fill: '#fff6dd', c: ORG, h: 42 });
  o += T(239, 164, 'mRNA는 핵에 들어가지 않고 며칠 안에 분해된다', { size: 12, fill: SOFT });
  return svg(480, 176, o);
};

export const FIGC = {
  map, l1Neuron, l1Three, l1Membrane, l1AP, l1Freq, l1Prop, l1Salta, l1Synapse, i1Sites: fitQ(i1Sites, 290), l2Nervous, l2Lobes, l2Brain, l2Cord, l2Reflex, l2Auto, i2Tablet: fitQ(i2Tablet, 300), l3Glands, l3Thyroid, l3Glucose, l3Meal, l3Skin, l3Temp, l3ADH, l3Water, i3Watch: fitQ(i3Watch, 300), i3Graph: fitQ(i3Graph, 300), l4Germs, l4Phago, l4Adaptive, l4Antibody, l4Response, l4Lock, l4Agg, l4Slide, l4Vaccine, l4Herd, i4Plate: fitQ(i4Plate, 300), st1MRNA,
};
