// 중2 전기와 자기 · 탐구 1 — 문지른 막대를 검전기의 금속판에 가까이 하며 금속박 살펴보기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 2.6;
// 과정마다: 쓰는 막대, 처음·끝 막대 거리(0 = 가까이, 1 = 멀리), 처음·끝 금속박 벌어진 각, 막대 전하 표시 수
const PLAN = [
  { rod: 0, from: 1, to: 0, a0: 0, a1: 0.36, n: 4 },
  { rod: 0, from: 0, to: 1, a0: 0.36, a1: 0, n: 4 },
  { rod: 0, from: 1, to: 0, a0: 0, a1: 0.66, n: 9 },
  { rod: 1, from: 1, to: 0, a0: 0, a1: 0.36, n: 4 },
];
const NAMES = ['① 가까이', '② 치우기', '③ 더 문지름', '④ 유리 막대'];

export function spec(Q) {
  // [과정, 금속박]
  const R = Q.table.rows;
  const build = (kit) => {
    const { THREE, mat, glossMat, label, roundedBoxGeometry, labTable, thickGlass, lathe, round } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.8, 2.0));
    const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const metal = mat(0xd3d9e3, { metalness: 0.9, roughness: 0.18 });
    const brass = mat(0xd8ab48, { metalness: 0.85, roughness: 0.24 });
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };

    // 검전기: 받침, 유리통, 마개, 금속 막대, 금속판, 금속박
    const S = new THREE.Group(); S.position.x = -0.25; g.add(S);
    part(new THREE.CylinderGeometry(0.62, 0.68, 0.1, 48), glossMat(0x2f3b55), 0, 0.05, 0, S);
    const jar = part(lathe(round([[0.001, 0.1], [0.52, 0.1, 0.06], [0.52, 1.14, 0.1], [0.2, 1.24, 0.03], [0.2, 1.28]]), 64), thickGlass(0xdcebf8, 0.12), 0, 0, 0, S);
    jar.renderOrder = 6;
    part(new THREE.TorusGeometry(0.52, 0.016, 10, 64), mat(0x9fbdd6, { metalness: 0.4, roughness: 0.1 }), 0, 0.16, 0, S).rotation.x = Math.PI / 2;
    part(new THREE.CylinderGeometry(0.17, 0.2, 0.14, 32), mat(0x3a3f4d, { roughness: 0.8 }), 0, 1.3, 0, S);
    part(new THREE.CylinderGeometry(0.028, 0.028, 0.9, 20), brass, 0, 1.2, 0, S);
    part(lathe(round([[0.001, 0], [0.36, 0, 0.02], [0.36, 0.07, 0.03], [0.001, 0.07]]), 56), metal, 0, 1.63, 0, S);
    // 금속박: 위 끝에서 돌아 벌어진다
    const foilMat = new THREE.MeshStandardMaterial({ color: 0xf6c63c, metalness: 0.75, roughness: 0.28, emissive: 0x7a5200, emissiveIntensity: 0.35, side: THREE.DoubleSide });
    const foils = [-1, 1].map((s) => {
      const hinge = new THREE.Group(); hinge.position.set(s * 0.045, 0.78, 0); S.add(hinge);
      part(new THREE.BoxGeometry(0.085, 0.52, 0.012), foilMat, 0, -0.25, 0, hinge);
      return hinge;
    });
    part(new THREE.BoxGeometry(0.2, 0.05, 0.07), brass, 0, 0.79, 0, S);

    // 막대: 손잡이 쪽이 오른쪽, 끝이 금속판 위에 온다
    const plastic = glossMat(0x2456c4, { roughness: 0.28 });
    const glassy = new THREE.MeshPhysicalMaterial({ color: 0x9fe3e0, roughness: 0.04, transparent: true, opacity: 0.62, clearcoat: 1, envMapIntensity: 1.6 });
    const makeRod = (material) => {
      const o = new THREE.Group(); g.add(o);
      const body = part(new THREE.CylinderGeometry(0.075, 0.075, 1.5, 28), material, 0.75, 0, 0, o); body.rotation.z = Math.PI / 2;
      for (const x of [0, 1.5]) part(new THREE.SphereGeometry(0.076, 24, 18), material, x, 0, 0, o);
      return o;
    };
    const rods = [makeRod(plastic), makeRod(glassy)];
    // 전하 표시(막대 위에 붙은 작은 판)
    const signTex = (s, color) => {
      const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
      x.beginPath(); x.arc(48, 48, 44, 0, Math.PI * 2); x.fillStyle = color; x.fill(); x.fillStyle = '#fff';
      x.fillRect(22, 41, 52, 14); if (s === '+') x.fillRect(41, 22, 14, 52);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    };
    const signs = [['−', '#2456c4'], ['+', '#d23b30']].map(([s, col], i) => {
      const t = signTex(s, col);
      return Array.from({ length: 9 }, (_, k) => {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }));
        sp.scale.set(0.12, 0.12, 1); sp.position.set(0.08 + k * 0.15, 0.17, 0); rods[i].add(sp);
        return sp;
      });
    });
    // 문지르는 천: 털가죽(갈색 털)과 명주 헝겊(연분홍)
    const fur = new THREE.Group(); fur.position.set(0.95, 0, 0.45); g.add(fur);
    part(roundedBoxGeometry(0.62, 0.09, 0.46, 0.04), mat(0x8a5a33, { roughness: 0.95 }), 0, 0.045, 0, fur);
    const hair = mat(0xa9764a, { roughness: 1 });
    for (let i = 0; i < 90; i++) {
      const x = ((i % 10) - 4.5) * 0.062 + ((i * 7) % 5 - 2) * 0.006, z = (Math.floor(i / 10) - 4) * 0.048 + ((i * 3) % 5 - 2) * 0.006;
      const h = part(new THREE.ConeGeometry(0.014, 0.09, 6), hair, x, 0.12, z, fur);
      h.rotation.z = ((i * 13) % 11 - 5) * 0.09; h.rotation.x = ((i * 17) % 9 - 4) * 0.08;
    }
    const silk = new THREE.Group(); silk.position.set(-1.05, 0, 0.55); g.add(silk);
    const silkMat = glossMat(0xf2b7c6, { roughness: 0.3 });
    part(roundedBoxGeometry(0.5, 0.035, 0.42, 0.016), silkMat, 0, 0.018, 0, silk);
    part(roundedBoxGeometry(0.42, 0.03, 0.34, 0.014), silkMat, 0.03, 0.05, 0.02, silk).rotation.y = 0.14;

    const names = [label('플라스틱 막대', { size: 0.14 }), label('유리 막대', { size: 0.14 })];
    const foilName = label('금속박', { size: 0.14 }); foilName.position.set(-1.25, 0.6, 0); g.add(foilName);
    const discName = label('금속판', { size: 0.14 }); discName.position.set(-1.25, 1.64, 0); g.add(discName);
    names.forEach((n) => g.add(n));

    g.userData.set = (state, t, { running, ran }) => {
      const P = PLAN[state.c];
      const k = ran ? 1 : running ? smooth(0.2, DUR - 0.7, t) : 0;
      // 금속박은 막대가 거의 다 온 뒤부터 따라 움직인다
      const kf = ran ? 1 : running ? smooth(0.9, DUR - 0.2, t) : 0;
      const far = P.from + (P.to - P.from) * k;
      const a = P.a0 + (P.a1 - P.a0) * kf;
      foils[0].rotation.z = -a; foils[1].rotation.z = a;
      const wobble = running && t < DUR - 0.2 ? Math.sin(t * 18) * 0.012 * smooth(0.9, 1.3, t) * (1 - smooth(1.6, DUR - 0.2, t)) : 0;
      foils[0].rotation.z -= wobble; foils[1].rotation.z += wobble;
      rods.forEach((o, i) => {
        o.visible = i === P.rod;
        if (!o.visible) return;
        const near = V(-0.2, 1.88, 0), away = V(0.3, 2.25, 0);
        o.position.lerpVectors(near, away, far);
        o.rotation.z = 0.04 + far * 0.1;
      });
      signs.forEach((list, i) => list.forEach((s, n) => { s.visible = i === P.rod && n < P.n; }));
      names.forEach((n, i) => { n.visible = i === P.rod; if (n.visible) n.position.set(rods[i].position.x + 1.05, rods[i].position.y + 0.42, 0); });
    };
    return g;
  };
  return {
    aria: '검전기의 금속판에 문지른 막대를 가까이 하는 3D. 금속박의 움직임을 살펴봐요.',
    controls: [{ key: 'c', label: '해 볼 과정', options: NAMES.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.16, phi: 1.28, frame: [[-1.3, 0, -0.4], [1.75, 2.45, 0.6]] } },
    readouts: [['f', '금속박']],
    read: (s) => ({ f: R[s.c][1] }),
    runLabel: (s) => ['가까이 하기', '막대 치우기', '가까이 하기', '가까이 하기'][s.c],
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => [
        '털가죽으로 문지른 플라스틱 막대예요. 금속판에 닿지 않게 가까이 하면 금속박은 어떻게 될까요?',
        '금속박이 벌어진 상태예요. 막대를 멀리 치우면 어떻게 될까요?',
        '플라스틱 막대를 더 여러 번 문질렀어요. 같은 거리에서 금속박은 ①과 견주어 어떨까요?',
        '명주 헝겊으로 문지른 유리 막대예요. 가까이 하면 금속박은 어떻게 될까요?',
      ][s.c],
      running: () => '막대는 금속판에 닿지 않아요. 아래 금속박을 잘 봐요.',
      done: () => '금속박의 모양을 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '네 과정을 모두 적었어요. 금속박이 얼마나 벌어졌는지 견주어 봐요.',
    note: '동그라미 표시는 막대가 띤 전하예요. 더 많이 문지르면 표시가 많아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
