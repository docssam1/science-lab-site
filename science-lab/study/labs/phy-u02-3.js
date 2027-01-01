// 고2 물리 전기와 자기 · 탐구 3 — 종이컵 스피커: 코일의 감은 수와 자석 수를 바꿔 소리의 크기 재기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 3.4;
const ON = 0.6;

export function spec(Q) {
  // [감은 수, 자석 1개일 때, 자석 2개일 때]
  const R = Q.table.rows;
  const magnets = Q.table.head.slice(1).map((h) => h.replace(/\s*\(.*\)\s*/, ''));
  const db = (s) => R[s.c][1 + s.m];
  const level = (t) => smooth(ON, ON + 1.2, t);

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, wire }) => {
    const g = new THREE.Group();
    g.add(labTable(4.8, 2.0));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const alongX = (geo) => geo.rotateZ(Math.PI / 2);
    const AY = 0.85;
    const steel = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    // 컵 받침
    part(roundedBoxGeometry(0.62, 0.07, 0.62, 0.02), glossMat(0x2f3b55), -0.35, 0.035, 0);
    for (const s of [-1, 1]) part(roundedBoxGeometry(0.08, AY - 0.4, 0.06, 0.02), glossMat(0x2f3b55), -0.22, (AY - 0.4) / 2, s * 0.27);

    // 종이컵(입이 오른쪽)
    const cup = new THREE.Group(); cup.position.set(-0.68, AY, 0); g.add(cup);
    const paper = mat(0xfbf7ec, { roughness: 0.82, side: THREE.DoubleSide });
    part(alongX(new THREE.CylinderGeometry(0.32, 0.5, 0.82, 48, 1, true)), paper, 0.41, 0, 0, cup);
    cup.children[0].rotation.y = Math.PI;
    part(alongX(new THREE.CylinderGeometry(0.32, 0.32, 0.018, 48)), paper, 0.008, 0, 0, cup);
    const rim = part(new THREE.TorusGeometry(0.5, 0.022, 12, 64), paper, 0.82, 0, 0, cup); rim.rotation.y = Math.PI / 2;
    const band = part(alongX(new THREE.CylinderGeometry(0.386, 0.443, 0.26, 48, 1, true)), glossMat(0x3f7fd0, { side: THREE.DoubleSide }), 0.45, 0, 0, cup);
    band.rotation.y = Math.PI; band.scale.set(1, 1.004, 1.004);
    // 코일(컵 바닥에 붙임)
    const copper = mat(0xc9762f, { metalness: 0.8, roughness: 0.28 });
    const coils = [4, 8].map((n) => {
      const c = new THREE.Group(); cup.add(c);
      for (let i = 0; i < n; i++) part(new THREE.TorusGeometry(0.17, 0.017, 10, 48), copper, -0.02 - i * 0.028, 0, 0, c).rotation.y = Math.PI / 2;
      return c;
    });
    // 자석(받침 위)
    const mg = new THREE.Group(); g.add(mg);
    const MX = -1.06;
    part(roundedBoxGeometry(0.36, 0.06, 0.36, 0.02), glossMat(0x2f3b55), MX - 0.08, 0.03, 0);
    part(new THREE.CylinderGeometry(0.035, 0.035, AY - 0.14, 16), steel, MX - 0.14, (AY - 0.14) / 2, 0, mg);
    const neo = mat(0xb9c1cf, { metalness: 1, roughness: 0.12, envMapIntensity: 1.5 });
    const discs = [0, 1].map((i) => {
      const d = new THREE.Group(); mg.add(d);
      part(alongX(new THREE.CylinderGeometry(0.14, 0.14, 0.085, 40)), neo, MX - i * 0.095, AY, 0, d);
      part(alongX(new THREE.CylinderGeometry(0.06, 0.06, 0.004, 32)), mat(0xd8342a), MX - i * 0.095 + 0.045, AY, 0, d);
      return d;
    });

    // 증폭기와 음악 재생 기기
    const amp = new THREE.Group(); amp.position.set(-1.55, 0, 0.55); g.add(amp);
    part(roundedBoxGeometry(0.62, 0.34, 0.44, 0.05), glossMat(0x2456c4), 0, 0.17, 0, amp);
    part(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 32), steel, 0.14, 0.18, 0.24, amp).rotation.x = Math.PI / 2;
    const led = part(new THREE.SphereGeometry(0.028, 16, 12), new THREE.MeshStandardMaterial({ color: 0x3a6b4a, emissive: 0x35ff7a, emissiveIntensity: 0 }), -0.15, 0.24, 0.225, amp);
    const phone = new THREE.Group(); phone.position.set(-1.9, 0.015, -0.15); phone.rotation.y = 0.35; g.add(phone);
    part(roundedBoxGeometry(0.34, 0.03, 0.62, 0.014), glossMat(0x222b3d), 0, 0.012, 0, phone);
    const scr = document.createElement('canvas'); scr.width = 128; scr.height = 240; const sc = scr.getContext('2d');
    sc.fillStyle = '#2d3f77'; sc.fillRect(0, 0, 128, 240); sc.fillStyle = '#ffd95c'; sc.font = '700 100px sans-serif'; sc.textAlign = 'center'; sc.textBaseline = 'middle'; sc.fillText('♪', 64, 120);
    const pt = new THREE.CanvasTexture(scr); pt.colorSpace = THREE.SRGBColorSpace;
    part(new THREE.PlaneGeometry(0.29, 0.54), new THREE.MeshBasicMaterial({ map: pt }), 0, 0.029, 0, phone).rotation.x = -Math.PI / 2;
    g.add(wire([V(-1.86, 0.03, 0.14), V(-1.9, 0.03, 0.4), V(-1.82, 0.08, 0.55)], 0x22262f, 0.014));
    const lead = (z, color) => g.add(wire([V(-1.25, 0.22, 0.55 + z * 0.4), V(-0.95, 0.06, 0.5 + z), V(-0.7, 0.08, 0.35 + z), V(-0.76, AY - 0.3, 0.16 + z * 0.4), V(-0.74, AY - 0.13, z)], color, 0.012));
    lead(0.07, 0xc2452d); lead(-0.07, 0x22262f);

    // 소음 측정기: 컵 앞 5 cm
    const SX = 0.72;
    const meter = new THREE.Group(); meter.position.set(SX, 0, 0); g.add(meter);
    part(new THREE.CylinderGeometry(0.22, 0.25, 0.05, 32), glossMat(0x2f3b55), 0.22, 0.025, 0, meter);
    part(new THREE.CylinderGeometry(0.035, 0.035, AY - 0.2, 16), steel, 0.22, (AY - 0.2) / 2, 0, meter);
    part(new THREE.SphereGeometry(0.085, 28, 20), mat(0x22262f, { roughness: 1 }), -0.34, AY, 0, meter);
    part(alongX(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 16)), steel, -0.16, AY, 0, meter);
    part(roundedBoxGeometry(0.74, 0.5, 0.16, 0.06), glossMat(0xf2b632), 0.36, AY + 0.04, 0, meter);
    const lcd = document.createElement('canvas'); lcd.width = 512; lcd.height = 300; const lc = lcd.getContext('2d');
    const lt = new THREE.CanvasTexture(lcd); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = 8;
    part(new THREE.PlaneGeometry(0.62, 0.364), new THREE.MeshBasicMaterial({ map: lt, toneMapped: false }), 0.36, AY + 0.05, 0.083, meter).castShadow = false;
    let shown = '';
    const show = (text) => {
      if (text === shown) return;
      shown = text;
      lc.fillStyle = '#d9f2d0'; lc.fillRect(0, 0, 512, 300);
      lc.fillStyle = '#14301c'; lc.textAlign = 'center'; lc.textBaseline = 'middle';
      lc.font = '800 170px "Pretendard Variable", "Pretendard", sans-serif'; lc.fillText(text, 256, 132);
      lc.font = '800 72px "Pretendard Variable", "Pretendard", sans-serif'; lc.fillText('dB', 256, 248);
      lt.needsUpdate = true;
    };

    // 퍼져 나가는 소리
    const rings = [0, 1, 2, 3].map(() => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.014, 8, 48, Math.PI * 0.72), new THREE.MeshBasicMaterial({ color: 0x2e8fd8, transparent: true, opacity: 0.8, depthWrite: false }));
      m.position.set(0.2, AY, 0); m.rotation.z = -Math.PI * 0.36; g.add(m); return m;
    });
    const names = [label('코일', { size: 0.17 }), label('자석', { size: 0.17 }), label('소음 측정기', { size: 0.17 })];
    names[0].position.set(-0.6, AY + 0.62, 0); names[1].position.set(-1.3, AY + 0.35, 0); names[2].position.set(1.1, AY + 0.55, 0);
    names.forEach((n) => g.add(n));

    g.userData.set = (state, t, { running, ran }) => {
      const now = ran ? DUR : running ? t : 0;
      const k = running || ran ? level(now) : 0;
      coils.forEach((c, i) => { c.visible = i === state.c; });
      discs[1].visible = state.m === 1;
      // 컵 바닥과 코일의 떨림(크게 보이게): 감은 수·자석이 많을수록 크다
      const power = 1 + state.c * 0.8 + state.m * 0.7;
      cup.position.x = -0.68 + (running ? 0.012 * power * k * Math.sin(now * 46) : 0);
      led.material.emissiveIntensity = running || ran ? 2 : 0;
      show(ran ? db(state) : running && now > ON + 1.3 ? db(state) : running ? '··' : '--');
      rings.forEach((r, i) => {
        const u = ((now - ON) * 0.9 + i / rings.length) % 1;
        const on = running ? now > ON : ran;
        r.visible = on;
        const p = ran ? i / rings.length : u;
        r.position.x = -0.02 + p * 0.28;
        r.scale.setScalar(0.55 + p * (0.45 + power * 0.22));
        r.material.opacity = (0.25 + power * 0.22) * (1 - p);
      });
    };
    return g;
  };
  return {
    aria: '종이컵 바닥의 코일과 자석으로 만든 스피커 3D. 컵 앞의 소음 측정기로 소리의 크기를 재요.',
    controls: [
      { key: 'c', label: '코일의 감은 수', options: R.map((r, i) => [i, r[0]]) },
      { key: 'm', label: '자석의 수', options: magnets.map((n, i) => [i, n]) },
    ],
    initial: { c: 0, m: 0 },
    scene: { build, view: { theta: -0.14, phi: 1.24, frame: [[-2.05, 0, -0.4], [1.75, 1.6, 0.75]] } },
    readouts: [['n', '감은 수'], ['m', '자석 수'], ['db', '소리 크기']],
    read: (s) => ({ n: R[s.c][0], m: magnets[s.m].replace('자석 ', ''), db: `${db(s)} dB` }),
    live: (s, t) => ({ n: R[s.c][0], m: magnets[s.m].replace('자석 ', ''), db: t > ON + 1.3 ? `${db(s)} dB` : '재는 중' }),
    runLabel: '음악 틀기',
    duration: () => DUR,
    columns: ['감은 수', '자석 수', '소리 크기(dB)'],
    freeCells: [1],
    row: (s) => ({ id: s.c * 10 + s.m, order: s.c * 10 + s.m, cells: [R[s.c][0], magnets[s.m].replace('자석 ', ''), db(s)] }),
    tips: {
      ready: (s) => `코일을 ${R[s.c][0]} 감고 ${magnets[s.m]}를 두었어요. 소리는 얼마나 클까요?`,
      running: () => '낮은 음량으로 음악을 틀었어요. 컵 바닥의 떨림과 측정기를 봐요.',
      done: () => '측정기의 값을 「표에 적기」로 남겨요.',
    },
    autoList: R.flatMap((_, c) => magnets.map((__, m) => ({ c, m }))),
    autoEnd: '네 가지를 모두 적었어요. 한 조건만 다른 두 값을 골라 견줘 봐요.',
    note: '컵의 떨림과 퍼지는 소리는 눈에 보이게 크게 그렸어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
