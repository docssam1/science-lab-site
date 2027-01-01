// 중3 화학 반응의 규칙성 · 탐구 2 — 마개를 닫은 병에서 앙금·기체가 생기는 반응을 일으키며 질량 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, swapLabel } from './util.js';

const DUR = 5.8;

export function spec(Q) {
  const kinds = Q.table.head.slice(1);
  const names = Q.table.rows.map((r) => r[0]);
  const cells = (j) => [kinds[j], ...Q.table.rows.map((r) => r[j + 1])];
  const opens = (j) => /g$/.test(Q.table.rows[2][j + 1]);

  const build = ({ THREE, mat, glossMat, label, labTable, digitalBalance, thickGlass, lathe, round, roundedBoxGeometry, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(4.6, 2.4));
    const BX = -0.75, S = 1.25;
    const bal = digitalBalance({ reading: '0.00 g' }); bal.position.set(BX, 0, 0.1); bal.scale.setScalar(S); g.add(bal);
    const panY = bal.panY * S;
    // 앙금과 기포가 잘 보이게 병 뒤에 세운 검은 종이
    const card = new THREE.Mesh(roundedBoxGeometry(1.2, 1.5, 0.04, 0.02), mat(0x243052, { roughness: 0.9 }));
    card.position.set(BX, 0.76, -0.66); card.receiveShadow = true; g.add(card);
    const rnd = (i) => Math.abs(Math.sin(i * 63.17 + 2.9) * 43758.5453) % 1;
    const dummy = new THREE.Object3D();

    // 병(병 바닥 가운데가 원점)
    const bottle = new THREE.Group(); g.add(bottle);
    const R = 0.46;
    const shell = new THREE.Mesh(lathe(round([[0.001, 0.012], [R, 0.01, 0.09], [R, 1.14, 0.22], [0.19, 1.5, 0.1], [0.19, 1.68]]), 72), thickGlass(0xdceef8, 0.13));
    shell.renderOrder = 9; bottle.add(shell);
    const edge = new THREE.MeshPhysicalMaterial({ color: 0x8fb3d0, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.9, clearcoat: 1 });
    [[R, 0.09], [R, 1.08], [0.2, 1.67]].forEach(([r, y]) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 72), edge); t.rotation.x = Math.PI / 2; t.position.y = y; bottle.add(t); });
    const liqM = new THREE.MeshPhysicalMaterial({ color: 0x9fd4ee, roughness: 0.05, transparent: true, opacity: 0.4, clearcoat: 1, depthWrite: false });
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.025, R - 0.025, 1, 56), liqM); liq.renderOrder = 4; bottle.add(liq);
    const surf = new THREE.Mesh(new THREE.TorusGeometry(R - 0.03, 0.013, 8, 72), mat(0x2f7fb8, { roughness: 0.3 })); surf.rotation.x = Math.PI / 2; bottle.add(surf);
    // 작은 시험관
    const tube = new THREE.Group(); tube.position.set(0.17, 0.05, -0.05); bottle.add(tube);
    const tShell = new THREE.Mesh(lathe(round([[0.001, 0], [0.1, 0.01, 0.08], [0.1, 0.68], [0.115, 0.69]]), 40), thickGlass(0xdff0f8, 0.25)); tShell.renderOrder = 8; tube.add(tShell);
    const tRim = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.012, 8, 40), edge); tRim.rotation.x = Math.PI / 2; tRim.position.y = 0.69; tube.add(tRim);
    const tLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 1, 32), new THREE.MeshPhysicalMaterial({ color: 0x4aa8e8, transparent: true, opacity: 0.65, roughness: 0.05, depthWrite: false })); tLiq.renderOrder = 5; tube.add(tLiq);
    const cap = new THREE.Group(); bottle.add(cap);
    const capBody = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.19, 48), glossMat(0x2456c4)); capBody.castShadow = true; cap.add(capBody);
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, rib = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.15, 0.018), capBody.material); rib.position.set(Math.cos(a) * 0.232, 0, Math.sin(a) * 0.232); cap.add(rib); }
    // 달걀 껍데기
    const shells = new THREE.Group(); bottle.add(shells);
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 10, 0, 2.3, 0.7, 0.9), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xd9a86a : 0xefcf9c, roughness: 0.75, side: THREE.DoubleSide }));
      m.position.set(-0.24 + (i % 3) * 0.17 + rnd(i) * 0.05, 0.06, -0.22 + Math.floor(i / 3) * 0.2); m.rotation.set(-1.2 + rnd(i + 3), rnd(i + 5) * 6, rnd(i + 7)); shells.add(m);
    }
    const inst = (geo, material, n) => { const m = new THREE.InstancedMesh(geo, material, n); m.frustumCulled = false; m.userData.noFrame = true; bottle.add(m); return m; };
    const flakes = inst(new THREE.DodecahedronGeometry(0.03), mat(0xffffff, { roughness: 1, emissive: 0x8a8e98 }), 260);
    const bubbles = inst(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.75, clearcoat: 1, envMapIntensity: 2.4, emissive: 0x7fa8d0, emissiveIntensity: 0.45, depthWrite: false }), 120);
    bubbles.renderOrder = 6;
    const gas = puffCloud(44, { color: 0x9fb6d8, opacity: 0.85, soft: 0.75 }); g.add(gas);

    // 큰 숫자판
    const cv = document.createElement('canvas'); cv.width = 768; cv.height = 360;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const board = new THREE.Group(); board.position.set(1.05, 0, -0.35); g.add(board);
    const frame = new THREE.Mesh(roundedBoxGeometry(1.86, 0.92, 0.1, 0.05), glossMat(0x2b3350)); frame.position.y = 1.0; frame.castShadow = true;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 0.815), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.set(0, 1.0, 0.053);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.55, 20), frame.material); pole.position.y = 0.3;
    const foot = new THREE.Mesh(roundedBoxGeometry(0.8, 0.08, 0.4, 0.03), frame.material); foot.position.y = 0.04;
    board.add(frame, face, pole, foot);
    let shown = '';
    const draw = (reading, note) => {
      const key = reading + note; if (key === shown) return; shown = key;
      const c = cv.getContext('2d');
      c.fillStyle = '#d6f1e2'; c.fillRect(0, 0, 768, 360);
      c.fillStyle = '#0d3b2a'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '700 60px Pretendard, sans-serif'; c.fillText(note, 384, 76);
      c.font = '800 150px Pretendard, sans-serif'; c.fillText(reading, 384, 232);
      tex.needsUpdate = true;
    };
    const tag = swapLabel(THREE, label, { size: 0.2 }); g.add(tag);

    g.userData.set = (state, t, { running, ran }) => {
      const j = state.j, gasKind = j === 1, now = ran ? Math.max(t, DUR) : running ? t : 0;
      const before = Q.table.rows[0][j + 1].replace(' g', ''), mixed = Q.table.rows[1][j + 1].replace(' g', '');
      // 병을 들어 기울였다가 내려놓기
      const up = smooth(0.5, 0.9, now) * (1 - smooth(2.0, 2.4, now));
      const tilt = smooth(0.8, 1.2, now) * (1 - smooth(1.7, 2.1, now));
      bottle.position.set(BX, panY + up * 0.32, 0.1);
      bottle.rotation.z = -0.85 * tilt;
      const pourK = smooth(1.0, 1.7, now);
      tube.rotation.z = -1.25 * pourK; tube.position.x = 0.17 - 0.45 * pourK; tube.position.y = 0.05 + 0.06 * pourK;
      const full = 1 - pourK;
      tLiq.visible = full > 0.04; tLiq.scale.y = Math.max(0.01, 0.5 * full); tLiq.position.y = 0.05 + 0.25 * full;
      const h = 0.34 + 0.12 * pourK;
      liq.scale.y = h; liq.position.y = 0.035 + h / 2; surf.position.y = 0.035 + h;
      const react = smooth(1.15, 2.4, now);
      liqM.color.setHex(0x9fd4ee); if (!gasKind) liqM.color.lerp(new THREE.Color(0xf4f7fb), react);
      liqM.opacity = gasKind ? 0.4 : 0.4 + 0.54 * react;
      surf.material.color.setHex(!gasKind && react > 0.5 ? 0xaab4c4 : 0x2f7fb8);
      shells.visible = gasKind;
      let n = 0;
      if (!gasKind && react > 0.02) for (let i = 0; i < 260; i++) {
        if (rnd(i + 9) > react) continue;
        const a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 2)) * (R - 0.04);
        const settle = smooth(2.2, 5.0, now);
        const yFloat = 0.06 + rnd(i + 4) * (h - 0.06), yDown = 0.035 + rnd(i + 6) * 0.09;
        dummy.position.set(Math.cos(a) * r, yFloat + (yDown - yFloat) * settle * (0.5 + rnd(i + 8) * 0.5), Math.sin(a) * r);
        dummy.rotation.set(i, i * 2, 0); dummy.scale.setScalar(0.6 + rnd(i + 12) * 0.7); dummy.updateMatrix(); flakes.setMatrixAt(n++, dummy.matrix);
      }
      flakes.count = n; flakes.instanceMatrix.needsUpdate = true;
      let m = 0;
      if (gasKind && react > 0.02 && (running || ran)) for (let i = 0; i < 120; i++) {
        if (rnd(i + 40) > react) continue;
        const u = (rnd(i) + now * (0.9 + rnd(i + 5) * 0.7)) % 1;
        const a = rnd(i + 11) * 6.283, r = Math.sqrt(rnd(i + 23)) * (R - 0.08);
        dummy.position.set(Math.cos(a) * r, 0.08 + u * (h - 0.02), Math.sin(a) * r);
        dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(0.016 + rnd(i + 31) * 0.04); dummy.updateMatrix(); bubbles.setMatrixAt(m++, dummy.matrix);
      }
      bubbles.count = m; bubbles.instanceMatrix.needsUpdate = true;

      // 마개 열고 닫기(기체가 생기는 병)
      const open = opens(j) ? smooth(3.5, 3.9, now) * (1 - smooth(4.9, 5.4, now)) : 0;
      cap.position.set(open * 0.62, 1.76 + Math.sin(open * Math.PI / 2) * 0.28, 0);
      cap.rotation.z = -open * 0.5;
      let k = 0;
      if (opens(j) && running && now > 3.7 && now < 5.3) for (let i = 0; i < 44; i++) {
        const u = (i / 44 + (now - 3.7) * 0.9) % 1;
        gas.userData.set(k++, BX + Math.sin(i * 4.1) * 0.5 * u, panY + 1.72 + u * 0.8, 0.1 + Math.cos(i * 2.7) * 0.3 * u, 0.14 + u * 0.3, (1 - u) * (1 - smooth(4.9, 5.3, now)));
      }
      gas.userData.commit(k);

      const opened = opens(j) && now > 3.9;
      const lifted = up > 0.02;
      const reading = !(running || ran) ? `${before} g` : lifted ? '0.00 g' : opened ? Q.table.rows[2][j + 1] : `${now < 2 ? before : mixed} g`;
      bal.setReading(reading);
      draw(reading, !(running || ran) ? '섞기 전' : lifted ? '병을 기울여 섞는 중' : opened ? '마개를 연 뒤' : now < 2 ? '섞기 전' : '섞은 뒤(마개 닫음)');
      tag.set(opens(j) && now > 3.8 && running ? '빠져나가는 기체' : '');
      tag.position.set(BX - 0.85, panY + 2.1, 0.1);
    };
    return g;
  };
  return {
    aria: '전자저울 위에 마개를 닫은 플라스틱병이 있고, 병 속 작은 시험관의 용액을 섞는 3D. 큰 숫자판에 질량이 보여요.',
    controls: [{ key: 'j', label: '반응', options: kinds.map((k, j) => [j, k]) }],
    initial: { j: 0 },
    scene: { build, view: { theta: 0, phi: 1.24, frame: [[-2.0, 0, -0.5], [2.05, 2.65, 0.8]] } },
    readouts: [['a', names[0]], ['b', names[1]], ['c', names[2]]],
    read: (s) => ({ a: cells(s.j)[1], b: cells(s.j)[2], c: cells(s.j)[3] }),
    live: (s, t) => ({ a: cells(s.j)[1], b: t < 2.6 ? '섞는 중' : cells(s.j)[2], c: t < 4 ? '확인하기 전' : cells(s.j)[3] }),
    runLabel: (s) => (opens(s.j) ? '섞은 뒤 마개까지 열어 보기' : '병을 기울여 섞기'),
    duration: () => DUR,
    idle: () => true,
    columns: ['반응', ...names],
    freeCells: [0],
    row: (s) => ({ id: s.j, order: s.j, cells: cells(s.j) }),
    tips: {
      ready: (s) => (s.j ? '달걀 껍데기가 든 병에 묽은 염산 시험관이 있어요. 섞으면 저울의 숫자는 어떻게 될까요?' : '병의 염화 칼슘 수용액과 시험관의 탄산 나트륨 수용액을 섞으면 질량은 어떻게 될까요?'),
      running: (s) => (s.j ? '기포를 보고, 마개를 닫았을 때와 열었을 때의 숫자를 견줘요.' : '흰 앙금이 생기는 것과 저울 숫자를 살펴봐요.'),
      done: () => '섞기 전과 뒤의 숫자를 견주고 「표에 적기」를 눌러요.',
    },
    autoList: kinds.map((_, j) => ({ j })),
    autoEnd: '두 반응을 모두 적었어요. 마개를 닫았을 때와 열었을 때가 왜 다른지 말해 봐요.',
    note: '병 속이 보이게 투명하게 그렸고, 반응 시간은 짧게 줄였어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
