// 고등 생명과학 1단원 「생명 시스템의 구성」 그림
import { FIGC } from './bio-u01.fig-c.js';
import { FIGQ } from './bio-u01.fig-q.js';
import { grow } from './bio-u01.fig-lib.js';

export const FIG = Object.fromEntries(Object.entries({ ...FIGC, ...FIGQ }).map(([k, f]) => [k, grow(f)]));
