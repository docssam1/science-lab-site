// 중2 동물과 에너지 · 탐구 4 — 호흡 운동 모형의 고무막을 당기고 밀며 풍선 관찰하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, arrowMesh } from './util.js';

const DUR = 3.2;
// 병의 반지름, 고무막 높이
const R0 = 0.66, MEM = 0.82;

export function spec(Q) {
  const head = Q.table.head, rows = Q.table.rows;

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, thickGlass, lathe, fresnel, woodTexture }) => {
    const g = new THREE.Group();
    g.add(labTable(3.2, 2.0));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const chrome = new THREE.MeshStandardMaterial({ color: 0xdfe4ec, metalness: 0.85, roughness: 0.18, envMapIntensity: 1.5 });

    // 바닥을 자른 페트병 (입구가 위)
    const prof = [[R0, MEM], [R0 * 1.02, 1.0], [R0 * 0.97, 1.08], [R0 * 1.02, 1.16], [R0 * 1.02, 1.78], [R0 * 0.92, 2.04], [0.52, 2.2], [0.27, 2.36], [0.22, 2.44], [0.22, 2.58]];
    const bottle = new THREE.Mesh(lathe(prof, 80), thickGlass(0xdcf1ff, 0.13));
    bottle.renderOrder = 6; g.add(bottle);
    const line = new THREE.MeshPhysicalMaterial({ color: 0x8fb8d6, roughness: 0.1, transparent: true, opacity: 0.8, clearcoat: 1 });
    for (const [r, y] of [[R0 * 1.02, 1.0], [R0 * 1.02, 1.16], [R0 * 1.02, 1.78], [0.22, 2.58]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.011, 8, 64), line); t.rotation.x = Math.PI / 2; t.position.y = y; t.renderOrder = 7; g.add(t); }
    // 자른 면을 감싼 테이프
    const tape = new THREE.Mesh(new THREE.CylinderGeometry(R0 + 0.012, R0 + 0.012, 0.09, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2c33d, roughness: 0.45, side: THREE.DoubleSide }));
    tape.position.y = MEM + 0.04; g.add(tape);

    // 고무마개와 Y자 유리관
    const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.2, 0.2, 40), glossMat(0x8b3a2c, { roughness: 0.6 })); stopper.position.y = 2.6; stopper.castShadow = true; g.add(stopper);
    const glassT = new THREE.MeshPhysicalMaterial({ color: 0x9fc9e4, roughness: 0.04, transparent: true, opacity: 0.62, clearcoat: 1, envMapIntensity: 2, depthWrite: false });
    const pipe = (pts, r = 0.055) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 48, r, 18, false), glassT); m.renderOrder = 4; g.add(m); return m; };
    pipe([V(0, 2.98, 0), V(0, 2.5, 0), V(0, 2.02, 0)]);
    pipe([V(0, 2.08, 0), V(-0.18, 1.9, 0), V(-0.29, 1.7, 0), V(-0.3, 1.56, 0)]);
    pipe([V(0, 2.08, 0), V(0.18, 1.9, 0), V(0.29, 1.7, 0), V(0.3, 1.56, 0)]);
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 32), line); mouth.rotation.x = Math.PI / 2; mouth.position.y = 2.98; g.add(mouth);

    // 풍선 두 개 (폐)
    const ballProf = [[0.001, -2.15], [0.42, -2.04], [0.78, -1.78], [0.98, -1.36], [1.0, -0.98], [0.82, -0.58], [0.46, -0.28], [0.2, -0.12], [0.17, 0]].map(([x, y]) => new THREE.Vector2(x, y));
    const skin = fresnel(new THREE.MeshPhysicalMaterial({ color: 0xe8455c, roughness: 0.25, transparent: true, opacity: 0.86, clearcoat: 1, clearcoatRoughness: 0.15, side: THREE.DoubleSide, envMapIntensity: 1.2 }), { edge: 0.12 });
    const balls = [-0.3, 0.3].map((x) => {
      const b = new THREE.Mesh(new THREE.LatheGeometry(ballProf, 48), skin); b.position.set(x, 1.58, 0); b.castShadow = true; b.renderOrder = 3; g.add(b);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.018, 10, 28), glossMat(0xf2c33d)); band.rotation.x = Math.PI / 2; band.position.set(x, 1.57, 0); g.add(band);
      return b;
    });

    // 고무막 (가로막): 가운데가 아래위로 움직인다
    const N = 14;
    const memPts = (d) => Array.from({ length: N + 1 }, (_, k) => { const r = (k / N) * (R0 + 0.005); return new THREE.Vector2(Math.max(0.001, r), MEM + d * (1 - (r / (R0 + 0.005)) ** 2)); });
    const memM = new THREE.MeshPhysicalMaterial({ color: 0x2f9d6a, roughness: 0.4, side: THREE.DoubleSide, transparent: true, opacity: 0.93, clearcoat: 0.6 });
    const mem = new THREE.Mesh(new THREE.LatheGeometry(memPts(0), 72), memM); mem.castShadow = true; mem.renderOrder = 2; g.add(mem);
    const band = new THREE.Mesh(new THREE.TorusGeometry(R0 + 0.022, 0.026, 12, 72), glossMat(0x23303f)); band.rotation.x = Math.PI / 2; band.position.y = MEM; g.add(band);
    const grip = new THREE.Group(); g.add(grip);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 16), glossMat(0x1f6f4b)); stem.position.y = -0.11; grip.add(stem);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 28, 20), glossMat(0xf2c33d)); knob.position.y = -0.24; knob.castShadow = true; grip.add(knob);

    // 병을 받치는 거치대
    const dark = glossMat(0x2f3b55, { roughness: 0.4 });
    const foot = new THREE.Mesh(roundedBoxGeometry(1.9, 0.09, 0.4, 0.03), dark); foot.position.set(0, 0.045, -0.72); foot.castShadow = true; g.add(foot);
    for (const x of [-0.82, 0.82]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.75, 16), chrome); p.position.set(x, 0.92, -0.72); p.castShadow = true; g.add(p); }
    const bar = new THREE.Mesh(roundedBoxGeometry(1.76, 0.07, 0.09, 0.025), chrome); bar.position.set(0, 1.76, -0.72); g.add(bar);
    const holder = new THREE.Mesh(new THREE.TorusGeometry(R0 * 1.02 + 0.03, 0.028, 10, 72), chrome); holder.rotation.x = Math.PI / 2; holder.position.y = 1.76; g.add(holder);

    // 공기의 흐름과 당기고 미는 화살표
    const air = arrowMesh(THREE, 0x2456c4, 0.035); g.add(air);
    const hand = arrowMesh(THREE, 0xe0562a, 0.05); g.add(hand);

    let last = null;
    g.userData.set = (state, t, { running, ran }) => {
      const p = ran ? DUR : running ? t : 0;
      const dir = state.c === 1 ? 1 : -1;
      const k = smooth(0.4, 2.6, p);
      // 당기면 아래로(-), 밀면 위로(+)
      const d = -dir * 0.34 * k;
      if (last !== d) { mem.geometry.dispose(); mem.geometry = new THREE.LatheGeometry(memPts(d), 72); last = d; }
      grip.position.set(0, MEM + d - 0.01, 0);
      const size = 0.17 + dir * k * (dir > 0 ? 0.11 : 0.062);
      balls.forEach((b) => b.scale.set(size, size * (0.78 + size * 0.9), size));
      const show = p > 0.6;
      air.visible = hand.visible = show;
      if (show) {
        const wob = running ? Math.sin(p * 7) * 0.04 : 0;
        const top = 3.42 + wob, low = 3.04 + wob;
        air.set(V(0, dir > 0 ? top : low, 0), V(0, -dir, 0), 0.38);
        const y = MEM + d - 0.22;
        hand.set(V(0.88, dir > 0 ? y + 0.28 : y - 0.14, 0.2), V(0, -dir, 0), 0.42);
      }
    };
    return g;
  };
  return {
    aria: '바닥을 자른 페트병 속에 Y자 유리관과 풍선 두 개가 있는 호흡 운동 모형 3D. 고무막을 당기거나 밀어요.',
    controls: [{ key: 'c', label: '고무막', options: [[1, '당기기'], [2, '밀기']] }],
    initial: { c: 1 },
    scene: { build, view: { theta: 0.12, phi: 1.38, frame: [[-1.1, 0.05, -0.75], [1.15, 3.45, 0.75]] } },
    shape: 'tall',
    readouts: rows.map((r, i) => [`r${i}`, r[0]]),
    read: (s) => Object.fromEntries(rows.map((r, i) => [`r${i}`, r[s.c]])),
    live: () => Object.fromEntries(rows.map((_, i) => [`r${i}`, '?'])),
    runLabel: (s) => (s.c === 1 ? '고무막 아래로 당기기' : '고무막 위로 밀기'),
    duration: () => DUR,
    columns: ['고무막을 움직인 방법', ...rows.map((r) => r[0])],
    row: (s) => ({ id: s.c, order: s.c, cells: [head[s.c], ...rows.map((r) => r[s.c])] }),
    tips: {
      ready: (s) => (s.c === 1 ? '고무막을 아래로 당기면 풍선은 어떻게 될까요?' : '고무막을 위로 밀면 풍선은 어떻게 될까요?'),
      running: () => '풍선의 크기와 유리관으로 드나드는 공기를 잘 봐요.',
      done: () => '병 속 부피와 압력, 풍선이 어떻게 되었는지 「표에 적기」로 남겨요.',
    },
    autoList: [{ c: 1 }, { c: 2 }],
    autoEnd: '두 가지를 모두 적었어요. 어느 쪽이 들숨과 같은지 견줘 봐요.',
    note: '풍선이 변하는 것을 천천히, 크게 보이게 했어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
