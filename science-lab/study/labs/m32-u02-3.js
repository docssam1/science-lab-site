// 중3 생식과 유전 · 탐구 3 — 고무찰흙 덩어리를 같은 크기로 나누며 난할 흉내 내기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 3.8;
// 처음 덩어리의 반지름, 랩(바깥 막)의 반지름
const R0 = 0.82, WRAP = 1.06;
const CX = -0.55, CY = 1.22;

export function spec(Q) {
  const head = Q.table.head, R = Q.table.rows;
  const idx = [1, 2, 3, 4];
  // 난할 횟수(0~3)
  const times = (i) => i - 1;
  const blank = (v) => v.startsWith('(');

  // 난할 횟수마다 조각의 자리
  const spots = (n) => {
    if (n === 0) return [[0, 0, 0]];
    const ax = 0.38, ay = n === 1 ? 0 : 0.37, az = n === 3 ? 0.34 : 0;
    const out = [];
    for (const x of [-1, 1]) for (const y of n >= 2 ? [-1, 1] : [0]) for (const z of n >= 3 ? [-1, 1] : [0]) out.push([x * (n === 3 ? 0.34 : ax), y * (n === 3 ? 0.34 : ay), z * az]);
    return out;
  };
  const radius = (n) => R0 / Math.cbrt(2 ** n);

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, digitalBalance, fresnel }) => {
    const g = new THREE.Group();
    g.add(labTable(4.6, 2.2));
    const font = (px) => `800 ${px}px "Pretendard Variable", Pretendard, sans-serif`;
    const card = (text, w, h, x, y, z) => {
      const cv = document.createElement('canvas'); cv.width = 400; cv.height = Math.round(400 * h / w);
      const c = cv.getContext('2d'); c.fillStyle = '#fdfdf8'; c.fillRect(0, 0, cv.width, cv.height); c.strokeStyle = '#2f3b55'; c.lineWidth = 8; c.strokeRect(4, 4, cv.width - 8, cv.height - 8);
      c.font = font(cv.height * 0.54); c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cv.width / 2, cv.height / 2 + 2);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); m.position.set(x, y, z); m.rotation.x = -0.4; g.add(m); return m;
    };

    // 접시
    const dish = new THREE.Mesh(new THREE.LatheGeometry([[0.001, 0], [0.95, 0], [1.22, 0.1], [1.26, 0.13], [1.2, 0.13], [0.95, 0.06], [0.001, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)), 72), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide }));
    dish.position.set(CX, 0, 0); dish.receiveShadow = true; dish.castShadow = true; g.add(dish);

    // 고무찰흙: 손자국이 조금 남은 공
    const clay = new THREE.MeshStandardMaterial({ color: 0xe8873a, roughness: 0.82 });
    const ballGeo = new THREE.SphereGeometry(1, 48, 36);
    const p = ballGeo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const s = 1 + 0.012 * Math.sin(v.x * 9 + v.y * 5) * Math.sin(v.z * 8 - v.y * 7); p.setXYZ(i, v.x * s, v.y * s, v.z * s); }
    ballGeo.computeVertexNormals();
    const balls = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(ballGeo, clay); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; });

    // 투명 비닐 랩: 크기는 처음부터 끝까지 같다
    const film = fresnel(new THREE.MeshPhysicalMaterial({ color: 0xe4f3ff, roughness: 0.08, transparent: true, opacity: 0.1, clearcoat: 1, envMapIntensity: 2.4, depthWrite: false }), { edge: 0.6, pow: 2.2 });
    const wrap = new THREE.Mesh(new THREE.SphereGeometry(WRAP, 64, 48), film); wrap.position.set(CX, CY, 0); wrap.renderOrder = 4; g.add(wrap);
    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 20, 1, true), film); knot.position.set(CX, CY + WRAP + 0.08, 0); knot.rotation.x = Math.PI; g.add(knot);

    // 플라스틱 칼
    const knife = new THREE.Group(); g.add(knife);
    const pm = glossMat(0x2456c4, { roughness: 0.3 });
    const blade = new THREE.Mesh(roundedBoxGeometry(1.5, 0.2, 0.035, 0.015), pm); blade.castShadow = true; knife.add(blade);
    const handle = new THREE.Mesh(roundedBoxGeometry(0.55, 0.14, 0.09, 0.04), pm); handle.position.x = 1.0; knife.add(handle);

    // 세포 하나를 올려놓는 저울
    const bal = digitalBalance({ reading: '' }); bal.position.set(1.65, 0, -0.05); g.add(bal);
    const one = new THREE.Mesh(ballGeo, clay); one.castShadow = true; g.add(one);
    const panY = bal.panY;
    card('세포 하나', 0.74, 0.2, 1.65, 0.08, 1.08);
    card('전체 덩어리', 0.9, 0.22, CX, 0.24, 1.22);

    g.userData.set = (state, t, { running, ran }) => {
      const n = times(state.k), q = ran ? DUR : running ? t : 0;
      const cut = smooth(1.0, 1.5, q), move = smooth(1.55, 2.5, q);
      const before = Math.max(0, n - 1);
      const from = spots(before), to = spots(n);
      const per = n === 0 ? 1 : 2;
      balls.forEach((b, k) => {
        const on = k < to.length;
        b.visible = on;
        if (!on) return;
        const parent = from[Math.floor(k / per)] || [0, 0, 0], child = to[k];
        const k2 = n === 0 ? 1 : move;
        const r = n === 0 ? radius(0) : radius(before) + (radius(n) - radius(before)) * smooth(1.4, 2.4, q);
        b.scale.setScalar(r);
        b.position.set(CX + parent[0] + (child[0] - parent[0]) * k2, CY + parent[1] + (child[1] - parent[1]) * k2, parent[2] + (child[2] - parent[2]) * k2);
        // 같은 덩어리에서 나온 두 조각은 자르기 전에는 하나로 보인다
        if (n > 0 && q < 1.25 && k % 2 === 1) b.visible = false;
      });
      knife.visible = n > 0 && q > 0.25 && q < 1.8;
      const down = smooth(0.4, 1.2, q), away = smooth(1.35, 1.75, q);
      const topY = CY + WRAP + 0.5;
      // 자르는 방향은 난할마다 바꾼다
      knife.rotation.set(0, n === 1 ? Math.PI / 2 : 0, 0);
      knife.position.set(CX, topY - down * (WRAP + 0.5) + away * (WRAP + 0.7), 0);
      // 저울
      const w = smooth(2.6, 3.3, q);
      one.visible = q > 2.6;
      one.scale.setScalar(radius(n));
      one.position.set(1.65, panY + radius(n) * 0.97 + (1 - w) * 0.8, -0.05);
      const value = R[1][state.k];
      bal.setReading(w > 0.99 ? (blank(value) ? '? g' : `${value} g`) : '0 g');
    };
    return g;
  };
  return {
    aria: '랩으로 감싼 고무찰흙 덩어리를 같은 크기로 나누어 난할을 흉내 내고, 세포 하나의 크기를 저울에 올려 보는 3D.',
    controls: [{ key: 'k', label: head[0], options: idx.map((i) => [i, `${head[i]}번`]) }],
    initial: { k: 1 },
    scene: { build, view: { theta: 0.3, phi: 1.1, frame: [[-1.95, 0, -0.9], [2.35, 2.55, 1.3]] } },
    readouts: R.map((r, k) => [`r${k}`, r[0]]),
    read: (s) => Object.fromEntries(R.map((r, k) => [`r${k}`, r[s.k]])),
    live: () => Object.fromEntries(R.map((_, k) => [`r${k}`, '?'])),
    runLabel: (s) => (times(s.k) === 0 ? '덩어리 살펴보기' : `${head[s.k]}번 난할하기`),
    duration: () => DUR,
    columns: [head[0], ...R.map((r) => r[0])],
    row: (s) => ({ id: s.k, order: s.k, cells: [head[s.k], ...R.map((r) => r[s.k])] }),
    tips: {
      ready: (s) => (times(s.k) === 0 ? '수정란을 나타내는 덩어리예요. 난할하기 전 모습을 먼저 볼까요?' : `난할을 ${head[s.k]}번 하면 세포 수와 세포 하나의 크기는 어떻게 될까요?`),
      running: () => '덩어리를 같은 크기로 나누고 둥글게 빚어요. 랩의 크기도 봐요.',
      done: (s) => (blank(R[0][s.k]) ? `세포를 세어 ${R[0][s.k]}에 알맞은 수를 생각하고 「표에 적기」를 눌러요.` : '세포 수와 크기를 보고 「표에 적기」를 눌러요.'),
    },
    autoList: idx.map((k) => ({ k })),
    autoEnd: '0번부터 3번까지 모두 적었어요. 세포를 세어 빈칸 (가)~(라)를 채워 봐요.',
    note: '크기를 알아보기 쉽게 크게 만든 모형이에요. 가려진 세포는 돌려서 볼 수 있어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
