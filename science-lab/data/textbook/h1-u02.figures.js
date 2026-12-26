// 고1 통합과학1 2단원 「물질과 규칙성」 그림. 개념 지도·개념 쪽(fig-c)과 문항·탐구·유형·읽기(fig-q)를 합친다.
import { FIGC } from './h1-u02.fig-c.js';
import { FIGQ } from './h1-u02.fig-q.js';

export const FIG = { ...FIGQ, ...FIGC };
