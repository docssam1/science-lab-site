// 화학 평형 · 탐구 1 — 두 눈금실린더 사이에서 물을 동시에 옮기며 동적 평형 알아보기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, arrowMesh } from './util.js';

const DUR = 5.2, DUR0 = 2;
// 실린더 가운데 x, 실린더 높이와 반지름, 피펫 길이
const CX = 0.74, H = 1.75, R = 0.27, PH = 1.25;

export function spec(Q) {
  const head = Q.table.head, times = head.slice(1), rows = Q.table.rows;
  const A = rows[0].slice(1).map(Number), B = rows[1].slice(1).map(Number);

  const build = ({ THREE, mat, label, labTable, graduatedCylinder, pipette, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(3.4, 1.7));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const TINT_A = 0x1f7fe0, TINT_B = 0x1f7fe0;
    const ca = graduatedCylinder({ h: H, r: R, max: 100, tint: TINT_A, opacity: 0.75 });
    const cb = graduatedCylinder({ h: H, r: R, max: 100, tint: TINT_B, opacity: 0.75 });
    ca.position.x = -CX; cb.position.x = CX; g.add(ca, cb);
    // 뒤에 흰 판을 세워 물 높이가 잘 보이게 한다
    const card = new THREE.Mesh(roundedBoxGeometry(2.7, 2.0, 0.05, 0.02), mat(0xf7f9ff, { roughness: 0.9 }));
    card.position.set(0, 1.0, -0.55); card.receiveShadow = true; g.add(card);

    const pa = pipette({ tint: TINT_A, h: PH }), pb = pipette({ tint: TINT_B, h: PH });
    g.add(pa, pb);
    const mark = [0, 1].map(() => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(R + 0.05, 0.012, 8, 48), mat(0xd8402f, { emissive: 0xd8402f, emissiveIntensity: 0.3 }));
      m.rotation.x = Math.PI / 2; g.add(m); return m;
    });
    const flowA = arrowMesh(THREE, 0x2456c4, 0.028), flowB = arrowMesh(THREE, 0x1f8a5b, 0.028); g.add(flowA, flowB);
    const la = label('눈금실린더 A', { size: 0.17 }); la.position.set(-CX, 0.18, 0.62); g.add(la);
    const lb = label('눈금실린더 B', { size: 0.17 }); lb.position.set(CX, 0.18, 0.62); g.add(lb);

    const TOP = H + 0.14, DOWN = 0.14;
    const drops = Array.from({ length: 2 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10), mat(TINT_A, { roughness: 0.2 })); g.add(m); return m; });

    // 피펫 하나의 움직임: 자기 실린더에서 빨아들이고 건너편에 내려놓고 돌아온다
    const path = (from, to, z, t, draw) => {
      const down1 = smooth(0.0, 0.7, t), up1 = smooth(1.45, 2.05, t), cross = smooth(2.05, 3.05, t), down2 = smooth(3.05, 3.55, t), up2 = smooth(4.35, 4.75, t), home = smooth(4.75, 5.15, t);
      let y = TOP + (DOWN - TOP) * down1 + (TOP - DOWN) * up1;
      y += (H * 0.72 - TOP) * down2 + (TOP - H * 0.72) * up2;
      const x = from + (to - from) * cross - (to - from) * home;
      const dz = z * Math.sin(Math.PI * clamp((t - 2.05) / 3.1));
      return { x, y, dz, fill: draw * (smooth(0.75, 1.4, t) - smooth(3.6, 4.3, t)) };
    };

    g.userData.set = (state, t, { running, ran }) => {
      const n = state.n, prev = Math.max(0, n - 1);
      const time = running ? t : 0;
      const dA = n ? A[prev] / 2 : 0, dB = n ? B[prev] / 4 : 0;
      let a = A[prev], b = B[prev];
      if (ran) { a = A[n]; b = B[n]; }
      else if (running && n) {
        const take = smooth(0.75, 1.4, time), give = smooth(3.6, 4.3, time);
        a = A[prev] - dA * take + (A[n] - A[prev] + dA) * give;
        b = B[prev] - dB * take + (B[n] - B[prev] + dB) * give;
      }
      ca.setMl(a); cb.setMl(b);
      const move = n && (running || ran);
      const p = path(-CX, CX, 0.34, move && running ? time : 0, n ? dA / 90 : 0);
      const q = path(CX, -CX, -0.34, move && running ? time : 0, n ? dB / 90 : 0);
      pa.position.set(p.x, p.y, p.dz); pb.position.set(q.x, q.y, q.dz);
      pa.setLevel(clamp(p.fill * 1.6)); pb.setLevel(clamp(q.fill * 1.6));
      // 건너가며 내려놓는 동안의 물방울
      [[drops[0], p, CX, b], [drops[1], q, -CX, a]].forEach(([d, s, x, level], i) => {
        const on = running && n && time > 3.6 && time < 4.3 && (i ? dB : dA) > 0;
        d.visible = !!on;
        if (on) d.position.set(x, s.y - ((time * 2.6 + i * 0.3) % 1) * Math.max(0.05, s.y - cb.yOf(level)), s.dz);
      });
      // 0번: 눈금을 읽는 빨간 고리가 물 높이로 내려온다
      const read = n === 0 ? (ran ? 1 : running ? smooth(0.1, DUR0 - 0.3, t) : 0) : ran ? 1 : 0;
      [[mark[0], -CX, a], [mark[1], CX, b]].forEach(([m, x, ml]) => {
        m.visible = read > 0;
        m.position.set(x, H + 0.1 + (ca.yOf(ml) - H - 0.1) * read, 0);
      });
      const flow = ran && n > 0 ? 1 : 0;
      flowA.set(V(-0.35, TOP + PH * 0.55, 0.25), V(1, 0, 0), flow * 0.7);
      flowB.set(V(0.35, TOP + PH * 0.3, -0.25), V(-1, 0, 0), flow * 0.7);
    };
    return g;
  };

  const graph = (recorded) => {
    const W = 320, Hh = 200, x = (v) => 44 + Number(v) * 50, y = (v) => 166 - (Number(v) / 100) * 140;
    const grid = times.map((n) => `<text x="${x(n)}" y="182" text-anchor="middle">${n}</text>`).join('')
      + [20, 40, 60, 80, 100].map((v) => `<line x1="44" y1="${y(v)}" x2="${x(5.2)}" y2="${y(v)}" stroke="#e0e9f8"/><text x="38" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
    const line = (col, color) => {
      const pts = recorded.map((r) => [r.cells[0], r.cells[col]]);
      return (pts.length > 1 ? `<polyline points="${pts.map(([p, q]) => `${x(p)},${y(q)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2.5"/>` : '')
        + pts.map(([p, q]) => `<circle cx="${x(p)}" cy="${y(q)}" r="4.5" fill="${color}"/>`).join('');
    };
    return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="옮긴 횟수에 따른 A와 B의 물 부피 그래프" font-size="12" fill="#1b2340">${grid}
      <line x1="44" y1="166" x2="${x(5.2)}" y2="166" stroke="#1b2340" stroke-width="1.5"/><line x1="44" y1="166" x2="44" y2="20" stroke="#1b2340" stroke-width="1.5"/>
      ${line(1, '#2456c4')}${line(2, '#1f8a5b')}<text x="4" y="12">부피(mL)</text><text x="${W - 4}" y="197" text-anchor="end">옮긴 횟수</text>
      <text x="200" y="12" fill="#2456c4">● A</text><text x="240" y="12" fill="#1f8a5b">● B</text></svg>`;
  };

  return {
    aria: '색소 탄 물이 든 눈금실린더 두 개에서 피펫 두 개로 물을 동시에 덜어 서로 옮기는 3D.',
    controls: [{ key: 'n', label: '옮긴 횟수', options: times.map((v, i) => [i, `${v}번`]) }],
    initial: { n: 0 },
    shape: 'tall',
    scene: { build, view: { theta: 0.12, phi: 1.3, frame: [[-1.2, 0, -0.4], [1.2, 3.3, 0.5]] } },
    readouts: [['n', head[0]], ['a', rows[0][0]], ['b', rows[1][0]]],
    read: (s) => ({ n: times[s.n], a: rows[0][s.n + 1], b: rows[1][s.n + 1] }),
    live: (s) => ({ n: times[s.n], a: '?', b: '?' }),
    runLabel: (s) => (s.n ? `${times[s.n]}번째 옮기기` : '처음 부피 읽기'),
    duration: (s) => (s.n ? DUR : DUR0),
    columns: [head[0], rows[0][0], rows[1][0]],
    row: (s) => ({ id: s.n, order: s.n, cells: [times[s.n], rows[0][s.n + 1], rows[1][s.n + 1]] }),
    after: graph,
    tips: {
      ready: (s) => (s.n ? `A의 절반과 B의 4분의 1을 동시에 옮기면 ${times[s.n]}번째에는 A, B의 물이 얼마가 될까요?` : '처음에 A에 물을 넣고 B는 비워 두었어요. 눈금을 읽어요.'),
      running: (s) => (s.n ? '두 피펫이 동시에 물을 덜어 서로 옮겨 담아요.' : '눈높이를 맞추고 눈금을 읽어요.'),
      done: () => 'A와 B의 부피를 「표에 적기」로 남겨요.',
    },
    autoList: times.map((_, i) => ({ n: i })),
    autoEnd: '횟수마다 모두 적었어요. 부피가 어떻게 달라지다가 어떻게 되는지 그래프를 견줘 봐요.',
    note: '부피는 정수로 반올림한 값이에요. 화살표는 한 번에 두 방향으로 물이 옮겨 간다는 뜻이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
