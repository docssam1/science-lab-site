// 중2 별과 우주 · 탐구 3 — 풍선에 스티커를 붙이고 부풀리며 스티커 사이 거리 재기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 4.2;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
const R0 = 0.7, CY = 0.62;

export function spec(Q) {
  const pairs = Q.table.head.slice(1);
  const R = Q.table.rows;
  const before = R[0].slice(1).map(Number), after = R[1].slice(1).map(Number);
  // 부풀리면 반지름이 커지는 비(표의 거리 비)
  const SCALE = after[0] / before[0];
  const R1 = R0 * SCALE;
  // 표의 거리(cm)를 풍선 위의 각도로: 가장 먼 거리가 처음 풍선에서 알맞은 각이 되게
  const far = Math.max(...before);
  const angles = before.map((d) => (d / far) * 1.4);
  const radiusAt = (c, t, ran, running) => {
    if (ran) return c ? R1 : R0;
    const a = R0;
    return c ? (running ? a + (R1 - a) * smooth(0.4, 2.6, t) : a) : a;
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(5.2, 3.0));
    const add = (geo, m, x, y, z, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; to.add(o); return o; };
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const iron = glossMat(0x2f3b55);
    const BX = -0.75;
    // 풍선: 아래에 묶는 꼭지와 집게
    const balloonMat = new THREE.MeshPhysicalMaterial({ color: 0xd6458a, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 });
    const balloon = add(new THREE.SphereGeometry(1, 72, 48), balloonMat, BX, CY, 0);
    const neck = add(new THREE.CylinderGeometry(0.05, 0.09, 0.2, 24), balloonMat, BX, 0.1, 0);
    const knot = add(new THREE.TorusGeometry(0.06, 0.03, 10, 24), balloonMat, BX, 0.04, 0); knot.rotation.x = Math.PI / 2;
    // 빨래집게
    const clip = new THREE.Group(); g.add(clip);
    for (const k of [-1, 1]) {
      const arm = add(roundedBoxGeometry(0.5, 0.06, 0.07, 0.02), glossMat(0x2456c4), 0.18, 0.055 * k, 0, clip);
      arm.rotation.z = 0.08 * k;
    }
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.09, 20), mat(0xdfe4ec, { metalness: 0.9, roughness: 0.2 }), 0.15, 0, 0, clip).rotation.x = Math.PI / 2;
    clip.position.set(BX, 0.12, 0.08);
    // 스티커: A를 앞 위쪽에 두고 B·C·D를 각 거리만큼 떨어뜨려 놓는다
    const A = V(-0.6, 0.18, 0.78).normalize();
    const along = (axis, ang) => A.clone().applyAxisAngle(axis.clone().normalize(), ang);
    const axisTo = (x, y) => { const toward = V(x, y, 0.2).normalize(); return A.clone().cross(toward).normalize(); };
    const dirs = [A, along(axisTo(-0.1, -0.9), angles[0]), along(axisTo(0.15, 1.0), angles[1]), along(axisTo(1.0, 0.05), angles[2])];
    const stickers = dirs.map((d, i) => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d');
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const paint = () => { c.clearRect(0, 0, 128, 128); c.fillStyle = '#fff3a8'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.strokeStyle = '#7a5b00'; c.lineWidth = 6; c.stroke(); c.fillStyle = '#1b2340'; c.font = FONT(76); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ABCD'[i], 64, 70); tex.needsUpdate = true; };
      paint(); document.fonts?.load(FONT(76), 'A').then(paint).catch(() => {});
      const geo = new THREE.CircleGeometry(0.125, 40);
      const m = add(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }), 0, 0, 0);
      m.castShadow = false;
      return m;
    });
    // 줄자: A에서 각 스티커까지 풍선 표면을 따라 이은 곡선
    const colors = [0x2456c4, 0x1c8f5a, 0x7b3fb5];
    const tapes = [1, 2, 3].map((i) => {
      const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshPhysicalMaterial({ color: colors[i - 1], roughness: 0.4, clearcoat: 0.6 }));
      m.castShadow = false; g.add(m); return m;
    });
    // 결과 판: 거리 표시
    add(roundedBoxGeometry(1.55, 1.25, 0.12, 0.05), iron, 1.75, 0.86, -0.4);
    add(new THREE.CylinderGeometry(0.28, 0.34, 0.22, 32), iron, 1.75, 0.11, -0.4);
    const bv = document.createElement('canvas'); bv.width = 512; bv.height = 400;
    const bc = bv.getContext('2d'), btex = new THREE.CanvasTexture(bv); btex.colorSpace = THREE.SRGBColorSpace; btex.anisotropy = 8;
    add(new THREE.PlaneGeometry(1.44, 1.125), new THREE.MeshBasicMaterial({ map: btex, toneMapped: false }), 1.75, 0.86, -0.33);
    let bkey = '';
    const paintBoard = (title, vals) => {
      const key = title + vals.join('|'); if (key === bkey) return; bkey = key;
      bc.fillStyle = '#f7f9ff'; bc.fillRect(0, 0, 512, 400);
      bc.textBaseline = 'middle'; bc.textAlign = 'center'; bc.fillStyle = '#56658c'; bc.font = FONT(46); bc.fillText(title, 256, 50);
      vals.forEach((v, i) => {
        const y = 140 + i * 96;
        bc.fillStyle = `#${colors[i].toString(16).padStart(6, '0')}`; bc.fillRect(40, y - 8, 52, 16);
        bc.textAlign = 'left'; bc.fillStyle = '#1b2340'; bc.font = FONT(60); bc.fillText(pairs[i], 120, y);
        bc.textAlign = 'right'; bc.fillText(v, 470, y);
      });
      btex.needsUpdate = true;
    };
    document.fonts?.load(FONT(40), '가A').then(() => { bkey = ''; }).catch(() => {});
    const a = label('고무풍선', { size: 0.19 }); g.add(a);
    const c = label('집게', { size: 0.17 }); c.position.set(BX + 0.75, 0.12, 0.55); g.add(c);
    const d = label('줄자 길이', { size: 0.17 }); d.position.set(1.75, 1.74, -0.4); g.add(d);

    let tkey = '';
    g.userData.set = (state, t, { running, ran }) => {
      const r = radiusAt(state.c, t, ran, running);
      const cy = 0.1 + r;
      balloon.scale.set(r, r, r);
      balloon.position.y = cy;
      const center = V(BX, cy, 0);
      stickers.forEach((s, i) => {
        s.position.copy(center).addScaledVector(dirs[i], r + 0.036);
        s.quaternion.setFromUnitVectors(V(0, 0, 1), dirs[i]);
      });
      const k = ran ? 1 : running ? smooth(state.c ? 2.8 : 0.6, DUR - 0.2, t) : 0;
      const key = `${r.toFixed(3)}|${k.toFixed(3)}`;
      if (key !== tkey) {
        tkey = key;
        tapes.forEach((tape, j) => {
          tape.visible = k > j * 0.25;
          if (!tape.visible) return;
          const prog = Math.min(1, (k - j * 0.25) / 0.5);
          const to = dirs[j + 1], ang = dirs[0].angleTo(to), axis = dirs[0].clone().cross(to).normalize();
          const pts = Array.from({ length: 31 }, (_, n) => center.clone().addScaledVector(dirs[0].clone().applyAxisAngle(axis, (ang * n * prog) / 30), r + 0.01));
          tape.geometry.dispose();
          tape.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.018, 8);
        });
      }
      const done = ran;
      const row = state.c ? after : before;
      paintBoard(state.c ? R[1][0] : R[0][0], pairs.map((_, i) => (done ? R[state.c][i + 1] : running ? '…' : state.c ? R[0][i + 1] : '?')));
      a.position.set(BX - r - 0.15, cy + r * 0.72, 0.2);
    };
    return g;
  };

  return {
    aria: '스티커 네 개를 붙인 고무풍선을 부풀리며 A에서 B, C, D까지 줄자로 거리를 재는 3D 실험.',
    controls: [{ key: 'c', label: '할 일', options: [[0, '처음 재기'], [1, '더 부풀리고 재기']] }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.02, phi: 1.27, frame: [[-2.1, 0, -0.5], [2.65, 2.25, 0.9]] } },
    readouts: pairs.map((p, i) => [`d${i}`, `${p}(cm)`]),
    read: (s) => Object.fromEntries(R[s.c].slice(1).map((v, i) => [`d${i}`, v])),
    live: () => Object.fromEntries(pairs.map((_, i) => [`d${i}`, '재는 중'])),
    runLabel: (s) => (s.c ? '더 부풀리기' : '줄자로 재기'),
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => (s.c ? '풍선을 더 부풀리면 A에서 먼 스티커와 가까운 스티커 중 어느 쪽이 더 많이 멀어질까요?' : '풍선을 조금 부풀려 스티커를 붙였어요. A에서 B, C, D까지의 거리를 재 봐요.'),
      running: (s) => (s.c ? '풍선을 부풀린 뒤 다시 줄자로 재요.' : '풍선 표면을 따라 줄자를 대요.'),
      done: () => '세 거리를 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '처음과 부풀린 뒤를 모두 적었어요. 세 거리가 각각 몇 cm씩 늘었는지 견줘 봐요.',
    note: '풍선의 크기는 표의 거리 비에 맞춰 키웠어요. 라텍스 알레르기가 있으면 다른 풍선을 써요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
