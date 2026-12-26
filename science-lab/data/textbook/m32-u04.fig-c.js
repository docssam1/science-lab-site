// 개념 쪽 그림(l1Link · l1Plan)과 개념 지도(map). 직업과 과학의 연결, 계획의 차례를 SVG로 그린다.
import { C, svg, txt, arrow } from '../../textbook/figures.js';

const INK = C.ink, GRN = '#1f5c47', PALE = '#e3eee6', WARM = '#efe7d4', LINE = '#b7a985';
const box = (x, y, w, h, fill, stroke = LINE, r = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const link = (x1, y1, x2, y2, o = {}) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${o.color || LINE}" stroke-width="${o.w || 1.4}" fill="none"/>`;

const l1Link = () => {
  const rows = [['다리 설계', '힘의 작용'], ['농작물 키우기', '광합성'], ['악기 조율', '소리와 진동']];
  let g = txt(90, 16, '하는 일', { size: 13, w: 800, fill: GRN }) + txt(390, 16, '쓰는 과학', { size: 13, w: 800, fill: GRN });
  rows.forEach(([a, b], i) => {
    const y = 26 + i * 44;
    g += box(20, y, 140, 34, WARM) + txt(90, y + 22, a, { size: 13.5, w: 700 })
      + box(320, y, 140, 34, PALE, GRN) + txt(390, y + 22, b, { size: 13.5, w: 700 })
      + `<circle cx="160" cy="${y + 17}" r="3.5" fill="${INK}"/>` + arrow(160, y + 17, 316, y + 17, { color: INK, width: 1.6 });
  });
  return svg(480, 158, g);
};

const l1Plan = () => {
  const steps = [['① 나', '흥미·잘하는 것'], ['② 직업', '하는 일 조사'], ['③ 과학', '필요한 과학'], ['④ 할 일', '언제, 무엇을'], ['⑤ 돌아보기', '해 보고 고치기']];
  let g = '';
  steps.forEach(([a, b], i) => {
    const x = 3 + i * 95.5, w = 90, t = i ? 10 : 0;
    g += `<path d="M${x} 14H${x + w - 10}L${x + w + 4} 42L${x + w - 10} 70H${x}${t ? `L${x + t + 2} 42` : ''}Z" fill="${i === 4 ? WARM : PALE}" stroke="${GRN}" stroke-width="1.2"/>`
      + txt(x + w / 2 + (i ? 4 : 0), 38, a, { size: 13, w: 800, fill: GRN }) + txt(x + w / 2 + (i ? 3 : -1), 57, b, { size: 11.5, w: 600 });
  });
  const xa = 430, xb = 48;
  g += `<path d="M${xa} 74V94H${xb}V80" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 3"/><path d="M${xb} 72L${xb - 5} 82H${xb + 5}Z" fill="${INK}"/>`
    + `<rect x="166" y="85" width="148" height="18" fill="#fff"/>` + txt(240, 98, '고쳐서 다시 시작', { size: 12, w: 700 });
  return svg(480, 108, g);
};

// 개념 지도: blank면 빈칸 ㉠~㉢, answer면 빨간 답
const map = (o = {}) => {
  const slot = (cx, cy, mark, word) => !o.blank ? txt(cx, cy + 5, word, { size: 13.5, w: 800, fill: GRN })
    : `<rect x="${cx - 27}" y="${cy - 11}" width="54" height="22" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + (o.answer ? txt(cx, cy + 5, word, { size: 13.5, w: 800, fill: '#c2452d' }) : txt(cx, cy + 5, mark, { size: 13, w: 700 }));
  let g = link(240, 46, 85, 62) + link(240, 46, 240, 62) + link(240, 46, 395, 62);
  g += box(150, 8, 180, 38, GRN, GRN, 19) + txt(240, 32, '과학과 나의 미래', { size: 15, w: 800, fill: '#fff' });
  // 가지 1
  g += box(10, 62, 150, 34, PALE, GRN) + txt(o.blank ? 57 : 62, 84, '직업 속', { size: 13, w: 700 }) + slot(o.blank ? 112 : 108, 79, '㉠', '과학');
  g += link(85, 96, 47, 118) + link(85, 96, 122, 118);
  g += box(8, 118, 74, 30, WARM) + txt(45, 138, '요리사', { size: 12, w: 700 }) + box(86, 118, 80, 30, WARM) + txt(126, 138, '조명 디자이너', { size: 11.5, w: 700 });
  // 가지 2
  g += box(175, 62, 130, 34, PALE, GRN) + txt(240, 84, '과학기술의 발달', { size: 13, w: 700 });
  g += arrow(240, 98, 240, 115, { color: INK, width: 1.4 });
  g += box(175, 118, 130, 34, WARM) + txt(o.blank ? 214 : 222, 140, '직업의', { size: 13, w: 700 }) + slot(o.blank ? 265 : 263, 135, '㉡', '변화');
  g += txt(240, 172, '새로 생김 · 바뀜 · 줄어듦', { size: 11.5, w: 600, fill: C.soft });
  // 가지 3
  g += box(350, 62, 90, 30, PALE, GRN) + txt(395, 82, '진로', { size: 13, w: 700 });
  g += arrow(395, 94, 395, 106, { color: INK, width: 1.4 });
  g += box(345, 108, 100, 28, WARM) + txt(395, 127, '필요한 과학', { size: 12, w: 700 });
  g += arrow(395, 138, 395, 150, { color: INK, width: 1.4 });
  g += box(332, 152, 126, 30, WARM) + txt(o.blank ? 367 : 376, 172, '학습', { size: 13, w: 700 }) + slot(o.blank ? 418 : 414, 167, '㉢', '계획');
  return svg(480, 186, g);
};

export const FIGC = { l1Link, l1Plan, map };
