// 화학 물질의 구조와 성질 · 탐구 1 — 물의 전기 분해.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, swapLabel, rodMesh } from './util.js';

const DUR = 4.8;

export function spec(Q) {
  const R = Q.table.rows, times = Q.table.head.slice(1);
  const minus = R[0].slice(1).map(Number), plus = R[1].slice(1).map(Number);

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, powerSupply, wire, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(4.8, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const metal = mat(0xc9d2df, { metalness: 0.85, roughness: 0.22 }), dark = glossMat(0x232c45, { roughness: 0.35 });
    const carbon = mat(0x24272d, { metalness: 0.4, roughness: 0.45 });
    const glassM = new THREE.MeshPhysicalMaterial({ color: 0xe6f1fb, roughness: 0.03, metalness: 0.1, transparent: true, opacity: 0.2, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
    const rim = mat(0x9fb8d4, { metalness: 0.4, roughness: 0.15 });
    const liquidMat = (opacity) => new THREE.MeshPhysicalMaterial({ color: 0x35b56a, roughness: 0.08, transparent: true, opacity, clearcoat: 1, depthWrite: false });
    const CX = 0.1, TX = 0.48, Y0 = 0.28, LEN = 1.75, FULL = 1.5, TR = 0.16;

    // 수조: 왼쪽·가운데·오른쪽 물의 색이 따로 바뀐다
    part(roundedBoxGeometry(2.1, 0.08, 1.0, 0.03), dark, CX, 0.04, 0);
    const pools = [-0.65, 0, 0.65].map((x) => { const m = part(new THREE.BoxGeometry(0.65, 0.48, 0.86), liquidMat(0.55), CX + x, 0.33, 0); m.renderOrder = 2; return m; });
    part(new THREE.BoxGeometry(2.02, 0.68, 0.94), glassM, CX, 0.42, 0).renderOrder = 7;
    for (const z of [-0.47, 0.47]) part(roundedBoxGeometry(2.04, 0.025, 0.025, 0.01), rim, CX, 0.76, z);
    for (const x of [-1.01, 1.01]) part(roundedBoxGeometry(0.025, 0.025, 0.96, 0.01), rim, CX + x, 0.76, 0);

    // 눈금: 위에서부터 0, 5, 10, 15, 20 mL
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 768;
    const c = cv.getContext('2d');
    c.strokeStyle = '#1d3560'; c.fillStyle = '#1d3560'; c.font = '900 44px Pretendard, sans-serif'; c.textBaseline = 'middle';
    for (let ml = 0; ml <= 20; ml++) {
      const y = 12 + (ml / 20) * 744, big = ml % 5 === 0;
      c.lineWidth = big ? 8 : 4; c.beginPath(); c.moveTo(8, y); c.lineTo(big ? 58 : 34, y); c.stroke();
      if (big && ml) c.fillText(String(ml), 66, y);
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const scaleMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false });

    const TOP = Y0 + LEN - 0.08;
    const tubes = [-1, 1].map((side) => {
      const grp = new THREE.Group(); grp.position.x = CX + side * TX; g.add(grp);
      part(new THREE.CylinderGeometry(TR, TR, LEN - TR, 40, 1, true), glassM, 0, Y0 + (LEN - TR) / 2, 0, grp).renderOrder = 8;
      part(new THREE.SphereGeometry(TR, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), glassM, 0, Y0 + LEN - TR, 0, grp).renderOrder = 8;
      const lip = part(new THREE.TorusGeometry(TR, 0.016, 10, 40), rim, 0, Y0, 0, grp); lip.rotation.x = Math.PI / 2;
      const water = part(new THREE.CylinderGeometry(TR - 0.025, TR - 0.025, 1, 36), liquidMat(0.72), 0, 0, 0, grp); water.renderOrder = 4;
      const surf = part(new THREE.TorusGeometry(TR - 0.03, 0.012, 8, 36), mat(0xffffff, { roughness: 0.2 }), 0, 0, 0, grp); surf.rotation.x = Math.PI / 2;
      const marks = new THREE.Mesh(new THREE.CylinderGeometry(TR + 0.006, TR + 0.006, FULL, 24, 1, true, -0.7, 1.4), scaleMat);
      marks.position.y = TOP - FULL / 2; marks.renderOrder = 9; grp.add(marks);
      return { grp, water, surf, side };
    });
    // 탄소 전극
    for (const s of [-1, 1]) part(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 20), carbon, CX + s * TX, 0.28, 0);
    // 시험관 집게
    part(new THREE.CylinderGeometry(0.035, 0.035, 1.75, 16), metal, CX, 0.88, -0.62);
    part(roundedBoxGeometry(1.18, 0.07, 0.07, 0.025), metal, CX, 1.72, -0.5);
    for (const s of [-1, 1]) part(roundedBoxGeometry(0.07, 0.07, 0.38, 0.025), dark, CX + s * TX, 1.72, -0.33);

    const ps = powerSupply({ reading: '0.0 V' }); ps.position.set(-1.85, 0, -0.2); ps.rotation.y = 0.3; g.add(ps);
    g.updateMatrixWorld(true);
    const term = ps.terminals.map((p) => p.clone().applyEuler(ps.rotation).add(ps.position));
    g.add(wire([term[0], V(-1.5, 0.05, 0.75), V(-0.7, 0.05, 0.72), V(CX - TX, 0.1, 0.5)], 0x22262f));
    g.add(wire([term[1], V(-1.3, 0.05, 1.0), V(0.4, 0.05, 0.95), V(CX + TX, 0.1, 0.5)], 0xc2452d));

    const B = 30, o = new THREE.Object3D();
    const bmat = mat(0xffffff, { roughness: 0.1, emissive: 0xbfe0ff, emissiveIntensity: 0.6 });
    const bubbles = tubes.map(() => { const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.027, 12, 10), bmat, B); m.frustumCulled = false; m.renderOrder = 5; g.add(m); return m; });

    // 걸린 시간 표시
    const tcv = document.createElement('canvas'); tcv.width = 320; tcv.height = 140;
    const tc = tcv.getContext('2d'), ttex = new THREE.CanvasTexture(tcv); ttex.colorSpace = THREE.SRGBColorSpace;
    let shown = '';
    const clockText = (text) => {
      if (text === shown) return;
      shown = text;
      tc.fillStyle = '#c8ead6'; tc.fillRect(0, 0, 320, 140);
      tc.fillStyle = '#0d3b2a'; tc.font = '900 88px Pretendard, sans-serif'; tc.textAlign = 'center'; tc.textBaseline = 'middle'; tc.fillText(text, 160, 76);
      ttex.needsUpdate = true;
    };
    const timer = new THREE.Group(); timer.position.set(1.78, 0, 0.15); timer.rotation.y = -0.3; g.add(timer);
    part(roundedBoxGeometry(0.72, 0.48, 0.22, 0.07), dark, 0, 0.24, 0, timer);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.262), new THREE.MeshBasicMaterial({ map: ttex, toneMapped: false }));
    face.position.set(0, 0.25, 0.115); timer.add(face);

    // 기체 확인: (−)극에는 성냥불, (+)극에는 꺼져 가는 향
    const glow = (color, k = 1.2) => mat(color, { emissive: color, emissiveIntensity: k, transparent: true, opacity: 0.92 });
    const wood = mat(0xc89a62, { roughness: 0.8 });
    const flame = (grp, x, y, z, r, h) => {
      part(new THREE.ConeGeometry(r, h, 20), glow(0xff8a1e), x, y + h / 2, z, grp);
      part(new THREE.ConeGeometry(r * 0.55, h * 0.6, 20), glow(0xffe680, 1.6), x, y + h * 0.32, z + r * 0.5, grp);
      part(new THREE.SphereGeometry(r, 16, 12), glow(0xff8a1e), x, y + r * 0.1, z, grp);
    };
    const UP = 0.6, MOUTH = Y0 + UP;
    const held = (side, color) => {
      const grp = new THREE.Group(); grp.position.set(CX + side * TX, 0, 0); g.add(grp);
      const stick = rodMesh(THREE, color, 0.028); stick.set(V(side * 0.4, MOUTH - 0.22, 0.95), V(0, MOUTH - 0.12, 0.14)); grp.add(stick);
      return grp;
    };
    const match = held(-1, wood);
    flame(match, 0, MOUTH - 0.14, 0.12, 0.075, 0.28);
    const incense = held(1, mat(0x8a5a36, { roughness: 0.8 }));
    part(new THREE.SphereGeometry(0.06, 14, 12), glow(0xff5a00, 1.6), 0, MOUTH - 0.12, 0.14, incense);
    flame(incense, 0, MOUTH - 0.08, 0.13, 0.11, 0.48);
    // (−)극 쪽의 「퍽」
    const popM = new THREE.Group(); popM.position.set(CX - TX, MOUTH + 0.22, 0.2); g.add(popM);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const ray = part(new THREE.ConeGeometry(0.045, i % 2 ? 0.2 : 0.34, 8), glow(0x58bfff), Math.cos(a) * 0.26, Math.sin(a) * 0.26, 0, popM);
      ray.rotation.z = a - Math.PI / 2;
    }

    const lm = swapLabel(THREE, label, { size: 0.19 }); lm.position.set(CX - TX - 0.5, 2.05, 0); g.add(lm);
    const lp = swapLabel(THREE, label, { size: 0.19 }); lp.position.set(CX + TX + 0.5, 2.05, 0); g.add(lp);
    const green = new THREE.Color(0x35b56a), blue = new THREE.Color(0x2077e6), yellow = new THREE.Color(0xf4c30f);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, time = ran ? DUR : running ? t : 0;
      const k = smooth(0.4, 4.4, time), test = ran && !!state.test;
      ps.setReading(time > 0.2 && !test ? '9.0 V' : '0.0 V');
      ps.setKnob(time > 0.2 && !test ? 0.6 : 0);
      const col = [green.clone().lerp(blue, smooth(0.5, 2.6, time)), green.clone().lerp(yellow, smooth(0.5, 2.6, time))];
      pools[0].material.color.copy(col[0]); pools[2].material.color.copy(col[1]);
      pools[1].material.color.copy(green);
      // 확인할 때는 시험관을 들어 올려 아래쪽 입구에 가져다 댄다
      const up = test ? UP : 0;
      tubes.forEach((tb, j) => {
        const ml = (j ? plus[i] : minus[i]) * k, level = TOP - (ml / 20) * FULL;
        tb.grp.position.y = up;
        // 확인하는 장면에서는 기체만 남고 물은 수조에 있다
        tb.water.visible = tb.surf.visible = !test;
        tb.water.scale.y = Math.max(0.01, level - Y0); tb.water.position.y = (level + Y0) / 2;
        tb.water.material.color.copy(col[j]);
        tb.surf.position.y = level;
        const active = running && time > 0.3 && time < 4.4, n = j ? B / 2 : B;
        for (let b = 0; b < B; b++) {
          const u = (time * 1.1 + b * 0.381) % 1, h = Math.max(0.1, level - 0.45);
          o.position.set(CX + tb.side * TX + Math.sin(b * 7.3) * 0.085, 0.45 + u * h, Math.cos(b * 4.1) * 0.08);
          o.scale.setScalar(active && b < n ? 0.6 + (b % 4) * 0.22 : 0.0001); o.updateMatrix(); bubbles[j].setMatrixAt(b, o.matrix);
        }
        bubbles[j].instanceMatrix.needsUpdate = true;
      });
      match.visible = incense.visible = popM.visible = test;
      clockText(ran ? `${times[i]}분` : running ? `${Math.round(Number(times[i]) * k)}분` : '0분');
      lm.set('(−)극');
      lp.set('(+)극');
    };
    return g;
  };

  return {
    aria: 'BTB 용액을 넣은 물을 전기 분해해 두 시험관에 모이는 기체의 부피와 용액의 색을 보는 3D.',
    controls: [{ key: 'c', label: '전류를 흘릴 시간', options: times.map((n, i) => [i, `${n}분`]) }],
    initial: { c: 0, test: false },
    scene: { build, view: { theta: 0.04, phi: 1.28, frame: [[-2.55, 0, -0.7], [2.25, 2.5, 1.0]] } },
    readouts: [['t', Q.table.head[0]], ['m', R[0][0]], ['p', R[1][0]]],
    read: (s) => ({ t: times[s.c], m: R[0][s.c + 1], p: R[1][s.c + 1] }),
    live: (s, t) => ({ t: times[s.c], m: (minus[s.c] * smooth(0.4, 4.4, t)).toFixed(1), p: (plus[s.c] * smooth(0.4, 4.4, t)).toFixed(1) }),
    runLabel: (s) => `전원 켜고 ${times[s.c]}분 보기`,
    duration: () => DUR,
    columns: Q.table.head.slice(0, 1).concat(R[0][0], R[1][0]),
    row: (s) => ({ id: s.c, order: s.c, cells: [times[s.c], R[0][s.c + 1], R[1][s.c + 1]] }),
    extra: [{ label: '불꽃과 향 대 보기', enabled: (s, { ran }) => ran && !s.test, apply: () => ({ test: true }), tip: '왼쪽은 불꽃에 「퍽」 하고 타고, 오른쪽은 향의 불씨가 다시 살아나요. 무슨 기체일까요?' }],
    reset: () => ({ test: false }),
    tips: {
      ready: (s) => `${times[s.c]}분 동안 두 시험관에 모이는 기체는 얼마나 될까요?`,
      running: () => '두 전극의 기포와 물의 색, 기체가 차는 빠르기를 견줘 봐요.',
      done: () => '부피를 「표에 적기」로 남겨요. 불꽃과 향으로 기체를 확인할 수도 있어요.',
    },
    autoList: times.map((_, i) => ({ c: i })),
    autoEnd: '세 시간을 모두 적었어요. 두 극의 부피를 나란히 놓고 견줘 봐요.',
    note: '시간은 줄여서 보여 줘요. 황산 나트륨을 조금 녹인 물에 BTB 용액을 넣었어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
