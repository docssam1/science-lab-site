// 물리학 3단원 개념·탐구·정리·융합 그림
import { C, svg, r1, fitQ, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, dim, graph, tag, pill,
  img3W, img3H, wave, pulse, pulsePts, lensShape, arrowObj, ray, lensRays, bands, wlColor, spectrum, cell, diode, bulb, resistor, wire, acSrc } from './phy-u03.fig-lib.js';

const SOFT = { c: C.soft, w: 1, dash: '4 3' };
const head = (x, y, s, o = {}) => T(x, y, s, { size: 12.5, halo: '', ...o });

// ── 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['중첩과 간섭', '#e8eefb', '#2f5fb0', ['변위를 더함', '보강 간섭', ['마루와 골이 만나면', '상쇄', '㉠'], '빛은 파동']],
    ['굴절과 렌즈', '#e6f1ea', '#2e7d52', ['속력 차 → 꺾임', '광선 추적', ['스크린에 맺히면', '실상', '㉡'], '사진 공정']],
    ['이중성과 원자', '#fbeedd', '#a85d16', [['광전 효과의 빛', '광자', '㉢'], '물질파', '전자 현미경', '선 스펙트럼']],
    ['반도체', '#f2e8f6', '#7b4a9a', ['에너지띠', '띠틈', '도핑과 p-n', ['전류가 흐르는', '순방향', '㉣']]],
    ['특수 상대성', '#fbe9e7', '#b23f36', ['상대성 원리', ['누가 재어도 같은', '광속', '㉤'], '시간 팽창', '길이 수축']],
  ];
  const w = 90, gap = 9;
  let o = '';
  cols.forEach(([name, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 198, { fill, c, sw: 1.3, rx: 9 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="9"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, name, { size: 12.2, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 4, y, w - 8, 41, { fill: '#fff', c, sw: 1, rx: 6 }) + T(cx, y + 15, pre, { size: pre.length > 8 ? 9.6 : 10.4, w: 600, halo: '' });
        if (blank) o += box(cx - 31, y + 20, 62, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 33, answer ? word : mark, { size: 11.5, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 33, word, { size: 12, fill: c, halo: '' });
        y += 45;
      } else { o += box(x + 4, y, w - 8, 34, { fill: '#fff', c, sw: 1, rx: 6 }) + T(cx, y + 22, it, { size: 10.8, halo: '' }); y += 38; }
    }
    if (i < 4) o += A(x + w, 110, x + w + gap, 110, { c: C.soft, w: 2, head: 6 });
  });
  return svg(5 * w + 4 * gap, 202, o);
}

