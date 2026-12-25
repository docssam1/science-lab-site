// 5-1 1단원 「지층과 화석」 교재 그림.
// 3D로 찍은 그림(tools/textbook-3d/s51-u01.scenes.js)에 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s51-u01.shots.js';

const put = shots('s51-u01', SHOTS);
const GD = '#1e4631', G = '#2f6b4a';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const fit = (n, x, y, w, h) => put.fit(n, x, y, w, h).g;

// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 10, size = 11.5, sub = 10.4 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21; return panel(x, 0, cw, h) + fit(name, x + 6, 5, cw - 12, h - foot - 8) + txt(x + cw / 2, h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) + (b ? txt(x + cw / 2, h - 6, b, { size: sub, w: 500, fill: C.soft }) : ''); }).join('')); };
// (가)(나)(다) 카드
const gana = (names, { w = 300, h = 100, gap = 8, top = 18 } = {}) => { const n = names.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, names.map((m, i) => { const x = i * (cw + gap); return panel(x, 0, cw, h) + fit(m, x + 4, top, cw - 8, h - top - 5) + mark(x + 6, 14, ['(가)', '(나)', '(다)', '(라)'][i]); }).join('')); };
const grid = (names, { w = 300, h = 200, gap = 7 } = {}) => { const cw = (w - gap) / 2, ch = (h - gap) / 2; return svg(w, h, names.map((m, i) => { const x = (i % 2) * (cw + gap), y = Math.floor(i / 2) * (ch + gap); return panel(x, y, cw, ch) + fit(m, x + 6, y + 18, cw - 12, ch - 23) + mark(x + 7, y + 14, ['(가)', '(나)', '(다)', '(라)'][i]); }).join('')); };
// 번호 붙은 과정 그림 2×2
const steps = (list, { w = 480, h = 248, gap = 8 } = {}) => { const cw = (w - gap) / 2, ch = (h - gap) / 2; return svg(w, h, list.map(([m, t], i) => { const x = (i % 2) * (cw + gap), y = Math.floor(i / 2) * (ch + gap); return panel(x, y, cw, ch) + fit(m, x + 8, y + 4, cw - 16, ch - 27) + txt(x + cw / 2, y + ch - 7, t, { size: 11.2, w: 700, fill: C.ink }); }).join('')); };

