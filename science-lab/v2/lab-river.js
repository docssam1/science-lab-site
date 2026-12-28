// 4-2 Ⅱ 생물과 환경 「강물이 더러워지면 사는 동물이 달라질까요?」
// 산골짜기, 마을 앞, 하수가 흘러드는 곳. 뜰채를 손가락으로 끌어 강물에 넣으면 흰 관찰 접시에 그곳의 동물이 담긴다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { addCss, fontReady, mover, smooth, screenXY } from './lab-s4212-common.js';

const SPOTS = [
  { id: 'up', name: '산골짜기', x: -1.68, water: '맑고 냄새가 없어요', tray: [0x9fdcee, 0.22], found: ['crayfish', 'minnow', 'snail', 'mayfly'] },
  { id: 'town', name: '마을 앞', x: 0, water: '조금 흐려요', tray: [0xa9c4a4, 0.4], found: ['chub', 'snail', 'dragonfly'] },
  { id: 'sewer', name: '하수 옆', x: 1.68, water: '흐리고 냄새가 나요', tray: [0x8d8262, 0.55], found: ['tubifex', 'midge'] },
];
const NAMES = { crayfish: '가재', minnow: '버들치', snail: '다슬기', mayfly: '하루살이 애벌레', chub: '피라미', dragonfly: '잠자리 애벌레', tubifex: '실지렁이', midge: '깔따구 애벌레' };
const PLACES = { 4: [[-1.15, 0.92], [1.15, 0.92], [-1.15, 2.42], [1.15, 2.42]], 3: [[-1.15, 0.92], [1.15, 0.92], [0, 2.42]], 2: [[-1.1, 1.6], [1.1, 1.6]] };
const RZ = -2.15, REST = [1.55, 0.14, -0.42];

