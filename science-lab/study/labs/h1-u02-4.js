// 통합과학1 물질과 규칙성 · 탐구 4 — 소금과 설탕의 전기 전도성(고체·수용액).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, swapLabel } from './util.js';

const DUR = 2.6;

export function spec(Q) {
  const R = Q.table.rows, states = Q.table.head.slice(1);
  const lit = (s, p) => R[s][p + 1] === '켜짐';

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, bulb, battery, wire, beaker, petriDish, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.6, 2.2));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const dark = glossMat(0x232c45, { roughness: 0.35 }), metal = mat(0xc9d2df, { metalness: 0.85, roughness: 0.22 });
    const carbon = mat(0x2a2d33, { metalness: 0.35, roughness: 0.5 });
    const SX = 0.5, SZ = 0.3;

    const cell = battery({ text: '1.5 V' }); cell.scale.setScalar(1.15); cell.position.set(-1.15, 0, 0.35); g.add(cell);
    const lamp = bulb(); lamp.scale.setScalar(1.6); lamp.position.set(-0.72, 0, -0.45); g.add(lamp);
    // 전극을 내려 보내는 스탠드
    part(roundedBoxGeometry(0.5, 0.09, 0.4, 0.03), dark, 1.35, 0.045, SZ);
    part(new THREE.CylinderGeometry(0.032, 0.032, 1.75, 20), metal, 1.35, 0.9, SZ);
    const head = new THREE.Group(); g.add(head);
    part(roundedBoxGeometry(0.48, 0.16, 0.2, 0.04), glossMat(0x2456c4), 0, 0.62, 0, head);
    part(roundedBoxGeometry(0.64, 0.07, 0.07, 0.02), metal, 0.54, 0.62, 0, head);
    for (const x of [-0.14, 0.14]) {
      part(new THREE.CylinderGeometry(0.032, 0.032, 0.62, 20), carbon, x, 0.31, 0, head);
      part(new THREE.CylinderGeometry(0.045, 0.045, 0.09, 16), mat(0xd8ab48, { metalness: 0.8, roughness: 0.3 }), x, 0.74, 0, head);
    }
    // 전선: 전지 → 전구 → 전극, 전극 → 전지
    const ws = [wire([V(0, 0, 0), V(0.1, 0, 0)], 0x22262f), wire([V(0, 0, 0), V(0.1, 0, 0)], 0xc2452d), wire([V(0, 0, 0), V(0.1, 0, 0)], 0x2456c4)];
    ws.forEach((w) => g.add(w));

    // 고체: 페트리 접시의 알갱이
    const dish = petriDish({ r: 0.46 }); dish.position.set(SX, 0, SZ); g.add(dish);
    const pile = (size, color, n) => {
      const m = new THREE.InstancedMesh(new THREE.BoxGeometry(size, size, size), mat(color, { roughness: 0.35 }), n);
      const o = new THREE.Object3D();
      for (let i = 0; i < n; i++) {
        const a = i * 2.399, r = 0.32 * Math.sqrt((i + 0.5) / n), top = 0.13 * (1 - (r / 0.34) ** 2);
        o.position.set(Math.cos(a) * r, 0.04 + top * ((i * 0.618) % 1), Math.sin(a) * r);
        o.rotation.set(i * 1.7, i * 0.9, i * 2.3); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      }
      m.position.set(SX, 0, SZ); m.castShadow = true; g.add(m);
      return m;
    };
    const grains = [pile(0.055, 0xffffff, 340), pile(0.038, 0xfff3d8, 620)];
    // 수용액: 비커
    const cup = beaker({ r: 0.46, h: 0.78, level: 0.46, tint: 0x6fb6ee, opacity: 0.3 }); cup.position.set(SX, 0, SZ); cup.rotation.y = 0.9; g.add(cup);
    const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(0.019, 12, 10), mat(0xffffff, { roughness: 0.15, emissive: 0x9fd0ff, emissiveIntensity: 0.4 }), 40);
    bubbles.frustumCulled = false; g.add(bubbles);
    const o = new THREE.Object3D();

    const name = swapLabel(THREE, label, { size: 0.17 }); name.position.set(SX, 0.14, 1.0); g.add(name);
    const lampL = label('꼬마전구', { size: 0.16 }); lampL.position.set(-1.35, 1.05, -0.45); g.add(lampL);

    g.userData.set = (state, t, { running, ran }) => {
      const { s, p } = state;
      const down = ran ? 1 : running ? smooth(0.15, 1.3, t) : 0;
      const on = lit(s, p) ? (ran ? 1 : running ? smooth(1.35, 1.9, t) : 0) : 0;
      lamp.setOn(on);
      dish.visible = p === 0; grains.forEach((m, i) => { m.visible = p === 0 && i === s; });
      cup.visible = p === 1;
      const low = p === 0 ? 0.09 : 0.14;
      const y = low + (1 - down) * (p === 0 ? 0.48 : 0.78);
      head.position.set(SX, y, SZ);
      const top = y + 0.79;
      ws[0].setPoints([V(cell.position.x - 0.43, 0.28, 0.35), V(-1.72, 0.06, 0), V(-1.35, 0.05, -0.42), V(-1.1, 0.26, -0.3)]);
      ws[1].setPoints([V(-0.34, 0.26, -0.3), V(0.0, 0.62, -0.4), V(SX - 0.3, top + 0.2, 0.05), V(SX - 0.14, top, SZ)]);
      ws[2].setPoints([V(cell.position.x + 0.43, 0.28, 0.35), V(-0.35, 0.05, 0.9), V(1.1, 0.06, 0.95), V(1.65, 0.5, 0.55), V(SX + 0.55, top + 0.28, SZ), V(SX + 0.14, top, SZ)]);
      // 전류가 흐르는 수용액에서는 전극에서 작은 기포가 올라온다
      const phase = ran ? 5 : t;
      for (let i = 0; i < 40; i++) {
        const u = (phase * 0.9 + i * 0.137) % 1, side = i % 2 ? 0.14 : -0.14;
        const show = p === 1 && on > 0.5;
        o.position.set(SX + side + Math.sin(i * 7.1) * 0.05, 0.17 + u * 0.27, SZ + Math.cos(i * 5.3) * 0.05);
        o.scale.setScalar(show ? 0.6 + (i % 3) * 0.25 : 0.0001); o.updateMatrix(); bubbles.setMatrixAt(i, o.matrix);
      }
      bubbles.instanceMatrix.needsUpdate = true;
      name.set(`${R[s][0]} ${p === 0 ? states[0] : states[1]}`);
    };
    return g;
  };

  return {
    aria: '염화 나트륨과 설탕의 고체와 수용액에 전극을 대고 꼬마전구가 켜지는지 보는 3D.',
    controls: [
      { key: 's', label: '물질', options: R.map((r, i) => [i, r[0]]) },
      { key: 'p', label: '상태', options: states.map((n, i) => [i, n]) },
    ],
    initial: { s: 0, p: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.12, frame: [[-1.75, 0, -0.6], [1.75, 1.72, 0.95]] } },
    readouts: [['n', '넣은 것'], ['b', '전구']],
    read: (s) => ({ n: `${R[s.s][0]} ${states[s.p]}`, b: R[s.s][s.p + 1] }),
    live: (s) => ({ n: `${R[s.s][0]} ${states[s.p]}`, b: '?' }),
    runLabel: '전극 대기',
    duration: () => DUR,
    columns: ['물질', '상태', '전구'],
    row: (s) => ({ id: `${s.s}-${s.p}`, order: s.s * 2 + s.p, cells: [R[s.s][0], states[s.p], R[s.s][s.p + 1]] }),
    tips: {
      ready: (s) => `${R[s.s][0]} ${states[s.p]}에 전극을 대면 전구가 켜질까요?`,
      running: () => '전극을 내려요. 전구를 잘 봐요.',
      done: () => '전구가 어떤지 보고 「표에 적기」를 눌러요.',
    },
    autoList: [{ s: 0, p: 0 }, { s: 1, p: 0 }, { s: 0, p: 1 }, { s: 1, p: 1 }],
    autoEnd: '네 번을 모두 적었어요. 어느 때에만 전구가 켜졌는지 견줘 봐요.',
    note: '수용액을 잴 때는 전극을 씻어 말린 뒤에 써요. 두 전극은 서로 닿지 않게 해요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
