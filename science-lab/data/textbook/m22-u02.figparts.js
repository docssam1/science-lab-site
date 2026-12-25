// 여러 그림이 함께 쓰는 모식도: 순환 경로, 네프론.
import { C, svg, txt, r1, INK, GRN, RED, ART, VEN, T, TS, TE, line, path, curve, rect, dot, tri, flow, box, lead } from './m22-u02.figkit.js';

const SOFT = C.soft;
// 모세 혈관 그물(상자 안 빗금)
const net = (x, y, w, h, fill) => {
  let o = rect(x, y, w, h, fill, `rx="12" stroke="${INK}" stroke-width="1.3"`);
  for (let i = 1; i < 8; i++) o += curve([[x + i * w / 8 - 8, y + 3], [x + i * w / 8, y + h / 2], [x + i * w / 8 + 8, y + h - 3]], { c: '#a8928a', w: 1 });
  return o;
};
// 순환 모식도. 앞에서 본 심장이라 보는 사람의 왼쪽이 우심방·우심실이다.
export const circuit = ({ w = 300, h = 240, color = false, chambers = false, names = {}, lung = '', body = '', arrows = true, marks = {}, legend = false, extra = '' } = {}) => {
  const cx = w / 2, bw = w > 400 ? 60 : 52, bh = h > 300 ? 52 : 40, gap = 24, lw = 124;
  const hy = Math.round(h * 0.49);
  const xl = cx - gap / 2 - bw - 38, xr = cx + gap / 2 + bw + 38;
  const lh = 38, lt = 8, bt = h - 8 - lh;
  const v = color ? VEN : INK, a = color ? ART : INK;
  const vessel = (pts, c) => path(pts, { c, w: color ? 7 : 5.5 }) + (color ? '' : path(pts, { c: '#fff', w: 2.6 }));
  const head = (p, q) => { if (!arrows) return ''; const n = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / n, uy = (q[1] - p[1]) / n, mx = (p[0] + q[0]) / 2 + ux * 7, my = (p[1] + q[1]) / 2 + uy * 7; return tri(mx, my, ux, uy, 14, 8.5, color ? '#fff' : INK) + (color ? tri(mx - ux * 3, my - uy * 3, ux, uy, 8, 4.5, INK) : ''); };
  const yA = hy - bh / 2, yV = hy + bh / 2, ly = lt + lh / 2, by = bt + lh / 2;
  const pa = [[cx - gap / 2, yV], [cx, yV], [cx, lt + lh]];
  const pv = [[cx + lw / 2, ly], [xr, ly], [xr, yA], [cx + gap / 2 + bw, yA]];
  const ao = [[cx + gap / 2 + bw, yV], [xr, yV], [xr, by], [cx + lw / 2, by]];
  const vc = [[cx - lw / 2, by], [xl, by], [xl, yA], [cx - gap / 2 - bw, yA]];
  let o = vessel(pa, v) + vessel(vc, v) + vessel(pv, a) + vessel(ao, a)
    + head(pa[1], pa[2]) + head(vc[1], vc[2]) + head(pv[1], pv[2]) + head(ao[1], ao[2]);
  const fillOf = k => !color ? '#fff' : k === 'r' ? '#dfe0f1' : '#f8dcd9';
  const room = (x, y, c, t, key) => box(x, y, bw, bh, fillOf(c), { r: 6, sw: 1.6 }) + (chambers ? txt(x + bw / 2, y + bh / 2 + 4.5, t, { size: 12, w: 700 }) : '') + (marks[key] ? txt(x + bw / 2, y + bh / 2 + 5, marks[key], { size: 14, w: 800 }) : '');
  const L = cx - gap / 2 - bw, R = cx + gap / 2;
  o += room(L, hy - bh, 'r', '우심방', 'ra') + room(R, hy - bh, 'l', '좌심방', 'la') + room(L, hy, 'r', '우심실', 'rv') + room(R, hy, 'l', '좌심실', 'lv');
  if (arrows) o += flow([[L + 8, hy - 9], [L + 8, hy + 11]], { c: INK, w: 1.8, head: 8 }) + flow([[R + bw - 8, hy - 9], [R + bw - 8, hy + 11]], { c: INK, w: 1.8, head: 8 });
  const cap = color ? 'url(#cirG)' : '#fff';
  o += (color ? `<defs><linearGradient id="cirG"><stop offset="0.1" stop-color="#dfe0f1"/><stop offset="0.9" stop-color="#f8dcd9"/></linearGradient></defs>` : '')
    + net(cx - lw / 2, lt, lw, lh, color ? cap : '#fff') + net(cx - lw / 2, bt, lw, lh, color ? 'url(#cirG)' : '#fff')
    + (lung ? T(cx, lt + lh / 2 + 4.5, lung, { size: lung.length > 3 ? 12 : 14, w: 800 }) : '') + (body ? T(cx, bt + lh / 2 + 4.5, body, { size: body.length > 3 ? 12 : 14, w: 800 }) : '');
  const nm = (x, y, t, anchor, c) => t ? (anchor === 'start' ? TS : TE)(x, y, t, { size: 12.5, w: 800, fill: color ? c : INK }) : '';
  const lungB = lt + lh, chT = hy - bh;
  o += nm(cx + 8, (lungB + chT) / 2 + 5, names.pa, 'start', VEN)
    + nm(xr + 7, (ly + yA) / 2 + 5, names.pv, 'start', ART)
    + nm(xr + 7, (yV + by) / 2 + 5, names.ao, 'start', ART)
    + nm(xl - 7, (yA + by) / 2 + 5, names.vc, 'end', VEN);
  if (marks.heart) o += box(L - 8, hy - bh - 8, 2 * bw + gap + 16, 2 * bh + 16, 'none', { r: 10, dash: '5 4' }) + T(L - 18, hy - bh - 2, marks.heart, { size: 14, w: 800, anchor: 'end' });
  if (legend) o += line(w - 108, h - 36, w - 84, h - 36, { c: ART, w: 6 }) + TS(w - 78, h - 32, '동맥혈', { size: 12 }) + line(w - 108, h - 16, w - 84, h - 16, { c: VEN, w: 6 }) + TS(w - 78, h - 12, '정맥혈', { size: 12 });
  return svg(w, h, o + extra);
};