// ── 1. 중첩과 간섭
const c1Pulse = () => {
  const panel = (y, name, list, sum) => {
    let o = line(70, y, 460, y, { c: C.soft, w: 1 }) + TS(4, y - 14, name, { size: 12, halo: '' });
    if (sum) o += pulse(70, 460, y, list, { c: GRN, w: 3 });
    else list.forEach((p, i) => { o += pulse(70, 460, y, [p], { c: i ? RED : BLUE }); });
    return o;
  };
  let o = panel(52, '만나기 전', [[150, 80, 28], [380, 80, 28]]) + A(176, 22, 206, 22, { c: BLUE }) + A(354, 22, 324, 22, { c: RED });
  o += panel(132, '겹친 순간', [[265, 80, 28], [265, 80, 28]], true) + T(336, 90, '두 변위의 합', { size: 12, fill: GRN }) + line(300, 88, 270, 82, SOFT);
  o += panel(202, '지나간 뒤', [[380, 80, 28], [150, 80, 28]]) + A(404, 172, 434, 172, { c: BLUE }) + A(126, 172, 96, 172, { c: RED });
  return svg(470, 214, o);
};
const c1InOut = () => {
  const panel = (x, title, ph2, amp) => {
    const w = 190, x0 = x + 16;
    let o = box(x + 2, 2, 226, 220, { fill: '#fdfbf6', c: C.line, rx: 8 }) + head(x + 115, 20, title, { size: 13 });
    for (const [y, lab, dy] of [[56, '파동 1', 22], [104, '파동 2', 22], [164, '합성파', 35]]) o += line(x0, y, x0 + w, y, { c: C.line, w: 1 }) + TS(x0 - 8, y - dy, lab, { size: 10.8, fill: C.soft, halo: '' });
    o += wave(x0, x0 + w, 56, 16, 95, { c: BLUE });
    o += wave(x0, x0 + w, 104, 16, 95, { c: RED, xs: x0 + ph2 });
    o += amp ? wave(x0, x0 + w, 164, 32, 95, { c: GRN, w: 3 }) : line(x0, 164, x0 + w, 164, { c: GRN, w: 3 });
    o += T(x + 115, 214, amp ? '진폭 2A' : '진폭 0', { size: 12, fill: GRN });
    return o;
  };
  return svg(468, 226, panel(0, '보강 간섭', 0, true) + panel(236, '상쇄 간섭', 47.5, false));
};
const c1Slit = () => {
  let o = '';
  // 빛
  o += A(8, 110, 62, 110, { c: '#d9433a', w: 3 }) + T(32, 98, '빛', { size: 12 });
  // 이중 슬릿
  const sx = 80, s1 = 84, s2 = 136;
  o += rect(sx - 4, 20, 8, s1 - 24, '#39475a') + rect(sx - 4, s1 + 4, 8, s2 - s1 - 8, '#39475a') + rect(sx - 4, s2 + 4, 8, 196 - s2, '#39475a');
  o += TE(sx - 9, s1 + 4, 'S₁', { size: 13 }) + TE(sx - 9, s2 + 4, 'S₂', { size: 13 }) + T(sx, 214, '이중 슬릿', { size: 12 });
  // 스크린
  const X = 370, P = 56;
  o += rect(X, 16, 7, 190, '#cfd6de', `stroke="${C.ink}" stroke-width="1"`) + T(X + 4, 214, '스크린', { size: 12 });
  o += line(sx + 4, s1, X, P, { c: '#d9433a', w: 1.8 }) + line(sx + 4, s2, X, P, { c: BLUE, w: 1.8 });
  // 경로차: S1에서 S2→P에 내린 수선
  const ux = X - (sx + 4), uy = P - s2, n = Math.hypot(ux, uy), t = ((sx + 4 - (sx + 4)) * ux + (s1 - s2) * uy) / (n * n);
  const hx = sx + 4 + ux * t, hy = s2 + uy * t;
  o += line(sx + 4, s1, hx, hy, { c: C.ink, w: 1.2, dash: '3 3' }) + line(sx + 4, s2, hx, hy, { c: GRN, w: 4.5 });
  o += T(150, 156, '경로차', { size: 12.5, fill: GRN }) + line(132, 148, (sx + 4 + hx) / 2 + 3, (s2 + hy) / 2 + 3, { c: GRN, w: 1 });
  o += dot(X, P, 4) + TS(X + 12, P + 4, 'P', { size: 13 }) + dot(X, 110, 4) + TS(X + 12, 114, 'O (밝음)', { size: 12 });
  o += line(sx + 4, 110, X, 110, { c: C.soft, w: 1, dash: '6 3' });
  return svg(450, 222, o);
};
const fringeBand = (x, y, w, h, color, spacing) => {
  const cx = x + w / 2; let o = rect(x, y, w, h, '#15171d');
  for (let u = 0; u < w; u += 1.5) { const d = (x + u - cx) / spacing, I = Math.cos(Math.PI * d) ** 2 * Math.exp(-((x + u - cx) ** 2) / (2 * (w * 0.3) ** 2)); if (I > 0.02) o += rect(x + u, y, 1.8, h, color, `opacity="${r1(Math.min(1, I * 1.15) * 10) / 10}"`); }
  return o + rect(x, y, w, h, 'none', `stroke="${C.ink}" stroke-width="1"`);
};
const c1Fringe = () => {
  let o = TE(78, 34, '빨간 빛', { size: 12.5, halo: '' }) + TE(78, 90, '파란 빛', { size: 12.5, halo: '' });
  o += fringeBand(88, 12, 320, 36, '#ff3b30', 40) + fringeBand(88, 68, 320, 36, '#3d8bff', 28);
  o += dim(248, 116, 288, 116, '무늬 간격', { size: 12, below: true }) + line(248, 48, 248, 122, { c: C.soft, w: 0.8, dash: '3 3' }) + line(288, 48, 288, 122, { c: C.soft, w: 0.8, dash: '3 3' });
  return svg(420, 138, o);
};
const c1Film = () => {
  let o = rect(20, 96, 420, 46, '#cdeaf7') + line(20, 96, 440, 96, { c: '#2f7fa8', w: 1.6 }) + line(20, 142, 440, 142, { c: '#2f7fa8', w: 1.6 });
  o += TS(28, 124, '얇은 막', { size: 12.5, halo: '' }) + TS(28, 40, '공기', { size: 12, fill: C.soft, halo: '' });
  o += ray([[120, 20], [186, 96]], { c: '#e08a00', w: 2.2 });
  o += ray([[186, 96], [252, 20]], { c: RED, w: 2.2 });
  o += ray([[186, 96], [212, 142]], { c: '#e08a00', w: 1.8 }) + ray([[212, 142], [238, 96]], { c: BLUE, w: 2.2 }) + ray([[238, 96], [304, 20]], { c: BLUE, w: 2.2 });
  o += T(108, 16, '들어온 빛', { size: 12 }) + T(266, 16, '① 윗면 반사', { size: 12, fill: RED, anchor: 'start' });
  o += TS(312, 44, '② 아랫면 반사', { size: 12, fill: BLUE });
  o += A(318, 62, 352, 62, { c: C.soft, w: 2 }) + TS(358, 60, '두 빛이', { size: 12 }) + TS(358, 76, '겹쳐 간섭', { size: 12 });
  o += dim(424, 96, 424, 142, '두께', { size: 12, off: -8 });
  return svg(460, 154, o);
};
const c1CD = () => {
  let o = '';
  const y = 150;
  o += rect(40, y, 300, 16, '#c9ced6', `stroke="${C.ink}" stroke-width="1"`);
  for (let x = 58; x < 330; x += 44) o += rect(x, y - 7, 22, 7, '#9aa3b0', `stroke="${C.ink}" stroke-width="1"`);
  o += dim(58, y + 28, 102, y + 28, '약 1.6 μm', { size: 12, below: true });
  for (const x of [113, 157, 201, 245]) {
    o += ray([[x - 46, 46], [x, y]], { c: '#8a8f99', w: 1.4 });
    o += ray([[x, y], [x + 22, 50]], { c: '#d9433a', w: 1.8 }) + ray([[x, y], [x + 78, 62]], { c: '#3d6fe0', w: 1.8 });
  }
  o += T(70, 34, '흰빛', { size: 12.5 }) + T(276, 38, '빨강이 보강', { size: 12, fill: '#c2342b' }) + TS(334, 70, '파랑이 보강', { size: 12, fill: '#2b55c0' });
  o += TS(350, y + 12, 'CD 겉면', { size: 12, halo: '' });
  return svg(430, 198, o);
};
const i1Slit = () => {
  const k = img3W('slit', 0, 18, 470);
  let o = k.g;
  const [lx, ly] = k.at('laser'), [sx, sy] = k.at('slit'), [px, py] = k.at('screen'), [ax, ay] = k.at('dist0'), [bx, by] = k.at('dist1');
  o += T(lx, ly - 18, '레이저', { size: 12.5 }) + T(sx, sy - 10, '이중 슬릿', { size: 12.5 }) + T(px, py - 22, '스크린', { size: 12.5 });
  o += A((ax + bx) / 2, ay + 4, ax + 2, ay + 1, { c: C.soft, w: 1.2 }) + A((ax + bx) / 2, ay + 4, bx - 2, by + 1, { c: C.soft, w: 1.2 }) + T((ax + bx) / 2, ay + 23, '거리 1.0 m', { size: 12 });
  return svg(470, 470 * 584 / 1560 + 40, o);
};

