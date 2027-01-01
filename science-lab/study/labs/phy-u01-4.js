// 고2 물리 힘과 에너지 · 탐구 4 — 고무공을 떨어뜨려 튀어 오른 최고 높이 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

// 1 m의 화면 높이, 1 m를 떨어지는 화면 시간, 공 반지름
const M = 2.3, FALL = 0.72, RB = 0.12;

export function spec(Q) {
  const names = Q.table.head.slice(1);
  const high = Q.table.rows[0].slice(1);
  const energy = Q.table.rows[1].slice(1);
  const H = high.map(Number);
  const tf = (h) => FALL * Math.sqrt(h / H[0]);
  // i번째 최고점까지의 움직임
  const duration = (i) => {
    if (!i) return 2;
    let d = 0.3 + tf(H[0]);
    for (let j = 1; j < i; j++) d += 2 * tf(H[j]);
    return d + tf(H[i]) + 0.35;
  };
  // 시각 → { y: 공 밑면 높이(m), top: 지금 날아가는 곡선의 최고 높이, n: 지금까지 튄 횟수, squash }
  const motion = (i, t) => {
    if (!i) return { y: H[0] * smooth(0.2, 1.6, t), top: H[0], n: 0, squash: 0 };
    let u = t - 0.3;
    if (u <= 0) return { y: H[0], top: H[0], n: 0, squash: 0 };
    const near = (s) => clamp(1 - Math.abs(s) / 0.07);
    if (u < tf(H[0])) return { y: H[0] * (1 - (u / tf(H[0])) ** 2), top: H[0], n: 0, squash: near(u - tf(H[0])) };
    u -= tf(H[0]);
    for (let j = 1; j <= i; j++) {
      const a = tf(H[j]), whole = j < i ? 2 * a : a;
      if (u < whole || j === i) {
        const s = Math.min(u, whole);
        return { y: H[j] * (1 - ((s - a) / a) ** 2), top: H[j], n: j, squash: near(s) + (j < i ? near(s - 2 * a) : 0) };
      }
      u -= whole;
    }
    return { y: 0, top: 0, n: i, squash: 0 };
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, ball }) => {
    const g = new THREE.Group();
    g.add(labTable(3.6, 1.7));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const iron = mat(0x2f3b55, { metalness: 0.5, roughness: 0.38 });
    // 단단한 바닥판
    part(roundedBoxGeometry(1.1, 0.07, 0.9, 0.02), mat(0x8b96a8, { metalness: 0.4, roughness: 0.35 }), 0, 0.035, 0);
    const FLOOR = 0.07;
    const yOf = (h) => FLOOR + h * M;
    // 1 m 자(0~1.10 m)
    const cv = document.createElement('canvas'); cv.width = 160; cv.height = 1200; const c = cv.getContext('2d');
    c.fillStyle = '#ffd95c'; c.fillRect(0, 0, 160, 1200); c.strokeStyle = '#2b2410'; c.fillStyle = '#1c1707';
    c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = '800 44px "Pretendard Variable", "Pretendard", sans-serif';
    const SPAN = 1.1, py = (h) => 1200 * (1 - h / SPAN);
    for (let i = 0; i <= 110; i++) {
      const y = py(i / 100), big = i % 10 === 0;
      c.lineWidth = big ? 7 : i % 5 === 0 ? 4 : 2;
      c.beginPath(); c.moveTo(0, y); c.lineTo(big ? 58 : i % 5 === 0 ? 40 : 24, y); c.stroke();
      if (big && i && i < 110) c.fillText((i / 100).toFixed(1), 152, y);
    }
    c.textAlign = 'center'; c.fillText('m', 110, 28);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const RX = -0.44, W = 0.3;
    part(roundedBoxGeometry(W, SPAN * M, 0.04, 0.008), glossMat(0xe5b93a), RX, FLOOR + SPAN * M / 2, -0.1);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(W, SPAN * M), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 }));
    face.position.set(RX, FLOOR + SPAN * M / 2, -0.078); g.add(face);
    part(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 32), iron, RX, 0.025, -0.14);

    const b = ball({ r: RB, kind: 'rubber' }); g.add(b);
    const hand = new THREE.Group(); g.add(hand);
    // 공을 잡는 집게
    const steel = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    for (const s of [-1, 1]) part(roundedBoxGeometry(0.035, 0.2, 0.09, 0.012), glossMat(0x2456c4), s * (RB + 0.018), 0, 0, hand);
    part(roundedBoxGeometry(0.44, 0.05, 0.09, 0.015), steel, 0.08, 0.11, 0, hand);
    part(new THREE.CylinderGeometry(0.022, 0.022, 0.4, 12), steel, 0.48, 0.11, 0, hand).rotation.z = Math.PI / 2;
    part(new THREE.CylinderGeometry(0.03, 0.03, SPAN * M + 0.3, 16), steel, 0.68, (SPAN * M + 0.3) / 2, 0);
    part(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 32), iron, 0.68, 0.025, 0);

    // 고속 촬영용 휴대 전화(삼각대)
    const phone = new THREE.Group(); phone.position.set(1.3, 0, 0.3); phone.rotation.y = -0.75; g.add(phone);
    part(roundedBoxGeometry(0.32, 0.6, 0.05, 0.035), glossMat(0x222b3d), 0, 0.96, 0, phone);
    part(new THREE.PlaneGeometry(0.28, 0.54), mat(0x8fc4ef, { roughness: 0.15, emissive: 0x3a6f9c, emissiveIntensity: 0.5 }), 0, 0.96, 0.027, phone);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const leg = part(new THREE.CylinderGeometry(0.014, 0.018, 0.72, 10), iron, Math.cos(a) * 0.14, 0.33, Math.sin(a) * 0.14, phone);
      leg.rotation.set(-Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4);
    }

    // 지금까지의 최고점 표시
    const marks = H.map((h, i) => {
      const o = new THREE.Group(); o.position.y = yOf(h); g.add(o);
      const color = i ? 0xe0362a : 0x2456c4;
      const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 });
      const dash = new THREE.Group(); o.add(dash);
      for (let k = 0; k < 8; k++) part(new THREE.BoxGeometry(0.055, 0.012, 0.012), m, -0.26 + k * 0.085, 0, -0.05, dash).castShadow = false;
      const tip = part(new THREE.ConeGeometry(0.045, 0.12, 18), mat(color, { emissive: color, emissiveIntensity: 0.35 }), RX - W / 2 - 0.08, 0, -0.06, o);
      tip.rotation.z = -Math.PI / 2;
      return o;
    });
    // 에너지 막대: 위치 에너지와 운동 에너지
    const bars = [0x2456c4, 0x1f8a5b].map((color, i) => {
      const x = -1.25 + i * 0.36;
      part(new THREE.CylinderGeometry(0.15, 0.16, 0.05, 32), iron, x, 0.025, 0);
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, H[0] * M, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xcfe4ee, transparent: true, opacity: 0.22, roughness: 0.05, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }));
      glass.position.set(x, 0.05 + H[0] * M / 2, 0); g.add(glass);
      part(new THREE.TorusGeometry(0.11, 0.008, 8, 40), steel, x, 0.05 + H[0] * M, 0).rotation.x = Math.PI / 2;
      const fill = part(new THREE.CylinderGeometry(0.095, 0.095, 1, 32), glossMat(color), x, 0.05, 0);
      return fill;
    });
    const l1 = label('위치', { size: 0.17 }), l2 = label('운동', { size: 0.17 }); g.add(l1, l2);
    l1.position.set(-1.38, yOf(H[0]) + 0.22, 0); l2.position.set(-0.8, yOf(H[0]) + 0.02, 0);
    const tags = new Map();

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c;
      const moving = running || ran;
      const m = moving ? motion(i, ran ? duration(i) : t) : { y: i ? H[0] : 0, top: i ? H[0] : 0, n: 0, squash: 0 };
      const q = clamp(m.squash);
      b.scale.set(1 + 0.22 * q, 1 - 0.28 * q, 1 + 0.22 * q);
      b.position.set(0, yOf(Math.max(0, m.y)), 0);
      hand.position.set(0, yOf(H[0]) + RB, 0);
      hand.visible = i > 0 && (!moving || (running && t < 0.3));
      marks.forEach((o, k) => { o.visible = moving && (k === 0 ? m.n >= 0 && (i > 0 || ran) : k < m.n || (ran && k <= i)); });
      // 막대 길이: 위치 에너지는 높이에, 운동 에너지는 이번 곡선에서 내려온 높이에 비례
      const values = [m.y, moving && i ? Math.max(0, m.top - m.y) : 0];
      bars.forEach((f, k) => {
        const h = Math.max(0.001, values[k] * M);
        f.scale.y = h; f.position.y = 0.05 + h / 2; f.visible = values[k] > 0.005;
      });
      tags.forEach((l) => { l.visible = false; });
      if (ran) {
        const text = `${high[i]} m`;
        if (!tags.has(text)) { const l = label(text, { size: 0.19 }); g.add(l); tags.set(text, l); }
        const l = tags.get(text); l.visible = true; l.position.set(0.3, yOf(H[i]) + 0.22, 0);
      }
    };
    return g;
  };
  return {
    aria: '자 옆에서 고무공을 떨어뜨려 튀어 오른 최고 높이를 재는 3D. 두 막대가 에너지의 변화를 보여 줘요.',
    controls: [{ key: 'c', label: '볼 곳', options: names.map((n, i) => [i, i ? `${n}번째 튄 곳` : n]) }],
    shape: 'tall',
    initial: { c: 1 },
    scene: { build, view: { theta: 0, phi: 1.44, frame: [[-1.5, 0, -0.2], [1.55, 2.85, 0.35]] } },
    readouts: [['n', '튄 횟수'], ['h', '최고 높이'], ['e', '위치 에너지']],
    read: (s) => ({ n: names[s.c], h: `${high[s.c]} m`, e: `${energy[s.c]} J` }),
    live: (s, t) => { const m = motion(s.c, t); return { n: m.n ? String(m.n) : names[0], h: `지금 ${Math.max(0, m.y).toFixed(2)} m`, e: '재는 중' }; },
    runLabel: (s) => (s.c ? '공 놓기' : '처음 높이로 들어 올리기'),
    duration: (s) => Math.max(2, duration(s.c)),
    columns: ['튄 횟수', Q.table.rows[0][0], Q.table.rows[1][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], high[s.c], energy[s.c]] }),
    tips: {
      ready: (s) => (s.c ? `공을 놓으면 ${names[s.c]}번째에는 어디까지 튀어 오를까요?` : '공을 바닥에서 들어 올려 처음 높이를 맞춰요.'),
      running: () => '공의 높이와 두 막대를 함께 봐요.',
      done: () => '최고 높이와 위치 에너지를 「표에 적기」로 남겨요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '네 번을 모두 적었어요. 튈 때마다 최고 높이가 앞의 값의 몇 배인지 계산해 봐요.',
    note: '공은 눈에 잘 보이게 천천히 움직여요. 파란 막대는 위치 에너지, 초록 막대는 운동 에너지예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
