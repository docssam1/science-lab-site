// 1-2 2단원 「기체의 성질」 교재 그림: 개념·개념 지도(fig-c)와 나머지(fig-q)를 합친다.
import { FIGC } from './m12-u02.fig-c.js';
import { FIGQ } from './m12-u02.fig-q.js';

export const FIG = { ...FIGQ, ...FIGC };
