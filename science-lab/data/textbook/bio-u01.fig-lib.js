// 생명과학 1단원 「생명 시스템의 구성」 그림 공용 도구: 글자·화살표·그래프는 물리학 1단원 것을 그대로 쓰고, 3D 그림 놓기만 이 단원 것으로.
import { shots } from '../../textbook/figures.js';
import { SHOTS } from './bio-u01.shots.js';
import { C, svg, r1, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, fitQ, person } from './phy-u01.fig-lib.js';

export { C, svg, SHOTS, r1, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, fitQ, person };
export const put = shots('bio-u01', SHOTS);
export const RED = C.nd, BLUE = C.sd, GRN = '#23804f', BROWN = '#8a5a2b', PURPLE = '#7b4a9a';

// 3D 그림을 상자 안에 맞춰 놓는다. labels: [[자리, 글, 글x, 글y, 정렬]] — 글에서 자리까지 가는 선
export function photo(name, x, y, w, h, labels = [], { size = 12.5 } = {}) {
  const s = put.fit(name, x, y, w, h);
  let o = s.g;
  for (const [a, text, tx, ty, anchor = 'middle'] of labels) {
    const [px, py] = s.at(a);
    const ex = anchor === 'start' ? tx - 3 : anchor === 'end' ? tx + 3 : tx;
    const ey = anchor === 'middle' ? (ty < py ? ty + 4 : ty - size) : ty - size * 0.35;
    o += line(px, py, ex, ey, { c: C.soft, w: 0.9 }) + dot(px, py, 2.2) + T(tx, ty, text, { size, anchor });
  }
  return o;
}
// 이름이 든 둥근 칸
export const card = (x, y, w, h, lines, { fill = '#fff', c = C.ink, size = 12.5, tc = C.ink, rx = 8 } = {}) => {
  const L = Array.isArray(lines) ? lines : [lines];
  return box(x, y, w, h, { fill, c, sw: 1.2, rx }) + L.map((t, i) => T(x + w / 2, y + h / 2 + size * 0.36 + (i - (L.length - 1) / 2) * size * 1.22, t, { size, fill: tc, halo: '' })).join('');
};

// 글자가 그림 아래로 잘리지 않게 그림 높이를 늘린다(축 이름이 글자 크기를 키우면 아래로 나갈 수 있다).
export const grow = f => o => {
  const s = f(o), m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!m) return s;
  let need = +m[2];
  for (const t of s.matchAll(/<text x="[^"]*" y="([\d.]+)" font-size="([\d.]+)"/g)) need = Math.max(need, +t[1] + +t[2] * 0.36 + 2);
  return need > +m[2] ? s.replace(m[0], `viewBox="0 0 ${m[1]} ${Math.ceil(need)}"`) : s;
};