// ── 2. 굴절과 렌즈
const c2Refract = () => {
  const ox = 200, oy = 100;
  let o = rect(30, oy, 340, 86, '#d9eef9') + line(30, oy, 370, oy, { c: '#2f7fa8', w: 1.6 });
  o += line(ox, 12, ox, 186, { c: C.soft, w: 1.2, dash: '6 4' }) + TS(ox + 6, 20, '법선', { size: 12, halo: '' });
  const i = 50 * Math.PI / 180, rr = Math.asin(Math.sin(i) / 1.5), L = 100;
  o += ray([[ox - L * Math.sin(i) * 1.1, oy - L * Math.cos(i) * 1.1], [ox, oy]], { c: '#d9433a', w: 2.4 });
  o += ray([[ox, oy], [ox + 88 * Math.sin(rr), oy + 88 * Math.cos(rr)]], { c: '#d9433a', w: 2.4 });
  o += line(ox, oy, ox + 74 * Math.sin(i), oy + 74 * Math.cos(i), { c: C.soft, w: 1, dash: '3 3' });
  const arc = (r, a0, a1) => path(`M${r1(ox + r * Math.sin(a0))} ${r1(oy - r * Math.cos(a0))}A${r} ${r} 0 0 1 ${r1(ox + r * Math.sin(a1))} ${r1(oy - r * Math.cos(a1))}`, { w: 1.3 });
  o += arc(34, -i, 0) + T(ox - 26, oy - 40, '입사각', { size: 12, anchor: 'end' });
  o += arc(46, Math.PI - rr, Math.PI) + T(ox + 6, oy + 72, '굴절각', { size: 12, anchor: 'start' });
  o += TS(40, oy - 10, '공기(빠름)', { size: 12.5, halo: '' }) + TS(40, oy + 24, '유리(느림)', { size: 12.5, halo: '' });
  return svg(390, 192, o);
};
const c2Rays = () => {
  let o = lensRays({ L: 215, y: 110, f: 58, u: 140, h: 56, x0: 14, x1: 420, lh: 84, rays: 'pcf' });
  o += T(75, 42, '물체', { size: 12.5 }) + T(215, 16, '볼록 렌즈', { size: 12.5 });
  o += TS(96, 60, '①', { size: 13, fill: '#d9433a' }) + TS(108, 90, '②', { size: 13, fill: '#1f7a52' }) + TS(176, 150, '③', { size: 13, fill: '#7b4bb0' });
  const v = 140 * 58 / 82; o += T(215 + v + 22, 110 + 56 * v / 140, '상', { size: 12.5, fill: BLUE });
  return svg(430, 212, o);
};
const c2Cases = () => {
  const cell_ = (x, y, title, u, h) => {
    const f = 30, L = x + 112, yy = y + 70;
    let o = box(x + 2, y + 2, 232, 132, { fill: '#fdfbf6', c: C.line, rx: 8 }) + TS(x + 10, y + 18, title, { size: 12.2, halo: '' });
    o += lensRays({ L, y: yy, f, u, h, x0: x + 8, x1: x + 228, lh: 44, rays: 'pc', F2: true });
    return o;
  };
  let o = cell_(0, 0, '① 2F보다 멀리', 84, 30) + cell_(236, 0, '② 2F', 60, 26) + cell_(0, 136, '③ F와 2F 사이', 48, 22) + cell_(236, 136, '④ F 안쪽(허상)', 18, 16);
  return svg(472, 272, o);
};
const c2Litho = () => {
  const film = '#e2a23c', resist = '#7ec27a', si = '#8b95a8';
  const step = (x, y, n, title, draw) => {
    let o = box(x + 2, y + 2, 148, 112, { fill: '#fdfbf6', c: C.line, rx: 8 }) + TS(x + 10, y + 19, `${n} ${title}`, { size: 12, halo: '' });
    const bx = x + 18, by = y + 80, w = 116;
    o += rect(bx, by, w, 22, si, `stroke="${C.ink}" stroke-width="1"`);
    return o + draw(bx, by, w);
  };
  const full = (bx, by, w, h, c) => rect(bx, by - h, w, h, c, `stroke="${C.ink}" stroke-width="1"`);
  const parts = (bx, y, h, c, xs) => xs.map(([a, b]) => rect(bx + a, y - h, b - a, h, c, `stroke="${C.ink}" stroke-width="1"`)).join('');
  const keep = [[14, 40], [76, 102]];
  let o = step(0, 0, '①', '막 입히기', (bx, by, w) => full(bx, by, w, 9, film));
  o += step(157, 0, '②', '감광액 바르기', (bx, by, w) => full(bx, by, w, 9, film) + full(bx, by - 9, w, 9, resist));
  o += step(314, 0, '③', '빛 쬐기', (bx, by, w) => full(bx, by, w, 9, film) + full(bx, by - 9, w, 9, resist) + parts(bx, by - 40, 6, '#23272e', keep)
    + [6, 52, 64, 110].map(u => A(bx + u, by - 56, bx + u, by - 20, { c: '#8a4fc4', w: 1.8, head: 6 })).join('') + TE(bx + w + 4, by - 41, '마스크', { size: 11 }));
  o += step(0, 116, '④', '현상', (bx, by, w) => full(bx, by, w, 9, film) + parts(bx, by - 9, 9, resist, keep));
  o += step(157, 116, '⑤', '식각', (bx, by) => parts(bx, by, 9, film, keep) + parts(bx, by - 9, 9, resist, keep));
  o += step(314, 116, '⑥', '감광액 없애기', (bx, by) => parts(bx, by, 9, film, keep));
  return svg(464, 232, o);
};
const i2Bench = () => {
  const k = img3W('bench', 0, 0, 460);
  let o = k.g;
  const [ox, oy] = k.at('object'), [lx, ly] = k.at('lens'), [sx, sy] = k.at('screen'), [ax, ay] = k.at('o'), [bx] = k.at('l'), [cx] = k.at('s');
  o += T(ox, oy - 22, '광원', { size: 12.5 }) + T(lx, ly - 6, '볼록 렌즈', { size: 12.5 }) + T(sx, Math.max(19, sy - 6), '스크린', { size: 12.5 });
  const h = 460 * 543 / 1476;
  o += dim(ax, h + 6, bx, h + 6, '광원~렌즈', { size: 12, below: true }) + dim(bx, h + 6, cx, h + 6, '렌즈~스크린', { size: 12, below: true });
  return svg(460, h + 26, o);
};

