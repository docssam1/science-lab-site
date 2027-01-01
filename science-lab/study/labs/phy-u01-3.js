// 고2 물리 힘과 에너지 · 탐구 3 — 수레 A를 멈춰 있는 수레 B에 부딪쳐 붙여 보내고 운동 센서로 속도 재기.
import { mountLabFrame } from '../lab-frame.js';

// 1 m/s를 화면에서 1초에 몇 칸으로 보이는지, 부딪치기까지 걸리는 시간, 부딪친 뒤 보여 주는 시간
const K = 1.4, HIT = 1.3, AFTER = 1.9, DUR = HIT + AFTER + 0.2;
// B의 처음 가운데 자리, 두 수레가 붙었을 때 가운데 사이
const BX = 0.35, GAP = 1.0;

export function spec(Q) {
  // [실험, A의 질량, B의 질량, 충돌 전 속도, 충돌 후 속도]
  const R = Q.table.rows;
  const N = (s, i) => Number(R[s][i]);
  // 시각 → 두 수레의 가운데 자리
  const place = (c, t) => {
    const v0 = N(c, 3) * K, v1 = N(c, 4) * K;
    const start = BX - GAP - v0 * (HIT - 0.2);
    if (t <= HIT) { const a = start + v0 * Math.max(0, t - 0.2); return [a, BX]; }
    const d = v1 * Math.min(AFTER, t - HIT);
    return [BX - GAP + d, BX + d];
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, track, cart }) => {
    const g = new THREE.Group();
    g.add(labTable(6.2, 2.2));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const rail = track({ len: 4.5, low: 0.12, width: 0.62, wood: false }); g.add(rail);
    part(roundedBoxGeometry(0.06, 0.14, 0.56, 0.015), glossMat(0x2f3b55), -2.27, 0.17, 0);
    const Y = rail.at(0, 0).y;

    // 운동 센서(양 끝): 둥근 초음파 창과 표시등
    const sensors = [-1, 1].map((s) => {
      const o = new THREE.Group(); o.position.set(s * 2.52, 0, 0); g.add(o);
      part(new THREE.CylinderGeometry(0.2, 0.24, 0.06, 32), glossMat(0x2f3b55), 0, 0.03, 0, o);
      part(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 16), mat(0xcfd6e2, { metalness: 0.85, roughness: 0.25 }), 0, 0.16, 0, o);
      part(roundedBoxGeometry(0.2, 0.28, 0.4, 0.06), glossMat(0xf2b632), 0, 0.38, 0, o);
      const disc = part(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 32), mat(0x9aa6b6, { metalness: 0.8, roughness: 0.35 }), -s * 0.11, 0.37, 0, o);
      disc.rotation.z = Math.PI / 2;
      for (const r of [0.04, 0.075]) { const t = part(new THREE.TorusGeometry(r, 0.006, 6, 32), mat(0x2f3b55), -s * 0.128, 0.37, 0, o); t.rotation.y = Math.PI / 2; }
      const led = part(new THREE.SphereGeometry(0.025, 16, 12), new THREE.MeshStandardMaterial({ color: 0x3a6b4a, emissive: 0x35ff7a, emissiveIntensity: 0 }), 0, 0.535, 0.1, o);
      // 나가는 초음파
      const waves = [0, 1, 2].map(() => {
        const w = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.008, 6, 40, Math.PI * 0.8), new THREE.MeshBasicMaterial({ color: 0x2e8fd8, transparent: true, opacity: 0.6, depthWrite: false }));
        w.rotation.z = s < 0 ? -Math.PI * 0.4 : Math.PI * 0.6; w.position.set(0, 0.37, 0); o.add(w); return w;
      });
      return { s, led, waves };
    });

    // 수레 두 대: 앞 범퍼가 마주 보게
    const carts = [cart({ color: 0x2456c4 }), cart({ color: 0xc2452d })];
    carts[1].rotation.y = Math.PI;
    carts.forEach((o) => { o.position.y = Y; g.add(o); });
    // 벨크로
    carts.forEach((o, i) => part(new THREE.BoxGeometry(0.02, 0.08, 0.18), mat(i ? 0x22262f : 0x4a4f5b, { roughness: 1 }), 0.505, 0.17, 0, o.children[0]));
    // 500 g 추
    const brass = mat(0xd8ab48, { metalness: 0.85, roughness: 0.25 });
    const weights = carts.map((o) => {
      const w = new THREE.Group(); o.children[0].add(w);
      part(roundedBoxGeometry(0.42, 0.18, 0.28, 0.04), brass, 0, 0.35, 0, w);
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const c = cv.getContext('2d');
      c.fillStyle = '#3d2c06'; c.font = '800 66px "Pretendard Variable", "Pretendard", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('500 g', 128, 50);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.14), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
      tag.position.set(0, 0.35, o === carts[1] ? -0.142 : 0.142);
      if (o === carts[1]) tag.rotation.y = Math.PI;
      w.add(tag);
      return w;
    });

    // 컴퓨터 화면: 속도-시간 그래프
    const sc = document.createElement('canvas'); sc.width = 960; sc.height = 420; const s = sc.getContext('2d');
    const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; st.anisotropy = 8;
    const pc = new THREE.Group(); pc.position.set(0, 0, -0.78); pc.scale.set(1.28, 1.28, 1.28); g.add(pc);
    part(roundedBoxGeometry(2.64, 1.22, 0.08, 0.05), glossMat(0x222b3d), 0, 1.4, 0, pc);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.094), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); face.position.set(0, 1.4, 0.045); pc.add(face);
    part(roundedBoxGeometry(0.22, 0.7, 0.07, 0.03), mat(0xb9c3d1, { metalness: 0.7, roughness: 0.3 }), 0, 0.44, -0.04, pc);
    part(roundedBoxGeometry(0.9, 0.05, 0.36, 0.02), mat(0xb9c3d1, { metalness: 0.7, roughness: 0.3 }), 0, 0.025, 0, pc);
    let last = '';
    const graph = (c, upto) => {
      const key = `${c}|${upto.toFixed(2)}`;
      if (key === last) return;
      last = key;
      s.fillStyle = '#fbfcff'; s.fillRect(0, 0, 960, 420);
      const x = (t) => 110 + (t / DUR) * 820, y = (v) => 340 - (v / 0.8) * 300;
      s.strokeStyle = '#dbe5f5'; s.lineWidth = 3;
      for (const v of [0.2, 0.4, 0.6, 0.8]) { s.beginPath(); s.moveTo(110, y(v)); s.lineTo(930, y(v)); s.stroke(); }
      s.strokeStyle = '#1b2340'; s.lineWidth = 5; s.beginPath(); s.moveTo(110, 30); s.lineTo(110, 340); s.lineTo(940, 340); s.stroke();
      s.fillStyle = '#1b2340'; s.textBaseline = 'middle'; s.textAlign = 'right'; s.font = '700 38px "Pretendard Variable", "Pretendard", sans-serif';
      for (const v of [0, 0.2, 0.4, 0.6, 0.8]) s.fillText(v.toFixed(1), 96, y(v));
      s.textAlign = 'center'; s.fillText('시간', 520, 386);
      s.textAlign = 'left'; s.fillText('속도(m/s)', 130, 30);
      s.fillStyle = '#2456c4'; s.fillText('— A', 700, 30); s.fillStyle = '#c2452d'; s.fillText('— B', 820, 30);
      const line = (color, width, dash, value) => {
        s.strokeStyle = color; s.lineWidth = width; s.setLineDash(dash); s.beginPath();
        let first = true;
        for (let t = 0.2; t <= upto + 1e-6; t += 0.02) { const v = value(t); if (first) s.moveTo(x(t), y(v)); else s.lineTo(x(t), y(v)); first = false; }
        s.stroke(); s.setLineDash([]);
      };
      const v0 = N(c, 3), v1 = N(c, 4);
      if (upto > 0.2) {
        line('#2456c4', 12, [], (t) => (t <= HIT ? v0 : v1));
        line('#c2452d', 7, [22, 14], (t) => (t <= HIT ? 0 : v1));
      }
      st.needsUpdate = true;
    };

    const tags = ['A', 'B'].map((n) => { const l = label(`수레 ${n}`, { size: 0.19 }); g.add(l); return l; });
    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, now = ran ? DUR : running ? t : 0;
      const [a, b] = place(c, now);
      carts[0].position.x = a; carts[1].position.x = b;
      const start = place(c, 0);
      carts.forEach((o, i) => {
        const dist = Math.abs([a, b][i] - start[i]);
        o.children[0].children.forEach((w) => { if (w.isGroup && !weights.includes(w)) w.rotation.z = -dist / 0.095; });
      });
      weights.forEach((w, i) => { w.visible = N(c, i + 1) >= 1; });
      tags[0].position.set(a, 0.86, 0.15); tags[1].position.set(b, 0.86, 0.15);
      graph(c, now);
      sensors.forEach((q) => {
        q.led.material.emissiveIntensity = running || ran ? 2 : 0;
        q.waves.forEach((w, i) => {
          const u = (now * 1.8 + i / 3) % 1;
          w.visible = running;
          w.position.x = -q.s * (0.16 + u * 0.4); w.scale.setScalar(0.5 + u * 0.8);
          w.material.opacity = 0.7 * (1 - u);
        });
      });
    };
    return g;
  };
  return {
    aria: '레일 위에서 수레 A가 멈춰 있는 수레 B에 부딪쳐 붙어 움직이는 3D. 운동 센서가 속도를 재요.',
    controls: [{ key: 'c', label: '실험', options: R.map((r, i) => [i, `${r[0]}번 · A ${r[1]} kg, B ${r[2]} kg`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 1.2, frame: [[-2.65, 0, -0.7], [2.65, 2.5, 0.35]] } },
    readouts: [['a', 'A의 질량'], ['b', 'B의 질량'], ['v0', '충돌 전 A의 속도'], ['v1', '충돌 후 속도']],
    read: (s) => ({ a: `${R[s.c][1]} kg`, b: `${R[s.c][2]} kg`, v0: `${R[s.c][3]} m/s`, v1: `${R[s.c][4]} m/s` }),
    live: (s, t) => ({ a: `${R[s.c][1]} kg`, b: `${R[s.c][2]} kg`, v0: t > 0.2 ? `${R[s.c][3]} m/s` : '재는 중', v1: t > HIT + 0.3 ? `${R[s.c][4]} m/s` : '재는 중' }),
    runLabel: 'A 밀기',
    duration: () => DUR,
    columns: ['실험', 'A의 질량(kg)', 'B의 질량(kg)', '충돌 전 A의 속도(m/s)', '충돌 후 속도(m/s)'],
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `A는 ${R[s.c][1]} kg, B는 ${R[s.c][2]} kg이에요. A를 밀어 붙이면 속도가 어떻게 될까요?`,
      running: () => 'A가 B에 부딪쳐 붙어요. 화면의 속도 그래프를 잘 봐요.',
      done: () => '질량과 충돌 전후 속도를 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 번을 모두 적었어요. 실험마다 충돌 전과 후의 (질량 × 속도) 합을 계산해 봐요.',
    note: '수레 하나의 질량은 0.5 kg이고, 추를 얹으면 1.0 kg이에요. 초음파는 눈에 보이게 그린 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
