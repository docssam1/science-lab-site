// 탐구·유형·문항 그림. 사물과 장면은 3D 그림 위에 이름표를 얹고, 그래프는 원고의 값 그대로 SVG로 그린다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m32-u04.shots.js';

const put = shots('m32-u04', SHOTS);
const INK = C.ink, r1 = v => +v.toFixed(1);
const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3.2" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 12, w: 700, ...o })}</g>`;
const lead = (x1, y1, [x2, y2]) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="#fff" stroke-width="3" fill="none"/><path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${INK}" stroke-width="1" fill="none"/><circle cx="${r1(x2)}" cy="${r1(y2)}" r="2.4" fill="${INK}" stroke="#fff" stroke-width=".8"/>`;

// ── 탐구
const i1Chef = () => {
  const a = put.fit('chef', 0, 4, 300, 176), th = a.at('thermometer'), ch = a.at('chef'), st = a.at('student');
  return svg(300, 184, a.g + lead(214, 27, th) + T(216, 25, '온도계', { anchor: 'start' })
    + lead(122, 14, [ch[0] - 8, ch[1] - 2]) + T(118, 16, '요리사', { anchor: 'end' })
    + lead(48, 36, [st[0] - 4, st[1] - 8]) + T(44, 30, '조사하는 학생', { anchor: 'middle' }));
};
const i2Talk = () => {
  const a = put.fit('talk', 0, 0, 300, 190), n = a.at('note');
  return svg(300, 190, a.g + lead(40, 24, n) + T(8, 18, '붙임쪽지', { anchor: 'start' }));
};

// ── 문항 그림
const qLight = () => {
  const a = put.fit('q-stage', 2, 2, 143, 108), b = put.fit('q-lens', 155, 6, 143, 100), c = put.fit('q-camera', 45, 130, 210, 98);
  return svg(300, 244, a.g + b.g + c.g + T(73, 126, '(가)', { size: 13, w: 800 }) + T(227, 126, '(나)', { size: 13, w: 800 }) + T(150, 241, '(다)', { size: 13, w: 800 }));
};
const qScan = () => {
  const a = put.fit('scan', 0, 14, 300, 180), p = a.at('probe'), s = a.at('screen');
  return svg(300, 196, a.g + lead(58, 24, [p[0] - 3, p[1] + 2]) + T(12, 20, '몸에 대는 장치', { anchor: 'start' })
    + lead(s[0] - 46, 16, [s[0] - 16, s[1] - 18]) + T(s[0] - 50, 14, '검사 화면', { anchor: 'end' }));
};
const eCoach = () => {
  const a = put.fit('coach', 0, 0, 300, 148);
  return svg(300, 148, a.g);
};
const eDrone = () => {
  const a = put.fit('drone', 0, 16, 300, 170), d = a.at('drone'), cam = a.at('camera'), sp = a.at('spot'), con = a.at('controller'), tab = a.at('tabletSpot');
  return svg(300, 208, a.g
    + lead(d[0] - 50, d[1] - 4, [d[0] - 14, d[1] + 1]) + T(d[0] - 54, d[1] - 2, '무인 비행기', { anchor: 'end' })
    + lead(cam[0] - 40, cam[1] + 14, [cam[0] - 2, cam[1] + 2]) + T(cam[0] - 44, cam[1] + 18, '아래를 보는 카메라', { anchor: 'end' })
    + lead(con[0] + 16, 24, [con[0] + 1, con[1] - 3]) + T(con[0] + 4, 18, '조종기', { anchor: 'start' })
    + lead(tab[0] + 6, 197, [tab[0], tab[1] + 2]) + T(tab[0] + 2, 207, '화면 속 논 사진', { anchor: 'middle' })
    + lead(sp[0] + 8, 197, [sp[0] + 1, sp[1] + 4]) + T(sp[0] + 10, 207, '색이 다른 곳', { anchor: 'middle' }));
};
const steamStage = () => {
  const a = put.fit('stage-rgb', 0, 0, 300, 174);
  return svg(300, 174, a.g);
};