// ── 3. 이중성과 원자
const electron = (x, y, r = 5) => circ(x, y, r, BLUE, `stroke="${C.ink}" stroke-width="0.8"`) + T(x, y + 3.2, '−', { size: 10, fill: '#fff', halo: '' });
const c3Photo = () => {
  let o = '';
  const panel = (x, title, col, out) => {
    let p = box(x + 2, 2, 228, 164, { fill: '#fdfbf6', c: C.line, rx: 8 }) + head(x + 116, 22, title, { size: 12.5 });
    p += rect(x + 26, 124, 180, 22, '#c9ced6', `stroke="${C.ink}" stroke-width="1.2"`) + T(x + 116, 160, '금속판', { size: 12 });
    for (const u of [42, 76, 110]) { let d = `M${x + u} 36`; for (let i = 1; i <= 10; i++) d += `Q${x + u + i * 5 - 2.5 + (i % 2 ? 4 : -4)} ${36 + i * 8 - 4 - (i % 2 ? 4 : -4)} ${x + u + i * 5} ${36 + i * 8}`; p += path(d, { c: col, w: 1.8 }) + A(x + u + 45, 112, x + u + 52, 123, { c: col, w: 1.8, head: 7 }); }
    if (out) for (const [u, v] of [[176, 92], [200, 66], [150, 66]]) p += A(x + u - 16, v + 24, x + u - 3, v + 5, { c: BLUE, w: 1.4, head: 6 }) + electron(x + u, v);
    else p += T(x + 178, 100, '전자가', { size: 11.5 }) + T(x + 178, 115, '안 나옴', { size: 11.5 });
    return p;
  };
  o += panel(0, '문턱보다 낮은 진동수', '#d9433a', false) + panel(236, '문턱보다 높은 진동수', '#6a4fd0', true);
  o += T(214 + 236, 52, '광전자', { size: 11.5, anchor: 'end' });
  return svg(468, 170, o);
};
const c3Graph = () => {
  const G = graph({ x0: 52, y0: 166, w: 250, h: 126, xm: 10, ym: 6, ylo: -3, xticks: [], yticks: [0], xname: '빛의 진동수', yname: '최대 운동 에너지', grid: false });
  const X = G.X, Y = G.Y;
  let o = G.g;
  o += line(X(0), Y(-2.6), X(4), Y(0), { c: BLUE, w: 1.4, dash: '5 4' }) + line(X(4), Y(0), X(9.6), Y(3.64), { c: BLUE, w: 2.8 });
  o += dot(X(4), Y(0), 4, RED) + T(X(4) + 4, Y(0) + 18, '문턱 진동수', { size: 12, fill: RED, anchor: 'start' });
  o += dot(X(0), Y(-2.6), 4, BLUE) + TS(X(0) + 10, Y(-2.6) + 5, '−일함수', { size: 12 });
  o += TS(X(7.6), Y(1.4), '기울기 h', { size: 12, fill: BLUE });
  return svg(360, 240, o);
};
const c3CCD = () => {
  let o = '';
  const cap = (x, s) => T(x, 138, s, { size: 12, halo: '' });
  // 렌즈와 빛
  o += A(6, 44, 34, 60, { c: '#e08a00', w: 2 }) + A(6, 68, 34, 68, { c: '#e08a00', w: 2 }) + A(6, 94, 34, 78, { c: '#e08a00', w: 2 }) + lensShape(48, 69, 42) + cap(40, '렌즈');
  o += A(64, 69, 92, 69, { c: C.soft, w: 2.4 });
  // 화소 판
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) o += rect(100 + i * 23, 24 + j * 23, 21, 21, ['#e58a85', '#8fd09f', '#8fd09f', '#8fb0ea'][(j % 2) * 2 + (i % 2)], `stroke="${C.ink}" stroke-width="0.8" rx="2"`);
  o += cap(145, '화소(광자→전자)');
  o += A(198, 69, 226, 69, { c: C.soft, w: 2.4 });
  // 전하량 막대
  [52, 22, 68, 38].forEach((h, i) => { o += rect(236 + i * 18, 104 - h, 13, h, '#7ea6d8', `stroke="${C.ink}" stroke-width="0.8"`); });
  o += line(232, 104, 308, 104) + cap(270, '전하량 재기');
  o += A(316, 69, 344, 69, { c: C.soft, w: 2.4 });
  // 숫자
  o += box(354, 28, 92, 82, { fill: '#23272e', c: C.ink, rx: 8 });
  [['201', '  85'], ['255', '147'], ['  32', '190']].forEach((row, j) => { o += T(378, 52 + j * 23, row[0].trim(), { size: 13, fill: '#9fe0a8', halo: '' }) + T(422, 52 + j * 23, row[1].trim(), { size: 13, fill: '#9fe0a8', halo: '' }); });
  o += cap(400, '숫자 자료');
  return svg(452, 146, o);
};
const c3Matter = () => {
  let o = box(6, 56, 46, 44, { fill: '#39475a', rx: 6 }) + T(29, 118, '전자총', { size: 12 });
  for (const y of [68, 78, 88]) o += A(54, y, 140, y, { c: BLUE, w: 1.6, head: 7 });
  o += electron(84, 68) + electron(108, 88) + electron(70, 88);
  o += rect(146, 34, 8, 88, '#d8b45c', `stroke="${C.ink}" stroke-width="1"`) + T(150, 140, '얇은 금속박', { size: 12 });
  for (const [y2] of [[22], [50], [106], [134]]) o += line(154, 78, 300, y2, { c: BLUE, w: 1, dash: '4 3' });
  o += line(154, 78, 300, 78, { c: BLUE, w: 1.2 });
  const cx = 388, cy = 78;
  o += rect(318, 8, 140, 140, '#10181a', `rx="8" stroke="${C.ink}" stroke-width="1.2"`);
  o += circ(cx, cy, 9, '#c8ffe0');
  for (const [r, w, op] of [[25, 6, 0.95], [42, 5, 0.6], [58, 4, 0.35]]) o += circ(cx, cy, r, 'none', `stroke="#8ff0b8" stroke-width="${w}" opacity="${op}"`);
  o += T(388, 164, '형광 스크린의 둥근 무늬', { size: 12 }) + A(300, 78, 316, 78, { c: C.soft, w: 2, head: 7 });
  return svg(466, 170, o);
};
const c3EM = () => {
  const k = img3H('em', 250, 6, 182);
  let o = k.g;
  // 빛 현미경
  o += box(30, 170, 110, 18, { fill: '#39475a' }) + path('M62 170C40 140 44 96 76 76', { w: 11, c: '#4a5a70' }) + box(62, 134, 76, 10, { fill: '#c9ced6' });
  o += box(84, 40, 30, 78, { fill: '#e8ebef', rx: 5 }) + box(90, 24, 18, 18, { fill: '#39475a', rx: 3 }) + box(91, 118, 16, 14, { fill: '#c9ced6', rx: 2 }) + circ(99, 158, 9, '#ffe680', `stroke="${C.ink}" stroke-width="1.2"`);
  o += T(86, 206, '빛 현미경', { size: 12.5 }) + T(86, 222, '가시광선 · 유리 렌즈', { size: 12, w: 600 });
  o += T(358, 206, '전자 현미경', { size: 12.5 }) + T(358, 222, '전자의 물질파 · 자기 렌즈', { size: 12, w: 600 });
  o += line(200, 20, 200, 224, { c: C.line, w: 1 });
  return svg(470, 230, o);
};
const HLINES = [410, 434, 486, 656], HELINES = [447, 502, 588, 668];
const c3Spectra = () => {
  const x = 86, w = 370;
  let o = '';
  [['연속', 'cont', []], ['수소', 'emit', HLINES], ['헬륨', 'emit', HELINES]].forEach(([name, kind, lines], i) => {
    const y = 8 + i * 42; o += TE(x - 10, y + 20, name, { size: 13, halo: '' }) + spectrum(x, y, w, 30, { kind, lines });
  });
  for (const nm of [400, 500, 600, 700]) { const px = x + (nm - 390) / 310 * w; o += line(px, 122, px, 128, { w: 1 }) + T(Math.min(px, x + w - 14), 141, `${nm}`, { size: 12, w: 600 }); }
  o += TE(x - 10, 141, '파장(nm)', { size: 12, halo: '' });
  return svg(470, 148, o);
};
const c3Bohr = () => {
  const cx = 130, cy = 116;
  let o = '';
  [32, 62, 100].forEach((r, i) => { o += circ(cx, cy, r, 'none', `stroke="${C.soft}" stroke-width="1.2" stroke-dasharray="5 4"`) + TS(cx + r * 0.72 + 3, cy + r * 0.72 + 4, `n=${i + 1}`, { size: 12 }); });
  o += circ(cx, cy, 10, '#d9574a', `stroke="${C.ink}" stroke-width="1.2"`) + T(cx, cy + 4.5, '+', { size: 13, fill: '#fff', halo: '' });
  const a = -0.62, p3 = [cx + 100 * Math.cos(a), cy + 100 * Math.sin(a)], p2 = [cx + 62 * Math.cos(a), cy + 62 * Math.sin(a)];
  o += electron(p3[0], p3[1], 7) + A(p3[0] - 6, p3[1] + 4, p2[0] + 4, p2[1] - 3, { c: C.ink, w: 1.8, head: 7 }) + circ(p2[0], p2[1], 7, '#fff', `stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="3 2"`);
  let d = `M${p2[0] + 14} ${p2[1] + 2}`; for (let i = 1; i <= 8; i++) d += `q6 ${i % 2 ? -9 : 9} 12 0`; o += path(d, { c: '#d9433a', w: 2 }) + A(p2[0] + 108, p2[1] + 2, p2[0] + 126, p2[1] + 2, { c: '#d9433a', w: 2, head: 8 });
  o += T(p2[0] + 70, p2[1] - 14, '광자 방출', { size: 12.5, fill: '#c2342b' });
  return svg(330, 226, o);
};
const c3Levels = () => {
  const Y = { 1: 190, 2: 104, 3: 66, 4: 46, 5: 34, inf: 16 }, E = { 1: '−13.6', 2: '−3.40', 3: '−1.51', 4: '−0.85', 5: '−0.54', inf: '0' };
  let o = '';
  for (const n of [1, 2, 3, 4, 5, 'inf']) { o += line(60, Y[n], 390, Y[n], { c: C.ink, w: n === 'inf' ? 1 : 1.6, dash: n === 'inf' ? '5 4' : '' }); }
  for (const n of [1, 2, 3, 4, 'inf']) o += TE(52, Y[n] + 4, n === 'inf' ? 'n=∞' : `n=${n}`, { size: 12, halo: '' }) + TS(398, Y[n] + 4, `${E[n]} eV`, { size: 12, halo: '' });
  const drop = (x, a, b, c) => A(x, Y[a], x, Y[b], { c, w: 2, head: 8 });
  for (const [i, n] of [3, 4, 5].entries()) o += drop(92 + i * 20, n, 1, '#8a4fc4');
  [[3, 656], [4, 486], [5, 434]].forEach(([n, nm], i) => { o += drop(190 + i * 26, n, 2, wlColor(nm)); });
  for (const [i, n] of [4, 5].entries()) o += drop(316 + i * 20, n, 3, '#a8402f');
  o += T(112, 208, 'n=1로: 자외선', { size: 12, fill: '#7a3fb0' }) + T(216, 126, 'n=2로: 가시광선', { size: 12, fill: '#2b55c0' }) + T(326, 86, 'n=3으로: 적외선', { size: 12, fill: '#a8402f' });
  return svg(462, 214, o);
};
const i3Spectro = () => {
  const k = img3W('tube', 0, 0, 440);
  let o = k.g;
  const [tx, ty] = k.at('tube'), [px, py] = k.at('power'), [sx, sy] = k.at('spectro');
  o += TS(tx + 14, ty - 8, '방전관', { size: 12.5 }) + T(sx, sy - 16, '간이 분광기', { size: 12.5 }) + TS(px + 12, py + 2, '전원 장치', { size: 12.5 });
  return svg(440, 440 * 697 / 1411, o);
};