export async function mountRiver(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'river', aria: '산골짜기, 마을 앞, 하수 옆으로 흐르는 강과 뜰채, 흰 관찰 접시. 뜰채를 강물로 끌어 동물을 떠요.',
    steps: ['예상하기', '뜨기', '비교하기'],
    choices: '<button type="button" class="btn" data-guess="up" aria-pressed="false">산골짜기</button><button type="button" class="btn" data-guess="town" aria-pressed="false">마을 앞</button><button type="button" class="btn" data-guess="sewer" aria-pressed="false">하수 옆</button>',
    cells: [['spot', '뜬 곳'], ['water', '물의 모습'], ['count', '살펴본 곳']],
    buttons: '<button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['장소', '물', '찾은 생물'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s42-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [LAND, ECO] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-s42-u02.js'), fontReady('산골짜기마을앞하수옆')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 6.6, 8.1, { z: 0, color: 0xd9c29a });
  const M = (color, o) => P.matte(color, o);
  const ell = (p, x, y, z, a, b, c, m) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), m); o.position.set(x, y, z); o.scale.set(a, b, c); p.add(o); return o; };
  const slab = (w, h, d, x, y, z, m, parent = world) => { const o = new THREE.Mesh(KIT.roundedBoxGeometry(w, h, d, 0.05, 2), m); o.position.set(x, y, z); parent.add(o); shadows(o); return o; };
  let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ── 강
  const river = new THREE.Group(); world.add(river);
  slab(5.3, 0.36, 0.85, 0, 0.16, -3.25, M(0x86ad58), river);
  slab(5.3, 0.3, 0.42, 0, 0.13, -1.3, M(0x93b862), river);
  const bedCols = [0xc9bda0, 0x9e9274, 0x6e6450];
  SPOTS.forEach((s, i) => { slab(1.72, 0.07, 1.36, (i - 1) * 1.7, 0.02, RZ, M(bedCols[i]), river); });
  const stones = [0xbab3a4, 0x8f897e, 0xd8cdb4, 0xa59a86];
  for (let i = 0; i < 60; i++) { const x = -2.45 + 3.6 * rnd() * rnd() ** 0.3, z = RZ - 0.55 + 1.1 * rnd(), r = 0.04 + 0.07 * rnd(); ell(river, x, 0.07, z, r * 1.3, r * 0.6, r, M(stones[i % 4])); }
  // 물: 왼쪽은 맑고 오른쪽은 흐리다(꼭짓점마다 색과 비침)
  {
    const g = new THREE.PlaneGeometry(5.12, 1.36, 90, 24); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, c = new Float32Array(p.count * 4), a = new THREE.Color(0x58c4e4), b = new THREE.Color(0x87ab8c), d = new THREE.Color(0x6d6142), col = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), u = smooth(clamp((x + 1.1) / 0.5, 0, 1)), v = smooth(clamp((x - 0.6) / 0.5, 0, 1));
      col.copy(a).lerp(b, u).lerp(d, v);
      c.set([col.r, col.g, col.b, 0.4 + 0.22 * u + 0.3 * v], i * 4);
      p.setY(i, 0.012 * Math.sin(x * 9 + p.getZ(i) * 5) * Math.sin(p.getZ(i) * 11));
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 4)); g.computeVertexNormals();
    const water = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, roughness: 0.08, metalness: 0.05, depthWrite: false }));
    water.position.set(0, 0.19, RZ); water.userData.noShadow = true; river.add(water);
  }
  // 산골짜기: 바위와 나무 / 마을 앞: 집 / 하수 옆: 하수관, 거품, 쓰레기
  for (const [x, z, s] of [[-2.35, -2.55, 0.26], [-1.15, -1.72, 0.17], [-2.1, -1.55, 0.13]]) shadows(LAND.boulder(river, x, 0.16, z, s, 0x9c968b, false));
  LAND.tree(river, -2.25, 0.32, -3.25, 0.82, 1); LAND.tree(river, -1.72, 0.32, -3.45, 0.66, 1); LAND.tree(river, -1.1, 0.32, -3.3, 0.55, 0);
  LAND.house(river, -0.35, 0.34, -3.3, 0.56, { turn: 0.25 }); LAND.house(river, 0.42, 0.34, -3.35, 0.5, { turn: -0.2, roof: 0x3f6f9e });
  const pipe = new THREE.Group(); pipe.position.set(2.05, 0.46, -2.98); river.add(pipe);
  ECO.drain(pipe, 0, 0, 0, { len: 0.55, r: 0.17 });
  P.tube(pipe, [[0, -0.05, 0.3], [0, -0.1, 0.46], [0, -0.26, 0.58]], 0.085, new THREE.MeshStandardMaterial({ color: 0x6b5c3a, roughness: 0.2, transparent: true, opacity: 0.85 }));
  for (let i = 0; i < 26; i++) { const x = 1.2 + 1.25 * rnd(), z = RZ - 0.5 + 1.0 * rnd(), r = 0.025 + 0.05 * rnd(); ell(river, x, 0.2, z, r, r * 0.45, r, M(0xddd8c4)); }
  ECO.bottleTrash(river, 2.28, 0.24, -1.75, 0.55, { turn: 0.8 });
  shadows(river);
  const labels = SPOTS.map((s, i) => { const l = KIT.label(s.name, { size: 0.26 }); l.position.set(s.x * 1.12, i === 1 ? 1.85 : 1.15, -3.35); world.add(l); return l; });
  const rings = SPOTS.map((s) => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.035, 10, 64), new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false }));
    r.rotation.x = -Math.PI / 2; r.position.set(s.x, 0.25, RZ); r.visible = false; r.userData.noFrame = true; world.add(r); return r;
  });

  // ── 관찰 접시
  const white = M(0xf7f5ee, { roughness: 0.35 }), rim = M(0x3f6db3, { roughness: 0.4 });
  slab(4.7, 0.07, 3.1, 0, 0.035, 1.7, white);
  for (const [w, d, x, z] of [[4.86, 0.09, 0, 0.14], [4.86, 0.09, 0, 3.26], [0.09, 3.1, -2.38, 1.7], [0.09, 3.1, 2.38, 1.7]]) { slab(w, 0.24, d, x, 0.12, z, white); slab(w + 0.01, 0.035, d + 0.02, x, 0.255, z, rim); }
  const trayWater = new THREE.Mesh(new THREE.PlaneGeometry(4.66, 3.05), new THREE.MeshStandardMaterial({ color: 0x9fdcee, transparent: true, opacity: 0, roughness: 0.05, depthWrite: false }));
  trayWater.rotation.x = -Math.PI / 2; trayWater.position.set(0, 0.09, 1.7); trayWater.userData.noShadow = true; world.add(trayWater);
  const emptyTag = KIT.label('관찰 접시', { size: 0.32 }); emptyTag.position.set(0, 0.3, 1.7); world.add(emptyTag);

  // ── 동물 모형 (머리가 +x, 길이 약 1.3)
  const eye = M(0x14171b, { roughness: 0.15 });
  const legs = (g, list, r, m) => { for (const s of [-1, 1]) for (const pts of list) P.tube(g, pts.map(([x, y, z]) => [x, y, z * s]), r, m); };
  function crayfish(g) {
    const body = M(0x9c4128, { roughness: 0.45 }), pale = M(0xc0663f, { roughness: 0.5 });
    ell(g, 0.08, 0.15, 0, 0.26, 0.13, 0.155, body); ell(g, 0.33, 0.14, 0, 0.13, 0.08, 0.09, body);
    for (let i = 0; i < 5; i++) ell(g, -0.19 - i * 0.085, 0.13 - i * 0.008, 0, 0.075, 0.095 - i * 0.008, 0.135 - i * 0.011, i % 2 ? pale : body);
    for (const [z, a] of [[-0.1, 0.55], [0, 0], [0.1, -0.55]]) { const f = ell(g, -0.63, 0.08, z, 0.11, 0.022, 0.065, body); f.rotation.y = a; }
    for (const s of [-1, 1]) {
      P.tube(g, [[0.24, 0.13, 0.1 * s], [0.35, 0.14, 0.33 * s], [0.52, 0.12, 0.34 * s]], 0.042, body);
      ell(g, 0.62, 0.12, 0.31 * s, 0.15, 0.065, 0.1, body).rotation.y = 0.35 * s;
      for (const [dz, a] of [[-0.055, 0.12], [0.055, -0.12]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.2, 12), pale); c.position.set(0.82, 0.12, (0.25 + dz) * s); c.rotation.set(0, a * s, -Math.PI / 2); g.add(c); }
      P.tube(g, [[0.4, 0.18, 0.04 * s], [0.7, 0.28, 0.16 * s], [0.82, 0.16, 0.5 * s]], 0.009, pale);
      ell(g, 0.41, 0.19, 0.06 * s, 0.028, 0.028, 0.028, eye);
    }
    legs(g, [0, 1, 2, 3].map((i) => { const x = 0.2 - i * 0.11; return [[x, 0.1, 0.11], [x - 0.02 - i * 0.02, 0.17, 0.29], [x - 0.07 - i * 0.04, 0.02, 0.38]]; }), 0.018, pale);
  }
  function fish(g, { back, belly, spot, bar, fin, deep = 0.19 }) {
    const L = 0.6, geo = new THREE.SphereGeometry(1, 56, 36), p = geo.attributes.position, col = new Float32Array(p.count * 3);
    const cb = new THREE.Color(back), cl = new THREE.Color(belly), cs = new THREE.Color(spot), cbar = bar ? new THREE.Color(bar) : null, c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), taper = x < 0 ? 1 - 0.68 * Math.pow(-x, 1.6) : 1 - 0.12 * x * x;
      p.setXYZ(i, x * L, y * deep * taper, z * deep * 0.56 * taper);
      c.copy(cl).lerp(cb, smooth(clamp((y + 0.15) / 0.55, 0, 1)));
      const n = Math.sin(x * 41 + y * 17) * Math.sin(y * 29 - x * 13 + z * 11);
      if (spot && n > 0.55 && y > -0.25) c.lerp(cs, 0.8);
      if (cbar && x > -0.7 && x < 0.5 && y < 0.35 && Math.sin(x * 22) > 0.35) c.lerp(cbar, 0.75);
      if (Math.abs(y - 0.05) < 0.07 && !cbar) c.lerp(cs, 0.55);
      col.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
    const body = new THREE.Group(); body.position.y = 0.16; body.rotation.x = -1.02; g.add(body);
    body.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.18 })));
    const fm = M(fin, { side: THREE.DoubleSide, transparent: true, opacity: 0.88 });
    const shape = (pts) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); for (const q of pts.slice(1)) s.lineTo(...q); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), fm); body.add(m); return m; };
    shape([[-L * 0.86, 0.035], [-L * 1.32, 0.16], [-L * 1.17, 0], [-L * 1.32, -0.16], [-L * 0.86, -0.035]]);
    shape([[0.06, deep * 0.93], [-0.12, deep + 0.13], [-0.2, deep * 0.78]]);
    shape([[-0.06, -deep * 0.9], [-0.23, -deep - 0.08], [-0.26, -deep * 0.66]]);
    for (const s of [-1, 1]) {
      ell(body, L * 0.7, 0.035, s * deep * 0.4, 0.045, 0.045, 0.025, M(0xf6f2e2)); ell(body, L * 0.71, 0.035, s * deep * 0.425, 0.026, 0.026, 0.018, eye);
      const pf = shape([[0.2, -0.07], [0.02, -0.17], [0.05, -0.06]]); pf.position.z = s * deep * 0.57;
    }
  }
  function snail(g) {
    const shell = M(0x4a3b28, { roughness: 0.5 }), foot = M(0x8d8674, { roughness: 0.7 });
    for (const [x, z, a, k] of [[-0.12, -0.2, 0.25, 1], [0.2, 0.17, -0.5, 0.86], [-0.3, 0.22, 2.6, 0.72]]) {
      const one = new THREE.Group(); one.position.set(x, 0, z); one.rotation.y = a; one.scale.setScalar(k); g.add(one);
      const geo = new THREE.CylinderGeometry(1, 1, 1, 48, 90, false), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const t = p.getY(i) + 0.5, px = p.getX(i), pz = p.getZ(i), len = Math.hypot(px, pz), ang = Math.atan2(pz, px);
        const phase = (t * 7 + ang / (Math.PI * 2)) % 1, R = (0.02 + 0.135 * Math.pow(1 - t, 0.8)) * (0.86 + 0.2 * Math.sin(Math.PI * phase)) * (len > 0.5 ? 1 : len * 2);
        p.setXYZ(i, len ? (px / len) * R : 0, t * 0.68, len ? (pz / len) * R : 0);
      }
      geo.computeVertexNormals();
      const s = new THREE.Mesh(geo, shell); s.rotation.z = Math.PI / 2; s.position.set(0.26, 0.135, 0); one.add(s);
      ell(one, 0.33, 0.05, 0, 0.17, 0.05, 0.1, foot);
      for (const k2 of [-1, 1]) P.tube(one, [[0.45, 0.07, 0.04 * k2], [0.55, 0.09, 0.07 * k2], [0.61, 0.08, 0.12 * k2]], 0.012, foot);
    }
  }
  function mayfly(g) {
    const body = M(0x87693a, { roughness: 0.55 }), dark = M(0x5d4526), gill = M(0xc9b27c, { side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
    ell(g, 0.37, 0.1, 0, 0.13, 0.065, 0.16, body); ell(g, 0.17, 0.11, 0, 0.14, 0.08, 0.13, dark);
    for (let i = 0; i < 7; i++) {
      const x = 0.02 - i * 0.075, w = 0.11 - i * 0.008;
      ell(g, x, 0.09, 0, 0.052, 0.052 - i * 0.003, w, i % 2 ? body : dark);
      if (i < 6) for (const s of [-1, 1]) { const f = ell(g, x - 0.02, 0.08, s * (w + 0.055), 0.028, 0.008, 0.07, gill); f.rotation.y = s * 0.55; }
    }
    for (const a of [-0.3, 0, 0.3]) P.tube(g, [[-0.48, 0.09, a * 0.1], [-0.68, 0.08, a * 0.4], [-0.9, 0.05, a * 0.9]], 0.011, body);
    for (const s of [-1, 1]) { ell(g, 0.43, 0.15, 0.11 * s, 0.035, 0.035, 0.035, eye); P.tube(g, [[0.48, 0.12, 0.05 * s], [0.62, 0.14, 0.12 * s], [0.72, 0.1, 0.22 * s]], 0.008, dark); }
    legs(g, [[[0.3, 0.08, 0.12], [0.43, 0.14, 0.33], [0.55, 0.02, 0.42]], [[0.18, 0.08, 0.11], [0.17, 0.15, 0.37], [0.12, 0.02, 0.49]], [[0.08, 0.08, 0.1], [-0.08, 0.14, 0.33], [-0.24, 0.02, 0.45]]], 0.022, body);
  }
  function dragonfly(g) {
    const body = M(0x6b6a34, { roughness: 0.55 }), dark = M(0x4a4722), band = M(0x8d8a48);
    ell(g, 0.4, 0.14, 0, 0.13, 0.11, 0.2, body); ell(g, 0.19, 0.15, 0, 0.16, 0.12, 0.16, dark);
    for (let i = 0; i < 6; i++) ell(g, -0.03 - i * 0.082, 0.13 - i * 0.006, 0, 0.075, 0.09 - i * 0.008, 0.2 - Math.abs(i - 1.6) * 0.026, i % 2 ? body : band);
    for (const a of [-0.3, 0, 0.3]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.17, 10), dark); c.position.set(-0.56, 0.1, a * 0.14); c.rotation.set(0, a, Math.PI / 2); g.add(c); }
    for (const s of [-1, 1]) {
      ell(g, 0.45, 0.2, 0.15 * s, 0.075, 0.07, 0.075, M(0x2c3322, { roughness: 0.18 }));
      const w = ell(g, 0.0, 0.235, 0.075 * s, 0.17, 0.018, 0.06, dark); w.rotation.y = -0.22 * s;
      P.tube(g, [[0.5, 0.15, 0.05 * s], [0.62, 0.17, 0.09 * s], [0.68, 0.14, 0.17 * s]], 0.01, dark);
    }
    legs(g, [[[0.32, 0.11, 0.13], [0.5, 0.2, 0.36], [0.66, 0.02, 0.43]], [[0.18, 0.11, 0.13], [0.22, 0.22, 0.44], [0.12, 0.02, 0.58]], [[0.08, 0.11, 0.12], [-0.17, 0.21, 0.43], [-0.4, 0.02, 0.54]]], 0.028, body);
  }
  function tubifex(g) {
    const red = M(0xd4636a, { roughness: 0.45 }), red2 = M(0xc24a57, { roughness: 0.45 });
    ell(g, -0.05, 0.02, 0, 0.34, 0.07, 0.24, M(0x54462f));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + rnd() * 0.3, len = 0.34 + 0.3 * rnd(), pts = [[0.06 * Math.cos(a) - 0.05, 0.06, 0.05 * Math.sin(a)]];
      for (let k = 1; k <= 4; k++) { const r = 0.07 + (len * k) / 4, w = 0.085 * Math.sin(k * 2.2 + i); pts.push([Math.cos(a) * r - Math.sin(a) * w - 0.05, 0.07 - 0.008 * k, (Math.sin(a) * r + Math.cos(a) * w) * 0.72]); }
      P.tube(g, pts, 0.017, i % 2 ? red : red2);
    }
  }
  function midge(g) {
    const red = M(0xd8252f, { roughness: 0.3 }), head = M(0x5a2118);
    for (const [z, a, k, ph] of [[-0.2, 0.12, 1, 0], [0.16, -0.22, 0.92, 2.2], [0.02, 2.8, 0.7, 4]]) {
      const one = new THREE.Group(); one.position.set(a > 1 ? -0.2 : 0.02, 0, z * 1.3); one.rotation.y = a; one.scale.setScalar(k); g.add(one);
      for (let i = 0; i <= 40; i++) { const t = i / 40, x = -0.52 + t * 1.04, q = 0.13 * Math.sin(t * 5.4 + ph), r = 0.052 * (0.62 + 0.38 * Math.sin(Math.PI * Math.min(0.98, t * 0.9 + 0.05))) * (i % 4 === 0 ? 0.8 : 1); ell(one, x, 0.07, q, r, r, r, red); }
      ell(one, 0.55, 0.07, 0.13 * Math.sin(5.4 + ph), 0.05, 0.043, 0.043, head);
    }
  }
  const MAKE = {
    crayfish, snail, mayfly, dragonfly, tubifex, midge,
    minnow: (g) => fish(g, { back: 0x6b6a2e, belly: 0xe9e2c4, spot: 0x3a3418, fin: 0xb9a45c }),
    chub: (g) => fish(g, { back: 0x3c7f8c, belly: 0xeef2f4, spot: 0, bar: 0x3f8fb8, fin: 0xe08a62, deep: 0.17 }),
  };

  // ── 뜰채
  const net = new THREE.Group(); world.add(net);
  {
    const metal = P.metal ? P.metal(0x9aa6b4, { roughness: 0.35 }) : M(0x9aa6b4);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.045, 14, 56), metal); hoop.rotation.x = Math.PI / 2; net.add(hoop);
    const bag = new THREE.ConeGeometry(0.39, 0.42, 22, 6, true); bag.rotateX(Math.PI);
    const mesh = new THREE.Mesh(bag, new THREE.MeshBasicMaterial({ color: 0x2f4f6a, wireframe: true, transparent: true, opacity: 0.75 })); mesh.position.y = -0.21; net.add(mesh);
    const soft = new THREE.Mesh(bag.clone(), new THREE.MeshStandardMaterial({ color: 0xdbe6ee, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); soft.position.y = -0.21; net.add(soft);
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.15, 20), M(0xb9874f)); stick.rotation.z = Math.PI / 2; stick.position.x = 0.99; stick.castShadow = true; net.add(stick);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.36, 20), M(0x2f6fbf)); grip.rotation.z = Math.PI / 2; grip.position.x = 1.45; net.add(grip);
  }
  const grab = proxy(THREE, net, 2.35, 0.8, 1.0, 0.55, 0, 0);
  const restAt = new THREE.Vector3(...REST);
  net.position.copy(restAt);
  const splash = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.03, 10, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
  splash.rotation.x = -Math.PI / 2; splash.userData.noFrame = true; world.add(splash);

  let guess = null, busy = false, shown = [], clock = 0;
  const seen = new Set();
  const press = () => el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.guess === guess)));
  function clearTray() {
    for (const s of shown) { s.g.removeFromParent(); s.tag.removeFromParent(); s.g.traverse((o) => o.geometry?.dispose()); }
    shown = []; trayWater.material.opacity = 0; emptyTag.visible = true;
  }
  function fillTray(s) {
    clearTray(); emptyTag.visible = false; trayWater.material.color.setHex(s.tray[0]); trayWater.material.opacity = s.tray[1] * 0.75;
    const at = PLACES[s.found.length];
    s.found.forEach((id, i) => {
      const g = new THREE.Group(), body = new THREE.Group(); g.add(body); MAKE[id](body); shadows(g); world.add(g);
      const [x, z] = at[i]; g.position.set(x, 0.1, z); g.scale.setScalar(s.found.length === 2 ? 1.3 : 1.1);
      const tag = KIT.label(NAMES[id], { size: 0.3 }); tag.position.set(x, 0.16, z + (s.found.length === 2 ? 1.02 : 0.63)); tag.visible = false; world.add(tag);
      shown.push({ g, body, tag, id, ph: i * 2.1 });
      move.add(0.45, (u) => { const k = smooth(u); g.position.set(x * k, 1.1 + (0.1 - 1.1) * k, 1.7 + (z - 1.7) * k); }, () => { tag.visible = true; });
    });
  }
  const nextSpot = () => SPOTS.find((s) => !seen.has(s.id));
  function guideNext() {
    const s = nextSpot(); if (!s) return hint(null);
    hint({ from: () => net, to: () => new THREE.Vector3(s.x, 0.4, RZ), label: seen.size ? '다른 곳도 떠 봐요' : '뜰채를 강물로 끌어요', far: seen.size ? 0.45 : 0.75 });
  }
  function scoop(s) {
    busy = true; hint(null); el.dataset.state = 'scoop'; tip(`${s.name}에서 뜨는 중…`);
    const from = net.position.clone(), over = new THREE.Vector3(s.x, 0.8, RZ);
    move.add(0.25, (u) => net.position.lerpVectors(from, over, smooth(u)), () => {
      splash.position.set(s.x, 0.22, RZ);
      move.add(0.7, (u) => {
        net.position.y = 0.8 - Math.sin(Math.PI * u) * 0.62; net.position.x = s.x + Math.sin(Math.PI * 2 * u) * 0.18;
        splash.scale.setScalar(0.5 + u * 1.6); splash.material.opacity = u > 0.2 ? (1 - u) * 1.1 : 0;
      }, () => {
        const top = new THREE.Vector3(-0.2, 1.35, 1.6);
        move.add(0.5, (u) => net.position.lerpVectors(over, top, smooth(u)), () => {
          fillTray(s);
          move.add(0.3, (u) => { net.rotation.z = 0.9 * Math.sin(Math.PI * u); }, () => {
            move.add(0.4, (u) => net.position.lerpVectors(top, restAt, smooth(u)), () => { busy = false; record(s); });
          });
        });
      });
    });
  }
  function record(s) {
    seen.add(s.id);
    const rows = SPOTS.filter((x) => seen.has(x.id)).map((x) => [x.name, x.water, x.found.map((id) => NAMES[id]).join(', ')]);
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
    read('spot', s.name); read('water', s.water); read('count', `${seen.size}/3`);
    if (seen.size === 3) {
      step(3); el.dataset.state = 'all'; hint(null);
      tip(`물이 더러워지면 사는 동물이 달라져요. 가재는 맑은 산골짜기에 살아요.${guess === 'skip' ? '' : guess === 'up' ? ' 내 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);   // 'skip': 자동 모드에서 예상을 안 누름
    } else {
      step(1); el.dataset.state = 'found'; guideNext();
      tip(`${s.name}: ${s.water}. ${s.found.map((id) => NAMES[id]).join(', ')}가 있어요.`);
    }
  }
  function reset() {
    move.clear(); busy = false; guess = null; press(); seen.clear(); lab.rows = []; table([]); clearTray();
    net.position.copy(restAt); net.rotation.z = 0; splash.material.opacity = 0; rings.forEach((r) => { r.visible = false; });
    read('spot', '?'); read('water', '?'); read('count', '0/3'); step(0); hint(null); el.dataset.state = 'guess';
    tip('가재는 강의 어느 곳에서 살까요?');
  }

  function begin() {
    step(1); el.dataset.state = 'go'; tip('뜰채를 손가락으로 끌어 강물 한 곳에 놓아요. 세 곳을 모두 떠서 비교해요.'); guideNext();
  }
  const pt = new THREE.Vector3();
  const spotAt = (p) => (p.z < -1.0 && p.z > -3.7 ? SPOTS.reduce((a, s) => (Math.abs(p.x - s.x) < Math.abs(p.x - a.x) ? s : a)) : null);
  dragger(el, lab, {
    pick: (ray) => (ray.intersectObject(grab).length ? {} : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 가재가 사는 곳을 예상해서 골라요.'); el.querySelectorAll('[data-guess]').forEach((x) => x.classList.add('mg-need')); h.locked = true; return; }
      if (busy) { h.locked = true; return; }
      hint(null); const p = onFloor(THREE, ray, 0.6, pt); if (p) { h.dx = net.position.x - p.x; h.dz = net.position.z - p.z; }
    },
    move: (h, ray) => {
      if (h.locked || h.dx === undefined) return;
      const p = onFloor(THREE, ray, 0.6, pt); if (!p) return;
      // 손가락이 가리키는 곳으로 망이 가게: 처음 잡은 어긋남은 강 쪽으로 갈수록 줄인다
      const k = clamp((p.z - RZ) / (REST[2] - RZ + 0.001), 0, 1);
      net.position.set(clamp(p.x + h.dx * k, -2.4, 2.4), 0.6, clamp(p.z + h.dz * k, -2.9, 2.6)); h.moved = true;
      const s = spotAt(net.position); rings.forEach((r, i) => { r.visible = SPOTS[i] === s; });
      tip(s ? `${s.name}! 여기서 손을 떼요.` : '강물까지 끌어요.');
    },
    up: (h) => {
      if (h.locked) return;
      rings.forEach((r) => { r.visible = false; });
      const s = h.moved ? spotAt(net.position) : null;
      if (s) { scoop(s); return; }
      const from = net.position.clone(); move.add(0.3, (u) => net.position.lerpVectors(from, restAt, smooth(u)));
      tip('뜰채를 잡고 강물까지 끌어다 놓아요.'); guideNext();
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) {
      guess = b.dataset.guess; press(); el.querySelectorAll('.mg-need').forEach((x) => x.classList.remove('mg-need'));
      begin();
    } else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => {
    const d = Math.min(raw ?? dt, 0.1); move.tick(d);
    if (reduced()) return;
    clock += d;
    for (const s of shown) { s.body.rotation.y = 0.07 * Math.sin(clock * 2.2 + s.ph); s.body.position.x = 0.03 * Math.sin(clock * 1.3 + s.ph); }
  };
  stage.setView({ theta: 0, phi: 0.52, frame: [[-2.62, 0, -3.65], [2.62, 1.9, 3.35]] });
  reset();
  // 자동 모드: 처음으로 되돌린 뒤 산골짜기 → 마을 앞 → 하수 옆 차례로 뜰채를 넣어 떠 본다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      say('가재는 강의 어느 곳에서 살까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; press(); begin(); }
      for (let i = 0; i < SPOTS.length; i++) {
        const s = SPOTS[i];
        if (seen.has(s.id)) continue;
        hint(null); say(`${s.name}의 강물로 뜰채를 옮겨요.`);
        try {
          const from = restAt.clone(), over = new THREE.Vector3(s.x, 0.6, RZ);
          await tween(1100, (u) => net.position.lerpVectors(from, over, u));
          rings[i].visible = true; await wait(400); rings[i].visible = false;
          scoop(s);
        } finally { rings[i].visible = false; if (!busy) net.position.copy(restAt); }
        await until(() => !busy, 6e5);
        await wait(2500);
      }
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i = 0) => screenXY(lab, what === 'net' ? net : new THREE.Vector3(SPOTS[i].x, 0.6, RZ)),
  };
}
