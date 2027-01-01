// 중3 화학 반응의 규칙성 · 탐구 4 — 지퍼 백에 탄산수소 나트륨·시트르산 가루와 물을 넣고 온도를 재는 냉각 장치.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.9;

export function spec(Q) {
  const amounts = Q.table.head.slice(1);
  const names = Q.table.rows.map((r) => r[0]);
  const cells = (i) => [amounts[i], ...Q.table.rows.map((r) => r[i + 1])];
  const T0 = (i) => Number(Q.table.rows[0][i + 1]), T1 = (i) => Number(Q.table.rows[1][i + 1]);
  const tempAt = (i, t) => T0(i) + (T1(i) - T0(i)) * smooth(2.9, 5.5, t);

  const build = ({ THREE, mat, glossMat, label, labTable, digitalBalance, beaker, thermometer, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(4.9, 2.2));
    const rnd = (i) => Math.abs(Math.sin(i * 71.9 + 4.2) * 43758.5453) % 1;
    const dummy = new THREE.Object3D();
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const powderMat = mat(0xffffff, { roughness: 0.95, emissive: 0x777d88 });
    const inst = (parent, geo, material, n) => { const m = new THREE.InstancedMesh(geo, material, n); m.frustumCulled = false; m.userData.noFrame = true; m.castShadow = true; parent.add(m); return m; };
    const grain = new THREE.DodecahedronGeometry(0.034);

    // 저울과 약포지
    const SX = -1.75;
    const bal = digitalBalance({ reading: '0 g' }); bal.position.set(SX, 0, 0.15); g.add(bal);
    const paper = new THREE.Mesh(roundedBoxGeometry(0.66, 0.012, 0.66, 0.005), mat(0x31477e, { roughness: 0.85 })); paper.position.set(SX, bal.panY + 0.008, 0.15); paper.rotation.y = 0.5; g.add(paper);
    const heap = inst(g, grain, powderMat, 190);
    // 물 20 mL 비커
    const cup = beaker({ r: 0.25, h: 0.55, level: 0.26, tint: 0x3f9ff0, opacity: 0.55 }); cup.position.set(1.45, 0, 0.45); g.add(cup);
    const water = new THREE.MeshPhysicalMaterial({ color: 0x3f9ff0, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false });
    const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.022, 1, 10), water); g.add(stream);

    // 지퍼 백: 앞뒤 두 장이 부푸는 주머니
    const BX = -0.15, W = 1.35, H = 1.5, Y0 = 0.08, NU = 28, NV = 30;
    const bag = new THREE.Group(); bag.position.set(BX, 0, 0); bag.rotation.y = 0.5; g.add(bag);
    const plastic = new THREE.MeshPhysicalMaterial({ color: 0xdcebf8, roughness: 0.06, transparent: true, opacity: 0.22, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.8 });
    const depth = (u, v, puff) => (0.05 + 0.46 * puff) * Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.6) * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, v * 0.95 + 0.04))), 0.7);
    const sheet = (dir) => {
      const geo = new THREE.PlaneGeometry(W, H, NU, NV);
      const m = new THREE.Mesh(geo, plastic); m.renderOrder = dir > 0 ? 9 : 3; bag.add(m);
      return { geo, dir };
    };
    const sheets = [sheet(1), sheet(-1)];
    const edgeMat = new THREE.MeshPhysicalMaterial({ color: 0x86a9cc, roughness: 0.15, clearcoat: 1 });
    const side = (v, puff) => 1 + 0.17 * puff * Math.sin(Math.PI * Math.min(1, v * 1.08));
    const edges = [-1, 1].map(() => { const e = new THREE.Mesh(new THREE.BufferGeometry(), edgeMat); bag.add(e); return e; });
    const bottom = new THREE.Mesh(new THREE.BoxGeometry(W, 0.022, 0.022), edgeMat); bottom.position.y = Y0; bag.add(bottom);
    const zips = [0, 0.07].map((d) => { const z = new THREE.Mesh(roundedBoxGeometry(W + 0.04, 0.035, 0.05, 0.012), glossMat(d ? 0x2456c4 : 0xc2452d)); z.position.set(0, Y0 + H - 0.08 - d, 0); bag.add(z); return z; });
    let lastPuff = -1;
    const shape = (puff) => {
      if (Math.abs(puff - lastPuff) < 0.004) return; lastPuff = puff;
      sheets.forEach(({ geo, dir }) => {
        const p = geo.attributes.position, uv = geo.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const u = uv.getX(i), v = uv.getY(i);
          p.setXYZ(i, (u - 0.5) * W * side(v, puff), Y0 + v * H, dir * (0.012 + depth(u, v, puff)));
        }
        p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
      });
      edges.forEach((e, k) => {
        const line = new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, n) => V((k ? 0.5 : -0.5) * W * side(n / 15, puff), Y0 + (n / 15) * H, 0)));
        e.geometry.dispose(); e.geometry = new THREE.TubeGeometry(line, 40, 0.016, 8, false);
      });
    };
    shape(0);
    const inBag = inst(bag, grain, powderMat, 190);
    const liquid = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20), water); liquid.renderOrder = 4; bag.add(liquid);
    const surf = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 72), mat(0x1f6fc0, { roughness: 0.3 })); surf.rotation.x = Math.PI / 2; bag.add(surf);
    const bubbles = inst(bag, new THREE.SphereGeometry(1, 14, 10), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.8, clearcoat: 1, envMapIntensity: 2.4, emissive: 0x7fa8d0, emissiveIntensity: 0.5, depthWrite: false }), 120);
    bubbles.renderOrder = 6; bubbles.castShadow = false;

    // 온도계(봉지 겉에 댄다)와 큰 숫자판
    const th = thermometer({ min: 0, max: 40, h: 1.9, temp: T0(0) }); th.position.set(0.76, 0, 0.12); g.add(th);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 300;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const board = new THREE.Group(); board.position.set(1.65, 0, -0.35); g.add(board);
    const frame = new THREE.Mesh(roundedBoxGeometry(1.14, 0.7, 0.09, 0.04), glossMat(0x2b3350)); frame.position.y = 1.35; frame.castShadow = true;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 0.61), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.set(0, 1.35, 0.048);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.05, 16), frame.material); pole.position.y = 0.52;
    const foot = new THREE.Mesh(roundedBoxGeometry(0.6, 0.07, 0.36, 0.025), frame.material); foot.position.y = 0.035;
    board.add(frame, face, pole, foot);
    let shown = '';
    const draw = (text) => {
      if (text === shown) return; shown = text;
      const c = cv.getContext('2d');
      c.fillStyle = '#d6f1e2'; c.fillRect(0, 0, 512, 300);
      c.fillStyle = '#0d3b2a'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '700 52px Pretendard, sans-serif'; c.fillText('온도', 256, 58);
      c.font = '800 128px Pretendard, sans-serif'; c.fillText(text, 256, 188);
      tex.needsUpdate = true;
    };
    [['가루', SX, 1.0, 0.1], ['지퍼 백', BX, 2.02, 0], ['물 20 mL', 1.45, 0.86, 0.5]].forEach(([n, x, y, z]) => { const s = label(n, { size: 0.19 }); s.position.set(x, y, z); g.add(s); });

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.i, now = ran ? Math.max(t, DUR) : running ? t : 0, on = running || ran;
      const amount = parseFloat(amounts[i]), count = Math.round(amount * 12);
      // 가루를 봉지로 옮기기
      const move = smooth(0.9, 1.9, now);
      bal.setReading(move > 0.05 ? '0 g' : `${amounts[i]}`);
      const pr = 0.14 + amount * 0.012;
      let n = 0, m = 0;
      for (let k = 0; k < count; k++) {
        const a = rnd(k) * 6.283, q = Math.sqrt(rnd(k + 300));
        const u = clamp(move * 1.6 - rnd(k + 700) * 0.6);
        const from = V(SX + Math.cos(a) * q * pr, bal.panY + 0.035 + (1 - q) * pr * 0.7 * rnd(k + 900), 0.15 + Math.sin(a) * q * pr);
        const to = V(BX + Math.cos(a) * q * 0.46, Y0 + 0.04 + rnd(k + 900) * (0.05 + amount * 0.008) * (1 - q * 0.5), Math.sin(a) * q * 0.1);
        if (u >= 1) {
          // 봉지 안에서는 물과 섞여 줄어들어요
          const melt = smooth(2.9, 5.6, now);
          dummy.position.copy(to).sub(bag.position); dummy.scale.setScalar(1 - melt * 0.75); dummy.rotation.set(k, k * 2, 0); dummy.updateMatrix(); inBag.setMatrixAt(m++, dummy.matrix);
        } else {
          const p = from.clone().lerp(to, u); p.y += Math.sin(Math.PI * u) * 1.9;
          dummy.position.copy(p); dummy.scale.setScalar(1); dummy.rotation.set(k, k * 2, 0); dummy.updateMatrix(); heap.setMatrixAt(n++, dummy.matrix);
        }
      }
      heap.count = n; inBag.count = m; heap.instanceMatrix.needsUpdate = inBag.instanceMatrix.needsUpdate = true;

      // 물 붓기
      const go = smooth(1.8, 2.3, now) * (1 - smooth(3.2, 3.7, now));
      const tilt = smooth(2.2, 2.5, now) * (1 - smooth(3.0, 3.2, now));
      const poured = smooth(2.3, 3.1, now);
      cup.position.set(1.45 + (BX + 0.5 - 1.45) * go, 1.75 * go, 0.45 - 0.45 * go);
      cup.rotation.z = 1.5 * tilt;
      const level = 0.26 * (1 - poured);
      cup.setLevel(level > 0.065 ? level : 0);
      const flowing = running && now > 2.35 && now < 3.05;
      stream.visible = flowing;
      if (flowing) {
        const mouth = V(-0.25, 0.55, 0).applyAxisAngle(V(0, 0, 1), cup.rotation.z).add(cup.position);
        const end = V(BX + 0.1, Y0 + 0.2, 0);
        const d = end.clone().sub(mouth);
        stream.scale.y = d.length(); stream.position.copy(mouth).addScaledVector(d, 0.5); stream.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
      }
      const puff = on ? smooth(3.0, 5.6, now) * (0.35 + 0.65 * amount / parseFloat(amounts[amounts.length - 1])) : 0;
      shape(puff);
      const wh = 0.44 * poured, wz = 0.05 + depth(0.5, 0.18, puff) * 0.85;
      liquid.visible = surf.visible = wh > 0.02;
      liquid.scale.set(0.56, wh / 2, wz); liquid.position.set(0, Y0 + 0.02 + wh / 2, 0);
      surf.scale.set(0.47, wz * 0.84, 1); surf.position.set(0, Y0 + 0.02 + wh * 0.78, 0);
      zips.forEach((z, k) => { z.position.y = Y0 + H - 0.08 - k * 0.07; });
      let b = 0;
      if (on && now > 3.0) for (let k = 0; k < Math.round(amount * 8); k++) {
        const u = (rnd(k + 40) + now * (0.7 + rnd(k + 5) * 0.6)) % 1;
        const x = (rnd(k + 11) - 0.5) * 0.9;
        dummy.position.set(x, Y0 + 0.08 + u * 0.68, (rnd(k + 23) - 0.5) * wz * 1.6);
        dummy.scale.setScalar(0.014 + rnd(k + 31) * 0.032); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); bubbles.setMatrixAt(b++, dummy.matrix);
      }
      bubbles.count = b; bubbles.instanceMatrix.needsUpdate = true;
      const temp = on ? tempAt(i, now) : T0(i);
      th.setTemp(temp);
      draw(`${temp.toFixed(1)} °C`);
    };
    return g;
  };
  return {
    aria: '가루를 잰 저울, 지퍼 백, 물이 든 비커, 온도계가 놓인 3D. 가루와 물을 섞으면 봉지가 부풀고 온도가 변해요.',
    controls: [{ key: 'i', label: '가루의 양', options: amounts.map((a, i) => [i, a]) }],
    initial: { i: 0 },
    scene: { build, view: { theta: 0, phi: 1.2, frame: [[-2.35, 0, -0.5], [2.25, 2.2, 0.75]] } },
    readouts: [['a', names[0]], ['b', names[1]], ['c', names[2]]],
    read: (s) => ({ a: cells(s.i)[1], b: cells(s.i)[2], c: cells(s.i)[3] }),
    live: (s, t) => ({ a: cells(s.i)[1], b: tempAt(s.i, t).toFixed(1), c: '재는 중' }),
    runLabel: '가루 담고 물 넣어 닫기',
    duration: () => DUR,
    idle: () => true,
    columns: [Q.table.head[0], ...names],
    row: (s) => ({ id: s.i, order: s.i, cells: cells(s.i) }),
    tips: {
      ready: (s) => `탄산수소 나트륨과 시트르산 가루 ${amounts[s.i]}을 준비했어요. 물 20 mL를 넣으면 봉지의 온도는 어떻게 될까요?`,
      running: () => '봉지 속 기포와 온도계의 눈금을 살펴봐요.',
      done: () => '가장 낮은 온도를 확인하고 「표에 적기」를 눌러요.',
    },
    autoList: amounts.map((_, i) => ({ i })),
    autoEnd: '세 가지 양을 모두 적었어요. 가루의 양에 따라 내려간 온도가 어떻게 달라졌는지 견줘 봐요.',
    note: '30초마다 재는 온도 변화를 몇 초로 줄여 보여 줘요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