// ── 4. 에너지띠와 반도체
const c4Split = () => {
  let o = '';
  const col = (x, title) => T(x, 186, title, { size: 12, halo: '' });
  o += A(20, 164, 20, 14, { c: C.ink, w: 1.6 }) + TS(28, 18, '에너지', { size: 12, halo: '' });
  for (const y of [60, 130]) o += line(56, y, 108, y, { w: 2 });
  o += col(82, '원자 1개');
  for (const y of [60, 130]) for (const d of [-7, -2.5, 2.5, 7]) o += line(178, y + d, 230, y + d, { w: 1.4 });
  o += col(204, '원자 몇 개');
  o += rect(308, 34, 72, 44, '#fff3d6', `stroke="${C.ink}" stroke-width="1.2"`) + rect(308, 112, 72, 40, '#7ea6d8', `stroke="${C.ink}" stroke-width="1.2"`);
  for (let y = 38; y < 78; y += 4) o += line(308, y, 380, y, { c: '#d9b96a', w: 0.7 });
  for (let y = 116; y < 152; y += 4) o += line(308, y, 380, y, { c: '#4a78b0', w: 0.7 });
  o += col(344, '고체(아주 많음)');
  o += TS(390, 60, '전도띠', { size: 12.5 }) + TS(390, 136, '원자가 띠', { size: 12.5 }) + dim(396, 80, 396, 110, '띠틈', { size: 12.5 });
  for (const [a, b] of [[112, 172], [236, 300]]) o += A(a, 96, b, 96, { c: C.soft, w: 2.4 });
  return svg(462, 194, o);
};
const c4Three = () => {
  let o = A(16, 170, 16, 12, { c: C.ink, w: 1.6 }) + TS(24, 16, '에너지', { size: 12, halo: '' });
  o += bands(100, 112, -12, { electrons: 0 }) + [66, 88, 110, 134].map(x => circ(x, 104, 4, BLUE)).join('') + T(100, 186, '도체', { size: 13, halo: '' }) + T(100, 202, '띠가 겹침', { size: 12, w: 600, halo: '' });
  o += bands(240, 122, 24, { electrons: 2, holes: 2 }) + dim(296, 98, 296, 122, '좁음', { size: 12 }) + T(240, 186, '반도체', { size: 13, halo: '' }) + T(240, 202, '전자 일부가 올라감', { size: 12, w: 600, halo: '' });
  o += bands(382, 132, 68) + dim(436, 64, 436, 132, '넓음', { size: 12 }) + T(382, 186, '부도체', { size: 13, halo: '' }) + T(382, 202, '거의 못 올라감', { size: 12, w: 600, halo: '' });
  o += rect(150, 6, 13, 13, '#fff3d6', `stroke="${C.ink}" stroke-width="1"`) + TS(168, 17, '전도띠', { size: 12, halo: '' }) + rect(236, 6, 13, 13, '#7ea6d8', `stroke="${C.ink}" stroke-width="1"`) + TS(254, 17, '원자가 띠', { size: 12, halo: '' });
  return svg(474, 210, o);
};
const atom = (x, y, sym, fill = '#e7ebf0') => circ(x, y, 15, fill, `stroke="${C.ink}" stroke-width="1.3"`) + T(x, y + 4.5, sym, { size: 12.5, halo: '' });
export function lattice(x0, y0, dopant, kind, { label = true } = {}) {
  const g = 58; let o = '';
  const P = (i, j) => [x0 + i * g, y0 + j * g];
  const bondE = (a, b, skip) => { const [x1, y1] = a, [x2, y2] = b, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, horiz = y1 === y2; let s = line(x1, y1, x2, y2, { c: C.line, w: 7 });
    [-1, 1].forEach(k => { if (skip && k === 1) s += circ(mx + (horiz ? k * 6 : 0), my + (horiz ? 0 : k * 6), 3.6, '#fff', `stroke="${RED}" stroke-width="1.6"`); else s += circ(mx + (horiz ? k * 6 : 0), my + (horiz ? 0 : k * 6), 2.8, C.ink); }); return s; };
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    if (i < 2) o += bondE(P(i, j), P(i + 1, j), kind === 'p' && i === 1 && j === 1);
    if (j < 2) o += bondE(P(i, j), P(i, j + 1), false);
  }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const [x, y] = P(i, j); o += (i === 1 && j === 1) ? atom(x, y, dopant, '#ffe08a') : atom(x, y, 'Si'); }
  if (kind === 'n') o += electron(x0 + g + 27, y0 + g - 27, 6.5);
  if (label) {
    const tx = x0 + g, ty = y0 + 2 * g + 34;
    o += T(tx, ty, kind === 'n' ? '남는 전자 1개 (n형)' : '빈자리(양공) 1개 (p형)', { size: 12.5, halo: '' });
  }
  return o;
}
const c4Doping = () => svg(460, 172, lattice(40, 20, 'P', 'n') + lattice(300, 20, 'B', 'p'));
const carriers = (x, y, w, h, type) => {
  let o = '';
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const cx = x + w * (i + 0.5) / 3, cy = y + h * (j + 0.5) / 2; o += type === 'h' ? circ(cx, cy, 5, '#fff', `stroke="${RED}" stroke-width="1.8"`) + T(cx, cy + 3.2, '+', { size: 9.5, fill: RED, halo: '' }) : electron(cx, cy); }
  return o;
};
export function pnPanel(x, forward, { name = true } = {}) {
  let o = name ? head(x + 110, 16, forward ? '순방향: 전류 흐름' : '역방향: 흐르지 않음', { size: 12.5 }) : '';
  const y = 30, h = 56;
  o += rect(x + 20, y, 90, h, '#fde3df', `stroke="${C.ink}" stroke-width="1.3"`) + rect(x + 110, y, 90, h, '#dde9fa', `stroke="${C.ink}" stroke-width="1.3"`);
  o += T(x + 30, y + h - 6, 'p', { size: 13, halo: '' }) + T(x + 190, y + h - 6, 'n', { size: 13, halo: '' });
  if (forward) o += carriers(x + 46, y, 62, h - 8, 'h') + carriers(x + 112, y, 62, h - 8, 'e') + A(x + 58, y + h + 9, x + 98, y + h + 9, { c: RED, w: 1.8, head: 7 }) + A(x + 162, y + h + 9, x + 122, y + h + 9, { c: BLUE, w: 1.8, head: 7 });
  else o += carriers(x + 24, y, 52, h - 8, 'h') + carriers(x + 144, y, 52, h - 8, 'e') + rect(x + 84, y + 1, 52, h - 2, '#fff', 'opacity=".55"') + A(x + 96, y + h + 9, x + 60, y + h + 9, { c: RED, w: 1.8, head: 7 }) + A(x + 124, y + h + 9, x + 160, y + h + 9, { c: BLUE, w: 1.8, head: 7 });
  const by = 124;
  o += wire([[x + 20, y + h / 2], [x + 6, y + h / 2], [x + 6, by], [x + 214, by], [x + 214, y + h / 2], [x + 200, y + h / 2]]);
  o += cell(x + 110, by, { plusRight: !forward, label: true });
  return o;
}
const c4PN = () => svg(460, 146, pnPanel(2, true) + line(230, 6, 230, 140, { c: C.line, w: 1 }) + pnPanel(238, false));
const sineHalf = (x0, x1, y0, amp, period, half) => { const pts = []; for (let x = x0; x <= x1; x += 2) { let v = Math.sin((x - x0) / period * 2 * Math.PI) * amp; if (half && v < 0) v = 0; pts.push([x, y0 - v]); } return pts; };
const c4Rect = () => {
  let o = '';
  const g = (y, name, half) => A(96, y, 408, y, { c: C.ink, w: 1.2, head: 7 }) + A(96, y + 34, 96, y - 36, { c: C.ink, w: 1.2, head: 7 }) + poly(sineHalf(96, 392, y, 26, 100, half), { c: half ? RED : BLUE, w: 2.4 }) + TE(84, y - 4, name, { size: 12, halo: '' }) + TS(394, y + 17, '시간', { size: 12, halo: '' });
  o += g(48, '교류 전류', false) + g(136, '정류한 전류', true);
  return svg(430, 176, o);
};
const i4Circuit = () => {
  const k = img3W('circuit', 0, 24, 450);
  let o = k.g;
  const [bx, by] = k.at('battery'), [sx, sy] = k.at('sw'), [rx, ry] = k.at('resistor'), [lx, ly] = k.at('led');
  o += T(bx, by - 8, '전지', { size: 12.5 }) + T(sx, sy - 8, '스위치', { size: 12.5 }) + T(rx, ry - 9, '저항', { size: 12.5 }) + T(lx, ly - 12, 'LED', { size: 12.5 });
  return svg(450, 450 * 539 / 1414 + 24, o);
};

