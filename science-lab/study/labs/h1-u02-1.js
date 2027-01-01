// 통합과학1 물질과 규칙성 · 탐구 1 — 간이 분광기로 광원의 스펙트럼 보기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, swapLabel } from './util.js';

const DUR = 2.8;

// 파장(nm)에 해당하는 눈에 보이는 색
function waveColor(nm) {
  const ramp = [[390, [92, 40, 170]], [434, [96, 60, 255]], [470, [30, 130, 255]], [490, [0, 220, 230]], [520, [40, 235, 80]], [570, [220, 240, 30]], [590, [255, 205, 0]], [620, [255, 120, 0]], [660, [255, 45, 25]], [700, [190, 20, 20]]];
  let i = 0;
  while (i < ramp.length - 2 && nm > ramp[i + 1][0]) i++;
  const [a, ca] = ramp[i], [b, cb] = ramp[i + 1], u = clamp((nm - a) / (b - a));
  return ca.map((c, k) => Math.round(c + (cb[k] - c) * u));
}
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

export function spec(Q) {
  const R = Q.table.rows;
  const linesOf = (i) => (R[i][2].match(/\d+/g) || []).map(Number);

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, bulb, roundedBoxGeometry, lathe, round, thickGlass } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.9, 1.9));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const dark = glossMat(0x232c45, { roughness: 0.35 }), metal = mat(0xc9d2df, { metalness: 0.85, roughness: 0.22 });
    const brass = mat(0xd8ab48, { metalness: 0.8, roughness: 0.25 });
    const AX = 0.74, LX = -1.25;

    // 백열전구(받침 위)
    const lamp = new THREE.Group(); g.add(lamp);
    const b = bulb({ on: 1 }); b.scale.setScalar(1.15); b.position.set(LX, 0.16, 0.25); lamp.add(b);
    part(roundedBoxGeometry(0.72, 0.16, 0.5, 0.04), dark, LX, 0.08, 0.25, lamp);
    // 방전관과 고전압 전원 장치
    const tubeG = new THREE.Group(); tubeG.position.set(LX, 0, 0.25); g.add(tubeG);
    part(roundedBoxGeometry(0.66, 0.22, 0.5, 0.05), dark, 0, 0.11, 0, tubeG);
    part(roundedBoxGeometry(0.12, 1.34, 0.1, 0.03), dark, 0, 0.88, -0.2, tubeG);
    for (const y of [0.3, 1.43]) {
      part(roundedBoxGeometry(0.24, 0.13, 0.34, 0.035), dark, 0, y, -0.07, tubeG);
      part(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 24), brass, 0, y + (y < 1 ? 0.09 : -0.09), 0, tubeG);
    }
    part(new THREE.SphereGeometry(0.035, 16, 12), glossMat(0xd8402f), 0.22, 0.11, 0.26, tubeG);
    const shell = part(lathe(round([[0.001, 0.4], [0.075, 0.4], [0.075, 0.6, 0.03], [0.034, 0.66, 0.02], [0.034, 1.08, 0.02], [0.075, 1.14, 0.03], [0.075, 1.33], [0.001, 1.33]]), 40), thickGlass(0xdcebf8, 0.16), 0, 0, 0, tubeG);
    shell.renderOrder = 6;
    const gas = new THREE.MeshBasicMaterial({ color: 0xc86ad8, toneMapped: false, transparent: true, opacity: 0.95 });
    part(lathe([[0.001, 0.43], [0.045, 0.45], [0.045, 0.6], [0.019, 0.68], [0.019, 1.06], [0.045, 1.14], [0.045, 1.29], [0.001, 1.31]], 24), gas, 0, 0, 0, tubeG);
    const haloCanvas = document.createElement('canvas'); haloCanvas.width = haloCanvas.height = 128;
    const hg = haloCanvas.getContext('2d'), gr = hg.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    hg.fillStyle = gr; hg.fillRect(0, 0, 128, 128);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(haloCanvas), color: 0xc86ad8, transparent: true, depthWrite: false, opacity: 0.8, toneMapped: false }));
    halo.position.set(0, AX + 0.1, 0.08); halo.scale.set(0.8, 1.15, 1); halo.userData.noFrame = true; tubeG.add(halo);

    // 간이 분광기(받침대 위의 상자 통): 왼쪽이 가는 틈, 오른쪽이 눈을 대는 곳
    const sp = new THREE.Group(); sp.position.set(0.05, AX, 0.25); g.add(sp);
    const bodyGeo = new THREE.CylinderGeometry(0.24, 0.17, 0.95, 4, 1);
    bodyGeo.rotateY(Math.PI / 4); bodyGeo.rotateZ(Math.PI / 2);
    part(bodyGeo, glossMat(0x2456c4, { roughness: 0.3 }), 0, 0, 0, sp);
    part(roundedBoxGeometry(0.05, 0.27, 0.27, 0.012), dark, -0.5, 0, 0, sp);
    part(new THREE.BoxGeometry(0.012, 0.17, 0.018), new THREE.MeshBasicMaterial({ color: 0xfff6d6 }), -0.529, 0, 0, sp);
    const eye = part(new THREE.CylinderGeometry(0.1, 0.12, 0.16, 32), dark, 0.55, 0, 0, sp); eye.rotation.z = Math.PI / 2;
    const rim = part(new THREE.TorusGeometry(0.1, 0.022, 10, 32), metal, 0.64, 0, 0, sp); rim.rotation.y = Math.PI / 2;
    part(new THREE.CylinderGeometry(0.035, 0.035, AX - 0.2, 16), metal, 0, -(AX - 0.2) / 2 - 0.16, 0, sp);
    part(new THREE.CylinderGeometry(0.2, 0.23, 0.07, 40), dark, 0, -AX + 0.035, 0, sp);

    // 광원에서 틈으로 가는 빛
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
    const ray = rodMesh(THREE, beamMat, 0.022); g.add(ray);

    // 분광기로 본 모습(크게 보여 주는 화면)
    const W = 1024, H = 400, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const x = (nm) => 50 + ((nm - 390) / 320) * (W - 100);
    let key = '';
    const draw = (i, k) => {
      const now = `${i}|${k.toFixed(2)}`;
      if (now === key) return;
      key = now;
      c.clearRect(0, 0, W, H);
      c.fillStyle = '#0a0d18'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#dfe8ff'; c.font = '800 42px Pretendard, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
      c.fillText('분광기로 본 모습', 50, 46);
      const y0 = 92, h = 220;
      c.fillStyle = '#000'; c.fillRect(50, y0, W - 100, h);
      if (k > 0) {
        c.globalAlpha = k;
        const lines = linesOf(i);
        if (!lines.length) {
          for (let px = 50; px < W - 50; px++) { c.fillStyle = rgb(waveColor(390 + ((px - 50) / (W - 100)) * 320)); c.fillRect(px, y0, 1.5, h); }
        } else {
          for (const nm of lines) {
            const col = waveColor(nm), px = x(nm);
            const glow = c.createLinearGradient(px - 24, 0, px + 24, 0);
            glow.addColorStop(0, rgb(col, 0)); glow.addColorStop(0.5, rgb(col, 0.65)); glow.addColorStop(1, rgb(col, 0));
            c.fillStyle = glow; c.fillRect(px - 24, y0, 48, h);
            c.fillStyle = rgb(col); c.fillRect(px - 5, y0, 10, h);
          }
        }
        c.globalAlpha = 1;
      } else {
        c.fillStyle = '#7f8db4'; c.font = '900 130px Pretendard, sans-serif'; c.textAlign = 'center';
        c.fillText('?', W / 2, y0 + h / 2 + 6);
      }
      c.strokeStyle = '#8f9cc4'; c.fillStyle = '#c9d4f4'; c.lineWidth = 3; c.font = '700 34px Pretendard, sans-serif'; c.textAlign = 'center';
      for (let nm = 400; nm <= 700; nm += 20) { const major = nm % 100 === 0; c.beginPath(); c.moveTo(x(nm), y0 + h); c.lineTo(x(nm), y0 + h + (major ? 22 : 11)); c.stroke(); if (major) c.fillText(String(nm), x(nm), y0 + h + 48); }
      c.textAlign = 'right';
      c.fillText('파장(nm)', W - 50, 46);
      tex.needsUpdate = true;
    };
    const SW = 3.2, SH = SW * H / W;
    part(roundedBoxGeometry(SW + 0.14, SH + 0.14, 0.07, 0.03), glossMat(0x39425c), 0, 1.62 + SH / 2, -0.62);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    screen.position.set(0, 1.62 + SH / 2, -0.578); g.add(screen);
    for (const px of [-1.4, 1.4]) part(new THREE.CylinderGeometry(0.035, 0.035, 1.62, 16), metal, px, 0.81, -0.62);

    const name = swapLabel(THREE, label, { size: 0.17 }); name.position.set(LX, 0.16, 0.85); g.add(name);
    const spL = label('간이 분광기', { size: 0.17 }); spL.position.set(0.35, 0.22, 0.75); g.add(spL);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, isBulb = !linesOf(i).length;
      lamp.visible = isBulb; tubeG.visible = !isBulb;
      const col = i === 1 ? 0xd45fd6 : 0xffb46a;
      gas.color.set(col); halo.material.color.set(col);
      name.set(R[i][0]);
      const k = ran ? 1 : running ? smooth(0.7, DUR - 0.5, t) : 0;
      const reach = ran ? 1 : running ? smooth(0.1, 0.9, t) : 0;
      ray.visible = reach > 0.02;
      beamMat.color.set(isBulb ? 0xffe9a8 : col);
      const from = V(LX + (isBulb ? 0.2 : 0.06), AX, 0.25), to = V(-0.48, AX, 0.25);
      ray.set(from, from.clone().lerp(to, reach));
      draw(i, k);
    };
    return g;
  };

  return {
    aria: '광원의 빛을 간이 분광기로 보는 3D. 위쪽 화면에 분광기로 본 스펙트럼이 나타나요.',
    controls: [{ key: 'c', label: '광원', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.32, frame: [[-1.72, 0, -0.65], [1.72, 2.98, 0.6]] } },
    readouts: [['m', Q.table.head[1]], ['l', '밝은 선의 자리(nm)']],
    read: (s) => ({ m: R[s.c][1], l: R[s.c][2] }),
    live: () => ({ m: '보는 중', l: '?' }),
    runLabel: '분광기로 보기',
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0]}의 빛은 분광기로 어떻게 보일까요?`,
      running: () => '가는 틈으로 빛이 들어가요.',
      done: () => '색이 이어지는지 끊어지는지 보고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 광원을 모두 적었어요. 밝은 선의 자리를 서로 견줘 봐요.',
    note: '분광기 속에서 보이는 모습을 위쪽 화면에 크게 옮겨 놓았어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
