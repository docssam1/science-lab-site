// 중3 운동과 에너지 · 탐구 1 — 수평 레일과 기울어진 레일을 가는 수레의 다중 섬광 사진.
import { mountLabFrame } from '../lab-frame.js';
import { clamp } from './util.js';

// 실행에서 번쩍임 사이의 시간(초), 첫 번쩍임까지의 시간
const T = 0.5, LEAD = 0.35;
const DUR = LEAD + 5 * T + 0.35;
// 화면에서 1 cm의 길이, 레일 위 첫 위치, 레일 길이
const UNIT = 0.085, S0 = 0.45, LEN = 5.2;

export function spec(Q) {
  // rows: [['(가) 거리(cm)', 구간 거리…], ['(나) 거리(cm)', …]], head: ['구간', 1…5]
  const R = Q.table.rows, segs = Q.table.head.slice(1);
  const dist = (c) => R[c].slice(1).map(Number);
  // 번쩍임 번호 u(0~5)에서의 위치(cm). 구간 거리가 일정하게 늘어나는 표를 그대로 잇는다.
  const posOf = (c, u) => {
    const d = dist(c), delta = d[1] - d[0];
    return d[0] * u + (delta / 2) * u * (u - 1);
  };
  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, roundedBoxGeometry, track, cart, ruler } = kit;
    const g = new THREE.Group();
    g.add(labTable(6.2, 2.4));
    const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const small = (ghost) => {
      const c = cart({ color: ghost ? 0x7fa6ee : 0x2456c4 });
      c.scale.setScalar(0.55);
      // 수레 가운데 표시(사진에서 위치를 재는 점)
      const pin = part(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 10), mat(0x33405c), 0, 0.46, 0, c);
      const dot = part(new THREE.SphereGeometry(0.075, 20, 14), new THREE.MeshStandardMaterial({ color: 0xff7a1a, emissive: 0xff7a1a, emissiveIntensity: 0.55 }), 0, 0.64, 0, c);
      if (ghost) {
        c.traverse((o) => { if (o.isMesh && o !== dot) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.34; o.material.depthWrite = false; o.castShadow = false; } });
        pin.visible = true;
      }
      return c;
    };
    const SETUPS = [0, 1].map((c) => {
      const grp = new THREE.Group(); g.add(grp);
      const tr = track({ len: LEN, tilt: c ? 0.17 : 0, low: 0.18, width: 0.62 }); grp.add(tr);
      const ghosts = Array.from({ length: 6 }, () => { const o = small(true); o.rotation.z = tr.angle; grp.add(o); return o; });
      const main = small(false); main.rotation.z = tr.angle; grp.add(main);
      // 레일 앞에 붙인 자(0은 첫 위치)
      const rl = ruler({ cm: 52, unit: UNIT, vertical: false, width: 0.26 });
      const zero = tr.at(S0, 0);
      const holder = new THREE.Group(); holder.rotation.z = tr.angle; holder.position.copy(zero).addScaledVector(tr.normal, -0.03); holder.position.z = 0.48;
      rl.position.x = -rl.xOf(0); holder.add(rl); grp.add(holder);
      // 구간 거리 표시(찍은 뒤에만)
      const W = Math.round(52 * UNIT * 160);
      const cv = document.createElement('canvas'); cv.width = W; cv.height = 70; const x = cv.getContext('2d');
      const draw = () => {
        x.clearRect(0, 0, W, 70);
        x.strokeStyle = '#1b2340'; x.fillStyle = '#1b2340'; x.lineWidth = 4;
        x.font = '800 38px "Pretendard Variable", "Pretendard", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        let sum = 0;
        dist(c).forEach((d, i) => {
          const a = sum * UNIT * 160 + 3, b = (sum + d) * UNIT * 160 - 3; sum += d;
          x.beginPath(); x.moveTo(a, 8); x.lineTo(a, 24); x.moveTo(a, 16); x.lineTo(b, 16); x.moveTo(b, 8); x.lineTo(b, 24); x.stroke();
          x.fillText(String(d), (a + b) / 2, 50);
        });
      };
      draw();
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      document.fonts?.load('800 38px "Pretendard Variable"').then(() => { draw(); tex.needsUpdate = true; }).catch(() => {});
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(W / 160, 70 / 160), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(W / 320, 0.04, 0.32);
      holder.add(strip);
      return { grp, tr, ghosts, main, strip };
    });
    // 다중 섬광 사진기(삼각대)
    const cam = new THREE.Group(); cam.position.set(1.5, 0, -0.9); g.add(cam);
    const dark = glossMat(0x2a2f3d, { roughness: 0.4 });
    part(roundedBoxGeometry(0.5, 0.32, 0.24, 0.05), dark, 0, 0.9, 0, cam);
    part(new THREE.CylinderGeometry(0.11, 0.12, 0.12, 32), mat(0x8d98ac, { metalness: 0.8, roughness: 0.25 }), 0.04, 0.9, 0.17, cam).rotation.x = Math.PI / 2;
    part(new THREE.CircleGeometry(0.085, 32), mat(0x14243f, { metalness: 0.3, roughness: 0.05 }), 0.04, 0.9, 0.232, cam);
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.05 });
    part(roundedBoxGeometry(0.14, 0.09, 0.05, 0.02), lampMat, -0.17, 1.02, 0.13, cam);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.6;
      const leg = part(new THREE.CylinderGeometry(0.018, 0.025, 0.82, 12), mat(0x9aa6b6, { metalness: 0.85, roughness: 0.3 }), Math.cos(a) * 0.15, 0.37, Math.sin(a) * 0.15, cam);
      leg.rotation.set(Math.sin(a) * 0.38, 0, -Math.cos(a) * 0.38);
    }
    const flashLight = new THREE.PointLight(0xffffff, 0, 6, 1.2); flashLight.position.set(1.5, 1.2, -0.4); g.add(flashLight);
    const names = ['(가) 수평 레일', '(나) 기울어진 레일'].map((s, i) => { const l = label(s, { size: 0.17 }); l.position.set(-0.7, i ? 1.5 : 0.95, -0.35); g.add(l); return l; });

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c;
      const u = ran ? 5 : running ? clamp((t - LEAD) / T, 0, 5) : 0;
      let flash = 0;
      if (running) for (let n = 0; n <= 5; n++) { const d = t - (LEAD + n * T); if (d >= 0 && d < 0.14) flash = 1 - d / 0.14; }
      lampMat.emissiveIntensity = 0.05 + flash * 3;
      flashLight.intensity = flash * 4;
      SETUPS.forEach((S, i) => {
        S.grp.visible = i === c;
        if (i !== c) return;
        const put = (o, uu) => { o.position.copy(S.tr.at(S0 + posOf(c, uu) * UNIT, 0.004)); };
        put(S.main, u);
        S.ghosts.forEach((o, n) => {
          o.visible = ran || (running && t >= LEAD + n * T);
          if (o.visible) put(o, n);
        });
        S.strip.visible = ran;
        names[i].visible = true;
      });
      names.forEach((l, i) => { l.visible = i === c; });
    };
    return g;
  };
  return {
    aria: '레일 위를 가는 수레를 0.2초마다 번쩍이며 찍는 3D. 위치 사이 간격을 살펴봐요.',
    controls: [{ key: 'c', label: '레일', options: [[0, '(가) 수평'], [1, '(나) 기울임']] }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 1.02, frame: [[-2.65, 0, -0.9], [2.65, 1.45, 0.85]] } },
    readouts: [['d', '구간 거리(cm)']],
    read: (s) => ({ d: dist(s.c).join(' · ') }),
    runLabel: (s) => (s.c ? '수레 놓기' : '수레 밀기'),
    duration: () => DUR,
    columns: ['레일', ...segs.map((n) => `${n}구간(cm)`)],
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => (s.c ? '기울어진 레일이에요. 수레를 놓으면 구간 거리는 어떻게 될까요?' : '수평한 레일이에요. 수레를 밀면 구간 거리는 어떻게 될까요?'),
      running: () => '번쩍일 때마다 수레의 위치가 찍혀요.',
      done: () => '사진에서 이웃한 위치 사이의 거리를 읽고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '두 레일을 모두 적었어요. 구간 거리가 어떻게 다른지 견주어 봐요.',
    note: '번쩍임 간격 0.2초는 화면에서 눈에 잘 보이게 느리게 나타내요. 주황 점은 수레 가운데예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