// ── 5. 특수 상대성
const c5Frame = () => {
  let o = line(10, 150, 450, 150, { w: 2 });
  o += box(60, 46, 260, 84, { fill: '#e9eef6', rx: 12 }) + [110, 250].map(x => circ(x, 136, 13, '#3b4046') + circ(x, 136, 5, '#d5dade')).join('');
  o += A(326, 66, 396, 66, { c: C.ink, w: 3 }) + T(366, 56, '기차 속력 v', { size: 12.5 });
  const man = (x, y, c) => circ(x, y - 40, 7, C.skin, `stroke="${C.ink}" stroke-width="1"`) + path(`M${x} ${y - 33}V${y - 12}M${x} ${y - 12}l-8 12M${x} ${y - 12}l8 12M${x - 10} ${y - 26}H${x + 10}`, { w: 2.2, c });
  o += man(96, 128, BLUE) + man(422, 150, '#2e7d52');
  o += box(116, 92, 22, 14, { fill: '#39475a', rx: 3 }) + A(140, 99, 262, 99, { c: '#e0a100', w: 3.2 }) + T(200, 88, '손전등의 빛', { size: 12 });
  o += T(190, 30, '기차 안: 빛의 속력 c', { size: 12.5, fill: BLUE }) + T(380, 176, '땅: 빛의 속력도 c (v + c가 아님)', { size: 12.5, fill: '#2e7d52', anchor: 'middle' });
  return svg(520, 184, o);
};
export function lightClock(x, { top = 34, bot = 150, shift = 0, w = 44, label = true } = {}) {
  let o = '';
  const mirror = (cx, y) => rect(cx - w / 2, y - 4, w, 8, '#9aa3b0', `stroke="${C.ink}" stroke-width="1.2" rx="2"`);
  o += mirror(x, top) + mirror(x, bot);
  if (shift) {
    for (const k of [1, 2]) o += rect(x + shift * k / 2 - w / 2, top - 4, w, 8, '#d5dae2', `stroke="${C.soft}" stroke-width="1" stroke-dasharray="3 2" rx="2"`) + rect(x + shift * k / 2 - w / 2, bot - 4, w, 8, '#d5dae2', `stroke="${C.soft}" stroke-width="1" stroke-dasharray="3 2" rx="2"`);
    o += ray([[x, bot - 5], [x + shift / 2, top + 5]], { c: '#e0a100', w: 2.6 }) + ray([[x + shift / 2, top + 5], [x + shift, bot - 5]], { c: '#e0a100', w: 2.6 });
  } else o += A(x - 6, bot - 5, x - 6, top + 5, { c: '#e0a100', w: 2.4, head: 8 }) + A(x + 6, top + 5, x + 6, bot - 5, { c: '#e0a100', w: 2.4, head: 8 });
  return o;
}
const c5Clock = () => {
  let o = lightClock(74) + T(74, 18, '함께 타고 볼 때', { size: 12.5 }) + T(74, 176, '빛이 곧게 왕복', { size: 12 });
  o += line(160, 10, 160, 184, { c: C.line, w: 1 });
  o += lightClock(222, { shift: 190 }) + T(318, 18, '밖에서 볼 때', { size: 12.5 }) + A(330, 176 - 2, 420, 176 - 2, { c: C.ink, w: 1.8 }) + TE(322, 178, '우주선의 운동', { size: 12, halo: '' }) + T(318, 100, '더 긴 길', { size: 12.5, fill: '#a26a00' });
  return svg(450, 186, o);
};
export function rocket(x, y, len, { c = '#e9edf2', h = 30, flame = true } = {}) {
  const x0 = x - len / 2, x1 = x + len / 2;
  let o = flame ? path(`M${x0} ${y - 8}Q${x0 - 34} ${y} ${x0} ${y + 8}z`, { c: '#e08a00', w: 1, fill: '#ffc94d' }) : '';
  o += path(`M${x0} ${y - h / 2}H${x1 - len * 0.22}Q${x1} ${y - h / 4} ${x1} ${y}Q${x1} ${y + h / 4} ${x1 - len * 0.22} ${y + h / 2}H${x0}z`, { w: 1.4, fill: c });
  o += path(`M${x0} ${y - h / 2}l${len * 0.16} 0l-${len * 0.16} -${h * 0.36}zM${x0} ${y + h / 2}l${len * 0.16} 0l-${len * 0.16} ${h * 0.36}z`, { w: 1.2, fill: '#d2432f' });
  for (const k of [0.36, 0.52, 0.68]) o += circ(x0 + len * k, y, h * 0.15, '#9fd4f2', `stroke="${C.ink}" stroke-width="1"`);
  return o;
}
const c5Contract = () => {
  let o = TS(6, 18, '① 우주선이 정지해 보일 때', { size: 12.5, halo: '' }) + rocket(220, 52, 220, { flame: false }) + dim(110, 82, 330, 82, '고유 길이', { size: 12.5, below: true });
  o += TS(6, 124, '② 우주선이 빠르게 지나갈 때', { size: 12.5, halo: '' }) + rocket(220, 154, 150) + dim(145, 184, 295, 184, '짧게 재어짐', { size: 12.5, below: true });
  o += A(320, 154, 392, 154, { c: C.ink, w: 2.4 }) + T(356, 144, '운동 방향', { size: 12 });
  o += line(110, 82, 110, 184, { c: C.soft, w: 0.8, dash: '3 4' }) + line(330, 82, 330, 130, { c: C.soft, w: 0.8, dash: '3 4' });
  return svg(440, 206, o);
};
const c5Muon = () => {
  let o = '';
  const panel = (x, title, gap, note) => {
    let p = box(x + 2, 2, 224, 188, { fill: '#fdfbf6', c: C.line, rx: 8 }) + head(x + 114, 20, title);
    const top = 160 - gap;
    p += rect(x + 16, 160, 196, 14, '#a9d47f', `stroke="${C.ink}" stroke-width="1"`) + rect(x + 16, top, 196, gap, '#dcefff', 'opacity=".8"') + line(x + 16, top, x + 212, top, { c: '#3d8bff', w: 1.4, dash: '6 4' });
    p += circ(x + 60, top, 6, '#b06ad0', `stroke="${C.ink}" stroke-width="1"`) + A(x + 60, top + 8, x + 60, 158, { c: '#7b4a9a', w: 1.8 }) + TS(x + 68, top + 16, '뮤온', { size: 12 });
    p += dim(x + 150, top, x + 150, 160, note, { size: 12 });
    return p;
  };
  o += panel(0, '지표에서 볼 때', 110, '약 10 km') + panel(236, '뮤온이 볼 때', 46, '짧아짐');
  o += T(114, 186, '뮤온의 수명이 늘어난다', { size: 12, fill: '#7b4a9a' }) + T(350, 186, '대기의 두께가 줄어든다', { size: 12, fill: '#7b4a9a' });
  return svg(462, 194, o);
};
const i5Clock = () => {
  const u = 9, top = 34, bot = 34 + 10 * u;
  let o = '';
  const panel = (x, shift, title) => {
    let p = '';
    for (let j = 0; j <= 10; j++) p += line(x - u, top + j * u, x + (shift + 1) * u, top + j * u, { c: C.line, w: 0.7 });
    for (let i = -1; i <= shift + 1; i++) p += line(x + i * u, top, x + i * u, bot, { c: C.line, w: 0.7 });
    p += line(x - 7, top, x + 7, top, { w: 4 }) + line(x - 7, bot, x + 7, bot, { w: 4 });
    if (shift) p += line(x + shift * u - 7, top, x + shift * u + 7, top, { c: C.soft, w: 4 }) + line(x + shift * u - 7, bot, x + shift * u + 7, bot, { c: C.soft, w: 4 })
      + poly([[x, bot], [x + shift * u / 2, top], [x + shift * u, bot]], { c: '#e0a100', w: 2.6 }) + dim(x, bot + 14, x + shift * u, bot + 14, `${shift}칸`, { size: 12, below: true });
    else p += line(x, bot, x, top, { c: '#e0a100', w: 3 });
    p += T(x + shift * u / 2, 16, title, { size: 12.5 });
    return p;
  };
  o += panel(52, 0, '정지') + panel(138, 8, '느리게') + panel(298, 15, '빠르게');
  o += TE(38, top + 50, '10칸', { size: 12, halo: '' });
  return svg(456, bot + 34, o);
};

