// 생명과학 생명 시스템의 구성 · 탐구 2 — 37 °C에서 반응시킨 시험관을 아이오딘 반응과 베네딕트 반응으로 확인하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

// 중탕 → 덜어 아이오딘 → 베네딕트 넣고 가열
const T_BATH = 1.6, T_IOD = 3.4, T_BEN = 4.0, T_END = 5.8;

export function spec(Q) {
  // head: 시험관 · 넣은 것 · 아이오딘 반응 · 베네딕트 반응
  const H = Q.table.head, R = Q.table.rows;
  // 표의 색 이름을 화면의 색으로
  const colorOf = (w) => (w.includes('청람') ? 0x1a2370 : w.includes('갈색') ? 0xa9651a : w.includes('황적') ? 0xe0621a : 0x2a7fe8);

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, beaker, testTube, hotPlate, thermometer, dropper, alcoholLamp, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(5.0, 2.1));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const chrome = mat(0xdfe4ec, { metalness: 0.85, roughness: 0.18 });
    const steel = mat(0x8d98ac, { metalness: 0.85, roughness: 0.3 });
    const XW = -1.45, XI = 0.15, XB = 1.6;
    const MILK = 0xe9eef2;
    // 37 °C 물 중탕
    const plate = hotPlate({ on: true }); plate.position.set(XW, 0, 0); plate.scale.setScalar(0.92); g.add(plate);
    const topY = plate.topY * 0.92;
    const bath = beaker({ r: 0.62, h: 0.8, level: 0.56, tint: 0x7fc4ef, opacity: 0.22 }); bath.position.set(XW, topY, 0); g.add(bath);
    const th = thermometer({ min: 0, max: 100, h: 1.5, temp: 37 }); th.position.set(XW - 0.5, topY + 0.07, 0.12); g.add(th);
    const tubes = R.map((r, i) => {
      const t = testTube({ h: 1.15, r: 0.11, level: 0.46, tint: 0xcfdbe6, opacity: 0.85 });
      g.add(t); return t;
    });
    const homeX = (i) => XW - 0.2 + i * 0.28;
    // 아이오딘 반응: 흰 받침의 홈
    part(roundedBoxGeometry(0.95, 0.12, 0.85, 0.05), glossMat(0xf7f8fb, { roughness: 0.25 }), XI, 0.06, 0.25);
    part(new THREE.TorusGeometry(0.29, 0.028, 12, 56), glossMat(0xffffff), XI, 0.125, 0.25).rotation.x = Math.PI / 2;
    const dropMat = new THREE.MeshPhysicalMaterial({ color: MILK, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.95 });
    const drop = part(new THREE.SphereGeometry(0.27, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), dropMat, XI, 0.12, 0.25);
    const iod = dropper({ tint: 0xb06a12, level: 0.8 }); g.add(iod);
    const pip = dropper({ tint: MILK, level: 0.6 }); g.add(pip);
    const falling = part(new THREE.SphereGeometry(0.035, 14, 10), new THREE.MeshPhysicalMaterial({ color: 0xb06a12, roughness: 0.05, clearcoat: 1 }), XI, 0, 0.25);
    // 베네딕트 반응: 뜨거운 물 중탕
    const plate2 = hotPlate({ on: false }); plate2.position.set(XB, 0, 0); plate2.scale.setScalar(0.92); g.add(plate2);
    const bath2 = beaker({ r: 0.5, h: 0.75, level: 0.48, tint: 0x9fd0f0, opacity: 0.2 }); bath2.position.set(XB, topY, 0); g.add(bath2);
    const benTube = testTube({ h: 1.4, r: 0.17, level: 0 }); benTube.position.set(XB, topY + 0.09, 0); g.add(benTube);
    // 베네딕트 액체는 색이 또렷하게 보이도록 따로 그린다
    const benMat = new THREE.MeshStandardMaterial({ color: 0x2a7fe8, roughness: 0.15, transparent: true, opacity: 0.94 });
    const benLiq = new THREE.Group(); benTube.add(benLiq);
    part(new THREE.CylinderGeometry(0.148, 0.148, 0.56, 40), benMat, 0, 0.44, 0, benLiq);
    part(new THREE.SphereGeometry(0.148, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), benMat, 0, 0.16, 0, benLiq);
    // 집게 스탠드
    part(new THREE.CylinderGeometry(0.035, 0.035, 1.9, 16), steel, XB + 0.68, 0.95, -0.2);
    part(roundedBoxGeometry(0.4, 0.07, 0.4, 0.025), glossMat(0x2a2f3d), XB + 0.68, 0.035, -0.2);
    const arm = rodMesh(THREE, chrome, 0.022); g.add(arm);
    arm.set(new THREE.Vector3(XB + 0.68, topY + 1.2, -0.2), new THREE.Vector3(XB + 0.17, topY + 1.2, 0));
    part(new THREE.TorusGeometry(0.185, 0.022, 10, 36), chrome, XB, topY + 1.2, 0).rotation.x = Math.PI / 2;
    const steam = puffCloud(24, { color: 0xbfd0e0, opacity: 0.6 }); steam.userData.noFrame = true; g.add(steam);
    const lw = label('37 °C 물 중탕', { size: 0.17 }); lw.position.set(XW, 2.05, 0); g.add(lw);
    const li = label('아이오딘 반응', { size: 0.17 }); li.position.set(XI, 1.5, 0.2); g.add(li);
    const lb = label('베네딕트 반응(가열)', { size: 0.17 }); lb.position.set(XB, 2.25, 0); g.add(lb);
    const marks = R.map((r, i) => { const l = label(r[0], { size: 0.15 }); l.position.set(XW, 0.26, 0.75); g.add(l); return l; });

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, now = ran ? T_END : running ? t : 0;
      const inBath = (i) => new THREE.Vector3(homeX(i), topY + 0.08, -0.05);
      tubes.forEach((tube, i) => {
        tube.position.copy(inBath(i));
        tube.rotation.z = 0;
        // 고른 시험관은 30분 뒤 꺼내 앞으로
        if (i === c) {
          const out = smooth(T_BATH - 0.5, T_BATH, now);
          tube.position.y += Math.sin(Math.PI * out) * 0.35 + out * 0.5;
          tube.position.z += out * 0.35;
        }
      });
      // 일부를 덜어 홈에 떨어뜨리기
      const take = smooth(T_BATH, T_BATH + 0.7, now);
      pip.visible = running && now > T_BATH && now < T_BATH + 1.0;
      pip.position.set(homeX(c) + (XI - homeX(c)) * take, 0.55 + Math.sin(Math.PI * take) * 0.9 + (1 - take) * 0.7, 0.25 * take);
      const sample = smooth(T_BATH + 0.7, T_BATH + 1.0, now);
      drop.visible = sample > 0;
      drop.scale.set(sample, sample * 0.42, sample);
      // 아이오딘 용액
      iod.visible = running && now > T_BATH + 0.9 && now < T_IOD;
      iod.position.set(XI, 0.72, 0.25);
      iod.setSqueeze(clamp((now - T_BATH - 1.1) / 0.3));
      const fall = clamp((now - T_BATH - 1.2) / 0.25);
      falling.visible = running && fall > 0 && fall < 1;
      falling.position.y = 0.7 - fall * 0.55;
      const iodK = smooth(T_BATH + 1.4, T_IOD, now);
      dropMat.color.set(MILK).lerp(new THREE.Color(colorOf(R[c][2])), iodK);
      // 베네딕트 용액을 넣고 가열
      const benIn = smooth(T_IOD - 0.2, T_BEN, now);
      benLiq.visible = benIn > 0.01;
      benLiq.scale.y = Math.max(0.01, benIn);
      const heat = smooth(T_BEN, T_END - 0.2, now);
      plate2.setOn(now >= T_BEN);
      const blue = new THREE.Color(0x2a7fe8), goal = new THREE.Color(colorOf(R[c][3]));
      // 황적색은 초록·노랑을 거쳐 나타난다
      const col = R[c][3].includes('황적')
        ? (heat < 0.5 ? blue.lerp(new THREE.Color(0x8fae2a), heat * 2) : new THREE.Color(0x8fae2a).lerp(goal, (heat - 0.5) * 2))
        : blue;
      benMat.color.copy(col);
      const hot = now >= T_BEN ? 1 : 0;
      for (let i = 0; i < 24; i++) {
        const k = ((i / 24) + now * 0.35) % 1;
        steam.userData.set(i, XB + Math.sin(i * 2.1) * 0.35, topY + 0.55 + k * 0.7, Math.cos(i * 2.1) * 0.3, 0.16 + k * 0.2, (1 - k) * 0.55);
      }
      steam.userData.commit(hot ? 24 : 0);
      marks.forEach((l, i) => { l.visible = i === c; });
    };
    return g;
  };
  return {
    aria: '녹말 용액이 든 시험관을 37 °C 물 중탕에 두었다가 아이오딘 반응과 베네딕트 반응을 확인하는 3D.',
    controls: [{ key: 'c', label: H[0], options: R.map((r, i) => [i, `${r[0]} ${r[1]}`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.03, phi: 1.32, frame: [[-2.1, 0, -0.2], [2.35, 2.25, 0.6]] } },
    readouts: [['a', H[0]], ['b', H[1]], ['i', H[2]], ['n', H[3]]],
    read: (s) => { const r = R[s.c]; return { a: r[0], b: r[1], i: r[2], n: r[3] }; },
    live: (s, t) => ({ a: R[s.c][0], b: R[s.c][1], i: t < T_IOD ? '?' : R[s.c][2], n: '?' }),
    runLabel: '30분 반응시키고 확인하기',
    duration: () => T_END,
    columns: H,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c].slice() }),
    tips: {
      ready: (s) => `${R[s.c][0]} 시험관에는 「${R[s.c][1]}」가 들어 있어요. 두 반응의 색은 어떻게 나올까요?`,
      running: () => '30분 뒤 일부를 덜어 아이오딘 용액을 떨어뜨리고, 나머지는 베네딕트 용액을 넣어 가열해요.',
      done: () => '두 색을 보고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 시험관을 모두 적었어요. 아이오딘 반응과 베네딕트 반응이 함께 달라진 시험관을 찾아봐요.',
    note: '30분의 반응은 짧게 줄였어요. 아이오딘 용액을 넣기 전의 액체는 뿌연 녹말 용액이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
