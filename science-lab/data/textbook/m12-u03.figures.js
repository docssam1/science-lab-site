// 1-2 3단원 「태양계」 그림: 개념 그림(fig-c)과 탐구·유형·문항 그림(fig-q)을 합친다. 3D 사진은 science-lab-assets 저장소의 textbook/m12-u03/.
import { FIGC } from './m12-u03.fig-c.js';
import { FIGQ } from './m12-u03.fig-q.js';

// 좁은 단에 들어가는 그림은 인쇄했을 때 글자가 7pt 아래로 내려가지 않게 글자만 키운다.
const bigger = (f, k) => () => f().replace(/font-size="([\d.]+)"/g, (_, v) => `font-size="${Math.round(v * k * 10) / 10}"`);

export const FIG = { ...FIGC, ...FIGQ, q2Project: bigger(FIGC.l2Project, 1.35), n5Orbits: bigger(FIGQ.n5Orbits, 1.08), x1Density: bigger(FIGQ.x1Density, 1.1),
  q3Dipper: bigger(FIGQ.q3Dipper, 1.2), q3Trail: bigger(FIGQ.q3Trail, 1.2), t3Zodiac: bigger(FIGQ.t3Zodiac, 1.26) };
