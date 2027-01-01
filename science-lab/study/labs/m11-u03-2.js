// 중1 열 · 탐구 2 — 구리·철·유리 막대를 뜨거운 물에 함께 담그고 열화상 카메라로 찍기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

const DUR = 2.8;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;

// 화면 텍스처. key가 같으면 다시 그리지 않는다.
function screenTex(THREE, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  let key = null, fn = null;
  const paint = () => { c.save(); c.clearRect(0, 0, w, h); fn(c, w, h); c.restore(); tex.needsUpdate = true; };
  tex.draw = (k, f) => { if (k === key) return; key = k; fn = f; paint(); };
  document.fonts?.load('800 40px "Pretendard Variable"', '가0초').then(() => fn && paint()).catch(() => {});
  return tex;
}

export function spec(Q) {
  const R = Q.table.rows;
  const names = Q.table.head.slice(1);
  const secs = R.map((r) => parseFloat(r[0]));
  const len = R.map((r) => r.slice(1).map(parseFloat));
  const LONGEST = Math.max(...len.flat());
  // 막대 i가 s초 뒤 색이 바뀐 길이(cm). 표의 값 사이를 부드럽게 잇는다
  const reach = (i, s) => {
    const T = [0, ...secs], V = [0, ...len.map((l) => l[i])];
    let k = 1; while (k < T.length - 1 && s > T[k]) k++;
    return V[k - 1] + (V[k] - V[k - 1]) * clamp((s - T[k - 1]) / (T[k] - T[k - 1]));
  };
  const time = (c, t, ran) => {
    const from = c ? secs[c - 1] : 0;
    return from + (secs[c] - from) * (ran ? 1 : smooth(c ? 0.1 : 0.7, DUR - 0.35, t));
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, beaker, thickGlass, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(3.9, 1.9));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const BX = -0.78, WATER = 0.6, UNIT = 1.65 / LONGEST;
    const cup = beaker({ r: 0.6, h: 0.9, level: WATER, tint: 0x66b4e8, opacity: 0.3 }); cup.position.x = BX; g.add(cup);
    // 김
    const steam = puffCloud(36, { color: 0xffffff, opacity: 0.55, soft: 0.8 }); g.add(steam);
    // 막대: 구리, 철, 유리
    const mats = [
      new THREE.MeshStandardMaterial({ color: 0xd9884c, metalness: 0.9, roughness: 0.22 }),
      new THREE.MeshStandardMaterial({ color: 0x7d8796, metalness: 0.85, roughness: 0.38 }),
      new THREE.MeshPhysicalMaterial({ color: 0xcfeaf4, roughness: 0.03, transparent: true, opacity: 0.55, clearcoat: 1 }),
    ];
    const rods = new THREE.Group(); g.add(rods);
    const xs = [-0.34, 0, 0.34];
    xs.forEach((x, i) => {
      add(new THREE.CylinderGeometry(0.055, 0.055, 2.22, 24), mats[i], BX + x, 0.1 + 1.11, 0, rods);
      add(new THREE.CylinderGeometry(0.075, 0.075, 0.09, 24), glossMat(0x2f3b55), BX + x, 1.06, 0, rods);
      const l = label(names[i], { size: 0.16 }); l.position.set(BX + x, i === 1 ? 2.6 : 2.4, 0); rods.add(l);
    });
    // 세 막대를 함께 잡는 받침대와 안내 기둥
    add(roundedBoxGeometry(1.62, 0.07, 0.1, 0.025), glossMat(0x2456c4), BX, 1.06, -0.08, rods);
    const chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    for (const dx of [-0.78, 0.78]) {
      add(new THREE.CylinderGeometry(0.03, 0.03, 2.1, 16), chrome, BX + dx, 1.05, -0.08);
      add(new THREE.CylinderGeometry(0.11, 0.13, 0.06, 28), glossMat(0x2f3b55), BX + dx, 0.03, -0.08);
    }
    // 열화상 카메라(화면이 앞을 본다)와 삼각대
    const cam = new THREE.Group(); cam.position.set(0.95, 1.36, 0); cam.rotation.y = -0.14; g.add(cam);
    add(roundedBoxGeometry(1.5, 2.04, 0.2, 0.09), glossMat(0xf2b632), 0, 0, -0.06, cam);
    add(roundedBoxGeometry(1.38, 1.92, 0.06, 0.03), glossMat(0x1c2130), 0, 0, 0.04, cam);
    const tex = screenTex(THREE, 660, 920);
    add(new THREE.PlaneGeometry(1.3, 1.81), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, 0.075, cam);
    const lens = add(new THREE.CylinderGeometry(0.17, 0.19, 0.14, 32), glossMat(0x22262f), 0.2, 0.55, -0.22, cam); lens.rotation.x = Math.PI / 2;
    const leg = (a, b) => { const r = rodMesh(THREE, chrome, 0.028); r.set(a, b); r.castShadow = true; g.add(r); };
    for (const [x, z] of [[0.62, 0.34], [1.28, 0.34], [0.95, -0.46]]) leg(V(0.95, 0.38, -0.05), V(x, 0.02, z));

    const draw = (x, w, h, s, shot, live) => {
      x.fillStyle = '#10102a'; x.fillRect(0, 0, w, h);
      x.textBaseline = 'middle'; x.textAlign = 'center';
      x.fillStyle = '#fff'; x.font = FONT(40);
      x.fillText(live ? `열화상 카메라  ${Math.round(s)}초` : '열화상 카메라  촬영 전', w / 2, 46);
      const base = h - 190, CMPX = 560 / 15;
      // 뜨거운 물이 담긴 비커
      const bg = x.createLinearGradient(0, base, 0, base + 100);
      bg.addColorStop(0, '#ff6a2a'); bg.addColorStop(1, '#c22a36');
      x.fillStyle = live ? bg : '#2b2766'; x.fillRect(120, base, w - 160, 104);
      x.fillStyle = '#fff'; x.font = FONT(30, 700); x.fillText('뜨거운 물', w / 2 + 20, base + 52);
      // cm 눈금
      x.strokeStyle = '#aab4d8'; x.lineWidth = 3; x.font = FONT(28, 700);
      for (let cm = 0; cm <= 15; cm++) {
        const y = base - cm * CMPX, big = cm % 5 === 0;
        x.beginPath(); x.moveTo(big ? 64 : 78, y); x.lineTo(96, y); x.stroke();
        if (big) x.fillText(cm, 38, y);
      }
      x.fillText('cm', 40, base - 15 * CMPX - 42);
      [210, 370, 530].forEach((px, i) => {
        const L = live ? reach(i, s) : 0, top = base - 15 * CMPX - 20;
        x.fillStyle = '#3a2f86'; x.fillRect(px - 24, top, 48, base - top);
        if (L > 0.05) {
          const y = base - L * CMPX, gr = x.createLinearGradient(0, base, 0, y - 24);
          gr.addColorStop(0, '#fff5b0'); gr.addColorStop(0.35, '#ffc21e'); gr.addColorStop(0.72, '#ff6a1e'); gr.addColorStop(1, '#e0305a');
          x.fillStyle = gr; x.fillRect(px - 24, y, 48, base - y);
          const fade = x.createLinearGradient(0, y - 30, 0, y);
          fade.addColorStop(0, 'rgba(224,48,90,0)'); fade.addColorStop(1, 'rgba(224,48,90,1)');
          x.fillStyle = fade; x.fillRect(px - 24, y - 30, 48, 30);
        }
        x.fillStyle = '#fff'; x.font = FONT(36); x.fillText(names[i], px, base + 140);
        if (shot) {
          const y = base - L * CMPX;
          x.strokeStyle = '#fff'; x.lineWidth = 5; x.beginPath(); x.moveTo(px - 46, y); x.lineTo(px + 46, y); x.stroke();
          x.fillStyle = '#fff'; x.fillRect(px - 60, y - 76, 120, 52);
          x.fillStyle = '#141b5d'; x.font = FONT(38); x.fillText(R[shot - 1][i + 1], px, y - 50);
        }
      });
    };

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, moving = running || ran;
      // 첫 실행에서는 막대를 물에 내려 담근다
      const lift = c ? 0 : moving ? 0.52 * (1 - (ran ? 1 : smooth(0.05, 0.75, t))) : 0.52;
      rods.position.y = lift;
      const s = moving ? time(c, t, ran) : c ? secs[c - 1] : 0, live = moving || c > 0;
      tex.draw(`${c}|${live}|${s.toFixed(1)}|${ran}`, (x, w, h) => draw(x, w, h, s, ran ? c + 1 : 0, live));
      let n = 0;
      for (let i = 0; i < 36; i++) {
        const u = (i * 0.137 + (moving ? t : 0) * 0.28) % 1, a = i * 2.4, r = 0.4 * ((i * 0.61) % 1);
        steam.userData.set(n++, BX + Math.cos(a) * r + Math.sin(u * 6 + i) * 0.05, WATER + u * 0.8, Math.sin(a) * r + 0.12, 0.08 + u * 0.16, (1 - u) * 0.55);
      }
      steam.userData.commit(n);
    };
    return g;
  };
  return {
    aria: '구리, 철, 유리 막대를 뜨거운 물이 든 비커에 담그고 열화상 카메라 화면으로 색이 바뀐 길이를 읽는 3D.',
    controls: [{ key: 'c', label: '찍는 때', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.35, frame: [[-1.62, 0, -0.35], [1.72, 2.98, 0.35]] } },
    readouts: [['a', names[0]], ['b', names[1]], ['c', names[2]]],
    read: (s) => ({ a: R[s.c][1], b: R[s.c][2], c: R[s.c][3] }),
    runLabel: (s) => (s.c ? `${R[s.c][0]}에 찍기` : `담그고 ${R[0][0]}에 찍기`),
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => (s.c ? `${R[s.c][0]}에는 색이 바뀐 길이가 어떻게 될까요?` : '세 막대를 함께 담그면 어느 막대의 색이 가장 길게 바뀔까요?'),
      running: () => '열화상 카메라 화면에서 색이 올라가는 모습을 살펴봐요.',
      done: () => '화면에 잰 길이를 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 번을 모두 적었어요. 같은 시간에 색이 가장 길게 바뀐 막대를 찾아 봐요.',
    note: '시간은 빠르게 흘러요. 밝은 색일수록 온도가 높고, 길이는 물 위로 나온 부분에서 잰 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
