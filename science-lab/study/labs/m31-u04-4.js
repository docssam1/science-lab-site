// 중3 운동과 에너지 · 탐구 4 — 투명한 관 속을 떨어지는 쇠구슬의 지점별 속력 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp } from './util.js';

// 1 m의 화면 길이, 실제보다 느리게 보이는 배수, 놓기 전 기다리는 시간
const M = 2.7, SLOW = 3.2, LEAD = 0.35, G = 9.8;

export function spec(Q) {
  // head: ['지점', 'O', 'A', 'B', 'C'], rows: [['높이(m)', …], ['속력(m/s)', …], ['위치 에너지(J)', …]]
  const points = Q.table.head.slice(1), R = Q.table.rows;
  const hm = R[0].slice(1).map(Number);
  const top = hm[0];
  const BASE = 0.35;
  const yOf = (h) => BASE + h * M;
  const fallTime = (h) => Math.sqrt((2 * (top - h)) / G) * SLOW;
  const END = fallTime(0);
  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, roundedBoxGeometry, ball, ruler } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.8, 2.2));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const metal = mat(0x9aa6b6, { metalness: 0.88, roughness: 0.25 });
    const dark = mat(0x3a4258, { metalness: 0.6, roughness: 0.35 });
    const navy = glossMat(0x2a2f3d, { roughness: 0.45 });
    // 투명한 관
    const t1 = yOf(top) + 0.35, t0 = BASE - 0.06;
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xdcecff, roughness: 0.04, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, t1 - t0, 48, 1, true), glass);
    tube.position.y = (t0 + t1) / 2; tube.renderOrder = 2; g.add(tube);
    [t0, t1].forEach((y) => { const rim = part(new THREE.TorusGeometry(0.18, 0.018, 10, 40), dark, 0, y, 0); rim.rotation.x = Math.PI / 2; });
    // 구슬을 받는 상자
    part(roundedBoxGeometry(0.8, 0.08, 0.7, 0.03), navy, 0, 0.04, 0);
    part(new THREE.CylinderGeometry(0.22, 0.26, t0 - 0.08, 32), mat(0xc2452d, { roughness: 0.7 }), 0, (t0 + 0.08) / 2 - 0.02, 0);
    // 자와 스탠드
    const cm = Math.round(top * 100) + 13;
    const rl = ruler({ cm, unit: M / 100, vertical: true, zeroTop: false, stand: false, width: 0.34 });
    rl.position.set(-0.82, BASE - rl.yOf(0), 0); g.add(rl);
    part(new THREE.CylinderGeometry(0.03, 0.03, t1, 18), metal, -0.82, t1 / 2, -0.09);
    part(roundedBoxGeometry(0.5, 0.08, 0.5, 0.03), navy, -0.82, 0.04, -0.07);
    // 지점마다 속력 측정기의 감지 고리
    const rings = points.map((name, i) => {
      const y = yOf(hm[i]);
      const m = new THREE.MeshStandardMaterial({ color: 0x2456c4, metalness: 0.5, roughness: 0.35, emissive: 0x2456c4, emissiveIntensity: 0.05 });
      const ring = part(new THREE.TorusGeometry(0.21, 0.032, 14, 48), m, 0, y, 0); ring.rotation.x = Math.PI / 2;
      part(new THREE.BoxGeometry(0.34, 0.035, 0.035), dark, 0.38, y, 0);
      const l = label(name, { size: 0.16 }); l.position.set(-0.42, y, 0.25); g.add(l);
      return m;
    });
    // 속력 측정기
    const meterG = new THREE.Group(); meterG.position.set(1.18, 0, 0.05); g.add(meterG);
    // 감지 고리를 붙잡는 스탠드
    part(new THREE.CylinderGeometry(0.03, 0.03, t1, 18), metal, 0.55, t1 / 2, 0);
    part(roundedBoxGeometry(0.36, 0.08, 0.5, 0.03), navy, 0.55, 0.04, 0);
    part(roundedBoxGeometry(0.98, 0.62, 0.22, 0.06), glossMat(0x243184, { roughness: 0.35 }), 0, 1.5, 0, meterG);
    part(new THREE.CylinderGeometry(0.035, 0.035, 1.2, 16), metal, 0, 0.6, 0, meterG);
    part(roundedBoxGeometry(0.6, 0.08, 0.5, 0.03), navy, 0, 0.04, 0, meterG);
    const cv = document.createElement('canvas'); cv.width = 420; cv.height = 240; const x = cv.getContext('2d');
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.49), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    screen.position.set(0, 1.5, 0.116); meterG.add(screen);
    let last = '';
    const show = (name, v) => {
      const key = `${name}|${v}`;
      if (key === last) return;
      last = key;
      x.fillStyle = '#d6f1dc'; x.fillRect(0, 0, 420, 240);
      x.fillStyle = '#14301f'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = '700 40px "Pretendard Variable", "Pretendard", sans-serif'; x.fillText(`속력 측정기 · ${name}`, 210, 46);
      x.font = '800 104px "Pretendard Variable", "Pretendard", sans-serif'; x.fillText(v, 210, 135);
      x.font = '700 38px "Pretendard Variable", "Pretendard", sans-serif'; x.fillText('m/s', 210, 208);
      tex.needsUpdate = true;
    };
    document.fonts?.load('800 100px "Pretendard Variable"').then(() => { last = ''; }).catch(() => {});
    const R0 = 0.11;
    const b = ball({ r: R0, kind: 'metal' }); g.add(b);
    const ghost = ball({ r: R0, kind: 'metal' });
    ghost.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.45; o.material.depthWrite = false; o.castShadow = false; } });
    g.add(ghost);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.p, h = hm[i];
      const tau = ran ? END : running ? clamp(t - LEAD, 0, END) : 0;
      const fallen = (G / 2) * (tau / SLOW) ** 2;
      const now = Math.max(0, top - fallen);
      // 구슬 가운데가 지점 높이에 오는 때를 그 지점으로 본다
      b.position.set(0, ran ? BASE - 0.06 : yOf(now) - R0, 0);
      const passed = ran || (running && t >= LEAD + fallTime(h));
      show(points[i], passed ? R[1][i + 1] : '---');
      ghost.visible = ran;
      ghost.position.set(0, yOf(h) - R0, 0);
      rings.forEach((m, j) => { m.emissiveIntensity = j === i ? (passed ? 0.9 : 0.35) : 0.05; m.color.set(j === i ? 0xff7a1a : 0x2456c4); m.emissive.set(j === i ? 0xff7a1a : 0x2456c4); });
    };
    return g;
  };
  return {
    aria: '투명한 관 속으로 쇠구슬을 떨어뜨리고 고른 지점의 속력을 재는 3D.',
    controls: [{ key: 'p', label: '속력 잴 지점', options: points.map((s, i) => [i, s]) }],
    initial: { p: 0 },
    scene: { build, view: { theta: 0, phi: 1.45, frame: [[-1.15, 0, -0.4], [1.7, yOf(top) + 0.55, 0.4]] } },
    readouts: [['h', R[0][0]], ['v', R[1][0]], ['e', R[2][0]]],
    read: (s) => ({ h: R[0][s.p + 1], v: R[1][s.p + 1], e: R[2][s.p + 1] }),
    live: (s, t) => {
      const passed = t >= LEAD + fallTime(hm[s.p]);
      return { h: R[0][s.p + 1], v: passed ? R[1][s.p + 1] : '?', e: '?' };
    },
    runLabel: '구슬 놓기',
    duration: () => LEAD + END + 0.6,
    columns: [Q.table.head[0], R[0][0], R[1][0], R[2][0]],
    row: (s) => ({ id: s.p, order: s.p, cells: [points[s.p], R[0][s.p + 1], R[1][s.p + 1], R[2][s.p + 1]] }),
    tips: {
      ready: (s) => (s.p === 0 ? 'O는 구슬을 놓는 곳이에요. 놓는 순간의 속력은 얼마일까요?' : `${points[s.p]} 지점을 지날 때 구슬의 속력은 O보다 얼마나 커질까요?`),
      running: () => '구슬이 고른 고리를 지날 때 측정기에 속력이 떠요.',
      done: () => '값을 「표에 적기」로 남겨요. 운동 에너지와 두 에너지의 합은 직접 계산해 봐요.',
    },
    autoList: points.map((_, p) => ({ p })),
    autoEnd: '네 지점을 모두 적었어요. 지점마다 운동 에너지를 계산해 위치 에너지와 더해 봐요.',
    note: '구슬은 실제보다 느리게 떨어지게 나타내요. 흐린 구슬은 속력을 잰 자리예요.',
    shape: 'tall',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
