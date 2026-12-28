// 고등 물리학 2단원 「전기와 자기」 부품: 무선 충전 패드, 축전기와 카메라 플래시, 열분해 흑연 띄우기, 종이컵 스피커, 두 코일의 전력 전달.
// 글자·화살표는 굽지 않고 자리만 돌려준다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as M from './parts-m22-u03.js';
import { bare, wire, led, holder, knife, RED, BLACK, COPPER, BRASS, glow } from './parts-s62-u03.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh, bar } = P;
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const copper = () => metal(0xc9773f, { roughness: 0.24, metalness: 0.72 });

// 납작하게 감은 코일(축은 y)
export function flatCoil(p, x, y, z, { r0 = 0.45, r1 = 1.25, turns = 12, wr = 0.038 } = {}) {
  const g = grp(p, x, y, z);
  const pts = N(turns * 60 + 1, i => { const t = i / (turns * 60), a = t * turns * T2, r = r0 + (r1 - r0) * t; return [r * cos(a), 0, r * sin(a)]; });
  tube(g, pts, wr, copper(), { n: turns * 72 });
  return { in: [x + r0, y, z], out: [x + r1, y, z] };
}

// 무선 충전기: 받침 앞쪽을 잘라 속의 송신 코일을 보이고, 위에 뜬 휴대 전화 뒷면의 수신 코일을 보인다.
export function wirelessSet(p) {
  M.wood(p, 9.6, 6.0, 0, 0, 0.3, 0xc99a62);
  const dk = paint(0x23272d, { roughness: 0.3 }), body = paint(0xe9ecef, { roughness: 0.34 });
  lathe(p, [[0.001, 0.02], [1.75, 0.02], [1.9, 0.1], [1.9, 0.34], [1.72, 0.44], [1.55, 0.44], [1.55, 0.3], [0.001, 0.3]], body, 0, 0, 0, 72);
  cyl(p, 1.53, 1.53, 0.02, matte(0x3a4250), 0, 0.31, 0, 72);
  flatCoil(p, 0, 0.36, 0, { r0: 0.4, r1: 1.35, turns: 11 });
  box(p, 0.45, 0.14, 0.34, matte(0x2b2f35), 0, 0.16, -1.92, 0.03);
  tube(p, [[0, 0.16, -2.05], [0.4, 0.09, -2.5], [2.2, 0.07, -2.4], [3.6, 0.07, -1.6], [4.6, 0.07, -0.4]], 0.07, matte(0x2b2f35), { n: 120 });
  // 위로 뜬 휴대 전화: 뒷면이 반투명
  const ph = grp(p, 0, 2.45, 0);
  const shell = new THREE.MeshPhysicalMaterial({ color: 0x55708c, roughness: 0.15, transparent: true, opacity: 0.32, depthWrite: false, clearcoat: 1 });
  const b = box(ph, 2.0, 0.22, 3.8, shell, 0, 0, 0, 0.1); b.userData.noShadow = true; b.renderOrder = 8;
  for (const k of [-1, 1]) { box(ph, 0.09, 0.26, 3.8, dk, k * 1.0, 0, 0, 0.03); box(ph, 2.0, 0.26, 0.09, dk, 0, 0, k * 1.9, 0.03); }
  flatCoil(ph, 0, -0.02, 0.25, { r0: 0.3, r1: 0.86, turns: 9, wr: 0.034 });
  box(ph, 1.3, 0.09, 0.95, paint(0x2f9e6e, { roughness: 0.35 }), 0, -0.04, -1.2, 0.03);
  for (let i = 0; i < 4; i++) box(ph, 0.16, 0.08, 0.16, matte(0x16181c), -0.42 + i * 0.28, 0.03, -1.2, 0.01);
  for (const x of [-0.66, -0.3]) { cyl(ph, 0.16, 0.16, 0.08, metal(0xc9d1da), x, 0.13, -1.62, 32); cyl(ph, 0.1, 0.1, 0.09, matte(0x101820, { roughness: 0.2 }), x, 0.135, -1.62, 24); }
  return { sender: [-1.35, 0.4, 0], senderR: [1.35, 0.4, 0], receiver: [-0.86, 2.45, 0.25], receiverR: [0.86, 2.45, 0.25], battery: [0, 2.5, -1.2], pad: [1.8, 0.3, 0.8], cable: [3.4, 0.1, -1.7], gap: [0, 1.4, 1.0], phone: [0.6, 2.5, 1.9] };
}