// 겹친 세 빛의 한가운데(㉠)
const qMix = () => {
  const a = put.fit('stage-rgb', 0, 0, 300, 174), [x, y] = a.at('white');
  return svg(300, 174, a.g + `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${INK}" stroke-width="1.4"/>` + txt(x, r1(y + 4.5), '㉠', { size: 13, w: 800 }));
};
const qRestore = () => {
  const a = put.fit('restore', 0, 0, 300, 196);
  return svg(300, 196, a.g);
};

// ── 그래프. 묶은 막대: 흑백에서도 구별되게 진한 색·빗금·흰 바탕 점무늬를 쓴다.
let seq = 0;
const fills = () => {
  const id = 'm32u4p' + (++seq);
  return { defs: `<defs><pattern id="${id}h" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#e6d9bb"/><rect width="2" height="5" fill="#8a6d33"/></pattern>`
    + `<pattern id="${id}d" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><circle cx="3" cy="3" r="1.1" fill="#4d463a"/></pattern></defs>`, f: ['#1f5c47', `url(#${id}h)`, `url(#${id}d)`] };
};
function bars({ groups, series, max, step, unit, W = 300, H = 230, names }) {
  const { defs, f } = fills(), L = 34, R = W - 4, top = 42, base = H - (names ? 42 : 24);
  const Y = v => r1(base - (base - top) * v / max), gw = (R - L) / groups.length, n = series[0].length, bw = Math.min(27, (gw - 12) / n);
  let g = defs;
  for (let v = 0; v <= max; v += step) g += `<path d="M${L} ${Y(v)}H${R}" stroke="#d8d0bc" stroke-width=".8"/>` + txt(L - 5, Y(v) + 4, v, { size: 11.5, anchor: 'end' });
  groups.forEach((label, i) => {
    const x0 = L + gw * i + (gw - bw * n) / 2;
    series[i].forEach((v, k) => {
      const x = r1(x0 + bw * k);
      g += `<rect x="${x}" y="${Y(v)}" width="${r1(bw - 1.5)}" height="${r1(base - Y(v))}" fill="${f[k]}" stroke="${INK}" stroke-width="1"/>`
        + `<g style="paint-order:stroke" stroke="#fff" stroke-width="2.6" stroke-linejoin="round">${txt(r1(x + (bw - 1.5) / 2), r1(Y(v) - 4), v, { size: 11.5, w: 800 })}</g>`;
    });
    [].concat(label).forEach((s, k) => { g += txt(r1(L + gw * (i + .5)), base + 15 + k * 14, s, { size: 11.5, w: 700 }); });
  });
  g += `<path d="M${L} ${top - 8}V${base}H${R}" stroke="${INK}" stroke-width="1.4" fill="none"/>` + txt(4, 13, unit, { size: 11.5, anchor: 'start', w: 700 });
  return { g, f, H };
}
const legend = (f, items, x, y = 5, w = 52) => items.map((s, i) => `<rect x="${x + i * w}" y="${y}" width="14" height="10" fill="${f[i]}" stroke="${INK}" stroke-width=".9"/>` + txt(x + i * w + 19, y + 9.5, s, { size: 11.5, anchor: 'start', w: 700 })).join('');
const t1Jobs = () => {
  const b = bars({ groups: [['태양광', '설비 관리'], ['사진 필름', '인화'], ['물리 치료']], series: [[120, 210, 360], [90, 40, 15], [200, 240, 290]], max: 400, step: 100, unit: '사람 수(명)', H: 232, names: true });
  return svg(300, b.H, b.g + legend(b.f, ['2015년', '2020년', '2025년'], 106, 4, 65));
};
const qGrow = () => {
  const b = bars({ groups: ['2016년', '2021년', '2026년'], series: [[50, 400], [130, 330], [300, 250]], max: 450, step: 50, unit: '사람 수(명)' });
  return svg(300, b.H, b.g + legend(b.f, ['A', 'B'], 210));
};
const eJobs = () => {
  const b = bars({ groups: ['2016년', '2021년', '2026년'], series: [[160, 40, 90], [130, 100, 90], [100, 220, 90]], max: 240, step: 40, unit: '사람 수(명)' });
  return svg(300, b.H, b.g + legend(b.f, ['(가)', '(나)', '(다)'], 144));
};

export const FIGQ = { i1Chef, i2Talk, t1Jobs, qLight, qScan, qGrow, eCoach, eJobs, eDrone, steamStage, qMix, qRestore };
