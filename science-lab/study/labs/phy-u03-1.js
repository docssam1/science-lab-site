// 고2 물리 빛과 물질 · 탐구 1 — 레이저와 이중 슬릿으로 간섭무늬를 만들어 무늬 간격 비교하기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 2.8;
// 슬릿 자리, 1 m의 화면 길이
const SX = -1.3, M = 1.5;
// 무늬 확대 화면의 가로 폭(mm)
const VIEW = 80;

export function spec(Q) {
  // [실험, 빛의 색(파장), 슬릿 간격, 거리, 무늬 간격]
  const R = Q.table.rows;
  const red = (c) => R[c][1].includes('붉은');
  const short = (c) => R[c][1].split('(')[0];

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, screen, beam }) => {
    const g = new THREE.Group();
    g.add(labTable(5.4, 2.6));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const steel = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    const dark = glossMat(0x2f3b55);
    const Y = 0.72;
    const canvasTex = (w, h) => {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return { c: cv.getContext('2d'), t };
    };
    // 레이저 (클램프 받침)
    const LX = -2.15;
    part(roundedBoxGeometry(0.46, 0.07, 0.46, 0.02), dark, LX, 0.035, 0);
    part(new THREE.CylinderGeometry(0.035, 0.035, Y - 0.12, 16), steel, LX, (Y - 0.12) / 2, 0);
    part(roundedBoxGeometry(0.16, 0.12, 0.2, 0.025), dark, LX, Y - 0.13, 0);
    const laser = new THREE.Group(); laser.position.set(LX, Y, 0); g.add(laser);
    const bodyRed = glossMat(0xc2452d), bodyGreen = glossMat(0x1f8a5b);
    const body = part(new THREE.CylinderGeometry(0.095, 0.095, 0.56, 32).rotateZ(Math.PI / 2), bodyRed, 0, 0, 0, laser);
    for (const x of [-0.29, 0.29]) part(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 32).rotateZ(Math.PI / 2), steel, x, 0, 0, laser);
    part(new THREE.BoxGeometry(0.09, 0.03, 0.06), dark, -0.08, 0.1, 0, laser);
    // 이중 슬릿
    part(roundedBoxGeometry(0.24, 0.07, 0.5, 0.02), dark, SX, 0.035, 0);
    part(new THREE.CylinderGeometry(0.03, 0.03, Y - 0.3, 16), steel, SX, (Y - 0.3) / 2, 0);
    part(roundedBoxGeometry(0.06, 0.52, 0.52, 0.015), dark, SX, Y, 0);
    for (const z of [-0.025, 0.025]) part(new THREE.BoxGeometry(0.064, 0.2, 0.012), new THREE.MeshBasicMaterial({ color: 0xf4f7ff }), SX, Y, z).castShadow = false;
    // 스크린(레이저 쪽을 본다)
    const sc = screen({ w: 1.0, h: 0.72 }); sc.rotation.y = Math.PI; g.add(sc);
    const onScreen = canvasTex(512, 384);
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.72), new THREE.MeshBasicMaterial({ map: onScreen.t, transparent: true, depthWrite: false, toneMapped: false }));
    patch.rotation.y = -Math.PI / 2; patch.position.y = sc.axisY; g.add(patch);
    // 거리를 재는 줄자
    const tape = part(new THREE.BoxGeometry(1, 0.012, 0.1), glossMat(0xf2c230), 0, 0.012, 0.52);
    const ends = [0, 1].map(() => part(new THREE.BoxGeometry(0.02, 0.07, 0.16), dark, 0, 0.035, 0.52));
    // 뒤의 큰 화면: 스크린을 정면에서 본 모습
    const big = canvasTex(2048, 640);
    const board = new THREE.Group(); board.position.set(0, 0, -1.15); g.add(board);
    part(roundedBoxGeometry(4.16, 1.4, 0.07, 0.04), glossMat(0x222b3d), 0, 1.98, 0, board);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 1.25), new THREE.MeshBasicMaterial({ map: big.t, toneMapped: false })); face.position.set(0, 1.98, 0.04); board.add(face);
    for (const s of [-1, 1]) part(new THREE.CylinderGeometry(0.03, 0.03, 1.34, 12), steel, s * 1.7, 0.67, -0.03, board);

    // 빛: 레이저 → 슬릿, 슬릿 → 스크린의 밝은 무늬
    const inRed = beam(V(0, 0, 0), V(1, 0, 0), 0xff2a1a, 0.022), inGreen = beam(V(0, 0, 0), V(1, 0, 0), 0x1fe04a, 0.022);
    const fan = (color) => Array.from({ length: 5 }, () => beam(V(0, 0, 0), V(1, 0, 0), color, 0.011));
    const fanRed = fan(0xff2a1a), fanGreen = fan(0x1fe04a);
    g.add(inRed, inGreen, ...fanRed, ...fanGreen);

    // 무늬 그리기: 밝기 = 간섭(cos²) × 슬릿 하나의 넓은 분포
    const paint = (c, w, h, mm, color, spanMm, alpha) => {
      for (let x = 0; x < w; x++) {
        const p = (x / w - 0.5) * spanMm;
        const env = Math.exp(-((p / 34) ** 2));
        const v = Math.cos((Math.PI * p) / mm) ** 2 * env * alpha;
        c.fillStyle = `rgba(${color},${v.toFixed(3)})`;
        c.fillRect(x, 0, 1, h);
      }
    };
    let last = '';
    const draw = (i, a) => {
      const key = `${i}|${a.toFixed(2)}`;
      if (key === last) return;
      last = key;
      const mm = Number(R[i][4]), color = red(i) ? '255,45,25' : '40,235,80';
      const { c } = onScreen;
      c.clearRect(0, 0, 512, 384);
      if (a > 0) {
        c.save(); c.translate(0, 137); c.fillStyle = `rgba(16,18,30,${a})`; c.fillRect(0, 0, 512, 110); paint(c, 512, 110, mm, color, 60, a); c.restore();
      }
      onScreen.t.needsUpdate = true;
      const b = big.c;
      b.fillStyle = '#0b0e19'; b.fillRect(0, 0, 2048, 640);
      if (a > 0) {
        b.save(); b.translate(0, 110); paint(b, 2048, 250, mm, color, VIEW, a); b.restore();
      }
      // mm 눈금
      const px = (v) => 1024 + (v / VIEW) * 2048;
      b.strokeStyle = '#ffffff'; b.fillStyle = '#ffffff'; b.textAlign = 'center'; b.textBaseline = 'middle';
      b.font = '800 64px "Pretendard Variable", "Pretendard", sans-serif';
      for (let v = -VIEW / 2; v <= VIEW / 2; v++) {
        const big10 = v % 10 === 0;
        b.lineWidth = big10 ? 6 : v % 5 === 0 ? 4 : 2;
        b.beginPath(); b.moveTo(px(v), 380); b.lineTo(px(v), big10 ? 440 : v % 5 === 0 ? 422 : 405); b.stroke();
        if (big10 && Math.abs(v) < VIEW / 2) b.fillText(String(v + VIEW / 2), px(v), 485);
      }
      b.fillText('mm', 2000, 485);
      b.fillText('스크린을 정면에서 본 모습', 1024, 56);
      if (a > 0.95) {
        // 밝은 무늬 10칸
        const x0 = px(-5 * mm), x1 = px(5 * mm);
        b.strokeStyle = '#ffd95c'; b.fillStyle = '#ffd95c'; b.lineWidth = 9;
        b.beginPath(); b.moveTo(x0, 545); b.lineTo(x0, 570); b.lineTo(x1, 570); b.lineTo(x1, 545); b.stroke();
        b.fillText('밝은 무늬 10칸', 1024, 610);
      }
      big.t.needsUpdate = true;
    };

    const names = [label('레이저', { size: 0.17 }), label('이중 슬릿', { size: 0.17 }), label('스크린', { size: 0.17 })];
    names[0].position.set(LX, Y + 0.34, 0.1); names[1].position.set(SX, Y + 0.48, 0.1); names.forEach((n) => g.add(n));
    const tags = new Map();

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, isRed = red(i);
      const now = ran ? DUR : running ? t : 0;
      const on = running || ran;
      const xs = SX + Number(R[i][3]) * M;
      sc.position.set(xs, 0, 0); patch.position.x = xs - 0.028;
      names[2].position.set(xs, sc.axisY + 0.54, 0);
      body.material = isRed ? bodyRed : bodyGreen;
      const len = xs - SX;
      tape.scale.x = len; tape.position.x = SX + len / 2;
      ends[0].position.x = SX; ends[1].position.x = xs;
      const p1 = on ? smooth(0.2, 0.8, now) : 0, p2 = on ? smooth(0.8, 1.7, now) : 0;
      const a = on ? smooth(1.5, 2.5, now) : 0;
      inRed.set(V(LX + 0.31, Y, 0), V(LX + 0.31 + (SX - LX - 0.34) * p1, Y, 0));
      inGreen.set(V(LX + 0.31, Y, 0), V(LX + 0.31 + (SX - LX - 0.34) * p1, Y, 0));
      inRed.visible = on && p1 > 0.01 && isRed; inGreen.visible = on && p1 > 0.01 && !isRed;
      // 갈라진 빛은 무늬 간격이 넓을수록 크게 벌어진다
      const spread = Number(R[i][4]) * 0.028;
      [fanRed, fanGreen].forEach((set, k) => set.forEach((b, n) => {
        const z = (n - 2) * spread;
        b.set(V(SX + 0.04, Y, 0), V(SX + 0.04 + (len - 0.07) * p2, Y + (sc.axisY - Y) * p2, z * p2));
        b.visible = on && p2 > 0.01 && (k === 0) === isRed;
      }));
      draw(i, a);
      tags.forEach((l) => { l.visible = false; });
      const text = `${R[i][3]} m`;
      if (!tags.has(text)) { const l = label(text, { size: 0.17 }); g.add(l); tags.set(text, l); }
      const l = tags.get(text); l.visible = true; l.position.set(SX + len / 2, 0.16, 0.78);
    };
    return g;
  };
  return {
    aria: '레이저, 이중 슬릿, 스크린을 한 줄로 놓은 3D. 스크린의 간섭무늬를 큰 화면에서 mm 눈금으로 재요.',
    controls: [{ key: 'c', label: '실험', options: R.map((r, i) => [i, `${r[0]}번 · ${short(i)} · ${r[2]} mm · ${r[3]} m`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: -0.34, phi: 1.2, frame: [[-2.25, 0, -1.15], [2.0, 2.6, 0.6]] } },
    readouts: [['color', '빛의 색'], ['d', '슬릿 간격'], ['l', '거리'], ['dx', '무늬 간격']],
    read: (s) => ({ color: R[s.c][1], d: `${R[s.c][2]} mm`, l: `${R[s.c][3]} m`, dx: `${R[s.c][4]} mm` }),
    live: (s, t) => ({ color: R[s.c][1], d: `${R[s.c][2]} mm`, l: `${R[s.c][3]} m`, dx: t > 2.4 ? `${R[s.c][4]} mm` : '재는 중' }),
    runLabel: '레이저 켜기',
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => (s.c ? `1번과 견주면 ${s.c + 1}번의 무늬 간격은 넓어질까요, 좁아질까요?` : '레이저를 켜면 스크린에 점 하나가 생길까요, 무늬가 생길까요?'),
      running: () => '빛이 슬릿 두 곳을 지나 스크린에 닿아요.',
      done: () => '밝은 무늬 10칸의 길이를 보고 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '네 번을 모두 적었어요. 1번과 하나씩만 다른 실험을 골라 견줘 봐요.',
    note: '큰 화면의 무늬는 눈금에 맞춰 크게 보여 줘요. 실제 레이저 빛은 옆에서는 잘 안 보여요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
