// 5-2 2단원 그림. 3D 장면 위에 이름표를 얹고, 그래프와 눈금은 SVG로 그린다.
import { C, svg, txt, tag, shots, arrow } from '../../textbook/figures.js';
import { SHOTS } from './s52-u02.shots.js';

const put = shots('s52-u02', SHOTS);
const G = '#2f6b4a', RED = '#c8322b', BLUE = '#2F7DD1';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const small = (x, y, t, o = {}) => txt(x, y, t, { size: 10.5, w: 500, fill: C.soft, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const curve = (d, color = RED, width = 2.6, dash = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const tip = (x, y, deg, color = RED, s = 6) => `<path d="M0 0L${-s * 1.5} ${-s * .8}L${-s * 1.5} ${s * .8}Z" transform="translate(${x} ${y}) rotate(${deg})" fill="${color}"/>`;

// 가로로 늘어놓은 그림 [이름, 아래 글, 둘째 줄]
const row = (list, { w = 480, h = 120, gap = 8, size = 11.5 } = {}) => {
  const cw = (w - gap * (list.length - 1)) / list.length;
  return svg(w, h, list.map(([name, a, b], i) => {
    const x = i * (cw + gap), foot = b ? 34 : 21;
    return panel(x, 0, cw, h) + put.fit(name, x + 6, 6, cw - 12, h - foot - 9).g + txt(x + cw / 2, h - (b ? 19 : 7), a, { size, w: 700 }) + (b ? small(x + cw / 2, h - 6, b) : '');
  }).join(''));
};

// ── 눈의 높이(눈금이 기둥 앞쪽에 있는 온도계를 옆에서 본 모습)
const eyeFig = q => {
  const sx = q ? 196 : 146, cx = sx + 14, top = 76;
  const eye = (x, y) => `<path d="M${x - 13} ${y}Q${x} ${y - 10} ${x + 13} ${y}Q${x} ${y + 10} ${x - 13} ${y}Z" fill="#fff" stroke="${C.ink}" stroke-width="1.3"/><circle cx="${x + 3}" cy="${y}" r="4" fill="${C.ink}"/>`;
  const ticks = Array.from({ length: 13 }, (_, i) => { const y = 16 + i * 10; return `<line x1="${sx}" y1="${y}" x2="${sx + (i % 3 === 0 ? 9 : 5)}" y2="${y}" stroke="${C.ink}" stroke-width="1"/>`; }).join('');
  const eyes = [[q ? '㉠' : '위에서', 26], [q ? '㉡' : '눈높이', top], [q ? '㉢' : '아래에서', 126]];
  return svg(q ? 300 : 250, 154, `<rect x="${sx - 2}" y="6" width="28" height="134" rx="12" fill="#eef5f7" stroke="#8bb3c4" stroke-width="1.2"/>
    <rect x="${cx - 4}" y="${top}" width="8" height="58" fill="#d8342c"/><circle cx="${cx}" cy="138" r="10" fill="#d8342c"/>${ticks}
    ${eyes.map(([t, y]) => { const yy = y + (top - y) * ((sx - 70) / (cx - 70)); return eye(58, y) + curve(`M74 ${y}L${cx} ${top}`, !q && y === top ? G : C.soft, 1.3, !q && y === top ? '' : '4 3') + `<circle cx="${sx}" cy="${yy.toFixed(1)}" r="2.4" fill="${q ? C.ink : y === top ? G : RED}"/>` + label(22, y + 4, t, { size: 11 }); }).join('')}
    ${q ? '' : label(212, 30, '더 높게 읽혀요', { size: 10.5, fill: RED }) + label(212, 80, '바르게 읽어요', { size: 10.5, fill: G }) + label(212, 130, '더 낮게 읽혀요', { size: 10.5, fill: RED })}`);
};

// ── 온도 변화 그래프
const graph = q => {
  const t = [0, 2, 4, 6, 8, 10], cold = [15, 28, 35, 39, 41, 42], warm = [60, 52, 48, 46, 44, 43];
  const X = v => 42 + v * 22.4, Y = v => 150 - (v - 10) * 2.4;
  const grid = [10, 20, 30, 40, 50, 60].map(v => `<line x1="42" y1="${Y(v)}" x2="270" y2="${Y(v)}" stroke="#ded3bd" stroke-width=".8"/>${small(36, Y(v) + 4, v, { anchor: 'end' })}`).join('');
  const xs = t.map(v => `<line x1="${X(v)}" y1="${Y(10)}" x2="${X(v)}" y2="${Y(10) + 3}" stroke="${C.ink}"/>${small(X(v), 164, v)}`).join('');
  const series = (d, color, shape) => `<polyline points="${d.map((v, i) => `${X(t[i])},${Y(v)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2"/>${d.map((v, i) => shape ? `<rect x="${X(t[i]) - 3}" y="${Y(v) - 3}" width="6" height="6" fill="${color}"/>` : `<circle cx="${X(t[i])}" cy="${Y(v)}" r="3.2" fill="${color}"/>`).join('')}`;
  return svg(300, 180, `${grid}${xs}<line x1="42" y1="${Y(10)}" x2="272" y2="${Y(10)}" stroke="${C.ink}"/><line x1="42" y1="${Y(10)}" x2="42" y2="18" stroke="${C.ink}"/>
    ${small(20, 12, '온도(℃)', { anchor: 'start' })}${small(298, 178, '시간(분)', { anchor: 'end' })}
    ${series(warm, RED, false)}${series(cold, BLUE, true)}
    ${q ? tag(X(2), Y(52) - 17, '㉠') + tag(X(2), Y(28) + 18, '㉡') : label(X(2) + 4, Y(52) - 12, '따뜻한 물', { fill: RED, size: 11, anchor: 'start' }) + label(X(2) + 4, Y(28) + 18, '찬물', { fill: BLUE, size: 11, anchor: 'start' })}`);
};

// ── 접촉한 두 물체 세 장면
const trio = mode => {
  const cw = 156, list = [['fish', '얼음 위의 생선'], ['towel', '이마의 물수건'], ['soup', '손으로 감싼 국그릇']];
  return svg(480, 126, list.map(([n, t], i) => {
    const x = i * (cw + 6), p = put.fit(n, x + 5, 6, cw - 10, 92);
    let a = '';
    if (mode) {
      if (n === 'fish') { const f = p.at('fish'); a = arrow(f[0] - 12, f[1] + 2, p.at('ice')[0] + 8, p.at('ice')[1] + 8, { color: RED, width: 3 }); }
      if (n === 'towel') { const h = p.at('head'), w = p.at('towel'); a = arrow(h[0] + 24, h[1] + 8, w[0] + 8, w[1] - 6, { color: RED, width: 3 }); }
      if (n === 'soup') { const s = p.at('soup'), h = p.at('hand'); a = arrow(s[0], s[1] + 4, h[0] + 18, h[1] + 8, { color: RED, width: 3 }); }
    }
    const under = mode ? ['생선 → 얼음', '이마 → 물수건', '국그릇 → 손'][i] : t;
    return panel(x, 0, cw, 126) + p.g + a + (mode ? '' : tag(x + 14, 14, '㉠㉡㉢'[i])) + label(x + cw / 2, 116, under, { size: 11.5 });
  }).join(''));
};

// ── 판 세 장
const plates = (list, q) => svg(300, 174, list.map(([n, t], i) => {
  const y = i * 59, p = put.fit(n, 56, y + 2, 240, 53);
  return panel(0, y, 300, 56) + p.g + (q ? tag(24, y + 28, t) : label(28, y + 32, t, { size: 11.5 }));
}).join(''));

export const FIG = {
  handsLab: () => { const p = put.fit('hands', 4, 2, 472, 138); return svg(480, 168, p.g + [['c', '얼음물'], ['m', '미지근한 물'], ['w', '따뜻한 물']].map(([k, t]) => label(p.at(k)[0], 160, t, { size: 15 })).join('')); },
  handsQ: () => { const p = put.fit('bowls', 4, 2, 292, 88); return svg(300, 112, p.g + [['c', '㉠'], ['m', '㉡'], ['w', '㉢']].map(([k, t]) => tag(p.at(k)[0], 100, t)).join('')); },
  readQ: () => {
    const Y = v => 150 - (v - 14) * 6.4;
    const ticks = Array.from({ length: 11 }, (_, i) => { const v = 16 + i * 2, long = v % 10 === 0; return `<line x1="90" y1="${Y(v)}" x2="${long ? 108 : 101}" y2="${Y(v)}" stroke="${C.ink}" stroke-width="${long ? 1.6 : 1}"/>${long ? label(118, Y(v) + 4, v, { anchor: 'start' }) : ''}`; }).join('');
    return svg(210, 170, `<rect x="62" y="4" width="84" height="162" rx="10" fill="#f7f2e7" stroke="#c9bda2"/><rect x="74" y="12" width="12" height="150" rx="6" fill="#fff" stroke="#8bb3c4"/><rect x="76.5" y="${Y(26)}" width="7" height="${162 - Y(26)}" fill="#d8342c"/>${ticks}${small(132, 18, '℃')}`);
  },
  therm3: () => row([['th-alcohol', '알코올 온도계', '액체와 기체'], ['th-ear', '귀 체온계', '사람의 몸'], ['th-ir', '적외선 온도계', '물체의 겉면']], { h: 160 }),
  thermQ: () => row([['th-alcohol', '㉠'], ['th-ear', '㉡'], ['th-ir', '㉢']], { w: 300, h: 124, gap: 6 }),
  eyeLevel: () => eyeFig(false),
  eyeQ: () => eyeFig(true),
  contactLab: () => { const p = put.fit('contact', 72, 2, 156, 164); return svg(300, 170, p.g
    + lead(p.at('cold'), 66, 118) + label(62, 116, '찬물', { anchor: 'end' }) + small(62, 130, '100 mL', { anchor: 'end' })
    + lead(p.at('warm'), 236, 118) + label(240, 116, '따뜻한 물', { anchor: 'start' }) + small(240, 130, '200 mL', { anchor: 'start' })
    + lead(p.at('tc0'), 66, 22) + label(62, 26, '온도계', { anchor: 'end' }) + lead(p.at('tw0'), 236, 22) + label(240, 26, '온도계', { anchor: 'start' })); },
  contactGraph: () => graph(false),
  graphQ: () => graph(true),
  fishQ: () => { const p = put.fit('fish', 34, 4, 232, 100); return svg(300, 108, p.g + lead(p.at('fish'), 262, 18) + tag(270, 16, '㉠') + lead(p.at('ice'), 30, 76) + tag(22, 80, '㉡')); },
  heatFlow: () => trio(true),
  drawFlow: () => trio(false),
  heatFlowS: () => svg(300, 62, `<rect x="4" y="10" width="112" height="42" rx="8" fill="#f8dcc4"/>${label(60, 28, '온도가 높은')}${label(60, 44, '물체')}
    <rect x="184" y="10" width="112" height="42" rx="8" fill="#d8e9f2"/>${label(240, 28, '온도가 낮은')}${label(240, 44, '물체')}
    ${arrow(124, 38, 176, 38, { color: RED, width: 3 })}${label(150, 22, '열', { fill: RED, size: 13 })}`),
  celsiusFig: () => svg(480, 186, [[0, '처음 눈금(1742년)', ['0', '끓는 물'], ['100', '어는 물']], [244, '지금 쓰는 눈금', ['100', '끓는 물'], ['0', '어는 물']]].map(([x, t, hi, lo]) => {
    const p = put.fit('celsius', x + 70, 24, 70, 156);
    return panel(x, 0, 236, 186) + label(x + 118, 16, t) + p.g + [['hi', hi, RED], ['lo', lo, BLUE]].map(([k, [n, w], c]) => { const [px, py] = p.at(k); return lead([px, py], x + 156, py, c) + label(x + 160, py - 1, n, { size: 14, fill: c, anchor: 'start' }) + small(x + 160, py + 13, w, { anchor: 'start' }); }).join('');
  }).join('')),
  plates3: () => plates([['plate-cu', '구리판'], ['plate-fe', '철판'], ['plate-gl', '유리판']], false),
  platesQ: () => plates([['plate-fe', '㉠'], ['plate-cu', '㉡'], ['plate-gl', '㉢']], true),
  cutPlate: () => { const p = put.fit('uplate', 6, 20, 288, 150); const a = p.at('a'), b = p.at('b'), d = p.at('d'); return svg(300, 174, p.g
    + curve(`M${a[0] - 36} ${a[1] - 20}L${b[0] + 18} ${b[1] - 20}L${b[0] + 18} ${d[1] + 20}L${d[0] - 14} ${d[1] + 20}`, RED, 2.6) + tip(d[0] - 22, d[1] + 20, 180)
    + label(p.at('start')[0] + 6, 12, '뜨거운 물') + label(150, (a[1] + d[1]) / 2 + 4, '빈 곳', { fill: C.soft })); },
  cutQ: () => { const p = put.fit('uplate-0', 12, 24, 276, 132); return svg(300, 176, p.g + label(p.at('start')[0] + 14, 14, '뜨거운 물') + [['a', '㉠', -22], ['b', '㉡', -22], ['d', '㉢', 26], ['end', '㉣', 26]].map(([k, t, dy]) => { const [x, y] = p.at(k); return tag(x, y + dy, t); }).join('')); },
  dyeSteps: () => { const cw = 156; return svg(480, 176, ['dye-1', 'dye-2', 'dye-3'].map((n, i) => { const x = i * (cw + 6), p = put.fit(n, x + 8, 4, cw - 16, 148); let a = ''; if (i === 1) a = arrow(p.at('leftB')[0] - 24, p.at('leftB')[1] + 6, p.at('leftB')[0] - 24, p.at('top')[1] + 30, { color: RED, width: 3 }); if (i === 2) a = arrow(p.at('rightT')[0] + 20, p.at('rightT')[1] + 6, p.at('rightB')[0] + 20, p.at('rightB')[1] + 6, { color: BLUE, width: 3 }); return panel(x, 0, cw, 176) + p.g + a + label(x + cw / 2, 168, ['① 색소를 넣음', '② 위로 올라감', '③ 옆으로, 아래로'][i], { size: 11 }); }).join('')); },
  dyeQ: () => { const p = put.fit('dye-1', 62, 2, 150, 150); return svg(280, 156, p.g + lead(p.at('dye'), 52, 92) + label(48, 96, '색소', { anchor: 'end' }) + lead(p.at('hot'), 52, 136) + label(48, 140, '따뜻한 물', { anchor: 'end' })); },
  rooms: () => svg(480, 196, [['room-heat', 0, '난로는 낮은 곳에', RED, BLUE], ['room-cool', 243, '냉방기는 높은 곳에', BLUE, RED]].map(([n, x, t, c1, c2]) => {
    const p = put.fit(n, x + 4, 4, 229, 164), [dx, dy] = p.at('dev'), top = p.at('ceil')[1] + 12, bot = p.at('floor')[1] - 14, rx = x + 176;
    const a = n === 'room-heat'
      ? curve(`M${dx + 8} ${dy - 30}C${dx + 6} ${top + 10} ${dx + 16} ${top} ${dx + 44} ${top}L${rx - 30} ${top}`, c1) + tip(rx - 22, top, 0, c1) + curve(`M${rx - 4} ${top + 6}C${rx + 18} ${top + 22} ${rx + 14} ${bot} ${rx - 16} ${bot}L${dx + 40} ${bot}`, c2) + tip(dx + 32, bot, 180, c2)
      : curve(`M${dx + 14} ${dy + 18}C${dx + 10} ${bot - 14} ${dx + 20} ${bot} ${dx + 48} ${bot}L${rx - 30} ${bot}`, c1) + tip(rx - 22, bot, 0, c1) + curve(`M${rx - 4} ${bot - 6}C${rx + 18} ${bot - 22} ${rx + 14} ${top} ${rx - 16} ${top}L${dx + 48} ${top}`, c2) + tip(dx + 40, top, 180, c2);
    return panel(x, 0, 237, 196) + p.g + a + label(x + 118, 186, t);
  }).join('')),
  roomQ: () => { const p = put.fit('room-none', 8, 4, 284, 182); return svg(300, 190, p.g + [['high', '㉠'], ['low', '㉡']].map(([k, t]) => { const [x, y] = p.at(k); return `<rect x="${x - 20}" y="${y - 20}" width="40" height="40" rx="6" fill="#fff" fill-opacity=".55" stroke="${C.ink}" stroke-width="1.2" stroke-dasharray="4 3"/>` + tag(x, y, t); }).join('')); },
  drawRoom: () => { const p = put.fit('room-heat', 2, 2, 296, 196); return svg(300, 200, p.g); },
  sunShade: () => { const p = put.fit('sun', 30, 4, 240, 172); const a = p.at('aL'), b = p.at('bL'); return svg(300, 196, p.g + label(p.at('a')[0], 190, '햇볕') + label(p.at('b')[0], 190, '그늘') + lead(a, a[0] - 20, a[1]) + label(a[0] - 23, a[1] + 4, '36 ℃', { anchor: 'end', fill: RED }) + lead(b, b[0] + 20, b[1]) + label(b[0] + 23, b[1] + 4, '27 ℃', { anchor: 'start' })); },
  heaterKid: () => { const p = put.fit('heater-kid', 4, 14, 292, 150); const g = p.at('gap'); return svg(300, 168, p.g + [-22, 0, 22].map(d => arrow(g[0] - 34, g[1] + d, g[0] + 16, g[1] + d * .75, { color: RED, width: 2.4, dash: '6 4' })).join('') + label(g[0] - 6, g[1] - 36, '복사', { fill: RED, size: 12.5 })); },
  insulHouse: () => {
    const a = put.fit('wall', 62, 6, 112, 142), b = put.fit('window2', 316, 6, 90, 142);
    return svg(480, 170, panel(0, 0, 236, 170) + panel(244, 0, 236, 170) + a.g + b.g
      + lead(a.at('brick'), 56, 40) + label(52, 44, '벽돌', { anchor: 'end' }) + lead(a.at('ins'), 184, 76) + label(188, 80, '단열재', { anchor: 'start' }) + lead(a.at('inner'), 184, 108) + label(188, 112, '안쪽 벽', { anchor: 'start' })
      + lead(b.at('g1'), 414, 40) + label(418, 44, '유리', { anchor: 'start' }) + lead(b.at('air'), 414, 76) + label(418, 80, '공기 층', { anchor: 'start' }) + lead(b.at('g2'), 414, 112) + label(418, 116, '유리', { anchor: 'start' })
      + label(118, 164, '단열재를 넣은 벽') + label(362, 164, '이중창'));
  },
  insuRow: () => row([['thermos', '보온병'], ['icebox', '아이스박스'], ['coat', '방한복']], { h: 122 }),
  cups4: () => row([['cup-glass', '유리컵'], ['cup-plastic', '플라스틱컵'], ['cup-foam', '스타이로폼컵'], ['cup-thermos', '보온병']], { h: 120 }),
  winQ: () => svg(300, 140, [['window1', '(가)'], ['window2', '(나)']].map(([n, t], i) => { const x = i * 154; return panel(x, 0, 146, 140) + put.fit(n, x + 20, 8, 106, 126).g + mark(x + 8, 17, t); }).join('')),
  thermosQ: () => { const p = put.fit('thermos', 90, 4, 96, 176); return svg(280, 184, p.g + [['cap', 232, 22, '㉠'], ['gap', 232, 96, '㉡'], ['drink', 48, 126, '㉢']].map(([k, x, y, t]) => lead(p.at(k), x + (x < 100 ? 10 : -10), y) + tag(x, y, t)).join('')); },
  insuQ: () => { const list = [['icebox', '아이스박스'], ['coat', '방한복'], ['window2', '이중창'], ['heater', '전기난로']]; return svg(300, 112, list.map(([n, t], i) => { const x = i * 76; return panel(x, 0, 72, 112) + put.fit(n, x + 5, 20, 62, 70).g + mark(x + 5, 14, '㉠㉡㉢㉣'[i]) + label(x + 36, 105, t, { size: 11 }); }).join('')); },
  ondolFig: () => {
    const p = put.fit('ondol', 4, 14, 472, 200);
    const up = (k, x, t) => lead(p.at(k), x, 14) + label(x, 11, t);
    const dn = (k, x, t) => lead(p.at(k), x, 222) + label(x, 236, t);
    const a = p.at('a'), b = p.at('b'), d = p.at('d');
    return svg(480, 242, p.g + curve(`M${a[0] + 8} ${a[1]}L${b[0]} ${b[1]}L${p.at('pit')[0]} ${b[1]}L${d[0]} ${b[1]}L${d[0] + 6} ${d[1]}`, RED, 2.4, '7 4') + tip(d[0] + 7, d[1] - 4, -80)
      + up('pot', 52, '솥') + up('room', 220, '방') + up('chim', 432, '굴뚝')
      + dn('mouth', 40, '아궁이') + dn('bump', 100, '부넘기') + dn('flue', 182, '고래') + dn('stone', 282, '구들장') + dn('pit', 362, '개자리'));
  },
  make1: () => svg(150, 112, put.fit('make1', 0, 0, 150, 112).g),
  make2: () => svg(150, 112, put.fit('make2', 0, 0, 150, 112).g),
  make3: () => svg(150, 112, put.fit('make3', 0, 0, 150, 112).g),
  make4: () => svg(150, 112, put.fit('make4', 0, 0, 150, 112).g),
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = G, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? RED : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 101, '열', { size: 16, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 온도와 열의 이동', { fill: C.soft, size: 11 })}${label(393, 14, '02 이동하는 방법과 단열', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '재는 도구: 온도계', { ...B, hide: true })}${node(0, 83, 168, '온도: ℃로 나타냄', B)}${node(0, 139, 168, '높은 곳 → 낮은 곳', B)}
      ${node(306, 27, 174, '고체: 전도')}${node(306, 83, 174, '액체와 기체: 대류', { hide: true })}${node(306, 139, 174, '이동을 줄임: 단열', { hide: true })}`);
  },
};
