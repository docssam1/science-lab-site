// 중2 물질의 구성 · 탐구 1 — 물을 전기 분해해 두 관에 모인 기체의 부피를 견주고 성냥불·향불로 확인하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.9;
// 두 관의 x 좌표, 기체 기둥의 높이(2 : 1)
const TX = [-0.55, 0.55];
const GAS = [1.3, 0.65];

export function spec(Q) {
  const sides = Q.table.head.slice(1);
  const names = ['전극 쪽', ...Q.table.rows.map((r) => r[0])];
  const cells = (i) => [sides[i], ...Q.table.rows.map((r) => r[i + 1])];

  const build = ({ THREE, mat, glossMat, label, labTable, thickGlass, lathe, round, roundedBoxGeometry, powerSupply, wire, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(4.8, 2.2));
    const AX = 0.38, Z = 0.05, Y0 = 0.45, TOP = 2.3, R = 0.2;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const water = new THREE.MeshPhysicalMaterial({ color: 0x2f90e8, roughness: 0.05, transparent: true, opacity: 0.6, clearcoat: 1, depthWrite: false });
    const glass = thickGlass(0xdff0f8, 0.13);
    const edge = new THREE.MeshPhysicalMaterial({ color: 0x8fb3d0, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.9, clearcoat: 1 });
    const add = (geo, m, x, y, z, order) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (order) o.renderOrder = order; g.add(o); return o; };
    const steel = new THREE.MeshStandardMaterial({ color: 0xc3ccd8, metalness: 0.85, roughness: 0.25 });
    const dark = glossMat(0x39435a);

    // 스탠드
    add(roundedBoxGeometry(1.9, 0.1, 0.8, 0.04), dark, AX, 0.05, Z - 0.1).receiveShadow = true;
    add(new THREE.CylinderGeometry(0.035, 0.035, 2.4, 24), steel, AX, 1.25, Z - 0.38).castShadow = true;
    add(roundedBoxGeometry(1.4, 0.08, 0.08, 0.02), dark, AX, 1.9, Z - 0.3);

    // 아래 이음관과 가운데 관(물 저장 깔때기)
    const bridge = add(new THREE.CylinderGeometry(0.09, 0.09, 1.1, 24), glass, AX, Y0 + 0.06, Z, 7); bridge.rotation.z = Math.PI / 2;
    const bridgeW = add(new THREE.CylinderGeometry(0.07, 0.07, 1.1, 24), water, AX, Y0 + 0.06, Z, 4); bridgeW.rotation.z = Math.PI / 2;
    add(new THREE.CylinderGeometry(0.075, 0.075, 1.65, 24, 1, true), glass, AX, 1.35, Z - 0.02, 7);
    add(lathe(round([[0.075, 2.17], [0.23, 2.36, 0.06], [0.23, 2.65], [0.25, 2.66]]), 48), thickGlass(0xdff0f8, 0.18), AX, 0, Z - 0.02, 7);
    const ringTop = add(new THREE.TorusGeometry(0.245, 0.016, 8, 48), edge, AX, 2.66, Z - 0.02); ringTop.rotation.x = Math.PI / 2;
    const midW = add(new THREE.CylinderGeometry(0.056, 0.056, 1, 20), water, AX, 1, Z - 0.02, 4);
    const resW = add(new THREE.CylinderGeometry(0.21, 0.21, 1, 40), water, AX, 2.4, Z - 0.02, 4);

    const bubbleMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.9, clearcoat: 1, envMapIntensity: 2.4, emissive: 0x9ab8d8, emissiveIntensity: 0.45, depthWrite: false });
    const rnd = (i) => Math.abs(Math.sin(i * 37.91 + 5.7) * 43758.5453) % 1;
    const dummy = new THREE.Object3D();
    const tubes = TX.map((dx, n) => {
      const x = AX + dx;
      add(lathe(round([[0.001, Y0 - 0.1], [R, Y0 - 0.08, 0.08], [R, TOP - 0.1], [0.05, TOP + 0.06, 0.08], [0.045, TOP + 0.22], [0.03, TOP + 0.24]]), 56), glass, x, 0, Z, 8);
      [TOP - 0.12, Y0].forEach((y) => { const t = add(new THREE.TorusGeometry(R + 0.005, 0.012, 8, 56), edge, x, y, Z); t.rotation.x = Math.PI / 2; });
      // 눈금(두 관 같은 간격)
      for (let k = 0; k <= 10; k++) {
        const len = k % 5 === 0 ? 1.1 : 0.6;
        const m = add(new THREE.TorusGeometry(R + 0.006, 0.006, 4, 24, len), mat(0x16284e, { roughness: 0.4 }), x, TOP - 0.13 - k * 0.13, Z, 9);
        m.rotation.x = Math.PI / 2; m.rotation.z = Math.PI / 2 - len / 2;
      }
      // 꼭지
      const cock = add(new THREE.CylinderGeometry(0.035, 0.035, 0.26, 16), glossMat(0x2456c4), x, TOP + 0.13, Z);
      cock.rotation.z = Math.PI / 2;
      // 백금 전극
      add(roundedBoxGeometry(0.14, 0.24, 0.025, 0.008), new THREE.MeshStandardMaterial({ color: 0xaeb4be, metalness: 0.95, roughness: 0.3 }), x, Y0 + 0.06, Z);
      add(new THREE.CylinderGeometry(0.075, 0.09, 0.12, 24), glossMat(n ? 0xc2452d : 0x22262f), x, Y0 - 0.13, Z);
      const col = add(new THREE.CylinderGeometry(R - 0.022, R - 0.022, 1, 40), water, x, 1, Z, 4);
      const surf = add(new THREE.TorusGeometry(R - 0.025, 0.014, 8, 48), mat(0x14639f, { roughness: 0.3 }), x, 2, Z, 10); surf.rotation.x = Math.PI / 2;
      const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), bubbleMat, 80);
      bubbles.frustumCulled = false; bubbles.userData.noFrame = true; bubbles.renderOrder = 5; g.add(bubbles);
      return { x, col, surf, bubbles };
    });

    // 전원 장치와 전선
    const ps = powerSupply({ reading: '0.0 V' }); ps.position.set(-1.72, 0, 0.05); ps.scale.setScalar(0.92); g.add(ps);
    const term = ps.terminals.map((p) => p.clone().multiplyScalar(0.92).add(ps.position));
    g.add(wire([term[0], V(term[0].x + 0.1, 0.06, 0.85), V(AX + TX[0] - 0.25, 0.09, 0.55), V(AX + TX[0], Y0 - 0.2, Z + 0.06)], 0x22262f, 0.022));
    g.add(wire([term[1], V(term[1].x + 0.1, 0.06, 1.0), V(0.4, 0.09, 0.85), V(AX + TX[1], 0.12, 0.45), V(AX + TX[1], Y0 - 0.2, Z + 0.06)], 0xc2452d, 0.022));

    // 성냥과 향
    const flameMat = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false });
    const flame = (h) => {
      const f = new THREE.Group();
      [[0xff7a12, 0.9, 1], [0xffd53a, 0.95, 0.62]].forEach(([c, o, s]) => {
        const m = new THREE.Mesh(lathe([[0.001, -0.04 * s], [0.07 * s, 0.03 * s], [0.06 * s, 0.1 * s], [0.001, h * s]], 24), flameMat(c, o)); m.renderOrder = 11; f.add(m);
      });
      return f;
    };
    const match = new THREE.Group(); g.add(match);
    const mStick = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.75, 12), mat(0xd9ac6a, { roughness: 0.8 })); mStick.rotation.z = -1.2; mStick.position.set(-0.35, -0.13, 0);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 12), mat(0x7a2018)); const mFlame = flame(0.3); match.add(mStick, head, mFlame);
    const incense = new THREE.Group(); g.add(incense);
    const iStick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.8, 10), mat(0x8a5a2c, { roughness: 0.9 })); iStick.rotation.z = 1.2; iStick.position.set(0.37, -0.14, 0);
    const ember = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshStandardMaterial({ color: 0xff4a1a, emissive: 0xff4a1a, emissiveIntensity: 1.6 }));
    const iFlame = flame(0.46); incense.add(iStick, ember, iFlame);
    const smoke = puffCloud(16, { color: 0xaab4c4, opacity: 0.6, soft: 0.8 }); g.add(smoke);
    const burst = puffCloud(34, { color: 0xffa51e, opacity: 0.95, soft: 0.5 }); g.add(burst);

    const tags = sides.map((s, n) => { const o = label(s.replace(' 쪽', ''), { size: 0.22 }); o.position.set(AX + TX[n] + (n ? 0.5 : -0.5), 1.2, Z); g.add(o); return o; });
    const pop = label('「퍽」', { size: 0.3, color: '#c2452d' }); pop.position.set(AX + TX[0] - 0.55, TOP + 0.55, Z); g.add(pop);

    g.userData.set = (state, t, { running, ran }) => {
      const now = ran ? DUR : running ? t : 0, i = state.i;
      const power = (running && now > 0.35 && now < 3.6) || ran;
      ps.setReading(power ? '6.0 V' : '0.0 V');
      const k = smooth(0.4, 3.5, now);
      let moved = 0;
      tubes.forEach((u, n) => {
        const gas = GAS[n] * k; moved += gas;
        const top = TOP - 0.1 - gas;
        u.col.scale.y = top - Y0 + 0.08; u.col.position.y = (top + Y0 - 0.08) / 2;
        u.surf.position.y = top;
        const bubbling = running && now > 0.4 && now < 3.6;
        const count = bubbling ? (n ? 40 : 80) : ran ? (n ? 12 : 24) : 0;
        for (let j = 0; j < count; j++) {
          const p = (rnd(j + n * 100) + now * (0.75 + rnd(j + 9) * 0.5)) % 1;
          dummy.position.set(u.x + (rnd(j + 21) - 0.5) * (0.12 + p * 0.14), Y0 + 0.08 + p * (top - Y0 - 0.1), Z + (rnd(j + 33) - 0.5) * 0.18);
          dummy.scale.setScalar(0.016 + rnd(j + 45) * 0.022); dummy.updateMatrix(); u.bubbles.setMatrixAt(j, dummy.matrix);
        }
        u.bubbles.count = count; u.bubbles.instanceMatrix.needsUpdate = true;
      });
      const rise = moved / (GAS[0] + GAS[1]);
      const mh = 2.2 - Y0 + 0.02;
      midW.scale.y = mh; midW.position.y = Y0 + mh / 2;
      const rh = 0.04 + 0.28 * rise; resW.scale.y = rh; resW.position.y = 2.25 + rh / 2;

      const come = smooth(3.7, 4.5, now);
      const flick = 1 + Math.sin(now * 37) * 0.08;
      const tip = V(AX + TX[i], TOP + 0.3, Z);
      match.visible = i === 0 && now > 3.6;
      match.position.set(tip.x - 0.12 - (1 - come) * 0.8, tip.y + 0.02 - (1 - come) * 0.2, Z + 0.04);
      mFlame.position.y = 0.04; mFlame.scale.set(1, flick, 1);
      incense.visible = i === 1 && now > 3.6;
      incense.position.set(tip.x + 0.02 + (1 - come) * 0.8, tip.y + 0.06, Z + 0.02);
      const flare = smooth(4.5, 4.9, now);
      iFlame.visible = flare > 0.05; iFlame.position.y = 0.03; iFlame.scale.set(flare, flare * flick, flare);
      let s = 0;
      if (incense.visible && flare < 0.5) for (let j = 0; j < 16; j++) {
        const u = (j / 16 + now * 0.35) % 1;
        smoke.userData.set(s++, incense.position.x + Math.sin(u * 9) * 0.05, incense.position.y + u * 0.55, Z, 0.07 + u * 0.14, 1 - u);
      }
      smoke.userData.commit(s);
      // 수소가 한순간에 타는 불꽃
      const bang = i === 0 ? smooth(4.45, 4.6, now) * (1 - smooth(5.0, 5.7, now)) : 0;
      const still = i === 0 && ran;
      let b = 0;
      if (bang > 0.02 || still) for (let j = 0; j < 34; j++) {
        const a = rnd(j + 61) * 6.283, r = (0.08 + rnd(j + 63) * 0.34) * (still ? 0.6 : 0.4 + bang);
        burst.userData.set(b++, tip.x + Math.cos(a) * r, tip.y + 0.1 + Math.abs(Math.sin(a)) * r * 0.9, Z + 0.08, (0.14 + rnd(j + 65) * 0.24) * (still ? 0.75 : 0.6 + bang), still ? 0.85 : bang);
      }
      burst.userData.commit(b);
      pop.visible = i === 0 && now > 4.45;
      tags.forEach((o) => { o.visible = true; });
    };
    return g;
  };
  return {
    aria: '물이 든 전기 분해 장치의 두 관 아래에 전극이 있고 전원 장치에 이어진 3D. 두 관에 모인 기체를 견주고 성냥불과 향불로 확인해요.',
    controls: [{ key: 'i', label: '확인할 쪽', options: sides.map((s, i) => [i, s]) }],
    shape: 'tall',
    initial: { i: 0 },
    scene: { build, view: { theta: 0, phi: 1.35, frame: [[-2.35, 0, -0.35], [1.75, 2.95, 0.8]] } },
    readouts: [['v', names[1]], ['w', names[2]], ['r', names[3]]],
    read: (s) => ({ v: cells(s.i)[1], w: cells(s.i)[2], r: cells(s.i)[3] }),
    live: (s, t) => ({ v: t < 3.5 ? '모이는 중' : cells(s.i)[1], w: t < 3.7 ? '기다리는 중' : cells(s.i)[2], r: '살펴보는 중' }),
    runLabel: '전원 켜고 기체 확인하기',
    duration: () => DUR,
    columns: names,
    freeCells: [0],
    row: (s) => ({ id: s.i, order: s.i, cells: cells(s.i) }),
    tips: {
      ready: (s) => `전원을 켜면 두 전극에서 기체가 생겨요. ${sides[s.i]} 관에는 얼마나 모이고, 어떤 기체일까요?`,
      running: (s) => `기포가 올라와 관 위쪽에 모여요. 그다음 ${sides[s.i]} 관 끝을 확인해요.`,
      done: () => '두 관의 기체 높이를 눈금으로 견주고 「표에 적기」를 눌러요.',
    },
    autoList: sides.map((_, i) => ({ i })),
    autoEnd: '두 쪽을 모두 적었어요. 두 기체의 부피와 확인 결과를 견줘 봐요.',
    note: '물에는 전류가 잘 흐르도록 수산화 나트륨을 조금 녹였어요. 기체가 모이는 시간은 짧게 줄였어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
