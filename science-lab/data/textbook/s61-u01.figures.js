// 6-1 1단원 「산과 염기」 교재 그림. 모두 3D로 찍은 그림(tools/textbook-3d)이에요. 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s61-u01.shots.js';

const put = shots('s61-u01', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const left = (x, y, t, o = {}) => label(x, y, t, { anchor: 'start', ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
// 사진을 네모 칸에 꽉 채운다
const nm = (x, y, t, size = 11.5) => label(x, y, t, { size });
const side = (p, k, x, y, t) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }); };
// 한 줄 카드. [[그림, 이름, 둘째 줄]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 20; return panel(x, 0, cw, h) + put.fit(name, x + 4, 4, cw - 8, h - foot - 6).g + nm(x + cw / 2, h - (b ? 19 : 7), a, size) + (b ? nm(x + cw / 2, h - 6, b, size) : ''); }).join('')); };
// 기호만 붙인 문항 그림
const marks = (names, { w = 300, h = 120, gap = 6, keys = '㉠㉡㉢㉣' } = {}) => { const cw = (w - gap * (names.length - 1)) / names.length; return svg(w, h, names.map((n, i) => { const x = i * (cw + gap); return panel(x, 0, cw, h) + put.fit(n, x + 4, 22, cw - 8, h - 26).g + tag(x + 13, 13, keys[i]); }).join('')); };
const quad = (names, { w = 260, h = 200, gap = 6 } = {}) => { const cw = (w - gap) / 2, ch = (h - gap) / 2; return svg(w, h, names.map((n, i) => { const x = (i % 2) * (cw + gap), y = Math.floor(i / 2) * (ch + gap); return panel(x, y, cw, ch) + put.fit(n, x + 18, y + 5, cw - 26, ch - 10).g + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]); }).join('')); };
const pair = (a, b, { w = 300, h = 140 } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, '(가)', 0], [b, '(나)', cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + put.fit(n, x + 6, 20, cw - 12, h - 26).g + mark(x + 7, 15, m)).join('')); };
// 화살표로 이은 차례
const chain = (list, { w = 480, h = 116, gap = 16 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a], i) => { const x = i * (cw + gap); return panel(x, 0, cw, h) + put.fit(name, x + 3, 5, cw - 6, h - 28).g + nm(x + cw / 2, h - 7, a) + (i < n - 1 ? arrow(x + cw + 2, h / 2 - 8, x + cw + gap - 2, h / 2 - 8, { color: G, width: 1.8 }) : ''); }).join('')); };
const react = (suf, title) => { const L = [['egg', '달걀 껍데기'], ['marble', '대리석 조각'], ['white', '삶은 달걀흰자'], ['tofu', '두부']]; return svg(480, 148, txt(240, 13, title, { size: 12, w: 800, fill: GD }) + L.map(([k, t], i) => { const x = i * 122; return panel(x, 20, 114, 128) + put.fit(`${k}-${suf}`, x + 6, 24, 102, 100).g + nm(x + 57, 141, t); }).join('')); };
const make = n => () => svg(150, 96, put.fit(n, 4, 2, 142, 92).g);
const plateAt = (name, x, y, w, h) => put.fit(name, x, y, w, h);

