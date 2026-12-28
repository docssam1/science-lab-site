// 물리학 2단원 개념·탐구·읽기 그림
import { C, svg, SHOTS, put, imgW, r1, fitQ, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, F, dim, ground, pill, graph, tag,
  charge, wire, node, res, cell, capS, lamp, meterS, sw, magnet, coil, odot, ocross, compass, galvo, curve, fn, WIRE } from './phy-u02.fig-lib.js';

// ── 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['전기장과 전위', '#e6f1ea', '#2e7d52', ['전하 사이의 힘', ['두 점의 전위 차', '전위차', '㉠'], 'W = qV', '(+)는 낮은 전위로']],
    ['회로와 축전기', '#e8eefb', '#2f5fb0', ['직렬·병렬 연결', ['1초에 바꾸는 에너지', '소비 전력', '㉡'], '전기 안전', '축전기의 충전']],
    ['전류와 자기', '#fbeedd', '#a85d16', ['자성체 3종류', '전류 → 자기장', ['자기장 속 전류가', '힘', '㉢'], '전동기·스피커']],
    ['전자기 유도', '#f2e8f6', '#7b4a9a', ['자기장의 변화', ['코일에 생기는', '유도 전류', '㉣'], '변화를 방해', '무선 충전·통신']],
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
        o += box(x + 6, y, w - 12, 40, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 15, pre, { size: 11.5, w: 600, halo: '' });
        if (blank) o += box(cx - 36, y + 20, 72, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 33, answer ? word : mark, { size: 12, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 33, word, { size: 12.5, fill: c, halo: '' });
        y += 44;
      } else { o += box(x + 6, y, w - 12, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 22, it, { size: 11.5, halo: '' }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 202, o);
}