// ── 융합: 카메라 속 빛의 길
const sCamera = () => {
  const k = img3W('sensor', 150, 2, 300);
  let o = k.g;
  const [lx, ly] = k.at('lens'), [sx, sy] = k.at('sensor');
  const h = 300 * 769 / 1332;
  o += TS(lx + 12, ly, '렌즈', { size: 12.5 }) + TS(sx + 22, sy + 14, '영상 센서', { size: 12.5 });
  const steps = [['① 렌즈', '상을 맺는다'], ['② 화소', '광자 → 전자'], ['③ 회로', '전자 → 숫자'], ['④ 메모리', '저장·전송']];
  steps.forEach(([a, b], i) => { const y = 6 + i * 44; o += box(6, y, 122, 34, { fill: '#eef4ee', c: '#2e7d52', rx: 7 }) + T(67, y + 14, a, { size: 12, halo: '' }) + T(67, y + 28, b, { size: 11.5, w: 600, halo: '' }); if (i < 3) o += A(67, y + 34, 67, y + 44, { c: '#2e7d52', w: 2, head: 6 }); });
  return svg(456, Math.max(h + 6, 178), o);
};

export const FIGC = {
  map, c1Pulse, c1InOut, c1Slit, c1Fringe, c1Film, c1CD, i1Slit: fitQ(i1Slit, 340), c2Refract, c2Rays, c2Cases, c2Litho, i2Bench: fitQ(i2Bench, 340),
  c3Photo, c3Graph, c3CCD, c3Matter, c3EM, c3Spectra, c3Bohr, c3Levels, i3Spectro: fitQ(i3Spectro, 340),
  c4Split, c4Three, c4Doping, c4PN, c4Rect, i4Circuit: fitQ(i4Circuit, 340), c5Frame, c5Clock, c5Contract, c5Muon, i5Clock: fitQ(i5Clock, 340), sCamera,
};