export const FIG = {
  // ── 용액 분류하기
  solRow: () => { const L = [['sol-vinegar', '식초'], ['sol-lemon', '레몬즙'], ['sol-cider', '사이다'], ['sol-glass', '유리 세정제'], ['sol-soap', '비눗물'], ['sol-lime', '석회수'], ['sol-hcl', '묽은 염산'], ['sol-naoh', '묽은 수산화 나트륨 용액']]; return svg(480, 224, L.map(([n, t], i) => { const x = (i % 4) * 122, y = Math.floor(i / 4) * 114; const two = t.length > 9; return panel(x, y, 114, 108) + put.fit(n, x + 8, y + 3, 98, two ? 72 : 82).g + (two ? nm(x + 57, y + 89, '묽은 수산화') + nm(x + 57, y + 103, '나트륨 용액') : nm(x + 57, y + 101, t)); }).join('')); },
  solGroup: () => { const g = [['색이 있는 용액', 0, ['sol-vinegar', 'sol-lemon', 'sol-glass', 'sol-soap'], '#f7eed3'], ['색이 없는 용액', 244, ['sol-cider', 'sol-lime', 'sol-hcl', 'sol-naoh'], '#eceff0']]; return svg(480, 84, g.map(([t, x, n, f]) => panel(x, 0, 236, 84, f) + nm(x + 118, 14, t) + n.map((k, i) => put.fit(k, x + 8 + i * 56, 20, 52, 60).g).join('')).join('')); },
  noMix: () => svg(200, 100, panel(0, 0, 200, 100) + put.fit('use-toilet', 4, 8, 84, 86).g + put.fit('use-window', 112, 8, 84, 86).g + `<circle cx="100" cy="50" r="13" fill="#fff" stroke="#c8322b" stroke-width="2.4"/><path d="M93 43L107 57M107 43L93 57" stroke="#c8322b" stroke-width="2.8" stroke-linecap="round"/>`),
  solQ: () => quad(['sol-glass', 'sol-soap', 'sol-lime', 'sol-lemon']),
  litResult: () => row([['lit-dry', '처음'], ['lit-acid', '산성 용액을', '떨어뜨렸을 때'], ['lit-base', '염기성 용액을', '떨어뜨렸을 때']], { h: 158 }),
  litQ: () => svg(300, 190, put.fit('lit-base', 20, 4, 260, 182).g),
  ppTubes: () => row([['tube-clear', '산성 용액'], ['tube-pink', '염기성 용액']], { w: 230, h: 150 }),
  ppQ: () => pair('tube-clear', 'tube-pink', { w: 210, h: 140 }),
  litDrop: () => svg(200, 190, put.fit('lit-drop', 6, 4, 188, 182).g),
  safety: () => svg(300, 160, put.fit('safety', 6, 4, 288, 152).g),
  // ── 붉은 양배추 지시약
  cabMake: () => chain([['cabbage', '붉은 양배추'], ['cab-brew', '뜨거운 물에 우리기'], ['cab-juice', '걸러 낸 지시약']], { h: 138, gap: 22 }),
  cabScale: () => { const p = put.fit('cab-row', 10, 2, 460, 150); const L = ['붉은색', '자홍색', '보라색', '푸른색', '초록색', '노란색']; return svg(480, 200, p.g + L.map((t, i) => nm(p.at('t' + (i + 1))[0], 166, t)).join('') + arrow(70, 180, 30, 180, { color: '#c02858' }) + arrow(410, 180, 450, 180, { color: '#8a7a10' }) + left(78, 184, '산성이 강해요', { fill: '#a8204c' }) + label(402, 184, '염기성이 강해요', { fill: '#6f6208', anchor: 'end' })); },
  cabQ: () => marks(['tube-red', 'tube-green', 'tube-rose', 'tube-yellow'], { w: 250, h: 140 }),
  wellsCab: () => { const p = plateAt('wells-cab', 6, 38, 348, 170); const L = ['식초', '레몬즙', '사이다', '묽은 염산', '유리 세정제', '비눗물', '석회수', '']; return svg(360, 256, p.g + L.map((t, i) => { const k = 'w' + (i + 1), top = i < 4, x = p.at(k)[0], y = top ? 16 : 232, name = t ? nm(x, y, t) : nm(x, y, '묽은 수산화') + nm(x, y + 14, '나트륨 용액'); return lead([x, p.at(k)[1] + (top ? -10 : 10)], x, top ? y + 5 : y - 13) + name; }).join('')); },
  wellsQ: () => { const p = plateAt('wells-cab', 6, 6, 248, 140); return svg(260, 152, p.g + '㉠㉡㉢㉣㉤㉥㉦㉧'.split('').map((t, i) => { const [x, y] = p.at('w' + (i + 1)); return tag(x - 20, y - 16, t); }).join('')); },
  classFlow: () => { const box = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}"/>`; return svg(380, 214, box(20, 2, 340, 44, '#f1ece0') + nm(190, 20, '눈으로 구별하기 어려운 무색투명한 용액') + nm(190, 38, '석회수, 묽은 염산, 묽은 수산화 나트륨 용액') + arrow(190, 50, 190, 86, { color: G }) + left(200, 72, '붉은 양배추 지시약을 넣어요', { fill: GD }) + arrow(180, 90, 100, 112, { color: G }) + arrow(200, 90, 282, 112, { color: G }) + box(2, 116, 182, 96, '#f8e3e8') + box(196, 116, 182, 96, '#e2f0e6') + put.fit('tube-red', 6, 126, 30, 76).g + put.fit('tube-green', 200, 126, 30, 76).g + nm(110, 146, '붉은색') + nm(110, 164, '→ 산성 용액') + nm(110, 192, '묽은 염산') + nm(304, 138, '초록색·노란색') + nm(304, 156, '→ 염기성 용액') + nm(304, 184, '석회수, 묽은 수산화') + nm(304, 200, '나트륨 용액')); },
  // ── 성질
  reactAcid: () => react('hcl', '묽은 염산(산성 용액)에 넣었을 때'),
  reactBase: () => react('naoh', '묽은 수산화 나트륨 용액(염기성 용액)에 넣었을 때'),
  mixAdd: () => { const p = put.fit('mix-add', 14, 2, 80, 160); const [dx, dy] = p.at('dropper'), [lx, ly] = p.at('liquid'); return svg(200, 166, p.g + lead([dx, dy], 100, 30) + nm(146, 28, '묽은 수산화') + nm(146, 42, '나트륨 용액') + lead([lx, ly], 100, ly) + nm(146, ly - 2, '지시약을 넣은') + nm(146, ly + 12, '묽은 염산')); },
  mixSeq: () => chain([['mix-0', '처음'], ['mix-1', '1번'], ['mix-2', '2번'], ['mix-3', '3번'], ['mix-4', '4번']], { h: 110, gap: 14 }),
  ppMix: () => chain([['pp-mix-0', '염기성 용액'], ['pp-mix-1', '묽은 염산을 조금'], ['pp-mix-2', '더 많이 넣음']], { h: 124, gap: 34 }),
  usesRow: () => { const L = [['use-fish', '생선에 레몬즙'], ['use-vinegar', '도마를 식초로'], ['use-toilet', '변기 청소 세제'], ['use-antacid', '속쓰림에 먹는 약'], ['use-window', '유리창 세정제'], ['use-soap', '비누']]; return svg(480, 250, L.map(([n, t], i) => { const x = (i % 3) * 163, y = Math.floor(i / 3) * 128; return panel(x, y, 154, 122) + put.fit(n, x + 8, y + 5, 138, 93).g + nm(x + 77, y + 114, t); }).join('')); },
  acidrain: () => { const p = put.fit('acidrain', 0, 8, 480, 240); const [sx, sy] = p.at('smoke'), [rx, ry] = p.at('rain'), [tx, ty] = p.at('tree'), [lx, ly] = p.at('lake'); return svg(480, 272, p.g + lead([sx + 14, sy], sx + 44, sy - 8) + left(sx + 47, sy - 6, '오염 물질') + lead([rx + 14, ry], rx + 52, ry) + left(rx + 55, ry + 4, '산성비') + lead([tx, ty + 44], tx - 34, 256) + nm(tx - 34, 268, '상한 나무') + lead([lx, ly], lx, 256) + nm(lx, 268, '호수')); },
  statuePair: () => row([['statue-new', '처음'], ['statue-old', '비를 오래 맞은 뒤']], { w: 240, h: 170 }),
  seaShells: () => row([['shell-ok', '온전한 껍데기'], ['shell-worn', '구멍 난 껍데기']], { w: 240, h: 170 }),
  eggQ: () => pair('egg-hcl', 'egg-naoh', { h: 156 }),
  tofuQ: () => pair('tofu-naoh', 'tofu-hcl', { h: 156 }),
  mixQ: () => marks(['mix-2', 'mix-0', 'mix-4'], { w: 330, h: 134 }),
  useQ: () => quad(['use-fish', 'use-toilet', 'use-antacid', 'use-window'], { w: 280, h: 190 }),
  shellQ: () => pair('shell-ok', 'shell-worn', { w: 300, h: 134 }),
  vinegarUse: () => svg(240, 176, put.fit('use-vinegar', 4, 4, 232, 168).g),
  // ── 융합 읽기
  violet: () => { const a = put.fit('violets', 6, 6, 128, 146), b = put.fit('violet-test', 156, 14, 318, 138); return svg(480, 176, panel(0, 0, 140, 176) + panel(148, 0, 332, 176) + a.g + b.g + nm(70, 168, '제비꽃') + nm(b.at('a')[0], 168, '제비꽃 물') + nm(b.at('b')[0], 168, '산을 떨어뜨린 곳')); },
  pagodas: () => row([['pagoda', '대리석 돌탑'], ['pagoda-glass', '유리 보호각을 씌운 돌탑']], { w: 480, h: 300 }),
  // ── 창의 탐구
  make1: make('make1'), make2: make('make2'), make3: make('make3'), make4: make('make4'),
  // ── 정리
  sumColor: () => svg(480, 150, [['산성 용액', 0, ['tube-red', 'tube-clear'], '#f8e3e8'], ['염기성 용액', 244, ['tube-green', 'tube-pink'], '#e2f0e6']].map(([t, x, n, f]) => panel(x, 0, 236, 150, f) + txt(x + 118, 16, t, { size: 12, w: 800, fill: C.ink }) + put.fit(n[0], x + 34, 22, 52, 104).g + put.fit(n[1], x + 150, 22, 52, 104).g + nm(x + 60, 142, '양배추 지시약') + nm(x + 176, 142, '페놀프탈레인')).join('')),
  sumSort: () => svg(360, 62, ['sol-vinegar', 'sol-soap', 'sol-lime', 'sol-hcl', 'tube-pink', 'tube-green'].map((n, i) => panel(i * 61, 0, 55, 62) + put.fit(n, i * 61 + 4, 3, 47, 56).g).join('')),
  sumReact: () => svg(360, 66, ['egg-hcl', 'tofu-naoh', 'mix-0', 'mix-2', 'mix-4'].map((n, i) => panel(i * 73, 0, 68, 66) + put.fit(n, i * 73 + 5, 3, 58, 60).g).join('')),
  sumLife: () => svg(360, 70, ['use-fish', 'use-antacid', 'statue-old', 'shell-worn'].map((n, i) => panel(i * 91, 0, 86, 70) + put.fit(n, i * 91 + 5, 3, 76, 64).g).join('')),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '산과', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '염기', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 용액 분류하기', { fill: C.soft, size: 11 })}${label(393, 14, '02 성질과 이용', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '지시약: 색이 변해 알려 줌', B)}${node(0, 83, 168, '산성: 식초, 묽은 염산', { ...B, hide: true })}${node(0, 139, 168, '염기성: 비눗물, 석회수', { ...B, hide: true })}
      ${node(306, 27, 174, '섞으면 지시약 색이 변함', { hide: true })}${node(306, 83, 174, '이용: 요리, 청소, 약')}${node(306, 139, 174, '산성화: 돌과 생물에 피해')}`);
  },
};