// 여러 가지 축전기와 카메라 플래시
export function capacitorSet(p) {
  M.wood(p, 11, 5.4, 0, 0, 0.2, 0xd9a766);
  const leg = metal(0xc2cbd4);
  const elec = (x, z, r, h, c) => { const g = grp(p, x, 0, z); cyl(g, r, r, h, paint(c, { roughness: 0.3 }), 0, h / 2 + 0.45, 0, 48); cyl(g, r * 0.86, r * 0.86, 0.04, metal(0xd5dce4), 0, h + 0.47, 0, 40); box(g, 0.06, h * 0.9, r * 0.75, matte(0xf1f2ee), r * 1.0, h / 2 + 0.45, 0, 0.01); for (const k of [-1, 1]) cyl(g, 0.035, 0.035, 0.5, leg, k * r * 0.4, 0.25, 0, 12); return [x, h + 0.5, z]; };
  const big = elec(-3.6, 0, 0.75, 1.9, 0x2b4a8a), mid = elec(-1.7, 0.5, 0.45, 1.3, 0x1f2a24), small = elec(-0.5, 0.8, 0.3, 0.85, 0x2b4a8a);
  const disc = (x, z) => { const g = grp(p, x, 0.85, z); cyl(g, 0.45, 0.45, 0.22, paint(0xd98a2b, { roughness: 0.45 }), 0, 0, 0, 40).rotation.x = H; for (const k of [-1, 1]) cyl(g, 0.03, 0.03, 0.55, leg, k * 0.18, -0.6, 0, 10); return [x, 1.3, z]; };
  const cer = disc(0.8, 0.9);
  // 플래시가 달린 작은 카메라
  const cam = grp(p, 3.3, 0, -0.3); cam.rotation.y = -0.35;
  box(cam, 2.9, 1.9, 1.2, paint(0x2c333d, { roughness: 0.3 }), 0, 0.95, 0, 0.2);
  cyl(cam, 0.66, 0.66, 0.45, metal(0x8d98a5), -0.45, 0.95, 0.75, 48).rotation.x = H; cyl(cam, 0.48, 0.48, 0.06, new THREE.MeshPhysicalMaterial({ color: 0x1b2b44, roughness: 0.05, clearcoat: 1 }), -0.45, 0.95, 1.0, 48).rotation.x = H;
  box(cam, 0.72, 0.42, 0.14, new THREE.MeshBasicMaterial({ color: 0xfff6c4, toneMapped: false }), 0.8, 1.45, 0.62, 0.06); glow(cam, 0.8, 1.45, 0.75, 2.2);
  box(cam, 0.55, 0.18, 0.5, metal(0xc9d1da), 0.8, 1.98, 0, 0.05);
  return { big, mid, small, ceramic: cer, flash: [4.0, 1.5, 0.45], camera: [2.9, 0.5, 0.6], legs: [-3.3, 0.25, 0] };
}

// 네 개의 네오디뮴 자석 위에 뜬 열분해 흑연판
export function graphiteFloat(p) {
  box(p, 4.6, 0.3, 4.6, paint(0x3c4856), 0, 0.15, 0, 0.08);
  const a = 1.45;
  for (const [sx, sz, c] of [[-1, -1, 0xdf3a33], [1, -1, 0x2166cc], [-1, 1, 0x2166cc], [1, 1, 0xdf3a33]]) {
    box(p, a, 0.85, a, metal(0xbcc5cf, { roughness: 0.18 }), sx * a / 2 * 1.02, 0.72, sz * a / 2 * 1.02, 0.07);
    box(p, a * 0.7, 0.02, a * 0.7, paint(c, { roughness: 0.3 }), sx * a / 2 * 1.02, 1.155, sz * a / 2 * 1.02, 0.01);
  }
  const g = grp(p, 0, 1.66, 0); g.rotation.y = PI / 4;
  box(g, 1.85, 0.1, 1.85, metal(0x4a505a, { roughness: 0.34, metalness: 0.75 }), 0, 0, 0, 0.02);
  return { plate: [1.25, 1.68, 0], magnets: [1.55, 0.8, 1.2], gap: [-0.75, 1.4, 0.75], top: [0, 1.75, 0] };
}

