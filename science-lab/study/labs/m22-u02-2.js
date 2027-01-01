// 중2 동물과 에너지 · 탐구 2 — 37 ℃ 물에 둔 녹말 용액을 나누어 아이오딘 반응과 베네딕트 반응 알아보기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.8;
// 색: 처음 녹말 용액, 아이오딘(변화 없음·청람색), 베네딕트(변화 없음·황적색)
const START = 0xf3ecc8;
const IOD = { '변화 없음': 0xc98a1e, 청람색: 0x1d1a70 };
const BEN = { '변화 없음': 0x2d8de0, 황적색: 0xd9541a };
const SRC = { x: -1.35, z: 0 };
const IODX = 0.12, BENX = 0.72, HOTX = 1.75;

export function spec(Q) {
  const R = Q.table.rows;
  const short = (i) => R[i][0].split(' ')[0];

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, testTube, beaker, hotPlate, dropper, thermometer, woodTexture }) => {
    const g = new THREE.Group();
    g.add(labTable(5.0, 2.1));
    const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.5 });
    const font = (px) => `800 ${px}px "Pretendard Variable", Pretendard, sans-serif`;
    const canvasMesh = (w, h, pw, ph) => {
      const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
      const c = cv.getContext('2d');
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
      m.userData.text = (text, bg = '#fdfdf8', fg = '#1b2340') => {
        const key = text + bg; if (m.userData.key === key) return; m.userData.key = key;
        c.fillStyle = bg; c.fillRect(0, 0, pw, ph); c.strokeStyle = '#2f3b55'; c.lineWidth = 8; c.strokeRect(4, 4, pw - 8, ph - 8);
        let f = ph * 0.54; c.font = font(f); const tw = c.measureText(text).width; if (tw > pw * 0.9) { f *= (pw * 0.9) / tw; c.font = font(f); }
        c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, pw / 2, ph / 2 + 2); t.needsUpdate = true;
      };
      return m;
    };
    const card = (text, w, h, x, y, z) => { const m = canvasMesh(w, h, 400, Math.round(400 * h / w)); m.userData.text(text); m.position.set(x, y, z); m.rotation.x = -0.32; g.add(m); return m; };

    // 37 ℃ 물중탕
    const warm = hotPlate({ on: true }); warm.position.set(SRC.x, 0, 0); warm.scale.setScalar(0.86); g.add(warm);
    const plateY = 0.322 * 0.86;
    const warmBath = beaker({ r: 0.46, h: 0.8, level: 0.6, tint: 0x9fd0ee, opacity: 0.22 }); warmBath.position.set(SRC.x, plateY, 0); g.add(warmBath);
    const th = thermometer({ min: 0, max: 100, h: 1.15, temp: 37 }); th.position.set(SRC.x - 0.34, plateY + 0.12, -0.12); g.add(th);
    card('37 ℃', 0.52, 0.2, SRC.x - 0.34, 0.13, 0.62);
    const timer = card('', 0.56, 0.2, SRC.x + 0.33, 0.13, 0.62);
    // 원래 시험관
    const source = new THREE.Group(); g.add(source);
    const sTube = testTube({ h: 1.2, r: 0.17, level: 0.66, tint: START, opacity: 0.9 }); source.add(sTube);
    const names = R.map((r) => { const m = canvasMesh(0.25, 0.25, 160, 160); m.userData.text(r[0].split(' ')[0]); m.position.set(0, 0.98, 0.19); source.add(m); return m; });

    // 나눠 담을 시험관 두 개와 받침
    const base = new THREE.Mesh(roundedBoxGeometry(1.3, 0.11, 0.52, 0.035), wood); base.position.set((IODX + BENX) / 2, 0.055, 0); base.castShadow = true; g.add(base);
    const board = new THREE.Mesh(roundedBoxGeometry(1.3, 0.95, 0.06, 0.02), glossMat(0xf7f8fb, { roughness: 0.6 })); board.position.set((IODX + BENX) / 2, 0.57, -0.26); board.castShadow = true; g.add(board);
    const small = [IODX, BENX].map((x) => {
      const t = new THREE.Group(); t.position.set(x, 0.08, 0); g.add(t);
      const tube = testTube({ h: 1.05, r: 0.16, level: 0.12, tint: START, opacity: 0.55 }); t.add(tube);
      return { t, tube };
    });
    card('아이오딘', 0.56, 0.18, IODX, 0.07, 0.34);
    card('베네딕트', 0.56, 0.18, BENX, 0.07, 0.34);
    const drops = [[IODX, 0xa8641a], [BENX, 0x2d8de0]].map(([x, col]) => {
      const d = dropper({ tint: col, level: 0.7 }); d.scale.setScalar(0.85); d.position.set(x, 1.35, 0); g.add(d);
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 10), glossMat(col)); drop.scale.y = 1.35; drop.visible = false; g.add(drop);
      return { d, drop, x };
    });
    // 따를 때의 물줄기
    const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.014, 1, 12), new THREE.MeshPhysicalMaterial({ color: 0xdde8d8, roughness: 0.08, transparent: true, opacity: 0.8, clearcoat: 1 }));
    stream.visible = false; g.add(stream);

    // 가열용 물중탕
    const hot = hotPlate({ on: false }); hot.position.set(HOTX, 0, 0); hot.scale.setScalar(0.86); g.add(hot);
    const hotBath = beaker({ r: 0.4, h: 0.7, level: 0.52, tint: 0x9fd0ee, opacity: 0.3 }); hotBath.position.set(HOTX, plateY, 0); g.add(hotBath);
    card('가열', 0.52, 0.18, HOTX, 0.13, 0.62);
    const boils = Array.from({ length: 14 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xcfe8ff, emissiveIntensity: 0.4, transparent: true, opacity: 0.85 })); b.visible = false; g.add(b); return b; });

    const a = new THREE.Color(), b = new THREE.Color();
    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, p = ran ? DUR : running ? t : 0;
      names.forEach((m, k) => { m.visible = k === i; });
      const minutes = Math.round(smooth(0, 1.2, p) * 10);
      timer.userData.text(`${minutes}분`, '#c8ead6', '#0d3b2a');
      // 원래 시험관: 물에서 꺼내 두 시험관 위로 가져가 기울여 따른다
      const pour1 = smooth(2.15, 2.55, p), pour2 = smooth(2.75, 3.15, p);
      const move = smooth(1.3, 1.9, p), tilt = smooth(1.9, 2.15, p) * (1 - smooth(3.15, 3.35, p)), back = smooth(3.35, 3.85, p);
      const targetX = IODX + (BENX - IODX) * smooth(2.55, 2.75, p);
      const k = move * (1 - back);
      const restX = SRC.x + 0.02, restY = plateY + 0.1;
      const px = restX + (targetX - 1.14 - restX) * k;
      const py = restY + (1.72 - restY) * k + Math.sin(Math.PI * k) * 0.25;
      source.position.set(px, py, 0.02);
      source.rotation.z = -tilt * 1.9;
      const left = 0.66 - (pour1 + pour2) * 0.28;
      sTube.setLevel(Math.max(0.06, left));
      // 기울인 시험관 입구에서 작은 시험관까지
      const mouthX = px + Math.sin(tilt * 1.9) * 1.2, mouthY = py + Math.cos(tilt * 1.9) * 1.2;
      const pouring = running && ((p > 2.15 && p < 2.55) || (p > 2.75 && p < 3.15));
      stream.visible = pouring;
      if (pouring) { const end = 0.3; stream.scale.y = Math.max(0.05, mouthY - end); stream.position.set(mouthX, (mouthY + end) / 2, 0.02); }

      const addI = smooth(3.4, 3.9, p), addB = smooth(3.4, 3.9, p);
      const go = smooth(3.9, 4.35, p), ret = smooth(5.25, 5.75, p);
      const inHot = go * (1 - ret);
      hot.setOn(p > 3.9 && p < 5.35);
      const [iodRes, benRes] = [R[i][1], R[i][2]];
      // 아이오딘 용액: 넣자마자 색이 정해진다
      const ci = a.set(START).lerp(b.set(IOD['변화 없음']), addI);
      ci.lerp(b.set(IOD[iodRes]), smooth(3.7, 4.4, p));
      small[0].tube.setLevel(0.08 + pour1 * 0.34 + addI * 0.1);
      small[0].tube.setTint(ci.getHex(), 0.55 + addI * 0.38);
      // 베네딕트 용액: 가열해야 색이 변한다
      const cb = a.set(START).lerp(b.set(BEN['변화 없음']), addB);
      cb.lerp(b.set(BEN[benRes]), smooth(4.4, 5.2, p));
      small[1].tube.setLevel(0.08 + pour2 * 0.34 + addB * 0.1);
      small[1].tube.setTint(cb.getHex(), 0.55 + addB * 0.38);
      const lift = Math.sin(Math.PI * go) * 0.55 + Math.sin(Math.PI * ret) * 0.55;
      small[1].t.position.set(BENX + (HOTX - BENX) * inHot, 0.08 + lift + inHot * (plateY - 0.02), (Math.sin(Math.PI * go) + Math.sin(Math.PI * ret)) * 0.3);
      drops.forEach((D) => {
        const down = smooth(3.25, 3.45, p) * (1 - smooth(3.75, 3.95, p));
        D.d.position.y = 1.42 - down * 0.18;
        D.d.setLevel(0.7 - addI * 0.5);
        const on = running && p > 3.4 && p < 3.85;
        D.drop.visible = on;
        D.drop.position.set(D.x, 1.2 - (((p - 3.4) * 3) % 1) * 0.55, 0);
        D.d.setSqueeze(on ? (Math.sin(p * 18) + 1) / 2 : 0);
        // 따르는 동안에는 길을 비켜 준다
        D.d.position.y += (smooth(1.2, 1.6, p) - smooth(3.15, 3.35, p)) * 1.25;
        D.d.visible = p < 1.45 || p > 3.2;
      });
      boils.forEach((s, n) => {
        s.visible = running && p > 4.2 && p < 5.3;
        if (!s.visible) return;
        const u = (p * 1.4 + n * 0.137) % 1;
        s.position.set(HOTX + Math.sin(n * 2.2) * 0.27, plateY + 0.06 + u * 0.44, Math.cos(n * 1.7) * 0.25);
      });
    };
    return g;
  };
  return {
    aria: '녹말 용액에 증류수나 침을 넣은 시험관을 37 ℃ 물에 두었다가 둘로 나누어 아이오딘 용액과 베네딕트 용액을 넣는 3D.',
    controls: [{ key: 'c', label: '시험관', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.03, phi: 1.22, frame: [[-2.0, 0, -0.4], [2.25, 2.25, 0.7]] } },
    readouts: [['i', Q.table.head[1]], ['b', Q.table.head[2]]],
    read: (s) => ({ i: R[s.c][1], b: R[s.c][2] }),
    live: () => ({ i: '?', b: '?' }),
    runLabel: '37 ℃에 두었다가 검사하기',
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `시험관 ${short(s.c)}를 37 ℃ 물에 10분 두면 녹말은 어떻게 될까요?`,
      running: () => '10분 뒤 둘로 나누어 시약을 넣어요. 베네딕트 용액 쪽은 가열해요.',
      done: () => '두 반응의 결과를 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '두 시험관을 모두 적었어요. A와 B에서 다른 점을 견줘 봐요.',
    note: '10분을 몇 초로 줄여서 보여 줘요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
