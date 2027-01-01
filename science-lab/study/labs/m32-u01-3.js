// 중3 자극과 반응 · 탐구 3 — 떨어지는 자를 보고 잡기(의식적 반응)와 무릎 반사 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 2.4;
// 1 cm가 차지하는 길이, 손가락 높이, 자를 놓는 때와 잡는 때
const U = 0.06, HAND = 1.6, LET = 0.6, CATCH = 1.55;
const RX = -0.85;

export function spec(Q) {
  const head = Q.table.head, row = Q.table.rows[0];
  const idx = [1, 2, 3, 4, 5];
  const cm = (i) => Number(row[i]);

  const build = ({ THREE, mat, glossMat, roundedBoxGeometry, labTable, ruler }) => {
    const g = new THREE.Group();
    g.add(labTable(4.8, 2.0));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const skinM = new THREE.MeshStandardMaterial({ color: 0xeeb995, roughness: 0.55 });
    const nailM = new THREE.MeshStandardMaterial({ color: 0xf6d5c8, roughness: 0.2 });
    const shirtA = mat(0x2456c4, { roughness: 0.75 }), shirtB = mat(0x2f8a5b, { roughness: 0.75 });
    const capsule = (a, b, r, m, parent = g) => {
      const d = b.clone().sub(a), mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, d.length()), 8, 20), m);
      mesh.position.copy(a).addScaledVector(d, 0.5); mesh.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); mesh.castShadow = true; parent.add(mesh); return mesh;
    };

    // 30 cm 자 (0 눈금이 아래)
    const R = ruler({ cm: 30, unit: U, vertical: true, zeroTop: false, width: 0.4 });
    g.add(R);
    const zero = R.userData.yOf ? R.userData.yOf(0) : R.yOf(0);
    const top = (R.userData.yOf ? R.userData.yOf(30) : R.yOf(30)) + 0.04;

    // 손가락은 굽은 관과 둥근 끝으로 만든다
    const finger = (pts, r, parent) => {
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, r, 20, false), skinM); tube.castShadow = true; parent.add(tube);
      for (const end of [pts[0], pts[pts.length - 1]]) { const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 16), skinM); ball.position.copy(end); parent.add(ball); }
      const tip = pts[pts.length - 1];
      const nail = new THREE.Mesh(new THREE.SphereGeometry(r * 0.62, 16, 12), nailM); nail.scale.set(1, 0.7, 0.45); nail.position.set(tip.x, tip.y, tip.z + r * 0.86); parent.add(nail);
    };
    const palm = (x, y, z, sx, sy, sz, parent = g) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), skinM); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = true; parent.add(m); };

    // 자 위를 잡은 짝의 손
    const giver = new THREE.Group(); g.add(giver);
    const gy = HAND + top - zero;
    const gl = new THREE.Group(), gr = new THREE.Group(); giver.add(gl, gr);
    finger([V(RX - 0.34, gy + 0.28, -0.05), V(RX - 0.36, gy + 0.08, 0.05), V(RX - 0.27, gy - 0.06, 0.08)], 0.085, gl);
    finger([V(RX + 0.34, gy + 0.28, -0.05), V(RX + 0.36, gy + 0.08, 0.05), V(RX + 0.27, gy - 0.06, 0.08)], 0.08, gr);
    palm(RX, gy + 0.38, -0.1, 0.46, 0.22, 0.15, giver);
    capsule(V(RX - 0.25, gy + 0.45, -0.15), V(RX - 0.68, gy + 0.56, -0.25), 0.14, skinM, giver);
    capsule(V(RX - 0.72, gy + 0.57, -0.27), V(RX - 1.12, gy + 0.64, -0.38), 0.17, shirtB, giver);

    // 앉은 사람의 엄지와 검지
    const thumb = new THREE.Group(), index = new THREE.Group(); g.add(thumb, index);
    finger([V(RX - 0.38, HAND - 0.42, -0.08), V(RX - 0.52, HAND - 0.14, 0.04), V(RX - 0.29, HAND, 0.09)], 0.105, thumb);
    finger([V(RX + 0.36, HAND - 0.42, -0.08), V(RX + 0.54, HAND - 0.12, 0.04), V(RX + 0.29, HAND + 0.01, 0.09)], 0.095, index);
    palm(RX, HAND - 0.52, -0.16, 0.5, 0.26, 0.17);
    capsule(V(RX, HAND - 0.62, -0.2), V(RX - 0.16, HAND - 1.02, -0.32), 0.17, skinM);
    capsule(V(RX - 0.18, HAND - 1.07, -0.34), V(RX - 0.4, HAND - 1.45, -0.48), 0.22, shirtA);

    // 잡은 곳 표시
    const cv = document.createElement('canvas'); cv.width = 300; cv.height = 130;
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.31), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); tag.position.set(RX - 0.85, HAND + 0.22, 0.2); g.add(tag);
    const mark = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.022, 0.012), new THREE.MeshBasicMaterial({ color: 0xe0261f, toneMapped: false })); mark.position.set(RX - 0.16, HAND, 0.2); g.add(mark);
    let shown = '';
    const label = (v) => {
      if (shown === v) return; shown = v;
      const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 300, 130); c.strokeStyle = '#e0261f'; c.lineWidth = 10; c.strokeRect(5, 5, 290, 120);
      c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 70px "Pretendard Variable", Pretendard, sans-serif'; c.fillText(`${v} cm`, 150, 68); tx.needsUpdate = true;
    };

    // 의자에 걸터앉은 다리
    const wood = new THREE.MeshStandardMaterial({ color: 0xb07a44, roughness: 0.55 });
    const KX = 1.55, KY = 1.32;
    const seat = new THREE.Mesh(roundedBoxGeometry(0.85, 0.12, 0.8, 0.04), wood); seat.position.set(0.82, 1.04, -0.05); seat.castShadow = true; g.add(seat);
    for (const x of [0.48, 1.16]) for (const z of [-0.36, 0.26]) { const l = new THREE.Mesh(roundedBoxGeometry(0.09, 1.0, 0.09, 0.02), wood); l.position.set(x, 0.5, z); l.castShadow = true; g.add(l); }
    const back = new THREE.Mesh(roundedBoxGeometry(0.1, 1.15, 0.8, 0.03), wood); back.position.set(0.4, 1.66, -0.05); back.castShadow = true; g.add(back);
    const shorts = mat(0x34457a, { roughness: 0.8 });
    capsule(V(0.72, 1.3, 0), V(KX - 0.14, KY, 0), 0.19, shorts);
    capsule(V(0.68, 1.35, 0), V(0.66, 2.02, 0), 0.23, mat(0xe8a23a, { roughness: 0.75 }));
    const headM = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 24), skinM); headM.position.set(0.68, 2.47, 0); headM.castShadow = true; g.add(headM);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.235, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.55), mat(0x2a1a12, { roughness: 0.9 })); hair.position.set(0.66, 2.5, 0); hair.rotation.z = 0.35; g.add(hair);
    for (const z of [0.09, -0.02]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), glossMat(0x1b1410)); eye.position.set(0.68 + Math.sqrt(0.22 * 0.22 - z * z - 0.0016), 2.47 + 0.02, z + 0.08); g.add(eye); }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 12), skinM); nose.position.set(0.9, 2.44, 0.06); g.add(nose);
    const shin = new THREE.Group(); shin.position.set(KX, KY, 0); g.add(shin);
    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.175, 28, 20), skinM); shin.add(knee);
    capsule(V(0.02, -0.06, 0), V(0.04, -0.93, 0), 0.125, skinM, shin);
    capsule(V(0.04, -1.0, 0), V(0.3, -1.04, 0), 0.115, mat(0xc2452d, { roughness: 0.5 }), shin);

    // 고무망치
    const hammer = new THREE.Group(); g.add(hammer);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.62, 16), new THREE.MeshStandardMaterial({ color: 0xdfe4ec, metalness: 0.9, roughness: 0.2 })); handle.position.y = 0.31; hammer.add(handle);
    const rubber = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.3, 3), glossMat(0xc2452d, { roughness: 0.6 })); rubber.rotation.z = Math.PI / 2; rubber.castShadow = true; hammer.add(rubber);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.24, 16), glossMat(0x2f3b55)); grip.position.y = 0.55; hammer.add(grip);

    g.userData.set = (state, t, { running, ran }) => {
      const p = ran ? DUR : running ? t : 0;
      const d = cm(state.n);
      const u = clamp((p - LET) / (CATCH - LET));
      const fall = d * u * u;
      R.position.set(RX, HAND - zero - fall * U, 0);
      // 짝은 예고 없이 손을 벌린다
      const open = smooth(LET - 0.04, LET + 0.08, p);
      gl.position.x = -open * 0.18; gr.position.x = open * 0.18;
      const shut = smooth(CATCH - 0.25, CATCH, p);
      thumb.position.x = shut * 0.05; index.position.x = -shut * 0.05;
      const done = p >= CATCH + 0.1;
      mark.visible = tag.visible = done;
      if (done) label(row[state.n]);
      // 무릎 반사
      const e = state.knee == null || !ran ? -1 : t - state.knee;
      const swing = e < 0 ? 0 : smooth(0.05, 0.35, e) * (1 - smooth(0.4, 0.8, e) * 0.55);
      const kick = e < 0 ? 0 : smooth(0.4, 0.62, e) * (1 - smooth(0.95, 1.6, e));
      shin.rotation.z = kick * 0.75;
      // 망치 머리의 끝이 무릎 바로 아래에 닿는다
      const hx = KX + 0.62 - swing * 0.34, hy = KY - 0.28;
      hammer.position.set(hx, hy, 0.06);
      hammer.rotation.z = -0.75 + swing * 0.55;
    };
    return g;
  };
  return {
    aria: '짝이 놓은 30 cm 자를 손가락으로 잡아 떨어진 거리를 읽고, 고무망치로 무릎을 쳐 보는 3D.',
    controls: [{ key: 'n', label: '몇 번째', options: idx.map((i) => [i, `${head[i]}번째`]) }],
    initial: { n: 1, knee: null },
    shape: 'tall',
    scene: { build, view: { theta: 0.02, phi: 1.46, frame: [[-2.05, 0.0, -0.4], [2.35, 4.05, 0.5]] } },
    readouts: [['d', row[0]]],
    read: (s) => ({ d: row[s.n] }),
    live: (s, t) => ({ d: t >= CATCH + 0.1 ? row[s.n] : '?' }),
    runLabel: '자 놓고 잡기',
    duration: () => DUR,
    columns: [head[0], row[0]],
    row: (s) => ({ id: s.n, order: s.n, cells: [head[s.n], row[s.n]] }),
    after: (rows) => (rows.length === idx.length ? `<p class="st-lab-note">다섯 번의 ${head[6]}: ${row[6]} cm</p>` : ''),
    extra: [{ label: '고무망치로 무릎 치기', enabled: (s, f) => f.ran && !f.running, apply: (s, t) => ({ knee: t }), tip: '무릎뼈 바로 아래를 치면 다리가 어떻게 움직이는지 봐요.' }],
    idle: (s) => s.knee != null,
    reset: () => ({ knee: null }),
    tips: {
      ready: (s) => `${head[s.n]}번째예요. 자가 떨어지기 시작하면 몇 cm에서 잡힐까요?`,
      running: () => '짝이 예고 없이 자를 놓아요.',
      done: () => '손가락이 잡은 곳의 눈금을 읽고 「표에 적기」를 눌러요. 무릎도 쳐 봐요.',
    },
    autoList: idx.map((n) => ({ n })),
    autoEnd: '다섯 번을 모두 적었어요. 「고무망치로 무릎 치기」로 두 반응을 견줘 봐요.',
    note: '떨어지는 모습은 느리게 보여 줘요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
