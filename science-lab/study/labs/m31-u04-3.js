// 중3 운동과 에너지 · 탐구 3 — 안내 관 속으로 추를 떨어뜨려 못이 박힌 깊이 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const FALL = 0.5, HIT = 0.3, LEAD = 0.4, DUR = 2.9;
// 화면에서 높이 1 cm의 길이, 못이 박힌 깊이 1 cm의 길이(크게 나타낸다)
const HU = 0.075, DU = 0.16;

export function spec(Q) {
  // head: ['높이(cm)', '10', '20', '30'], rows: [['0.5 kg 추의 깊이(cm)', …], ['1 kg 추의 깊이(cm)', …]]
  const H = Q.table.head, R = Q.table.rows;
  const heights = H.slice(1);
  const masses = R.map((r) => r[0].replace(' 추의 깊이(cm)', ''));
  const depth = (s) => R[s.m][s.h + 1];
  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, roundedBoxGeometry, ruler, lathe } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.8, 2.2));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const metal = mat(0x9aa6b6, { metalness: 0.88, roughness: 0.25 });
    const dark = mat(0x4a5266, { metalness: 0.75, roughness: 0.35 });
    const navy = glossMat(0x2a2f3d, { roughness: 0.45 });
    // 스티로폼과 못
    const FOAM = 0.75;
    part(roundedBoxGeometry(1.2, FOAM, 0.85, 0.06), mat(0xf4f6fb, { roughness: 0.95 }), 0, FOAM / 2, 0);
    const NAIL = 0.72, HEAD = 0.05;
    // 처음 못 머리 윗면의 높이
    const y0 = FOAM + 0.55;
    const nail = new THREE.Group(); g.add(nail);
    part(new THREE.CylinderGeometry(0.035, 0.035, NAIL, 16), metal, 0, -HEAD - NAIL / 2, 0, nail);
    part(new THREE.CylinderGeometry(0.11, 0.11, HEAD, 32), metal, 0, -HEAD / 2, 0, nail);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.012, 8, 40), new THREE.MeshBasicMaterial({ color: 0xff7a1a })); ring.rotation.x = Math.PI / 2; ring.position.set(0, y0, 0); g.add(ring);
    // 처음 자리와 지금 못 머리 사이(박힌 깊이)
    const gap = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1, 0.035), new THREE.MeshBasicMaterial({ color: 0xff7a1a })); gap.position.set(0.19, y0, 0.1); g.add(gap);
    // 안내 관: 못 머리 위로 떨어지는 길
    const heightsN = heights.map(Number), top = Math.max(...heightsN);
    const TUBE0 = y0 + 0.16, TUBE1 = y0 + top * HU + 0.55;
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xdcecff, roughness: 0.04, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, TUBE1 - TUBE0, 48, 1, true), glass);
    tube.position.y = (TUBE0 + TUBE1) / 2; tube.renderOrder = 2; g.add(tube);
    [TUBE0, TUBE1].forEach((y) => { const rim = part(new THREE.TorusGeometry(0.29, 0.022, 12, 48), dark, 0, y, 0); rim.rotation.x = Math.PI / 2; });
    // 스탠드와 집게
    part(roundedBoxGeometry(0.7, 0.1, 0.6, 0.04), navy, 0.95, 0.05, -0.25);
    part(new THREE.CylinderGeometry(0.035, 0.035, TUBE1, 20), metal, 0.95, TUBE1 / 2, -0.25);
    [TUBE0 + 0.35, TUBE1 - 0.25].forEach((y) => {
      part(new THREE.BoxGeometry(0.72, 0.05, 0.05), dark, 0.6, y, -0.25);
      part(new THREE.BoxGeometry(0.05, 0.05, 0.25), dark, 0.25, y, -0.13);
      const c = part(new THREE.TorusGeometry(0.31, 0.025, 10, 40), dark, 0, y, 0); c.rotation.x = Math.PI / 2;
    });
    // 높이를 재는 자: 0은 못 머리
    const cm = top + 5;
    const rl = ruler({ cm, unit: HU, vertical: true, zeroTop: false, stand: false, width: 0.4 });
    rl.position.set(-0.85, y0 - rl.yOf(0), 0); g.add(rl);
    part(new THREE.CylinderGeometry(0.025, 0.025, y0 + cm * HU, 14), metal, -0.85, (y0 + cm * HU) / 2, -0.08);
    part(roundedBoxGeometry(0.45, 0.08, 0.45, 0.03), navy, -0.85, 0.04, -0.06);
    // 추 두 개
    const weight = (label1, r, h, color) => {
      const w = new THREE.Group();
      part(lathe([[0, 0], [r - 0.025, 0], [r, 0.025], [r, h - 0.025], [r - 0.025, h], [0, h]], 40), mat(color, { metalness: 0.75, roughness: 0.3 }), 0, 0, 0, w);
      const hook = part(new THREE.TorusGeometry(0.055, 0.018, 10, 24), metal, 0, h + 0.05, 0, w); hook.castShadow = false;
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const x = cv.getContext('2d');
      x.fillStyle = '#ffffff'; x.font = '800 60px "Pretendard Variable", "Pretendard", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label1, 128, 50);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.003, r + 0.003, h * 0.62, 40, 1, true, -0.8, 1.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
      plate.position.y = h / 2; w.add(plate);
      g.add(w); return w;
    };
    const ws = [weight(masses[0], 0.18, 0.28, 0x8b6a2f), weight(masses[1], 0.22, 0.42, 0x4a5266)];
    // 놓는 높이 표시
    const mark = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.022, 0.022), new THREE.MeshBasicMaterial({ color: 0x2456c4 })); mark.position.set(-0.47, 0, 0.3); g.add(mark);
    const tags = [['안내 관', 0.72, TUBE1 - 0.05], ['스티로폼', 1.0, 0.45], ['못', 0.65, y0 - 0.2]];
    tags.forEach(([s, x, y]) => { const l = label(s, { size: 0.14 }); l.position.set(x, y, 0.3); g.add(l); });

    g.userData.set = (state, t, { running, ran }) => {
      const h = Number(heights[state.h]) * HU;
      const d = Number(depth(state)) * DU;
      const fall = ran ? 1 : running ? clamp((t - LEAD) / FALL, 0, 1) : 0;
      const hit = ran ? 1 : running ? smooth(LEAD + FALL, LEAD + FALL + HIT, t) : 0;
      nail.position.y = y0 - d * hit;
      ws.forEach((w, i) => { w.visible = i === state.m; });
      const w = ws[state.m];
      // 못을 친 뒤에는 깊이를 잴 수 있게 추를 다시 들어 올린다
      const up = ran ? 1 : running ? smooth(LEAD + FALL + HIT + 0.3, LEAD + FALL + HIT + 0.9, t) : 0;
      w.position.set(0, y0 + h * (1 - fall * fall) - d * hit + up * (0.3 + d), 0);
      gap.visible = hit > 0;
      gap.scale.y = Math.max(0.001, d * hit);
      gap.position.y = y0 - (d * hit) / 2;
      mark.position.y = y0 + h;
      ring.visible = hit > 0;
    };
    return g;
  };
  const conds = masses.flatMap((_, m) => heights.map((__, h) => ({ m, h })));
  return {
    aria: '안내 관 속으로 추를 떨어뜨려 스티로폼에 꽂힌 못을 박는 3D. 못이 박힌 깊이를 재요.',
    controls: [
      { key: 'm', label: '추의 질량', options: masses.map((s, i) => [i, s]) },
      { key: 'h', label: '놓는 높이', options: heights.map((s, i) => [i, `${s} cm`]) },
    ],
    initial: { m: 0, h: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.4, frame: [[-1.15, 0, -0.4], [1.3, 4.25, 0.4]] } },
    readouts: [['d', '못이 박힌 깊이']],
    read: (s) => ({ d: `${depth(s)} cm` }),
    runLabel: '추 떨어뜨리기',
    duration: () => DUR,
    columns: ['추의 질량', H[0], '못이 박힌 깊이(cm)'],
    freeCells: [0],
    row: (s) => ({ id: `${s.m}-${s.h}`, order: s.m * 10 + s.h, cells: [masses[s.m], heights[s.h], depth(s)] }),
    tips: {
      ready: (s) => `${masses[s.m]} 추를 ${heights[s.h]} cm 높이에 두었어요. 못은 얼마나 박힐까요?`,
      running: () => '추가 떨어져 못을 치는 순간을 봐요.',
      done: () => '주황 고리는 못 머리의 처음 자리예요. 깊이를 「표에 적기」로 남겨요.',
    },
    autoList: conds,
    autoEnd: '모두 적었어요. 높이가 같을 때와 질량이 같을 때를 나누어 견주어 봐요.',
    note: '못이 박힌 깊이는 잘 보이게 크게 나타내요.',
    shape: 'tall',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
