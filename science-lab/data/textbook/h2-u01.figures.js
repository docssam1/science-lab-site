// h2-u01 「변화와 다양성」 그림: 개념 쪽(fig-c)과 문항 쪽(fig-q)을 모은다.
import { FIGC } from './h2-u01.fig-c.js';
import { FIGQ } from './h2-u01.fig-q.js';
// 문항 그림은 두 단 쪽의 좁은 칸에 들어간다. 인쇄했을 때 글자가 7pt 아래로 내려가지 않도록 가장 작은 글자 크기를 정한다.
const FLOOR = { d8Furnace: 13, x4Ions: 10.8 };
const floor = (name, f) => o => f(o).replace(/font-size="([\d.]+)"/g, (m, v) => (+v < (FLOOR[name] ?? 12.2) ? `font-size="${FLOOR[name] ?? 12.2}"` : m));
export const FIG = { ...FIGC, ...Object.fromEntries(Object.entries(FIGQ).map(([k, f]) => [k, floor(k, f)])) };
