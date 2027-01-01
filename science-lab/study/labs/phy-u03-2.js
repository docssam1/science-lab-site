// 고2 물리 빛과 물질 · 탐구 2 — 광학대에서 광원 거리를 바꾸며 상이 또렷한 곳으로 스크린 옮기기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 3.2;
// 렌즈 자리(자의 눈금 cm), 세로 1 cm의 화면 길이, 스크린의 처음 거리(cm)
const LENS = 44, UP = 0.09, FROM = 8, SIZE = 2;

export function spec(Q) {
  const dist = Q.table.head.slice(1);
  const back = Q.table.rows[0].slice(1), size = Q.table.rows[1].slice(1), dir = Q.table.rows[2].slice(1);
  // 스크린이 옮겨 가는 거리(cm)
  const screenAt = (i, t) => {
    const end = Number(back[i]);
    // 지나쳤다가 되돌아와 가장 또렷한 곳에 멈춘다
    const a = FROM + (end + 5 - FROM) * smooth(0.3, 2.0, t);
    return a - 5 * smooth(2.0, 2.9, t);
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, opticalBench, lens, screen, beam }) => {
    const g = new THREE.Group();
    g.add(labTable(6.0, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const steel = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    const dark = glossMat(0x2f3b55);
    const bench = opticalBench({ len: 5.4, cm: 80 }); g.add(bench);
    const TOP = bench.topY;
    const ln = lens({ kind: 'convex', r: 0.36 }); ln.position.set(bench.xOf(LENS), TOP, 0); g.add(ln);
    const AY = TOP + ln.axisY;
    // 화살표 모양 광원
    // 광원과 스크린은 앞에서도 보이게 조금 돌려 놓는다
    const src = new THREE.Group(); src.rotation.y = -0.55; g.add(src);
    part(roundedBoxGeometry(0.22, 0.07, 0.3, 0.02), dark, 0, TOP + 0.035, 0, src);
    part(new THREE.CylinderGeometry(0.03, 0.03, AY - TOP - 0.34, 14), steel, 0, TOP + (AY - TOP - 0.34) / 2, 0, src);
    part(roundedBoxGeometry(0.12, 0.62, 0.56, 0.03), glossMat(0x22262f), -0.075, AY, 0, src);
    const glow = new THREE.MeshBasicMaterial({ color: 0xffd23a, toneMapped: false });
    const h = SIZE * UP;
    part(new THREE.BoxGeometry(0.025, h * 0.6, 0.11), glow, 0, AY + h * 0.3, 0, src).castShadow = false;
    const head = part(new THREE.ConeGeometry(0.14, h * 0.5, 4), glow, 0, AY + h * 0.78, 0, src);
    head.scale.x = 0.25; head.castShadow = false;
    // 스크린(렌즈 쪽을 본다)
    const sc = screen({ w: 0.72, h: 0.8 }); sc.rotation.y = Math.PI + 0.55; sc.position.y = TOP; g.add(sc);
    const canvasTex = (w, ht) => {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = ht;
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return { c: cv.getContext('2d'), t };
    };
    const onScreen = canvasTex(360, 400);
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.8), new THREE.MeshBasicMaterial({ map: onScreen.t, transparent: true, depthWrite: false, toneMapped: false }));
    patch.rotation.y = -Math.PI / 2 + 0.55; patch.position.y = TOP + sc.axisY; g.add(patch);
    // 뒤의 큰 화면: 광원과 스크린의 상을 정면에서 나란히
    const big = canvasTex(1600, 720);
    const board = new THREE.Group(); board.position.set(0, 0, -1.05); g.add(board);
    part(roundedBoxGeometry(3.28, 1.52, 0.07, 0.04), glossMat(0x222b3d), 0, 2.08, 0, board);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(3.15, 1.42), new THREE.MeshBasicMaterial({ map: big.t, toneMapped: false })); face.position.set(0, 2.08, 0.04); board.add(face);
    for (const s of [-1, 1]) part(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 12), steel, s * 1.35, 0.7, -0.03, board);

    // 아래에서 위로(또는 반대로) 곧게 선 화살표. len이 음수면 아래를 향한다
    const arrow = (c, x, y, len, w, color) => {
      const s = Math.sign(len), head = Math.abs(len) * 0.36;
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(x - w / 2, y);
      c.lineTo(x - w / 2, y - len + s * head);
      c.lineTo(x - w * 1.6, y - len + s * head);
      c.lineTo(x, y - len);
      c.lineTo(x + w * 1.6, y - len + s * head);
      c.lineTo(x + w / 2, y - len + s * head);
      c.lineTo(x + w / 2, y);
      c.closePath(); c.fill();
    };
    // 또렷함 0(흐림)~1
    const blurred = (c, blur, x, y, len, w, color) => {
      if (blur < 0.5) { arrow(c, x, y, len, w, color); return; }
      c.save(); c.globalAlpha = 0.085;
      for (let k = 0; k < 24; k++) {
        const a = k * 2.39996, r = blur * Math.sqrt((k + 0.5) / 24);
        arrow(c, x + r * Math.cos(a), y + r * Math.sin(a), len, w, color);
      }
      c.restore();
    };
    let last = '';
    const draw = (i, off, on) => {
      const key = `${i}|${off.toFixed(1)}|${on}`;
      if (key === last) return;
      last = key;
      const S = Number(size[i]);
      const o = onScreen.c;
      o.clearRect(0, 0, 360, 400);
      // 스크린: 축은 가운데(200), 1 cm = 45
      if (on) blurred(o, Math.min(70, Math.abs(off) * 7), 180, 200, -S * 45, 16, '#f08a00');
      onScreen.t.needsUpdate = true;
      const b = big.c;
      b.fillStyle = '#0d1122'; b.fillRect(0, 0, 1600, 720);
      const Y0 = 360, PX = 70;
      b.strokeStyle = '#28345c'; b.lineWidth = 3;
      for (let k = -4; k <= 4; k++) { b.beginPath(); b.moveTo(60, Y0 + k * PX); b.lineTo(1540, Y0 + k * PX); b.stroke(); }
      b.strokeStyle = '#8fa0d0'; b.lineWidth = 5; b.beginPath(); b.moveTo(60, Y0); b.lineTo(1540, Y0); b.stroke();
      b.fillStyle = '#ffffff'; b.textAlign = 'center'; b.textBaseline = 'middle';
      b.font = '800 56px "Pretendard Variable", "Pretendard", sans-serif';
      b.fillText(`광원 (${SIZE.toFixed(1)} cm)`, 430, 48);
      b.fillText('스크린에 맺힌 상', 1150, 48);
      b.font = '700 40px "Pretendard Variable", "Pretendard", sans-serif';
      b.fillStyle = '#9fb0dc'; b.fillText('가로줄 한 칸 = 1 cm', 800, 680);
      arrow(b, 430, Y0, SIZE * PX, 30, '#ffd23a');
      if (on) blurred(b, Math.min(110, Math.abs(off) * 11), 1150, Y0, -S * PX, 30, '#ff9d1f');
      big.t.needsUpdate = true;
    };

    const rays = [0, 1, 2].map(() => { const r = beam(V(0, 0, 0), V(1, 0, 0), 0xf28a00, 0.008); g.add(r); return r; });
    const names = [label('광원', { size: 0.17 }), label('볼록 렌즈', { size: 0.17 }), label('스크린', { size: 0.17 })];
    names[1].position.set(bench.xOf(LENS), AY + 0.62, 0); names.forEach((n) => g.add(n));

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, now = ran ? DUR : running ? t : 0;
      const d = Number(dist[i]);
      const di = ran ? Number(back[i]) : running ? screenAt(i, now) : FROM;
      const ox = bench.xOf(LENS - d), lx = bench.xOf(LENS), sx = bench.xOf(LENS + di);
      src.position.x = ox;
      sc.position.x = sx; patch.position.x = sx - 0.026; patch.position.z = 0.017;
      names[0].position.set(ox, AY + 0.52, 0); names[2].position.set(sx, AY + 0.62, 0);
      const on = running || ran;
      glow.color.set(on ? 0xffd23a : 0x8a7a48);
      draw(i, di - Number(back[i]), on);
      // 상이 맺힌 뒤에만 빛의 길을 보인다: 렌즈 가운데를 지나는 빛과 축에 나란한 빛
      const tip = V(ox + 0.02, AY + h, 0), img = V(sx - 0.035, AY - Number(size[i]) * UP, 0);
      const mid = V(lx, AY + h, 0);
      rays[0].set(tip, img); rays[1].set(tip, mid); rays[2].set(mid, img);
      rays[0].visible = ran; rays[1].visible = ran; rays[2].visible = ran;
    };
    return g;
  };
  return {
    aria: '광학대 위에 화살표 광원, 볼록 렌즈, 스크린을 놓은 3D. 스크린을 옮겨 상이 또렷한 곳을 찾아요.',
    controls: [{ key: 'c', label: '광원~렌즈 거리', options: dist.map((v, i) => [i, `${v} cm`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: -0.08, phi: 1.3, frame: [[-2.7, 0, -1.05], [2.4, 2.85, 0.35]] } },
    readouts: [['a', '광원~렌즈'], ['b', '렌즈~스크린'], ['s', '상의 크기'], ['dir', '상의 방향']],
    read: (s) => ({ a: `${dist[s.c]} cm`, b: `${back[s.c]} cm`, s: `${size[s.c]} cm`, dir: dir[s.c] }),
    live: (s, t) => ({ a: `${dist[s.c]} cm`, b: `${screenAt(s.c, t).toFixed(0)} cm`, s: '찾는 중', dir: '보는 중' }),
    runLabel: '스크린 옮겨 초점 맞추기',
    duration: () => DUR,
    columns: [Q.table.head[0], Q.table.rows[0][0], Q.table.rows[1][0], Q.table.rows[2][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [dist[s.c], back[s.c], size[s.c], dir[s.c]] }),
    tips: {
      ready: (s) => `광원을 렌즈에서 ${dist[s.c]} cm에 두었어요. 상은 어디에, 얼마나 크게 맺힐까요?`,
      running: () => '스크린을 옮기며 상이 가장 또렷한 곳을 찾아요.',
      done: () => '렌즈에서 스크린까지의 거리와 상을 「표에 적기」로 남겨요.',
    },
    autoList: dist.map((_, i) => ({ c: i })),
    autoEnd: '네 거리를 모두 적었어요. 상의 크기가 광원과 같아지는 거리를 찾아봐요.',
    note: '화살표의 높이와 큰 화면은 잘 보이게 크게 그렸어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
