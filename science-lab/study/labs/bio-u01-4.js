// 생명과학 생명 시스템의 구성 · 탐구 4 — 25칸 방형구에서 식물 종마다 개체 수·출현한 칸·덮은 넓이 조사하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

// 방형구 한 변(화면), 세기 → 칸 표시 → 넓이 표시가 끝나는 시각
const L = 3, N = 5, CELL = L / N;
const T_COUNT = 2.6, T_CELL = 3.8, T_END = 4.8;

export function spec(Q) {
  // head: 종 · 개체 수 · 출현한 칸 수 · 피도(%)
  const H = Q.table.head, R = Q.table.rows;
  const counts = R.map((r) => Number(r[1])), cellsN = R.map((r) => Number(r[2])), cover = R.map((r) => Number(r[3]));
  // 칸을 섞은 차례(종끼리 겹치지 않게 앞에서부터 나눠 쓴다)
  const order = [6, 18, 2, 14, 21, 9, 0, 12, 24, 16, 4, 10, 22, 8, 19, 1, 13, 5, 23, 17, 11, 3, 20, 7, 15];
  // 종마다 쓰는 칸: 돌아가며 하나씩 나눠 받아 고르게 흩어지게 한다
  const own = R.map(() => []);
  let next = 0;
  for (let round = 0; round < N * N; round++) R.forEach((_, i) => { if (own[i].length < cellsN[i] && next < order.length) own[i].push(order[next++]); });
  const cellXZ = (c) => [-L / 2 + CELL * (c % N + 0.5), -L / 2 + CELL * (Math.floor(c / N) + 0.5)];
  // 개체 자리: 칸마다 하나씩 놓고, 남는 개체는 앞 칸부터 하나씩 더 놓는다
  const plants = R.map((_, i) => {
    const per = own[i].map(() => 0);
    for (let n = 0; n < counts[i]; n++) per[n % own[i].length]++;
    const out = [];
    own[i].forEach((c, k) => {
      const [x, z] = cellXZ(c);
      for (let n = 0; n < per[k]; n++) {
        const dx = per[k] > 1 ? (n ? 1 : -1) * CELL * 0.2 : 0;
        out.push([x + dx, z + dx * (k % 2 ? -1 : 1), c]);
      }
    });
    return out;
  });
  // 개체 하나가 덮는 넓이 = 방형구 넓이 × 피도 ÷ 개체 수
  const radius = counts.map((n, i) => Math.sqrt(L * L * cover[i] / 100 / n / Math.PI));

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    // 풀밭 바닥
    const cv = document.createElement('canvas'); cv.width = cv.height = 512;
    const c = cv.getContext('2d');
    c.fillStyle = '#b7a47a'; c.fillRect(0, 0, 512, 512);
    const rnd = (n) => { const v = Math.sin(n * 91.7 + 17.3) * 43758.5453; return v - Math.floor(v); };
    for (let i = 0; i < 5200; i++) {
      const x = rnd(i) * 512, y = rnd(i + 7000) * 512, a = rnd(i + 3000) * Math.PI * 2;
      c.strokeStyle = ['#a8b56a', '#97a85c', '#c3b486', '#8f9d58'][i % 4]; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); c.stroke();
    }
    const soil = new THREE.CanvasTexture(cv); soil.colorSpace = THREE.SRGBColorSpace; soil.anisotropy = 8;
    const ground = part(roundedBoxGeometry(5.0, 0.12, 3.7, 0.05), new THREE.MeshStandardMaterial({ map: soil, roughness: 0.95 }), 0.4, -0.06, 0);
    ground.userData.noFrame = true;
    // 방형구 틀(흰 관)과 25칸을 나누는 줄
    const pipe = glossMat(0xffffff, { roughness: 0.25 });
    [-1, 1].forEach((s) => {
      part(new THREE.CylinderGeometry(0.035, 0.035, L, 20), pipe, 0, 0.11, s * L / 2).rotation.z = Math.PI / 2;
      part(new THREE.CylinderGeometry(0.035, 0.035, L, 20), pipe, s * L / 2, 0.11, 0).rotation.x = Math.PI / 2;
      [-1, 1].forEach((k) => part(new THREE.SphereGeometry(0.055, 18, 12), glossMat(0x2456c4), s * L / 2, 0.11, k * L / 2));
    });
    const cord = mat(0xf6f1da, { roughness: 0.8 });
    for (let i = 1; i < N; i++) {
      part(new THREE.CylinderGeometry(0.008, 0.008, L, 8), cord, 0, 0.11, -L / 2 + i * CELL).rotation.z = Math.PI / 2;
      part(new THREE.CylinderGeometry(0.008, 0.008, L, 8), cord, -L / 2 + i * CELL, 0.11, 0).rotation.x = Math.PI / 2;
    }
    // 잎 모양: 길이 1짜리 납작한 잎
    const leafGeo = (wide) => {
      const s = new THREE.Shape();
      s.moveTo(0, 0);
      s.bezierCurveTo(wide, 0.25, wide, 0.95, 0, 1);
      s.bezierCurveTo(-wide, 0.95, -wide, 0.25, 0, 0);
      const geo = new THREE.ShapeGeometry(s, 16); geo.rotateX(-Math.PI / 2); return geo;
    };
    const clover = leafGeo(0.75), plantain = leafGeo(0.46), dande = leafGeo(0.2);
    const side = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, side: THREE.DoubleSide });
    const green = [side(0x3f9a3a), side(0x2f7a46), side(0x69a83c)], pale = side(0xcfe9b0), vein = side(0xb9d98a);
    const makePlant = (kind, r) => {
      const p = new THREE.Group();
      const leaf = (geo, material, a, len, tilt, y = 0.015) => {
        const h = new THREE.Group(); h.rotation.y = a; p.add(h);
        const m = part(geo, material, 0, y, 0, h); m.scale.set(len, len, len); m.rotation.x = tilt; return m;
      };
      if (kind === 0) {
        // 토끼풀: 둥근 세 잎과 흰 무늬
        for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + 0.3; leaf(clover, green[0], a, r * 1.12, 0.06, 0.05); leaf(clover, pale, a, r * 0.42, 0.06, 0.056).translateZ(-r * 0.4); }
        part(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 8), green[0], 0, 0.03, 0, p);
      } else if (kind === 1) {
        // 질경이: 넓은 잎이 바닥에 둥글게, 가운데 꽃대
        for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7; leaf(plantain, green[1], a, r * 1.08, 0.08 + (i % 2) * 0.05, 0.02 + i * 0.002); leaf(dande, vein, a, r * 0.75, 0.08 + (i % 2) * 0.05, 0.03 + i * 0.002); }
        const stem = part(new THREE.CylinderGeometry(0.012, 0.014, r * 1.1, 8), green[2], 0, r * 0.55, 0, p);
        part(new THREE.CylinderGeometry(0.022, 0.028, r * 0.55, 10), mat(0x9a9a52), 0, r * 1.2, 0, p);
        stem.castShadow = true;
      } else {
        // 민들레: 좁은 톱니 잎과 노란 꽃
        for (let i = 0; i < 9; i++) leaf(dande, green[2], i * Math.PI * 2 / 9, r * 1.15, 0.14 + (i % 3) * 0.08, 0.02);
        part(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 8), green[2], 0, 0.1, 0, p);
        part(new THREE.SphereGeometry(Math.max(0.065, r * 0.48), 20, 12), glossMat(0xffd21a, { roughness: 0.55 }), 0, 0.21, 0, p).scale.y = 0.55;
      }
      return p;
    };
    plants.map((list, i) => list.map(([x, z], n) => {
      const p = makePlant(i % 3, radius[i]); p.position.set(x, 0, z); p.rotation.y = n * 1.7; g.add(p); return p;
    }));
    // 개체 표시 깃발, 칸 표시, 덮은 넓이 표시
    const flags = plants.map((list) => list.map(([x, z]) => {
      const f = new THREE.Group(); f.position.set(x, 0, z); g.add(f);
      part(new THREE.CylinderGeometry(0.011, 0.011, 0.42, 8), mat(0x5a6376, { metalness: 0.6, roughness: 0.3 }), 0, 0.21, 0, f);
      part(new THREE.BoxGeometry(0.17, 0.11, 0.012), glossMat(0xe0402f), 0.085, 0.36, 0, f);
      return f;
    }));
    const hi = new THREE.MeshBasicMaterial({ color: 0xffc400, transparent: true, opacity: 0.7, depthWrite: false, toneMapped: false });
    const squares = own.map((list) => list.map((cell) => {
      const [x, z] = cellXZ(cell);
      const m = part(new THREE.PlaneGeometry(CELL - 0.04, CELL - 0.04), hi, x, 0.008, z);
      m.rotation.x = -Math.PI / 2; m.castShadow = false; return m;
    }));
    const ring = new THREE.MeshBasicMaterial({ color: 0x0b66d8, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    const areas = plants.map((list, i) => list.map(([x, z]) => {
      const m = part(new THREE.RingGeometry(radius[i] - 0.025, radius[i] + 0.012, 48), ring, x, 0.135, z);
      m.rotation.x = -Math.PI / 2; m.castShadow = false; return m;
    }));
    // 보기 식물과 이름표
    const names = R.map((r, i) => {
      const z = -0.9 + i * 0.9, x = L / 2 + 0.62;
      part(new THREE.CylinderGeometry(0.34, 0.36, 0.05, 40), glossMat(0xf2efe4), x, 0.025, z);
      const p = makePlant(i % 3, 0.25); p.position.set(x, 0.04, z); g.add(p);
      const l = label(r[0], { size: 0.17 }); l.position.set(x + 0.8, 0.32, z); g.add(l);
      return l;
    });

    g.userData.set = (state, t, { running, ran }) => {
      const s = state.s, now = ran ? T_END : running ? t : 0;
      flags.forEach((list, i) => list.forEach((f, n) => {
        const k = i === s ? smooth(0.15 + n * (T_COUNT - 0.5) / list.length, 0.45 + n * (T_COUNT - 0.5) / list.length, now) : 0;
        f.visible = k > 0.01; f.scale.set(1, k, 1);
      }));
      squares.forEach((list, i) => list.forEach((m, n) => { m.visible = i === s && now > T_COUNT + n * (T_CELL - T_COUNT - 0.2) / list.length; }));
      areas.forEach((list, i) => list.forEach((m) => { m.visible = i === s && now > T_CELL; }));
      names.forEach((l, i) => { l.material.opacity = i === s ? 1 : 0.6; });
    };
    return g;
  };
  // 실행 중에 지금까지 센 수
  const soFar = (i, t) => {
    const flags = Array.from({ length: counts[i] }, (_, n) => 0.3 + n * (T_COUNT - 0.5) / counts[i]).filter((s) => t >= s).length;
    const cells = Array.from({ length: cellsN[i] }, (_, n) => T_COUNT + n * (T_CELL - T_COUNT - 0.2) / cellsN[i]).filter((s) => t > s).length;
    return { flags, cells };
  };
  return {
    aria: '풀밭에 놓은 25칸 방형구에서 고른 식물의 개체에 깃발을 꽂고, 나타난 칸과 덮은 넓이를 표시하는 3D.',
    controls: [{ key: 's', label: H[0], options: R.map((r, i) => [i, r[0]]) }],
    initial: { s: 0 },
    scene: { build, view: { theta: 0, phi: 0.62, frame: [[-1.6, 0, -1.55], [3.1, 0.4, 1.6]] } },
    readouts: [['s', H[0]], ['n', H[1]], ['c', H[2]], ['a', H[3]]],
    read: (st) => { const r = R[st.s]; return { s: r[0], n: r[1], c: r[2], a: r[3] }; },
    live: (st, t) => { const f = soFar(st.s, t); return { s: R[st.s][0], n: String(f.flags), c: t < T_COUNT ? '?' : String(f.cells), a: '?' }; },
    runLabel: (st) => `${R[st.s][0]} 조사하기`,
    duration: () => T_END,
    columns: H,
    row: (st) => ({ id: st.s, order: st.s, cells: R[st.s].slice() }),
    tips: {
      ready: (st) => `「${R[st.s][0]}」 조사예요. 이 풀밭의 우점종은 어느 종일지 예상해 봐요.`,
      running: () => '개체마다 깃발을 꽂고, 나타난 칸을 칠해요.',
      done: () => '깃발 수, 노란 칸 수, 파란 테두리가 덮은 넓이를 보고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ s: i })),
    autoEnd: '세 종을 모두 조사했어요. 개체 수가 많은 종이 덮은 넓이도 넓은지 견줘 봐요.',
    note: '빨간 깃발은 센 개체, 노란 칸은 그 종이 나타난 칸, 파란 테두리는 덮은 넓이예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
