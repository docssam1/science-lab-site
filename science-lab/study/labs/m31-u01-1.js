// 중3 화학 반응의 규칙성 · 탐구 1 — 마그네슘 리본을 그대로·구부려·태워서 겉모양, 전류, 묽은 염산 반응을 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.9;

export function spec(Q) {
  const samples = Q.table.head.slice(1);
  const columns = ['시료', ...Q.table.rows.map((r) => r[0])];
  const cells = (j) => [samples[j], ...Q.table.rows.map((r) => r[j + 1])];

  const build = ({ THREE, mat, glossMat, label, labTable, thickGlass, lathe, round, roundedBoxGeometry, alcoholLamp, battery, bulb, wire, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(5.1, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, m, x, y, z, parent = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };
    const steel = new THREE.MeshStandardMaterial({ color: 0xaeb8c6, metalness: 0.85, roughness: 0.3 });
    const dark = glossMat(0x39435a);
    const mg = new THREE.MeshPhysicalMaterial({ color: 0xe6ebf2, metalness: 0.92, roughness: 0.22, clearcoat: 0.6, envMapIntensity: 1.5, side: THREE.DoubleSide });
    const ash = mat(0xffffff, { roughness: 1, emissive: 0x6a6e78 });
    const rnd = (i) => Math.abs(Math.sin(i * 57.31 + 1.9) * 43758.5453) % 1;

    // 리본: 곧은 모양(k=0)에서 고리 모양(k=1)으로
    const N = 48;
    const ribbon = (len, w) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3));
      const idx = [];
      for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      geo.setIndex(idx);
      const m = new THREE.Mesh(geo, mg.clone()); m.castShadow = true;
      let last = -1;
      m.bend = (k) => {
        if (k === last) return; last = k;
        const p = geo.attributes.position;
        for (let i = 0; i <= N; i++) {
          const u = i / N, s = Math.sin(u * Math.PI * 2);
          const x = (u - 0.5) * len * (1 - 0.5 * k) - k * len * 0.22 * s, y = k * len * 0.23 * (1 - Math.cos(u * Math.PI * 2));
          const z = k * (u - 0.5) * 0.14;
          const lean = 0.55;
          p.setXYZ(i * 2, x, y + Math.sin(lean) * w / 2, z - Math.cos(lean) * w / 2);
          p.setXYZ(i * 2 + 1, x, y - Math.sin(lean) * w / 2 + 0.004, z + Math.cos(lean) * w / 2);
        }
        p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
      };
      m.bend(0);
      return m;
    };
    const heap = (n, r, parent) => {
      const m = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.035), ash, n); m.frustumCulled = false; m.userData.noFrame = true; m.castShadow = true; parent.add(m);
      const d = new THREE.Object3D();
      for (let i = 0; i < n; i++) {
        const a = rnd(i) * 6.283, q = Math.sqrt(rnd(i + 40)) * r;
        d.position.set(Math.cos(a) * q, (1 - q / r) * 0.07 * rnd(i + 80), Math.sin(a) * q * 0.55); d.rotation.set(i, i * 2, i * 3); d.scale.setScalar(0.6 + rnd(i + 99) * 0.9); d.updateMatrix(); m.setMatrixAt(i, d.matrix);
      }
      return m;
    };

    // 첫째 자리: 내열판, 알코올램프, 도가니 집게
    const AX = -1.62;
    add(roundedBoxGeometry(1.25, 0.06, 0.9, 0.025), mat(0x3b4150, { roughness: 0.85 }), AX, 0.03, 0.42).receiveShadow = true;
    const lamp = alcoholLamp(); lamp.position.set(AX, 0, -0.52); g.add(lamp);
    const main = ribbon(0.92, 0.11); g.add(main);
    const mainAsh = heap(70, 0.36, g); mainAsh.position.set(AX, 0.09, 0.42);
    const tongs = new THREE.Group(); g.add(tongs);
    [0.03, -0.03].forEach((o) => {
      const leg = add(new THREE.CylinderGeometry(0.022, 0.022, 1.0, 12), steel, -0.5, 0.02 + o * 1.6, 0, tongs); leg.rotation.z = Math.PI / 2 + o * 2.4;
    });
    const grip = add(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 12), dark, -0.86, 0.02, 0, tongs); grip.rotation.z = Math.PI / 2;

    // 눈부신 빛
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d');
    const gr = c.createRadialGradient(128, 128, 6, 128, 128, 128);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.28, 'rgba(255,255,245,0.98)'); gr.addColorStop(0.45, 'rgba(255,226,120,0.75)'); gr.addColorStop(1, 'rgba(255,190,60,0)');
    c.fillStyle = gr; c.fillRect(0, 0, 256, 256);
    c.strokeStyle = 'rgba(255,214,80,0.9)'; c.lineWidth = 4;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.beginPath(); c.moveTo(128 + Math.cos(a) * 60, 128 + Math.sin(a) * 60); c.lineTo(128 + Math.cos(a) * 124, 128 + Math.sin(a) * 124); c.stroke(); }
    const glare = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
    glare.renderOrder = 14; glare.userData.noFrame = true; g.add(glare);
    const smoke = puffCloud(26, { color: 0xe8ecf4, opacity: 0.95, soft: 0.7 }); g.add(smoke);

    // 둘째 자리: 전지, 꼬마전구, 두 집게
    const BX = 0.02;
    const bat = battery(); bat.position.set(BX + 0.42, 0, -0.5); g.add(bat);
    const lampB = bulb(); lampB.position.set(BX - 0.42, 0, -0.5); lampB.scale.setScalar(1.15); g.add(lampB);
    const clips = [-0.42, 0.42].map((dx) => {
      add(roundedBoxGeometry(0.2, 0.08, 0.24, 0.025), dark, BX + dx, 0.04, 0.45);
      add(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 12), steel, BX + dx, 0.18, 0.45);
      add(roundedBoxGeometry(0.14, 0.07, 0.16, 0.02), glossMat(dx < 0 ? 0x22262f : 0xc2452d), BX + dx, 0.31, 0.45);
      return V(BX + dx, 0.36, 0.45);
    });
    const lt = lampB.terminals.map((p) => p.clone().multiplyScalar(1.15).add(lampB.position));
    const bm = bat.minus.clone().add(bat.position), bp = bat.plus.clone().add(bat.position);
    g.add(wire([bm, V((bm.x + lt[1].x) / 2, 0.32, -0.36), lt[1]], 0x22262f));
    g.add(wire([lt[0], V(lt[0].x - 0.25, 0.07, -0.15), V(clips[0].x - 0.18, 0.07, 0.25), V(clips[0].x, 0.15, 0.53)], 0x22262f));
    g.add(wire([bp, V(bp.x + 0.15, 0.07, -0.25), V(clips[1].x + 0.22, 0.07, 0.25), V(clips[1].x, 0.15, 0.53)], 0xc2452d));
    const piece = ribbon(0.9, 0.1); g.add(piece);
    const pieceAsh = heap(90, 0.5, g);

    // 셋째 자리: 묽은 염산이 든 시험관
    const CX = 1.7, CZ = 0.1;
    add(roundedBoxGeometry(0.8, 0.09, 0.6, 0.03), dark, CX, 0.045, CZ - 0.15);
    add(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 16), steel, CX, 0.8, CZ - 0.38);
    add(roundedBoxGeometry(0.09, 0.09, 0.4, 0.02), dark, CX, 1.22, CZ - 0.22);
    const R = 0.25;
    const tube = add(lathe(round([[0.001, 0.12], [R, 0.14, 0.2], [R, 1.62], [R + 0.03, 1.65]]), 64), thickGlass(0xdff0f8, 0.14), CX, 0, CZ); tube.renderOrder = 8; tube.castShadow = false;
    const lip = add(new THREE.TorusGeometry(R + 0.022, 0.016, 10, 64), new THREE.MeshPhysicalMaterial({ color: 0x8fb3d0, roughness: 0.05, metalness: 0.2, clearcoat: 1 }), CX, 1.65, CZ); lip.rotation.x = Math.PI / 2;
    const acidM = new THREE.MeshPhysicalMaterial({ color: 0x9fd4ee, roughness: 0.05, transparent: true, opacity: 0.36, clearcoat: 1, depthWrite: false });
    const acid = add(new THREE.CylinderGeometry(R - 0.018, R - 0.018, 0.82, 48), acidM, CX, 0.65, CZ); acid.renderOrder = 4; acid.castShadow = false;
    add(new THREE.SphereGeometry(R - 0.018, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), acidM, CX, 0.24, CZ).renderOrder = 4;
    const surf = add(new THREE.TorusGeometry(R - 0.022, 0.012, 8, 48), mat(0x2f7fb8, { roughness: 0.3 }), CX, 1.06, CZ); surf.rotation.x = Math.PI / 2;
    const chip = ribbon(0.3, 0.09); g.add(chip);
    const chipAsh = heap(36, 0.15, g);
    const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.92, clearcoat: 1, envMapIntensity: 2.4, emissive: 0x7fa8d0, emissiveIntensity: 0.5, depthWrite: false }), 110);
    bubbles.frustumCulled = false; bubbles.userData.noFrame = true; bubbles.renderOrder = 6; g.add(bubbles);

    [['시료', AX, 0.22, 1.1], ['전류 확인', BX, 1.15, -0.4], ['묽은 염산', CX, 1.98, CZ]].forEach(([n, x, y, z]) => { const s = label(n, { size: 0.2 }); s.position.set(x, y, z); g.add(s); });
    const dummy = new THREE.Object3D();

    g.userData.set = (state, t, { running, ran }) => {
      const j = state.j, now = ran ? Math.max(t, DUR) : running ? t : 0;
      const burn = j === 2, bent = j === 1;
      const rest = V(AX, 0.1, 0.42), hot = V(AX, 0.98, -0.52);
      const go = burn ? smooth(0.15, 0.8, now) : 0;
      const fire = burn ? smooth(0.85, 1.15, now) * (1 - smooth(2.15, 2.5, now)) : 0;
      const done = burn && now > 1.7;
      const drop = burn ? smooth(2.3, 2.9, now) : 0;
      lamp.setFlame(burn && now > 0.05 && now < 2.5 ? 1 : 0, now);
      main.bend(bent ? smooth(0.3, 1.7, now) : 0);
      main.position.copy(rest).lerp(hot, go);
      main.visible = !done;
      tongs.visible = burn && now > 0.05 && now < 2.35;
      tongs.position.copy(main.position).add(V(-0.44, 0, 0));
      mainAsh.visible = done;
      mainAsh.position.copy(hot).lerp(V(AX, 0.09, 0.42), drop);
      glare.visible = fire > 0.02;
      glare.position.copy(hot).add(V(0.12, 0.03, 0.1));
      glare.scale.setScalar(fire * (1.45 + Math.sin(now * 41) * 0.09));
      let s = 0;
      if (burn && running && now > 1.0 && now < 3.0) for (let i = 0; i < 26; i++) {
        const u = (i / 26 + now * 0.7) % 1;
        smoke.userData.set(s++, AX + 0.1 + Math.sin(i * 3.1) * 0.22 * u, 1.05 + u * 0.9, -0.52 + Math.cos(i * 5.3) * 0.15 * u, 0.12 + u * 0.28, (1 - u) * 0.9);
      }
      smoke.userData.commit(s);

      // 전류 확인
      const t2 = smooth(2.8, 3.5, now), placed = now > 2.8 && (running || ran);
      const at = V(BX, 0.37, 0.45);
      const from = V(AX + 0.2, 0.2, 0.55);
      const pos = from.lerp(at, t2); pos.y += Math.sin(Math.PI * t2) * 0.7;
      piece.visible = placed && !burn; piece.bend(bent ? 1 : 0); piece.position.copy(pos);
      pieceAsh.visible = placed && burn; pieceAsh.position.copy(pos).add(V(0, -0.02, 0));
      lampB.setOn(!burn && placed && t2 > 0.97 ? 1 : 0);

      // 묽은 염산
      const t3 = smooth(3.8, 4.5, now), inside = now > 3.8 && (running || ran);
      const p3 = t3 < 0.55 ? V(BX + 0.4, 0.5, 0.45).lerp(V(CX, 1.9, CZ), t3 / 0.55) : V(CX, 1.9 - (t3 - 0.55) / 0.45 * 1.55, CZ);
      chip.visible = inside && !burn; chip.bend(bent ? 0.8 : 0); chip.position.copy(p3); chip.rotation.z = 1.2 * t3;
      chipAsh.visible = inside && burn; chipAsh.position.copy(p3).add(V(0, t3 > 0.98 ? -0.08 : 0, 0));
      const fizz = !burn && inside && t3 > 0.9;
      const grow = smooth(4.4, 5.0, now);
      let n = 0;
      if (fizz) for (let i = 0; i < 110; i++) {
        const u = (rnd(i) + now * (0.8 + rnd(i + 5) * 0.6)) % 1;
        if (rnd(i + 200) > grow) continue;
        const a = rnd(i + 11) * 6.283, r = Math.sqrt(rnd(i + 23)) * (0.07 + u * 0.13);
        dummy.position.set(CX + Math.cos(a) * r, 0.32 + u * 0.74, CZ + Math.sin(a) * r);
        dummy.scale.setScalar(0.014 + rnd(i + 31) * 0.03); dummy.updateMatrix(); bubbles.setMatrixAt(n++, dummy.matrix);
      }
      bubbles.count = n; bubbles.instanceMatrix.needsUpdate = true;
    };
    return g;
  };
  return {
    aria: '마그네슘 리본을 내열판 위에 놓고 구부리거나 태운 뒤, 전지와 전구로 전류를 확인하고 묽은 염산이 든 시험관에 넣는 3D.',
    controls: [{ key: 'j', label: '시료', options: samples.map((s, j) => [j, s]) }],
    initial: { j: 0 },
    scene: { build, view: { theta: 0, phi: 1.12, frame: [[-2.3, 0, -0.7], [2.15, 1.95, 0.85]] } },
    readouts: [['a', columns[1]], ['b', columns[2]], ['c', columns[3]]],
    read: (s) => ({ a: cells(s.j)[1], b: cells(s.j)[2], c: cells(s.j)[3] }),
    live: (s, t) => ({ a: t < 2.9 ? '살펴보는 중' : cells(s.j)[1], b: t < 3.5 ? '확인하기 전' : cells(s.j)[2], c: t < 5 ? '확인하기 전' : cells(s.j)[3] }),
    runLabel: (s) => ['그대로 확인하기', '구부려서 확인하기', '태워서 확인하기'][s.j],
    duration: () => DUR,
    idle: () => true,
    columns,
    freeCells: [0],
    row: (s) => ({ id: s.j, order: s.j, cells: cells(s.j) }),
    tips: {
      ready: (s) => ['처음 리본의 겉모양, 전류, 묽은 염산과의 반응을 먼저 알아봐요.', '리본을 구부려 고리를 만들면 성질이 달라질까요?', '리본을 태우면 남은 것은 처음 리본과 같은 물질일까요?'][s.j],
      running: (s) => (s.j === 2 ? '흰 빛을 내며 타요. 남은 것을 전류와 염산으로 확인해요.' : '전구와 시험관을 차례로 살펴봐요.'),
      done: () => '겉모양, 전구, 시험관의 기포를 보고 「표에 적기」를 눌러요.',
    },
    autoList: samples.map((_, j) => ({ j })),
    autoEnd: '세 시료를 모두 적었어요. 처음 리본과 성질이 같은 것과 다른 것을 나눠 봐요.',
    note: '타는 시간은 짧게 줄였어요. 실제로 타는 흰 빛은 눈부시므로 오래 보지 않아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