export const FIG = {
  // ── 지층
  strata: () => row([['st-flat', '수평인 지층'], ['st-fold', '휘어진 지층'], ['st-fault', '끊어진 지층']], { h: 112 }),
  strataQ: () => gana(['st-fold', 'st-fault', 'st-flat'], { h: 92 }),
  flatFoldQ: () => gana(['st-flat', 'st-fold'], { h: 112 }),
  layerQ: () => { const p = put.fit('st-flat', 14, 4, 210, 142); return svg(300, 150, `${p.g}${[['l5', 260, 30, '㉠'], ['l1', 260, 128, '㉡'], ['l3', 260, 80, '㉢']].map(([k, x, y, t]) => lead(p.at(k), x - 11, y) + tag(x, y, t)).join('')}`); },
  formation: () => steps([['form-1', '① 물이 알갱이를 옮겨 바닥에 쌓아요'], ['form-2', '② 그 위에 새 층이 또 쌓여요'], ['form-3', '③ 무게에 눌려 단단해져요'], ['form-4', '④ 땅 위로 드러나고 깎여요']]),
  formQ: () => grid(['form-3', 'form-1', 'form-4', 'form-2'], { h: 188 }),
  tankLab: () => row([['tank-1', '① 자갈 넣기'], ['tank-2', '② 모래 넣기'], ['tank-3', '③ 진흙 넣기']], { h: 126 }),
  tankQ: () => { const p = put.fit('tank-3', 24, 4, 190, 142); return svg(300, 150, `${p.g}${[['b', 252, 78, '㉠'], ['c', 252, 36, '㉡'], ['a', 252, 122, '㉢']].map(([k, x, y, t]) => lead(p.at(k), x - 11, y) + tag(x, y, t)).join('')}`); },
  cliffFig: () => svg(480, 270, fit('cliff-sea', 6, 2, 468, 266)),
  // ── 퇴적암
  rocks: () => row([['rock-mud', '이암', '진흙이 굳은 것'], ['rock-sand', '사암', '주로 모래'], ['rock-gravel', '역암', '자갈이 섞인 것']], { h: 122 }),
  zooms: () => row([['zoom-mud', '진흙 알갱이'], ['zoom-sand', '모래 알갱이'], ['zoom-gravel', '자갈 알갱이']], { w: 400, h: 126 }),
  rockQ: () => gana(['rock-sand', 'rock-gravel', 'rock-mud'], { h: 96 }),
  zoomQ: () => gana(['zoom-gravel', 'zoom-mud', 'zoom-sand'], { h: 112 }),
  cupLab: () => svg(220, 190, fit('cup-1', 6, 2, 208, 186)),
  // ── 화석
  fosAnimal: () => row([['fos-fish', '물고기'], ['fos-trilo', '삼엽충'], ['fos-ammo', '암모나이트']], { h: 112 }),
  fosPlant: () => row([['fos-fern', '고사리'], ['fos-leaf', '나뭇잎']], { w: 340, h: 112 }),
  fosTrace: () => row([['fos-track', '공룡 발자국'], ['fos-bird', '새 발자국'], ['fos-egg', '공룡 알']], { h: 112 }),
  fosLab: () => row([['fos-fish', '물고기 화석'], ['fos-fern', '고사리 화석'], ['fos-track', '발자국 화석']], { h: 112 }),
  fosQ: () => { const L = ['fos-track', 'fos-fish', 'fos-fern', 'fos-egg']; const cw = 146, ch = 92; return svg(300, 190, L.map((m, i) => { const x = (i % 2) * (cw + 8), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + fit(m, x + 20, y + 6, cw - 26, ch - 12) + tag(x + 12, y + 13, '㉠㉡㉢㉣'[i]); }).join('')); },
  footBoth: () => row([['foot-now', '오늘 모래에 남긴 발자국'], ['fos-track', '지층에 남은 발자국 화석']], { w: 400, h: 124 }),
  footBothQ: () => gana(['foot-now', 'fos-track'], { h: 100 }),
  process: () => steps([['proc-1', '① 죽은 생물이 바닥에 가라앉아요'], ['proc-2', '② 모래와 진흙에 덮여요'], ['proc-3', '③ 층이 쌓이고 단단해져요'], ['proc-4', '④ 깎여서 화석이 드러나요']], { h: 278 }),
  procQ: () => grid(['proc-3', 'proc-1', 'proc-4', 'proc-2'], { h: 216 }),
  moldRow: () => row([['mold-1', '누르기'], ['mold-2', '자국 남기기'], ['mold-3', '석고 붓기'], ['mold-4', '떼어 내기']], { h: 96, size: 11 }),
  moldQ: () => gana(['mold-1', 'mold-2', 'mold-4'], { h: 96 }),
  moldRowQ: () => row([['mold-1', '누르기'], ['mold-2', '자국'], ['mold-3', '석고 붓기'], ['mold-4', '떼어 내기']], { w: 330, h: 80, size: 11 }),
  envPair: () => row([['env-sea', '산호가 사는 바다'], ['env-fern', '고사리가 자라는 숲']], { w: 440, h: 148 }),
  envQ: () => gana(['fos-coral', 'fos-fern'], { h: 108 }),
  ichFig: () => svg(480, 216, fit('fos-ich', 6, 2, 468, 212)),
  make1: () => svg(150, 92, fit('mold-1', 14, 2, 122, 88)), make2: () => svg(150, 92, fit('mold-2', 14, 2, 122, 88)), make3: () => svg(150, 92, fit('mold-3', 14, 2, 122, 88)), make4: () => svg(150, 92, fit('mold-4', 4, 2, 142, 88)),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '지층과', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '화석', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 지층과 퇴적암', { fill: C.soft, size: 11 })}${label(393, 14, '02 화석', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '지층: 층층이 쌓여 굳음', { ...B, hide: true })}${node(0, 83, 168, '퇴적암: 이암, 사암, 역암', B)}${node(0, 139, 168, '분류 기준: 알갱이 크기', { ...B, hide: true })}
      ${node(306, 27, 174, '화석: 옛 생물의 몸과 흔적', { hide: true })}${node(306, 83, 174, '생성: 덮이고 굳어 남음')}${node(306, 139, 174, '옛 환경을 추리함')}`);
  },
};
