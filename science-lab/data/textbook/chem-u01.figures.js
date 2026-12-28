// 화학 1단원 「화학의 언어」 교재 그림. 개념·탐구·정리 그림(fig-c)과 문제 그림(fig-q)을 모은다.
import { FIGC } from './chem-u01.fig-c.js';
import { FIGQ } from './chem-u01.fig-q.js';
export const FIG = { ...FIGC, ...FIGQ };
