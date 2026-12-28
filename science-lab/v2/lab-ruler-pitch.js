// 3-2 소리의 성질 「자를 내민 길이를 바꾸면?」
// 자를 옆으로 끌어 책상 밖으로 내민 길이를 바꾸고, 끝을 아래로 눌렀다 놓아 튕긴다. 떨림의 빠르기와 소리의 높낮이를 비교한다.
import { open323, choiceBtns, soundBtn, onActs, need, dragger, onWall, shadows, proxy, deskMat, clamp, reduced, fontReady, screenXY } from './lab-s323-common.js';
import { autoRun } from './auto-run.js';

const CM = 0.125, TOTAL = 30 * CM, TOP = 1.45, RZ = 0.5;
// show: 눈에 보이도록 실제보다 천천히 흔드는 빠르기, hz: 들려주는 소리의 높이
const LENS = {
  8: { row: ['8 cm', '아주 빠름', '높음'], show: 9.5, amp: 0.17, hz: 587 },
  14: { row: ['14 cm', '빠름', '중간'], show: 5.2, amp: 0.27, hz: 370 },
  20: { row: ['20 cm', '느림', '낮음'], show: 2.4, amp: 0.4, hz: 220 },
};
const KEYS = [8, 14, 20];

export async function mountRulerPitch(el, opts = {}) {
  const lab = await open323(el, {
    name: 'rulerpitch', aria: '책상 끝에 자를 걸치고 책으로 눌렀어요. 자를 옆으로 끌어 내민 길이를 바꾸고, 끝을 아래로 눌렀다 놓아요.',
    steps: ['예상하기', '튕겨 보기', '알아보기'],
    choices: choiceBtns(['더 높은<br>소리', '더 낮은<br>소리', '똑같은<br>소리']),
    cells: [['len', '내민 길이'], ['shake', '떨림'], ['pitch', '소리']],
    buttons: `${KEYS.map((k) => `<button type="button" class="btn s323-len" data-act="len" data-len="${k}" aria-pressed="false">${k} cm</button>`).join('')}${soundBtn}<button type="button" class="btn" data-act="again">처음부터</button>`,
    head: ['내민 길이', '떨림', '소리 높낮이'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint, sound } = lab;
  await fontReady('0123456789cm내민길이');
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 6.8, 2.8, { x: -0.1, color: 0xd8c3a0 });

  // 책상
  const wood = P.matte(0xd3a066), dark = P.matte(0xb98553);
  P.box(world, 2.9, 0.22, 1.7, wood, -1.45, TOP - 0.11, 0.1, 0.05);
  for (const x of [-2.7, -0.2]) for (const z of [-0.55, 0.75]) P.box(world, 0.2, TOP - 0.2, 0.2, dark, x, (TOP - 0.2) / 2, z, 0.04);
  // 자를 누르는 책
  const book = new THREE.Group(); book.position.set(-0.72, TOP + 0.1, RZ - 0.05); world.add(book);
  P.box(book, 1.24, 0.46, 1.0, P.paint(0x2f6b4a), 0, 0.23, 0, 0.05);
  P.box(book, 1.14, 0.3, 1.02, P.matte(0xfbf6e8), 0.08, 0.23, 0, 0.02);
  shadows(world);

  // 자: 끝이 0이고 책상 모서리에 걸린 눈금이 내민 길이가 된다
  const face = document.createElement('canvas'); face.width = 2048; face.height = 176;
  const g = face.getContext('2d');
  g.fillStyle = '#f6d65c'; g.fillRect(0, 0, 2048, 176); g.fillStyle = '#5a4410'; g.strokeStyle = '#5a4410';
  g.font = '800 62px Pretendard, sans-serif'; g.textBaseline = 'middle';
  for (let i = 0; i <= 30; i++) {
    const x = 2048 - 6 - (i / 30) * (2048 - 12), big = KEYS.includes(i) || i === 0;
    g.fillRect(x - 3, 0, 6, big ? 74 : i % 2 ? 30 : 48);
    if (big) { g.textAlign = i === 0 ? 'right' : 'center'; g.fillText(String(i), i === 0 ? 2040 : x, 124); }
  }
  const tex = new THREE.CanvasTexture(face); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const side = P.paint(0xe8bd3c), top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 });
  const geo = new THREE.BoxGeometry(TOTAL, 0.13, 0.66, 90, 1, 1);
  const base = Float32Array.from(geo.attributes.position.array);
  const ruler = new THREE.Mesh(geo, [side, side, top, side, side, side]); ruler.castShadow = true; ruler.position.set(0, TOP + 0.05, RZ); world.add(ruler);
  const ghosts = [-1, 1].map(() => { const m = new THREE.Mesh(geo.clone(), new THREE.MeshBasicMaterial({ color: 0xd98a12, transparent: true, opacity: 0.3, depthWrite: false })); m.position.copy(ruler.position); m.visible = false; m.userData.noShadow = true; world.add(m); return m; });
  const grab = proxy(THREE, world, TOTAL, 0.9, 0.9, 0, TOP + 0.05, RZ);
  const tag = KIT.label('14 cm', { size: 0.4 }); tag.userData.noFrame = true; world.add(tag);

  let guess = null, rows = [], phase = 'guess', len = 14 * CM, key = 14, bend = 0, vib = null, snap = null;

  // 자의 모양을 만든다. 책상 밖 부분만 휜다
  function shape(geometry, tipY) {
    const pos = geometry.attributes.position, center = len - TOTAL / 2;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3] + center, u = Math.max(0, x / len);
      pos.setY(i, base[i * 3 + 1] + tipY * u * u);
    }
    pos.needsUpdate = true; geometry.computeVertexNormals(); geometry.computeBoundingSphere();
  }
  function place() {
    const center = len - TOTAL / 2;
    ruler.position.x = center; ghosts.forEach((m) => { m.position.x = center; }); grab.position.x = center;
    shape(ruler.geometry, bend);
    tag.position.set(Math.max(0.55, len * 0.6), TOP + 0.78, RZ);
    KIT.relabel(tag, `${Math.round(len / CM)} cm`, { size: 0.4 });
  }
  const has = (k) => rows.some((r) => r[0] === LENS[k].row[0]);
  const next = () => KEYS.find((k) => !has(k) && k !== key) ?? KEYS.find((k) => !has(k));
  const chips = () => el.querySelectorAll('.s323-len').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.len === key)));
  const tipAt = () => new THREE.Vector3(len - 0.08, TOP + 0.05, RZ);

  function guide() {
    need(el, null);
    if (phase !== 'go') return hint(null);
    if (!has(key)) hint({ from: tipAt, to: () => new THREE.Vector3(len - 0.08, TOP - 0.75, RZ), label: '눌렀다 놓기', far: 0.8 });
    else { const k = next(); hint({ from: () => new THREE.Vector3(len - 0.3, TOP + 0.05, RZ), to: () => new THREE.Vector3(k * CM - 0.3, TOP + 0.05, RZ), label: `끌어서 ${k} cm`, far: 1 }); }
  }
  function setLen(k, quiet) {
    const from = len; key = k; vib = null; sound.stop(); bend = 0; chips();
    read('len', `${k} cm`); read('shake', '?'); read('pitch', '?');
    snap = { from, to: k * CM, t: 0 };
    if (!quiet && phase !== 'guess') tip(has(k) ? `${k} cm는 해 봤어요. 다른 길이도 해 봐요.` : `${k} cm만큼 내밀었어요. 이제 끝을 아래로 눌렀다 놓아요.`);
  }
  function pluck(power) {
    const k = LENS[key];
    vib = { k, t: 0, a: k.amp * power };
    sound.stop(); sound.tone(k.hz, { amp: 0.45, dur: 1.8 }); sound.tone(k.hz * 2, { amp: 0.12, dur: 0.7, type: 'sine' });
    read('len', `${key} cm`); read('shake', k.row[1]); read('pitch', k.row[2]);
    rows = [...rows.filter((r) => r[0] !== k.row[0]), k.row].sort((a, b) => parseInt(a[0], 10) - parseInt(b[0], 10));
    table(rows); opts.onRecord?.(rows);
    if (phase !== 'go') return;
    if (KEYS.every(has)) {
      phase = 'done'; step(3); el.dataset.state = 'done';
      tip(`${guess === '0' ? '예상이 맞았어요! ' : ''}짧게 내밀수록 빨리 떨리고 높은 소리가 나요. 길수록 낮은 소리가 나요.`);
    } else {
      const slow = key === 20 ? '느리게 떨리고 낮은' : key === 8 ? '아주 빨리 떨리고 높은' : '빨리 떨리고 중간 높이';
      tip(`${key} cm는 ${slow} 소리! 이번에는 자를 옆으로 끌어 길이를 바꿔요.`);
    }
    guide();
  }
  function reset() {
    guess = null; rows = []; phase = 'guess'; vib = null; snap = null; bend = 0; key = 14; len = 14 * CM; sound.stop();
    table(rows); read('len', '14 cm'); read('shake', '?'); read('pitch', '?'); step(0); el.dataset.state = 'guess';
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    chips(); place(); hint(null); tip('자를 짧게 내밀고 튕기면 길게 내밀 때보다 어떤 소리가 날까요?');
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (ray.intersectObject(grab)[0] ? { kind: 'ruler' } : null),
    down: (h, ray) => {
      if (phase === 'guess') { h.locked = true; tip('먼저 어떤 소리가 날지 골라요.'); need(el, '[data-guess]'); return; }
      const p = onWall(THREE, ray, RZ, pt); if (!p) { h.locked = true; return; }
      h.x0 = p.x; h.y0 = p.y; h.len0 = len; h.mode = ''; hint(null); snap = null;
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, RZ, pt); if (!p) return;
      const dx = p.x - h.x0, dy = p.y - h.y0;
      if (!h.mode && Math.hypot(dx, dy) > 0.12) {
        h.mode = Math.abs(dy) > Math.abs(dx) && h.x0 > 0 ? 'pluck' : 'slide';
        vib = null; sound.stop(); ghosts.forEach((m) => { m.visible = false; });
      }
      if (h.mode === 'slide') {
        len = clamp(h.len0 + dx, 8 * CM, 20 * CM); bend = 0; place();
        read('len', `${Math.round(len / CM)} cm`); read('shake', '?'); read('pitch', '?');
      } else if (h.mode === 'pluck') { bend = clamp(dy, -0.6, 0.3); place(); }
    },
    up: (h) => {
      if (h.locked) return;
      if (h.mode === 'slide') {
        const k = KEYS.reduce((a, b) => (Math.abs(b * CM - len) < Math.abs(a * CM - len) ? b : a));
        setLen(k); guide(); return;
      }
      const power = h.mode === 'pluck' ? Math.abs(bend) : 0.4;
      bend = 0;
      if (h.mode === 'pluck' && power < 0.12) { place(); tip('끝을 조금 더 아래로 눌렀다가 놓아요.'); guide(); return; }
      pluck(1);
    },
  });

  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 'guess') return;
      guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      phase = 'go'; step(1); el.dataset.state = 'go';
      tip('자의 끝을 아래로 살짝 눌렀다가 놓아 튕겨 봐요.'); guide();
    },
    len: (b) => {
      if (phase === 'guess') { tip('먼저 어떤 소리가 날지 골라요.'); need(el, '[data-guess]'); return; }
      setLen(+b.dataset.len); guide();
    },
    sound: (b) => sound.toggle(b),
    again: () => reset(),
  });

  lab.frames.add((dt) => {
    const d = Math.min(dt, 0.05);
    if (snap) {
      snap.t += d; const u = reduced() ? 1 : Math.min(1, snap.t / 0.25);
      len = snap.from + (snap.to - snap.from) * u * (2 - u); place();
      if (u >= 1) snap = null;
    }
    if (vib) {
      vib.t += d;
      const left = 1 - vib.t / 2.6;
      if (left <= 0) { vib = null; bend = 0; place(); }
      else { bend = reduced() ? 0 : vib.a * left * Math.cos(vib.t * Math.PI * 2 * vib.k.show); shape(ruler.geometry, bend); }
    }
    ghosts.forEach((m, i) => {
      m.visible = !!vib;
      if (!vib) return;
      const a = vib.a * Math.max(0, 1 - vib.t / 2.6);
      shape(m.geometry, (i ? 1 : -1) * a); m.material.opacity = 0.34 * Math.max(0, 1 - vib.t / 2.6);
    });
  });

  stage.setView({ theta: -0.1, phi: 1.17, frame: [[-1.36, 0.35, 0], [2.65, 2.2, 0.9]] });
  reset();

  // 자동 모드: 8·14·20 cm를 차례로 내밀고 튕긴다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      try {
        say('어떤 소리가 날지 눌러서 예상해 봐요.');
        await until(() => guess, 3500);
        if (!guess) { guess = 'skip'; phase = 'go'; step(1); el.dataset.state = 'go'; }
        hint(null);
        for (const k of KEYS) {
          setLen(k, true); say(`자를 ${k} cm만큼 내밀었어요.`);
          await until(() => !snap, 30000);
          await wait(1800);
          say('끝을 아래로 눌렀다가 놓아요.');
          await tween(900, (u) => { bend = -0.45 * u; place(); });
          await wait(400);
          bend = 0; pluck(1); hint(null);
          if (phase !== 'done') say(`${k} cm는 ${k === 20 ? '느리게 떨리고 낮은' : k === 8 ? '아주 빨리 떨리고 높은' : '빨리 떨리고 중간 높이'} 소리가 나요!`);
          await wait(4000);
        }
      } finally { if (!vib) { bend = 0; place(); } }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() { sound.stop(); }, dispose: lab.dispose,
    at: () => screenXY(lab, tipAt()),
    to: (x, dy = 0) => screenXY(lab, new THREE.Vector3(x, TOP + 0.05 + dy, RZ)),
  };
}
