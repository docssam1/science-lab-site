// 고2 물리 전기와 자기 · 탐구 4 — 마주 놓은 두 코일로 선 없이 에너지 전달하기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 3.4;
const LOWER = 1.4;
// 1 cm의 화면 높이, 송신 코일 윗면 높이, 수신 코일의 처음 거리(cm)
const CM = 0.34, TOP = 0.32, FAR = 4.4;

export function spec(Q) {
  const dist = Q.table.head.slice(1);
  const volt = Q.table.rows[0].slice(1);
  const led = Q.table.rows[1].slice(1);
  const D = dist.map(Number);
  // 다이오드 밝기: 표의 낱말 → 빛의 세기
  const glow = (i) => (led[i] === '밝다' ? 1 : led[i] === '켜진다' ? 0.45 : 0);
  const gapAt = (i, t) => FAR + (D[i] - FAR) * smooth(0.1, LOWER, t);
  const power = (t) => smooth(LOWER + 0.1, LOWER + 0.9, t);
  const isDc = (s) => s.dcAt !== undefined;

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, meter, battery, switchKnife, wire }) => {
    const g = new THREE.Group();
    g.add(labTable(5.0, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const steel = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    const copper = mat(0xc9762f, { metalness: 0.8, roughness: 0.28 });
    // 납작한 원통에 감은 코일
    const makeCoil = (color) => {
      const c = new THREE.Group();
      part(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 48), glossMat(color), 0, 0.025, 0, c);
      for (let i = 0; i < 5; i++) part(new THREE.TorusGeometry(0.42, 0.022, 10, 64), copper, 0, 0.07 + i * 0.036, 0, c).rotation.x = Math.PI / 2;
      part(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 48), glossMat(color), 0, 0.25, 0, c);
      return c;
    };
    const CX = -0.15;
    const send = makeCoil(0x2456c4); send.position.set(CX, TOP - 0.27, 0); g.add(send);
    part(roundedBoxGeometry(1.04, 0.06, 1.0, 0.02), glossMat(0x2f3b55), CX, 0.03, 0);
    const recv = makeCoil(0x1f8a5b); g.add(recv);
    // 수신 코일을 붙드는 스탠드
    const POST = CX - 0.9;
    part(roundedBoxGeometry(0.4, 0.08, 0.5, 0.025), glossMat(0x2f3b55), POST, 0.04, -0.2);
    part(new THREE.CylinderGeometry(0.035, 0.035, 2.25, 18), steel, POST, 1.14, -0.2);
    const arm = new THREE.Group(); g.add(arm);
    part(roundedBoxGeometry(0.14, 0.16, 0.14, 0.025), glossMat(0x222b3d), POST, 0, -0.2, arm);
    part(roundedBoxGeometry(0.62, 0.045, 0.08, 0.012), steel, POST + 0.33, 0, -0.2, arm);

    // 코일 사이 거리를 재는 자(cm)
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 768; const c = cv.getContext('2d');
    c.fillStyle = '#ffd95c'; c.fillRect(0, 0, 128, 768); c.strokeStyle = '#2b2410'; c.fillStyle = '#1c1707';
    const SPAN = 4, py = (v) => 744 - (v / SPAN) * 720;
    c.font = '800 66px "Pretendard Variable", "Pretendard", sans-serif'; c.textAlign = 'right'; c.textBaseline = 'middle';
    for (let i = 0; i <= SPAN * 10; i++) {
      const y = py(i / 10), big = i % 10 === 0;
      c.lineWidth = big ? 7 : i % 5 === 0 ? 5 : 2;
      c.beginPath(); c.moveTo(0, y); c.lineTo(big ? 58 : i % 5 === 0 ? 44 : 28, y); c.stroke();
      if (big) c.fillText(String(i / 10), 120, Math.min(730, Math.max(38, y)));
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const H = (768 / 720) * SPAN * CM;
    const ruler = new THREE.Mesh(new THREE.PlaneGeometry(0.22, H), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 }));
    ruler.position.set(CX + 0.62, TOP - (24 / 768) * H + H / 2, 0.1); g.add(ruler);

    // 신호 발생기
    const gen = new THREE.Group(); gen.position.set(-1.85, 0, 0.35); g.add(gen);
    part(roundedBoxGeometry(0.9, 0.46, 0.55, 0.05), glossMat(0xe9eef6), 0, 0.23, 0, gen);
    const wcv = document.createElement('canvas'); wcv.width = 256; wcv.height = 128; const w = wcv.getContext('2d');
    w.fillStyle = '#0f1730'; w.fillRect(0, 0, 256, 128); w.strokeStyle = '#5dff9a'; w.lineWidth = 7; w.beginPath();
    for (let x = 0; x <= 256; x += 4) { const y = 64 - Math.sin(x / 20) * 38; if (x) w.lineTo(x, y); else w.moveTo(x, y); }
    w.stroke();
    const wt = new THREE.CanvasTexture(wcv); wt.colorSpace = THREE.SRGBColorSpace;
    const wave = part(new THREE.PlaneGeometry(0.44, 0.24), new THREE.MeshBasicMaterial({ map: wt }), -0.17, 0.28, 0.278, gen);
    part(new THREE.CylinderGeometry(0.07, 0.07, 0.07, 32), steel, 0.25, 0.28, 0.29, gen).rotation.x = Math.PI / 2;
    // 전지와 스위치(비교 실험)
    const cells = new THREE.Group(); g.add(cells);
    const cell = battery({ text: '1.5 V' }); cell.position.set(-1.95, 0, 0.25); cells.add(cell);
    const sw = switchKnife(); sw.position.set(-1.7, 0, 0.82); cells.add(sw);
    cells.add(wire([V(-1.52, 0.24, 0.25), V(-1.3, 0.04, 0.5), V(-1.33, 0.2, 0.82)], 0xc2452d, 0.016));
    const acWires = new THREE.Group(); g.add(acWires);
    const inA = V(CX - 0.4, 0.14, 0.14), inB = V(CX - 0.4, 0.1, -0.14);
    acWires.add(wire([V(-1.46, 0.18, 0.62), V(-1.15, 0.04, 0.6), inA], 0xc2452d, 0.016));
    acWires.add(wire([V(-1.68, 0.18, 0.64), V(-1.35, 0.04, 0.95), V(-0.8, 0.04, 0.5), inB], 0x22262f, 0.016));
    const dcWires = new THREE.Group(); g.add(dcWires);
    dcWires.add(wire([V(-2.07, 0.2, 0.82), V(-1.9, 0.04, 1.06), V(-1.0, 0.04, 1.0), V(-0.72, 0.04, 0.6), inA], 0xc2452d, 0.016));
    dcWires.add(wire([V(-2.38, 0.24, 0.25), V(-2.35, 0.04, -0.4), V(-0.9, 0.04, -0.45), inB], 0x22262f, 0.016));

    // 발광 다이오드와 전압계
    const LX = 1.05, LZ = 0.72;
    part(roundedBoxGeometry(0.48, 0.1, 0.32, 0.025), glossMat(0x2f3b55), LX, 0.05, LZ);
    for (const s of [-1, 1]) part(new THREE.CylinderGeometry(0.013, 0.013, 0.22, 10), steel, LX + s * 0.055, 0.2, LZ);
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xd8342a, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.86, emissive: 0xff2a14, emissiveIntensity: 0 });
    part(new THREE.CylinderGeometry(0.11, 0.11, 0.17, 32), glass, LX, 0.39, LZ);
    part(new THREE.SphereGeometry(0.11, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), glass, LX, 0.475, LZ);
    part(new THREE.CylinderGeometry(0.128, 0.128, 0.03, 32), glass, LX, 0.31, LZ);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 20), new THREE.MeshBasicMaterial({ color: 0xff5a36, transparent: true, opacity: 0, depthWrite: false, blending: THREE.NormalBlending }));
    halo.position.set(LX, 0.44, LZ); g.add(halo);
    const lamp = new THREE.PointLight(0xff3a20, 0, 2.2); lamp.position.set(LX, 0.6, LZ + 0.15); g.add(lamp);
    const vm = meter({ kind: 'V', max: 5 }); vm.position.set(1.85, 0, -0.35); vm.rotation.y = -0.12; g.add(vm);
    // 수신 코일에서 나가는 전선(코일을 따라 움직임)
    const hang = [0, 1].map((i) => { const line = wire([V(0, 0, 0), V(0.4, 0, 0), V(0.8, 0, 0)], i ? 0x22262f : 0xc2452d, 0.014); g.add(line); return line; });
    g.add(wire([V(LX - 0.16, 0.08, LZ), V(LX + 0.1, 0.03, 0.25), V(1.51, 0.31, -0.13)], 0x2456c4, 0.012));
    g.add(wire([V(LX + 0.16, 0.08, LZ), V(1.75, 0.04, 0.5), V(2.19, 0.31, -0.13)], 0x2456c4, 0.012));

    // 자기장 고리(변하는 자기장)
    const loops = [0, 1, 2, 3].map(() => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.008, 8, 56), new THREE.MeshBasicMaterial({ color: 0x8a4fd0, transparent: true, opacity: 0.6, depthWrite: false }));
      g.add(m); return m;
    });
    const names = [label('송신 코일', { size: 0.17 }), label('수신 코일', { size: 0.17 }), label('발광 다이오드', { size: 0.17 })];
    names[0].position.set(CX + 0.1, 0.2, 0.75); names[2].position.set(LX + 0.35, 0.06, LZ + 0.55); names.forEach((n) => g.add(n));

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, dc = isDc(state);
      const now = ran ? DUR : running ? t : 0;
      const gap = running ? gapAt(i, now) : ran ? D[i] : FAR;
      const k = dc ? 0 : ran ? 1 : running ? power(now) : 0;
      const y = TOP + gap * CM;
      recv.position.set(CX, y, 0);
      arm.position.y = y + 0.14;
      names[1].position.set(CX + 0.05, y + 0.62, 0);
      hang[0].setPoints([V(CX + 0.4, y + 0.16, 0.14), V(0.75, Math.max(0.2, y * 0.6), 0.5), V(LX - 0.16, 0.08, LZ)]);
      hang[1].setPoints([V(CX + 0.4, y + 0.08, -0.1), V(0.9, Math.max(0.15, y * 0.4), 0.15), V(LX + 0.16, 0.08, LZ)]);
      wave.visible = !dc && (running || ran);
      cells.visible = dc; dcWires.visible = dc; gen.visible = !dc; acWires.visible = !dc;
      // 전지: 스위치를 닫는 순간에만 바늘이 움직였다가 0으로 돌아온다
      let kick = 0;
      if (dc) {
        const u = t - state.dcAt;
        sw.setClosed(smooth(0.5, 0.8, u));
        const a = u - 0.8;
        if (a > 0) kick = 2.2 * smooth(0, 0.18, a) * Math.exp(-2.4 * Math.max(0, a - 0.18));
        if (a > 2) kick = 0;
      }
      const lit = dc ? 0 : glow(i) * k;
      vm.setValue(dc ? kick : Number(volt[i]) * k);
      glass.emissiveIntensity = lit * 2.4;
      halo.material.opacity = lit * 0.34; halo.scale.setScalar(0.75 + lit * 0.35);
      lamp.intensity = lit * 3;
      loops.forEach((m, n) => {
        const on = !dc && (running ? k > 0.02 : ran);
        m.visible = on;
        const u = ran ? (n + 0.5) / loops.length : ((now * 1.3 + n / loops.length) % 1);
        m.position.set(CX, TOP + u * 3.2 * CM, 0);
        m.rotation.x = Math.PI / 2;
        m.scale.setScalar(1 + u * 1.3);
        m.material.opacity = 0.75 * (1 - u);
      });
    };
    return g;
  };
  return {
    aria: '송신 코일 위에 수신 코일을 마주 놓고 거리를 바꾸는 3D. 발광 다이오드와 전압계를 살펴봐요.',
    controls: [{ key: 'c', label: '코일 사이 거리', options: dist.map((v, i) => [i, `${v} cm`]) }],
    initial: { c: 1 },
    reset: () => ({ dcAt: undefined }),
    scene: { build, view: { theta: 0.08, phi: 1.22, frame: [[-2.4, 0, -0.35], [2.3, 1.95, 1.1]] } },
    readouts: [['d', '코일 사이 거리'], ['v', '수신 코일의 전압'], ['led', '발광 다이오드']],
    read: (s) => ({ d: `${dist[s.c]} cm`, v: `${volt[s.c]} V`, led: led[s.c] }),
    live: (s, t) => ({ d: `${gapAt(s.c, t).toFixed(1)} cm`, v: t > LOWER + 0.9 ? `${volt[s.c]} V` : '재는 중', led: t > LOWER + 0.9 ? led[s.c] : '보는 중' }),
    runLabel: '전원 켜기',
    duration: () => DUR,
    idle: () => true,
    columns: [Q.table.head[0], Q.table.rows[0][0], Q.table.rows[1][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [dist[s.c], volt[s.c], led[s.c]] }),
    extra: [
      {
        label: '전지로 바꾸기',
        enabled: (s, { ran }) => ran,
        apply: (s, t) => ({ dcAt: t }),
        tip: '스위치를 닫는 순간과 그 뒤의 바늘을 견줘 봐요. 표와 위의 값은 교류일 때예요.',
      },
    ],
    tips: {
      ready: (s) => `두 코일을 ${dist[s.c]} cm만큼 떼면 발광 다이오드가 켜질까요?`,
      running: () => '수신 코일을 내리고 교류를 흘려요. 전압계와 다이오드를 봐요.',
      done: () => '「표에 적기」를 눌러요. 전지로 바꾸어 견주어 볼 수도 있어요.',
    },
    autoList: dist.map((_, i) => ({ c: i })),
    autoEnd: '네 거리를 모두 적었어요. 거리가 멀어질 때 전압과 밝기가 어떻게 달라지는지 살펴봐요.',
    note: '보라색 고리는 변하는 자기장을 눈에 보이게 그린 것이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
