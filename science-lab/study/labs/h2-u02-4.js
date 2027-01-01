// 환경과 에너지 · 탐구 4 — 자석을 코일에 넣었다 빼며 검류계 바늘의 눈금 읽기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, swapLabel } from './util.js';

const XC = -0.6, XOUT = 0.85;
const moveTime = (row) => (row[3] === '천천히' ? 1.5 : 0.55);
const ease = (u) => (1 - Math.cos(Math.PI * clamp(u))) / 2;
const speed = (u) => (u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0);

export function spec(Q) {
  const head = Q.table.head, R = Q.table.rows;

  const build = ({ THREE, mat, glossMat, label, labTable, coil, barMagnet, meter, wire, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(3.7, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };

    const few = coil({ turns: 10, r: 0.31, len: 0.8 }), many = coil({ turns: 20, r: 0.31, len: 0.8 });
    for (const c of [few, many]) { c.position.set(XC, 0, 0.3); g.add(c); }
    const y = few.axisY - 0.08;

    // 자석. N극이 코일 쪽을 향한다
    const magnet = new THREE.Group(); g.add(magnet);
    const weak = barMagnet({ len: 0.72 }); weak.rotation.y = Math.PI; magnet.add(weak);
    const strong = barMagnet({ len: 0.76 }); strong.rotation.y = Math.PI; strong.scale.set(1, 1.25, 1.2); strong.position.y = -0.02; magnet.add(strong);
    const gold = mat(0xe9b93a, { metalness: 0.75, roughness: 0.25 });
    const band = part(roundedBoxGeometry(0.07, 0.222, 0.332, 0.01), gold, 0, 0.08, 0, magnet);
    part(new THREE.CylinderGeometry(0.035, 0.035, 0.55, 16), glossMat(0x8b96a8), 0.64, 0.08, 0, magnet).rotation.z = Math.PI / 2;
    part(new THREE.CylinderGeometry(0.07, 0.07, 0.24, 20), glossMat(0x2f3b55), 1.02, 0.08, 0, magnet).rotation.z = Math.PI / 2;

    const gal = meter({ kind: 'G', max: 15 }); gal.scale.setScalar(1.55); gal.position.set(0.35, 0, -0.72); g.add(gal);
    // 바늘이 가장 많이 간 자리 표시
    const face = gal.children.find((o) => o.isGroup && Math.abs(o.rotation.x + 0.18) < 0.001);
    const marks = [1, -1].map(() => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.085, 16), mat(0xf08a1c, { emissive: 0xf08a1c, emissiveIntensity: 0.55 })); face.add(m); return m; });
    const put = (m, v) => {
      const a = (v / 15) * Math.PI * 0.3, r = 0.29;
      m.position.set(Math.sin(a) * r, 0.116 + Math.cos(a) * r, 0.155);
      m.rotation.z = -a;
    };

    g.add(wire([V(XC - 0.5, 0.18, 0.55), V(-1.55, 0.05, 0.45), V(-1.3, 0.05, -0.35), V(0.35 - 0.53, 0.48, -0.38)], 0x262a33, 0.018));
    g.add(wire([V(XC + 0.5, 0.18, 0.55), V(0.3, 0.04, 0.7), V(1.35, 0.05, 0.1), V(0.35 + 0.53, 0.48, -0.38)], 0xc2452d, 0.018));

    const coilName = swapLabel(THREE, label, { size: 0.17 }); coilName.position.set(XC, 0.1, 0.95); g.add(coilName);
    const magName = swapLabel(THREE, label, { size: 0.17 }); g.add(magName);

    g.userData.set = (state, t, { running, ran }) => {
      const row = R[state.e], T = moveTime(row), time = running ? t : 0;
      const many200 = row[1] === '200', strongOne = row[2] === '센 자석', V0 = Number(row[4]);
      few.visible = !many200; many.visible = many200;
      weak.visible = !strongOne; strong.visible = band.visible = strongOne;
      const uIn = (time - 0.5) / T, uOut = (time - 0.5 - T - 0.6) / T;
      const into = running ? ease(uIn) - ease(uOut) : 0;
      magnet.position.set(XOUT + (XC - XOUT) * into, y, 0.3);
      gal.setValue(running ? V0 * (speed(uIn) - speed(uOut)) : 0);
      put(marks[0], V0); put(marks[1], -V0);
      marks[0].visible = ran || (running && uIn > 0.5);
      marks[1].visible = ran || (running && uOut > 0.5);
      coilName.set(`코일 ${row[1]}회`);
      magName.set(row[2]);
      magName.position.set(XOUT + 0.2, 0.1, 0.95);
    };
    return g;
  };

  const chart = (rows) => {
    const y = (v) => 140 - v * 9;
    return `<svg viewBox="0 0 320 176" role="img" aria-label="실험마다 바늘이 움직인 눈금 막대그래프" font-size="12" fill="#1b2340">
      ${[0, 4, 8, 12].map((v) => `<line x1="34" y1="${y(v)}" x2="304" y2="${y(v)}" stroke="#e0e9f8"/><text x="28" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
      ${R.map((r, i) => `<text x="${70 + i * 66}" y="158" text-anchor="middle">${r[0]}</text>`).join('')}
      ${rows.map((q) => { const i = q.order, v = Number(q.cells[4]); return `<rect x="${52 + i * 66}" y="${y(v)}" width="36" height="${v * 9}" rx="4" fill="#243184"/><text x="${70 + i * 66}" y="${y(v) - 5}" text-anchor="middle">${q.cells[4]}</text>`; }).join('')}
      <line x1="34" y1="140" x2="304" y2="140" stroke="#1b2340" stroke-width="1.5"/><text x="4" y="14">바늘 눈금</text></svg>`;
  };

  return {
    aria: '막대자석을 코일에 넣었다 빼면 검류계 바늘이 움직이는 3D.',
    controls: [{ key: 'e', label: head[0], options: R.map((r, i) => [i, `${r[0]} ${r[1]}회·${r[2].replace(' 자석', '한')}·${r[3]}`.replace('약한한', '약한').replace('센한', '센')]) }],
    initial: { e: 0 },
    scene: { build, view: { theta: 0.06, phi: 1.1, frame: [[-1.7, 0, -0.95], [1.85, 1.5, 1.05]] } },
    readouts: [['n', head[1]], ['m', head[2]], ['v', head[3]], ['g', head[4]]],
    read: (s) => ({ n: R[s.e][1], m: R[s.e][2], v: R[s.e][3], g: R[s.e][4] }),
    live: (s) => ({ n: R[s.e][1], m: R[s.e][2], v: R[s.e][3], g: '?' }),
    runLabel: (s) => (R[s.e][3] === '천천히' ? '천천히 넣었다 빼기' : '빠르게 넣었다 빼기'),
    duration: (s) => 2 * moveTime(R[s.e]) + 1.6,
    columns: [...head],
    row: (s) => ({ id: s.e, order: s.e, cells: [...R[s.e]] }),
    after: chart,
    tips: {
      ready: (s) => [
        '자석을 코일에 넣었다 빼면 검류계 바늘은 어떻게 움직일까요?',
        '같은 코일과 자석을 더 빠르게 움직이면 바늘 눈금은 어떻게 될까요?',
        '감은 수가 더 많은 코일로 바꾸면 바늘 눈금은 어떻게 될까요?',
        '더 센 자석으로 바꾸면 바늘 눈금은 어떻게 될까요?',
      ][s.e] ?? '자석을 움직이면 바늘은 어떻게 될까요?',
      running: () => '넣을 때, 멈췄을 때, 뺄 때 바늘이 어느 쪽을 가리키는지 봐요.',
      done: () => '주황색 표시가 바늘이 가장 많이 간 자리예요. 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, e) => ({ e })),
    autoEnd: '네 가지를 모두 적었어요. 한 번에 한 가지 조건만 다른 두 실험을 골라 견줘 봐요.',
    note: '코일은 감은 수의 차이만 보이도록 적게 그렸어요. 천천히 움직이는 빠르기도 잘 보이게 나타낸 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
