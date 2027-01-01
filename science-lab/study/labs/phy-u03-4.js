// 고2 물리 빛과 물질 · 탐구 4 — LED와 정류 다이오드를 방향을 바꿔 이어 전류가 흐르는지 보기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 2.6;
const ON = 0.8;

export function spec(Q) {
  // [연결, 결과]
  const R = Q.table.rows;
  const isLed = (i) => R[i][0].startsWith('LED');
  // 긴 다리(LED)는 (+)쪽일 때, 띠(다이오드)는 (−)쪽일 때 전류가 흐른다
  const flows = (i) => (isLed(i) ? R[i][0].includes('(+)') : R[i][0].includes('(−)'));
  // 긴 다리 또는 띠가 오른쪽((+)극 쪽)에 있는지
  const atPlus = (i) => R[i][0].includes('(+)');

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, battery, switchKnife, resistor, bulb, wire }) => {
    const g = new THREE.Group();
    g.add(labTable(4.8, 2.7));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const steel = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    const dark = glossMat(0x2f3b55);
    const b1 = battery({ text: '1.5 V' }); b1.position.set(-1.0, 0, -0.75); g.add(b1);
    const b2 = battery({ text: '1.5 V' }); b2.position.set(0.15, 0, -0.75); g.add(b2);
    const sw = switchKnife(); sw.position.set(1.5, 0, -0.25); sw.rotation.y = -0.5; g.add(sw);
    const FZ = 0.65, DX = -0.8, RX = 0.8;
    const res = resistor({ text: '100 Ω' }); res.position.set(RX, 0, FZ); g.add(res);
    const lampG = bulb(); lampG.position.set(RX, 0, FZ); g.add(lampG);

    // 받침 위의 단자 두 개
    const holder = (to) => {
      part(roundedBoxGeometry(0.9, 0.08, 0.42, 0.03), dark, 0, 0.04, 0, to);
      for (const s of [-1, 1]) {
        part(new THREE.CylinderGeometry(0.045, 0.055, 0.1, 20), mat(0xd8ab48, { metalness: 0.85, roughness: 0.25 }), s * 0.34, 0.13, 0, to);
        part(new THREE.SphereGeometry(0.045, 18, 14), glossMat(s > 0 ? 0xc2452d : 0x22262f), s * 0.34, 0.2, 0, to);
      }
    };
    const T = (x, y) => V(DX + x, y, FZ);
    // 발광 다이오드: 긴 다리는 한 번 더 구부러져 있다
    const led = new THREE.Group(); led.position.set(DX, 0, FZ); g.add(led); holder(led);
    const ledBody = new THREE.Group(); led.add(ledBody);
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xe0362a, roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.85, emissive: 0xff2a14, emissiveIntensity: 0 });
    const HY = 0.66;
    part(new THREE.CylinderGeometry(0.17, 0.17, 0.26, 36), glass, 0, HY, 0, ledBody);
    part(new THREE.SphereGeometry(0.17, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), glass, 0, HY + 0.13, 0, ledBody);
    part(new THREE.CylinderGeometry(0.2, 0.2, 0.045, 36), glass, 0, HY - 0.15, 0, ledBody);
    const legTube = (pts, to = ledBody) => part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.08), 80, 0.019, 10), steel, 0, 0, 0, to);
    // 긴 다리는 +x쪽에 만들고, 뒤집을 때는 몸통째 돌린다
    legTube([V(0.07, HY - 0.16, 0), V(0.08, 0.44, 0), V(0.25, 0.4, 0), V(0.16, 0.33, 0), V(0.34, 0.27, 0), V(0.34, 0.21, 0)]);
    legTube([V(-0.07, HY - 0.16, 0), V(-0.08, 0.4, 0), V(-0.34, 0.27, 0), V(-0.34, 0.21, 0)]);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 20), new THREE.MeshBasicMaterial({ color: 0xff5a36, transparent: true, opacity: 0, depthWrite: false }));
    halo.position.y = HY + 0.04; led.add(halo);
    const ledLight = new THREE.PointLight(0xff3a20, 0, 2.4); ledLight.position.set(DX, HY + 0.2, FZ + 0.3); g.add(ledLight);
    // 정류 다이오드: 은색 띠
    const dio = new THREE.Group(); dio.position.set(DX, 0, FZ); g.add(dio); holder(dio);
    const dioBody = new THREE.Group(); dio.add(dioBody);
    part(new THREE.CylinderGeometry(0.13, 0.13, 0.42, 36).rotateZ(Math.PI / 2), glossMat(0x22262f), 0, 0.34, 0, dioBody);
    part(new THREE.CylinderGeometry(0.135, 0.135, 0.09, 36).rotateZ(Math.PI / 2), mat(0xe8ecf4, { metalness: 0.6, roughness: 0.25 }), 0.12, 0.34, 0, dioBody);
    for (const s of [-1, 1]) legTube([V(s * 0.2, 0.34, 0), V(s * 0.31, 0.34, 0), V(s * 0.34, 0.3, 0), V(s * 0.34, 0.2, 0)], dioBody);

    // 전선
    const P = (o, i) => { o.updateMatrix(); return o.terminals[i].clone().applyMatrix4(o.matrix); };
    const lift = (v, z = 0.1) => V(v.x, 0.04, v.z + z);
    const line = (pts, color) => { g.add(wire(pts, color, 0.018)); return pts; };
    const plus = b2.plus.clone().add(b2.position), minus = b1.minus.clone().add(b1.position);
    const swA = P(sw, 0), swB = P(sw, 1);
    const right = V(RX + 0.33, 0.17, FZ), left = V(RX - 0.33, 0.17, FZ);
    const dR = T(0.34, 0.2), dL = T(-0.34, 0.2);
    line([b1.plus.clone().add(b1.position), V(-0.425, 0.34, -0.75), b2.minus.clone().add(b2.position)], 0xc2452d);
    const common = [
      line([plus, V(0.75, 0.05, -0.72), lift(swA, -0.08), swA], 0xc2452d),
      line([swB, lift(swB, 0.1), V(1.95, 0.04, 0.4), V(1.55, 0.04, FZ), right], 0xc2452d),
      null,
      line([dL, V(DX - 0.62, 0.04, FZ), V(-1.9, 0.04, 0.2), V(-1.85, 0.04, -0.6), minus], 0x22262f),
    ];
    // 저항(전구)에서 다이오드로. 전구의 단자는 조금 앞쪽에 있다
    const mid = [
      [left, V(0.1, 0.04, FZ + 0.05), dR],
      [V(RX - 0.24, 0.16, FZ + 0.09), V(0.1, 0.04, FZ + 0.1), dR],
    ];
    const midWires = mid.map((pts) => { const w = wire(pts, 0x2456c4, 0.018); g.add(w); return w; });
    const bulbTail = wire([right, V(RX + 0.3, 0.06, FZ + 0.12), V(RX + 0.24, 0.16, FZ + 0.09)], 0xc2452d, 0.018); g.add(bulbTail);

    // 전류의 흐름을 보이는 점
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xffd11f, toneMapped: false });
    const flow = [common[0], common[1], mid[0], common[3]].map((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      const len = curve.getLength();
      const dots = Array.from({ length: Math.max(1, Math.round(len / 0.28)) }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.038, 14, 10), dotMat); g.add(d); return d; });
      return { curve, len, dots };
    });

    const legName = label('긴 다리', { size: 0.18 }), bandName = label('다이오드 띠', { size: 0.18 });
    const names = [label('(+)극', { size: 0.17 }), label('(−)극', { size: 0.17 })];
    names[0].position.set(0.75, 0.55, -0.75); names[1].position.set(-1.6, 0.55, -0.75);
    g.add(legName, bandName, ...names);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, isL = isLed(i);
      const now = ran ? DUR : running ? t : 0;
      const on = running || ran;
      const closed = on ? smooth(0.15, ON, now) : 0;
      const current = closed >= 1 && flows(i);
      const k = current ? (ran ? 1 : smooth(ON, ON + 0.5, now)) : 0;
      sw.setClosed(closed);
      led.visible = isL; res.visible = isL;
      dio.visible = !isL; lampG.visible = !isL;
      midWires[0].visible = isL; midWires[1].visible = !isL; bulbTail.visible = !isL;
      const turn = atPlus(i) ? 0 : Math.PI;
      ledBody.rotation.y = turn; dioBody.rotation.y = turn;
      legName.visible = isL; bandName.visible = !isL;
      const side = atPlus(i) ? 1 : -1;
      legName.position.set(DX + side * 0.4, 0.12, FZ + 0.5);
      bandName.position.set(DX + side * 0.4, 0.12, FZ + 0.5);
      glass.emissiveIntensity = isL ? k * 2.4 : 0;
      halo.material.opacity = isL ? k * 0.3 : 0;
      ledLight.intensity = isL ? k * 3.2 : 0;
      lampG.setOn(isL ? 0 : k);
      flow.forEach((f) => f.dots.forEach((d, n) => {
        d.visible = current;
        const u = ((n / f.dots.length) + (Math.max(0, now - ON) * 0.55) / f.len) % 1;
        d.position.copy(f.curve.getPointAt(u)); d.position.y += 0.014;
      }));
    };
    return g;
  };
  return {
    aria: '전지 두 개, 스위치, 저항과 LED 또는 다이오드와 꼬마전구를 이은 회로 3D. 스위치를 닫아 불이 켜지는지 봐요.',
    controls: [{ key: 'c', label: '연결', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 0.92, frame: [[-2.15, 0, -0.9], [2.1, 1.0, 0.95]] } },
    readouts: [['link', '연결'], ['out', '결과']],
    read: (s) => ({ link: R[s.c][0], out: R[s.c][1] }),
    live: (s) => ({ link: R[s.c][0], out: '보는 중' }),
    runLabel: '스위치 닫기',
    duration: () => DUR,
    idle: () => true,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => (isLed(s.c) ? `긴 다리를 ${atPlus(s.c) ? '(+)' : '(−)'}극 쪽에 두었어요. LED에 불이 켜질까요?` : `띠를 ${atPlus(s.c) ? '(+)' : '(−)'}극 쪽에 두었어요. 전구에 불이 켜질까요?`),
      running: () => '스위치를 닫아요. 불빛을 잘 봐요.',
      done: () => '결과를 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '네 가지를 모두 적었어요. 불이 켜진 두 연결에서 같은 점을 찾아봐요.',
    note: '노란 점은 전류가 흐를 때만 보여요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