// 네프론 모식도. step: [여과, 재흡수, 분비] 이름(또는 기호). names가 참이면 부분 이름을 적는다.
export const nephronPlan = ({ w = 300, h = 180, names = false, step = ['여과', '재흡수', '분비'] } = {}) => {
  const ox = (w - 300) / 2, tall = h > 200;
  const gy = tall ? 84 : 62, cy = tall ? 196 : 140;
  const X = x => ox + x;
  const vesselC = '#c8322b', vein = '#4b4f9e', urine = '#f0cf74';
  const thick = (pts, c, wd) => curve(pts, { c: INK, w: wd + 2.4 }) + curve(pts, { c, w: wd });
  let o = '';
  // 세뇨관과 집합관
  o += thick([[X(84), gy], [X(116), gy - 8], [X(150), gy + 6], [X(184), gy - 6], [X(218), gy + 4], [X(258), gy]], urine, 15);
  // 모세 혈관: 콩팥 동맥 → 사구체 → 세뇨관 둘레 → 콩팥 정맥
  o += curve([[X(2), gy - 40], [X(24), gy - 26], [X(38), gy - 8]], { c: vesselC, w: 8 });
  o += curve([[X(40), gy + 12], [X(34), gy + 36], [X(56), cy - 8], [X(96), cy]], { c: vesselC, w: 6.5 });
  o += curve([[X(96), cy], [X(120), cy - 6], [X(150), cy + 4], [X(176), cy - 4]], { c: '#9a4a6e', w: 6.5 });
  o += curve([[X(176), cy - 4], [X(210), cy + 3], [X(240), cy], [X(298), cy]], { c: vein, w: 6.5 });
  // 집합관(정맥 앞에 그린다)
  o += thick([[X(266), gy - 34], [X(266), gy + 10], [X(266), h - 26]], urine, 17);
  // 보먼주머니
  const R = 31;
  o += `<path d="M${X(52) - 20} ${gy - R + 7}C${X(52) + 6} ${gy - R - 12} ${X(52) + R + 6} ${gy - 24} ${X(86)} ${gy - 7}L${X(86)} ${gy + 8}C${X(52) + R + 6} ${gy + 26} ${X(52) + 4} ${gy + R + 12} ${X(52) - 20} ${gy + R - 7}" fill="#fbeec6" stroke="${INK}" stroke-width="1.6"/>`;
  // 사구체: 엉킨 모세 혈관 뭉치
  for (const [dx, dy, rx, ry, rot] of [[-6, -7, 12, 8, -30], [7, -5, 11, 9, 40], [-8, 7, 10, 9, 20], [6, 9, 13, 8, -25], [0, 0, 9, 14, 65]]) o += `<ellipse cx="${X(52) + dx}" cy="${gy + dy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${X(52) + dx} ${gy + dy})" fill="none" stroke="${INK}" stroke-width="4.6"/><ellipse cx="${X(52) + dx}" cy="${gy + dy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${X(52) + dx} ${gy + dy})" fill="none" stroke="${vesselC}" stroke-width="3"/>`;
  // 과정 화살표
  const big = (p, q) => flow([p, q], { c: GRN, w: 5, head: 14 });
  o += big([X(66), gy + 2], [X(102), gy - 3]);
  o += big([X(134), gy + 14], [X(134), cy - 9]);
  o += big([X(206), cy - 9], [X(206), gy + 13]);
  const sz = step[0].length > 2 ? 13 : 14;
  o += T(X(96), gy - 24, step[0], { size: sz, w: 800, fill: GRN });
  o += T(X(128), (gy + cy) / 2 + 6, step[1], { size: sz, w: 800, fill: GRN, anchor: 'end' });
  o += T(X(213), (gy + cy) / 2 + 6, step[2], { size: sz, w: 800, fill: GRN, anchor: 'start' });
  o += flow([[X(266), h - 28], [X(266), h - 12]], { c: INK, w: 1.8, head: 9 }) + TS(X(274), h - 8, '오줌', { size: 12 });
  if (names) {
    o += lead(X(38), gy - R - 12, [X(46), gy - 16]) + TE(X(70), gy - R - 16, '사구체', { size: 12 });
    o += lead(X(20), gy + R + 26, [X(56), gy + R - 4]) + TS(X(-22), gy + R + 40, '보먼주머니', { size: 12 });
    o += TS(X(150), gy - 18, '세뇨관', { size: 12 });
    o += TE(X(254), gy - 38, '집합관', { size: 12 }) + lead(X(247), gy - 34, [X(260), gy - 24]);
    o += T(X(160), cy + 22, '모세 혈관', { size: 12 }) + TS(X(-30), gy - 46, '콩팥 동맥', { size: 12 }) + TE(X(334), cy - 12, '콩팥 정맥', { size: 12 });
  }
  return svg(w, h, o);
};
