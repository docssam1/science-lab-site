// 6-1 「물체의 운동」 01 — 같은 시간 동안 이동한 거리 비교하기.
// 가장 멀리 갈 장난감을 예상하고, 태엽 장난감 셋을 동시에 출발시켜 10초 뒤 붙임쪽지를 붙이고 줄자로 잰다.
import { openKit, chip, ring, tapper, spots, dragger, onActs, onFloor, proxy, shadows, deskMat, clamp } from './lab-s611-kit.js';
import { board } from './lab-s42-common.js';
import { autoRun } from './auto-run.js';

const CM = 50, X0 = -1.9, END = 3.35;
const TOYS = [
  { k: 'turtle', name: '거북', cm: 80, z: -1.85, color: 0x4f9a52 },
  { k: 'car', name: '자동차', cm: 250, z: 0.2, color: 0xd9732e },
  { k: 'train', name: '기차', cm: 160, z: 2.25, color: 0x2f6fc4 },
];
const PILE = [-2.9, 3.85];

export async function mountS612Race(el, opts = {}) {
  const guessHtml = TOYS.map((t) => chip('guess', t.k, t.name, { cls: 'call q' })).join('');
  const lab = await openKit(el, {
    name: 's612-race', aria: '출발선에 선 태엽 거북, 태엽 자동차, 태엽 기차. 출발시킨 뒤 붙임쪽지를 붙이고 줄자를 끌어 거리를 재요.',
    steps: ['예상', '달리기', '쪽지', '재기'],
    choices: guessHtml,
    cells: [['turtle', '거북'], ['car', '자동차'], ['train', '기차']],
    buttons: '<button type="button" class="btn primary big" data-act="go" disabled>출발!</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['장난감', '걸린 시간', '이동 거리'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [W, S42] = await Promise.all([import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-s42-u04.js')]);
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.56, frame: [[-3.75, 0, -3.25], [3.45, 1.0, 4.15]] });
  stage.fitMargin = 1.0;
  P.box(root, 7.6, 0.12, 8.2, P.matte(0xd9c4a0, { roughness: 0.85 }), 0, -0.07, 0.45, 0.05).userData.noFrame = true;
  for (const t of TOYS) P.box(root, 6.9, 0.02, 1.5, P.matte(0xf1e7d0), 0.05, 0.003, t.z, 0.004);
  P.box(root, 0.09, 0.02, 5.9, P.paint(0xc8453a), X0, 0.025, 0.2, 0.004);
  // 바닥에 쓴 이름: 장난감과 줄자를 가리지 않는다
  const floorText = (text, x, z) => {
    const c = document.createElement('canvas'); c.width = 320; c.height = 100;
    const g = c.getContext('2d');
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const draw = () => { g.clearRect(0, 0, 320, 100); g.fillStyle = '#1b2340'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 68px Pretendard, sans-serif'; g.fillText(text, 160, 54); t.needsUpdate = true; };
    draw(); document.fonts?.load('800 68px Pretendard', text).then(draw).catch(() => {});
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.53), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, 0.05, z); m.userData.noShadow = true; m.userData.noFrame = true; root.add(m);
    return m;
  };
  floorText('출발선', X0 + 0.95, -3.05);

  function key(g, x, y) { const k = P.grp(g, x, y, 0); P.cyl(k, 0.035, 0.035, 0.18, P.metal(0xd9b24a), 0, 0.09, 0); for (const s of [-1, 1]) { const r = P.torus(k, 0.09, 0.03, P.metal(0xd9b24a), s * 0.09, 0.23, 0); r.castShadow = true; } return k; }
  function turtle(g) {
    const skin = P.paint(0x8fbf5a), shell = P.paint(0x3f7f45);
    W.ball(g, -0.56, 0.27, 0, 0.46, 0.3, 0.4, shell);
    P.cyl(g, 0.47, 0.47, 0.07, P.paint(0x6f9f4a), -0.56, 0.2, 0).scale.z = 0.86;
    for (const [dx, dz] of [[0, 0], [0.24, 0.16], [-0.24, 0.16], [0.24, -0.16], [-0.24, -0.16], [0, 0.26]]) W.ball(g, -0.56 + dx, 0.53 - Math.abs(dx) * 0.22 - Math.abs(dz) * 0.28, dz, 0.11, 0.045, 0.1, P.paint(0x2f6236));
    W.ball(g, -0.02, 0.3, 0, 0.17, 0.15, 0.15, skin);
    for (const s of [-1, 1]) { W.ball(g, 0.1, 0.35, s * 0.075, 0.028, 0.034, 0.028, P.paint(0x1f252b)); for (const x of [-0.88, -0.26]) W.ball(g, x, 0.11, s * 0.34, 0.14, 0.11, 0.1, skin); }
    return key(g, -0.8, 0.45);
  }
  function car(g) {
    S42.car(g, -0.6, 0.02, 0, 0.36, { color: 0xd9732e });
    return key(g, -0.72, 0.56);
  }
  function train(g) {
    const body = P.paint(0x2f6fc4), dark = P.matte(0x2b3138), gold = P.paint(0xf0c23c);
    P.box(g, 1.22, 0.1, 0.52, dark, -0.62, 0.21, 0, 0.03);
    const boiler = P.cyl(g, 0.24, 0.24, 0.66, body, -0.38, 0.5, 0); boiler.rotation.z = Math.PI / 2;
    const nose = P.cyl(g, 0.2, 0.2, 0.06, gold, -0.035, 0.5, 0); nose.rotation.z = Math.PI / 2;
    P.box(g, 0.48, 0.62, 0.54, body, -0.96, 0.56, 0, 0.05); P.box(g, 0.56, 0.08, 0.62, P.paint(0xc8453a), -0.96, 0.91, 0, 0.03);
    for (const s of [-1, 1]) P.box(g, 0.24, 0.22, 0.02, P.paint(0xcfe8f5), -0.96, 0.66, s * 0.275, 0.02);
    P.cyl(g, 0.1, 0.07, 0.24, dark, -0.22, 0.83, 0); P.cyl(g, 0.11, 0.11, 0.05, gold, -0.22, 0.96, 0);
    for (const x of [-1.02, -0.62, -0.2]) for (const s of [-1, 1]) { const w = P.cyl(g, 0.15, 0.15, 0.08, P.paint(0xc8453a), x, 0.15, s * 0.29); w.rotation.x = Math.PI / 2; const h = P.cyl(g, 0.05, 0.05, 0.1, gold, x, 0.15, s * 0.3); h.rotation.x = Math.PI / 2; }
    return key(g, -0.56, 0.72);
  }
  const make = { turtle, car, train };
  const toys = TOYS.map((t) => {
    const g = P.grp(root, X0, 0, t.z), inner = P.grp(g);
    const k = make[t.k](inner); inner.scale.setScalar(1.45);
    floorText(t.name, X0 - 0.85, t.z + 0.8);
    const target = ring(lab, root, 0.36, X0 + t.cm / CM, 0.06, t.z + 0.66);
    return { ...t, g, inner, key: k, target, noted: false, measured: false, note: null };
  });

  // 붙임쪽지 묶음과 쪽지 한 장
  const paper = P.matte(0xffe066, { roughness: 0.7 });
  for (let i = 0; i < 4; i++) P.box(root, 0.56, 0.05, 0.56, paper, PILE[0] + i * 0.015, 0.04 + i * 0.05, PILE[1] - i * 0.01, 0.008);
  floorText('붙임쪽지', PILE[0] + 1.3, PILE[1] + 0.05);
  const makeNote = () => { const g = P.grp(root); P.box(g, 0.44, 0.05, 0.44, paper, 0, 0, 0, 0.008); P.box(g, 0.05, 0.02, 0.3, P.matte(0xc8453a), 0, 0.03, 0, 0.004); shadows(g); return g; };
  const loose = makeNote();
  const looseAt = () => loose.position.set(PILE[0], 0.28, PILE[1]);
  const grabNote = proxy(THREE, loose, 0.95, 0.8, 0.95);

  // 줄자: 눈금 그림은 0 cm부터 고정, 길이만큼만 보인다
  const full = END - X0;
  const tc = document.createElement('canvas'); tc.width = 1280; tc.height = 72;
  const tg = tc.getContext('2d');
  const drawTape = () => {
    tg.fillStyle = '#ffd23f'; tg.fillRect(0, 0, 1280, 72); tg.fillStyle = '#2a241c'; tg.textAlign = 'center'; tg.font = '800 34px Pretendard, sans-serif';
    for (let cm = 0; cm <= full * CM; cm += 10) { const x = cm / (full * CM) * 1280; tg.fillRect(x - 2, 0, 4, cm % 50 ? 16 : 28); if (cm && cm % 50 === 0) tg.fillText(String(cm), x, 62); }
  };
  drawTape();
  const tapeTex = new THREE.CanvasTexture(tc); tapeTex.colorSpace = THREE.SRGBColorSpace; tapeTex.anisotropy = 8;
  const tapeGeo = new THREE.PlaneGeometry(1, 0.46); tapeGeo.translate(0.5, 0, 0);
  const tape = new THREE.Mesh(tapeGeo, new THREE.MeshBasicMaterial({ map: tapeTex, toneMapped: false }));
  tape.rotation.x = -Math.PI / 2; tape.position.set(X0, 0.045, 0); tape.userData.noShadow = true; tape.userData.noFrame = true; root.add(tape);
  const reel = P.grp(root);
  P.cyl(reel, 0.27, 0.27, 0.2, P.paint(0xc8453a), 0.22, 0.12, 0); P.cyl(reel, 0.1, 0.1, 0.22, P.paint(0xf6f4ee), 0.22, 0.12, 0); P.box(reel, 0.07, 0.26, 0.4, P.metal(0xc3ccd4), 0, 0.13, 0, 0.01);
  const grabTape = proxy(THREE, reel, 1.0, 0.8, 0.8, 0.2, 0.2, 0);
  let tapeZ = TOYS[0].z + 0.66, tapeX = X0;
  const setTape = (x, z) => {
    tapeX = x; tapeZ = z;
    const L = Math.max(0.001, x - X0);
    tape.scale.x = L; tapeTex.repeat.set(L / full, 1); tape.position.z = z; reel.position.set(x, 0, z);
  };

  const clock = board(lab, root, 2.1, 0.76, (g, w, h, text = '0.0') => {
    g.fillStyle = '#1b2340'; g.beginPath(); g.roundRect(0, 0, w, h, h * 0.2); g.fill();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.56}px Pretendard, sans-serif`; g.fillText(`${text}초`, w / 2, h * 0.54);
  }, { x: 1.7, y: 0.75, z: -3.1, px: 320 });
  shadows(root);

  let phase = 0, guess = '', time = 0, running = false, busy = false, rows = new Map(), near = null;
  const data = () => TOYS.filter((t) => rows.has(t.k)).map((t) => rows.get(t.k));
  const paint = () => {
    const go = el.querySelector('[data-act="go"]'); go.disabled = phase !== 1 || running;
    go.hidden = phase > 1;
    for (const t of toys) { t.target.visible = phase === 2 && !t.noted; t.target.material.color.set(near === t ? 0x2f9a4a : 0xf0a020); }
    loose.visible = phase === 2; tape.visible = reel.visible = phase >= 3;
    el.dataset.phase = String(phase); el.dataset.busy = busy || running ? '1' : '';
  };
  function place() { for (const t of toys) t.g.position.x = X0 + Math.min(t.cm, t.cm * time / 10) / CM; }
  lab.frames.add((dt) => {
    if (!running) return;
    time = Math.min(10, time + dt);
    place(); clock.set(time.toFixed(1));
    for (const t of toys) { t.key.rotation.y += dt * 6; t.inner.position.y = Math.abs(Math.sin(time * (t.k === 'turtle' ? 9 : 17))) * 0.025; }
    if (time >= 10) {
      running = false; for (const t of toys) t.inner.position.y = 0;
      phase = 2; step(2); looseAt(); paint(); guideNote();
      tip('10초! 모두 멈췄어요. 붙임쪽지를 끌어 장난감 앞에 붙여요.');
    }
  });
  function guideNote() {
    const t = toys.find((q) => !q.noted);
    if (t) hint({ from: () => grabNote, to: () => t.target, far: 0.7, label: '끌어다 붙여요' }); else hint(null);
  }
  function guideTape() {
    const t = toys.find((q) => !q.measured);
    if (t) hint({ from: () => grabTape, to: () => t.target, far: 0.8, label: '쪽지까지 끌어요' }); else hint(null);
  }
  function stick(t) {
    t.noted = true; t.note = makeNote(); t.note.position.set(X0 + t.cm / CM, 0.05, t.z + 0.66); looseAt(); near = null;
    if (toys.every((q) => q.noted)) {
      phase = 3; step(3); setTape(X0, TOYS[0].z + 0.66); paint(); guideTape();
      tip('이제 빨간 줄자를 잡고 출발선에서 쪽지까지 끌어요.');
    } else { paint(); guideNote(); tip('붙였어요! 다른 장난감 앞에도 붙여요.'); }
  }
  function measure(t) {
    t.measured = true; setTape(X0 + t.cm / CM, t.z + 0.66);
    read(t.k, `${t.cm} cm`); rows.set(t.k, [`태엽 ${t.name}`, '10초', `${t.cm} cm`]); table(data()); opts.onRecord?.(data());
    if (toys.every((q) => q.measured)) {
      phase = 4; step(4); hint(null);
      const g = TOYS.find((q) => q.k === guess);
      tip(`같은 10초 동안 자동차가 가장 멀리 갔어요. 그러니까 가장 빨라요!${g ? ` (내 예상: ${g.name})` : ''}`);
    } else { guideTape(); tip(`${t.name}: ${t.cm} cm예요. 다른 쪽지까지도 재요.`); }
    paint();
  }
  function reset() {
    lab.clear(); running = false; busy = false; time = 0; phase = 0; guess = ''; near = null; rows = new Map();
    for (const t of toys) { t.noted = false; t.measured = false; if (t.note) { t.note.removeFromParent(); t.note = null; } t.inner.position.y = 0; }
    place(); clock.set('0.0'); looseAt(); setTape(X0, TOYS[0].z + 0.66);
    for (const t of TOYS) read(t.k, '?');
    step(0); lab.choose(guessHtml); table([]); hint(null); paint();
    tip('10초 동안 가장 멀리 가는 장난감은 무엇일까요?');
  }

  const pt = new THREE.Vector3();
  const nearTarget = (p) => toys.find((t) => !t.noted && Math.hypot(p.x - (X0 + t.cm / CM), p.z - (t.z + 0.66)) < 0.85) || null;
  dragger(el, lab, {
    pick: (ray) => {
      if (phase === 2 && ray.intersectObject(grabNote, false).length) return 'note';
      if (phase === 3 && ray.intersectObject(grabTape, false).length) return 'tape';
      return null;
    },
    down: () => hint(null),
    move: (h, ray) => {
      if (!onFloor(THREE, ray, h === 'note' ? 0.3 : 0.15, pt)) return;
      if (h === 'note') { loose.position.set(clamp(pt.x, -3.4, 3.4), 0.45, clamp(pt.z, -2.6, 4.0)); near = nearTarget(pt); paint(); return; }
      const lane = toys.reduce((a, b) => (Math.abs(pt.z - (b.z + 0.66)) < Math.abs(pt.z - (a.z + 0.66)) ? b : a));
      setTape(clamp(pt.x, X0, END), lane.z + 0.66);
      for (const t of toys) if (!t.measured) read(t.k, t === lane ? `${Math.round((tapeX - X0) * CM / 5) * 5} cm` : '?');
    },
    up: (h) => {
      if (h === 'note') { if (near) stick(near); else { looseAt(); paint(); guideNote(); tip('장난감 앞의 고리에 놓아요.'); } return; }
      const t = toys.find((q) => Math.abs(tapeZ - (q.z + 0.66)) < 0.1);
      if (t && Math.abs(tapeX - (X0 + t.cm / CM)) < 0.22) { if (t.measured) guideTape(); else measure(t); return; }
      if (t && !t.measured) read(t.k, '?');
      setTape(X0, tapeZ); guideTape(); tip('줄자를 쪽지가 붙은 곳까지 끌어요.');
    },
  });
  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 0) return;
      guess = b.dataset.v; phase = 1; step(1); lab.choose(''); paint(); hint(null); lab.show();
      tip('세 장난감이 출발선에 섰어요. 「출발!」을 눌러요.');
    },
    go: () => { if (phase !== 1 || running) return; running = true; lab.show(); paint(); tip('하나, 둘, 셋… 10초 동안 지켜봐요.'); },
    reset,
  });
  spots(el, lab, (n) => (n === 'note' ? grabNote : n === 'tape' ? grabTape : toys.find((t) => t.k === n)?.target || null));
  reset();
  // 자동 모드: 출발 → 붙임쪽지 붙이기 → 줄자로 재기
  const auto = autoRun(el, {
    say: tip, keep: '[data-act="guess"]',
    script: async ({ say, wait, tween, until }) => {
      reset();
      try {
        say('가장 멀리 갈 장난감을 눌러서 예상해 봐요.');
        await until(() => phase === 1, 3500);
        if (phase === 0) { guess = 'skip'; phase = 1; step(1); lab.choose(''); paint(); }
        hint(null);
        say('세 장난감을 동시에 출발시켜요.');
        await wait(1500);
        running = true; lab.show(); paint();
        say('10초 동안 지켜봐요.');
        await until(() => phase === 2, 120000); hint(null);
        await wait(1500);
        say('장난감이 멈춘 곳에 붙임쪽지를 붙여요.');
        for (const t of toys) {
          const from = loose.position.clone(), to = new THREE.Vector3(X0 + t.cm / CM, 0.3, t.z + 0.66);
          await tween(900, (u) => { loose.position.lerpVectors(from, to, u); loose.position.y += Math.sin(Math.PI * u) * 0.6; });
          stick(t); hint(null);
          await wait(500);
        }
        say('줄자로 출발선에서 쪽지까지 재요.');
        await wait(1000);
        for (const t of toys) {
          await tween(1200, (u) => {
            setTape(X0 + (t.cm / CM) * u, t.z + 0.66);
            if (u < 1) read(t.k, `${Math.round((tapeX - X0) * CM / 5) * 5} cm`);
          });
          measure(t); hint(null);
          await wait(2200);
        }
      } finally {
        if (phase === 2) { looseAt(); paint(); }
        if (phase === 3) { const t = toys.find((q) => Math.abs(tapeZ - (q.z + 0.66)) < 0.1); if (t && !t.measured) { read(t.k, '?'); setTape(X0, tapeZ); } guideTape(); }
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return { get rows() { return data(); }, pause() {}, dispose: lab.dispose };
}