// ── 1. 전기장과 전위차
const l1Force = () => {
  const s = put.fit('charged-balls', 0, 4, 200, 146), a = s.at('a'), b = s.at('b');
  let o = s.g + F(a[0] - 9, a[1], -34, 0, '') + F(b[0] + 9, b[1], 34, 0, '') + T(100, 166, '같은 종류: 서로 민다', { size: 13 });
  const x = 262;
  o += line(x - 30, 18, x + 210, 18, { w: 2 });
  for (let k = x - 28; k < x + 205; k += 12) o += line(k, 17, k + 6, 10, { c: C.soft, w: 1 });
  const p1 = [x + 62, 108], p2 = [x + 144, 108];
  o += line(x + 34, 18, ...p1, { c: '#5a4a38', w: 1.3 }) + line(x + 172, 18, ...p2, { c: '#5a4a38', w: 1.3 })
    + charge(...p1, '+', { r: 12 }) + charge(...p2, '-', { r: 12 }) + A(p1[0] + 14, p1[1], p1[0] + 30, p1[1], { c: RED, w: 2.6, head: 7 }) + A(p2[0] - 14, p2[1], p2[0] - 30, p2[1], { c: RED, w: 2.6, head: 7 })
    + T(x + 103, 166, '다른 종류: 서로 끈다', { size: 13 });
  o += line(232, 10, 232, 168, { c: C.line, w: 1 });
  return svg(480, 176, o);
};
const l1Field = () => {
  const panel = (cx, sign, name) => {
    const cy = 108;
    let o = T(cx, 18, name, { size: 13, halo: '' });
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, ux = Math.cos(a), uy = Math.sin(a);
      for (const [r0, len] of [[24, 30], [66, 14]]) {
        const p = [cx + ux * r0, cy + uy * r0], q = [cx + ux * (r0 + len), cy + uy * (r0 + len)];
        o += sign === '+' ? A(...p, ...q, { c: GRN, w: 2.2, head: 8 }) : A(...q, ...p, { c: GRN, w: 2.2, head: 8 });
      }
    }
    return o + charge(cx, cy, sign, { r: 15 });
  };
  return svg(480, 196, panel(118, '+', '(+)전하 주위: 바깥으로') + panel(362, '-', '(−)전하 주위: 안으로') + line(240, 14, 240, 190, { c: C.line, w: 1 }));
};
const l1Hill = () => {
  let o = '';
  // 비스듬한 언덕
  o += path('M40 46 L420 168 L40 168 Z', { fill: '#eef5ef', c: '#2e7d52', w: 1.6 });
  o += line(20, 168, 460, 168, { w: 1.6 });
  o += charge(86, 46, '+', { r: 13 }) + T(106, 40, '(+)전하', { anchor: 'start', size: 12.5 }) + A(112, 66, 190, 90, { c: RED, w: 2.6 }) + T(150, 70, '힘', { fill: RED, anchor: 'start' });
  o += T(34, 30, '전위가 높은 곳', { size: 13, anchor: 'start' }) + T(418, 156, '전위가 낮은 곳', { size: 13, anchor: 'end' });
  o += A(446, 160, 446, 44, { c: C.soft, w: 1.6, head: 8 }) + T(446, 32, '전위', { size: 12.5 });
  o += A(120, 188, 340, 188, { c: GRN, w: 2.6 }) + T(230, 206, '전기장의 방향 = 전위가 낮아지는 방향', { fill: GRN, size: 13 });
  return svg(480, 214, o);
};
const l1Loop = () => {
  let o = '';
  // 회로
  o += wire([[36, 66], [36, 40], [190, 40], [190, 66]]) + wire([[36, 98], [36, 128], [190, 128], [190, 98]]) + wire([[190, 66], [190, 98]]);
  o += cell(36, 82, '', { vert: true }) + T(16, 66, '전지', { size: 12.5 }) + res(110, 40, 'R₁') + res(190, 82, 'R₂', { vert: true }) + node(36, 40) + node(190, 40) + node(190, 128) + node(36, 128);
  o += T(36, 30, 'a', { size: 13 }) + T(202, 34, 'b', { size: 13 }) + T(204, 146, 'c', { size: 13 }) + T(28, 146, 'd', { size: 13 });
  // 그래프: 전위를 회로를 따라
  const g = graph({ x0: 272, y0: 148, w: 176, h: 108, xm: 4, ym: 8, yname: '전위(V)' });
  o += g.g;
  o += curve(g, [[0, 0], [0.5, 6], [1.2, 6], [1.8, 2], [2.8, 2], [3.4, 0], [4, 0]]);
  for (const [u, t] of [[0, 'd'], [0.85, 'a'], [2.3, 'b'], [3.7, 'c']]) o += T(g.X(u), 166, t, { size: 13 });
  o += T(g.X(2), 182, '회로를 따라 간 위치', { size: 12 });
  o += line(g.X(0), g.Y(6), g.X(0.5), g.Y(6), { c: C.line, dash: '4 3' }) + TE(g.X(0) - 6, g.Y(6) + 4, '6', { size: 12 }) + TE(g.X(0) - 6, g.Y(2) + 4, '2', { size: 12 });
  o += T(g.X(0.75), g.Y(6) - 10, '전지에서 올라감', { size: 11.5, fill: GRN }) + T(g.X(3.4), g.Y(2) - 10, '저항에서 내려감', { size: 11.5, fill: RED });
  return svg(480, 188, o);
};

