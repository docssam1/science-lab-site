// 통합과학1 시스템과 상호작용 · 탐구 5 — 과산화 수소수에 생간·감자·삶은 간을 넣고 거품과 향불 보기(카탈레이스).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

// 조각 넣기 → 거품 → 향불 대기
const T_DROP = 1.2, T_FOAM = 3.2, T_GO = 4.0, T_END = 5.2;
const GAP = 0.62, TH = 1.7, TR = 0.19, BASE = 0.14, LEVEL = 0.52;

export function spec(Q) {
  // head: 시험관 · 넣은 것 · 거품 · 향불
  const H = Q.table.head, R = Q.table.rows;
  // 거품의 높이: 표의 말에 따른 눈에 보이는 높이
  const foamH = (w) => (w.startsWith('매우') ? 0.98 : w.startsWith('많') ? 0.66 : 0.05);
  const flares = (w) => w.includes('타오');
  const X = (i) => (i - (R.length - 1) / 2) * GAP;

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, testTube, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(4.4, 1.9));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const wood = mat(0xb98552, { roughness: 0.55 });
    const chrome = mat(0xdfe4ec, { metalness: 0.85, roughness: 0.18 });
    const W = R.length * GAP + 0.25;
    part(roundedBoxGeometry(W, BASE, 0.62, 0.04), wood, 0, BASE / 2, 0);
    part(roundedBoxGeometry(W, 0.08, 0.06, 0.02), wood, 0, 0.92, -TR - 0.07);
    [-W / 2 + 0.08, W / 2 - 0.08].forEach((x) => part(new THREE.CylinderGeometry(0.035, 0.035, 0.86, 16), chrome, x, BASE + 0.43, -TR - 0.07));
    const tubes = R.map((r, i) => {
      const tube = testTube({ h: TH, r: TR, level: LEVEL, tint: 0x9fd4f5, opacity: 0.48 });
      tube.position.set(X(i), BASE, 0); g.add(tube);
      part(new THREE.TorusGeometry(TR + 0.03, 0.016, 10, 40), chrome, X(i), 0.92, 0).rotation.x = Math.PI / 2;
      return tube;
    });
    // 넣는 조각: 생간·감자·삶은 간
    const lumpGeo = (s) => {
      const geo = new THREE.IcosahedronGeometry(s, 1), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.18 * Math.sin(x * 61 + y * 37 + z * 53);
        p.setXYZ(i, x * k, y * k * 0.8, z * k);
      }
      geo.computeVertexNormals(); return geo;
    };
    const kindOf = (name) => (name.includes('삶') ? 'boiled' : name.includes('간') ? 'liver' : name.includes('감자') ? 'potato' : 'none');
    const pieceMat = { liver: glossMat(0x8a1f24, { roughness: 0.3, clearcoat: 0.9 }), potato: glossMat(0xf0d372, { roughness: 0.5 }), boiled: mat(0x8c7f74, { roughness: 0.85 }) };
    const pieces = R.map((r, i) => {
      const kind = kindOf(r[1]);
      if (kind === 'none') return null;
      const p = part(kind === 'potato' ? roundedBoxGeometry(0.17, 0.17, 0.17, 0.025) : lumpGeo(0.12), pieceMat[kind], X(i), 0, 0);
      p.rotation.set(0.3, 0.5, 0.2);
      return p;
    });
    // 핀셋
    const forceps = new THREE.Group(); g.add(forceps);
    [-1, 1].forEach((s) => { const m = part(new THREE.BoxGeometry(0.028, 0.75, 0.035), chrome, s * 0.075, 0.43, 0, forceps); m.rotation.z = -s * 0.075; });
    // 거품
    const bubbleMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.86, emissive: 0x8fb4d8, emissiveIntensity: 0.18 });
    const N = 340;
    const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), bubbleMat, N);
    bubbles.frustumCulled = false; bubbles.userData.noFrame = true; g.add(bubbles);
    const dummy = new THREE.Object3D();
    const rnd = (n) => { const v = Math.sin(n * 127.1 + 31.7) * 43758.5453; return v - Math.floor(v); };
    // 향불
    const stickFrom = new THREE.Vector3(), stickTo = new THREE.Vector3();
    const stick = rodMesh(THREE, mat(0x9a6b3a, { roughness: 0.8 }), 0.02); g.add(stick);
    const ember = part(new THREE.SphereGeometry(0.042, 18, 12), new THREE.MeshStandardMaterial({ color: 0xff5a1a, emissive: 0xff4a00, emissiveIntensity: 1.4 }), 0, 0, 0);
    const flame = new THREE.Group(); g.add(flame);
    const outer = part(new THREE.ConeGeometry(0.11, 0.38, 24), new THREE.MeshBasicMaterial({ color: 0xff8a14, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false }), 0, 0.2, 0, flame);
    const inner = part(new THREE.ConeGeometry(0.06, 0.22, 20), new THREE.MeshBasicMaterial({ color: 0xfff09a, toneMapped: false }), 0, 0.13, 0.02, flame);
    outer.castShadow = inner.castShadow = false;
    part(new THREE.SphereGeometry(0.11, 20, 12), outer.material, 0, 0.04, 0, flame).castShadow = false;
    const smoke = puffCloud(14, { color: 0x8a8f99, opacity: 0.55 }); smoke.userData.noFrame = true; g.add(smoke);
    const labels = R.map((r, i) => { const l = label(`${r[0]} ${r[1]}`, { size: 0.16 }); l.position.set(X(i), i % 2 ? 0.02 : 0.2, 0.72); g.add(l); return l; });

    g.userData.set = (state, t, { running, ran }) => {
      const ci = state.c, now = ran ? T_END : running ? t : 0, x = X(ci);
      const amount = foamH(R[ci][2]);
      // 조각이 핀셋에 들려 시험관 속으로 들어간다
      const drop = clamp(now / T_DROP);
      const restY = BASE + 0.14, startY = BASE + TH + 0.22;
      pieces.forEach((p, i) => {
        if (!p) return;
        p.position.set(X(i), BASE + TH + 0.12, 0.0);
        if (i === ci) p.position.y = startY - (startY - restY) * smooth(0.15, 1, drop);
        p.visible = i === ci;
      });
      forceps.visible = !!pieces[ci] && now < T_DROP && running;
      if (forceps.visible) forceps.position.set(x, pieces[ci].position.y + 0.06, 0);
      // 거품이 액체 위로 쌓인다
      const grow = smooth(T_DROP - 0.2, T_FOAM, now);
      const strong = amount > 0.2;
      const top = BASE + LEVEL + amount * grow;
      const count = grow <= 0 ? 0 : strong ? Math.round(N * clamp(amount / 0.98) * grow) : Math.round(7 * grow);
      for (let i = 0; i < N; i++) {
        const a = rnd(i) * Math.PI * 2, rr = Math.sqrt(rnd(i + 500)) * (TR - 0.055);
        let y, s;
        if (strong) {
          y = BASE + LEVEL - 0.08 + rnd(i + 900) * (top - BASE - LEVEL + 0.08);
          s = 0.026 + rnd(i + 1300) * 0.026;
          // 물속을 오르는 기포
          if (i % 7 === 0) { y = BASE + 0.12 + ((rnd(i + 70) + now * 0.9) % 1) * (LEVEL - 0.15); s = 0.02; }
        } else { y = BASE + 0.14 + ((rnd(i + 70) + now * 0.18) % 1) * (LEVEL - 0.18); s = 0.014; }
        dummy.position.set(x + Math.cos(a) * rr, y, Math.sin(a) * rr);
        dummy.scale.setScalar(i < count ? s : 0);
        dummy.updateMatrix(); bubbles.setMatrixAt(i, dummy.matrix);
      }
      bubbles.instanceMatrix.needsUpdate = true;
      // 향불: 옆에서 기다리다 시험관 입으로 온다
      const come = smooth(T_FOAM - 0.1, T_GO, now);
      const rest = new THREE.Vector3(X(R.length - 1) + 0.62, 0.55, 0.45);
      const mouth = new THREE.Vector3(x, BASE + TH - 0.06, 0.02);
      stickTo.lerpVectors(rest, mouth, come);
      stickTo.y += Math.sin(Math.PI * come) * 0.7;
      stickFrom.copy(stickTo).add(new THREE.Vector3(0.55, 0.42, 0.1));
      stick.set(stickFrom, stickTo); ember.position.copy(stickTo);
      const lit = flares(R[ci][3]) ? smooth(T_GO, T_GO + 0.4, now) : 0;
      flame.visible = lit > 0.01; flame.position.copy(stickTo);
      const flick = 1 + 0.09 * Math.sin(now * 23);
      flame.scale.set(lit, lit * flick, lit);
      ember.scale.setScalar(1 + lit * 0.5);
      for (let i = 0; i < 14; i++) {
        const k = ((i / 14) + now * 0.35) % 1;
        smoke.userData.set(i, stickTo.x + Math.sin(k * 7 + i) * 0.04 * k, stickTo.y + 0.05 + k * 0.5, stickTo.z, 0.06 + k * 0.1, (1 - k) * 0.6);
      }
      smoke.userData.commit(lit > 0.5 ? 0 : 14);
      labels.forEach((l, i) => { l.visible = true; l.material.opacity = i === ci ? 1 : 0.62; });
    };
    return g;
  };
  return {
    aria: '과산화 수소수가 든 시험관 넷 가운데 하나에 조각을 넣고 거품과 향불을 보는 3D.',
    controls: [{ key: 'c', label: H[0], options: R.map((r, i) => [i, `${r[0]} ${r[1]}`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.43, frame: [[-1.4, 0, -0.3], [1.9, 2.4, 0.75]] } },
    readouts: [['a', H[0]], ['b', H[1]], ['f', H[2]], ['g', H[3]]],
    read: (s) => { const r = R[s.c]; return { a: r[0], b: r[1], f: r[2], g: r[3] }; },
    live: (s, t) => ({ a: R[s.c][0], b: R[s.c][1], f: '보는 중', g: t < T_GO ? '?' : '보는 중' }),
    runLabel: (s) => (R[s.c][1] === '없음' ? '그대로 두고 관찰하기' : `${R[s.c][1]} 넣기`),
    duration: () => T_END,
    columns: H,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c].slice() }),
    tips: {
      ready: (s) => `${R[s.c][0]} 시험관이에요. 거품은 얼마나 생기고, 꺼져 가는 향불은 어떻게 될까요?`,
      running: () => '거품이 얼마나 올라오는지, 향불이 어떻게 되는지 봐요.',
      done: () => '거품의 높이와 향불을 보고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '네 시험관을 모두 적었어요. 거품이 많이 생긴 시험관과 그렇지 않은 시험관을 견줘 봐요.',
    note: '처음에는 네 시험관 모두에 과산화 수소수가 같은 양 들어 있어요. 1분 동안의 변화는 짧게 줄였어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