// 종이컵 스피커: 컵 바닥에 감은 코일, 그 옆의 고리 자석, 휴대 전화와 이어지는 선
export function speakerKit(p) {
  M.wood(p, 12.4, 6.4, 0, 0.4, 0.3, 0xc99a62);
  // 눕힌 종이컵(입이 +x)
  const cy = 1.55, g = grp(p, -0.4, cy, 0); g.rotation.z = -H;
  const paper = paint(0xf6f1e6, { roughness: 0.7, side: THREE.DoubleSide, clearcoat: 0 });
  const cup = mesh(g, new THREE.CylinderGeometry(1.45, 0.95, 2.6, 64, 1, true), paper, 0, 1.2, 0);
  cyl(g, 0.95, 0.95, 0.06, paper, 0, -0.1, 0, 64);
  torus(g, 1.45, 0.055, paint(0xe8e1d0), 0, 2.5, 0).rotation.x = H;
  for (let i = 0; i < 3; i++) torus(g, 1.12 + i * 0.115, 0.012, matte(0x2f8a5b), 0, 0.6 + i * 0.55, 0).rotation.x = H;
  // 컵 바닥의 코일
  for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) torus(g, 0.42 + k * 0.075, 0.034, copper(), 0, -0.2 - i * 0.04, 0).rotation.x = H;
  // 컵 받침
  for (const x of [-0.9, 0.9]) box(p, 0.4, cy - 1.1, 1.6, matte(0xa8723f), x, (cy - 1.1) / 2, 0, 0.05);
  // 고리 자석(코일 앞)
  const mg = grp(p, -1.9, cy, 0); mg.rotation.z = H;
  lathe(mg, [[0.2, -0.28], [0.8, -0.28], [0.82, -0.2], [0.82, 0.2], [0.8, 0.28], [0.2, 0.28], [0.2, -0.28]], metal(0x6f7884, { roughness: 0.35 }), 0, 0, 0, 56);
  box(p, 0.5, cy - 0.75, 1.0, matte(0x8a5a32), -1.9, (cy - 0.75) / 2, 0, 0.05);
  // 휴대 전화와 선
  const ph = grp(p, 4.4, 0, 1.0); ph.rotation.y = -0.18;
  box(ph, 1.55, 0.2, 2.9, paint(0x23272d, { roughness: 0.3 }), 0, 0.12, 0, 0.09);
  box(ph, 1.34, 0.02, 2.55, matte(0x1d3c5c, { roughness: 0.3 }), 0, 0.225, 0, 0.01);
  for (let i = 0; i < 9; i++) box(ph, 0.09, 0.02, 0.2 + 0.55 * Math.abs(sin(i * 2.3 + 1)), matte(0x6fe0a0), -0.48 + i * 0.12, 0.245, 0, 0.005);
  bare(p, [[-0.75, cy - 0.66, 0.1], [-0.85, 0.3, 1.0], [0.4, 0.09, 2.2], [2.4, 0.08, 2.5], [3.6, 0.15, 2.3], [4.35, 0.14, 2.45]], RED);
  bare(p, [[-0.75, cy - 0.66, -0.15], [-1.1, 0.3, 1.5], [0.0, 0.09, 2.8], [2.6, 0.08, 3.1], [3.9, 0.14, 2.8], [4.55, 0.14, 2.55]], BLACK);
  return { cup: [1.2, cy + 1.35, 0], coil: [-0.7, cy + 0.62, 0.3], magnet: [-1.9, cy + 0.82, 0.3], phone: [4.4, 0.4, 1.0], wire: [1.4, 0.1, 2.4], mouth: [2.2, cy, 0] };
}

