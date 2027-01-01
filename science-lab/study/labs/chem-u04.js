// 역동적인 화학 반응 — 3D 실험이 있는 탐구. 열쇠 = 단원 안에서 몇 번째 탐구인가(1부터).
export const LABS = {
  1: () => import('./chem-u04-1.js'),
  2: () => import('./chem-u04-2.js'),
  3: () => import('./chem-u04-3.js'),
  4: () => import('./chem-u04-4.js'),
};
