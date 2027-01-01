// 화학 물질의 구조와 성질 · 탐구 4 — 대전체와 액체 줄기, 아이오딘의 녹는 정도.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, swapLabel } from './util.js';

const DUR = 5.8;

export function spec(Q) {
  const R = Q.table.rows, H = Q.table.head;

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, beaker, cottonBall, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(4.0, 2.0));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const metal = mat(0xc9d2df, { metalness: 0.85, roughness: 0.22 }), dark = glossMat(0x232c45, { roughness: 0.35 });
    const glassM = new THREE.MeshPhysicalMaterial({ color: 0xe6f1fb, roughness: 0.03, metalness: 0.1, transparent: true, opacity: 0.22, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
    const rim = mat(0x9fb8d4, { metalness: 0.4, roughness: 0.15 });
    const liq = (color, opacity) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.06, transparent: true, opacity, clearcoat: 1, depthWrite: false });
    const TINT = [0x49a6ea, 0xa9bccb];

    // 뷰렛과 스탠드
    const SX = 0.35;
    part(roundedBoxGeometry(0.7, 0.08, 0.5, 0.03), dark, SX, 0.04, -0.6);
    part(new THREE.CylinderGeometry(0.035, 0.035, 3.1, 16), metal, SX, 1.57, -0.6);
    part(roundedBoxGeometry(0.07, 0.07, 0.6, 0.025), metal, SX, 2.55, -0.3);
    part(new THREE.TorusGeometry(0.135, 0.03, 10, 32), dark, SX, 2.55, 0).rotation.x = Math.PI / 2;
    part(new THREE.CylinderGeometry(0.11, 0.11, 1.5, 36, 1, true), glassM, SX, 2.47, 0).renderOrder = 8;
    part(new THREE.TorusGeometry(0.11, 0.014, 8, 36), rim, SX, 3.22, 0).rotation.x = Math.PI / 2;
    for (let i = 0; i <= 12; i++) part(new THREE.BoxGeometry(i % 4 ? 0.07 : 0.12, 0.012, 0.012), mat(0x1d3560), SX + 0.01, 1.9 + i * 0.1, 0.112);
    const column = part(new THREE.CylinderGeometry(0.09, 0.09, 1, 32), liq(TINT[0], 0.7), SX, 0, 0);
    part(new THREE.CylinderGeometry(0.05, 0.08, 0.14, 24), glassM, SX, 1.65, 0);
    part(new THREE.CylinderGeometry(0.075, 0.075, 0.13, 24), mat(0xf4f6fb, { roughness: 0.4 }), SX, 1.54, 0);
    const tap = part(roundedBoxGeometry(0.34, 0.07, 0.07, 0.025), glossMat(0x2456c4), SX, 1.54, 0.08);
    part(new THREE.CylinderGeometry(0.045, 0.02, 0.18, 20), glassM, SX, 1.4, 0);
    const cup = beaker({ r: 0.44, h: 0.52, level: 0.1, tint: TINT[0], opacity: 0.45 }); cup.position.x = SX + 0.06; cup.rotation.y = -0.9; g.add(cup);

    // 가는 줄기
    const streamMat = liq(TINT[0], 0.92);
    const stream = new THREE.Mesh(new THREE.BufferGeometry(), streamMat); stream.renderOrder = 5; g.add(stream);
    const drops = Array.from({ length: 12 }, () => part(new THREE.SphereGeometry(0.034, 12, 10), streamMat, 0, 0, 0));
    let key = '';

    // 대전된 플라스틱 막대와 털가죽
    const rod = new THREE.Group(); g.add(rod);
    const body = rodMesh(THREE, glossMat(0xf2b01e, { roughness: 0.25 }), 0.07); body.set(V(0, 0, 0), V(1.05, 0.35, 0)); rod.add(body);
    part(new THREE.SphereGeometry(0.07, 20, 14), glossMat(0xf2b01e, { roughness: 0.25 }), 0, 0, 0, rod);
    const minusM = mat(0x1d3d8f, { emissive: 0x1d3d8f, emissiveIntensity: 0.4 });
    const charges = [0.08, 0.24, 0.4, 0.56].map((x) => part(roundedBoxGeometry(0.09, 0.028, 0.02, 0.008), minusM, x, x / 3, 0.085, rod));
    const fur = cottonBall({ r: 0.17, color: 0x8a5a36 }); g.add(fur);

    // 물 + 헥세인 + 아이오딘 시험관
    const TX = -1.25;
    part(roundedBoxGeometry(0.8, 0.14, 0.55, 0.05), mat(0xc59a67, { roughness: 0.6 }), TX, 0.07, 0.1);
    const tube = new THREE.Group(); tube.position.set(TX, 0.14, 0.1); g.add(tube);
    const TR = 0.23, TH = 1.55;
    part(new THREE.CylinderGeometry(TR, TR, TH - TR, 40, 1, true), glassM, 0, TR + (TH - TR) / 2, 0, tube).renderOrder = 8;
    part(new THREE.SphereGeometry(TR, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glassM, 0, TR, 0, tube).renderOrder = 8;
    part(new THREE.TorusGeometry(TR, 0.018, 10, 40), rim, 0, TH, 0, tube).rotation.x = Math.PI / 2;
    const cork = part(new THREE.CylinderGeometry(TR + 0.015, TR - 0.03, 0.18, 32), mat(0x8a4b36, { roughness: 0.8 }), 0, TH + 0.02, 0, tube);
    const low = part(new THREE.CylinderGeometry(TR - 0.025, TR - 0.025, 0.42, 36), liq(TINT[0], 0.5), 0, 0.36, 0, tube);
    const bottom = part(new THREE.SphereGeometry(TR - 0.025, 36, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), low.material, 0, 0.15, 0, tube);
    const high = part(new THREE.CylinderGeometry(TR - 0.025, TR - 0.025, 0.48, 36), liq(TINT[1], 0.45), 0, 0.81, 0, tube);
    const edge = part(new THREE.TorusGeometry(TR - 0.03, 0.012, 8, 36), mat(0xffffff, { roughness: 0.2 }), 0, 0.57, 0, tube); edge.rotation.x = Math.PI / 2;
    const iodine = Array.from({ length: 7 }, (_, i) => part(new THREE.DodecahedronGeometry(0.04, 0), mat(0x2a1236, { metalness: 0.6, roughness: 0.3 }), Math.sin(i * 2.4) * 0.1, 0, Math.cos(i * 2.4) * 0.1, tube));
    const mark = part(new THREE.TorusGeometry(TR + 0.05, 0.022, 10, 48), mat(0xffd23f, { emissive: 0xffb300, emissiveIntensity: 0.7 }), 0, 0.5, 0, tube); mark.rotation.x = Math.PI / 2;

    const name = swapLabel(THREE, label, { size: 0.18 }); name.position.set(SX - 0.6, 2.95, 0); g.add(name);
    const rl = label('대전체', { size: 0.17 }); g.add(rl);
    const hl = label('헥세인 층', { size: 0.16 }); hl.position.set(TX - 0.72, 1.05, 0.3); g.add(hl);
    const wl = label('물 층', { size: 0.16 }); wl.position.set(TX - 0.65, 0.42, 0.3); g.add(wl);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, time = ran ? DUR : running ? t : 0;
      const open = smooth(0.1, 0.5, time);
      tap.rotation.z = open * Math.PI / 2;
      // 막대를 문지른 뒤 줄기 가까이 가져간다
      const rub = smooth(0.4, 0.6, time) * (1 - smooth(1.4, 1.6, time));
      const near = smooth(1.6, 2.5, time);
      rod.position.set(SX + 0.74 - near * 0.45, 1.08 - near * 0.18, 0);
      fur.position.set(rod.position.x + 0.6 + Math.sin(time * 14) * 0.18 * rub, rod.position.y + 0.06 + Math.sin(time * 14) * 0.06 * rub, 0.04);
      fur.position.x += (1 - rub) * 0.12; fur.position.y -= (1 - rub) * 0.08;
      fur.visible = time < 2.0;
      charges.forEach((m, j) => { m.visible = time > 0.7 + j * 0.15; });
      rl.position.set(rod.position.x + 0.9, rod.position.y + 0.65, 0.2);
      const bend = i === 0 ? smooth(2.0, 2.6, time) * 0.36 : smooth(2.0, 2.6, time) * 0.008;
      const flowing = open > 0.5;
      const at = (u) => V(SX + bend * Math.pow(u, 1.6), 1.32 - u * 1.15, 0);
      const k = `${i}|${bend.toFixed(3)}`;
      if (k !== key) {
        key = k;
        stream.geometry.dispose();
        stream.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, j) => at(j / 11))), 60, 0.022, 10);
      }
      streamMat.color.set(TINT[i]); column.material.color.set(TINT[i]);
      stream.visible = flowing;
      drops.forEach((d, j) => {
        const u = (time * 1.7 + j / drops.length) % 1;
        d.position.copy(at(u)); d.visible = flowing && !ran;
        d.scale.setScalar(0.75 + (j % 3) * 0.15);
      });
      const used = open * (0.25 * smooth(0.3, 2.8, time));
      column.scale.y = 1.25 - used; column.position.y = 1.72 + (1.25 - used) / 2;
      cup.setLevel(0.1 + used * 0.8); cup.setTint(TINT[i], 0.45);
      // 아이오딘을 넣고 마개를 막아 흔든 뒤 층이 나뉘기를 기다린다
      const drop = smooth(2.8, 3.4, time), close = smooth(3.3, 3.6, time), shake = smooth(3.6, 3.8, time) * (1 - smooth(4.6, 4.8, time)), split = smooth(4.8, 5.6, time);
      // 마개는 탁자에 두었다가 아이오딘을 넣은 뒤 시험관에 막는다
      cork.position.set((1 - close) * 0.55, close * (TH + 0.02) + (1 - close) * -0.05 + Math.sin(close * Math.PI) * 0.6, (1 - close) * 0.25);
      tube.rotation.z = Math.sin(time * 22) * 0.28 * shake;
      tube.position.y = 0.14 + shake * 0.22;
      iodine.forEach((m, j) => {
        m.visible = time > 2.8 && split < 0.5;
        m.position.y = drop < 1 ? 1.75 - drop * (1.6 - j * 0.015) : 0.15 + (j % 3) * 0.04 + shake * (0.25 + 0.5 * Math.abs(Math.sin(time * 9 + j)));
        m.scale.setScalar(1 - split);
      });
      const mixed = smooth(3.7, 4.4, time);
      const mixColor = new THREE.Color(0x9a6aa8);
      const lowC = new THREE.Color(TINT[0]).lerp(mixColor, mixed).lerp(new THREE.Color(0xe6cf9c), split);
      const highC = new THREE.Color(TINT[1]).lerp(mixColor, mixed).lerp(new THREE.Color(0x7a1fa6), split);
      low.material.color.copy(lowC); low.material.opacity = 0.5 + 0.2 * mixed * (1 - split);
      high.material.color.copy(highC); high.material.opacity = 0.45 + 0.25 * mixed + 0.2 * split;
      edge.visible = mixed < 0.5 || split > 0.5;
      hl.visible = wl.visible = ran || time > 5.4;
      mark.visible = ran || time > 5.4;
      mark.position.y = i === 0 ? 0.36 : 0.81;
      name.set(R[i][0]);
    };
    return g;
  };

  return {
    aria: '뷰렛에서 흐르는 가는 줄기에 대전체를 가까이하고, 두 액체에 아이오딘을 넣어 흔든 결과를 보는 3D.',
    controls: [{ key: 'c', label: H[0], options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.02, phi: 1.35, frame: [[-2.1, 0, -0.7], [2.25, 3.25, 0.6]] } },
    readouts: [['b', H[1]], ['i', H[2]]],
    read: (s) => ({ b: R[s.c][1], i: R[s.c][2] }),
    live: () => ({ b: '보는 중', i: '?' }),
    runLabel: (s) => `${R[s.c][0]} 흘리고 막대 대기`,
    duration: () => DUR,
    columns: H,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0]} 줄기에 대전된 막대를 대면 줄기는 어떻게 될까요?`,
      running: () => '줄기를 먼저 보고, 이어서 아이오딘을 넣은 시험관의 색을 봐요.',
      done: () => '노란 고리가 가리키는 층의 색까지 보고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '두 액체를 모두 적었어요. 줄기의 모습과 아이오딘의 색을 나란히 견줘 봐요.',
    note: '줄기가 휘는 모습은 잘 보이게 조금 크게 그렸어요. 헥세인은 불을 멀리하고 환기해요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
