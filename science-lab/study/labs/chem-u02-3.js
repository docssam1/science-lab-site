// 화학 물질의 구조와 성질 · 탐구 3 — 분자 모형을 만들고 돌려 보며 모양과 결합각 확인하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, swapLabel } from './util.js';

const DUR = 5.4;
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const COLOR = { C: 0x1f2229, H: 0xf4f6fb, N: 0x2f6fe0, O: 0xe0392b, B: 0xf29a9a, F: 0x4cc94f };
const SIZE = { C: 0.3, H: 0.2, N: 0.29, O: 0.28, B: 0.3, F: 0.25 };

export function spec(Q) {
  const R = Q.table.rows, heads = Q.table.head.slice(1);
  const names = heads.map((v) => v.replace(/_\{(\d+)\}/g, (_, d) => [...d].map((c) => SUB[Number(c)]).join('')));
  const angles = R[1].slice(1).map((v) => parseFloat(v));

  // 분자마다 가운데 원자, 둘레 원자, 결합 방향(처음 평면 그림 → 정돈한 입체)
  const rad = (d) => (d * Math.PI) / 180;
  const around = (theta, list) => list.map((p) => [Math.sin(theta) * Math.cos(p), -Math.cos(theta), Math.sin(theta) * Math.sin(p)]);
  const model = (i) => {
    const a = angles[i];
    if (i === 0) {
      return { mid: 'C', out: 'HHHH', flat: [[0, 1, 0], [1, 0, 0], [0, -1, 0], [-1, 0, 0]], real: [[0, 1, 0], ...around(rad(180 - a), [rad(90), rad(210), rad(330)])], lone: [], order: 1 };
    }
    if (i === 1) {
      const theta = Math.asin(Math.sqrt((1 - Math.cos(rad(a))) / 1.5));
      return { mid: 'N', out: 'HHH', flat: [[-1, 0, 0], [0, -1, 0], [1, 0, 0]], real: around(theta, [rad(210), rad(90), rad(330)]), lone: [[0, 1, 0]], order: 1 };
    }
    if (i === 2) {
      const h = rad(a / 2), up = rad(55);
      return { mid: 'O', out: 'HH', flat: [[-1, 0, 0], [1, 0, 0]], real: [[-Math.sin(h), -Math.cos(h), 0], [Math.sin(h), -Math.cos(h), 0]], lone: [[0, Math.cos(up), Math.sin(up)], [0, Math.cos(up), -Math.sin(up)]], order: 1 };
    }
    if (i === 3) {
      const d = [90, 210, 330].map((v) => [Math.cos(rad(v)), Math.sin(rad(v)), 0]);
      return { mid: 'B', out: 'FFF', flat: d, real: d, lone: [], order: 1 };
    }
    return { mid: 'C', out: 'OO', flat: [[-1, 0, 0], [1, 0, 0]], real: [[-1, 0, 0], [1, 0, 0]], lone: [], order: 2 };
  };

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(4.0, 2.2));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const dark = glossMat(0x1d2438, { roughness: 0.3 }), metal = mat(0xc9d2df, { metalness: 0.85, roughness: 0.22 });
    // 모니터
    part(roundedBoxGeometry(3.5, 2.5, 0.12, 0.05), dark, 0, 1.55, -0.86);
    part(roundedBoxGeometry(0.3, 0.4, 0.08, 0.03), metal, 0, 0.2, -0.9);
    part(roundedBoxGeometry(1.1, 0.06, 0.6, 0.02), metal, 0, 0.03, -0.8);
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 720;
    const c = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(3.36, 2.36), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    face.position.set(0, 1.55, -0.795); g.add(face);
    let drawn = -1;
    const screen = (i) => {
      if (drawn === i) return;
      drawn = i;
      c.fillStyle = '#3b518f'; c.fillRect(0, 0, 1024, 720);
      c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 2;
      for (let x = 32; x < 1024; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 720); c.stroke(); }
      for (let y = 40; y < 720; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(1024, y); c.stroke(); }
      c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.font = '900 52px Pretendard, sans-serif'; c.textAlign = 'left'; c.fillText(`분자 모델링  ${names[i]}`, 40, 62);
      const m = model(i), els = [...new Set([m.mid, ...m.out])];
      els.forEach((el, k) => {
        const x = 960 - (els.length - 1 - k) * 96;
        c.beginPath(); c.arc(x, 62, 34, 0, Math.PI * 2); c.fillStyle = `#${COLOR[el].toString(16).padStart(6, '0')}`; c.fill();
        c.fillStyle = el === 'H' || el === 'B' || el === 'F' ? '#14203a' : '#ffffff';
        c.font = '900 40px Pretendard, sans-serif'; c.textAlign = 'center'; c.fillText(el, x, 65);
      });
      tex.needsUpdate = true;
    };

    const mol = new THREE.Group(); mol.position.set(0, 1.38, 0.05); g.add(mol);
    const atomGeo = new THREE.SphereGeometry(1, 48, 36);
    const atomMat = {};
    for (const k of Object.keys(COLOR)) atomMat[k] = new THREE.MeshPhysicalMaterial({ color: COLOR[k], roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12 });
    const atoms = Array.from({ length: 5 }, () => part(atomGeo, atomMat.H, 0, 0, 0, mol));
    const stickMat = mat(0xd5dbe6, { metalness: 0.5, roughness: 0.3 });
    const sticks = Array.from({ length: 4 }, () => [0, 1].map(() => { const s = rodMesh(THREE, stickMat, 0.055); mol.add(s); return s; }));
    const arcMat = mat(0xffd23f, { emissive: 0xffb300, emissiveIntensity: 0.7 });
    let arcFor = -1;
    const arc = new THREE.Mesh(new THREE.BufferGeometry(), arcMat); mol.add(arc);
    const angle = swapLabel(THREE, label, { size: 0.22 }); mol.add(angle);
    // 비공유 전자쌍
    const cloud = new THREE.MeshPhysicalMaterial({ color: 0xffe27a, emissive: 0xc99800, emissiveIntensity: 0.35, roughness: 0.4, transparent: true, opacity: 0.5, depthWrite: false });
    const dot = mat(0xffffff, { emissive: 0xfff3b0, emissiveIntensity: 1 });
    const pairs = [0, 1].map(() => {
      const p = new THREE.Group(); mol.add(p);
      const lobe = part(atomGeo, cloud, 0, 0.5, 0, p); lobe.scale.set(0.24, 0.34, 0.24); lobe.renderOrder = 6;
      for (const x of [-0.08, 0.08]) { const d = part(atomGeo, dot, x, 0.62, 0, p); d.scale.setScalar(0.05); }
      return p;
    });
    const scatter = [[-1.15, 0.55, 0.3], [1.2, 0.5, 0.1], [-1.25, -0.75, 0.2], [1.1, -0.8, 0.3], [0.15, 0.85, -0.2]];
    const L = 0.86, Y = V(0, 1, 0);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, m = model(i), n = m.out.length, time = ran ? DUR : running ? t : 0;
      const join = smooth(0.1, 1.3, time), relax = smooth(1.6, 2.6, time), spin = smooth(2.8, 4.8, time);
      screen(i);
      atoms.forEach((a, k) => {
        const el = k === 0 ? m.mid : m.out[k - 1];
        a.visible = k <= n;
        if (k > n) return;
        a.material = atomMat[el]; a.scale.setScalar(SIZE[el]);
      });
      const dirs = m.flat.map((f, k) => V(...f).lerp(V(...m.real[k]), relax).normalize());
      const home = [V(0, 0, 0), ...dirs.map((d) => d.clone().multiplyScalar(L))];
      home.forEach((p, k) => atoms[k].position.copy(V(...scatter[(k + 4) % 5]).lerp(p, join)));
      sticks.forEach((pair, k) => pair.forEach((s, j) => {
        const on = k < n && join > 0.98 && j < m.order;
        s.visible = on;
        if (!on) return;
        const side = m.order === 2 ? V(0, j ? 0.09 : -0.09, 0) : V(0, 0, 0);
        s.set(side, home[k + 1].clone().add(side));
      }));
      // 평면인지 입체인지 보이도록 한 바퀴 돌린 뒤 비스듬히 둔다
      const sway = ran ? Math.sin(Math.max(0, t - DUR) * 0.6) * 0.45 : 0;
      const flatness = i >= 3 ? 0.42 : 0.28;
      mol.rotation.set(0.12 * relax, spin * (Math.PI * 2 + flatness) + sway, 0);
      // 결합각 호: 두 결합 사이를 따라 그린다
      const ready = ran || time > 4.9;
      arc.visible = ready;
      angle.visible = ready;
      if (ready) {
        // 앞에서 잘 보이는 두 결합을 고른다
        const [p, q] = [[0, 1], [0, 1], [0, 1], [2, 0], [0, 1]][i];
        const u = dirs[p], w = dirs[q];
        if (arcFor !== i) {
          arcFor = i;
          const full = (angles[i] * Math.PI) / 180;
          const axis = V().crossVectors(u, w);
          if (axis.lengthSq() < 1e-4) axis.set(0, 0, 1);
          axis.normalize();
          const pts = Array.from({ length: 31 }, (_, k) => u.clone().applyAxisAngle(axis, (full * k) / 30).multiplyScalar(0.5));
          arc.geometry.dispose();
          arc.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.026, 8);
          angle.position.copy(pts[15]).multiplyScalar(2.05);
          if (i === 4) angle.position.set(0, -0.62, 0);
        }
        angle.set(R[1][i + 1]);
      }
      pairs.forEach((p, k) => {
        const d = m.lone[k];
        p.visible = !!state.lone && ran && !!d;
        if (d) p.quaternion.setFromUnitVectors(Y, V(...d).normalize());
      });
    };
    return g;
  };

  return {
    aria: '분자 모델링 화면에서 원자를 연결해 분자 모형을 만들고 돌려 보며 모양과 결합각을 확인하는 3D.',
    controls: [{ key: 'c', label: Q.table.head[0], options: names.map((n, i) => [i, n]) }],
    initial: { c: 0, lone: false },
    scene: { build, view: { theta: 0, phi: 1.42, frame: [[-1.8, 0, -0.9], [1.8, 2.82, 0.6]] } },
    readouts: [['s', R[0][0]], ['a', R[1][0]]],
    read: (s) => ({ s: R[0][s.c + 1], a: R[1][s.c + 1] }),
    live: () => ({ s: '?', a: '?' }),
    idle: () => true,
    runLabel: '원자 연결하고 구조 정돈하기',
    duration: () => DUR,
    columns: [Q.table.head[0], R[0][0], R[1][0]],
    freeCells: [0],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], R[0][s.c + 1], R[1][s.c + 1]] }),
    extra: [{ label: '비공유 전자쌍 보기', enabled: (s, { ran }) => ran && !s.lone, apply: () => ({ lone: true }), tip: '가운데 원자에 노란 전자쌍이 있는지 살펴봐요. 없는 분자도 있어요.' }],
    reset: () => ({ lone: false }),
    tips: {
      ready: (s) => `${names[s.c]} 분자는 어떤 모양일지 전자쌍 무리를 세어 예측해 봐요.`,
      running: () => '평면 그림처럼 이은 뒤 구조를 정돈하고 돌려 봐요.',
      done: () => '모양과 결합각을 「표에 적기」로 남겨요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '다섯 분자를 모두 적었어요. 결합각이 큰 순서를 매겨 봐요.',
    note: '모형의 원자 크기와 결합 길이는 보기 좋게 맞춘 것이고, 결합각만 표의 값대로예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
