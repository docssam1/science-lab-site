// 고등 화학 4단원 「역동적인 화학 반응」 3D 장면
import * as P from './parts-chem-u04.js';
import { grp, box, matte } from './parts.js';
import { THREE } from './rig.js';

const one = (build, o = {}) => ({ elev: 0.22, turn: -0.16, px: 200, view: [7, 6], look: [0, 1.2, 0], ground: 0.18, ...o, build });

// 적정 장치: 뷰렛 + 스탠드 + 흰 타일 + 삼각 플라스크
function titration(p, x = 0, { color = P.PALE, level = 0.85, fill = 0.78, drops = true } = {}) {
  P.bstand(p, x, 0, { h: 7.6, clamps: [4.7, 6.6] });
  const b = P.burette(p, x, 3.0, 0, { len: 3.9, level: fill, color: 0xbfe3f5, o: 0.6 });
  P.tile(p, x, 0.1);
  P.flaskA(p, x, 0.12, 0, { color, level, s: 0.82 });
  if (drops) P.drop(p, x, 2.72, 0);
  return b;
}
// 거의 보이지 않는 점: 찍은 그림의 둘레를 넓힌다
const pad = (p, pts) => pts.forEach(([x, y, z]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.03 })); m.position.set(x, y, z); m.castShadow = false; p.add(m); });
const opener = p => {
  const b = titration(p, 0.2);
  P.volFlask(p, -2.7, 0, 0.35, { color: P.BLUE, s: 1.15 });
  const t = P.tubes(p, [P.UNIV[0], P.UNIV[2], P.UNIV[3], P.UNIV[5]], { x: 3.3, z: 0.6 });
  pad(p, [[-4.3, 0.8, 0], [6.5, 0.8, 0], [0.2, 8.45, 0]]); // 표지는 테두리까지 채워 자르므로 둘레에 여백을 둔다
  return { burette: b.mid, flask: [0.95, 0.8, 0.9], vol: [-2.3, 2.6, 0.8], tubes: t.t4 };
};

