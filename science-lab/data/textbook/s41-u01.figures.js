// 4-1 1단원 「자석의 이용」 교재 그림. 모두 직접 그린 그림이다.
import { C, svg, txt, arrow, bar, barV, clip, horseshoe, coin, ring, rod, compass, tag, cap, stand, table } from '../../textbook/figures.js';

const g = (t, body) => `<g transform="${t}">${body}</g>`;
const panel = (x, y, w, h, fill = '#F6F8FB') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 10.5, w: 600, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 800, fill: C.ink, anchor: 'start' });

// ── 작은 물체 그림(가운데가 0,0, 대략 44×44 안)
const icon = {
  clip: () => clip(0, 0, 1.5, 28),
  nail: () => `<path d="M-15 13L9 -11" stroke="${C.steelD}" stroke-width="3.4" stroke-linecap="round"/><path d="M5 -17L15 -7" stroke="${C.steelD}" stroke-width="4" stroke-linecap="round"/><path d="M-15 13l-3 3" stroke="${C.steelD}" stroke-width="1.6" stroke-linecap="round"/>`,
  scissors: () => `<path d="M-2 4L15 -15" stroke="${C.steel}" stroke-width="4.2" stroke-linecap="round"/><path d="M2 4L-15 -15" stroke="${C.steelD}" stroke-width="4.2" stroke-linecap="round"/>
    <circle cx="0" cy="3" r="1.6" fill="${C.ink}"/><ellipse cx="-8" cy="13" rx="6" ry="5" fill="none" stroke="#F08A3C" stroke-width="3.4" transform="rotate(-38 -8 13)"/><ellipse cx="8" cy="13" rx="6" ry="5" fill="none" stroke="#F08A3C" stroke-width="3.4" transform="rotate(38 8 13)"/>`,
  binder: () => `<path d="M-13 14L-9 -1H9L13 14z" fill="#39424F" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M-7 -1V-12a3.5 3.5 0 0 1 7 0M0 -12a3.5 3.5 0 0 1 7 0V-1" fill="none" stroke="${C.steelD}" stroke-width="1.6"/>`,
  steelCan: () => `<path d="M-12 -12V12a12 4.5 0 0 0 24 0V-12" fill="#C9D0DA" stroke="${C.ink}" stroke-width="1.2"/><ellipse cx="0" cy="-12" rx="12" ry="4.5" fill="#E4E8EE" stroke="${C.ink}" stroke-width="1.2"/>
    ${[-5, 1, 7].map(y => `<path d="M-12 ${y}a12 4.5 0 0 0 24 0" fill="none" stroke="${C.steelD}" stroke-width=".9"/>`).join('')}`,
  aluCan: () => `<path d="M-9 -13V13a9 3.4 0 0 0 18 0V-13" fill="#EEF1F5" stroke="${C.ink}" stroke-width="1.2"/><ellipse cx="0" cy="-13" rx="9" ry="3.4" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/>
    <rect x="-9" y="-6" width="18" height="12" fill="#7CC3A2"/><path d="M-9 -6a9 3.4 0 0 0 18 0M-9 6a9 3.4 0 0 0 18 0" fill="none" stroke="${C.ink}" stroke-width=".8"/><ellipse cx="2" cy="-13" rx="2.6" ry="1.1" fill="${C.steelD}"/>`,
  glass: () => `<path d="M-11 -14L-8 14H8L11 -14z" fill="#E4F3FB" stroke="#5E9EC2" stroke-width="1.3" stroke-linejoin="round"/><path d="M-6 -8L-4.5 9" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
  eraser: () => g('rotate(-18)', `<rect x="-15" y="-8" width="30" height="16" rx="3" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/><rect x="-6" y="-8" width="21" height="16" rx="2" fill="#5B8DEF" stroke="${C.ink}" stroke-width="1.2"/>`),
  chopstick: () => `<path d="M-15 12L13 -14" stroke="${C.wood}" stroke-width="4" stroke-linecap="round"/><path d="M-11 15L16 -9" stroke="${C.woodD}" stroke-width="4" stroke-linecap="round"/>`,
  ruler: () => g('rotate(-20)', `<rect x="-18" y="-6" width="36" height="12" rx="1.5" fill="#BFEBD7" stroke="#2E9E6B" stroke-width="1.2"/>${[-14, -10, -6, -2, 2, 6, 10, 14].map((x, i) => `<line x1="${x}" y1="-6" x2="${x}" y2="${i % 2 ? -2.5 : -1}" stroke="#2E9E6B" stroke-width=".9"/>`).join('')}`),
  paperCup: () => `<path d="M-11 -12L-7.5 14H7.5L11 -12z" fill="#fff" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/><rect x="-12.5" y="-15" width="25" height="4" rx="2" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/><path d="M-9.6 -2H9.6" stroke="#F0A04B" stroke-width="3"/>`,
};
const iconRow = (items, x0, y, step) => items.map(([k, name], i) => g(`translate(${x0 + i * step} ${y})`, icon[k]() + label(0, 34, name, { size: 10 }))).join('');

// ── 실에 매단 클립이 공중에 떠 있는 장치. gap이 크면 클립이 떨어진다. sheet는 사이에 넣은 판 이름.
function floatRig(x, y, { far = false, sheet = '', tags = false } = {}) {
  const H = far ? 172 : 150, magY = y - H + 5, magB = magY + 46, clipY = far ? y - 14 : y - 62;
  const thread = far
    ? `<path d="M${x + 44} ${y - 2}q8 -4 16 -10" fill="none" stroke="${C.ink}" stroke-width=".9"/>`
    : `<line x1="${x + 44}" y1="${y - 2}" x2="${x + 44}" y2="${clipY + 14}" stroke="${C.ink}" stroke-width=".9"/>`;
  const sheetG = sheet ? `<rect x="${x + 6}" y="${y - 90}" width="76" height="5" rx="1.5" fill="${sheet === '유리판' ? '#D8EEF9' : sheet === '플라스틱 판' ? '#CDEBDD' : '#FFE9B8'}" stroke="${C.ink}" stroke-width="1"/>` : '';
  return `${table(x - 40, y, 150)}${stand(x - 10, y, H, 58)}
    ${barV(x + 35, magY, 18, 46, { top: 'S' })}
    <rect x="${x + 36}" y="${y - 4}" width="16" height="5" fill="#FFF3C4" stroke="${C.ink}" stroke-width=".8"/>
    ${thread}${far ? clip(x + 64, y - 9, 1.25, 96) : clip(x + 44, clipY, 1.25, 180)}${sheetG}
    ${tags ? `<path d="M${x + 62} ${magB}v${clipY - 13 - magB}" stroke="${C.n}" stroke-width="1" stroke-dasharray="3 2"/>${label(x + 66, (magB + clipY - 13) / 2 + 4, '틈', { anchor: 'start', fill: C.n, size: 10 })}` : ''}`;
}
// ── 고리 자석 탑(옆에서 본 모습). tops는 아래부터 각 자석의 윗면 극.
function tower(x, y, tops, { note = true, hide = [] } = {}) {
  const w = 58, h = 13;
  let out = `<rect x="${x - 34}" y="${y}" width="68" height="9" rx="2.5" fill="${C.wood}" stroke="${C.ink}" stroke-width="1.2"/>`;
  let cy = y, prevTop = null; const rows = [];
  tops.forEach((top, i) => {
    const bottom = top === 'N' ? 'S' : 'N';
    const floats = prevTop !== null && prevTop === bottom;
    const above = tops.length - 1 - i;
    const gap = floats ? 15 - Math.min(above, 3) * 3 : 0;
    cy -= h + gap; rows.push({ top, bottom, y: cy, floats, gap, hidden: hide.includes(i) }); prevTop = top;
  });
  const poleTop = cy - 16;
  out += `<rect x="${x - 3}" y="${poleTop}" width="6" height="${y - poleTop}" rx="2.5" fill="${C.woodD}" stroke="${C.ink}" stroke-width="1"/>`;
  rows.forEach(r => {
    const [a, b] = r.hidden ? ['#B8C0CC', '#B8C0CC'] : r.top === 'N' ? [C.n, C.s] : [C.s, C.n];
    out += `<rect x="${x - w / 2}" y="${r.y}" width="${w}" height="${h / 2}" fill="${a}"/><rect x="${x - w / 2}" y="${r.y + h / 2}" width="${w}" height="${h / 2}" fill="${b}"/>
      <rect x="${x - w / 2}" y="${r.y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`;
    if (note) out += txt(x + w / 2 + 6, r.y + 5.5, r.top, { size: 7.5, w: 800, fill: r.top === 'N' ? C.n : C.s, anchor: 'start' }) + txt(x + w / 2 + 6, r.y + 13, r.bottom, { size: 7.5, w: 800, fill: r.bottom === 'N' ? C.n : C.s, anchor: 'start' });
  });
  return out;
}
// 두 극에서 나오는 힘의 방향으로 나침반 바늘 각도를 구한다(자석의 N극에서 나와 S극으로 들어가는 방향).
function needleDeg(px, py, nx, ny, sx, sy) {
  const f = (qx, qy, sign) => { const dx = px - qx, dy = py - qy, d = Math.hypot(dx, dy) ** 3; return [sign * dx / d, sign * dy / d]; };
  const [ax, ay] = f(nx, ny, 1), [bx, by] = f(sx, sy, -1);
  return Math.atan2(ax + bx, -(ay + by)) * 180 / Math.PI;
}
const push = (x, y, dir, color = C.n) => arrow(x, y, x + dir * 22, y, { color, width: 2.6 });

