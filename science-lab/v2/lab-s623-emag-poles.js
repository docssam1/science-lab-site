// 6-2 「전기의 이용」 02 — 전지의 방향을 바꾸면 전자석의 극은 어떻게 될까요?
// 나침반 두 개를 전자석 양 끝으로 끌어 놓고, 스위치를 꾹 눌러 바늘을 본 뒤 극을 알아맞힌다.
import { dragger, onFloor, proxy, shadows, deskMat, reduced } from './lab-mag-common.js';
import { onActs, board, need, holdButton } from './lab-s42-common.js';
import { openElec, clipEnd, wireLine, tapWatch } from './lab-s623-common.js';
import { autoRun } from './auto-run.js';

const HZ = -1.75, HX = -1.4, SW = [1.55, -1.75], EY = 0.55, CR = 0.82;
const END = [[-2.35, 0.05], [2.35, 0.05]], START = [[-2.2, 2.05], [2.2, 2.05]];

export async function mountEmagPoles(el, opts = {}) {
  const lab = await openElec(el, {
    name: 'emagpoles', aria: '전자석과 나침반 두 개. 나침반을 전자석 양 끝으로 끌어 놓고 스위치를 눌러요.',
    steps: ['예상하기', '나침반 놓기', '극 알아보기'],
    choices: '<button type="button" class="btn" data-guess="그대로">극이<br>그대로예요</button><button type="button" class="btn" data-guess="바뀜">극이 서로<br>바뀌어요</button>',
    cells: [['left', '왼쪽 빨간 바늘'], ['right', '오른쪽 빨간 바늘']],
    buttons: '<button type="button" class="btn primary hold" data-act="hold">스위치 꾹 누르기</button><button type="button" class="btn" data-pole="N" hidden>오른쪽 끝은 N극</button><button type="button" class="btn" data-pole="S" hidden>오른쪽 끝은 S극</button><button type="button" class="btn" data-act="flip">전지 방향 바꾸기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['전지 방향', '왼쪽 끝', '오른쪽 끝'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, U, stage, read, tip, table, step, hint } = lab;
  el.querySelector('.lab3d-read').classList.add('s623-two');
  const root = stage.root, v = (a) => new THREE.Vector3(...a);
  stage.setView({ theta: 0, phi: 0.5, frame: [[-3.2, 0, -2.25], [3.2, 0.8, 2.75]] });
  deskMat(lab, root, 7.4, 5.8, { z: 0.35 });
  const sub = (x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); root.add(g); return g; };

  const magG = sub(); const em = U.emag(magG, 0, EY, 0, { turns: 30 });
  for (const x of [-0.98, 0.95]) P.box(magG, 0.24, EY - 0.14, 0.62, P.matte(0xc99a5b), x, (EY - 0.14) / 2, 0, 0.04);
  shadows(magG);

  // 나침반과 놓을 자리
  const spots = END.map(([x, z]) => {
    const g = sub(x, 0.006, z);
    for (let i = 0; i < 18; i += 1) { const a = i * Math.PI / 9, d = P.box(g, 0.19, 0.012, 0.05, P.matte(0xf0a020), Math.cos(a) * 0.98, 0, Math.sin(a) * 0.98, 0.004); d.rotation.y = -a + Math.PI / 2; }
    return g;
  });
  const compasses = START.map(([x, z]) => {
    const g = sub(x, 0, z); P.compass(g, 0, 0, { r: CR, letters: false }); shadows(g);
    const needle = g.children[0].children.find((c) => c.isGroup && Math.abs(c.position.y - 0.3) < 0.01);
    needle.scale.setScalar(1.1);
    return { g, needle, grab: proxy(THREE, g, 1.8, 0.7, 1.8, 0, 0.3, 0), at: false, a: 0, w: 0 };
  });

  // 전지, 스위치, 전선. 처음에는 (+)극이 왼쪽이라 전자석의 오른쪽 끝이 N극이 된다.
  const holder = sub(HX, 0, HZ);
  const fill = () => { holder.children.filter((c) => c.userData.cell).forEach((c) => holder.remove(c)); const w = new THREE.Group(); w.userData.cell = true; holder.add(w); U.holder(w, 0, 0, { n: 1, flip: !flipped }); shadows(w); };
  const grabH = proxy(THREE, holder, 2.4, 0.9, 1.1, 0, 0.4, 0);
  const swG = sub(); const sw = U.knife(swG, SW[0], SW[1], { closed: false }); shadows(swG);
  const lever = swG.children[0].children.find((c) => c.isGroup);
  const grabS = proxy(THREE, root, 2.0, 1.1, 1.2, SW[0], 0.45, SW[1]);
  const clip = (color, at, dir) => { const c = clipEnd(lab, root, color); c.set(v(at), v(dir)); return c; };
  const cHl = clip(U.RED, [HX - 1.25, 0.63, HZ], [0.6, -0.3, -0.74]), cHr = clip(U.BLACK, [HX + 1.25, 0.63, HZ], [-0.75, -0.25, -0.6]);
  const cSl = clip(U.BLACK, sw.left, [0.6, -0.2, -0.77]), cSr = clip(U.BLACK, sw.right, [-0.7, -0.2, -0.68]);
  wireLine(lab, root, U.BLACK).set([cHr.tail(), [(cHr.tail().x + cSl.tail().x) / 2, 0.1, -1.05], cSl.tail()]);
  const wa = wireLine(lab, root, U.COPPER, 0.03), wb = wireLine(lab, root, U.COPPER, 0.03);
  wa.set([em.a, [em.a[0] - 0.35, 0.2, 0.55], [-1.3, 0.05, 0.35], [-1.55, 0.05, -0.55], [-2.95, 0.06, -0.85], cHl.tail()]);
  wb.set([em.b, [em.b[0] + 0.35, 0.2, 0.55], [1.3, 0.05, 0.35], [1.55, 0.05, -0.55], [2.7, 0.06, -0.85], cSr.tail()]);

  // 알아낸 극 이름표
  const poles = [-1, 1].map((k) => { const s = [KIT.label('N극', { size: 0.42, color: '#c22b22' }), KIT.label('S극', { size: 0.42, color: '#1d4fae' })]; s.forEach((l) => { l.position.set(k * 0.95, 0.5, 1.15); l.visible = false; root.add(l); }); return s; });
  const north = board(lab, root, 0.9, 0.42, (g, W, H) => { g.font = `800 ${H * 0.72}px Pretendard, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#7a5520'; g.fillText('↑ 북', W / 2, H / 2); }, { x: 0, y: 0.008, z: 2.3, px: 256 }).mesh;
  north.scale.setScalar(1.35);
  north.rotation.x = -Math.PI / 2;

  let flipped, closed, guess, seen, asking, got, recs;
  const bothAt = () => compasses.every((c) => c.at);
  // 켜졌을 때 N극 바늘이 향하는 방향: 전자석의 N극 쪽(오른쪽 또는 왼쪽)
  const heading = () => (flipped ? 270 : 90);
  const pointed = () => (seen === 90 ? '오른쪽' : '왼쪽');
  const word = (d) => (d === 90 ? '오른쪽 →' : d === 270 ? '← 왼쪽' : '↑ 북쪽');

  function ends(show) {
    poles.forEach((s, i) => { const isN = (i === 1) !== flipped; s[0].visible = show && isN; s[1].visible = show && !isN; });
  }
  function draw() {
    lever.rotation.z = closed ? 0 : 0.72;
    compasses.forEach((c, i) => read(i ? 'right' : 'left', !c.at ? '?' : closed ? word(heading()) : seen != null ? `${word(seen)}` : '↑ 북쪽'));
    el.querySelectorAll('[data-pole]').forEach((b) => { b.hidden = !asking; });
    el.querySelector('[data-act="hold"]').hidden = asking;
    spots.forEach((s, i) => { s.visible = guess != null && !compasses[i].at; });
    el.dataset.v = `${flipped ? 'flip' : 'base'} ${closed ? 'closed' : 'open'} ${compasses.filter((c) => c.at).length} ${asking ? 'ask' : '-'} ${got.size}`;
  }
  const key = () => (flipped ? 1 : 0);
  function say() {
    if (guess == null) return tip('전지의 방향을 바꾸면 전자석의 극은 어떻게 될까요?');
    if (!bothAt()) return tip('나침반 두 개를 전자석 양 끝의 동그라미로 끌어 놓아요.');
    if (closed) return tip('빨간 바늘(N극)이 어디를 가리키는지 봐요.');
    if (asking) return tip(`눌렀을 때 빨간 바늘은 ${pointed()}을 가리켰어요. 오른쪽 끝은 무슨 극일까요?`);
    if (got.size === 2) return tip(`${guess === 'skip' ? '' : guess === '바뀜' ? '예상대로 ' : '예상과 달리 '}전지의 방향을 바꾸면 전자석의 N극과 S극이 서로 바뀌어요.`);
    if (got.has(key())) return tip('이제 「전지 방향 바꾸기」를 눌러요.');
    return tip('스위치를 꾹 눌러요. 3초가 지나면 저절로 열려요.');
  }
  function guide() {
    need(el, null);
    if (guess == null || closed) return hint(null);
    const i = compasses.findIndex((c) => !c.at);
    if (i >= 0) return hint({ from: () => compasses[i].g.position, to: () => v([END[i][0], 0, END[i][1]]), label: '끌어다 놓아요', far: 0.9 });
    if (asking || got.size === 2) return hint(null);
    if (got.has(key())) { need(el, '[data-act="flip"]'); return hint(null); }
    return hint({ from: () => v([SW[0] + 0.5, 0.8, SW[1]]), to: () => v([SW[0] + 0.5, 0.8, SW[1]]), label: '꾹 눌러요' });
  }
  const refresh = () => { draw(); say(); guide(); };

  let held = 0, timer = null;
  stage._cleanups.push(() => clearTimeout(timer));
  function press() {
    if (guess == null || closed) return;
    closed = true; asking = false; held = performance.now(); ends(false);
    refresh(); clearTimeout(timer); timer = setTimeout(() => release(true), 3000);
  }
  function release(auto) {
    if (!closed) return;
    closed = false; clearTimeout(timer);
    const long = auto || performance.now() - held > 500;
    if (bothAt() && long) { seen = heading(); if (!got.has(key())) asking = true; else ends(true); }
    refresh();
    if (auto) tip(asking ? `뜨거워지지 않게 스위치가 열렸어요. 눌렀을 때 빨간 바늘은 ${pointed()}을 가리켰어요. 오른쪽 끝은 무슨 극일까요?` : '뜨거워지지 않게 스위치가 열렸어요.');
  }
  function answer(p) {
    if (!asking) return;
    const right = flipped ? 'S' : 'N';
    if (p !== right) return tip('다시 생각해요. 빨간 바늘이 밀려나면 N극, 끌려오면 S극이에요.');
    asking = false; got.add(key()); ends(true);
    recs = [...recs, [flipped ? '바꾼 방향' : '처음 방향', flipped ? 'N극' : 'S극', flipped ? 'S극' : 'N극']];
    table(recs); opts.onRecord?.(recs); step(got.size === 2 ? 3 : 2); refresh();
  }
  function flip() {
    if (guess == null || closed) return;
    flipped = !flipped; fill(); asking = false; seen = null; ends(got.has(key())); refresh();
  }
  function place(i, at) {
    const c = compasses[i]; c.at = at;
    if (bothAt()) step(got.size === 2 ? 3 : 2); else step(1);
    refresh();
  }
  function reset() {
    lab.clear(); clearTimeout(timer); flipped = false; closed = false; guess = null; seen = null; asking = false; got = new Set(); recs = []; held = 0;
    compasses.forEach((c, i) => { c.g.position.set(START[i][0], 0, START[i][1]); c.at = false; c.a = 0; c.w = 0; c.needle.rotation.y = 0; });
    fill(); ends(false); table(recs); step(0); refresh(); hint(null);
  }

  const tap = tapWatch(), pt = new THREE.Vector3(), grabs = compasses.map((c) => c.grab);
  dragger(el, lab, {
    pick: (ray) => {
      if (guess == null) return null;
      const h = ray.intersectObjects([...grabs, grabS, grabH], false)[0];
      if (!h) return null;
      const i = grabs.indexOf(h.object);
      return i >= 0 ? { kind: 'compass', i, off: new THREE.Vector3() } : { kind: h.object === grabS ? 'switch' : 'battery' };
    },
    down: (h, ray) => {
      if (h.kind === 'switch') return press();
      const p = onFloor(THREE, ray, 0.3, pt); tap.down(p);
      if (h.kind === 'compass' && p) { h.off.subVectors(compasses[h.i].g.position, p); h.off.y = 0; hint(null); }
    },
    move: (h, ray) => {
      if (h.kind === 'switch') return;
      const p = onFloor(THREE, ray, 0.3, pt); if (!p) return; tap.move(p);
      if (h.kind !== 'compass' || !tap.moved) return;
      const c = compasses[h.i]; if (c.at) { c.at = false; asking = false; draw(); say(); }
      c.g.position.set(Math.max(-2.5, Math.min(2.5, p.x + h.off.x)), 0.15, Math.max(0, Math.min(2.2, p.z + h.off.z)));
    },
    up: (h) => {
      if (h.kind === 'switch') return release(false);
      if (h.kind === 'battery') { if (tap.tap) flip(); return; }
      const c = compasses[h.i], [x, z] = END[h.i], near = Math.hypot(c.g.position.x - x, c.g.position.z - z) < 1.0;
      if (near) c.g.position.set(x, 0, z); else c.g.position.y = 0;
      place(h.i, near);
    },
  });

  holdButton(lab, el.querySelector('[data-act="hold"]'), press, () => release(false));
  onActs(lab, el, {
    guess: (b) => { guess = b.dataset.guess; step(1); refresh(); lab.show(); },
    flip: () => { flip(); lab.show(); },
    reset,
  });
  stage._on(el, 'click', (e) => { const b = e.target.closest('button[data-pole]'); if (b) answer(b.dataset.pole); });

  // 바늘은 흔들리다가 멈춘다
  lab.frames.add((dt) => {
    for (const c of compasses) {
      const goal = closed && c.at ? heading() : 0;
      if (reduced()) c.a = goal;
      else {
        const d = ((goal - c.a + 540) % 360) - 180, h = Math.min(dt, 0.05);
        c.w += (d * 90 - c.w * 8) * h; c.a += c.w * h;
      }
      c.needle.rotation.y = -c.a * Math.PI / 180;
    }
  });
  reset();

  const auto = autoRun(el, { say: tip, keep: '[data-guess], [data-pole]', script: async (ctl) => {
    reset();
    try {
      ctl.say('전지의 방향을 바꾸면 전자석의 극은 어떻게 될까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) { guess = 'skip'; step(1); refresh(); }
      await ctl.wait(1200);
      for (let i = 0; i < 2; i++) {
        hint(null);
        const c = compasses[i], a = c.g.position.clone(), b = v([END[i][0], 0, END[i][1]]);
        await ctl.tween(1300, (u) => { c.g.position.lerpVectors(a, b, u); c.g.position.y = Math.sin(Math.PI * u) * 0.4; });
        place(i, true); hint(null);
        await ctl.wait(600);
      }
      for (const k of [0, 1]) {
        if (k === 1) { ctl.say('전지의 방향을 바꿔요.'); await ctl.wait(1500); ctl.click('[data-act="flip"]'); hint(null); need(el, null); }
        await ctl.wait(1800);
        hint(null); need(el, null); press();
        await ctl.wait(2200);
        release(false); hint(null);
        await ctl.until(() => got.has(k), 5000);
        if (!got.has(k)) {
          ctl.say(`빨간 바늘이 ${pointed()}을 가리켰어요. 자동 보기가 「${flipped ? 'S극' : 'N극'}」을 눌러요.`);
          await ctl.wait(3000);
          answer(flipped ? 'S' : 'N');
        }
        hint(null);
        await ctl.wait(1500);
      }
    } finally {
      release(false);
      compasses.forEach((c) => { c.g.position.y = 0; });
      if (guess != null) refresh();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return recs; }, pause() { release(false); }, dispose: lab.dispose };
}
