// 중3-2 「과학과 나의 미래」 그림: 개념 그림(fig-c)과 문항 그림(fig-q)을 합친다.
import { FIGC } from './m32-u04.fig-c.js';
import { FIGQ } from './m32-u04.fig-q.js';

export const FIG = { ...FIGQ, ...FIGC };