export const FIG = {
  kinds: () => svg(480, 104,
    `${bar(8, 30, 84, 20)}${label(50, 92, '막대자석')}
     ${horseshoe(125, 14, 0.82)}${label(143, 92, '말굽자석')}
     ${rod(206, 32, 72, 17)}${label(244, 92, '둥근기둥 모양 자석')}
     ${coin(336, 36, 22, 9)}${label(336, 92, '동전 모양 자석')}
     ${ring(430, 36, 27, 10)}${label(430, 92, '고리 자석')}`),

  sort: () => svg(480, 112,
    `${panel(0, 0, 232, 112, '#FDEDEA')}${panel(248, 0, 232, 112, '#EAF2FB')}
     ${txt(116, 20, '자석에 붙는 물체', { size: 11.5, w: 800, fill: C.nd })}${txt(364, 20, '자석에 붙지 않는 물체', { size: 11.5, w: 800, fill: C.sd })}
     ${iconRow([['clip', '철 클립'], ['nail', '철 못'], ['binder', '철 집게'], ['steelCan', '철 캔']], 32, 58, 56)}
     ${iconRow([['glass', '유리컵'], ['eraser', '지우개'], ['chopstick', '나무젓가락'], ['aluCan', '알루미늄 캔']], 280, 58, 56)}`),

  scissors: () => svg(230, 110,
    `${g('translate(112 52) scale(2.4)', icon.scissors())}
     <line x1="150" y1="20" x2="176" y2="14" stroke="${C.ink}" stroke-width=".9"/>${tag(186, 14, '㉡')}${label(200, 18, '날', { anchor: 'start' })}
     <line x1="134" y1="88" x2="160" y2="94" stroke="${C.ink}" stroke-width=".9"/>${tag(170, 94, '㉠')}${label(184, 98, '손잡이', { anchor: 'start' })}`),

  floatClip: () => svg(230, 190, floatRig(60, 172, { tags: true }) +
    label(150, 44, '자석', { anchor: 'start' }) + `<line x1="116" y1="48" x2="146" y2="42" stroke="${C.ink}" stroke-width=".8"/>` +
    label(150, 112, '철 클립', { anchor: 'start' }) + `<line x1="112" y1="110" x2="146" y2="110" stroke="${C.ink}" stroke-width=".8"/>` +
    label(150, 150, '실', { anchor: 'start' }) + `<line x1="106" y1="146" x2="146" y2="147" stroke="${C.ink}" stroke-width=".8"/>`),

  floatPair: () => svg(480, 200,
    `${panel(0, 0, 232, 200)}${panel(248, 0, 232, 200)}${mark(12, 20, '(가)')}${mark(260, 20, '(나)')}
     ${floatRig(78, 178, { tags: true })}${floatRig(326, 178, { far: true })}
     ${txt(116, 196, '자석이 가까이 있을 때', { size: 12, w: 600, fill: C.soft })}${txt(364, 196, '자석을 멀리 했을 때', { size: 12, w: 600, fill: C.soft })}
     ${arrow(430, 70, 430, 34, { color: C.soft, width: 1.8 })}`),

  floatSheet: () => svg(480, 196,
    `${[['종이', 0], ['플라스틱 판', 162], ['유리판', 324]].map(([n, x]) => panel(x, 0, 156, 196) + floatRig(x + 46, 170, { sheet: n }) + txt(x + 78, 190, (n === '종이' ? '종이를' : n + '을') + ' 넣었을 때', { size: 12, w: 600, fill: C.soft })).join('')}`),

  poles: () => {
    const ends = (cx, cy, n, spread, seed) => Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + seed, r = spread * (0.55 + ((i * 37 + seed * 10) % 10) / 22);
      return clip(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8, 0.95, (i * 67 + seed * 50) % 180);
    }).join('');
    return svg(480, 150,
      `${ends(34, 56, 9, 26, 1)}${ends(196, 56, 9, 26, 2)}${bar(40, 44, 150, 24)}${clip(96, 82, 0.95, 80)}
       ${txt(34, 108, '많이 붙어요', { size: 10, w: 700, fill: C.nd })}${txt(115, 108, '거의 안 붙어요', { size: 10, w: 600, fill: C.soft })}${txt(196, 108, '많이 붙어요', { size: 10, w: 700, fill: C.sd })}
       ${label(115, 140, '막대자석')}
       ${ends(286, 26, 6, 15, 3)}${ends(322, 26, 6, 15, 4)}${horseshoe(286, 36, 0.82)}${label(304, 140, '말굽자석')}
       ${ends(420, 34, 7, 22, 5)}${coin(420, 50, 28, 12)}${ends(420, 82, 7, 22, 6)}${label(420, 140, '동전 모양 자석')}`);
  },

  barClips: () => {
    const ends = (cx, cy, n, spread, seed) => Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + seed, r = spread * (0.55 + ((i * 37 + seed * 10) % 10) / 22);
      return clip(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8, 0.95, (i * 67 + seed * 50) % 180);
    }).join('');
    return svg(300, 96, `${ends(40, 46, 10, 28, 1)}${ends(260, 46, 10, 28, 2)}${bar(50, 34, 200, 24)}${clip(150, 76, 0.95, 80)}`);
  },

  ringFloat: () => svg(150, 120, g('translate(75 104) scale(1.5)', tower(0, 0, ['N', 'S'], { note: false }))),

  barTags: () => svg(260, 70, `${bar(30, 14, 200, 26, { mark: false, plain: true })}${tag(48, 56, '㉠')}${tag(130, 56, '㉡')}${tag(212, 56, '㉢')}
     <line x1="48" y1="47" x2="48" y2="40" stroke="${C.ink}"/><line x1="130" y1="47" x2="130" y2="40" stroke="${C.ink}"/><line x1="212" y1="47" x2="212" y2="40" stroke="${C.ink}"/>`),

  cut: () => svg(230, 96,
    `${bar(45, 6, 140, 20)}${arrow(115, 32, 115, 52, { color: C.soft })}<path d="M115 2v28" stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2"/>
     ${bar(22, 60, 82, 20)}${bar(126, 60, 82, 20)}${txt(115, 94, '나뉜 조각마다 N극과 S극이 있어요', { size: 9.5, w: 600, fill: C.soft })}`),

  water: () => svg(230, 176,
    `<circle cx="84" cy="92" r="74" fill="${C.water}" stroke="${C.ink}" stroke-width="1.5"/><circle cx="84" cy="92" r="68" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>
     <circle cx="84" cy="92" r="44" fill="#fff" stroke="${C.ink}" stroke-width="1.3"/><circle cx="84" cy="92" r="37" fill="none" stroke="${C.line}" stroke-width="1"/>
     ${barV(75, 58, 18, 68, { top: 'N' })}
     <g transform="translate(198 92)"><line x1="0" y1="-50" x2="0" y2="50" stroke="${C.soft}" stroke-width="1.2"/><line x1="-12" y1="0" x2="12" y2="0" stroke="${C.soft}" stroke-width="1.2"/>
     ${txt(0, -56, '북', { size: 12, w: 800, fill: C.n })}${txt(0, 66, '남', { size: 12, w: 800, fill: C.s })}${txt(-20, 4, '서', { size: 10, fill: C.soft })}${txt(20, 4, '동', { size: 10, fill: C.soft })}</g>`),

  compassBig: () => svg(230, 150,
    `${compass(84, 76, 62, 0)}<line x1="92" y1="46" x2="150" y2="28" stroke="${C.ink}" stroke-width=".9"/>${label(154, 24, '바늘의 N극', { anchor: 'start', fill: C.nd, w: 700 })}${label(154, 37, '북쪽을 가리켜요', { anchor: 'start', size: 9.5, fill: C.soft })}
     <line x1="92" y1="106" x2="150" y2="122" stroke="${C.ink}" stroke-width=".9"/>${label(154, 120, '바늘의 S극', { anchor: 'start', fill: C.sd, w: 700 })}${label(154, 133, '남쪽을 가리켜요', { anchor: 'start', size: 9.5, fill: C.soft })}`),

  deskLeg: () => svg(230, 150,
    `<rect x="52" y="8" width="150" height="10" rx="2" fill="${C.wood}" stroke="${C.ink}" stroke-width="1.2"/><rect x="66" y="18" width="10" height="126" fill="#B8C0CC" stroke="${C.ink}" stroke-width="1.2"/>
     <line x1="150" y1="18" x2="108" y2="92" stroke="${C.ink}" stroke-width=".9"/><line x1="150" y1="18" x2="150" y2="96" stroke="${C.soft}" stroke-width=".8" stroke-dasharray="3 3"/>
     ${g('rotate(30 100 100)', bar(76, 92, 48, 15, { mark: false }))}${arrow(126, 124, 92, 124, { color: C.n })}
     ${label(206, 62, '실', { anchor: 'start' })}<line x1="134" y1="52" x2="202" y2="58" stroke="${C.ink}" stroke-width=".8"/>
     ${label(180, 104, '자석', { anchor: 'start' })}<line x1="126" y1="100" x2="176" y2="101" stroke="${C.ink}" stroke-width=".8"/>
     ${label(4, 74, '철로 된', { anchor: 'start', size: 9.5 })}${label(4, 86, '책상 다리', { anchor: 'start', size: 9.5 })}<line x1="48" y1="80" x2="64" y2="80" stroke="${C.ink}" stroke-width=".8"/>`),

  sand: () => svg(230, 112,
    `<path d="M14 62H216L204 104H26z" fill="#F3E3C0" stroke="${C.ink}" stroke-width="1.3" stroke-linejoin="round"/><path d="M22 70q24 -9 46 0t46 0t46 0t44 0" fill="none" stroke="#D9BF85" stroke-width="1.2"/>
     ${[[52, 78, 20], [96, 86, 100], [140, 76, 60], [176, 88, 140], [118, 70, 10]].map(([x, y, r]) => clip(x, y, 0.85, r)).join('')}
     ${bar(70, 14, 96, 20)}${arrow(118, 38, 118, 56, { color: C.soft })}`),

  glassCleaner: () => svg(230, 132,
    `<rect x="110" y="6" width="8" height="120" fill="#D8EEF9" stroke="#5E9EC2" stroke-width="1.2"/><line x1="118" y1="12" x2="140" y2="10" stroke="${C.ink}" stroke-width=".8"/>${label(144, 14, '유리창', { anchor: 'start', size: 9.5 })}
     <rect x="74" y="50" width="34" height="34" rx="6" fill="#F6C445" stroke="${C.ink}" stroke-width="1.2"/><rect x="100" y="54" width="8" height="26" fill="${C.n}" stroke="${C.ink}" stroke-width="1"/>
     <rect x="120" y="50" width="34" height="34" rx="6" fill="#F6C445" stroke="${C.ink}" stroke-width="1.2"/><rect x="120" y="54" width="8" height="26" fill="${C.s}" stroke="${C.ink}" stroke-width="1"/>
     ${label(40, 34, '집 안쪽')}${label(190, 34, '집 바깥쪽')}
     ${arrow(91, 98, 91, 118, { color: C.soft, width: 1.8 })}${arrow(137, 98, 137, 118, { color: C.soft, width: 1.8 })}
     ${label(40, 72, '손잡이', { size: 9.5, fill: C.soft })}${label(190, 72, '따라 움직여요', { size: 9.5, fill: C.soft })}`),

  pairs: () => svg(480, 124,
    `${panel(0, 0, 150, 124, '#EEF7F1')}${panel(165, 0, 150, 124, '#FDEDEA')}${panel(330, 0, 150, 124, '#FDEDEA')}
     ${txt(75, 20, '다른 극끼리', { size: 11.5, w: 800, fill: '#1F7A4F' })}${txt(240, 20, '같은 극끼리 (N극과 N극)', { size: 11, w: 800, fill: C.nd })}${txt(405, 20, '같은 극끼리 (S극과 S극)', { size: 11, w: 800, fill: C.nd })}
     ${bar(10, 44, 56, 18)}${bar(84, 44, 56, 18)}${arrow(52, 78, 70, 78, { color: '#1F7A4F', width: 2.6 })}${arrow(98, 78, 80, 78, { color: '#1F7A4F', width: 2.6 })}
     ${bar(175, 44, 56, 18, { flip: true })}${bar(249, 44, 56, 18)}${arrow(226, 78, 206, 78, { color: C.nd, width: 2.6 })}${arrow(254, 78, 274, 78, { color: C.nd, width: 2.6 })}
     ${bar(340, 44, 56, 18)}${bar(414, 44, 56, 18, { flip: true })}${arrow(391, 78, 371, 78, { color: C.nd, width: 2.6 })}${arrow(419, 78, 439, 78, { color: C.nd, width: 2.6 })}
     ${txt(75, 108, '서로 끌어당겨요', { size: 11, w: 700 })}${txt(240, 108, '서로 밀어 내요', { size: 11, w: 700 })}${txt(405, 108, '서로 밀어 내요', { size: 11, w: 700 })}`),

  roller: () => svg(230, 120,
    `${table(6, 92, 218)}${[40, 58, 76, 94].map(x => `<circle cx="${x}" cy="84" r="7" fill="#F6C445" stroke="${C.ink}" stroke-width="1.1"/><circle cx="${x}" cy="84" r="2" fill="${C.woodD}"/>`).join('')}
     ${bar(22, 56, 92, 20, { flip: true })}${bar(138, 56, 84, 20)}
     ${arrow(132, 44, 116, 44, { color: C.soft, width: 1.8 })}${label(170, 40, '가까이 가져가요', { size: 9.5, fill: C.soft })}
     ${label(66, 115, '둥근 연필 위의 자석', { size: 9.5, fill: C.soft })}`),

  pairChoice: () => svg(300, 132,
    `${[['(가)', 0, 0, false, false], ['(나)', 150, 0, true, false], ['(다)', 0, 66, false, true], ['(라)', 150, 66, true, true]].map(([n, x, y, f1, f2]) =>
      mark(x + 4, y + 16, n) + bar(x + 32, y + 22, 50, 16, { flip: f1 }) + bar(x + 92, y + 22, 50, 16, { flip: f2 })).join('')}`),

  towers: () => svg(480, 196,
    `${panel(0, 0, 150, 196)}${panel(165, 0, 150, 196)}${panel(330, 0, 150, 196)}${mark(10, 20, '(가)')}${mark(175, 20, '(나)')}${mark(340, 20, '(다)')}
     ${g('translate(70 166) scale(1.3)', tower(0, 0, ['N', 'S', 'N', 'S']))}${g('translate(235 166) scale(1.3)', tower(0, 0, ['N', 'N', 'N', 'N']))}${g('translate(400 166) scale(1.3)', tower(0, 0, ['N', 'S', 'S', 'N']))}
     ${txt(75, 188, '모두 떠 있는 탑', { size: 12, w: 600, fill: C.soft })}${txt(240, 188, '모두 붙은 탑', { size: 12, w: 600, fill: C.soft })}${txt(405, 188, '두 군데만 뜬 탑', { size: 12, w: 600, fill: C.soft })}`),

  ring2: () => svg(230, 132, `${g('translate(100 112) scale(1.5)', tower(0, 0, ['N', 'S'], { note: false }))}${label(162, 85, '틈', { anchor: 'start' })}<line x1="146" y1="81" x2="158" y2="81" stroke="${C.ink}" stroke-width=".8"/>
     ${tag(32, 62, '㉠')}<line x1="41" y1="64" x2="56" y2="69" stroke="${C.ink}" stroke-width=".8"/>${tag(32, 100, '㉡')}<line x1="41" y1="98" x2="56" y2="93" stroke="${C.ink}" stroke-width=".8"/>`),

  ring3: () => svg(230, 150, `${g('translate(80 136) scale(1.5)', tower(0, 0, ['N', 'S', 'N'], { note: false, hide: [1, 2] }))}
     ${txt(134, 130, '맨 아래 자석의 윗면: N극', { size: 9.5, w: 700, fill: C.nd, anchor: 'start' })}${txt(134, 93, '가운데 자석의 윗면: ( ㉠ )', { size: 9.5, w: 700, anchor: 'start' })}${txt(134, 51, '맨 위 자석의 윗면: ( ㉡ )', { size: 9.5, w: 700, anchor: 'start' })}`),

  unknown: () => svg(230, 96,
    `${bar(14, 30, 92, 20, { plain: true })}${tag(96, 18, '㉠')}<line x1="96" y1="27" x2="96" y2="30" stroke="${C.ink}"/>${bar(130, 30, 92, 20)}
     ${arrow(60, 68, 30, 68, { color: C.nd, width: 2.6 })}${txt(60, 88, '극을 모르는 자석이 밀려나요', { size: 9.5, w: 600, fill: C.soft })}${txt(176, 68, '극을 아는 자석', { size: 9.5, w: 600, fill: C.soft })}`),

  compassNear: () => svg(230, 120,
    `${compass(52, 50, 40, 90)}${bar(118, 40, 100, 20, { flip: true })}
     ${txt(115, 112, '막대자석의 S극을 가까이 한 모습', { size: 9.5, w: 600, fill: C.soft })}`),

  compassAround: () => {
    const nx = 170, ny = 90, sx = 310, sy = 90;
    const pts = [[110, 90], [170, 34], [240, 30], [310, 34], [370, 90], [310, 146], [240, 150], [170, 146]];
    return svg(480, 180, `${bar(160, 78, 160, 24)}${pts.map(([x, y]) => compass(x, y, 19, needleDeg(x, y, nx, ny, sx, sy), { letters: false })).join('')}
      ${txt(432, 74, '바늘의 빨간 끝이', { size: 10.5, w: 600, fill: C.soft })}${txt(432, 89, 'N극이에요', { size: 10.5, w: 700, fill: C.nd })}`);
  },

  life: () => svg(480, 132,
    `${[0, 122, 244, 366].map(x => panel(x, 0, 114, 132)).join('')}
     <g transform="translate(57 50)"><rect x="-40" y="-8" width="80" height="26" rx="5" fill="#7DB7E8" stroke="${C.ink}" stroke-width="1.2"/><path d="M-40 -8L-34 -30H46L40 -8z" fill="#A9D2F3" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/><rect x="-6" y="-12" width="12" height="6" rx="1.5" fill="${C.n}" stroke="${C.ink}" stroke-width="1"/></g>
     <g transform="translate(179 50)"><rect x="-22" y="-36" width="44" height="72" rx="5" fill="#EEF1F5" stroke="${C.ink}" stroke-width="1.2"/><line x1="-22" y1="-10" x2="22" y2="-10" stroke="${C.ink}" stroke-width="1.2"/><rect x="12" y="-28" width="3" height="12" rx="1.5" fill="${C.soft}"/><rect x="12" y="-2" width="3" height="18" rx="1.5" fill="${C.soft}"/><rect x="-19" y="-7" width="38" height="40" rx="3" fill="none" stroke="${C.n}" stroke-width="2" stroke-dasharray="4 2.5"/></g>
     <g transform="translate(301 50)"><rect x="-44" y="-7" width="34" height="14" rx="6" fill="#F08A3C" stroke="${C.ink}" stroke-width="1.2"/><rect x="-10" y="-2.5" width="40" height="5" fill="${C.steel}" stroke="${C.ink}" stroke-width="1"/><path d="M30 -2.5h6l3 2.5l-3 2.5h-6z" fill="${C.n}" stroke="${C.ink}" stroke-width="1"/><path d="M42 -5v10" stroke="${C.steelD}" stroke-width="5" stroke-linecap="round"/><path d="M45 0h8" stroke="${C.steelD}" stroke-width="2.6" stroke-linecap="round"/></g>
     <g transform="translate(423 54)"><path d="M-20 -14V22a20 7 0 0 0 40 0V-14" fill="#D9F0E4" stroke="${C.ink}" stroke-width="1.2"/><ellipse cx="0" cy="-14" rx="20" ry="7" fill="#39424F" stroke="${C.ink}" stroke-width="1.2"/><ellipse cx="0" cy="-14" rx="8" ry="2.8" fill="#fff"/>${clip(-9, -26, 0.8, 30)}${clip(4, -28, 0.8, 110)}${clip(12, -22, 0.8, 70)}</g>
     ${[['자석 필통', 57], ['냉장고 문', 179], ['자석 드라이버', 301], ['자석 클립 통', 423]].map(([t, x]) => txt(x, 106, t, { size: 11, w: 800 })).join('')}
     ${[['뚜껑이 잘 닫혀요', 57], ['문이 꼭 닫혀요', 179], ['나사가 붙어 있어요', 301], ['클립이 쏟아지지 않아요', 423]].map(([t, x]) => txt(x, 121, t, { size: 9, w: 500, fill: C.soft })).join('')}`),

  clipHolder: () => svg(230, 124,
    `<g transform="translate(96 62) scale(1.7)"><path d="M-20 -14V22a20 7 0 0 0 40 0V-14" fill="#D9F0E4" stroke="${C.ink}" stroke-width=".9"/><ellipse cx="0" cy="-14" rx="20" ry="7" fill="#39424F" stroke="${C.ink}" stroke-width=".9"/><ellipse cx="0" cy="-14" rx="8" ry="2.8" fill="#fff"/>${clip(-9, -26, 0.75, 30)}${clip(4, -28, 0.75, 110)}${clip(12, -22, 0.75, 70)}</g>
     <line x1="118" y1="38" x2="160" y2="26" stroke="${C.ink}" stroke-width=".9"/>${label(164, 24, '구멍 둘레에', { anchor: 'start' })}${label(164, 37, '자석이 있어요', { anchor: 'start' })}`),

  recycle: () => svg(480, 176,
    `<rect x="20" y="96" width="270" height="12" rx="6" fill="#39424F"/><circle cx="26" cy="102" r="10" fill="#6F7B8C" stroke="${C.ink}" stroke-width="1.2"/><circle cx="284" cy="102" r="10" fill="#6F7B8C" stroke="${C.ink}" stroke-width="1.2"/>
     ${arrow(60, 124, 120, 124, { color: C.soft, width: 1.8 })}${txt(90, 140, '벨트가 움직이는 방향', { size: 9.5, w: 600, fill: C.soft })}
     ${g('translate(60 80)', icon.aluCan())}${g('translate(104 82)', icon.steelCan())}${g('translate(150 80)', icon.aluCan())}
     <rect x="170" y="14" width="150" height="26" rx="6" fill="${C.n}" stroke="${C.ink}" stroke-width="1.3"/>${txt(245, 32, '큰 자석', { size: 12, w: 800, fill: '#fff' })}
     ${g('translate(214 56)', icon.steelCan())}${g('translate(270 56)', icon.steelCan())}${arrow(196, 86, 208, 72, { color: C.n, width: 2 })}
     <path d="M330 50q40 0 50 44" fill="none" stroke="${C.soft}" stroke-width="1.4" stroke-dasharray="4 3"/>${arrow(378, 86, 381, 98, { color: C.soft, width: 1.4 })}
     <path d="M350 108h64l-7 54h-50z" fill="#FDEDEA" stroke="${C.ink}" stroke-width="1.3" stroke-linejoin="round"/>${txt(382, 140, '철 캔', { size: 11, w: 800, fill: C.nd })}
     <path d="M296 108q14 6 16 22" fill="none" stroke="${C.soft}" stroke-width="1.4" stroke-dasharray="4 3"/>
     <path d="M280 136h60l-7 34h-46z" fill="#EAF2FB" stroke="${C.ink}" stroke-width="1.3" stroke-linejoin="round" transform="translate(-6 -2)"/>${txt(304, 158, '알루미늄 캔', { size: 9.5, w: 800, fill: C.sd })}
     ${g('translate(436 60)', icon.steelCan())}${txt(436, 96, '철 캔', { size: 9.5, w: 600, fill: C.soft })}${g('translate(436 126)', icon.aluCan())}${txt(436, 160, '알루미늄 캔', { size: 9.5, w: 600, fill: C.soft })}`),

  maglev: () => svg(480, 150,
    `<rect x="0" y="104" width="480" height="14" fill="#C3CAD5" stroke="${C.ink}" stroke-width="1.2"/>${[40, 150, 260, 370].map(x => `<rect x="${x}" y="118" width="16" height="30" fill="#DCE2EA" stroke="${C.ink}" stroke-width="1.1"/>`).join('')}
     ${[70, 150, 230, 310, 390].map(x => `<rect x="${x}" y="98" width="34" height="6" fill="${C.n}" stroke="${C.ink}" stroke-width=".9"/>`).join('')}
     <path d="M60 78V44q0 -24 40 -24H380q46 0 62 34q4 10 4 24z" fill="#fff" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/><path d="M60 62H446" stroke="#2F7DD1" stroke-width="5"/>
     ${[92, 142, 192, 242, 292, 342].map(x => `<rect x="${x}" y="32" width="34" height="20" rx="4" fill="#CFE8F7" stroke="${C.ink}" stroke-width="1"/>`).join('')}<path d="M396 34h20q14 6 20 20h-40z" fill="#CFE8F7" stroke="${C.ink}" stroke-width="1"/>
     ${[70, 150, 230, 310, 390].map(x => `<rect x="${x}" y="78" width="34" height="6" fill="${C.n}" stroke="${C.ink}" stroke-width=".9"/>`).join('')}
      ${txt(250, 14, '', {})}<line x1="30" y1="84" x2="30" y2="98" stroke="${C.nd}" stroke-width="1.2"/><line x1="24" y1="84" x2="36" y2="84" stroke="${C.nd}" stroke-width="1.2"/><line x1="24" y1="98" x2="36" y2="98" stroke="${C.nd}" stroke-width="1.2"/>${txt(30, 76, '틈', { size: 10, w: 800, fill: C.nd })}
     ${arrow(458, 50, 478, 50, { color: C.soft, width: 1.8 })}`),

  make1: () => svg(150, 100, `<path d="M14 80L112 20" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/><path d="M14 80L112 20" stroke="${C.woodD}" stroke-width="1" stroke-dasharray="0"/>
     ${g('translate(118 18) rotate(-32)', `<rect x="-11" y="-13" width="22" height="26" rx="5" fill="${C.n}" stroke="${C.ink}" stroke-width="1.2"/><rect x="-14" y="-4" width="28" height="8" fill="#FFF3C4" stroke="${C.ink}" stroke-width=".8" opacity=".9"/>`)}`),
  make2: () => svg(150, 100, `<path d="M14 80L104 26" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/>
     ${g('translate(112 22) rotate(-32)', `<rect x="-11" y="-13" width="22" height="26" rx="5" fill="${C.n}" stroke="${C.ink}" stroke-width="1.2"/><path d="M-22 -22q22 -8 44 0l-6 50q-16 6 -32 0z" fill="#E4F3FB" fill-opacity=".72" stroke="#5E9EC2" stroke-width="1.2" stroke-linejoin="round"/><path d="M-16 20q16 6 32 0" fill="none" stroke="#5E9EC2" stroke-width="1"/>`)}`),
  make3: () => svg(150, 100, `<path d="M40 14L90 52" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/>
     ${g('translate(96 58) rotate(38)', `<rect x="-11" y="-13" width="22" height="26" rx="5" fill="${C.n}" stroke="${C.ink}" stroke-width="1.2"/><path d="M-20 -20q20 -8 40 0l-5 44q-15 6 -30 0z" fill="#E4F3FB" fill-opacity=".72" stroke="#5E9EC2" stroke-width="1.2" stroke-linejoin="round"/>`)}
     ${clip(104, 78, 0.9, 20)}${clip(116, 70, 0.9, 80)}${clip(94, 84, 0.9, 130)}${table(10, 90, 130)}${clip(40, 84, 0.9, 95)}${clip(62, 85, 0.9, 60)}`),
  make4: () => svg(150, 100, `<path d="M36 6L78 34" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/>
     ${g('translate(84 38) rotate(36)', `<rect x="-11" y="-13" width="22" height="26" rx="5" fill="${C.n}" stroke="${C.ink}" stroke-width="1.2"/>`)}
     <path d="M96 52q14 2 22 14l-18 10q-10 -8 -14 -16z" fill="#E4F3FB" fill-opacity=".8" stroke="#5E9EC2" stroke-width="1.2" stroke-linejoin="round"/>${arrow(100, 44, 116, 56, { color: C.soft, width: 1.4 })}
     <path d="M84 70h56l-5 26h-46z" fill="#FFF3C4" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/>${clip(104, 74, 0.85, 20)}${clip(118, 78, 0.85, 100)}${clip(110, 86, 0.85, 60)}`),

  // 개념 지도. blank가 true면 가운데 낱말 몇 개를 빈칸으로 둔다.
  map: ({ blank = false } = {}) => {
    const node = (x, y, w, t, fill, color = C.ink, hide = false) =>
      `<rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13" fill="${hide ? '#fff' : fill}" stroke="${hide ? C.ink : 'none'}" stroke-width="1" stroke-dasharray="${hide ? '3 2' : ''}"/>${hide ? '' : txt(x, y + 4, t, { size: 10.5, w: 700, fill: color })}`;
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${C.line}" stroke-width="1.6"/>`;
    return svg(480, 190,
      `${link(240, 95, 110, 40)}${link(240, 95, 110, 95)}${link(240, 95, 110, 150)}${link(240, 95, 370, 40)}${link(240, 95, 370, 95)}${link(240, 95, 370, 150)}
       <circle cx="240" cy="95" r="34" fill="${C.n}"/>${txt(240, 91, '자석의', { size: 12, w: 800, fill: '#fff' })}${txt(240, 106, '이용', { size: 12, w: 800, fill: '#fff' })}
       ${node(110, 40, 150, '자석에 붙는 물체 → 철', '#FDEDEA', C.nd, blank)}${node(110, 95, 150, '떨어져 있어도 끌어당겨요', '#FDEDEA', C.nd)}${node(110, 150, 150, '자석의 극 → N극, S극', '#FDEDEA', C.nd, blank)}
       ${node(370, 40, 170, '같은 극끼리는 밀어 내요', '#EAF2FB', C.sd, blank)}${node(370, 95, 170, '다른 극끼리는 끌어당겨요', '#EAF2FB', C.sd)}${node(370, 150, 170, '나침반 · 생활 속 자석', '#EAF2FB', C.sd)}
       ${txt(110, 14, '01 자석과 물체', { size: 10, w: 800, fill: C.soft })}${txt(370, 14, '02 자석과 자석', { size: 10, w: 800, fill: C.soft })}`);
  },
};