// ── 2. 회로와 축전기
const l2Vi = () => {
  const g = graph({ x0: 58, y0: 150, w: 270, h: 118, xm: 6, ym: 0.6, xticks: [0, 2, 4, 6], yticks: [0.2, 0.4, 0.6], xname: '전압(V)', yname: '전류(A)' });
  let o = g.g;
  o += curve(g, [[0, 0], [6, 0.6]], { c: BLUE }) + curve(g, [[0, 0], [6, 0.3]], { c: RED });
  o += T(g.X(5.2), g.Y(0.55) - 8, '10 Ω', { fill: BLUE, anchor: 'end' }) + T(g.X(5.2), g.Y(0.26) + 14, '20 Ω', { fill: RED });
  return svg(360, 190, o);
};
const l2Boards = () => {
  const s = put.fit('board-series', 0, 8, 228, 130), p = put.fit('board-parallel', 252, 8, 228, 130);
  let o = s.g + p.g + T(114, 156, '직렬: 길이 하나', { size: 13 }) + T(366, 156, '병렬: 길이 둘', { size: 13 });
  for (const k of ['A', 'B']) { const q = s.at(k), r = p.at(k); o += tag(q[0] - 24, q[1], k, { r: 9, size: 11.5 }) + tag(r[0] - 28, r[1], k, { r: 9, size: 11.5 }); }
  return svg(480, 164, o);
};
const l2Power = () => {
  let o = '';
  // 직렬
  o += T(116, 16, '직렬: 전류 0.3 A가 같다', { size: 13 });
  o += wire([[24, 48], [208, 48], [208, 118], [24, 118], [24, 48]]) + cell(116, 118, '12 V') + res(76, 48, '10 Ω', { ly: 36 }) + res(156, 48, '30 Ω', { ly: 36 });
  o += pill(76, 78, '0.9 W', { fill: '#eef5ef' }) + pill(156, 78, '2.7 W', { fill: '#fdeee6', c: RED });
  // 병렬
  o += T(362, 16, '병렬: 전압 12 V가 같다', { size: 13 });
  o += wire([[270, 118], [270, 44], [454, 44], [454, 118], [270, 118]]) + wire([[270, 80], [454, 80]]) + node(270, 80) + node(454, 80) + cell(362, 118, '12 V') + res(362, 44, '10 Ω', { ly: 32 }) + res(362, 80, '30 Ω', { ly: 68 });
  o += pill(420, 44, '14.4 W', { fill: '#fdeee6', c: RED, size: 11.5 }) + pill(420, 80, '4.8 W', { fill: '#eef5ef', size: 11.5 });
  o += line(238, 10, 238, 152, { c: C.line, w: 1 });
  return svg(480, 156, o);
};
const l2Home = () => {
  const s = put.fit('multitap', 0, 24, 410, 178), k = s.at('kettle'), h = s.at('heater'), d = s.at('dryer'), st = s.at('strip');
  let o = s.g + pill(k[0], k[1] - 36, '전기 주전자 1100 W', { size: 11.5 }) + pill(h[0], h[1] - 44, '난방기 1650 W', { size: 11.5 }) + pill(d[0] + 4, d[1] - 22, '헤어드라이어 1320 W', { size: 11.5 })
    + pill(st[0], st[1] + 26, '멀티탭(병렬)', { size: 11.5, fill: '#eef5ef' });
  return svg(420, 224, o);
};
const l2Cap = () => {
  const panel = (x, title, charging) => {
    let o = T(x + 112, 16, title, { size: 13 });
    const y1 = 52, y2 = 126, lx = x + 34, rx = x + 190;
    o += wire([[lx, y1], [lx, y2], [x + 100, y2]]) + wire([[x + 124, y2], [rx, y2], [rx, y1], [lx, y1]]);
    o += charging ? cell(x + 112, y1, '', { flip: false }) : res(x + 112, y1, '전구·저항', { ly: 40 });
    if (charging) o += T(x + 112, 36, '전지', { size: 12.5 });
    // 축전기 (아래쪽 두 판)
    o += rect(x + 96, y2 - 20, 7, 40, '#9aa6b4', `stroke="${C.ink}" stroke-width="1.2"`) + rect(x + 121, y2 - 20, 7, 40, '#9aa6b4', `stroke="${C.ink}" stroke-width="1.2"`);
    for (const yy of [-12, 0, 12]) o += T(x + 89, y2 + yy + 4, '+', { fill: RED, size: 13, halo: '' }) + T(x + 137, y2 + yy + 4, '−', { fill: BLUE, size: 13, halo: '' });
    o += T(x + 112, y2 + 40, '축전기', { size: 12.5 });
    // 전자 이동
    o += charging ? A(x + 70, y2 + 10, x + 46, y2 + 10, { c: BLUE, w: 2.4, head: 7 }) + A(x + 176, y2 - 6, x + 176, y2 - 38, { c: BLUE, w: 2.4, head: 7 }) + T(x + 112, 182, '전자가 도선으로 옮겨 가며 저장', { size: 12 })
      : A(x + 46, y2 + 10, x + 70, y2 + 10, { c: BLUE, w: 2.4, head: 7 }) + A(x + 176, y2 - 38, x + 176, y2 - 6, { c: BLUE, w: 2.4, head: 7 }) + T(x + 112, 182, '전자가 되돌아가며 에너지를 냄', { size: 12 });
    return o;
  };
  return svg(480, 190, panel(0, '충전', true) + panel(252, '방전', false) + line(244, 10, 244, 184, { c: C.line, w: 1 }));
};
const l2Touch = () => {
  const c = put.fit('capacitors', 0, 14, 260, 100), t = put.fit('touch', 270, 14, 200, 90);
  const cam = c.at('camera'), pl = t.at('phoneL'), pr = t.at('phoneR');
  let o = c.g + t.g + pill(c.at('mid')[0], 130, '여러 가지 축전기', { size: 11.5 }) + pill(cam[0], 130, '카메라 플래시', { size: 11.5 })
    + pill(pl[0], 118, '손가락: 반응', { size: 11.5, fill: '#eef5ef' }) + pill(pr[0] + 6, 118, '막대: 무반응', { size: 11.5 });
  return svg(480, 146, o);
};

