// 중2 전기와 자기 · 탐구 3 — 같은 저항 두 개와 같은 전구 두 개를 직렬·병렬로 이어 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 3;

export function spec(Q) {
  // head: ['', '한 개', '두 개 직렬', '두 개 병렬'], rows: [전원 옆 전류, 저항 하나의 전압, 전구의 밝기]
  const H = Q.table.head.slice(1), R = Q.table.rows;
  const cur = (c) => R[0][c + 1], volt = (c) => R[1][c + 1], lit = (c) => R[2][c + 1];
  const imax = Math.max(...R[0].slice(1).map(Number));
  // 밝기 글에 따른 전구의 불빛 세기
  const level = (s) => (/어둡/.test(s) ? 0.3 : 0.95);
  const build = (kit) => {
    const { THREE, label, labTable, powerSupply, meter, resistor, bulb, wire } = kit;
    const g = new THREE.Group();
    g.add(labTable(5.4, 3.8));
    const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const ZR = -0.55, ZB = 1.15, y = 0.035;
    const ps = [powerSupply({}), powerSupply({})];
    ps[0].position.set(-2.1, 0, -0.95); ps[1].position.set(-2.1, 0, 0.95); g.add(ps[0], ps[1]);
    const am = meter({ kind: 'A', max: imax * 1.25 }); am.position.set(-0.65, 0, -1.25); g.add(am);
    const vm = meter({ kind: 'V', max: 10 }); vm.position.set(1.85, 0, -1.25); g.add(vm);
    const res = [resistor({ text: '30 Ω' }), resistor({ text: '30 Ω' })]; g.add(...res);
    const bulbs = [bulb(), bulb()]; g.add(...bulbs);
    // 부품 자리(연결 방법마다)
    const rx = [[[0.45, ZR], [0, 0]], [[0.15, ZR], [1.15, ZR]], [[0.55, ZR - 0.3], [0.55, ZR + 0.3]]];
    const bx = [[[0.45, ZB], [0, 0]], [[0.15, ZB], [1.15, ZB]], [[0.65, ZB - 0.32], [0.65, ZB + 0.3]]];
    const T = (p, o, side) => V(p[0] + o[side].x, o[side].y, p[1] + o[side].z);
    const rt = [res[0].terminals, res[1].terminals], bt = [bulbs[0].terminals, bulbs[1].terminals];
    const plus = (o) => o.terminals[1].clone().add(o.position), minus = (o) => o.terminals[0].clone().add(o.position);
    const down = (p, dx = 0, dz = 0) => V(p.x + dx, y, p.z + dz);

    const RED = 0xc2452d, BLACK = 0x2a2f3d, BLUE = 0x2456c4;
    const sets = [0, 1, 2].map((c) => {
      const group = new THREE.Group(); g.add(group);
      const routes = [];
      // 긴 구간은 나눠서 책상 아래로 처지지 않게 한다
      const dense = (pts) => pts.flatMap((p, i) => {
        if (!i) return [p];
        const q = pts[i - 1], n = Math.max(1, Math.ceil(q.distanceTo(p) / 0.4));
        return Array.from({ length: n }, (_, j) => q.clone().lerp(p, (j + 1) / n)).map((v) => v.setY(Math.max(v.y, y)));
      });
      const add = (raw, color, share) => { const pts = dense(raw); group.add(wire(pts, color)); if (share != null) routes.push({ pts, share }); };
      // share: 전원 옆 전류에 대한 비율
      const circuit = (supply, pos, terms, z, meterIn) => {
        const a = (i) => T(pos[i], terms[i], 0), b = (i) => T(pos[i], terms[i], 1);
        const P = plus(supply), M = minus(supply);
        let start = [P, down(P, 0, 0.25)];
        if (meterIn) {
          const m0 = minus(am), m1 = plus(am);
          add([P, down(P, 0.15, 0.2), down(m0, -0.35, 0.35), down(m0, 0, 0.25), m0], RED, 1);
          start = [m1, down(m1, 0, 0.25)];
        }
        const end = [down(M, 0, 0.45), down(M, 0, 0.2), M];
        const ret = (from) => [...from, down(V(1.9, 0, z + 0.5)), down(V(-0.2, 0, z + 0.5)), ...end];
        if (c === 0) {
          add([...start, down(a(0), -0.2, 0), a(0)], RED, 1);
          add(ret([b(0), down(b(0), 0.2, 0)]), BLACK, 1);
        } else if (c === 1) {
          add([...start, down(a(0), -0.2, 0), a(0)], RED, 1);
          add([b(0), V((b(0).x + a(1).x) / 2, 0.06, z + 0.04), a(1)], RED, 1);
          add(ret([b(1), down(b(1), 0.2, 0)]), BLACK, 1);
        } else {
          const J = down(V(a(0).x - 0.32, 0, z)), K = down(V(b(0).x + 0.32, 0, z));
          add([...start, down(J, -0.2, 0), J], RED, 1);
          [0, 1].forEach((i) => {
            add([J, down(a(i), -0.15, 0), a(i)], RED, 0.5);
            add([b(i), down(b(i), 0.15, 0), K], BLACK, 0.5);
          });
          add(ret([K, down(K, 0.2, 0)]), BLACK, 1);
          [J, K].forEach((p) => { const n = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshStandardMaterial({ color: 0xd8ab48, metalness: 0.85, roughness: 0.25 })); n.position.copy(p).setY(0.05); group.add(n); });
        }
        if (meterIn) {
          const v0 = minus(vm), v1 = plus(vm), A = a(0), B = b(0);
          add([v0, down(v0, -0.1, 0.22), down(A, -0.04, -0.28), A], BLUE);
          add([v1, down(v1, 0.1, 0.22), down(B, 0.1, -0.26), B], BLUE);
        }
      };
      circuit(ps[0], rx[c], rt, ZR, true);
      circuit(ps[1], bx[c], bt, ZB, false);
      const curves = routes.map((r) => { const curve = new THREE.CatmullRomCurve3(r.pts, false, 'centripetal'); return { curve, len: curve.getLength(), share: r.share }; });
      return { group, curves };
    });
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xffd23c, toneMapped: false });
    const pool = Array.from({ length: 130 }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), dotMat); g.add(d); return d; });
    const tagR = label('저항', { size: 0.15 }); tagR.position.set(2.15, 0.25, ZR + 0.05); g.add(tagR);
    const tagB = label('꼬마전구', { size: 0.15 }); tagB.position.set(2.25, 0.25, ZB); g.add(tagB);

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c;
      const k = ran ? 1 : running ? smooth(0.3, 1.5, t) : 0;
      res.forEach((o, i) => { o.visible = i === 0 || c > 0; if (o.visible) o.position.set(rx[c][i][0], 0, rx[c][i][1]); });
      bulbs.forEach((o, i) => { o.visible = i === 0 || c > 0; if (o.visible) o.position.set(bx[c][i][0], 0, bx[c][i][1]); o.setOn(level(lit(c)) * k); });
      sets.forEach((s, i) => { s.group.visible = i === c; });
      ps.forEach((p) => { p.setReading(`${(Number(volt(0)) * k).toFixed(1)} V`); p.setKnob(k * 0.6); });
      am.setValue(Number(cur(c)) * k);
      vm.setValue(Number(volt(c)) * k);
      let n = 0;
      const flow = running ? t > 0.4 : ran;
      if (flow) {
        sets[c].curves.forEach(({ curve, len, share }) => {
          const count = Math.max(1, Math.round(len / 0.28));
          const speed = (Number(cur(c)) / imax) * share * 0.9;
          for (let i = 0; i < count && n < pool.length; i++, n++) {
            curve.getPointAt(((i / count + (t * speed) / len) % 1 + 1) % 1, pool[n].position);
            pool[n].visible = true;
          }
        });
      }
      for (; n < pool.length; n++) pool[n].visible = false;
    };
    return g;
  };
  return {
    aria: '저항과 꼬마전구를 한 개, 직렬, 병렬로 이은 회로 3D. 전류와 전압, 밝기를 견줘요.',
    controls: [{ key: 'c', label: '연결', options: H.map((h, i) => [i, h]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.06, phi: 0.5, frame: [[-2.75, 0, -1.5], [2.4, 0.7, 1.75]] } },
    readouts: [['i', '전원 옆 전류'], ['u', '저항 하나의 전압'], ['b', '전구의 밝기']],
    read: (s) => ({ i: `${cur(s.c)} mA`, u: `${volt(s.c)} V`, b: lit(s.c) }),
    live: (s, t) => { const k = smooth(0.3, 1.5, t); return { i: `${Math.round(Number(cur(s.c)) * k)} mA`, u: `${(Number(volt(s.c)) * k).toFixed(1)} V`, b: '?' }; },
    runLabel: '전원 켜기',
    duration: () => DUR,
    columns: ['연결', R[0][0], R[1][0], R[2][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [H[s.c], cur(s.c), volt(s.c), lit(s.c)] }),
    tips: {
      ready: (s) => `${H[s.c]}를 이었어요. 전류와 전압, 전구의 밝기는 어떻게 될까요?`,
      running: () => '전원을 켰어요. 계기와 전구를 함께 봐요.',
      done: () => '계기의 값과 전구의 밝기를 「표에 적기」로 남겨요.',
    },
    autoList: H.map((_, i) => ({ c: i })),
    autoEnd: '세 가지 연결을 모두 적었어요. 전류와 전압, 밝기를 하나씩 견주어 봐요.',
    note: '노란 점은 전류가 흐르는 길이에요. 전구 밝기는 저항 하나를 이었을 때를 기준으로 해요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
