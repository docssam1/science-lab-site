// 중3 날씨와 기후변화 · 탐구 4 — 따뜻한 물과 향 연기를 넣은 페트병을 가압했다가 뚜껑 열기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, clamp } from './util.js';

const DUR = 4.6;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
const rnd = (i, k) => { const s = Math.sin(i * 91.7 + k * 13.3) * 43758.5453; return s - Math.floor(s); };

export function spec(Q) {
  const names = Q.table.head.slice(1), temp = Q.table.rows[0], look = Q.table.rows[1];

  const build = ({ THREE, mat, glossMat, label, labTable, lathe, round }) => {
    const g = new THREE.Group();
    g.add(labTable(4.4, 2.6));
    const add = (geo, m, x, y, z, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; to.add(o); return o; };
    const iron = glossMat(0x2f3b55);
    // 김이 잘 보이도록 뒤에 세운 어두운 판
    add(new THREE.BoxGeometry(1.5, 2.1, 0.06), mat(0x232c4d, { roughness: 0.85 }), 0, 1.12, -0.75);
    add(new THREE.BoxGeometry(1.62, 0.1, 0.22), iron, 0, 0.05, -0.75);
    // 페트병
    const bottle = new THREE.Group(); g.add(bottle);
    const prof = [[0.001, 0.07], [0.22, 0.02], [0.44, 0.03], [0.5, 0.14], [0.47, 0.3], [0.5, 0.4], [0.5, 1.05], [0.47, 1.14], [0.5, 1.24], [0.47, 1.42], [0.33, 1.62], [0.17, 1.74], [0.14, 1.8], [0.14, 1.92]].map(([r, y]) => new THREE.Vector2(r, y));
    const pet = new THREE.MeshPhysicalMaterial({ color: 0xd4ecff, transparent: true, opacity: 0.2, roughness: 0.03, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
    const body = add(new THREE.LatheGeometry(prof, 64), pet, 0, 0, 0, bottle);
    body.renderOrder = 6;
    const edge = new THREE.MeshPhysicalMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.45, roughness: 0.05, clearcoat: 1 });
    for (const [r, y] of [[0.505, 0.14], [0.475, 0.3], [0.475, 1.14], [0.145, 1.8], [0.15, 1.92]]) {
      add(new THREE.TorusGeometry(r, 0.008, 8, 72), edge, 0, y, 0, bottle).rotation.x = Math.PI / 2;
    }
    const water = add(new THREE.CylinderGeometry(0.47, 0.44, 0.22, 48), new THREE.MeshPhysicalMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.55, roughness: 0.04, clearcoat: 1, depthWrite: false }), 0, 0.17, 0, bottle);
    water.renderOrder = 3;
    add(new THREE.TorusGeometry(0.465, 0.008, 8, 72), edge, 0, 0.28, 0, bottle).rotation.x = Math.PI / 2;
    // 병 속 액정 온도계: 칸이 파랑 → 빨강 순서
    const strip = add(new THREE.BoxGeometry(0.17, 0.75, 0.02), mat(0x15181f), 0, 0.74, 0.3, bottle);
    strip.castShadow = false;
    const cols = [0x2f6bd8, 0x2fa8d8, 0x2fc98a, 0xf0b52e, 0xe2502f];
    const cells = cols.map((col, i) => add(new THREE.BoxGeometry(0.14, 0.12, 0.015), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0, roughness: 0.4 }), 0, 0.46 + i * 0.14, 0.32, bottle));
    const marker = add(new THREE.ConeGeometry(0.055, 0.12, 16), glossMat(0xffffff), -0.17, 0.74, 0.34, bottle);
    marker.rotation.z = -Math.PI / 2;
    // 가압기 뚜껑
    const cap = new THREE.Group(); g.add(cap);
    add(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 40), glossMat(0x2456c4), 0, 0.07, 0, cap);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; add(new THREE.BoxGeometry(0.02, 0.11, 0.02), mat(0x1b3f96), Math.cos(a) * 0.19, 0.07, Math.sin(a) * 0.19, cap); }
    const pump = new THREE.Group(); cap.add(pump);
    add(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 20), mat(0xdfe4ec, { metalness: 0.9, roughness: 0.2 }), 0, 0.22, 0, pump);
    add(new THREE.SphereGeometry(0.15, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2), glossMat(0xc2452d), 0, 0.31, 0, pump);
    add(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 32), glossMat(0xc2452d), 0, 0.3, 0, pump);
    // 향과 받침
    const ix = -1.15, iz = 0.3;
    add(new THREE.CylinderGeometry(0.24, 0.27, 0.07, 40), glossMat(0xc9a064, { roughness: 0.4 }), ix, 0.035, iz);
    add(new THREE.CylinderGeometry(0.014, 0.014, 0.85, 12), mat(0x6b4a32), ix, 0.48, iz);
    add(new THREE.SphereGeometry(0.03, 12, 10), new THREE.MeshStandardMaterial({ color: 0xff7a30, emissive: 0xff5a10, emissiveIntensity: 1.6 }), ix, 0.92, iz);
    // 김(구름)과 연기
    const dot = document.createElement('canvas'); dot.width = dot.height = 128; const dc = dot.getContext('2d');
    const gr = dc.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); dc.fillStyle = gr; dc.fillRect(0, 0, 128, 128);
    const puff = new THREE.CanvasTexture(dot); puff.colorSpace = THREE.SRGBColorSpace;
    const sprite = (to) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0, toneMapped: false })); s.userData.noFrame = true; s.renderOrder = 5; to.add(s); return s; };
    const fog = Array.from({ length: 90 }, () => sprite(bottle));
    const smoke = Array.from({ length: 16 }, () => sprite(g));
    const cl = label('가압기 뚜껑', { size: 0.17 }); cl.position.set(0.78, 2.28, 0); g.add(cl);
    const sl = label('향', { size: 0.17 }); sl.position.set(ix - 0.25, 1.08, iz); g.add(sl);
    const tl = label('액정 온도계', { size: 0.16 }); tl.position.set(0.98, 0.66, 0.45); g.add(tl);

    const CAP_Y = 1.9;
    g.userData.set = (state, t, { running, ran }) => {
      const opening = state.c === 1;
      const u = ran ? DUR : running ? t : 0;
      // 누르기: 펌프를 여섯 번 눌렀다 놓는다
      const pumping = !opening && running && u > 0.3 && u < 3.4;
      const push = pumping ? Math.max(0, Math.sin(((u - 0.3) / 3.1) * Math.PI * 12)) : 0;
      pump.position.y = -0.09 * push;
      // 여는 경우에는 눌린 상태에서 시작한다
      const press = opening ? 1 - smooth(0.6, 0.85, u) : ran ? 1 : running ? smooth(0.3, 3.4, u) : 0;
      bottle.scale.set(1 + 0.04 * press, 1, 1 + 0.04 * press);
      const lift = opening ? smooth(0.6, 1.0, u) : 0, aside = opening ? smooth(0.9, 1.6, u) : 0;
      cap.position.set(aside * 0.95, CAP_Y + lift * 0.42 - aside * aside * 2.32, aside * 0.35);
      cap.rotation.y = lift * 6;
      cl.position.set(cap.position.x + 0.62, cap.position.y + 0.38, cap.position.z);
      // 온도 칸
      const level = opening ? 4 - 3 * smooth(0.7, 2.0, u) : 2 + 2 * press;
      const idx = Math.round(level);
      cells.forEach((m, i) => { m.material.emissiveIntensity = i === idx ? 1.1 : 0; m.material.color.setHex(cols[i]).multiplyScalar(i === idx ? 1 : 0.35); m.scale.x = i === idx ? 1.18 : 1; });
      marker.position.y = 0.46 + level * 0.14;
      // 구름
      const cloud = opening ? smooth(0.75, 1.7, u) : 0;
      const time = ran ? DUR + t : u;
      fog.forEach((s, i) => {
        const a = rnd(i, 1) * Math.PI * 2 + time * 0.25 * (rnd(i, 2) - 0.5), rr = Math.sqrt(rnd(i, 3)) * 0.3;
        const y = 0.38 + rnd(i, 4) * 1.2 + Math.sin(time * 0.9 + i) * 0.03;
        s.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr);
        const sz = (0.22 + rnd(i, 5) * 0.2) * (y > 1.4 ? 0.55 : 1);
        s.scale.set(sz, sz, 1);
        s.material.opacity = cloud * (0.35 + rnd(i, 6) * 0.25);
      });
      // 향 연기
      const live = t + 100;
      smoke.forEach((s, i) => {
        const life = (live * 0.28 + i / smoke.length) % 1;
        s.position.set(ix + Math.sin(life * 7 + i) * 0.06 * (1 + life), 0.94 + life * 0.75, iz);
        const sz = 0.07 + life * 0.2; s.scale.set(sz, sz, 1);
        s.material.color.setHex(0x9aa3b5);
        s.material.opacity = 0.65 * (1 - life);
      });
    };
    return g;
  };
  return {
    aria: '따뜻한 물과 향 연기가 든 페트병을 가압기로 눌렀다가 뚜껑을 열며 병 속 온도와 모습을 보는 3D 실험.',
    controls: [{ key: 'c', label: '할 일', options: names.map((n, i) => [i, i ? '뚜껑 열기' : '가압기 누르기']) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.06, phi: 1.32, frame: [[-1.5, 0, -0.75], [1.5, 2.4, 0.5]] } },
    readouts: [['t', temp[0]], ['l', look[0]]],
    read: (s) => ({ t: temp[s.c + 1], l: look[s.c + 1] }),
    live: () => ({ t: '살펴보는 중', l: '살펴보는 중' }),
    runLabel: (s) => (s.c ? '뚜껑 열기' : '가압기 여러 번 누르기'),
    duration: () => DUR,
    idle: () => true,
    columns: ['한 일', temp[0], look[0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], temp[s.c + 1], look[s.c + 1]] }),
    tips: {
      ready: (s) => (s.c ? '가압기로 눌러 둔 병의 뚜껑을 갑자기 열면 병 속은 어떻게 될까요?' : '가압기를 여러 번 누르면 병 속 온도는 어떻게 될까요?'),
      running: (s) => (s.c ? '뚜껑을 열었어요. 병 속과 온도 칸을 지켜봐요.' : '가압기를 누르는 동안 온도 칸을 지켜봐요.'),
      done: () => '온도 칸과 병 속 모습을 살피고 「표에 적기」를 눌러요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '두 가지를 모두 적었어요. 온도가 달라질 때 병 속 모습이 어떻게 달라졌는지 견줘 봐요.',
    note: '온도 칸은 위로 갈수록 따뜻한 색이에요. 실제 실험에서 향불은 선생님과 함께 다루고, 병 입구를 사람 쪽으로 향하지 않아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
