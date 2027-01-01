// 중1 힘의 작용 · 탐구 4 — 비탈의 미니카, 실에 매단 고무마개, 진자의 운동과 힘.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, rodMesh, arrowMesh } from './util.js';

// 실행 시간, 자취를 남기는 간격(초)
const DUR = [2.2, 3.2, 3.6], STEP = [0.22, 0.2, 0.2];
const NAMES = ['비탈의 미니카', '돌리는 고무마개', '진자'];

export function spec(Q) {
  const R = Q.table.rows;
  const build = ({ THREE, mat, glossMat, label, labTable, lathe, round, track, toyCar, ball }) => {
    const g = new THREE.Group();
    g.add(labTable(3.4, 2.6));
    const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const metal = mat(0xc3ccd9, { metalness: 0.85, roughness: 0.22 }), thread = mat(0x3d424f);
    const iron = mat(0x2f3b55, { metalness: 0.45, roughness: 0.4 });
    const part = (geo, material, x, y, z, to) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const toys = [0, 1, 2].map(() => { const o = new THREE.Group(); g.add(o); return o; });

    // 1) 비탈과 미니카
    const A = V(-1.25, 1.05, 0), B = V(1.25, 0.12, 0), len = B.clone().sub(A).length();
    const tilt = Math.atan2(A.y - B.y, B.x - A.x);
    const ramp = track({ len, tilt, low: B.y + 0.035, width: 0.6 }); toys[0].add(ramp);
    const dir = ramp.dir, nrm = ramp.normal;
    const car = toyCar(); car.rotation.z = ramp.angle; toys[0].add(car);
    const carS = (t) => 0.3 + (len - 0.68) * clamp(t / DUR[0]) ** 2;
    const carAt = (t) => ramp.at(carS(t), 0.005);

    // 2) 고무마개 원운동(가운데 기둥에 실)
    const C = V(0, 1.05, 0), RAD = 1.0, W = (Math.PI * 2) / 1.6;
    part(lathe(round([[0.001, 0], [0.34, 0, 0.03], [0.34, 0.07, 0.03], [0.1, 0.12, 0.04], [0.07, 0.2], [0.001, 0.2]]), 48), iron, 0, 0, 0, toys[1]);
    part(new THREE.CylinderGeometry(0.035, 0.035, 0.94, 24), metal, 0, 0.58, 0, toys[1]);
    part(new THREE.CylinderGeometry(0.07, 0.07, 0.07, 24), iron, 0, C.y - 0.05, 0, toys[1]);
    part(new THREE.SphereGeometry(0.055, 24, 18), metal, C.x, C.y, C.z, toys[1]);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(RAD, 0.006, 6, 100), mat(0xb7c6e6)); ring.rotation.x = Math.PI / 2; ring.position.copy(C); toys[1].add(ring);
    const stopper = part(lathe(round([[0.001, -0.09], [0.135, -0.09, 0.025], [0.105, 0.085, 0.02], [0.045, 0.085], [0.04, 0.06], [0.001, 0.06]]), 40), mat(0x33363f, { roughness: 0.75 }), 0, 0, 0, toys[1]);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.008, 8, 40), mat(0xd8604f, { roughness: 0.5 })); band.rotation.x = Math.PI / 2; band.position.y = -0.015; stopper.add(band);
    const cord = rodMesh(THREE, thread, 0.01); toys[1].add(cord);
    const stub = rodMesh(THREE, thread, 0.01); toys[1].add(stub);
    const circle = (t) => V(RAD * Math.cos(W * t), C.y, RAD * Math.sin(W * t));
    const tangent = (t) => V(-Math.sin(W * t), 0, Math.cos(W * t));
    // 끊긴 뒤: 그 순간의 접선 방향 + 떨어짐
    const flight = (cut, t) => {
      const d = Math.max(0, t - cut), v = tangent(cut).multiplyScalar(RAD * W * 0.42);
      return circle(cut).addScaledVector(v, Math.min(d, 0.62)).setY(Math.max(0.09, C.y - 2.5 * d * d));
    };

    // 3) 진자
    const P = V(0, 2.0, 0), L = 1.55, A0 = 0.75, W2 = (Math.PI * 2) / 2.4;
    for (const x of [-1.15, 1.15]) {
      part(lathe(round([[0.001, 0], [0.22, 0, 0.02], [0.22, 0.05, 0.02], [0.06, 0.1, 0.03], [0.001, 0.1]]), 40), iron, x, 0, 0, toys[2]);
      part(new THREE.CylinderGeometry(0.035, 0.035, 2.08, 20), metal, x, 1.04, 0, toys[2]);
      part(new THREE.CylinderGeometry(0.065, 0.065, 0.15, 24), iron, x, P.y + 0.04, 0, toys[2]);
    }
    const bar = rodMesh(THREE, metal, 0.035); bar.set(V(-1.24, P.y + 0.04, 0), V(1.24, P.y + 0.04, 0)); toys[2].add(bar);
    part(new THREE.CylinderGeometry(0.055, 0.055, 0.1, 20), iron, P.x, P.y + 0.02, 0, toys[2]);
    // 진자 추: 쇠공과 실을 매는 고리(가운데가 원점)
    const bob = new THREE.Group(); toys[2].add(bob);
    const steel = ball({ r: 0.13 }); steel.position.y = -0.13; bob.add(steel);
    part(new THREE.TorusGeometry(0.026, 0.008, 8, 20), metal, 0, 0.145, 0, bob);
    const line = rodMesh(THREE, thread, 0.009); toys[2].add(line);
    const angle = (t) => -A0 * Math.cos(W2 * t);
    const bobAt = (t) => V(P.x + L * Math.sin(angle(t)), P.y - L * Math.cos(angle(t)), 0);

    // 자취 점(같은 시간 간격), 운동 방향 화살표, 힘 화살표와 이름
    const dots = Array.from({ length: 16 }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), mat(0x7c9be0)); g.add(d); return d; });
    const vel = arrowMesh(THREE, 0x1f8a5b, 0.03); g.add(vel);
    const forces = [0xc2452d, 0x2456c4, 0x8a4fc4].map((c) => { const a = arrowMesh(THREE, c, 0.024); g.add(a); return a; });
    const tags = [['중력', '바닥이 떠받치는 힘', '마찰력'], ['중력', '실이 당기는 힘'], ['중력', '실이 당기는 힘']].map((list) => list.map((s) => { const t = label(s, { size: 0.13 }); g.add(t); return t; }));

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, moving = running || ran, T = moving ? t : 0;
      toys.forEach((o, i) => { o.visible = i === c; });
      const cut = c === 1 && state.cutAt != null ? state.cutAt : null;
      let at, v, speed;
      if (c === 0) {
        const tt = Math.min(T, DUR[0]); v = dir; speed = moving ? 0.15 + 0.55 * clamp(tt / DUR[0]) : 0;
        car.position.copy(carAt(0)); car.setRoll(carS(tt) - carS(0));
        at = carAt(tt).addScaledVector(nrm, 0.17);
      } else if (c === 1) {
        if (cut != null && T > cut) { at = flight(cut, T); v = tangent(cut); speed = T - cut < 0.62 ? 0.5 : 0; }
        else { at = circle(T); v = tangent(T); speed = moving ? 0.5 : 0; }
        stopper.position.copy(at); stopper.quaternion.setFromUnitVectors(V(0, 1, 0), (cut != null && T > cut ? v : at.clone().sub(C)).clone().normalize());
        cord.visible = cut == null || T <= cut; cord.set(C, at);
        stub.visible = !cord.visible; if (stub.visible) stub.set(C, C.clone().lerp(circle(cut), 0.35).setY(C.y - 0.3));
      } else {
        at = bobAt(T); bob.position.copy(at); bob.rotation.z = angle(T); line.set(P, at);
        const rate = moving ? Math.sin(W2 * T) : 0; v = V(Math.cos(angle(T)), Math.sin(angle(T)), 0).multiplyScalar(Math.sign(rate) || 1); speed = Math.abs(rate) * 0.6;
      }
      vel.set(at.clone().addScaledVector(v, 0.17), v, speed);
      // 자취: 같은 시간 간격으로 찍은 자리
      const path = c === 0 ? (s) => carAt(s).addScaledVector(nrm, 0.04) : c === 1 ? circle : bobAt;
      const count = moving ? Math.floor(Math.min(T, cut ?? T) / STEP[c]) + 1 : 0, first = Math.max(0, count - (c === 1 ? 8 : c === 2 ? 12 : 16));
      dots.forEach((d, i) => { const k = first + i; d.visible = k < count; if (d.visible) d.position.copy(path(k * STEP[c])); });
      // 힘: 실행이 끝난 뒤에 보여 준다
      const flying = cut != null && T > cut;
      const list = c === 0 ? [[V(0, -1, 0), 0.5], [nrm, 0.47], [dir.clone().negate(), 0.2]]
        : c === 1 ? [[V(0, -1, 0), 0.4], ...(flying ? [] : [[C.clone().sub(at).normalize(), 0.62]])]
          : [[V(0, -1, 0), 0.45], [P.clone().sub(at).normalize(), 0.6]];
      forces.forEach((a, i) => { const f = list[i]; a.set(at, f ? f[0] : nrm, ran && f ? f[1] : 0); });
      tags.forEach((set, i) => set.forEach((s, k) => {
        const f = i === c ? list[k] : null; s.visible = ran && !!f;
        if (s.visible) s.position.copy(at).addScaledVector(f[0], f[1] + 0.16);
      }));
    };
    return g;
  };
  return {
    aria: '비탈의 미니카, 돌리는 고무마개, 진자의 운동 3D. 빠르기와 운동 방향을 살펴봐요.',
    controls: [{ key: 'c', label: '살펴볼 것', options: NAMES.map((n, i) => [i, n.split(' ').pop()]) }],
    initial: { c: 0, cutAt: null },
    reset: () => ({ cutAt: null }),
    scene: { build, view: { theta: 0.18, phi: 1.12, frame: [[-1.35, 0, -0.9], [1.35, 2.1, 0.9]] } },
    readouts: [['v', '빠르기'], ['d', '운동 방향'], ['f', '작용하는 힘']],
    read: (s) => ({ v: R[s.c][1], d: R[s.c][2], f: R[s.c][3] }),
    runLabel: (s) => ['굴리기', '돌리기', '놓기'][s.c],
    duration: (s) => DUR[s.c],
    idle: (s) => s.c > 0,
    extra: [{ label: '실 끊기', visible: (s) => s.c === 1, enabled: (s, { running, ran }) => s.c === 1 && (running || ran) && s.cutAt == null,
      apply: (s, t) => ({ cutAt: Math.max(t, 0.01) }), tip: '실이 끊어졌어요. 고무마개가 어느 쪽으로 가는지 살펴봐요.' }],
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => ['미니카를 비탈 위에 놓았어요. 굴리면 빠르기가 어떻게 될까요?', '고무마개를 돌리면 빠르기와 운동 방향은 어떻게 될까요?', '진자를 옆으로 당겼어요. 놓으면 어떻게 움직일까요?'][s.c],
      running: () => '점은 같은 시간마다 찍혀요. 점 사이의 간격과 초록 화살표를 살펴봐요.',
      done: () => '빨강·파랑 화살표는 물체에 작용하는 힘이에요. 「표에 적기」로 남겨요.',
    },
    autoList: NAMES.map((_, i) => ({ c: i })),
    autoEnd: '세 가지를 모두 적었어요. 빠르기만, 방향만, 둘 다 변한 것을 나눠 봐요.',
    note: '초록 화살표는 운동 방향이고 길수록 빨라요. 화면의 빠르기는 눈에 잘 보이게 느리게 한 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