// ── 3. 자성과 전류
const l3Domain = () => {
  const panel = (x, name, kind) => {
    let o = box(x, 24, 150, 112, { fill: '#faf6ea', c: C.line }) + T(x + 75, 16, name, { size: 13 });
    const rows = [[0, 1], [1, 0]];
    let k = 0;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const cx = x + 24 + i * 34, cy = 46 + j * 34;
      let ang;
      if (kind === 'ferro') ang = 0 + ((i * 7 + j * 3) % 3 - 1) * 8;
      else if (kind === 'para') ang = [20, -60, 110, -15, 75, -100, 40, -30, 140, 0, -80, 55][k];
      else ang = 180;
      k++;
      const a = ang * Math.PI / 180, len = kind === 'dia' ? 8 : 12;
      o += A(cx - Math.cos(a) * len, cy + Math.sin(a) * len, cx + Math.cos(a) * len, cy - Math.sin(a) * len, { c: kind === 'dia' ? BLUE : RED, w: 2, head: 6 });
    }
    return o;
  };
  let o = panel(2, '강자성(자기장 걸 때)', 'ferro') + panel(165, '상자성', 'para') + panel(328, '반자성', 'dia');
  o += A(150, 156, 300, 156, { c: GRN, w: 2.6 }) + T(225, 174, '바깥에서 건 자기장', { fill: GRN, size: 12.5 });
  return svg(480, 182, o);
};
const l3Crane = () => {
  const s = put.fit('crane', 0, 0, 300, 190), m = s.at('magnet'), sc = s.at('scrap');
  let o = s.g + line(m[0] + 30, m[1] - 24, 330, 58, { c: C.soft }) + TS(334, 56, '전자석', { size: 13 }) + TS(334, 72, '(연철 심)', { size: 12 })
    + line(sc[0] + 36, sc[1] + 10, 330, 140, { c: C.soft }) + TS(334, 144, '달라붙은 고철', { size: 13 });
  return svg(430, 196, o);
};
const l3Graphite = () => {
  const s = put.fit('graphite', 0, 0, 300, 160), p = s.at('plate'), m = s.at('magnets'), g = s.at('gap');
  let o = s.g + line(p[0], p[1] + 6, 320, 30, { c: C.soft }) + TS(324, 34, '흑연 조각', { size: 13 })
    + line(g[0] + 90, g[1] + 16, 320, 86, { c: C.soft }) + TS(324, 90, '떠 있다(간격)', { size: 13 })
    + line(m[0], m[1] + 14, 320, 132, { c: C.soft }) + TS(324, 136, '센 자석 4개', { size: 13 });
  return svg(430, 164, o);
};
const l3Fields = () => {
  let o = '';
  // 직선 도선: ⊙
  o += T(78, 16, '직선 도선(⊙)', { size: 13 });
  const c = [78, 96];
  for (const r of [24, 42, 60]) o += circ(...c, r, 'none', `stroke="${GRN}" stroke-width="1.5"`);
  for (const r of [24, 42, 60]) o += A(c[0] + r, c[1] + 6, c[0] + r, c[1] - 8, { c: GRN, w: 2, head: 8 }) + A(c[0] - r, c[1] - 6, c[0] - r, c[1] + 8, { c: GRN, w: 2, head: 8 });
  o += odot(...c, 11);
  // 원형 도선
  o += T(238, 16, '원형 도선', { size: 13 });
  o += circ(238, 96, 48, 'none', `stroke="${C.ink}" stroke-width="3"`);
  o += A(286, 100, 284, 76, { c: RED, w: 3, head: 10 }) + T(302, 98, 'I', { fill: RED, size: 14 });
  o += odot(238, 96, 9, GRN) + T(238, 122, '중심: 나옴', { fill: GRN, size: 12 });
  // 솔레노이드
  o += T(402, 16, '솔레노이드', { size: 13 });
  o += coil(350, 96, 104, 48, 8);
  o += wire([[350, 120], [346, 142]]) + wire([[454, 72], [462, 56]]);
  o += A(370, 96, 446, 96, { c: GRN, w: 2.6 }) + pill(456, 96, 'N', { size: 13, fill: '#fdeee6', c: RED }) + pill(344, 96, 'S', { size: 13, fill: '#e8eefb', c: BLUE });
  o += T(402, 160, '앞면 전류가 아래로 → 오른쪽이 N', { size: 12, fill: C.soft });
  return svg(480, 168, o);
};
const l3Force = () => {
  let o = '';
  o += magnet(10, 56, 90, 46, 'S', { marks: false }) + T(55, 85, 'N', { size: 20, fill: '#fff', halo: '' });
  o += magnet(380, 56, 90, 46, 'N', { marks: false }) + T(425, 85, 'S', { size: 20, fill: '#fff', halo: '' });
  for (const y of [42, 79, 116]) o += A(112, y, 186, y, { c: GRN, w: 2 }) + A(294, y, 368, y, { c: GRN, w: 2 });
  o += odot(240, 79, 17) + T(240, 122, '전류(⊙)', { size: 13 });
  o += F(240, 62, 0, -42, '힘', { lx: 252, ly: 30 });
  o += T(146, 140, '자기장 방향(N → S)', { fill: GRN, size: 13 });
  return svg(480, 150, o);
};
const l3Motor = () => {
  const s = put.fit('motor', 30, 4, 300, 190);
  const at = k => s.at(k);
  let o = s.g + pill(at('N')[0] - 4, at('N')[1] - 36, 'N극', { size: 12, fill: '#fdeee6', c: RED }) + pill(at('S')[0] + 4, at('S')[1] - 36, 'S극', { size: 12, fill: '#e8eefb', c: BLUE });
  const cm = at('comm');
  o += line(cm[0] + 6, cm[1], 346, 66, { c: C.soft }) + TS(350, 70, '정류자', { size: 13 }) + line(at('brushB')[0], at('brushB')[1] + 6, 346, 98, { c: C.soft }) + TS(350, 102, '브러시', { size: 13 });
  o += line(at('sideA')[0], at('sideA')[1] - 4, 346, 30, { c: C.soft }) + TS(350, 34, '코일', { size: 13 });
  const bt = at('battery');
  o += line(bt[0] + 30, bt[1], 346, 154, { c: C.soft }) + TS(350, 158, '전지', { size: 13 });
  return svg(420, 200, o);
};
const l3Speaker = () => {
  const s = put.fit('speaker-cut', 30, 4, 190, 200);
  const at = k => s.at(k);
  let o = s.g;
  const lab = (k, t, y, dx = 0) => { const p = at(k); o += line(p[0] + dx, p[1], 252, y, { c: C.soft }) + TS(258, y + 4, t, { size: 13 }); };
  lab('cone', '진동판', 40); lab('coil', '음성 코일', 80); lab('magnet', '자석', 120); lab('spider', '코일을 잡아 주는 막', 160);
  return svg(400, 208, o);
};
const l3Signal = () => {
  let o = '';
  const wave = (x0, y0, amp, cycles, c) => { const pts = []; for (let i = 0; i <= 120; i++) { const u = i / 120; pts.push([x0 + u * 170, y0 - Math.sin(u * Math.PI * 2 * cycles) * amp]); } return poly(pts, { c, w: 2.2 }); };
  const panel = (x, title, amp, cyc) => T(x + 90, 14, title, { size: 13 }) + line(x, 60, x + 185, 60, { c: C.line, w: 1 }) + A(x, 100, x, 20, { w: 1.3, head: 7 }) + wave(x, 60, amp, cyc, RED) + TS(x + 4, 24, '전류', { size: 11.5 });
  o += panel(12, '진폭 크다 → 큰 소리', 32, 2) + panel(268, '자주 바뀐다 → 높은 소리', 16, 4);
  o += line(240, 8, 240, 100, { c: C.line, w: 1 });
  return svg(480, 108, o);
};

