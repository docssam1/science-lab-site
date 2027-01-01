// 중2 물질의 특성 · 탐구 3 — 모래·소금·스타이로폼 섞은 것을 물에 넣어 건지고, 거르고, 증발시켜 나누기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.6;
const STEPS = ['① 저어서 건지기', '② 거름종이로 거르기', '③ 가열해 증발시키기'];
const RUN = ['물을 붓고 저어 건지기', '거름 장치에 부어 거르기', '거른 물 증발시키기'];
// 단계마다 얻는 성분(표의 성분 이름)
const GOT = ['스타이로폼', '모래', '소금'];

export function spec(Q) {
  const rowOf = (i) => Q.table.rows.findIndex((r) => r[0] === GOT[i]);
  const cells = (i) => Q.table.rows[rowOf(i)];

  const build = ({ THREE, mat, glossMat, label, labTable, beaker, hotPlate, thickGlass, lathe, round, roundedBoxGeometry, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(5.0, 2.4));
    const AX = -1.6, BX = 0.08, CX = 1.65;
    const rnd = (i) => Math.abs(Math.sin(i * 45.73 + 3.1) * 43758.5453) % 1;
    const dummy = new THREE.Object3D();
    const grains = (parent, n, geo, material) => { const m = new THREE.InstancedMesh(geo, material, n); m.frustumCulled = false; m.userData.noFrame = true; m.castShadow = true; parent.add(m); return m; };
    const put = (m, i, x, y, z, s) => { dummy.position.set(x, y, z); dummy.rotation.set(i, i * 1.7, i * 0.3); dummy.scale.setScalar(s); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); };
    const sandGeo = new THREE.DodecahedronGeometry(0.036), foamGeo = new THREE.SphereGeometry(0.058, 16, 12), saltGeo = new THREE.BoxGeometry(0.046, 0.046, 0.046);
    const sandMat = mat(0xb9853f, { roughness: 0.95 }), foamMat = mat(0xffffff, { roughness: 0.6, emissive: 0x555a66 }), saltMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1, emissive: 0x667080, emissiveIntensity: 0.5 });
    const NS = 190, NF = 34, NA = 55;

    // 첫째 비커(섞기)
    const A = beaker({ r: 0.46, h: 0.95, level: 0, tint: 0x63b4f2, opacity: 0.3 }); A.position.set(AX, 0, -0.15); g.add(A);
    const sandA = grains(A, NS, sandGeo, sandMat), foamA = grains(A, NF, foamGeo, foamMat), saltA = grains(A, NA, saltGeo, saltMat);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.35, 16), thickGlass(0x9fd0f0, 0.75)); g.add(rod);
    // 붓는 물줄기
    const water = new THREE.MeshPhysicalMaterial({ color: 0x3f9ff0, roughness: 0.05, transparent: true, opacity: 0.8, clearcoat: 1, depthWrite: false });
    const stream = () => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 1, 12), water); s.visible = false; s.renderOrder = 4; g.add(s); return s; };
    const inStream = stream();
    // 건져 낸 것을 담는 접시
    const slate = new THREE.MeshPhysicalMaterial({ color: 0x39508a, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide });
    const porcelain = new THREE.MeshPhysicalMaterial({ color: 0xcfd8e8, roughness: 0.15, clearcoat: 1, side: THREE.DoubleSide });
    const plateF = new THREE.Mesh(lathe(round([[0.001, 0.012], [0.3, 0.012, 0.03], [0.42, 0.11], [0.4, 0.12], [0.28, 0.045], [0.001, 0.045]]), 64), slate);
    plateF.position.set(AX + 0.8, 0, 0.72); plateF.receiveShadow = true; g.add(plateF);
    const foamD = grains(g, NF, foamGeo, foamMat);
    // 숟가락
    const spoon = new THREE.Group(); g.add(spoon);
    const steelM = new THREE.MeshStandardMaterial({ color: 0xc3ccd8, metalness: 0.85, roughness: 0.25 });
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), steelM); bowl.scale.y = 0.45; bowl.material.side = THREE.DoubleSide;
    const handle = new THREE.Mesh(roundedBoxGeometry(0.05, 0.75, 0.025, 0.01), steelM); handle.position.set(-0.4, 0.31, 0); handle.rotation.z = 0.93;
    spoon.add(bowl, handle);

    // 거름 장치: 스탠드·고리·깔때기·거름종이
    const dark = glossMat(0x39435a);
    const base = new THREE.Mesh(roundedBoxGeometry(0.8, 0.09, 0.5, 0.03), dark); base.position.set(BX, 0.045, -0.65); g.add(base);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.75, 24), steelM); pole.position.set(BX, 0.9, -0.72); pole.castShadow = true; g.add(pole);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.4, 16), steelM); arm.rotation.x = Math.PI / 2; arm.position.set(BX, 1.43, -0.52); g.add(arm);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.028, 12, 56), steelM); hoop.rotation.x = Math.PI / 2; hoop.position.set(BX, 1.43, -0.05); g.add(hoop);
    const funnel = new THREE.Mesh(lathe([[0.05, 0.62], [0.052, 0.98], [0.48, 1.62], [0.5, 1.625]], 64), thickGlass(0xdff0f8, 0.2));
    funnel.position.set(BX, 0, -0.05); funnel.renderOrder = 7; g.add(funnel);
    const lipF = new THREE.Mesh(new THREE.TorusGeometry(0.495, 0.016, 10, 64), new THREE.MeshPhysicalMaterial({ color: 0x8fb3d0, roughness: 0.05, metalness: 0.2, clearcoat: 1 })); lipF.rotation.x = Math.PI / 2; lipF.position.set(BX, 1.625, -0.05); g.add(lipF);
    const paper = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.05, 0.62, 56, 1, true), new THREE.MeshStandardMaterial({ color: 0xfffdf6, roughness: 0.95, side: THREE.DoubleSide, transparent: true, opacity: 0.75, depthWrite: false }));
    paper.position.set(BX, 1.31, -0.05); paper.renderOrder = 5; g.add(paper);
    const inFunnel = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.05, 1, 48), water); inFunnel.renderOrder = 4; g.add(inFunnel);
    const sandF = grains(g, NS, sandGeo, sandMat);
    const B = beaker({ r: 0.4, h: 0.72, level: 0, tint: 0x63b4f2, opacity: 0.42 }); B.position.set(BX, 0, -0.05); g.add(B);
    const drops = grains(g, 5, new THREE.SphereGeometry(0.03, 12, 8), water);
    const pourA = stream();

    // 증발 접시와 가열 장치
    const plate = hotPlate(); plate.position.set(CX, 0, -0.05); g.add(plate);
    const dy = plate.topY;
    const dish = new THREE.Mesh(lathe(round([[0.001, 0.015], [0.26, 0.015, 0.08], [0.5, 0.26], [0.47, 0.27], [0.25, 0.06, 0.08], [0.001, 0.055]]), 72), porcelain);
    dish.position.set(CX, dy, -0.1); dish.castShadow = true; g.add(dish);
    const brine = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.012, 64), water); brine.position.x = CX; brine.position.z = -0.1; brine.renderOrder = 4; g.add(brine);
    const crystals = grains(g, 150, saltGeo, saltMat);
    const pourB = stream();
    const steam = puffCloud(40, { color: 0xc8d4e4, opacity: 0.8, soft: 0.8 }); g.add(steam);

    const tags = ['건져 낸 것', '거름종이', '증발 접시'].map((n, i) => { const s = label(n, { size: 0.19 }); s.position.set([AX + 0.8, BX + 0.55, CX][i], [0.5, 1.95, 1.18][i], [0.75, -0.05, -0.1][i]); g.add(s); return s; });

    const line = (s, a, b) => {
      const d = new THREE.Vector3().subVectors(b, a); s.visible = true;
      s.scale.y = d.length(); s.position.copy(a).addScaledVector(d, 0.5);
      s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    };
    const V = (x, y, z) => new THREE.Vector3(x, y, z);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.i, now = ran ? DUR : running ? t : 0, k = clamp(now / DUR);
      const p = [i > 0 ? 1 : k, i > 1 ? 1 : i === 1 ? k : 0, i === 2 ? k : 0];
      const sec = [p[0] * DUR, p[1] * DUR, p[2] * DUR];
      [inStream, pourA, pourB].forEach((s) => { s.visible = false; });

      // 1단계: 물 붓고, 젓고, 건지기
      const fillW = smooth(0.2, 1.3, sec[0]), stir = smooth(1.3, 1.5, sec[0]) * (1 - smooth(3.0, 3.3, sec[0]));
      const angle = sec[0] * 9;
      const scoop = smooth(3.4, 4.0, sec[0]), carry = smooth(4.1, 5.0, sec[0]);
      const emptied = smooth(0.9, 3.9, sec[1]);
      const top = 0.06 + 0.58 * fillW * (1 - emptied);
      A.setLevel(top > 0.07 ? top : 0);
      if (i === 0 && running && sec[0] > 0.2 && sec[0] < 1.3) line(inStream, V(AX - 0.1, 1.75, -0.15), V(AX - 0.1, Math.max(0.1, top), -0.15));
      rod.visible = stir > 0.01;
      rod.position.set(AX + Math.cos(angle) * 0.17, 0.82 + (1 - stir) * 0.7, -0.15 + Math.sin(angle) * 0.17);
      rod.rotation.z = -Math.cos(angle) * 0.17; rod.rotation.x = Math.sin(angle) * 0.17;
      const dissolve = smooth(1.2, 3.0, sec[0]);
      for (let n = 0; n < NS; n++) {
        const a = rnd(n) * 6.283 + stir * angle * 0.6, r = Math.sqrt(rnd(n + 300)) * 0.38;
        const lift = stir * rnd(n + 600) * 0.28;
        const gone = rnd(n + 50) < emptied;
        put(sandA, n, Math.cos(a) * r, 0.085 + rnd(n + 900) * 0.09 + lift, Math.sin(a) * r, gone ? 0 : 1);
      }
      for (let n = 0; n < NA; n++) {
        const a = rnd(n + 7) * 6.283 + stir * angle * 0.8, r = Math.sqrt(rnd(n + 307)) * 0.36;
        put(saltA, n, Math.cos(a) * r, 0.17 + rnd(n + 907) * 0.07 + stir * rnd(n) * 0.25, Math.sin(a) * r, 1 - dissolve);
      }
      const scoopAt = V(AX + 0.05, top, -0.15), dropAt = V(AX + 0.8, 0.3, 0.72);
      for (let n = 0; n < NF; n++) {
        const a = rnd(n + 17) * 6.283 + stir * angle * 0.4, r = Math.sqrt(rnd(n + 317)) * 0.34;
        const floatY = 0.24 + rnd(n + 917) * 0.08 + (top - 0.22) * fillW;
        const gone = sec[0] >= 4.0;
        put(foamA, n, Math.cos(a) * r, floatY, Math.sin(a) * r, gone ? 0 : 1);
        // 숟가락에 실려 접시로
        const ox = Math.cos(a) * 0.1 * (rnd(n) + 0.2), oz = Math.sin(a) * 0.1 * (rnd(n) + 0.2);
        const da = rnd(n + 71) * 6.283, dr = Math.sqrt(rnd(n + 72)) * 0.25;
        const land = smooth(5.0, 5.4, sec[0]);
        const from = V(spoon.position.x + ox, spoon.position.y - 0.02 + rnd(n + 3) * 0.06, spoon.position.z + oz);
        const to = V(dropAt.x + Math.cos(da) * dr, 0.085 + rnd(n + 73) * 0.07, dropAt.z + Math.sin(da) * dr);
        from.lerp(to, i > 0 ? 1 : land);
        put(foamD, n, from.x, from.y, from.z, gone || i > 0 ? 1 : 0);
      }
      [sandA, foamA, saltA, foamD].forEach((m) => { m.instanceMatrix.needsUpdate = true; });
      spoon.visible = i === 0 && sec[0] > 3.3 && sec[0] < 5.35;
      const lifted = V(AX + 0.05, 1.35, -0.15);
      const at = scoopAt.clone().add(V((1 - scoop) * -0.4, (1 - scoop) * 0.55, 0));
      if (sec[0] > 4.1) at.copy(scoopAt).lerp(lifted, clamp(carry * 2)).lerp(V(dropAt.x, 0.42, dropAt.z), clamp(carry * 2 - 1));
      spoon.position.copy(at);

      // 2단계: 비커를 들어 깔때기에 붓기
      const go = smooth(0, 0.8, sec[1]) * (1 - smooth(4.4, 5.3, sec[1]));
      const tilt = smooth(0.7, 1.3, sec[1]) * (1 - smooth(3.9, 4.4, sec[1]));
      A.position.set(AX + (BX - 0.78 - AX) * go, 1.45 * go, -0.15 + 0.1 * go);
      A.rotation.z = -1.12 * tilt;
      if (i === 1 && running && sec[1] > 1.2 && sec[1] < 3.9) {
        const mouth = V(0.46, 0.95, 0).applyAxisAngle(V(0, 0, 1), A.rotation.z).add(A.position);
        line(pourA, mouth, V(BX - 0.18, 1.5, -0.05));
      }
      const inF = smooth(1.3, 3.0, sec[1]) * (1 - smooth(2.6, 5.2, sec[1]));
      const h = 0.5 * inF;
      inFunnel.visible = h > 0.02;
      inFunnel.scale.set(0.05 + h * 0.66, Math.max(0.01, h), 0.05 + h * 0.66); inFunnel.position.set(BX, 1.02 + h / 2, -0.05);
      for (let n = 0; n < NS; n++) {
        const a = rnd(n + 44) * 6.283, r = Math.sqrt(rnd(n + 344)), y = 1.05 + rnd(n + 944) * 0.24;
        put(sandF, n, BX + Math.cos(a) * r * (0.06 + (y - 1.0) * 0.64), y, -0.05 + Math.sin(a) * r * (0.06 + (y - 1.0) * 0.64), rnd(n + 50) < emptied ? 1 : 0);
      }
      sandF.instanceMatrix.needsUpdate = true;
      const got = smooth(1.6, 5.4, sec[1]);
      const toDish = smooth(0.9, 2.6, sec[2]);
      const levelB = 0.06 + 0.42 * got * (1 - toDish);
      B.setLevel(levelB > 0.07 ? levelB : 0);
      for (let n = 0; n < 5; n++) {
        const u = (sec[1] * 1.9 + n / 5) % 1;
        const on = i === 1 && running && got > 0.01 && got < 0.98;
        put(drops, n, BX, 0.66 - (0.66 - Math.max(0.1, levelB)) * u * u, -0.05, on ? 1 : 0);
      }
      drops.instanceMatrix.needsUpdate = true;

      // 3단계: 거른 물을 접시에 옮겨 가열
      const goB = smooth(0, 0.7, sec[2]) * (1 - smooth(2.8, 3.4, sec[2]));
      const tiltB = smooth(0.6, 1.0, sec[2]) * (1 - smooth(2.5, 2.8, sec[2]));
      B.position.set(BX + (CX - 0.78 - BX) * goB, 0.9 * goB, -0.05 + Math.sin(Math.PI * goB) * 0.55);
      B.rotation.z = -1.15 * tiltB;
      if (i === 2 && running && sec[2] > 1.0 && sec[2] < 2.6) {
        const mouth = V(0.4, 0.72, 0).applyAxisAngle(V(0, 0, 1), B.rotation.z).add(B.position);
        line(pourB, mouth, V(CX - 0.18, dy + 0.16, -0.1));
      }
      const boil = smooth(2.8, 5.2, sec[2]);
      const lv = smooth(1.0, 2.6, sec[2]) * (1 - boil);
      brine.visible = lv > 0.03;
      brine.position.y = dy + 0.06 + 0.15 * lv; brine.scale.set(0.26 + 0.18 * lv, 1, 0.26 + 0.18 * lv);
      plate.setOn(i === 2 && now > 2.5);
      for (let n = 0; n < 150; n++) {
        const a = rnd(n + 81) * 6.283, r = Math.sqrt(rnd(n + 381)) * 0.38;
        const y = dy + 0.07 + Math.max(0, r - 0.24) * 0.85 + rnd(n + 5) * 0.035;
        put(crystals, n, CX + Math.cos(a) * r, y, -0.1 + Math.sin(a) * r, i === 2 && rnd(n + 12) < boil * 1.02 - 0.02 ? 1 : 0);
      }
      crystals.instanceMatrix.needsUpdate = true;
      let m = 0;
      for (let n = 0; n < 30 && i === 2 && running && sec[2] > 2.8; n++) {
        const u = (n * 0.618 + sec[2] * 0.6) % 1;
        steam.userData.set(m++, CX + Math.sin(n * 4.7) * 0.3 * (0.4 + u), dy + 0.3 + u * 1.0, -0.1 + Math.cos(n * 2.3) * 0.22, 0.16 + u * 0.22, 0.85 * (1 - u) * (1 - smooth(5.0, 5.6, sec[2])));
      }
      steam.userData.commit(m);
      tags[0].visible = p[0] >= 0.99;
      tags[1].visible = p[1] >= 0.99;
      tags[2].visible = p[2] >= 0.99;
    };
    return g;
  };
  return {
    aria: '비커에 모래·소금·스타이로폼 알갱이를 섞어 놓고, 물에 넣어 건지고 거름 장치에 거른 뒤 증발시키는 세 단계 3D 실험.',
    controls: [{ key: 'i', label: '분리 단계', options: STEPS.map((n, i) => [i, n]) }],
    initial: { i: 0 },
    scene: { build, view: { theta: 0, phi: 1.1, frame: [[-2.3, 0, -0.75], [2.25, 2.05, 1.05]] } },
    readouts: [['n', Q.table.head[0]], ['a', Q.table.head[1]], ['b', Q.table.head[2]]],
    read: (s) => ({ n: cells(s.i)[0], a: cells(s.i)[1], b: cells(s.i)[2] }),
    live: () => ({ n: '나누는 중', a: '살펴보는 중', b: '살펴보는 중' }),
    runLabel: (s) => RUN[s.i],
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.i, order: s.i, cells: cells(s.i) }),
    tips: {
      ready: (s) => ['모래, 소금, 스타이로폼 알갱이가 섞여 있어요. 물에 넣고 저으면 무엇이 떠오를까요?', '남은 것을 거름 장치에 부어요. 거름종이에는 무엇이 남을까요?', '거른 물을 가열해요. 물이 날아가면 무엇이 남을까요?'][s.i],
      running: (s) => ['물을 붓고 유리 막대로 저은 뒤 떠오른 것을 건져요.', '거름종이를 지난 물이 아래 비커에 모여요.', '거른 물을 증발 접시에 옮겨 가열해요.'][s.i],
      done: () => '무엇을 얻었는지 확인하고 「표에 적기」를 눌러요.',
    },
    autoList: STEPS.map((_, i) => ({ i })),
    autoEnd: '세 성분을 모두 나눠 적었어요. 단계마다 어떤 특성의 차이를 썼는지 말해 봐요.',
    note: '알갱이는 잘 보이게 크게 그렸고, 거르고 증발시키는 시간은 짧게 줄였어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