// 마주 보는 두 코일: 아래는 송신(전원 상자), 위는 수신(발광 다이오드)
export function coilPair(p) {
  M.wood(p, 12.4, 6.0, 0, 0, 0.3, 0xc99a62);
  // 송신 코일(아래)
  cyl(p, 1.55, 1.6, 0.25, matte(0x39414d), 0, 0.14, 0, 64);
  flatCoil(p, 0, 0.32, 0, { r0: 0.45, r1: 1.4, turns: 12 });
  // 수신 코일(위): 투명 받침 위
  for (const [x, z] of [[-1.5, -1.2], [1.5, -1.2], [-1.5, 1.2], [1.5, 1.2]]) cyl(p, 0.07, 0.07, 1.65, metal(0xd5dce4), x, 0.82, z, 16);
  const pl = box(p, 3.4, 0.1, 2.8, glass(0xcfe9f5, 0.28), 0, 1.68, 0, 0.04); pl.userData.noShadow = true; pl.renderOrder = 5;
  flatCoil(p, 0, 1.79, 0, { r0: 0.4, r1: 1.15, turns: 9 });
  led(p, 3.3, 1.7, 0.3, { s: 0.9, on: true });
  bare(p, [[1.15, 1.8, 0], [1.9, 2.2, 0.2], [2.7, 1.2, 0.5], [3.0, 0.9, 0.35]], RED);
  bare(p, [[0.4, 1.8, 0], [1.2, 2.35, -0.6], [3.2, 1.9, -0.7], [3.9, 1.0, 0.2], [3.66, 0.75, 0.32]], BLACK);
  // 전원 상자(신호 발생기)
  const g = grp(p, -4.3, 0, -0.2); g.rotation.y = 0.35;
  box(g, 2.6, 1.5, 1.7, paint(0x3f6f9f, { roughness: 0.35 }), 0, 0.75, 0, 0.14);
  box(g, 1.3, 0.55, 0.05, matte(0x0f2a1f), -0.45, 1.0, 0.86, 0.04);
  tube(g, N(41, i => [-1.0 + 1.1 * i / 40, 1.0 + 0.17 * sin(i / 40 * PI * 6), 0.9]), 0.018, new THREE.MeshBasicMaterial({ color: 0x6fe08a, toneMapped: false }), { n: 120 });
  cyl(g, 0.22, 0.22, 0.2, metal(0xc9d1da), 0.75, 0.95, 0.9, 32).rotation.x = H; for (const [x, c] of [[-0.7, 0xd23b34], [-0.1, 0x252a31]]) cyl(g, 0.11, 0.11, 0.2, paint(c), x, 0.35, 0.92, 20).rotation.x = H;
  bare(p, [[1.4, 0.34, 0], [1.6, 0.1, 1.9], [-1.0, 0.08, 2.5], [-3.4, 0.1, 1.5], [-4.4, 0.36, 0.55]], RED);
  bare(p, [[0.45, 0.34, 0], [0.2, 0.12, 1.5], [-1.6, 0.08, 1.9], [-3.0, 0.12, 1.1], [-3.85, 0.36, 0.35]], BLACK);
  return { send: [-1.4, 0.35, 0.4], receive: [-1.1, 1.82, 0.3], led: [3.3, 2.7, 0.3], source: [-4.3, 1.7, 0], gap: [0, 1.05, 1.5], stand: [1.5, 0.8, 1.2] };
}

// 단원 여는 그림: 무선 충전기, 스피커 단면, 전동기
export function opener(p) {
  const a = grp(p, -1.5, 0, 2.4); a.scale.setScalar(0.85); wirelessSet(a);
  const b = grp(p, -2.3, 1.1, -2.6); b.scale.setScalar(0.9); b.rotation.y = 0.2; M.speakerCut(b);
  const c = grp(p, 2.9, 0, -1.4); c.scale.setScalar(0.56); M.motorModel(c, {});
  return { charger: [-1.5, 2.2, 2.4], speaker: [-2.3, 5.1, -2.6], motor: [2.9, 2.8, -1.4] };
}