// ── 4. 전자기 유도
const l4Kit = () => {
  const s = put.fit('induction', 0, 18, 420, 130);
  const at = k => s.at(k);
  let o = s.g + pill(at('magTop')[0], at('magTop')[1] - 14, '자석', { size: 12 }) + pill(at('coil')[0], at('coil')[1] - 12, '코일', { size: 12 })
    + pill(at('under')[0], at('under')[1] + 92, '검류계', { size: 12 });
  o += A(at('nEnd')[0] + 16, at('n')[1] + 38, at('coilL')[0] - 6, at('n')[1] + 38, { c: GRN, w: 2.6 }) + T((at('nEnd')[0] + at('coilL')[0]) / 2, at('n')[1] + 56, '가까이', { fill: GRN, size: 12.5 });
  return svg(420, 164, o);
};
const l4Lenz = () => {
  const panel = (x, approach) => {
    let o = T(x + 112, 16, approach ? 'N극이 다가올 때' : 'N극이 멀어질 때', { size: 13 });
    const mx = approach ? x + 8 : x + 4;
    o += magnet(mx, 62, 70, 28, 'S', { marks: true });
    o += A(mx + (approach ? 24 : 46), 48, mx + (approach ? 66 : 4), 48, { c: GRN, w: 2.4 }) + T(mx + 35, 38, approach ? '다가옴' : '멀어짐', { fill: GRN, size: 12 });
    o += coil(x + 118, 76, 90, 50, 6);
    o += pill(x + 118, 34, approach ? 'N' : 'S', { size: 13, fill: approach ? '#fdeee6' : '#e8eefb', c: approach ? RED : BLUE });
    o += line(x + 118, 42, x + 120, 52, { c: C.soft });
    const f = approach ? -36 : 36;
    o += F(mx + (approach ? 34 : 38), 108, f, 0, '') + T(mx + 36, 126, approach ? '밀림' : '끌림', { fill: RED, size: 12.5 });
    return o;
  };
  return svg(480, 134, panel(0, true) + panel(252, false) + line(242, 8, 242, 128, { c: C.line, w: 1 }));
};
const l4Fall = () => {
  let o = '';
  o += coil(30, 90, 56, 56, 4, { sw: 3 });
  o += rect(48, 16, 22, 36, '#d9453b', 'rx="3"') + T(59, 28, 'S', { size: 13, fill: '#fff', halo: '' }) + T(59, 47, 'N', { size: 13, fill: '#fff', halo: '' });
  o += A(59, 54, 59, 68, { w: 2 }) + T(59, 138, '코일', { size: 12.5 }) + T(98, 34, '자석', { size: 12.5, anchor: 'start' }) + galvo(120, 90, { r: 17 });
  const g = graph({ x0: 210, y0: 128, w: 220, h: 96, xm: 4, ym: 3, ylo: -3.4, xname: '시간', yname: '검류계' });
  o += g.g + poly(fn(g, t => 1.6 * Math.exp(-((t - 1.3) ** 2) / 0.1) - 2.6 * Math.exp(-((t - 2.5) ** 2) / 0.045), 0, 4, 120), { c: RED, w: 2.6 });
  return svg(480, 164, o);
};
const l4Hand = () => {
  const s = put.fit('hand-gen', 0, 0, 340, 150), at = k => s.at(k);
  let o = s.g + pill(at('handle')[0] - 40, at('handle')[1] + 10, '손잡이를 돌림', { size: 12 }) + pill(at('gear')[0] + 10, at('gear')[1] - 40, '자석과 코일이 상대 운동', { size: 12 })
    + pill(at('bulb')[0], at('bulb')[1] - 40, '전등이 켜짐', { size: 12, fill: '#fff6d8' });
  return svg(360, 160, o);
};
const l4Charger = () => {
  const s = put.fit('wireless', 0, 4, 320, 160), at = k => s.at(k);
  let o = s.g;
  const rcv = at('receiver'), snd = at('sender');
  o += line(rcv[0] - 16, rcv[1], 70, 36, { c: C.soft }) + TE(68, 34, '수신 코일', { size: 13 }) + TE(68, 50, '(휴대 전화 뒤)', { size: 11.5 });
  o += line(snd[0] - 16, snd[1] + 8, 70, 116, { c: C.soft }) + TE(68, 118, '송신 코일', { size: 13 }) + TE(68, 134, '(충전 패드)', { size: 11.5 });
  o += A(at('gap')[0] + 2, at('sender')[1] - 10, at('gap')[0] + 2, at('receiver')[1] + 26, { c: GRN, w: 2.6 }) + line(at('gap')[0] + 8, at('gap')[1], 296, 30, { c: GRN, w: 1, dash: '3 3' }) + TS(300, 30, '변하는 자기장', { fill: GRN, size: 12.5 });
  return svg(400, 168, o);
};
const l4Dist = () => {
  const g = graph({ x0: 52, y0: 140, w: 300, h: 100, xm: 3, ym: 3.5, xticks: [0.5, 1, 2, 3], yticks: [1, 2, 3], xname: '거리(cm)', yname: '전압(V)' });
  const o = g.g + curve(g, [[0.5, 3.2], [1, 2.4], [2, 1.2], [3, 0.6]]) + [[0.5, 3.2], [1, 2.4], [2, 1.2], [3, 0.6]].map(([u, v]) => dot(g.X(u), g.Y(v), 4, RED)).join('');
  return svg(400, 182, o);
};
const l4Card = () => {
  let o = '';
  o += box(20, 62, 100, 66, { fill: '#2f6fc4', rx: 8 }) + T(70, 80, '교통 카드', { size: 12.5, fill: '#fff', halo: '' });
  for (const k of [0, 8, 16]) o += rect(34 + k * 0.5, 88 + k * 0.4, 72 - k, 32 - k * 0.8, 'none', `stroke="#f2c14e" stroke-width="1.6" rx="6"`);
  o += box(63, 99, 14, 12, { fill: '#e6d7a3', sw: 0.8, rx: 2 }) + T(70, 144, '코일과 칩(전지 없음)', { size: 12 });
  o += box(330, 40, 130, 100, { fill: '#e8eefb', rx: 10 }) + T(395, 64, '단말기', { size: 13, halo: '' });
  for (const r of [12, 24, 36]) o += path(`M${r1(330 - r * 0.6)} ${r1(96 - r)}Q${r1(330 - r * 1.5)} 96 ${r1(330 - r * 0.6)} ${r1(96 + r)}`, { c: GRN, w: 1.8 });
  o += T(246, 36, '변하는 자기장', { fill: GRN, size: 13 }) + A(150, 74, 270, 74, { c: C.soft, w: 1.6, dash: '5 4' }) + A(270, 118, 150, 118, { c: C.soft, w: 1.6, dash: '5 4' })
    + T(210, 62, '에너지', { size: 12.5 }) + T(210, 138, '정보', { size: 12.5 });
  return svg(480, 156, o);
};
const st1Flow = () => {
  let o = '';
  const b = (x, y, w, t, t2, fill) => box(x, y, w, 46, { fill, rx: 10 }) + T(x + w / 2, y + 20, t, { size: 13, halo: '' }) + T(x + w / 2, y + 36, t2, { size: 11.5, fill: C.soft, halo: '' });
  o += b(8, 12, 118, '발전소', '터빈 → 발전기', '#eef5ef') + b(181, 12, 118, '전선과 변압기', '전압을 바꿔 보냄', '#e8eefb') + b(354, 12, 118, '집과 거리', '콘센트·충전대', '#fbeedd');
  o += A(130, 35, 178, 35, { c: C.soft, w: 2.4 }) + A(303, 35, 351, 35, { c: C.soft, w: 2.4 });
  o += b(70, 92, 140, '무선 충전', '코일 → 코일', '#f2e8f6') + b(270, 92, 140, '교통·출입 카드', '에너지 + 정보', '#f2e8f6');
  o += A(400, 60, 340, 90, { c: C.soft, w: 2 }) + A(400, 60, 144, 90, { c: C.soft, w: 2 });
  return svg(480, 146, o);
};

