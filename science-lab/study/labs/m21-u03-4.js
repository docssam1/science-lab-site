// 중2 빛과 파동 · 탐구 4 — 소리굽쇠와 리코더의 소리를 마이크로 기록해 파형 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

const DUR = 2.8;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
const COLORS = ['#3be08a', '#ffd23b', '#5cc8ff', '#ff8fb0'];

// 화면 텍스처. key가 같으면 다시 그리지 않는다.
function screenTex(THREE, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  let key = null, fn = null;
  const paint = () => { c.save(); c.clearRect(0, 0, w, h); fn(c, w, h); c.restore(); tex.needsUpdate = true; };
  tex.draw = (k, f) => { if (k === key) return; key = k; fn = f; paint(); };
  document.fonts?.load('800 40px "Pretendard Variable"', '가0H').then(() => fn && paint()).catch(() => {});
  return tex;
}

export function spec(Q) {
  const R = Q.table.rows;
  const source = (i) => R[i][0].slice(4);
  const hz = R.map((r) => parseFloat(r[2]));
  const baseHz = Math.min(...hz);
  const amp = R.map((r) => (r[1] === '크다' ? 1 : 0.42));
  // 파형 모양: 여러 굴곡이 있으면 배음을 더한다
  const wave = (i, u) => {
    const p = u * Math.PI * 2 * 4 * (hz[i] / baseHz);
    return R[i][3].includes('굴곡') ? (Math.sin(p) + 0.55 * Math.sin(2 * p + 0.7) + 0.38 * Math.sin(3 * p + 1.9)) / 1.55 : Math.sin(p);
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(4.4, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const chrome = mat(0xdfe4ec, { metalness: 0.95, roughness: 0.16 });
    const wood = mat(0xb87c46, { roughness: 0.55 });
    // 태블릿
    const tablet = new THREE.Group(); tablet.position.set(0.45, 1.52, -0.6); tablet.rotation.x = -0.1; g.add(tablet);
    add(roundedBoxGeometry(2.9, 1.84, 0.1, 0.07), glossMat(0x232a3b), 0, 0, 0, tablet);
    const tex = screenTex(THREE, 1140, 700);
    add(new THREE.PlaneGeometry(2.74, 1.682), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, 0.056, tablet);
    const stem = rodMesh(THREE, chrome, 0.045); stem.set(V(0.45, 0.05, -0.72), V(0.45, 0.9, -0.7)); g.add(stem);
    add(roundedBoxGeometry(1, 0.08, 0.5, 0.03), glossMat(0x2f3b55), 0.45, 0.04, -0.72);
    // 마이크
    const MIC = V(-0.5, 0.86, 0.45);
    add(new THREE.SphereGeometry(0.13, 28, 20), mat(0x9aa2b4, { metalness: 0.8, roughness: 0.45 }), MIC.x, MIC.y, MIC.z);
    add(new THREE.TorusGeometry(0.132, 0.018, 10, 40), glossMat(0x22262f), MIC.x, MIC.y, MIC.z).rotation.y = Math.PI / 2;
    const grip = rodMesh(THREE, glossMat(0x22262f), 0.075); grip.set(V(MIC.x + 0.1, MIC.y - 0.04, MIC.z), V(MIC.x + 0.5, MIC.y - 0.2, MIC.z)); g.add(grip);
    const pole = rodMesh(THREE, chrome, 0.03); pole.set(V(MIC.x + 0.42, 0.04, MIC.z), V(MIC.x + 0.42, MIC.y - 0.18, MIC.z)); g.add(pole);
    add(new THREE.CylinderGeometry(0.2, 0.24, 0.06, 32), glossMat(0x2f3b55), MIC.x + 0.42, 0.03, MIC.z);
    // 소리를 내는 물체
    const SX = -1.5, SZ = 0.45;
    const fork = (len, name) => {
      const f = new THREE.Group(); f.position.set(SX, 0, SZ); g.add(f);
      add(roundedBoxGeometry(0.78, 0.3, 0.46, 0.03), wood, 0, 0.17, 0, f);
      add(roundedBoxGeometry(0.62, 0.17, 0.02, 0.008), mat(0x3a2414), 0, 0.16, 0.232, f);
      add(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 20), chrome, 0, 0.42, 0, f);
      add(new THREE.TorusGeometry(0.13, 0.042, 14, 32, Math.PI), chrome, 0, 0.66, 0, f).rotation.z = Math.PI;
      const prongs = [-1, 1].map((s) => {
        const p = new THREE.Group(); p.position.set(s * 0.13, 0.66, 0); f.add(p);
        add(roundedBoxGeometry(0.084, len, 0.084, 0.025), chrome, 0, len / 2, 0, p);
        return p;
      });
      const l = label(name, { size: 0.16 }); l.position.set(0, 0.66 + len + 0.24, 0); f.add(l);
      return { f, prongs, top: 0.66 + len };
    };
    const forkA = fork(0.78, '소리굽쇠 A'), forkB = fork(0.5, '소리굽쇠 B');
    // 고무망치
    const hammer = new THREE.Group(); g.add(hammer);
    const handle = rodMesh(THREE, wood, 0.035); handle.set(V(0, 0, 0), V(-0.55, 0, 0)); hammer.add(handle);
    add(new THREE.CylinderGeometry(0.1, 0.1, 0.24, 28), mat(0x2b2f38, { roughness: 0.8 }), 0, 0, 0, hammer);
    // 리코더
    const rec = new THREE.Group(); rec.position.set(SX - 0.05, 0.86, SZ); rec.rotation.z = -Math.PI / 2 + 0.06; g.add(rec);
    const cream = glossMat(0xf2e6c8);
    add(new THREE.CylinderGeometry(0.085, 0.075, 0.92, 28), cream, 0, -0.05, 0, rec);
    add(new THREE.CylinderGeometry(0.115, 0.09, 0.16, 28), cream, 0, -0.57, 0, rec);
    add(new THREE.CylinderGeometry(0.05, 0.085, 0.2, 28), cream, 0, 0.5, 0, rec);
    for (let i = 0; i < 6; i++) add(new THREE.SphereGeometry(0.026, 12, 10), mat(0x2b2118), 0.01, -0.36 + i * 0.12, 0.078, rec);
    const recStand = rodMesh(THREE, chrome, 0.03); recStand.set(V(SX - 0.05, 0.04, SZ), V(SX - 0.05, 0.78, SZ)); g.add(recStand);
    const recBase = add(new THREE.CylinderGeometry(0.2, 0.24, 0.06, 32), glossMat(0x2f3b55), SX - 0.05, 0.03, SZ);
    const recName = label('리코더', { size: 0.16 }); recName.position.set(SX - 0.05, 1.22, SZ); g.add(recName);
    // 퍼져 나가는 소리
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x2f7fe0, transparent: true, opacity: 0.6, depthWrite: false });
    const rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 48, Math.PI * 0.55), ringMat.clone()); m.rotation.z = -Math.PI * 0.275; g.add(m); return m; });

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, isRec = source(i).startsWith('리코더'), isB = source(i).includes('B');
      forkA.f.visible = !isRec && !isB; forkB.f.visible = !isRec && isB;
      rec.visible = recStand.visible = recBase.visible = recName.visible = isRec;
      const now = isB ? forkB : forkA;
      const strong = amp[i] > 0.8;
      const sounding = (running && t > (isRec ? 0.2 : 0.65)) || ran;
      // 망치: 들었다가 친다. 세게 칠 때는 더 높이 든다
      hammer.visible = !isRec;
      const hitX = SX - 0.31, hitY = now.top - 0.14, back = strong ? 0.6 : 0.24;
      const swing = running ? (t < 0.4 ? smooth(0, 0.4, t) : 1 - clamp((t - 0.4) / 0.22)) : 0;
      const away = running && t > 0.62 ? smooth(0.62, 1.0, t) : ran ? 1 : 0;
      hammer.position.set(hitX - swing * back - away * 0.25, hitY + swing * back * 0.5 - away * 0.2, SZ);
      hammer.rotation.z = swing * (strong ? 0.8 : 0.35);
      const shake = running && sounding ? (strong ? 0.07 : 0.028) * Math.sin(t * 58) : 0;
      now.prongs[0].rotation.z = shake; now.prongs[1].rotation.z = -shake;
      const y = isRec ? 0.86 : now.top - 0.22, x0 = isRec ? SX + 0.62 : SX + 0.2;
      rings.forEach((m, k) => {
        const u = (t * 0.9 + k / 3) % 1;
        m.visible = running && sounding;
        m.position.set(x0 - 0.15, y, SZ);
        m.scale.setScalar(0.18 + u * (strong ? 0.75 : 0.45));
        m.material.opacity = (1 - u) * (strong ? 0.85 : 0.5);
      });
      const grow = ran ? 1 : running ? smooth(0.7, DUR - 0.35, t) : 0;
      tex.draw(`${i}|${grow.toFixed(3)}`, (x, W, H) => {
        x.fillStyle = '#0f1630'; x.fillRect(0, 0, W, H);
        const left = 40, right = W - 40, mid = 390, half = 205;
        x.strokeStyle = '#2a3764'; x.lineWidth = 2;
        for (let k = 0; k <= 8; k++) { const gx = left + (right - left) * k / 8; x.beginPath(); x.moveTo(gx, mid - half); x.lineTo(gx, mid + half); x.stroke(); }
        for (let k = -2; k <= 2; k++) { const gy = mid + k * half / 2; x.beginPath(); x.moveTo(left, gy); x.lineTo(right, gy); x.stroke(); }
        x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'left'; x.font = FONT(52);
        x.fillText(grow ? R[i][0] : '소리 분석 앱', left, 58);
        x.fillStyle = '#9fb0dd'; x.font = FONT(36, 700); x.fillText('세로: 진폭   가로: 시간', left, H - 46);
        x.fillStyle = '#fff'; x.textAlign = 'right'; x.font = FONT(64); x.fillText(grow >= 1 ? R[i][2] : '-- Hz', right, 130);
        x.strokeStyle = COLORS[i]; x.lineWidth = 9; x.lineJoin = 'round'; x.beginPath();
        if (!grow) { x.moveTo(left, mid); x.lineTo(right, mid); }
        else for (let k = 0; k <= 520 * grow; k++) {
          const u = k / 520, px = left + (right - left) * u, py = mid - wave(i, u) * amp[i] * half * 0.95;
          k ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        x.stroke();
      });
    };
    return g;
  };

  return {
    aria: '소리굽쇠와 리코더의 소리를 마이크로 기록해 태블릿의 파형으로 견주는 3D.',
    controls: [{ key: 'c', label: '소리', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.06, phi: 1.36, frame: [[-2.15, 0, -0.65], [1.95, 2.5, 0.55]] } },
    readouts: [['a', '진폭'], ['f', '진동수'], ['w', '파형']],
    read: (s) => ({ a: R[s.c][1], f: R[s.c][2], w: R[s.c][3] }),
    runLabel: (s) => (source(s.c).startsWith('리코더') ? '리코더 불기' : amp[s.c] > 0.8 ? '세게 치기' : source(s.c).includes('약하게') ? '약하게 치기' : '고무망치로 치기'),
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0].slice(0, 3)} 소리는 화면에 어떤 모양의 파형으로 나타날까요?`,
      running: () => '소리가 마이크로 들어가고 화면에 파형이 그려져요.',
      done: () => '진폭, 진동수, 파형을 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '네 가지를 모두 적었어요. (가)와 견주어 무엇이 달라졌는지 하나씩 말해 봐요.',
    note: '네 파형은 같은 시간 눈금으로 그렸고, 망치와 떨림은 느리고 크게 나타냈어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
