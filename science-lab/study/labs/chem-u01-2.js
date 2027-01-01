// 화학 화학의 언어 · 탐구 2 — 정해진 몰수만큼 질량을 저울로 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.0, SCOOPS = 5;
const SUB = '₀₁₂₃₄₅₆₇₈₉';

export function spec(Q) {
  const R = Q.table.rows, head = Q.table.head;
  // 표의 빈칸(㉠·㉡·㉢)은 교재 결과 글에서 읽는다
  const blank = {};
  for (const m of String(Q.result).matchAll(/\((㉠|㉡|㉢)\)\s*([\d.]+\s*(?:g\/mol|g))/g)) blank[m[1]] = m[2];
  const fill = (v) => { const m = /^\((.)\)$/.exec(v); return m ? blank[m[1]] : v; };
  const plain = (v) => v.replace(/_\{(\d+)\}/g, (_, d) => [...d].map((c) => SUB[Number(c)]).join(''));
  const names = R.map((r) => plain(r[0]));
  const grams = R.map((r) => parseFloat(fill(r[3])));
  const massAt = (i, t) => {
    let sum = 0;
    for (let n = 0; n < SCOOPS; n++) sum += smooth(0.55 + n * 0.8, 0.95 + n * 0.8, t);
    return (grams[i] * sum) / SCOOPS;
  };

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, digitalBalance, beaker, spoon, graduatedCylinder, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(4.4, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const S = 1.8, BX = 0.65, PAN = 0.38 * S;
    const scale = digitalBalance({ reading: '0.00 g' }); scale.scale.setScalar(S); scale.position.set(BX, 0, 0.05); g.add(scale);

    // 시약병 세 개: 고른 병이 앞으로 나온다
    const short = ['NaCl', 'C₆H₁₂O₆', 'H₂O'];
    const jars = R.map((_, i) => {
      const jar = new THREE.Group(); g.add(jar);
      const water = i === 2;
      const glass = new THREE.MeshPhysicalMaterial({ color: water ? 0x9fd0f4 : 0xdfeaf4, roughness: 0.08, transparent: true, opacity: water ? 0.62 : 0.4, clearcoat: 1, depthWrite: false });
      part(new THREE.CylinderGeometry(0.25, 0.25, 0.62, 40), glass, 0, 0.31, 0, jar).renderOrder = 6;
      if (!water) part(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 40), mat(i ? 0xfdf3d8 : 0xffffff, { roughness: 0.9 }), 0, 0.2, 0, jar);
      part(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 32), glossMat(0x2456c4), 0, 0.69, 0, jar);
      const cv = document.createElement('canvas'); cv.width = 384; cv.height = 150;
      const c = cv.getContext('2d');
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 384, 150); c.fillStyle = '#1b2340'; c.fillRect(0, 0, 384, 14);
      c.font = '900 72px Pretendard, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(short[i], 192, 88);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const tag = new THREE.Mesh(new THREE.CylinderGeometry(0.256, 0.256, 0.24, 32, 1, true, -0.95, 1.9), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
      tag.position.y = 0.34; jar.add(tag);
      return jar;
    });

    // 약접시와 비커
    const paper = mat(0xeaf2fb, { roughness: 0.6 });
    const dish = new THREE.Group(); dish.position.set(BX, PAN, 0.0); g.add(dish);
    part(roundedBoxGeometry(0.88, 0.03, 0.72, 0.012), paper, 0, 0.015, 0, dish);
    for (const x of [-0.44, 0.44]) part(roundedBoxGeometry(0.03, 0.09, 0.72, 0.012), paper, x, 0.055, 0, dish);
    for (const z of [-0.36, 0.36]) part(roundedBoxGeometry(0.88, 0.09, 0.03, 0.012), paper, 0, 0.055, z, dish);
    const cup = beaker({ r: 0.34, h: 0.62, level: 0.05, tint: 0x49a6ea, opacity: 0.55 }); cup.position.set(BX, PAN, 0.0); cup.rotation.y = 0.8; g.add(cup);

    // 담긴 가루
    const N = 700, o = new THREE.Object3D();
    const pile = (color, size) => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(size, size, size), mat(color, { roughness: 0.4 }), N); m.castShadow = true; m.frustumCulled = false; g.add(m); return m; };
    const heaps = [pile(0xffffff, 0.042), pile(0xfbe9b8, 0.032)];
    const heap = (mesh, ratio) => {
      const n = Math.round(N * ratio), rad = 0.34 * Math.cbrt(ratio), high = 0.3 * Math.cbrt(ratio);
      for (let j = 0; j < N; j++) {
        const a = j * 2.399, r = Math.sqrt((j * 0.7548776) % 1), up = (j * 0.5698402) % 1;
        o.position.set(BX + Math.cos(a) * r * rad, PAN + 0.04 + up * high * (1 - r), Math.sin(a) * r * rad);
        o.rotation.set(j, j * 1.7, j * 2.3); o.scale.setScalar(j < n ? 1 : 0.0001); o.updateMatrix(); mesh.setMatrixAt(j, o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };

    const sp = spoon({ fill: 0 }); g.add(sp);
    const grainsN = 26;
    const falling = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), mat(0xffffff, { roughness: 0.4 }), grainsN);
    falling.frustumCulled = false; g.add(falling);
    const stream = part(new THREE.CylinderGeometry(0.03, 0.022, 1, 16), new THREE.MeshPhysicalMaterial({ color: 0x6fc0f2, roughness: 0.05, transparent: true, opacity: 0.85 }), 0, 0, 0);

    // 물은 눈금실린더를 기울여 붓는다(돌리는 중심은 주둥이)
    const pourer = new THREE.Group(); g.add(pourer);
    const measure = graduatedCylinder({ h: 1.3, r: 0.16, max: 20, level: 0, tint: 0x49a6ea, opacity: 0.6 }); measure.position.y = -1.3; pourer.add(measure);

    const sl = label('전자저울', { size: 0.18 }); sl.position.set(1.95, 0.35, 0.6); g.add(sl);
    const dl = label('약접시', { size: 0.17 }); dl.position.set(1.55, 1.05, 0); g.add(dl);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, water = i === 2, time = ran ? DUR : running ? t : 0;
      const mass = massAt(i, time), ratio = mass / grams[0];
      scale.setReading(`${mass.toFixed(2)} g`);
      // 고른 병은 앞에, 나머지 두 병은 뒤에 나란히 둔다
      let back = 0;
      jars.forEach((jar, j) => {
        if (j === i) jar.position.set(-1.15, 0, 0.4);
        else jar.position.set(-1.65 + 0.7 * back++, 0, -0.6);
      });
      dish.visible = !water; cup.visible = water;
      dl.visible = !water;
      cup.setLevel(0.05 + (water ? (mass / grams[2]) * 0.34 : 0));
      heaps.forEach((m, j) => { m.visible = j === i; if (j === i) heap(m, ratio); });
      // 약숟가락(물은 작은 통)으로 다섯 번에 나누어 담는다
      const active = running && time > 0.2 && time < 0.55 + SCOOPS * 0.8;
      const u = active ? ((time - 0.15) % 0.8) / 0.8 : 0;
      const go = smooth(0.05, 0.45, u) * (1 - smooth(0.78, 1.0, u));
      const from = V(jars[i].position.x + 0.25, 0.95, jars[i].position.z), to = V(BX - 0.35, PAN + 0.62, 0);
      sp.position.lerpVectors(from, to, go); sp.position.y += Math.sin(go * Math.PI) * 0.25;
      sp.rotation.z = -smooth(0.45, 0.65, u) * 0.75;
      sp.visible = !water && active;
      sp.setFill(active && u < 0.6 ? 1 : 0);
      const pouring = active && u > 0.48 && u < 0.75;
      for (let j = 0; j < grainsN; j++) {
        const f = (u * 6 + j / grainsN) % 1;
        o.position.set(BX - 0.12 + Math.sin(j * 7) * 0.05 + f * 0.1, PAN + 0.55 - f * f * 0.48, Math.cos(j * 5) * 0.05);
        o.rotation.set(j, j, j); o.scale.setScalar(pouring && !water ? 1 : 0.0001); o.updateMatrix(); falling.setMatrixAt(j, o.matrix);
      }
      falling.instanceMatrix.needsUpdate = true;
      stream.visible = water && running && mass > 0.01 && mass < grams[2] - 0.01;
      stream.position.set(BX - 0.08, PAN + 0.52, 0); stream.scale.y = 0.72;
      const tip = water ? smooth(0.05, 0.5, time) * (1 - smooth(4.4, 4.9, time)) : 0;
      pourer.visible = water;
      pourer.position.set(-0.62 + (BX - 0.08 + 0.62) * tip, 1.3 + (PAN + 0.9 - 1.3) * tip, 0.45 * (1 - tip));
      pourer.rotation.z = -1.75 * tip;
      measure.setMl(water ? Math.max(0, grams[2] - mass) : 0);
    };
    return g;
  };

  return {
    aria: '전자저울 위 약접시에 염화 나트륨, 포도당, 물을 정해진 몰수만큼 담으며 질량을 보는 3D.',
    controls: [{ key: 'c', label: '담을 물질', options: names.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.12, frame: [[-1.95, 0, -0.85], [2.0, 1.5, 1.05]] } },
    readouts: [['m', head[2]], ['w', head[1]], ['g', '잰 질량']],
    read: (s) => ({ m: R[s.c][2], w: fill(R[s.c][1]), g: fill(R[s.c][3]) }),
    live: (s, t) => ({ m: R[s.c][2], w: R[s.c][1].startsWith('(') ? '?' : R[s.c][1], g: `${massAt(s.c, t).toFixed(2)} g` }),
    runLabel: '저울에 담기',
    duration: () => DUR,
    columns: [head[0], head[1], head[2], '잰 질량'],
    freeCells: [0, 1, 3],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], fill(R[s.c][1]), R[s.c][2], fill(R[s.c][3])] }),
    tips: {
      ready: (s) => `${names[s.c]} ${R[s.c][2]}은 몇 g일까요? 먼저 계산해 보고 담아요.`,
      running: () => '영점을 맞춘 저울에 조금씩 담으며 숫자를 봐요.',
      done: () => '잰 질량을 「표에 적기」로 남겨요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '세 물질을 모두 담았어요. 몰수와 질량이 어떻게 이어지는지 견줘 봐요.',
    note: '접시나 비커를 올린 뒤 저울을 0.00 g으로 맞추고 담기 시작해요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
