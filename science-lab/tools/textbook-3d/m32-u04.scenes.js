// 중3-2 과학과 나의 미래: 3D 장면
import * as S from './parts-m32-u04.js';
const one = ({ build, ...o }) => ({ elev: 0.3, turn: -0.15, px: 180, view: [9, 7], look: [0, 1.5, 0], ground: 0.2, ...o, build });
export const SCENES = {
  'open': one({ build: p => S.openStage(p), bleed: true, elev: 0.3, turn: 0, view: [11.6, 11], look: [0, 2.9, 0], px: 190, ground: 0 }),
  'stage-rgb': one({ build: p => S.rgbStage(p), bleed: true, elev: 0.14, turn: 0, view: [10.4, 6.0], look: [0, 2.55, 0], px: 190, ground: 0 }),
  'spots': one({ build: p => S.spots(p), elev: 0.4, turn: -0.3, view: [9, 5], look: [0, 0.9, 0], px: 200 }),
  'q-stage': one({ build: p => S.stageSmall(p), elev: 0.12, turn: -0.06, view: [10, 7.4], look: [0, 2.25, 0], px: 190, ground: 0 }),
  'q-lens': one({ build: p => S.lensTest(p), elev: 0.22, turn: -0.08, view: [8, 6], look: [0, 1.8, 0], px: 190 }),
  'q-camera': one({ build: p => S.photoTake(p), elev: 0.22, turn: -0.08, view: [8.4, 5.6], look: [0, 1.5, 0], px: 190 }),
  'scan': one({ build: p => S.ultrasound(p), elev: 0.3, turn: -0.06, view: [10.2, 7], look: [0.1, 1.8, 0], px: 180 }),
  'coach': one({ build: p => S.coach(p), elev: 0.26, turn: -0.06, view: [7.6, 4.8], look: [0, 1.2, 0], px: 220 }),
  'chef': one({ build: p => S.chefVisit(p), elev: 0.26, turn: -0.06, view: [10.2, 7], look: [0, 1.8, 0], px: 180 }),
  'talk': one({ build: p => S.talkBoard(p), elev: 0.26, turn: -0.08, view: [8.8, 6.2], look: [0, 1.8, 0], px: 180 }),
  'drone': one({ build: p => S.droneField(p), elev: 0.4, turn: -0.1, view: [11, 7], look: [0, 1.1, 0], px: 180 }),
  'restore': one({ build: p => S.restore(p), elev: 0.34, turn: -0.08, view: [8, 6], look: [0, 1.6, 0], px: 190 }),
};