export const SCENES = {
  'open': one(opener, { elev: 0.2, turn: -0.1, view: [12.2, 9.8], look: [0.3, 3.7, 0], px: 165 }),
  'titration': one(p => { const b = titration(p, 0); return { burette: b.mid, level: b.level, cock: b.cock, tip: b.tip, flask: [0.8, 0.85, 0.7], tile: [1.3, 0.12, 1.3], clamp: [-0.2, 6.6, -0.8] }; }, { view: [6.2, 10.2], look: [0, 3.9, 0], px: 170 }),
  'endpoint': one(p => {
    const at = {};
    [[null, -3.0], [P.PALE, 0], [0xd8337e, 3.0]].forEach(([c, x], i) => { P.tile(p, x, 0, 2.6, 2.6); P.flaskA(p, x, 0.12, 0, { color: c, level: 1.1, o: i === 2 ? 0.82 : undefined }); at['f' + (i + 1)] = [x, 0.9, 1.3]; at['n' + (i + 1)] = [x, 3.3, 0]; });
    return at;
  }, { elev: 0.3, turn: -0.08, view: [10.4, 5.4], look: [0, 1.6, 0], px: 170 }),
  'volflask': one(p => { P.volFlask(p, 0, 0, 0, { color: P.BLUE, stop: false }); return { mark: [0.24, 2.9, 0.1], neck: [0.24, 2.4, 0.1], belly: [1.05, 0.8, 0.4], mouth: [0.27, 3.62, 0] }; }, { elev: 0.16, turn: -0.08, view: [3.6, 5.0], look: [0, 1.85, 0], px: 210 }),
  'pipette': one(p => { const r = P.pipette(p, 0, 0, 0, { color: 0x8fc8ea }); return r; }, { elev: 0.1, turn: -0.05, view: [2.6, 6.6], look: [0, 2.75, 0], px: 210, ground: 0 }),
  'tools': one(p => {
    P.volFlask(p, -4.2, 0, 0, { level: 0, s: 1.05 });
    P.bstand(p, -1.4, 0, { h: 6.8, clamps: [3.6, 5.3] });
    const b = P.burette(p, -1.4, 1.5, 0, { len: 4.0, level: 0, color: P.CLEAR });
    P.bstand(p, 1.8, 0, { h: 6.0, clamps: [4.7] });
    const q = P.pipette(p, 1.8, 0.9, 0, { full: false, s: 0.95 });
    P.flaskA(p, 4.5, 0, 0.3, { level: 0, s: 0.95 });
    return { vol: [-4.2, 3.6, 0], bur: b.mid, pip: q.bulb, filler: q.filler, erl: [4.5, 2.4, 0.3] };
  }, { elev: 0.16, turn: -0.08, view: [12.6, 8.4], look: [0.2, 3.2, 0], px: 140 }),
  'prep': one(p => {
    P.beaker(p, -3.1, 0, 0.3, { r: 0.85, h: 1.7 }); P.pool(grp(p, -3.1, 0, 0.3), 0.8, 0.05, 0.75, { color: P.BLUE, opacity: 0.6 });
    P.volFlask(p, 0, 0, 0, { color: 0x7fbdea, level: 1.3, stop: false });
    P.funnel(p, 0, 3.62, 0, { level: 0 });
    const w = P.washBottle(p, 2.4, 0, 0.3);
    return { beaker: [-3.1, 1.2, 1.2], funnel: [0.55, 4.5, 0.4], flask: [1.0, 0.9, 0.6], wash: [2.4, 1.5, 1.0], mark: [0.25, 2.9, 0.1] };
  }, { elev: 0.2, turn: -0.08, view: [9.2, 6.6], look: [-0.1, 2.4, 0], px: 160 }),
  'ph': one(p => {
    P.beaker(p, 1.5, 0, 0.2, { r: 0.85, h: 1.8 }); P.pool(grp(p, 1.5, 0, 0.2), 0.8, 0.05, 1.25, { color: 0xbfe2f0, opacity: 0.5 });
    const m = P.phMeter(p, -1.4, 0, { probe: [1.5, 0.2] });
    return { lcd: m.lcd, probe: m.probe, beaker: [2.3, 1.0, 0.8] };
  }, { elev: 0.24, turn: -0.12, view: [7.2, 5.6], look: [0.1, 1.9, 0], px: 170 }),
  'univ': one(p => P.tubes(p, P.UNIV), { elev: 0.16, turn: -0.06, view: [9.0, 4.6], look: [0, 1.7, 0], px: 160 }),
  'series': one(p => {
    const at = {}, cols = [[0x1f74c8, 0.86], [0x4f9fe2, 0.6], [0x9ccdf0, 0.48], [0xd9eef9, 0.42]];
    cols.forEach(([c, o], i) => { const x = -4.05 + i * 2.7; P.volFlask(p, x, 0, 0, { color: c, o, s: 0.95 }); at['f' + (i + 1)] = [x, 0.75, 1.05]; at['n' + (i + 1)] = [x, 3.9, 0]; });
    return at;
  }, { elev: 0.18, turn: -0.06, view: [12.0, 5.4], look: [0, 1.9, 0], px: 140 }),
  'vinegar': one(p => {
    // 식초병(빈 상표), 10배 묽힌 용액의 부피 플라스크, 적정할 플라스크
    const g = grp(p, -3.0, 0, 0.1);
    P.pool(g, 0.72, 0.08, 1.9, { color: 0xd9a548, top: 0xecc57a, opacity: 0.85 });
    P.beaker(p, -3.0, 0, 0.1, { r: 0.78, h: 2.4, marks: false, spout: false });
    box(g, 0.9, 0.7, 0.04, matte(0xf7f3ea), 0, 0.95, 0.8, 0.02);
    P.volFlask(p, -0.5, 0, 0, { color: 0xf2dca6, o: 0.6 });
    P.tile(p, 2.5, 0.2, 2.5, 2.5);
    P.flaskA(p, 2.5, 0.12, 0.2, { color: P.PALE, level: 1.0, s: 0.92 });
    return { raw: [-3.0, 1.5, 0.95], dil: [-0.5, 0.9, 1.1], flask: [2.5, 1.0, 1.4] };
  }, { elev: 0.22, turn: -0.1, view: [9.6, 5.8], look: [-0.2, 1.9, 0], px: 160 }),
};