// ── 탐구 그림
const i1Ball = fitQ(() => {
  const s = put.fit('rod-ball', 0, 0, 380, 165), a = s.at('a'), rest = s.at('rest'), tip = s.at('rodTip');
  let o = s.g + line(rest[0], rest[1] - 24, rest[0], rest[1] + 22, { c: C.soft, dash: '4 3' });
  o += dim(tip[0], rest[1] + 30, a[0], rest[1] + 30, '거리', { below: true });
  o += dim(rest[0], rest[1] - 30, a[0], rest[1] - 30, '밀림', {});
  o += pill(tip[0] - 80, tip[1] - 46, '대전 막대', { size: 12 }) + pill(a[0] + 46, a[1], '대전 공', { size: 12 });
  return svg(380, 172, o);
});
const i2Kit = fitQ(() => {
  const s = put.fit('meter-kit', 0, 24, 380, 160), at = k => s.at(k);
  let o = s.g + pill(at('ammeter')[0], at('ammeter')[1] - 12, '전류계(직렬)', { size: 12, fill: '#eef5ef' }) + pill(at('voltmeter')[0], at('voltmeter')[1] - 12, '전압계(병렬)', { size: 12, fill: '#fdeee6' })
    + pill(at('battery')[0], at('battery')[1] + 18, '전원', { size: 12 }) + pill(at('resistor')[0], at('resistor')[1] + 20, '저항', { size: 12 }) + pill(at('switch')[0] + 8, at('switch')[1] + 24, '스위치', { size: 12 });
  return svg(380, 204, o);
});
const i3Kit = fitQ(() => {
  const s = put.fit('speaker-kit', 0, 0, 380, 140), at = k => s.at(k);
  let o = s.g + pill(at('cup')[0] + 62, at('cup')[1] + 6, '종이컵(진동판)', { size: 12 }) + pill(at('magnet')[0] - 30, at('magnet')[1] - 8, '자석', { size: 12 })
    + pill(at('coil')[0] - 6, at('coil')[1] - 26, '코일', { size: 12 }) + pill(at('phone')[0] + 10, at('phone')[1] + 30, '음악 재생 기기', { size: 12 });
  return svg(380, 154, o);
});
const i4Kit = fitQ(() => {
  const s = put.fit('coil-pair', 0, 0, 380, 140), at = k => s.at(k);
  let o = s.g + pill(at('source')[0] - 6, at('source')[1] - 34, '신호 발생기', { size: 12 }) + pill(at('send')[0], at('send')[1] + 32, '송신 코일', { size: 12 })
    + pill(at('receive')[0] - 46, at('receive')[1] - 8, '수신 코일', { size: 12 }) + pill(at('led')[0] + 22, at('led')[1] - 6, 'LED', { size: 12 });
  return svg(380, 160, o);
});

export const FIGC = {
  map,
  l1Force, l1Field, l1Hill, l1Loop, l2Vi, l2Boards, l2Power, l2Home, l2Cap, l2Touch,
  l3Domain, l3Crane, l3Graphite, l3Fields, l3Force, l3Motor, l3Speaker, l3Signal,
  l4Kit, l4Lenz, l4Fall, l4Hand, l4Charger, l4Dist, l4Card, st1Flow,
  i1Ball, i2Kit, i3Kit, i4Kit,
};
