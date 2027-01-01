// 통합과학2 변화와 다양성 · 탐구 4 — 산화 구리(Ⅱ)와 탄소를 섞어 가열하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, swapLabel } from './util.js';

const DUR = [1.6, 5.6];

export function spec(Q) {
  const R = Q.table.rows, when = Q.table.head.slice(1);

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, ringStand, testTube, alcoholLamp, beaker, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.6, 2.0));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    // 시험관: 막힌 끝이 왼쪽, 입구가 아래로 살짝 기운다
    const A = -0.1, X0 = -1.4, Y = 1.38, L = 1.4, TR = 0.17;
    const dir = V(Math.cos(A), Math.sin(A), 0), nor = V(-Math.sin(A), Math.cos(A), 0), O = V(X0, Y, 0);
    const along = (s, n = 0, z = 0) => O.clone().addScaledVector(dir, s).addScaledVector(nor, n).setZ(z);
    const tube = testTube({ h: L, r: TR }); tube.position.copy(O); tube.rotation.z = A - Math.PI / 2; g.add(tube);
    const stand = ringStand({ h: 2.0, armY: along(0.85).y, armLen: 0.62 });
    stand.rotation.y = -Math.PI / 2; stand.position.set(along(0.85).x, 0, -0.38); g.add(stand);
    const clampRing = part(new THREE.TorusGeometry(TR + 0.035, 0.03, 10, 36), mat(0x2f3b55, { metalness: 0.5, roughness: 0.4 }), along(0.85).x, along(0.85).y, 0);
    clampRing.rotation.set(0, Math.PI / 2, 0);
    // 고무마개와 유리관
    const cork = part(new THREE.CylinderGeometry(TR + 0.015, TR - 0.02, 0.17, 32), mat(0x8a4b36, { roughness: 0.8 }), 0, 0, 0);
    cork.position.copy(along(L + 0.01)); cork.rotation.z = A - Math.PI / 2;
    const BX = 0.78, TIP = 0.62;
    const path = new THREE.CurvePath();
    const p0 = along(L - 0.06), p1 = along(L + 0.22), c1 = V(BX, p1.y - 0.03, 0), p2 = V(BX, p1.y - 0.25, 0);
    path.add(new THREE.LineCurve3(p0, p1));
    path.add(new THREE.QuadraticBezierCurve3(p1, c1, p2));
    path.add(new THREE.LineCurve3(p2, V(BX, TIP, 0)));
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xbcd9ee, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.75, clearcoat: 1 });
    const pipe = new THREE.Mesh(new THREE.TubeGeometry(path, 90, 0.032, 10), glass); pipe.renderOrder = 8; g.add(pipe);

    // 가루: 산화 구리와 탄소를 섞은 알갱이
    const powder = new THREE.MeshStandardMaterial({ color: 0x17181c, roughness: 0.75, metalness: 0.1 });
    const N = 320;
    const grains = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.036, 0), powder, N);
    const o = new THREE.Object3D();
    for (let i = 0; i < N; i++) {
      const s = 0.07 + ((i * 0.6180339) % 1) * 0.55, w = ((i * 0.7548776) % 1) * 2 - 1, h = (i * 0.5698402) % 1;
      const half = TR - 0.045;
      const z = w * half * 0.82, floor = -Math.sqrt(Math.max(0, half * half - z * z));
      o.position.copy(along(s, floor + h * 0.1 * (1 - Math.abs(w) * 0.5), z));
      o.rotation.set(i, i * 1.3, i * 2.1); o.scale.setScalar(0.75 + ((i * 7) % 5) * 0.12); o.updateMatrix(); grains.setMatrixAt(i, o.matrix);
    }
    grains.castShadow = true; g.add(grains);

    const lamp = alcoholLamp(); lamp.position.set(along(0.36).x, 0, 0); lamp.scale.setScalar(1.25); g.add(lamp);

    // 석회수: 나무 받침 위의 비커, 뒤에는 검은 종이
    const block = part(roundedBoxGeometry(0.62, 0.42, 0.56, 0.04), mat(0xc59a67, { roughness: 0.6 }), BX, 0.21, 0);
    const card = part(roundedBoxGeometry(0.9, 0.95, 0.04, 0.02), mat(0x222b45, { roughness: 0.9 }), BX, 0.5, -0.5);
    const cup = beaker({ r: 0.34, h: 0.72, level: 0.5, tint: 0xd8ecf8, opacity: 0.16 }); cup.position.set(BX, 0.42, 0); cup.rotation.y = 0.9; g.add(cup);
    const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 14, 10), mat(0xffffff, { roughness: 0.1, emissive: 0x8fc4ff, emissiveIntensity: 0.5 }), 14);
    bubbles.frustumCulled = false; g.add(bubbles);

    const pw = swapLabel(THREE, label, { size: 0.16 }); pw.position.set(-1.45, 1.86, 0); g.add(pw);
    const lw = label('석회수', { size: 0.17 }); lw.position.set(1.52, 0.55, 0.2); g.add(lw);
    const black = new THREE.Color(0x17181c), red = new THREE.Color(0xc2502a);

    g.userData.set = (state, t, { running, ran }) => {
      const heat = state.c === 1;
      const time = ran ? DUR[state.c] : running ? t : 0;
      const fire = heat && running ? smooth(0.1, 0.6, t) * (1 - smooth(4.9, 5.4, t)) : 0;
      lamp.setFlame(fire, time);
      const turn = heat ? (ran ? 1 : running ? smooth(1.2, 4.0, t) : 0) : 0;
      powder.color.copy(black).lerp(red, turn);
      powder.metalness = 0.1 + turn * 0.5; powder.roughness = 0.75 - turn * 0.35;
      const milk = heat ? (ran ? 1 : running ? smooth(1.4, 4.2, t) : 0) : 0;
      cup.setTint(new THREE.Color(0xd8ecf8).lerp(new THREE.Color(0xf4f3ea), milk), 0.16 + milk * 0.82);
      // 불을 끄기 전에 받침을 빼 유리관 끝을 석회수에서 뺀다
      const lower = heat ? (ran ? 1 : running ? smooth(4.3, 4.9, t) : 0) : 0;
      cup.position.y = 0.42 * (1 - lower);
      block.position.set(BX + lower * 0.85, 0.21, -0.05 - lower * 0.35);
      const boil = heat && running && t > 0.9 && t < 4.3;
      for (let i = 0; i < 14; i++) {
        const u = (time * 1.1 + i / 14) % 1;
        o.position.set(BX + Math.sin(i * 4.7) * 0.09 * u, TIP + u * 0.3, Math.cos(i * 3.1) * 0.09 * u);
        o.rotation.set(0, 0, 0); o.scale.setScalar(boil ? 0.6 + u * 0.7 : 0.0001); o.updateMatrix(); bubbles.setMatrixAt(i, o.matrix);
      }
      bubbles.instanceMatrix.needsUpdate = true;
      pw.set(ran || running ? '시험관 속 가루' : '산화 구리 + 탄소');
      card.visible = true;
    };
    return g;
  };

  return {
    aria: '산화 구리와 탄소 가루를 넣은 시험관을 알코올램프로 가열하고 석회수의 변화를 보는 3D.',
    controls: [{ key: 'c', label: '관찰할 때', options: when.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.33, frame: [[-1.75, 0, -0.5], [1.75, 2.0, 0.55]] } },
    readouts: [['p', R[0][0]], ['l', R[1][0]]],
    read: (s) => ({ p: R[0][s.c + 1], l: R[1][s.c + 1] }),
    live: () => ({ p: '보는 중', l: '보는 중' }),
    runLabel: (s) => (s.c ? '가열하기' : '가열 전 살펴보기'),
    duration: (s) => DUR[s.c],
    columns: ['관찰한 때', R[0][0], R[1][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [when[s.c], R[0][s.c + 1], R[1][s.c + 1]] }),
    tips: {
      ready: (s) => (s.c ? '가열하면 가루의 색과 석회수는 어떻게 될까요?' : '가열하기 전의 가루와 석회수를 먼저 살펴봐요.'),
      running: (s) => (s.c ? '가루의 색과 석회수를 잘 봐요.' : '색과 맑기를 살펴봐요.'),
      done: (s) => (s.c ? '불을 끄기 전에 유리관을 석회수에서 뺐어요. 결과를 적어요.' : '지금 모습을 「표에 적기」로 남겨요.'),
    },
    autoList: [{ c: 0 }, { c: 1 }],
    autoEnd: '두 번을 모두 적었어요. 가루와 석회수가 어떻게 달라졌는지 견줘 봐요.',
    note: '가열하는 시간은 줄여서 보여 줘요. 뜨거운 시험관은 집게로 잡아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
