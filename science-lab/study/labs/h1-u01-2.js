// 고1 과학의 기초 · 탐구 2 — 스마트 기기의 거리 측정 앱으로 같은 거리를 다섯 번 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const SCAN0 = 0.3, SCAN1 = 1.5, DUR = 2.4;
// 화면에서 1 m의 길이
const M = 0.8;

export function spec(Q) {
  // head: ['횟수', '1'…'5'], rows: [['거리(m)', …]]
  const H = Q.table.head, R = Q.table.rows;
  const runs = H.slice(1).map((_, i) => i + 1);
  const values = R[0].slice(1).map(Number);
  // 확대 눈금판의 범위(표의 값이 모두 들어가게)
  const LO = Math.floor((Math.min(...values) - 0.02) * 10) / 10;
  const HI = Math.ceil((Math.max(...values) + 0.02) * 10) / 10;
  // 두 점 사이의 거리(m): 줄자 5 m
  const LEN = 5;
  const X0 = -(LEN * M) / 2, X1 = (LEN * M) / 2;
  const font = (w, s) => `${w} ${s}px "Pretendard Variable", "Pretendard", sans-serif`;
  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(5.6, 2.4));
    const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const metal = mat(0x9aa6b6, { metalness: 0.88, roughness: 0.25 });
    const navy = glossMat(0x2a2f3d, { roughness: 0.4 });
    const canvas = (w, h) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return { x: c.getContext('2d'), t };
    };
    const face = (tex, w, h, x, y, z, to = g) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); m.position.set(x, y, z); to.add(m); return m; };
    // 책상 위에 편 5 m 줄자
    const TW = 2048, TH = 112;
    const tape = canvas(TW, TH);
    const drawTape = () => {
      const x = tape.x;
      x.fillStyle = '#ffd23c'; x.fillRect(0, 0, TW, TH);
      x.strokeStyle = '#1c1707'; x.fillStyle = '#1c1707'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 0; i <= LEN * 10; i++) {
        const u = 4 + (i / (LEN * 10)) * (TW - 8), big = i % 10 === 0;
        x.lineWidth = big ? 7 : 3; x.beginPath(); x.moveTo(u, 0); x.lineTo(u, big ? 44 : i % 5 === 0 ? 34 : 22); x.stroke();
        if (big) { x.font = font(800, 46); x.fillText(`${i / 10} m`, clamp(u, 46, TW - 46), 78); }
      }
      tape.t.needsUpdate = true;
    };
    drawTape();
    const strip = face(tape.t, LEN * M, 0.23, 0, 0.012, 0.55); strip.rotation.x = -Math.PI / 2;
    part(roundedBoxGeometry(0.28, 0.24, 0.12, 0.05), glossMat(0xc2452d, { roughness: 0.35 }), X0 - 0.17, 0.12, 0.55);
    // 두 점
    [X0, X1].forEach((x) => {
      part(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 32), glossMat(0x2456c4), x, 0.008, 0.28);
      part(new THREE.SphereGeometry(0.035, 16, 12), glossMat(0x2456c4), x, 0.04, 0.28);
    });
    // 스마트 기기와 거치대
    const phone = new THREE.Group(); phone.position.set(X0, 0, 0); phone.rotation.y = 0.28; g.add(phone);
    part(roundedBoxGeometry(0.5, 0.06, 0.42, 0.025), navy, 0, 0.03, 0, phone);
    part(new THREE.CylinderGeometry(0.028, 0.028, 0.42, 16), metal, 0, 0.25, -0.05, phone);
    part(roundedBoxGeometry(0.76, 1.34, 0.09, 0.08), mat(0x3a4258, { metalness: 0.7, roughness: 0.25 }), 0, 1.08, -0.02, phone);
    part(roundedBoxGeometry(0.72, 1.3, 0.02, 0.07), mat(0x0c1020, { roughness: 0.15 }), 0, 1.08, 0.032, phone);
    const app = canvas(340, 620);
    face(app.t, 0.66, 1.2, 0, 1.08, 0.045, phone);
    let lastApp = '';
    const drawApp = (text, n) => {
      const key = `${text}|${n}`;
      if (key === lastApp) return;
      lastApp = key;
      const x = app.x;
      x.fillStyle = '#f2f6fd'; x.fillRect(0, 0, 340, 620);
      x.fillStyle = '#243184'; x.fillRect(0, 0, 340, 96);
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = '#ffffff'; x.font = font(800, 40); x.fillText('거리 측정', 170, 50);
      x.fillStyle = '#c9d6ec'; x.fillRect(24, 120, 292, 250);
      x.fillStyle = '#b08a55'; x.fillRect(24, 290, 292, 80);
      x.strokeStyle = '#ff7a1a'; x.lineWidth = 6;
      x.beginPath(); x.arc(170, 260, 34, 0, Math.PI * 2); x.moveTo(170, 206); x.lineTo(170, 238); x.moveTo(170, 282); x.lineTo(170, 314); x.moveTo(116, 260); x.lineTo(148, 260); x.moveTo(192, 260); x.lineTo(224, 260); x.stroke();
      x.fillStyle = '#1b2340'; x.font = font(700, 34); x.fillText(`${n}번째`, 170, 420);
      x.font = font(800, text.length > 4 ? 78 : 88); x.fillText(text, 170, 500);
      x.font = font(700, 40); x.fillText('m', 170, 570);
      app.t.needsUpdate = true;
    };
    // 반대쪽 점의 표적판
    part(roundedBoxGeometry(0.4, 0.06, 0.4, 0.025), navy, X1, 0.03, 0);
    part(new THREE.CylinderGeometry(0.028, 0.028, 0.9, 16), metal, X1, 0.48, 0);
    const target = new THREE.Group(); target.position.set(X1, 0.95, 0); target.rotation.y = -0.6; g.add(target);
    part(roundedBoxGeometry(0.07, 0.55, 0.55, 0.025), glossMat(0xf4f6fb, { roughness: 0.4 }), 0, 0, 0, target);
    [[0.2, 0xc2452d], [0.135, 0xffffff], [0.07, 0xc2452d]].forEach(([r, c], i) => { const d = new THREE.Mesh(new THREE.CircleGeometry(r, 32), new THREE.MeshBasicMaterial({ color: c })); d.position.x = -0.038 - i * 0.002; d.rotation.y = -Math.PI / 2; target.add(d); });
    // 측정 빛줄기
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.75, toneMapped: false, depthWrite: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 10), beamMat); beam.rotation.z = Math.PI / 2; g.add(beam);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshBasicMaterial({ color: 0xff7a1a, toneMapped: false })); g.add(dot);
    // 두 번째 점 둘레를 크게 본 눈금판(잰 값이 가리키는 자리)
    const BW = 2.5, PW = 1000, PH = 340;
    const zoom = canvas(PW, PH);
    part(roundedBoxGeometry(BW + 0.1, 0.94, 0.07, 0.04), glossMat(0x243184, { roughness: 0.4 }), 0.35, 1.62, -0.6);
    [-0.6, 1.3].forEach((x) => part(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 14), metal, x, 0.6, -0.64));
    face(zoom.t, BW, 0.85, 0.35, 1.62, -0.56);
    let lastZoom = '';
    const px = (v) => 80 + ((v - LO) / (HI - LO)) * (PW - 160);
    const drawZoom = (v) => {
      const key = String(v);
      if (key === lastZoom) return;
      lastZoom = key;
      const x = zoom.x;
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, PW, PH);
      x.fillStyle = '#1b2340'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = font(800, 44); x.fillText('줄자 5 m 눈금 둘레를 크게 보기', PW / 2, 42);
      x.fillStyle = '#ffd23c'; x.fillRect(40, 178, PW - 80, 96);
      x.strokeStyle = '#1c1707'; x.fillStyle = '#1c1707';
      const n = Math.round((HI - LO) * 100);
      for (let i = 0; i <= n; i++) {
        const cm = Math.round(LO * 100) + i, u = px(cm / 100), big = cm % 10 === 0;
        x.lineWidth = big ? 7 : 3; x.beginPath(); x.moveTo(u, 178); x.lineTo(u, big ? 226 : cm % 5 === 0 ? 214 : 200); x.stroke();
        if (cm % 5 === 0) { x.font = font(big ? 800 : 600, big ? 46 : 34); x.fillText((cm / 100).toFixed(2), u, 308); }
      }
      if (v != null) {
        const u = px(v);
        x.fillStyle = '#c2452d';
        x.beginPath(); x.moveTo(u, 184); x.lineTo(u - 30, 128); x.lineTo(u + 30, 128); x.closePath(); x.fill();
        x.fillRect(u - 4, 178, 8, 96);
        x.font = font(800, 50); x.fillText(`앱 ${v.toFixed(2)} m`, clamp(u, 150, PW - 150), 96);
      }
      zoom.t.needsUpdate = true;
    };
    document.fonts?.load('800 40px "Pretendard Variable"').then(() => { drawTape(); lastApp = ''; lastZoom = ''; drawApp('---', 1); drawZoom(null); }).catch(() => {});
    const tags = [['스마트 기기', X0, 1.93, 0], ['표적판', X1 + 0.1, 0.42, 0.25], ['줄자', 0.4, 0.02, 1.08]];
    tags.forEach(([s, x, y, z]) => { const l = label(s, { size: 0.15 }); l.position.set(x, y, z); g.add(l); });

    g.userData.set = (state, t, { running, ran }) => {
      const v = values[state.n - 1];
      const done = ran || (running && t >= SCAN1);
      const p = ran ? 1 : running ? smooth(SCAN0, SCAN1 - 0.15, t) : 0;
      const from = V(X0 + 0.4, 0.95, 0), to = V(X1 - 0.05, 0.95, 0);
      const end = from.clone().lerp(to, p);
      beam.visible = p > 0;
      dot.visible = p > 0;
      beam.scale.y = Math.max(0.001, end.x - from.x);
      beam.position.set((from.x + end.x) / 2, 0.95, 0);
      dot.position.copy(end);
      beamMat.opacity = done ? 0.45 : 0.85;
      drawApp(done ? v.toFixed(2) : running && t > SCAN0 ? '…' : '---', state.n);
      drawZoom(done ? v : null);
    };
    return g;
  };
  // 적은 값을 수직선 위의 점으로
  const dots = (rows) => {
    if (!rows.length) return '';
    const W = 320, x = (v) => 24 + ((v - LO) / (HI - LO)) * (W - 48);
    const count = {};
    const marks = rows.map((r) => {
      const v = Number(r.cells[1]); const k = r.cells[1]; count[k] = (count[k] || 0) + 1;
      return `<circle cx="${x(v)}" cy="${64 - count[k] * 13}" r="5.5" fill="#2456c4"/>`;
    }).join('');
    const ticks = Array.from({ length: Math.round((HI - LO) * 20) + 1 }, (_, i) => LO + i * 0.05)
      .map((v) => `<path d="M${x(v)} 64v6" stroke="#5b6584"/><text x="${x(v)}" y="84" font-size="11" text-anchor="middle" fill="#5b6584">${v.toFixed(2)}</text>`).join('');
    return `<svg viewBox="0 0 ${W} 92" role="img" aria-label="잰 값을 수직선에 찍은 점 그림" style="width:100%;max-width:420px"><path d="M14 64H${W - 14}" stroke="#5b6584"/>${ticks}${marks}</svg>`;
  };
  return {
    aria: '스마트 기기의 거리 측정 앱으로 두 점 사이를 재는 3D. 잰 값을 줄자 눈금과 견줘요.',
    controls: [{ key: 'n', label: '몇 번째', options: runs.map((n) => [n, `${H[n]}번째`]) }],
    initial: { n: 1 },
    scene: { build, view: { theta: 0, phi: 1.12, frame: [[X0 - 0.45, 0, -0.65], [X1 + 0.35, 2.15, 1.1]] } },
    readouts: [['d', R[0][0]]],
    read: (s) => ({ d: R[0][s.n] }),
    runLabel: '앱으로 거리 재기',
    duration: () => DUR,
    columns: [H[0], R[0][0]],
    row: (s) => ({ id: s.n, order: s.n, cells: [H[s.n], R[0][s.n]] }),
    after: dots,
    tips: {
      ready: (s) => (s.n === 1 ? '줄자로 5 m인 두 점이에요. 앱으로 재면 값이 똑같이 나올까요?' : `${H[s.n]}번째예요. 같은 거리를 다시 재면 앞의 값과 같을까요?`),
      running: () => '앱이 반대쪽 점까지의 거리를 재고 있어요.',
      done: () => '앱에 뜬 값을 「표에 적기」로 남겨요.',
    },
    autoList: runs.map((n) => ({ n })),
    autoEnd: '다섯 번 잰 값을 모두 적었어요. 평균을 구해 줄자 값과 견주어 봐요.',
    note: '스마트 기기와 표적판은 잘 보이게 크게 나타내요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
