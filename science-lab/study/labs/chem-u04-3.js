// 역동적인 화학 반응 · 탐구 3 — 염산과 NaOH 수용액의 부피비를 바꾸며 최고 온도와 색 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, swapLabel } from './util.js';

const DUR = 5;
const COLOR = { 파랑: 0x1668e0, 초록: 0x149a46, 노랑: 0xf5be00 };
// 폼 컵 안 액체 높이: 바닥 0.1, 100 mL가 0.82
const levelOf = (ml) => 0.1 + (0.72 * ml) / 100;

export function spec(Q) {
  const head = Q.table.head, R = Q.table.rows;
  const cups = head.slice(1);
  const start = /처음 온도는 ([\d.]+)/.exec(Q.read.join(' '))?.[1] ?? '';
  const value = (r, c) => R[r][c + 1];

  const build = ({ THREE, mat, glossMat, label, labTable, graduatedCylinder, roundedBoxGeometry, thickGlass }) => {
    const g = new THREE.Group();
    g.add(labTable(3.9, 2.3));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };

    // 속이 보이는 크고 하얀 폼 컵
    const foam = new THREE.MeshStandardMaterial({ color: 0xfbfbf7, roughness: 0.92, side: THREE.DoubleSide });
    const profile = [[0.001, 0.02], [0.5, 0.02], [0.72, 1.0], [0.77, 1.02], [0.76, 1.06], [0.69, 1.05], [0.48, 0.09], [0.001, 0.09]].map(([r, y]) => new THREE.Vector2(r, y));
    part(new THREE.LatheGeometry(profile, 72), foam, -0.25, 0, 0.1);
    part(new THREE.TorusGeometry(0.655, 0.012, 8, 72), mat(0xd9ded6, { roughness: 0.9 }), -0.25, 0.78, 0.1).rotation.x = Math.PI / 2;
    const liquidMat = new THREE.MeshStandardMaterial({ color: COLOR.노랑, roughness: 0.12, metalness: 0.05, emissive: COLOR.노랑, emissiveIntensity: 0.3 });
    const surface = part(new THREE.CircleGeometry(1, 72), liquidMat, -0.25, 0.3, 0.1);
    surface.rotation.x = -Math.PI / 2;
    const swirl = new THREE.Group(); swirl.position.set(-0.25, 0.3, 0.1); g.add(swirl);
    const foamDot = mat(0xffffff, { roughness: 0.3, opacity: 0.6 });
    for (let i = 0; i < 16; i++) {
      const r = 0.12 + ((i * 0.618) % 1) * 0.34, a = i * 2.4;
      part(new THREE.SphereGeometry(0.012 + (i % 3) * 0.006, 10, 8), foamDot, Math.cos(a) * r, 0.006, Math.sin(a) * r, swirl).castShadow = false;
    }
    const rod = part(new THREE.CylinderGeometry(0.026, 0.026, 1.35, 16), thickGlass(0xcfe6fa, 0.75), 0, 0, 0);

    // 컵에 꽂는 온도 센서와 큰 표시창
    part(new THREE.CylinderGeometry(0.032, 0.032, 1.1, 16), mat(0xc9d1dd, { metalness: 0.85, roughness: 0.22 }), -0.66, 0.75, -0.05);
    part(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 24), glossMat(0x262a33), -0.66, 1.4, -0.05);
    const stand = new THREE.Group(); stand.position.set(-1.55, 0, -0.35); g.add(stand);
    part(roundedBoxGeometry(0.7, 0.09, 0.4, 0.03), glossMat(0x2f3b55), 0, 0.045, 0, stand);
    part(roundedBoxGeometry(0.1, 0.9, 0.1, 0.03), glossMat(0x2f3b55), 0, 0.5, 0, stand);
    part(roundedBoxGeometry(1.08, 0.86, 0.16, 0.07), glossMat(0xe4e9f2), 0, 1.35, 0, stand);
    const curve = new THREE.CatmullRomCurve3([V(-0.66, 1.53, -0.05), V(-0.85, 1.95, -0.2), V(-1.4, 2.05, -0.35), V(-1.55, 1.78, -0.36)]);
    part(new THREE.TubeGeometry(curve, 40, 0.014, 8), glossMat(0x262a33), 0, 0, 0);

    const cv = document.createElement('canvas'); cv.width = 400; cv.height = 304;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    let shown = null;
    // 숫자와 20~30 ℃ 막대
    const draw = (temp) => {
      const text = temp.toFixed(1);
      if (text === shown) return;
      shown = text;
      const c = cv.getContext('2d');
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 400, 304);
      c.fillStyle = '#141b5d'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 112px "Pretendard Variable", Pretendard, sans-serif'; c.fillText(text, 168, 90);
      c.font = '700 54px "Pretendard Variable", Pretendard, sans-serif'; c.fillText('℃', 352, 100);
      c.fillStyle = '#e4e9f2'; c.fillRect(30, 180, 340, 44);
      c.fillStyle = '#e0452c'; c.fillRect(30, 180, 340 * clamp((temp - 20) / 10), 44);
      c.fillStyle = '#1b2340'; c.font = '700 34px "Pretendard Variable", Pretendard, sans-serif';
      for (const v of [20, 25, 30]) { const x = 30 + (v - 20) * 34; c.fillRect(x - 2, 224, 4, 16); c.fillText(String(v), x, 264); }
      tex.needsUpdate = true;
    };
    part(new THREE.PlaneGeometry(0.92, 0.7), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 1.35, 0.085, stand);

    // NaOH 수용액을 담은 눈금실린더. 입구를 축으로 기울인다
    const pour = new THREE.Group(); g.add(pour);
    const cyl = graduatedCylinder({ h: 1.3, r: 0.17, tint: 0x9fd0f5, opacity: 0.55 });
    cyl.position.y = -1.3; pour.add(cyl);
    const drops = Array.from({ length: 12 }, () => part(new THREE.SphereGeometry(0.032, 12, 10), mat(0x9fd0f5, { roughness: 0.1, emissive: 0x3f8fd0, emissiveIntensity: 0.35 }), 0, 0, 0));

    const acid = swapLabel(THREE, label, { size: 0.17 }); acid.position.set(-0.25, 0.22, 1.05); g.add(acid);
    const base = swapLabel(THREE, label, { size: 0.17 }); base.position.set(1.3, 0.16, 0.75); g.add(base);

    const colorNow = new THREE.Color(), goal = new THREE.Color();
    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, time = ran ? DUR : running ? t : 0;
      const a = Number(value(0, c)), b = Number(value(1, c));
      const go = smooth(0.2, 0.9, time), tilt = smooth(0.8, 1.4, time), out = smooth(1.2, 2.8, time), back = smooth(2.9, 3.6, time);
      const ml = a + b * out;
      const y = levelOf(ml);
      surface.position.y = y;
      surface.scale.setScalar(0.48 + ((0.69 - 0.48) * (y - 0.09)) / 0.96 - 0.004);
      swirl.position.y = y;
      const mix = smooth(1.3, 3.8, time);
      colorNow.set(COLOR.노랑).lerp(goal.set(COLOR[value(3, c)] ?? COLOR.노랑), mix);
      liquidMat.color.copy(colorNow); liquidMat.emissive.copy(colorNow);
      const stirring = running && time > 1.3 && time < 4.4;
      const ang = stirring ? time * 9 : 0.9;
      swirl.rotation.y = stirring ? -time * 5 : 0;
      rod.position.set(-0.25 + Math.cos(ang) * 0.24 + 0.05, 0.86, 0.1 + Math.sin(ang) * 0.2);
      rod.rotation.z = -0.28 - Math.cos(ang) * 0.1;
      const rest = V(1.3, 1.3, 0.25), over = V(0.55, 1.62, 0.1);
      pour.position.lerpVectors(rest, over, go * (1 - back));
      pour.rotation.z = 1.75 * tilt * (1 - back);
      cyl.setMl(Math.max(0, b * (1 - out)));
      drops.forEach((d, i) => {
        const u = (time * 2.4 + i / 12) % 1;
        d.visible = running && time > 1.3 && time < 2.8;
        d.position.set(0.52 - u * 0.5, 1.6 - u * u * (1.6 - y), 0.1);
      });
      const t0 = Number(start), t1 = Number(value(2, c));
      draw(t0 + (t1 - t0) * smooth(1.3, 4.5, time));
      acid.set(`염산 ${a} mL + BTB`);
      base.set(ran || time > 3 ? `NaOH ${b} mL 넣음` : `NaOH ${b} mL`);
    };
    return g;
  };

  const graph = (rows) => {
    const x = (i) => 56 + i * 56, y = (v) => 150 - (v - 22) * 17;
    const at = (q) => cups.indexOf(q.cells[0]);
    const pts = rows.map((q) => [at(q), Number(q.cells[3]), q.cells[4]]).sort((p, q) => p[0] - q[0]);
    const dot = { 파랑: '#1668e0', 초록: '#149a46', 노랑: '#e0ad00' };
    return `<svg viewBox="0 0 320 196" role="img" aria-label="컵마다 잰 최고 온도 그래프" font-size="12" fill="#1b2340">
      ${[22, 24, 26, 28].map((v) => `<line x1="36" y1="${y(v)}" x2="304" y2="${y(v)}" stroke="#e0e9f8"/><text x="30" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
      ${cups.map((n, i) => `<text x="${x(i)}" y="168" text-anchor="middle">${n}</text>`).join('')}
      <line x1="36" y1="150" x2="304" y2="150" stroke="#1b2340" stroke-width="1.5"/><line x1="36" y1="150" x2="36" y2="22" stroke="#1b2340" stroke-width="1.5"/>
      ${pts.length > 1 ? `<polyline points="${pts.map(([i, v]) => `${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="#243184" stroke-width="2"/>` : ''}
      ${pts.map(([i, v, c]) => `<circle cx="${x(i)}" cy="${y(v)}" r="6" fill="${dot[c] ?? '#243184'}"/>`).join('')}
      <text x="4" y="14">최고 온도(℃)</text><text x="304" y="188" text-anchor="end">컵</text></svg>`;
  };

  return {
    aria: '염산과 BTB가 든 폼 컵에 NaOH 수용액을 부어 온도와 색이 바뀌는 것을 보는 3D.',
    controls: [{ key: 'c', label: head[0], options: cups.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.05, phi: 0.95, frame: [[-2.1, 0, -0.5], [1.75, 2.0, 1.1]] } },
    readouts: [['a', R[0][0]], ['b', R[1][0]], ['t', R[2][0]], ['k', R[3][0]]],
    read: (s) => ({ a: value(0, s.c), b: value(1, s.c), t: value(2, s.c), k: value(3, s.c) }),
    live: (s) => ({ a: value(0, s.c), b: value(1, s.c), t: '?', k: '?' }),
    runLabel: (s) => `NaOH ${value(1, s.c)} mL 붓기`,
    duration: () => DUR,
    columns: [head[0], R[0][0], R[1][0], R[2][0], R[3][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [cups[s.c], value(0, s.c), value(1, s.c), value(2, s.c), value(3, s.c)] }),
    after: graph,
    tips: {
      ready: (s) => `처음 온도는 ${start} ℃예요. ${cups[s.c]} 컵에 NaOH 수용액을 넣으면 온도와 색이 어떻게 될까요?`,
      running: () => '저으면서 온도 표시와 용액의 색을 봐요.',
      done: () => '가장 높은 온도와 색을 「표에 적기」로 남겨요.',
    },
    autoList: cups.map((_, c) => ({ c })),
    autoEnd: '다섯 컵을 모두 적었어요. 온도가 가장 많이 오른 컵의 부피비를 찾아봐요.',
    note: '색은 잘 보이게 진하게 칠한 것이에요. 온도는 온도 센서와 표시창으로 나타냈어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
