// 고2 물리 빛과 물질 · 탐구 3 — 백열전구와 방전관의 빛을 간이 분광기로 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 3.2;
// 화면에 보이는 파장 범위(nm)
const LO = 380, HI = 720;

// 파장(nm) → 눈에 보이는 색
const rgb = (w) => {
  let r = 0, g = 0, b = 0;
  if (w < 440) { r = (440 - w) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; } else if (w < 510) { g = 1; b = (510 - w) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; } else if (w < 645) { r = 1; g = (645 - w) / 65; } else { r = 1; }
  const f = w < 420 ? 0.55 + 0.45 * (w - 380) / 40 : w > 680 ? 0.6 + 0.4 * (720 - w) / 40 : 1;
  return [r, g, b].map((v) => Math.round(255 * Math.max(0, Math.min(1, v)) ** 0.8 * f));
};

export function spec(Q) {
  // [광원, 스펙트럼 모양, 읽은 선]
  const R = Q.table.rows;
  const lines = R.map((r) => r[2].split(',').map((v) => Number(v.trim())).filter((v) => v > 0));
  // 수소·헬륨 방전관의 빛 색
  const look = (i) => (R[i][0].includes('수소') ? 0xff4f9e : R[i][0].includes('헬륨') ? 0xffb56b : null);

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, bulb, beam }) => {
    const g = new THREE.Group();
    g.add(labTable(5.0, 2.2));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const steel = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    const dark = glossMat(0x2f3b55);
    const Y = 0.86, SX = -1.35;
    // 백열전구
    const lampSet = new THREE.Group(); lampSet.position.set(SX, 0, 0); g.add(lampSet);
    part(roundedBoxGeometry(0.72, Y - 0.74, 0.6, 0.04), dark, 0, (Y - 0.74) / 2, 0, lampSet);
    const lamp = bulb(); lamp.scale.setScalar(1.5); lamp.position.y = Y - 0.74; lampSet.add(lamp);
    // 방전관과 전원 장치
    const tubeSet = new THREE.Group(); tubeSet.position.set(SX, 0, 0); g.add(tubeSet);
    part(roundedBoxGeometry(0.72, 0.28, 0.6, 0.05), glossMat(0x2456c4), 0, 0.14, 0, tubeSet);
    const pilot = part(new THREE.SphereGeometry(0.03, 16, 12), new THREE.MeshStandardMaterial({ color: 0x7a3a30, emissive: 0xff4030, emissiveIntensity: 0 }), 0.22, 0.16, 0.31, tubeSet);
    part(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 24), steel, -0.18, 0.15, 0.31, tubeSet).rotation.x = Math.PI / 2;
    part(roundedBoxGeometry(0.1, 1.06, 0.12, 0.03), dark, -0.3, 0.8, -0.05, tubeSet);
    for (const y of [0.42, 1.3]) {
      part(roundedBoxGeometry(0.34, 0.08, 0.14, 0.02), dark, -0.14, y, -0.02, tubeSet);
      part(new THREE.CylinderGeometry(0.085, 0.085, 0.14, 28), steel, 0, y, 0, tubeSet);
    }
    const shell = new THREE.MeshPhysicalMaterial({ color: 0xdcebf8, transparent: true, opacity: 0.28, roughness: 0.03, clearcoat: 1, depthWrite: false });
    part(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 32, 1, true), shell, 0, 0.54, 0, tubeSet);
    part(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 32, 1, true), shell, 0, 1.18, 0, tubeSet);
    part(new THREE.CylinderGeometry(0.035, 0.035, 0.46, 24, 1, true), shell, 0, Y, 0, tubeSet);
    const gas = new THREE.MeshBasicMaterial({ color: 0x8a93a6, transparent: true, opacity: 0.25, depthWrite: false, toneMapped: false });
    const halo = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    part(new THREE.CylinderGeometry(0.022, 0.022, 0.48, 16), gas, 0, Y, 0, tubeSet).castShadow = false;
    part(new THREE.CylinderGeometry(0.075, 0.075, 0.46, 24), halo, 0, Y, 0, tubeSet).castShadow = false;
    const glowLight = new THREE.PointLight(0xffffff, 0, 2.4); glowLight.position.set(SX + 0.25, Y, 0.3); g.add(glowLight);

    // 간이 분광기: 좁은 틈이 광원 쪽
    part(roundedBoxGeometry(0.6, 0.07, 0.44, 0.02), dark, 0.45, 0.035, 0);
    part(new THREE.CylinderGeometry(0.035, 0.035, Y - 0.2, 16), steel, 0.45, (Y - 0.2) / 2, 0);
    part(roundedBoxGeometry(1.2, 0.3, 0.32, 0.05), glossMat(0x22262f), 0.45, Y, 0);
    part(roundedBoxGeometry(0.04, 0.34, 0.36, 0.012), dark, -0.16, Y, 0);
    const slit = part(new THREE.BoxGeometry(0.012, 0.2, 0.022), new THREE.MeshBasicMaterial({ color: 0x8a93a6, toneMapped: false }), -0.186, Y, 0);
    slit.castShadow = false;
    part(new THREE.CylinderGeometry(0.1, 0.12, 0.24, 32).rotateZ(Math.PI / 2), glossMat(0x2f3b55), 1.17, Y, 0);
    part(new THREE.TorusGeometry(0.1, 0.018, 10, 40), steel, 1.3, Y, 0).rotation.y = Math.PI / 2;
    // 광원에서 틈으로 모이는 빛(광원 색마다 따로)
    const rays = (color) => [-1, 0, 1].map(() => { const r = beam(V(0, 0, 0), V(1, 0, 0), color, 0.009); g.add(r); return r; });
    const into = [0, 1, 2].map((i) => rays(look(i) ?? 0xffcf5a));

    // 분광기로 본 모습
    const cv = document.createElement('canvas'); cv.width = 1600; cv.height = 560; const c = cv.getContext('2d');
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const board = new THREE.Group(); board.position.set(0.05, 0, -0.9); g.add(board);
    part(roundedBoxGeometry(3.86, 1.44, 0.07, 0.04), glossMat(0x222b3d), 0, 2.28, 0, board);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(3.74, 1.31), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.set(0, 2.28, 0.04); board.add(face);
    for (const s of [-1, 1]) part(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 12), steel, s * 1.72, 0.8, -0.03, board);
    const px = (w) => 60 + ((w - LO) / (HI - LO)) * 1480;
    let last = '';
    const draw = (i, a) => {
      const key = `${i}|${a.toFixed(2)}`;
      if (key === last) return;
      last = key;
      c.fillStyle = '#080a12'; c.fillRect(0, 0, 1600, 560);
      c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 52px "Pretendard Variable", "Pretendard", sans-serif';
      c.fillText('분광기로 본 모습', 800, 50);
      const Y0 = 110, H = 250;
      if (a > 0) {
        if (!lines[i].length) {
          for (let x = 60; x < 60 + 1480 * a; x += 2) {
            const [r, gg, b] = rgb(LO + ((x - 60) / 1480) * (HI - LO));
            c.fillStyle = `rgb(${r},${gg},${b})`; c.fillRect(x, Y0, 2, H);
          }
        } else {
          const n = Math.ceil(a * lines[i].length - 1e-6);
          lines[i].slice().sort((p, q) => q - p).slice(0, n).forEach((w) => {
            // 헬륨의 노란 선(588 nm)은 가장 밝다
            const strong = R[i][0].includes('헬륨') ? w === 588 : w === 656;
            const dim = w < 420 ? 0.7 : 1;
            const [r, gg, b] = rgb(w);
            const half = strong ? 11 : 6;
            c.fillStyle = `rgba(${r},${gg},${b},${0.28 * dim})`; c.fillRect(px(w) - half * 2.6, Y0, half * 5.2, H);
            c.fillStyle = `rgba(${r},${gg},${b},${dim})`; c.fillRect(px(w) - half, Y0, half * 2, H);
            c.fillStyle = '#ffffff'; c.font = '800 50px "Pretendard Variable", "Pretendard", sans-serif';
            c.fillText(String(w), px(w), Y0 + H + 38);
          });
        }
      }
      // 파장 눈금
      c.strokeStyle = '#c9d2ee'; c.fillStyle = '#c9d2ee';
      c.font = '700 44px "Pretendard Variable", "Pretendard", sans-serif';
      for (let w = LO + 20; w <= HI - 20; w += 10) {
        const big = w % 50 === 0;
        c.lineWidth = big ? 5 : 2;
        c.beginPath(); c.moveTo(px(w), 445); c.lineTo(px(w), big ? 475 : 462); c.stroke();
        if (big) c.fillText(String(w), px(w), 512);
      }
      c.fillText('nm', 1555, 512);
      tex.needsUpdate = true;
    };

    const names = [label('광원', { size: 0.17 }), label('간이 분광기', { size: 0.17 })];
    names[0].position.set(SX - 0.55, 1.2, 0); names[1].position.set(0.5, Y + 0.36, 0.1); names.forEach((n) => g.add(n));

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, color = look(i);
      const now = ran ? DUR : running ? t : 0;
      const on = running || ran;
      const k = on ? smooth(0.15, 0.8, now) : 0;
      lampSet.visible = color === null; tubeSet.visible = color !== null;
      lamp.setOn(color === null ? k : 0);
      if (color !== null) {
        gas.color.set(k > 0.02 ? color : 0x8a93a6); gas.opacity = 0.25 + 0.75 * k;
        halo.color.set(color); halo.opacity = 0.42 * k;
        glowLight.color.set(color);
      }
      glowLight.intensity = color === null ? 0 : 1.6 * k;
      pilot.material.emissiveIntensity = color === null ? 0 : 2 * k;
      // 광원에서 틈으로 들어가는 빛
      const reach = on ? smooth(0.6, 1.4, now) : 0;
      into.forEach((set, j) => set.forEach((r, n) => {
        const from = V(SX + 0.16, Y + (n - 1) * 0.12, 0), to = V(-0.19, Y, 0);
        r.set(from, from.clone().lerp(to, reach));
        r.visible = j === i && reach > 0.01;
      }));
      slit.material.color.set(reach > 0.95 ? (color ?? 0xffe7ae) : 0x8a93a6);
      draw(i, on ? smooth(1.3, 2.9, now) : 0);
    };
    return g;
  };
  return {
    aria: '백열전구와 수소·헬륨 방전관의 빛을 간이 분광기로 보는 3D. 큰 화면에 스펙트럼과 파장 눈금이 나와요.',
    controls: [{ key: 'c', label: '광원', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 1.34, frame: [[-2.05, 0, -0.9], [2.05, 3.05, 0.35]] } },
    readouts: [['src', '광원'], ['shape', '스펙트럼 모양'], ['nm', '읽은 선(nm)']],
    read: (s) => ({ src: R[s.c][0], shape: R[s.c][1], nm: R[s.c][2] }),
    live: (s) => ({ src: R[s.c][0], shape: '보는 중', nm: '읽는 중' }),
    runLabel: '분광기로 들여다보기',
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0]}의 빛을 나누면 색이 모두 이어져 있을까요?`,
      running: () => '전원을 켜고 좁은 틈을 광원 쪽으로 향해요.',
      done: () => '눈금에서 파장을 읽고 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 광원을 모두 적었어요. 선의 위치가 광원마다 어떻게 다른지 견줘 봐요.',
    note: '실제로는 방을 어둡게 하고 봐요. 방전관 전원 장치는 선생님이 다뤄요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
