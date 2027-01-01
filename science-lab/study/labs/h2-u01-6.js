// 통합과학2 변화와 다양성 · 탐구 6 — 산화 칼슘과 물의 반응열로 물 데우기 장치.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

const DUR = 5.6;

export function spec(Q) {
  const grams = Q.table.head.slice(1).map(Number), R = Q.table.rows;
  const first = R[0].slice(1).map(Number), later = R[1].slice(1).map(Number);
  const tempAt = (i, t) => first[i] + (later[i] - first[i]) * smooth(3.2, 5.2, t);

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, beaker, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(4.2, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const box = (w, h, d, material, x, y, z, to) => part(roundedBoxGeometry(w, h, d, Math.min(w, h, d) * 0.35), material, x, y, z, to);
    const foam = mat(0xf4f3ee, { roughness: 0.95 }), metal = mat(0xc9d2df, { metalness: 0.85, roughness: 0.25 }), dark = glossMat(0x232c45, { roughness: 0.35 });
    const W = 1.7, D = 1.15, H = 0.86;

    // 앞이 트인 스타이로폼 상자
    box(W + 0.24, 0.1, D + 0.24, foam, 0, 0.05, 0);
    box(0.12, H, D + 0.24, foam, -W / 2 - 0.06, 0.1 + H / 2, 0);
    box(0.12, H, D + 0.24, foam, W / 2 + 0.06, 0.1 + H / 2, 0);
    box(W, H, 0.12, foam, 0, 0.1 + H / 2, -D / 2 - 0.06);
    const front = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.1, depthWrite: false });
    part(new THREE.BoxGeometry(W, H * 0.9, 0.03), front, 0, 0.1 + H * 0.45, D / 2 + 0.06);

    // 산화 칼슘 가루(열어 둔 봉투 위)
    part(roundedBoxGeometry(1.35, 0.02, 0.85, 0.008), new THREE.MeshPhysicalMaterial({ color: 0x9fc6e8, roughness: 0.1, transparent: true, opacity: 0.45 }), 0, 0.112, 0);
    const N = 900;
    const lime = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.038, 0), mat(0xd9d5c8, { roughness: 0.85 }), N);
    lime.castShadow = true; lime.frustumCulled = false; g.add(lime);
    const o = new THREE.Object3D();
    let amount = -1, swell = -1;
    const heap = (i, k) => {
      if (amount === i && Math.abs(swell - k) < 0.02) return;
      amount = i; swell = k;
      const ratio = grams[i] / grams[grams.length - 1], n = Math.round(N * ratio), radius = 0.38 + ratio * 0.24, top = 0.12 + ratio * 0.2;
      for (let j = 0; j < N; j++) {
        const a = j * 2.399, r = Math.sqrt(((j * 0.7548776) % 1)), up = (j * 0.5698402) % 1;
        o.position.set(Math.cos(a) * r * radius, 0.14 + up * top * (1 - r * r * 0.8) * (1 + k * 0.25), Math.sin(a) * r * radius * 0.65);
        o.rotation.set(j, j * 1.7, j * 2.3); o.scale.setScalar(j < n ? 0.8 + (j % 4) * 0.15 : 0.0001); o.updateMatrix(); lime.setMatrixAt(j, o.matrix);
      }
      lime.instanceMatrix.needsUpdate = true;
    };

    // 알루미늄 그릇과 데울 물
    const tray = new THREE.Group(); g.add(tray);
    const alu = new THREE.MeshStandardMaterial({ color: 0xd5dbe4, metalness: 0.85, roughness: 0.3 });
    box(1.3, 0.04, 0.8, alu, 0, 0.02, 0, tray);
    for (const x of [-0.65, 0.65]) box(0.035, 0.3, 0.82, alu, x, 0.16, 0, tray);
    box(1.32, 0.3, 0.035, alu, 0, 0.16, -0.4, tray);
    part(new THREE.BoxGeometry(1.32, 0.3, 0.02), new THREE.MeshPhysicalMaterial({ color: 0xdde4ee, metalness: 0.5, roughness: 0.15, transparent: true, opacity: 0.28, depthWrite: false }), 0, 0.16, 0.4, tray);
    part(new THREE.BoxGeometry(1.24, 0.18, 0.74), new THREE.MeshPhysicalMaterial({ color: 0x49a6ea, roughness: 0.05, transparent: true, opacity: 0.55, depthWrite: false }), 0, 0.13, 0, tray);

    // 김 빠지는 구멍이 있는 뚜껑
    const lid = new THREE.Group(); g.add(lid);
    box(W + 0.28, 0.12, D + 0.28, foam, 0, 0.06, 0, lid);
    for (const x of [-0.5, 0.5]) {
      part(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 24), mat(0x4a5064), x, 0.125, 0.15, lid);
      const edge = part(new THREE.TorusGeometry(0.09, 0.02, 8, 28), foam, x, 0.13, 0.15, lid); edge.rotation.x = Math.PI / 2;
    }

    // 물을 붓는 작은 비커
    const jug = new THREE.Group(); g.add(jug);
    const cup = beaker({ r: 0.26, h: 0.55, level: 0.38, tint: 0x49a6ea, opacity: 0.5 }); cup.position.y = -0.55; jug.add(cup);
    const stream = rodMesh(THREE, new THREE.MeshPhysicalMaterial({ color: 0x6fc0f2, roughness: 0.05, transparent: true, opacity: 0.85 }), 0.03); g.add(stream);

    // 디지털 온도계: 시간과 온도
    const cv = document.createElement('canvas'); cv.width = 560; cv.height = 160;
    const cx = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    let shown = '';
    const lcd = (time, temp) => {
      if (`${time}|${temp}` === shown) return;
      shown = `${time}|${temp}`;
      cx.fillStyle = '#c8ead6'; cx.fillRect(0, 0, 560, 160);
      cx.fillStyle = '#0d3b2a'; cx.textBaseline = 'middle';
      cx.font = '800 58px Pretendard, sans-serif'; cx.textAlign = 'left'; cx.fillText(time, 26, 86);
      cx.font = '900 100px Pretendard, sans-serif'; cx.textAlign = 'right'; cx.fillText(temp, 536, 86);
      tex.needsUpdate = true;
    };
    part(new THREE.CylinderGeometry(0.035, 0.035, 2.0, 16), metal, 0, 1.0, -0.95);
    box(1.72, 0.58, 0.16, dark, 0, 2.15, -0.95);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.446), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    face.position.set(0, 2.15, -0.865); g.add(face);
    const probe = rodMesh(THREE, metal, 0.025); g.add(probe);
    const cord = rodMesh(THREE, dark, 0.018); g.add(cord);

    // 김
    const steam = Array.from({ length: 36 }, () => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0, roughness: 1, emissive: 0xbfd0e6, emissiveIntensity: 0.35, depthWrite: false }));
      m.userData.noFrame = true; g.add(m); return m;
    });

    const cao = label('산화 칼슘', { size: 0.17 }); cao.position.set(-0.35, 0.08, 1.0); g.add(cao);
    const wl = label('데울 물', { size: 0.17 }); g.add(wl);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, time = ran ? DUR : running ? t : 0;
      const pourK = smooth(0.1, 0.6, time) * (1 - smooth(1.4, 1.8, time)), poured = smooth(0.6, 1.4, time);
      jug.position.set(-1.65 + 1.0 * pourK, 0.55 + 1.05 * pourK, 0.15);
      jug.rotation.z = -1.5 * pourK;
      cup.setLevel(0.38 - 0.31 * poured);
      stream.visible = pourK > 0.95 && poured > 0.01 && poured < 0.99;
      if (stream.visible) stream.set(V(-0.62, 1.57, 0.15), V(-0.22, 0.3, 0.1));
      heap(i, smooth(1.0, 3.0, time));
      // 물그릇을 상자에 올리고 뚜껑을 덮는다
      const move = smooth(1.7, 2.5, time), arc = Math.sin(move * Math.PI);
      tray.position.set(1.72 * (1 - move), 0.52 * move + arc * 0.9, 0.2 * (1 - move));
      tray.scale.setScalar(0.82 + 0.18 * move);
      const cover = smooth(2.5, 3.2, time);
      lid.position.set(0, 1.5 - (1.5 - 0.96) * cover, -0.35 * (1 - cover));
      lid.rotation.x = 0.35 * (1 - cover);
      lid.visible = true;
      const tip = V(tray.position.x + 0.2, tray.position.y + 0.1, tray.position.z);
      const end = V(tray.position.x + 0.28, Math.max(tray.position.y + 0.9, 1.32), tray.position.z - 0.05);
      probe.set(tip, end); cord.set(end, V(0.5, 1.88, -0.93));
      lcd(ran ? '10분 뒤' : running && time > 3.2 ? `${Math.round(10 * smooth(3.2, 5.2, time))}분` : '처음', `${Math.round(tempAt(i, time))} ℃`);
      const strength = smooth(1.2, 2.2, time) * (grams[i] / grams[grams.length - 1]);
      const clock = ran ? DUR : time;
      steam.forEach((m, j) => {
        const u = (clock * 0.55 + j * 0.277) % 1, side = j % 2 ? 0.5 : -0.5;
        const base = cover > 0.9 ? V(side, 1.1, 0.15) : V(((j % 9) - 4) * 0.13, 0.4, D / 2 - 0.1);
        m.position.set(base.x + Math.sin(j * 5 + u * 4) * 0.14 * u, base.y + u * 0.75, base.z + Math.cos(j * 3) * 0.08 * u);
        m.scale.setScalar(0.5 + u * 1.3);
        m.material.opacity = strength * 0.75 * (1 - u);
        m.visible = m.material.opacity > 0.02 && (j / 36) < 0.25 + strength * 0.75;
      });
      wl.position.set(tray.position.x + (move > 0.5 ? 1.35 : 0), tray.position.y + (move > 0.5 ? 0.1 : 0.55), tray.position.z + (move > 0.5 ? 0.6 : 0.2));
    };
    return g;
  };

  return {
    aria: '스타이로폼 상자 속 산화 칼슘에 물을 붓고 위에 물그릇을 올려 온도가 어떻게 달라지는지 보는 3D.',
    controls: [{ key: 'c', label: Q.table.head[0], options: grams.map((n, i) => [i, `${n} g`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.06, phi: 1.22, frame: [[-2.0, 0, -1.0], [2.5, 2.46, 0.8]] } },
    readouts: [['g', Q.table.head[0]], ['a', R[0][0]], ['b', R[1][0]]],
    read: (s) => ({ g: Q.table.head[s.c + 1], a: R[0][s.c + 1], b: R[1][s.c + 1] }),
    live: (s, t) => ({ g: Q.table.head[s.c + 1], a: R[0][s.c + 1], b: t > 3.2 ? String(Math.round(tempAt(s.c, t))) : '?' }),
    runLabel: '물 붓고 뚜껑 덮기',
    duration: () => DUR,
    columns: [Q.table.head[0], R[0][0], R[1][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [Q.table.head[s.c + 1], R[0][s.c + 1], R[1][s.c + 1]] }),
    tips: {
      ready: (s) => `산화 칼슘 ${grams[s.c]} g을 쓰면 10분 뒤 물은 몇 ℃가 될까요?`,
      running: () => '산화 칼슘에 물을 붓고 그릇을 올린 뒤 뚜껑을 덮어요.',
      done: () => '10분 뒤의 온도를 「표에 적기」로 남겨요.',
    },
    autoList: grams.map((_, i) => ({ c: i })),
    autoEnd: '세 번을 모두 적었어요. 산화 칼슘의 양과 오른 온도를 견줘 봐요.',
    note: '10분을 몇 초로 줄였고, 상자 앞은 속이 보이게 틔웠어요. 실제 실험은 선생님과 함께 해요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
