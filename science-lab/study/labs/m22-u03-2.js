// 중2 전기와 자기 · 탐구 2 — 니크롬선에 거는 전압을 바꾸며 전류를 재기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, clamp } from './util.js';

const DUR = 2.8;
const NAMES = ['A', 'B'];

export function spec(Q) {
  // head: ['전압(V)', 값…], rows: [['A의 전류(mA)', 값…], ['B의 전류(mA)', 값…]]
  const volts = Q.table.head.slice(1), R = Q.table.rows;
  const amps = (w, v) => R[w][v + 1];
  const top = Math.max(...R.flatMap((r) => r.slice(1).map(Number)));
  const vmax = Math.max(...volts.map(Number));
  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, roundedBoxGeometry, powerSupply, switchKnife, meter, wire } = kit;
    const g = new THREE.Group();
    g.add(labTable(4.9, 2.9));
    const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const at = (o, p) => p.clone().add(o.position);

    const ps = powerSupply({}); ps.position.set(-1.55, 0, -0.55); g.add(ps);
    const sw = switchKnife({}); sw.position.set(-1.45, 0, 0.75); g.add(sw);
    const am = meter({ kind: 'A', max: top * 1.25 }); am.position.set(1.55, 0, 0.6); g.add(am);
    const vm = meter({ kind: 'V', max: 10 }); vm.position.set(0.5, 0, -0.65); g.add(vm);

    // 니크롬선 판: A(앞, 짧다)와 B(뒤, 지그재그로 길다)
    const boardZ = 0.4;
    part(roundedBoxGeometry(1.45, 0.08, 0.9, 0.03), glossMat(0xc9975a, { roughness: 0.5 }), 0, 0.04, boardZ);
    const hot = [0, 1].map(() => new THREE.MeshStandardMaterial({ color: 0xaeb6c2, metalness: 0.75, roughness: 0.3, emissive: 0xff5a14, emissiveIntensity: 0 }));
    const posts = [];
    const paths = [[V(-0.58, 0.2, boardZ + 0.22), V(0.58, 0.2, boardZ + 0.22)], []];
    const zig = [V(-0.58, 0.2, boardZ - 0.22)];
    for (let i = 0; i < 11; i++) zig.push(V(-0.5 + i * 0.1, 0.2, boardZ - 0.22 + (i % 2 ? 0.1 : -0.1)));
    zig.push(V(0.58, 0.2, boardZ - 0.22));
    paths[1] = zig;
    paths.forEach((pts, w) => {
      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.02);
      part(new THREE.TubeGeometry(curve, 120, 0.018, 8), hot[w], 0, 0, 0);
      [-0.58, 0.58].forEach((x) => {
        const p = part(new THREE.CylinderGeometry(0.045, 0.055, 0.14, 20), mat(0xd8ab48, { metalness: 0.85, roughness: 0.25 }), x, 0.14, boardZ + (w ? -0.22 : 0.22));
        posts.push(p);
      });
    });
    const tags = ['니크롬선 A', '니크롬선 B'].map((s, w) => {
      const l = label(s, { size: 0.15 }); l.position.set(w ? -0.78 : 0, w ? 0.52 : 0.08, w ? boardZ - 0.35 : boardZ + 0.72); g.add(l); return l;
    });

    // 전선: 전원(+) → 스위치 → 니크롬선 왼쪽 → 니크롬선 오른쪽 → 전류계 → 전원(-), 전압계는 니크롬선 양 끝
    const y = 0.035;
    const ports = (w) => [V(-0.58, 0.2, boardZ + (w ? -0.22 : 0.22)), V(0.58, 0.2, boardZ + (w ? -0.22 : 0.22))];
    const pPlus = at(ps, ps.terminals[1]), pMinus = at(ps, ps.terminals[0]);
    const s0 = at(sw, sw.terminals[0]), s1 = at(sw, sw.terminals[1]);
    const a0 = at(am, am.terminals[0]), a1 = at(am, am.terminals[1]);
    const v0 = at(vm, vm.terminals[0]), v1 = at(vm, vm.terminals[1]);
    const RED = 0xc2452d, BLACK = 0x2a2f3d, BLUE = 0x2456c4;
    const lay = [null, null].map((_, w) => {
      const [L, Rr] = ports(w);
      return [
        [[pPlus, V(pPlus.x, y, pPlus.z + 0.25), V(-2.15, y, 0.35), V(s0.x - 0.15, y + 0.05, s0.z), s0], RED],
        [[s1, V(s1.x + 0.12, y, s1.z + 0.15), V(-0.8, y, boardZ + 0.5), V(L.x - 0.12, 0.12, L.z), L], RED],
        [[Rr, V(Rr.x + 0.16, 0.1, Rr.z), V(1.05, y, 1.05), V(a1.x, y, a1.z + 0.25), a1], RED],
        [[a0, V(a0.x - 0.05, y, a0.z + 0.2), V(1.1, y, -0.05), V(0.2, y, -0.2), V(-0.9, y, -0.1), V(pMinus.x, y, pMinus.z + 0.2), pMinus], BLACK],
        [[v0, V(v0.x - 0.05, y, v0.z + 0.2), V(L.x - 0.1, y, L.z - 0.2), V(L.x, 0.18, L.z - 0.02), L], BLUE],
        [[v1, V(v1.x + 0.08, y, v1.z + 0.2), V(Rr.x + 0.05, y, Rr.z - 0.22), V(Rr.x, 0.18, Rr.z - 0.02), Rr], BLUE],
      ];
    });
    const wires = lay[0].map(([pts, col]) => { const w = wire(pts, col); g.add(w); return w; });

    // 흐르는 전류 표시: 전원에서 나와 회로를 한 바퀴 도는 길
    const loop = [null, null].map((_, w) => {
      const pts = [];
      lay[w].slice(0, 2).forEach(([list]) => pts.push(...list));
      pts.push(...paths[w]);
      lay[w].slice(2, 4).forEach(([list]) => pts.push(...list));
      return new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    });
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xffd23c, toneMapped: false });
    const dots = Array.from({ length: 36 }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), dotMat); g.add(d); return d; });

    g.userData.set = (state, t, { running, ran }) => {
      const w = state.w, vi = state.v, I = Number(amps(w, vi)), U = Number(volts[vi]);
      const close = ran ? 1 : running ? smooth(0.05, 0.6, t) : 0;
      const k = ran ? 1 : running ? smooth(0.6, 1.8, t) : 0;
      sw.setClosed(close);
      ps.setReading(`${volts[vi]} V`);
      ps.setKnob(U / vmax);
      am.setValue(I * k); vm.setValue(U * k);
      wires.forEach((o, i) => o.setPoints(lay[w][i][0]));
      hot.forEach((m, i) => { m.emissiveIntensity = i === w ? k * (I / top) * 0.75 : 0; });
      const flow = close >= 1;
      const speed = (I / top) * 0.14;
      dots.forEach((d, i) => {
        d.visible = flow;
        if (flow) loop[w].getPointAt((((i / dots.length) + t * speed) % 1 + 1) % 1, d.position);
      });
      tags.forEach((l, i) => { l.visible = i === w; });
    };
    return g;
  };
  const graph = (rows) => {
    const W = 320, H = 190, X = (v) => 46 + (v / vmax) * 250, Y = (i) => 154 - (i / top) * 130;
    const pts = rows.map((r) => [r.cells[0], Number(r.cells[1]), Number(r.cells[2])]);
    const line = (name, color) => {
      const p = pts.filter((q) => q[0] === name).sort((a, b) => a[1] - b[1]);
      return (p.length > 1 ? `<polyline fill="none" stroke="${color}" stroke-width="2.5" points="${p.map((q) => `${X(q[1])},${Y(q[2])}`).join(' ')}"/>` : '')
        + p.map((q) => `<circle cx="${X(q[1])}" cy="${Y(q[2])}" r="4.5" fill="${color}"/>`).join('');
    };
    const ticks = volts.map((v) => `<line x1="${X(Number(v))}" y1="154" x2="${X(Number(v))}" y2="158" stroke="#1b2340"/><text x="${X(Number(v))}" y="171" font-size="12" text-anchor="middle" fill="#1b2340">${v}</text>`).join('')
      + R[0].slice(1).map((i) => `<line x1="42" y1="${Y(Number(i))}" x2="46" y2="${Y(Number(i))}" stroke="#1b2340"/><text x="38" y="${Y(Number(i)) + 4}" font-size="11" text-anchor="end" fill="#1b2340">${i}</text>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="전압에 따른 전류 그래프" style="width:100%;max-width:420px"><path d="M46 14V154H306" fill="none" stroke="#1b2340" stroke-width="1.5"/>${ticks}<text x="8" y="12" font-size="12" fill="#1b2340">전류(mA)</text><text x="306" y="186" font-size="12" text-anchor="end" fill="#1b2340">전압(V)</text>${line('A', '#2456c4')}${line('B', '#c2452d')}<text x="56" y="28" font-size="12" fill="#2456c4">● A</text><text x="98" y="28" font-size="12" fill="#c2452d">● B</text></svg>`;
  };
  return {
    aria: '전원 장치, 스위치, 니크롬선, 전류계, 전압계를 이은 회로 3D. 전압을 바꾸며 전류를 재요.',
    controls: [
      { key: 'w', label: '니크롬선', options: NAMES.map((n, i) => [i, n]) },
      { key: 'v', label: '전압', options: volts.map((v, i) => [i, `${v} V`]) },
    ],
    initial: { w: 0, v: 0 },
    scene: { build, view: { theta: 0.1, phi: 0.82, frame: [[-2.15, 0, -0.9], [2.05, 0.85, 1.25]] } },
    readouts: [['u', '전압계'], ['i', '전류계']],
    read: (s) => ({ u: `${volts[s.v]} V`, i: `${amps(s.w, s.v)} mA` }),
    live: (s, t) => { const k = smooth(0.6, 1.8, t); return { u: `${(Number(volts[s.v]) * k).toFixed(1)} V`, i: `${Math.round(clamp(k) * Number(amps(s.w, s.v)))} mA` }; },
    runLabel: '스위치 닫기',
    duration: () => DUR,
    columns: ['니크롬선', Q.table.head[0], '전류(mA)'],
    freeCells: [0],
    row: (s) => ({ id: `${s.w}-${s.v}`, order: s.w * 10 + s.v, cells: [NAMES[s.w], volts[s.v], amps(s.w, s.v)] }),
    after: (rows) => (rows.length ? graph(rows) : ''),
    tips: {
      ready: (s) => `니크롬선 ${NAMES[s.w]}에 ${volts[s.v]} V를 걸 거예요. 전류는 얼마나 흐를까요?`,
      running: () => '스위치를 닫았어요. 두 바늘을 봐요.',
      done: () => '전압계와 전류계의 값을 「표에 적기」로 남겨요.',
    },
    autoList: NAMES.flatMap((_, w) => volts.map((__, v) => ({ w, v }))),
    autoEnd: '여덟 번을 모두 적었어요. 전압이 커질 때 전류가 어떻게 바뀌는지, A와 B를 견주어 봐요.',
    note: '노란 점은 전류가 흐르는 길이에요. 전류계 눈금은 mA이고, 점이 빠를수록 전류가 세요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
