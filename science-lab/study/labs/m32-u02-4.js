// 중3 생식과 유전 · 탐구 4 — 주머니 두 개에서 바둑알을 하나씩 100번 꺼내 유전자형 세기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.6;
// 꺼내기를 시작하는 때와 전체 길이, 한 번 날아가는 시간
const T0 = 0.3, SPAN = 4.5, FLY = 0.42;
// 결과를 모으는 판: 한 줄에 10쌍
const COLS = 10, GX = 0.28, GZ = 0.17, TZ = 0.42;

export function spec(Q) {
  const head = Q.table.head, row = Q.table.rows[0];
  const idx = [1, 2, 3];
  const counts = idx.map((i) => Number(row[i]));
  const total = counts.reduce((s, n) => s + n, 0);
  // 표의 횟수만큼 결과를 만들고 같은 순서로 섞는다
  const order = [];
  counts.forEach((n, k) => { for (let j = 0; j < n; j++) order.push({ type: idx[k], flip: j % 2 === 1 }); });
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const born = (k) => T0 + (k / total) * SPAN;
  const drawn = (t) => clamp(Math.floor(((t - T0) / SPAN) * total) + 1, 0, total);
  const landed = (t, type) => order.reduce((s, d, k) => s + (d.type === type && born(k) + FLY <= t ? 1 : 0), 0);
  // 두 알의 색: true면 검은 알(R)
  const pair = (d) => (d.type === 1 ? [true, true] : d.type === 3 ? [false, false] : d.flip ? [false, true] : [true, false]);

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, woodTexture }) => {
    const g = new THREE.Group();
    g.add(labTable(4.6, 2.5));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const font = (px) => `800 ${px}px "Pretendard Variable", Pretendard, sans-serif`;
    const canvasMesh = (w, h, pw, ph) => {
      const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
      const c = cv.getContext('2d');
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
      m.userData.text = (text, bg = '#fdfdf8', fg = '#1b2340') => {
        const key = text + bg; if (m.userData.key === key) return; m.userData.key = key;
        c.fillStyle = bg; c.fillRect(0, 0, pw, ph); c.strokeStyle = '#2f3b55'; c.lineWidth = 8; c.strokeRect(4, 4, pw - 8, ph - 8);
        let f = ph * 0.56; c.font = font(f); const tw = c.measureText(text).width; if (tw > pw * 0.9) { f *= (pw * 0.9) / tw; c.font = font(f); }
        c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, pw / 2, ph / 2 + 2); t.needsUpdate = true;
      };
      return m;
    };
    const card = (text, w, h, x, y, z) => { const m = canvasMesh(w, h, 400, Math.round(400 * h / w)); if (text) m.userData.text(text); m.position.set(x, y, z); m.rotation.x = -0.25; g.add(m); return m; };

    // 바둑알: 가운데가 볼록한 둥근 알
    const beadGeo = new THREE.SphereGeometry(1, 28, 20);
    const black = new THREE.MeshPhysicalMaterial({ color: 0x15161b, roughness: 0.16, clearcoat: 1, envMapIntensity: 1.4 });
    const white = new THREE.MeshPhysicalMaterial({ color: 0xf7f4ea, roughness: 0.2, clearcoat: 1 });
    const bead = (r, dark, parent = g) => { const m = new THREE.Mesh(beadGeo, dark ? black : white); m.scale.set(r, r * 0.55, r); m.castShadow = true; parent.add(m); return m; };

    // 천 주머니 두 개: 열린 입 안에 바둑알이 보인다
    const cloth = [0x2456c4, 0x2f8a5b];
    const bags = [-1.25, 1.25].map((x, n) => {
      const m = new THREE.MeshStandardMaterial({ color: cloth[n], roughness: 0.92, side: THREE.DoubleSide });
      const geo = new THREE.LatheGeometry([[0.001, 0], [0.38, 0.02], [0.52, 0.2], [0.5, 0.42], [0.36, 0.62], [0.34, 0.68], [0.46, 0.82]].map(([px, py]) => new THREE.Vector2(px, py)), 48);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)); const s = 1 + 0.07 * Math.sin(a * 9) * clamp(p.getY(i) * 1.4); p.setX(i, p.getX(i) * s); p.setZ(i, p.getZ(i) * s); }
      geo.computeVertexNormals();
      const bag = new THREE.Mesh(geo, m); bag.position.set(x, 0, -0.55); bag.castShadow = true; g.add(bag);
      const cord = new THREE.Mesh(new THREE.TorusGeometry(0.355, 0.028, 10, 48), glossMat(0xf2c33d, { roughness: 0.6 })); cord.rotation.x = Math.PI / 2; cord.position.set(x, 0.66, -0.55); g.add(cord);
      for (let i = 0; i < 40; i++) {
        const a = i * 2.4, rr = 0.34 * Math.sqrt((i + 0.5) / 40);
        const b = bead(0.085, i % 2 === 0); b.position.set(x + Math.cos(a) * rr, 0.6 + (i % 4) * 0.025, -0.55 + Math.sin(a) * rr); b.rotation.set(Math.sin(i) * 0.4, 0, Math.cos(i * 1.7) * 0.4);
      }
      return V(x, 0.82, -0.55);
    });

    // 지금 꺼낸 두 알을 크게 보여 주는 자리
    const big = [-0.24, 0.24].map((x) => { const m = new THREE.Mesh(beadGeo, black); m.scale.set(0.2, 0.2, 0.11); m.position.set(x, 1.22, -0.55); m.castShadow = true; g.add(m); return m; });
    const letters = [-0.24, 0.24].map((x) => { const m = canvasMesh(0.3, 0.3, 128, 128); m.position.set(x, 1.22, -0.42); g.add(m);
      // 알 위의 글자는 바탕 없이 크게 쓴다
      m.material.transparent = true;
      const cv = m.material.map.image, c = cv.getContext('2d');
      m.userData.letter = (ch, color) => { if (m.userData.ch === ch) return; m.userData.ch = ch; c.clearRect(0, 0, 128, 128); c.font = font(92); c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ch, 64, 68); m.material.map.needsUpdate = true; };
      return m; });
    const nth = card('', 0.92, 0.24, 0, 1.66, -0.55);
    const tally = card('', 1.5, 0.3, 0, 0.2, 1.2);

    // 결과를 모으는 판
    const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.5 });
    const tray = new THREE.Mesh(roundedBoxGeometry(COLS * GX + 0.16, 0.08, 5 * GZ + 0.14, 0.025), wood); tray.position.set(0, 0.04, TZ); tray.receiveShadow = true; g.add(tray);
    const felt = new THREE.Mesh(new THREE.PlaneGeometry(COLS * GX + 0.04, 5 * GZ + 0.03), new THREE.MeshStandardMaterial({ color: 0x3f7f62, roughness: 0.95 })); felt.rotation.x = -Math.PI / 2; felt.position.set(0, 0.082, TZ); felt.receiveShadow = true; g.add(felt);

    const flyers = order.map(() => {
      const f = new THREE.Group(); g.add(f);
      const a = bead(0.066, true, f), b = bead(0.066, false, f); a.position.x = -0.062; b.position.x = 0.062;
      f.visible = false;
      return { f, a, b };
    });

    const slot = (n) => V(((n % COLS) - (COLS - 1) / 2) * GX, 0.115, TZ + (Math.floor(n / COLS) - 2) * GZ);

    g.userData.set = (state, t, { running, ran }) => {
      const p = ran ? DUR : running ? t : 0;
      const type = state.g;
      const name = head[type];
      let nthType = 0, count = 0;
      flyers.forEach((F, k) => {
        const d = order[k];
        const match = d.type === type;
        const slotNo = match ? nthType++ : -1;
        const u = (p - born(k)) / FLY;
        const [c0, c1] = pair(d);
        F.a.material = c0 ? black : white; F.b.material = c1 ? black : white;
        const mid = V(0, 1.22, -0.25);
        if (match && u >= 1) { F.f.visible = true; F.f.position.copy(slot(slotNo)); count++; return; }
        F.f.visible = u > 0 && u < 1;
        if (!F.f.visible) return;
        if (u < 0.45) {
          // 두 주머니에서 나와 가운데에서 만난다
          const k2 = u / 0.45;
          F.f.position.set(0, bags[0].y + (mid.y - bags[0].y) * k2 + Math.sin(Math.PI * k2) * 0.25, bags[0].z + (mid.z - bags[0].z) * k2);
          F.a.position.x = -0.062 + bags[0].x * (1 - k2); F.b.position.x = 0.062 + bags[1].x * (1 - k2);
        } else {
          const k2 = (u - 0.45) / 0.55;
          F.a.position.x = -0.062; F.b.position.x = 0.062;
          const end = match ? slot(slotNo) : V((k % 2 ? 1 : -1) * 1.25, 0.82, -0.55);
          F.f.position.lerpVectors(mid, end, k2);
          F.f.position.y += Math.sin(Math.PI * k2) * 0.3;
        }
      });
      const n = p > 0 ? drawn(p) : 0;
      const cur = n > 0 ? order[n - 1] : null;
      big.forEach((m, k) => {
        m.visible = letters[k].visible = !!cur;
        if (!cur) return;
        const dark = pair(cur)[k];
        m.material = dark ? black : white;
        letters[k].userData.letter(dark ? 'R' : 'r', dark ? '#ffffff' : '#1b2340');
      });
      nth.userData.text(`${n}번째`, '#c8ead6', '#0d3b2a');
      tally.userData.text(`${name} 나온 횟수: ${p > 0 ? count : 0}`);
    };
    return g;
  };
  return {
    aria: '검은 바둑알 R과 흰 바둑알 r이 든 주머니 두 개에서 한 알씩 100번 꺼내며 고른 유전자형이 나온 쌍을 모으는 3D.',
    controls: [{ key: 'g', label: `셀 ${head[0]}`, options: idx.map((i) => [i, head[i]]) }],
    initial: { g: 1 },
    scene: { build, view: { theta: 0, phi: 0.93, frame: [[-1.85, 0, -0.9], [1.85, 1.7, 1.35]] } },
    readouts: [['g', head[0]], ['n', row[0]]],
    read: (s) => ({ g: head[s.g], n: row[s.g] }),
    live: (s, t) => ({ g: head[s.g], n: String(landed(t, s.g)) }),
    runLabel: '바둑알 100번 꺼내기',
    duration: () => DUR,
    columns: [head[0], row[0]],
    row: (s) => ({ id: s.g, order: s.g, cells: [head[s.g], row[s.g]] }),
    tips: {
      ready: (s) => `100번 가운데 ${head[s.g]}는 몇 번쯤 나올까요?`,
      running: () => '두 주머니에서 한 알씩 꺼내고, 센 뒤에는 다시 넣어요.',
      done: () => '판에 모인 쌍의 횟수를 「표에 적기」로 남겨요.',
    },
    autoList: idx.map((i) => ({ g: i })),
    autoEnd: '세 유전자형을 모두 적었어요. 횟수를 견주어 흰색 표현형의 비율을 구해 봐요.',
    note: '100번을 빠르게 보여 줘요. 꺼낸 알은 다시 주머니에 넣어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
