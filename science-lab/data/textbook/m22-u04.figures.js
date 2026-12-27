// 2-2 4단원 「별과 우주」 그림: 개념 그림(fig-c)과 탐구·문항 그림(fig-q)을 합친다. 3D 그림은 science-lab-assets 저장소의 textbook/m22-u04/.
import { FIGC } from './m22-u04.fig-c.js';
import { FIGQ } from './m22-u04.fig-q.js';

export const FIG = { ...FIGC, ...FIGQ };
