// 중2 식물과 에너지 · 탐구 2 — 전등과의 거리를 바꾸며 검정말에서 나오는 기포 세기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.4;
// 1 cm가 차지하는 길이, 비커의 가운데 x
const CM = 0.064, BX = 0.95;
// 기포가 나오기 시작하는 때, 퍼져 나오는 길이, 한 개가 시험관에 닿는 데 걸리는 시간
const T0 = 0.35, SPAN = 4.3, TRAVEL = 0.6;

export function spec(Q) {
  const dist = Q.table.head.slice(1), row = Q.table.rows[0];
  const count = row.slice(1).map(Number);
  // 기포 k(0부터)가 출발하는 때
  const born = (k, n) => T0 + ((k + 0.5) / n) * SPAN;
  const arrived = (t, n) => { let c = 0; for (let k = 0; k < n; k++) if (born(k, n) + TRAVEL <= t) c++; return c; };

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, beaker, testTube, thickGlass, lathe }) => {
    const g = new THREE.Group();
    g.add(labTable(4.6, 2.1));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const chrome = new THREE.MeshStandardMaterial({ color: 0xdfe4ec, metalness: 0.85, roughness: 0.18, envMapIntensity: 1.5 });
    const canvasMesh = (w, h, pw, ph, draw, opts = {}) => {
      const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
      const c = cv.getContext('2d'); draw(c, pw, ph);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, ...opts }));
      m.userData.redraw = (fn) => { fn(c, pw, ph); t.needsUpdate = true; };
      return m;
    };
    const F = (px) => `800 ${px}px "Pretendard Variable", Pretendard, sans-serif`;

    // 바닥의 긴 자: 비커 가운데가 0
    const RLEN = 45 * CM, rx0 = BX - RLEN;
    const ruler = canvasMesh(RLEN + 0.1, 0.3, 1500, 150, (c, w, h) => {
      c.fillStyle = '#ffd95c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2b2410'; c.fillStyle = '#1c1707'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = F(52);
      const zero = w - (0.05 / (RLEN + 0.1)) * w, per = (CM / (RLEN + 0.1)) * w;
      for (let cm = 0; cm <= 45; cm++) { const x = zero - cm * per; c.lineWidth = cm % 5 === 0 ? 6 : 2.5; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, cm % 5 === 0 ? 62 : 34); c.stroke(); if (cm % 10 === 0) c.fillText(String(cm), x, 104); }
      c.fillText('cm', zero - 45 * per + 40, 104);
    });
    ruler.rotation.x = -Math.PI / 2; ruler.position.set(BX - RLEN / 2, 0.012, 0.72); g.add(ruler);
    const mark = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 4), glossMat(0xe0362a)); mark.rotation.x = Math.PI; mark.position.set(0, 0.12, 0.72); g.add(mark);

    // 비커와 1% 탄산수소 나트륨 수용액
    const cup = beaker({ r: 0.5, h: 1.65, level: 1.5, tint: 0x4aa8e4, opacity: 0.34 });
    cup.position.set(BX, 0, 0); cup.rotation.y = -0.4; g.add(cup);

    // 검정말
    const leafShape = new THREE.Shape(); leafShape.moveTo(0, 0); leafShape.quadraticCurveTo(0.07, 0.032, 0.14, 0); leafShape.quadraticCurveTo(0.07, -0.016, 0, 0);
    const leafM = new THREE.MeshStandardMaterial({ color: 0x2f9a34, roughness: 0.45, side: THREE.DoubleSide, emissive: 0x17531a, emissiveIntensity: 0.3 });
    const sprig = new THREE.Group(); sprig.position.set(BX, 0.08, 0); g.add(sprig);
    for (const [sx, sz, tilt] of [[-0.14, 0.02, 0.2], [0.02, -0.08, -0.05], [0.16, 0.06, -0.24]]) {
      const s = new THREE.Group(); s.position.set(sx, 0, sz); s.rotation.z = tilt; sprig.add(s);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.54, 10), mat(0x2d7a32)); stem.position.y = 0.27; s.add(stem);
      for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) {
        const m = new THREE.Mesh(new THREE.ShapeGeometry(leafShape, 8), leafM);
        m.position.set(0, 0.08 + i * 0.08, 0); m.rotation.set(-Math.PI / 2, 0, (k / 4) * Math.PI * 2 + i * 0.7); m.rotateY(-0.55); m.scale.set(1.05, 1.05, 1); s.add(m);
      }
    }

    // 거꾸로 씌운 깔때기와 시험관
    const funnel = new THREE.Mesh(lathe([[0.38, 0.24], [0.34, 0.34], [0.085, 0.8], [0.065, 0.84], [0.065, 1.05]], 64), thickGlass(0xd8eef8, 0.22));
    funnel.position.x = BX; funnel.renderOrder = 6; g.add(funnel);
    const rimM = new THREE.MeshPhysicalMaterial({ color: 0x8fb4d2, roughness: 0.06, transparent: true, opacity: 0.85, clearcoat: 1 });
    for (const [r, y] of [[0.38, 0.24], [0.065, 1.05]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 48), rimM); t.rotation.x = Math.PI / 2; t.position.set(BX, y, 0); t.renderOrder = 7; g.add(t); }
    const tube = testTube({ h: 0.62, r: 0.12, level: 0.58, tint: 0x4aa8e4, opacity: 0.2 });
    tube.rotation.x = Math.PI; tube.position.set(BX, 1.5, 0); g.add(tube);
    const gas = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.096, 1, 32), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.7, clearcoat: 1, envMapIntensity: 1.6, depthWrite: false }));
    gas.renderOrder = 8; g.add(gas);
    const gasLine = new THREE.Mesh(new THREE.TorusGeometry(0.096, 0.008, 8, 40), mat(0x2f6f9f)); gasLine.rotation.x = Math.PI / 2; g.add(gasLine);
    const bubbleM = new THREE.MeshStandardMaterial({ color: 0xeaf7ff, emissive: 0x9fd8ff, emissiveIntensity: 0.5, roughness: 0.05, metalness: 0.2 });
    const bubbles = Array.from({ length: Math.max(...count) }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.062, 18, 12), bubbleM); b.renderOrder = 9; g.add(b); return b; });

    // 전등: 자를 따라 옮긴다
    const lamp = new THREE.Group(); g.add(lamp);
    const dark = glossMat(0x2f3b55, { roughness: 0.35 });
    const lbase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.23, 0.07, 36), dark); lbase.position.set(0, 0.035, 0); lbase.castShadow = true; lamp.add(lbase);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.66, 14), chrome); pole.position.y = 0.38; lamp.add(pole);
    const head = new THREE.Group(); head.position.set(0, 0.74, 0); head.rotation.z = -Math.PI / 2; lamp.add(head);
    const shade = new THREE.Mesh(new THREE.LatheGeometry([[0.001, -0.16], [0.07, -0.15], [0.11, -0.04], [0.19, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)), 40), new THREE.MeshStandardMaterial({ color: 0xe0a93a, roughness: 0.3, metalness: 0.45, side: THREE.DoubleSide }));
    shade.castShadow = true; head.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 14), new THREE.MeshStandardMaterial({ color: 0xfff7d8, emissive: 0xffe084, emissiveIntensity: 1.6, roughness: 0.2 })); bulb.position.y = 0.05; head.add(bulb);
    const beamM = new THREE.MeshBasicMaterial({ color: 0xffd84a, transparent: true, opacity: 0.15, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const beamMesh = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.42, 1, 36, 1, true), beamM); beamMesh.rotation.z = -Math.PI / 2; beamMesh.renderOrder = 1; g.add(beamMesh);

    // 기포를 세는 계수기
    const box = new THREE.Mesh(roundedBoxGeometry(0.92, 0.56, 0.16, 0.05), glossMat(0x222b3d)); box.position.set(1.86, 0.4, 0.42); box.rotation.y = -0.28; box.castShadow = true; g.add(box);
    const screen = canvasMesh(0.8, 0.44, 400, 220, () => {});
    screen.position.set(1.86, 0.4, 0.42); screen.rotation.y = -0.28; screen.translateZ(0.085); g.add(screen);
    let shown = '';
    const showCount = (sec, n) => {
      const key = `${sec}|${n}`; if (key === shown) return; shown = key;
      screen.userData.redraw((c, w, h) => {
        c.fillStyle = '#c8ead6'; c.fillRect(0, 0, w, h); c.fillStyle = '#0d3b2a'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.font = F(48); c.fillText(sec === null ? '1분 재기' : `${sec}초`, w / 2, 56);
        c.font = F(92); c.fillText(n === null ? '?개' : `${n}개`, w / 2, 152);
      });
    };
    if (document.fonts) document.fonts.load(F(40), '초개').then(() => { shown = ''; }).catch(() => {});

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.d, n = count[i], d = Number(dist[i]);
      const p = ran ? DUR : running ? t : 0;
      const lx = BX - d * CM;
      lamp.position.set(lx, 0, 0);
      mark.position.x = lx;
      // 전등이 가까울수록 빛기둥이 짧고 진하다
      const from = lx + 0.16, to = BX - 0.62;
      const len = Math.max(0.05, to - from);
      beamMesh.position.set(from + len / 2, 0.74, 0);
      beamMesh.scale.set(0.24 + len * 0.16, len, 0.24 + len * 0.16);
      beamM.opacity = 0.09 + (1 - (d - 10) / 30) * 0.24;
      const got = running || ran ? arrived(p, n) : 0;
      // 모인 기체
      const gh = Math.max(0.001, got * 0.0085);
      gas.visible = gasLine.visible = got > 0;
      gas.scale.y = gh; gas.position.set(BX, 1.46 - gh / 2, 0); gasLine.position.set(BX, 1.46 - gh, 0);
      bubbles.forEach((b, k) => {
        const u = k < n ? (p - born(k, n)) / TRAVEL : -1;
        const on = running && u > 0 && u < 1;
        b.visible = on;
        if (!on) return;
        const s = [-0.14, 0.02, 0.16][k % 3], y = 0.62 + u * (1.4 - gh - 0.62);
        const x = s * (1 - smooth(0, 0.35, u));
        b.position.set(BX + x + Math.sin(k * 5 + p * 9) * 0.012, y, 0.02 + (1 - smooth(0, 0.35, u)) * (k % 3 - 1) * 0.06);
      });
      showCount(running || ran ? Math.round(clamp((p - T0) / (SPAN + TRAVEL - 0.05)) * 60) : null, running || ran ? got : null);
    };
    return g;
  };
  return {
    aria: '전등을 자 위에서 옮기고 검정말에서 나오는 기포를 1분 동안 세는 3D.',
    controls: [{ key: 'd', label: `${Q.table.head[0]}`, options: dist.map((d, i) => [i, `${d} cm`]) }],
    initial: { d: 0 },
    scene: { build, view: { theta: 0.03, phi: 1.2, frame: [[-1.9, 0, -0.4], [2.25, 1.65, 0.85]] } },
    readouts: [['d', '전등과의 거리(cm)'], ['n', '기포 수(개)']],
    read: (s) => ({ d: dist[s.d], n: row[s.d + 1] }),
    live: (s, t) => ({ d: dist[s.d], n: String(arrived(t, count[s.d])) }),
    runLabel: '1분 동안 기포 세기',
    duration: () => DUR,
    columns: [Q.table.head[0], row[0]],
    row: (s) => ({ id: s.d, order: s.d, cells: [dist[s.d], row[s.d + 1]] }),
    after: (rows) => {
      if (rows.length < 2) return '';
      const w = 320, h = 150, max = Math.max(...rows.map((r) => Number(r.cells[1])), 1);
      const sorted = rows.slice().sort((a, b) => Number(a.cells[0]) - Number(b.cells[0]));
      const bw = (w - 40) / 4;
      return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="거리별 기포 수 막대그래프" style="width:100%;max-width:420px">${sorted.map((r, k) => { const bh = (Number(r.cells[1]) / max) * (h - 44); const x = 24 + k * bw; return `<rect x="${x + 10}" y="${h - 24 - bh}" width="${bw - 20}" height="${bh}" rx="4" fill="#2456c4"/><text x="${x + bw / 2}" y="${h - 30 - bh}" text-anchor="middle" font-size="13" font-weight="700" fill="#1b2340">${r.cells[1]}</text><text x="${x + bw / 2}" y="${h - 8}" text-anchor="middle" font-size="12" fill="#46536f">${r.cells[0]} cm</text>`; }).join('')}</svg>`;
    },
    tips: {
      ready: (s) => `전등을 ${dist[s.d]} cm에 놓았어요. 1분 동안 기포가 몇 개쯤 나올까요?`,
      running: () => '전등을 켠 채 기포를 세요. 계수기를 봐요.',
      done: () => '1분 동안 센 기포 수를 「표에 적기」로 남겨요.',
    },
    autoList: dist.map((_, i) => ({ d: i })),
    autoEnd: '네 거리를 모두 적었어요. 거리가 달라질 때 기포 수가 어떻게 달라졌는지 견줘 봐요.',
    note: '1분을 몇 초로 줄여서 보여 줘요. 실제 실험에서는 전등을 옮긴 뒤 5분 기다려요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
