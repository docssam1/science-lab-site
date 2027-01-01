// 중1 힘의 작용 · 탐구 2 — 용수철에 추를 매달아 늘어난 길이 재기(탄성력).
import { mountLabFrame } from '../lab-frame.js';
import { rodMesh, arrowMesh } from './util.js';

const CM = 0.085, TOP = 2.25, END = 1.7, DUR = 2.2;   // 1 cm, 용수철 윗점, 추가 없을 때 아랫점

export function spec(Q) {
  const cm = Q.table.rows[0].slice(1).map(Number);     // 추 0~4 N일 때 늘어난 길이
  const weights = Q.table.head.slice(1).map(Number);
  const ext = (n, t) => cm[n] * CM * (1 - Math.exp(-3.2 * t) * Math.cos(9 * t));

  const build = ({ THREE, mat, glossMat, label, roundedBoxGeometry, labTable }) => {
    const g = new THREE.Group();
    const table = labTable(2.6, 1.4); g.add(table);
    const metal = mat(0x8f9bab, { metalness: 0.6, roughness: 0.35 });
    const base = new THREE.Mesh(roundedBoxGeometry(0.9, 0.09, 0.6, 0.02), mat(0x4a566b)); base.position.set(-0.4, 0.045, -0.15); g.add(base);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.4, 20), metal); pole.position.set(-0.62, 1.24, -0.15); pole.castShadow = true; g.add(pole);
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const arm = rodMesh(THREE, metal, 0.028); arm.set(V(-0.62, TOP + 0.05, -0.15), V(0, TOP + 0.05, 0)); g.add(arm);
    // 길이 1인 나선을 만들고 늘어난 만큼 세로로 늘인다
    const helix = new THREE.CatmullRomCurve3(Array.from({ length: 14 * 16 + 1 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return V(0.075 * Math.cos(a), -i / (14 * 16), 0.075 * Math.sin(a)); }));
    const spring = new THREE.Mesh(new THREE.TubeGeometry(helix, 14 * 24, 0.013, 8), mat(0x2456c4, { metalness: 0.4, roughness: 0.35 })); spring.position.y = TOP; spring.castShadow = true; g.add(spring);
    // 자: 0 cm가 추 없을 때의 아랫점
    const N = 14, H = N * CM, cv = document.createElement('canvas'); cv.width = 160; cv.height = 1000; const c = cv.getContext('2d');
    const pad = 30, per = (1000 - pad * 2) / N;
    c.fillStyle = '#fff6d8'; c.fillRect(0, 0, 160, 1000); c.strokeStyle = c.fillStyle = '#3a3220'; c.font = '700 34px Pretendard, sans-serif'; c.textBaseline = 'middle';
    for (let i = 0; i <= N * 2; i++) { const y = pad + (i * per) / 2; c.lineWidth = i % 2 ? 2 : 4; c.beginPath(); c.moveTo(0, y); c.lineTo(i % 2 ? 26 : 50, y); c.stroke(); if (i % 2 === 0) c.fillText(String(i / 2), 66, y); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const rh = H * (1000 / (1000 - pad * 2));
    const ruler = new THREE.Mesh(new THREE.PlaneGeometry(rh * 0.16, rh), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); ruler.position.set(0.34, END - H / 2, 0); g.add(ruler);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.03, END - H, 0.03), mat(0x8a6d1d)); post.position.set(0.34, (END - H) / 2, -0.03); g.add(post);
    const pointer = rodMesh(THREE, mat(0xc2452d), 0.01); g.add(pointer);
    // 고리와 추
    const hang = rodMesh(THREE, metal, 0.01); g.add(hang);
    const brass = glossMat(0xc8a24a, { metalness: 0.65, roughness: 0.3 });
    const make = () => { const w = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.105, 36), brass); b.castShadow = true; w.add(b);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.007, 8, 18), metal); ring.position.y = 0.068; w.add(ring); g.add(w); return w; };
    const ws = weights.slice(1).map(make);
    const up = arrowMesh(THREE, 0x2456c4), down = arrowMesh(THREE, 0xc2452d); g.add(up, down);
    const upL = label('탄성력', { size: 0.14 }), downL = label('중력', { size: 0.14 }); g.add(upL, downL);

    g.userData.set = (state, t, { running, ran }) => {
      const n = state.c, hung = (running || ran) && n > 0;
      const e = ran ? cm[n] * CM : running ? ext(n, t) : 0;
      const end = END - e;
      spring.scale.y = TOP - end;
      pointer.set(V(0.07, end, 0), V(0.3, end, 0.01));
      const bottomHook = end - 0.07; hang.set(V(0, end, 0), V(0, bottomHook, 0));
      ws.forEach((w, i) => {
        if (hung && i < n) w.position.set(0, bottomHook - 0.07 - i * 0.125, 0);
        else w.position.set(0.72 + (i % 2) * 0.3, 0.06, 0.28 - Math.floor(i / 2) * 0.32);
      });
      const mid = bottomHook - 0.07 - ((n - 1) * 0.125) / 2, len = n * 0.17;
      up.set(V(-0.2, mid, 0), V(0, 1, 0), ran ? len : 0); down.set(V(-0.34, mid, 0), V(0, -1, 0), ran ? len : 0);
      upL.visible = downL.visible = ran && n > 0;
      upL.position.set(-0.2, mid + len + 0.13, 0); downL.position.set(-0.34, mid - len - 0.13, 0);
    };
    return g;
  };

  // 적은 값으로 그래프를 그린다(가로: 추의 무게, 세로: 늘어난 길이)
  const graph = (rows) => {
    const W = 320, H = 210, x = (v) => 44 + v * 62, y = (v) => 178 - v * 12.5;
    const grid = [0, 1, 2, 3, 4].map((v) => `<line x1="${x(v)}" y1="${y(0)}" x2="${x(v)}" y2="${y(12)}" stroke="#e0e9f8"/><text x="${x(v)}" y="195" text-anchor="middle">${v}</text>`).join('')
      + [0, 3, 6, 9, 12].map((v) => `<line x1="${x(0)}" y1="${y(v)}" x2="${x(4)}" y2="${y(v)}" stroke="#e0e9f8"/><text x="36" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
    const pts = rows.map((r) => [Number(r.cells[0]), Number(r.cells[1])]);
    const line = pts.length > 1 ? `<polyline points="${pts.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" stroke="#2456c4" stroke-width="2.5"/>` : '';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="추의 무게와 늘어난 길이 그래프" font-size="12" fill="#1b2340">${grid}
      <line x1="${x(0)}" y1="${y(0)}" x2="${x(4) + 6}" y2="${y(0)}" stroke="#1b2340" stroke-width="1.5"/><line x1="${x(0)}" y1="${y(0)}" x2="${x(0)}" y2="${y(12) - 6}" stroke="#1b2340" stroke-width="1.5"/>
      ${line}${pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="5" fill="#2456c4"/>`).join('')}
      <text x="${W - 4}" y="208" text-anchor="end">추의 무게(N)</text><text x="6" y="12">늘어난 길이(cm)</text></svg>`;
  };

  return {
    aria: '스탠드에 건 용수철에 추를 매다는 3D. 자로 늘어난 길이를 읽어요.',
    controls: [{ key: 'c', label: '추의 수', options: weights.map((w, i) => [i, `${i}개`]) }],
    initial: { c: 1 },
    scene: { build, view: { theta: -0.12, phi: 1.42, frame: [[-0.85, 0, -0.35], [1.15, 2.4, 0.35]] } },
    readouts: [['w', '추의 무게'], ['l', '늘어난 길이']],
    read: (s) => ({ w: `${weights[s.c]} N`, l: `${cm[s.c]} cm` }),
    live: (s, t) => ({ w: `${weights[s.c]} N`, l: `${(ext(s.c, t) / CM).toFixed(1)} cm` }),
    runLabel: (s) => (s.c ? `추 ${s.c}개 매달기` : '눈금 확인하기'),
    duration: () => DUR,
    columns: ['추의 무게(N)', '늘어난 길이(cm)'],
    row: (s) => ({ id: s.c, order: s.c, cells: [weights[s.c], cm[s.c]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `1 N짜리 추 ${s.c}개를 매달면 용수철이 얼마나 늘어날까요?` : '추가 없을 때 용수철 끝이 자의 0 눈금에 있어요.'),
      running: () => '용수철이 흔들리다가 멈춰요.',
      done: () => '용수철 끝이 가리키는 눈금을 「표에 적기」로 남겨요.',
    },
    autoList: weights.map((_, i) => ({ c: i })),
    autoEnd: '다섯 번을 모두 적었어요. 그래프의 점들이 어떤 모양으로 놓였는지 살펴봐요.',
    note: '추 하나의 무게는 1 N이에요. 화살표는 매달린 추에 작용하는 두 힘이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
