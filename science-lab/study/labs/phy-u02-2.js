// 고2 물리 전기와 자기 · 탐구 2 — 10 Ω과 20 Ω 저항을 직렬·병렬로 이어 전류와 전압 재기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 2.6;
const ON = 0.7;

export function spec(Q) {
  // [연결, 전원, 전체 전류, 10 Ω 전압, 20 Ω 전압]
  const R = Q.table.rows;
  const N = (c, i) => Number(R[c][i]);
  const level = (t) => smooth(ON, ON + 0.9, t);

  const build = ({ THREE, mat, label, labTable, powerSupply, switchKnife, meter, resistor, wire }) => {
    const g = new THREE.Group();
    g.add(labTable(5.2, 3.0));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const ps = powerSupply(); ps.position.set(-1.85, 0, -0.55); g.add(ps);
    const sw = switchKnife(); sw.position.set(-1.65, 0, 0.62); g.add(sw);
    const am = meter({ kind: 'A', max: 1.5 }); am.position.set(1.85, 0, -0.45); g.add(am);
    const v1 = meter({ kind: 'V', max: 10 }); v1.position.set(-0.52, 0, -0.75); g.add(v1);
    const v2 = meter({ kind: 'V', max: 10 }); v2.position.set(0.72, 0, -0.75); g.add(v2);
    const r1 = resistor({ text: '10 Ω' }), r2 = resistor({ text: '20 Ω' }); g.add(r1, r2);

    const at = (o, i) => o.terminals[i].clone().add(o.position);
    // 두 단자를 책상에 늘어뜨려 잇는 전선
    const path = (a, b, via = []) => [a, a.clone().add(V(0, -0.03, 0.06)).setY(Math.max(0.04, a.y - 0.1)), ...via.map(([x, z]) => V(x, 0.03, z)), b.clone().add(V(0, -0.03, 0.06)).setY(Math.max(0.04, b.y - 0.1)), b];
    const sets = [0, 1].map((c) => {
      const grp = new THREE.Group(); g.add(grp);
      const parallel = c === 1;
      r1.position.set(parallel ? 0.1 : -0.4, 0, parallel ? 0.28 : 0.62);
      r2.position.set(parallel ? 0.1 : 0.72, 0, parallel ? 1.05 : 0.62);
      const plus = at(ps, 1), minus = at(ps, 0);
      let lines;
      if (!parallel) {
        lines = [
          [path(plus, at(sw, 0), [[-1.9, 0.2]]), 0xc2452d],
          [path(at(sw, 1), at(r1, 0), [[-1.0, 0.85]]), 0xc2452d],
          [path(at(r1, 1), at(r2, 0), [[0.16, 0.92]]), 0xc2452d],
          [path(at(r2, 1), at(am, 1), [[1.5, 0.8], [2.4, 0.2]]), 0xc2452d],
          [path(at(am, 0), minus, [[1.35, 1.25], [-0.2, 1.35], [-1.1, 1.1], [-1.15, 0.2]]), 0x22262f],
        ];
      } else {
        const L = V(-0.6, 0.06, 0.66), Rn = V(0.85, 0.06, 0.66);
        lines = [
          [path(plus, at(sw, 0), [[-1.9, 0.2]]), 0xc2452d],
          [[at(sw, 1), V(-1.0, 0.05, 0.7), L], 0xc2452d],
          [[L, V(-0.52, 0.06, 0.4), at(r1, 0)], 0xc2452d],
          [[L, V(-0.52, 0.06, 0.96), at(r2, 0)], 0xc2452d],
          [[at(r1, 1), V(0.72, 0.06, 0.4), Rn], 0x22262f],
          [[at(r2, 1), V(0.72, 0.06, 0.96), Rn], 0x22262f],
          [path(Rn, at(am, 1), [[1.5, 0.7], [2.4, 0.2]]), 0x22262f],
          [path(at(am, 0), minus, [[1.35, 1.35], [-0.2, 1.55], [-1.1, 1.3], [-1.15, 0.2]]), 0x22262f],
        ];
      }
      lines.forEach(([pts, color]) => grp.add(wire(pts, color, 0.018)));
      // 전압계 전선
      const tap = (m, r, color, z) => {
        // 전압계의 (+)단자(오른쪽)를 전류가 들어오는 저항 왼쪽에 잇는다
        [0, 1].forEach((i) => grp.add(wire([at(m, i), at(m, i).add(V(i ? 0.08 : -0.08, -0.22, 0.14)), V(r.position.x + (i ? -0.46 : 0.46), 0.04 + i * 0.03, z), at(r, 1 - i)], color, 0.012)));
      };
      tap(v1, r1, 0x2456c4, parallel ? 0.05 : 0.2);
      tap(v2, r2, 0x1f8a5b, parallel ? 0.6 : 0.2);
      // 전류를 보여 주는 점: 갈래마다 전류가 클수록 빠르다
      const I = N(c, 2);
      const I1 = parallel ? N(c, 3) / 10 : I, I2 = parallel ? N(c, 4) / 20 : I;
      const flow = (parallel
        ? [[0, I], [1, I], [2, I1], [4, I1], [3, I2], [5, I2], [6, I], [7, I]]
        : [[0, I], [1, I], [2, I], [3, I], [4, I]]).map(([k, current]) => {
        const curve = new THREE.CatmullRomCurve3(lines[k][0], false, 'centripetal');
        const len = curve.getLength(), n = Math.max(1, Math.round(len / 0.3));
        const dots = Array.from({ length: n }, () => {
          const d = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffd11f, toneMapped: false }));
          grp.add(d); return d;
        });
        return { curve, len, dots, current };
      });
      return { grp, flow };
    });

    const names = [label('전류계', { size: 0.19 }), label('10 Ω', { size: 0.18 }), label('20 Ω', { size: 0.18 })];
    names[0].position.set(1.85, 1.2, -0.45); names[1].position.set(-0.6, 1.2, -0.75); names[2].position.set(0.8, 1.2, -0.75);
    names.forEach((n) => g.add(n));

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, parallel = c === 1;
      const now = ran ? DUR : running ? t : 0;
      const k = running || ran ? level(now) : 0;
      sets.forEach((s, i) => { s.grp.visible = i === c; });
      r1.position.set(parallel ? 0.1 : -0.4, 0, parallel ? 0.28 : 0.62);
      r2.position.set(parallel ? 0.1 : 0.72, 0, parallel ? 1.05 : 0.62);
      sw.setClosed(running || ran ? smooth(0.1, ON, now) : 0);
      ps.setReading(`${(N(c, 1) * k).toFixed(1)} V`);
      ps.setKnob(k * 0.6);
      am.setValue(N(c, 2) * k);
      v1.setValue(N(c, 3) * k);
      v2.setValue(N(c, 4) * k);
      sets[c].flow.forEach((f) => {
        f.dots.forEach((d, i) => {
          d.visible = k > 0.05;
          const u = ((i / f.dots.length) + (Math.max(0, now - ON) * f.current * 0.9) / f.len) % 1;
          d.position.copy(f.curve.getPointAt(u)); d.position.y += 0.012;
        });
      });
    };
    return g;
  };
  return {
    aria: '전원 장치, 스위치, 10 Ω과 20 Ω 저항, 전류계, 전압계 두 개를 이은 회로 3D. 스위치를 닫고 계기를 읽어요.',
    controls: [{ key: 'c', label: '저항의 연결', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 0.82, frame: [[-2.5, 0, -0.85], [2.45, 1.15, 1.4]] } },
    readouts: [['v', '전원'], ['i', '전체 전류'], ['v1', '10 Ω 전압'], ['v2', '20 Ω 전압']],
    read: (s) => ({ v: `${R[s.c][1]} V`, i: `${R[s.c][2]} A`, v1: `${R[s.c][3]} V`, v2: `${R[s.c][4]} V` }),
    live: (s, t) => ({ v: `${(N(s.c, 1) * level(t)).toFixed(1)} V`, i: `${(N(s.c, 2) * level(t)).toFixed(2)} A`, v1: `${(N(s.c, 3) * level(t)).toFixed(1)} V`, v2: `${(N(s.c, 4) * level(t)).toFixed(1)} V` }),
    runLabel: '스위치 닫기',
    duration: () => DUR,
    idle: () => true,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0]}로 이었어요. 스위치를 닫으면 두 저항에 걸리는 전압은 같을까요?`,
      running: () => '스위치를 닫았어요. 세 계기의 바늘을 잘 봐요.',
      done: () => '계기가 가리키는 값을 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '두 가지를 모두 적었어요. 전압 두 값과 전원 전압의 관계를 견줘 봐요.',
    note: '노란 점은 전류의 흐름이에요. 점이 빠를수록 전류가 세요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
