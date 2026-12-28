// 6-2 「전기의 이용」 02 — 전지의 수가 달라지면 전자석의 세기도 달라질까요?
// 전자석을 끌어 클립에 대고, 스위치를 닫고, 위로 들어 붙은 클립을 센다. 전지 1개와 직렬연결한 2개를 견준다.
import { dragger, onWall, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openElec, clipEnd, wireLine, tapWatch } from './lab-s623-common.js';
import { autoRun } from './auto-run.js';

const LOW = 0.38, HIGH = 2.75, NEAR = 0.95, TOTAL = 24, STEP = 0.54;
const AX = -1.5, BX = 1.5, HZ = -1.15, SW = [1.85, 1.25];
// 붙은 클립이 매달리는 줄: [좌우, 앞뒤, 클립 수] — 전지 1개 8개, 2개 15개(교과서 표)
const CHAINS = { 1: [[-0.5, 0.02, 3], [0, 0.2, 3], [0.5, 0, 2]], 2: [[-0.75, 0.02, 4], [-0.26, 0.24, 4], [0.26, -0.06, 4], [0.75, 0.16, 3]] };

export async function mountEmagClips(el, opts = {}) {
  const lab = await openElec(el, {
    name: 'emagclips', aria: '볼트에 에나멜선을 감은 전자석과 클립. 전자석을 위아래로 끌고 스위치를 닫아요.',
    top: '<div class="mg-chips s623-chips" role="group" aria-label="전지 수"><button type="button" data-act="cells" data-n="1" aria-pressed="true">전지 1개</button><button type="button" data-act="cells" data-n="2" aria-pressed="false">전지 2개 (직렬연결)</button></div>',
    steps: ['예상하기', '전지 1개', '전지 2개'],
    choices: ['더 많이 붙어요', '똑같이 붙어요', '더 적게 붙어요'].map((t) => `<button type="button" class="btn" data-guess="${t}">${t}</button>`).join(''),
    cells: [['cells', '전지'], ['switch', '스위치'], ['clips', '붙은 클립']],
    buttons: '<button type="button" class="btn primary" data-act="switch">스위치 닫기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['전지 수', '붙은 클립 수'],
  });
  if (!lab) return {};
  const { THREE, P, U, stage, read, tip, table, step, hint } = lab;
  const root = stage.root, v = (a) => new THREE.Vector3(...a);
  stage.setView({ theta: 0, phi: 1.1, frame: [[-2.9, 0, -1.4], [2.9, 6.0, 1.6]] });
  deskMat(lab, root, 7.4, 4.6);
  const sub = (x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); root.add(g); return g; };

  // 전자석(세워서 손잡이를 잡음)
  const magnet = sub(0, 1.6, 0);
  const em = U.emag(magnet, 0, 1.13, 0, { vertical: true, turns: 30 });
  P.cyl(magnet, 0.24, 0.24, 0.75, P.matte(0xc98a4b), 0, 2.78, 0, 40);
  for (const y of [2.42, 3.16]) P.cyl(magnet, 0.28, 0.28, 0.07, P.paint(0x8a3b2e), 0, y, 0, 40);
  shadows(magnet);
  const grab = proxy(THREE, magnet, 1.3, 3.4, 1.0, 0, 1.6, 0);

  // 전지, 스위치, 전선
  const holderA = sub(), holderB = sub();
  U.holder(holderA, AX, HZ, { n: 1 }); U.holder(holderB, BX, HZ, { n: 1 }); shadows(holderA); shadows(holderB);
  const swG = sub(); const sw = U.knife(swG, SW[0], SW[1], { closed: false }); shadows(swG);
  const lever = swG.children[0].children.find((c) => c.isGroup);
  const grabS = proxy(THREE, root, 2.0, 1.0, 1.1, SW[0], 0.45, SW[1]);
  const clip = (color, at, dir) => { const c = clipEnd(lab, root, color); c.set(v(at), v(dir)); return c; };
  const cAm = clip(U.BLACK, [AX - 1.25, 0.63, HZ], [0.6, -0.3, -0.74]);
  const cPlus = clip(U.RED, [AX + 1.25, 0.63, HZ], [-0.6, -0.3, -0.74]);
  const cSr = clip(U.RED, sw.right, [-0.6, -0.2, -0.77]), cSl = clip(U.BLACK, sw.left, [0.75, -0.2, -0.6]);
  const link = wireLine(lab, root, U.RED, 0.06), wPlus = wireLine(lab, root, U.RED), wTop = wireLine(lab, root, U.COPPER, 0.03), wBot = wireLine(lab, root, U.COPPER, 0.03);
  link.set([[AX + 1.22, 0.64, HZ], [-0.2, 0.95, HZ], [0.2, 0.95, HZ], [BX - 1.22, 0.64, HZ]]);

  const clips = Array.from({ length: TOTAL }, (_, i) => {
    const g = P.clip(root, 0, 0, 0, { s: 0.66, color: 0xaab4bf }); shadows(g);
    const a = i * 2.4, r = 0.95 * Math.sqrt((i + 0.5) / TOTAL);
    const rest = { p: v([Math.cos(a) * r * 1.1, 0.03 + 0.014 * (i % 4), 0.15 + Math.sin(a) * r * 0.75]), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, a * 1.7)) };
    g.position.copy(rest.p); g.quaternion.copy(rest.q);
    return { g, rest, p: rest.p.clone(), q: rest.q.clone() };
  });

  let n, closed, stuck, guess, got, recs, dragging = false;
  const Y = () => magnet.position.y;
  const chainLen = () => Math.max(...CHAINS[n].map((c) => c[2]));
  const lifted = () => stuck && Y() - 0.1 - chainLen() * STEP > 0.05;
  const count = () => CHAINS[n].reduce((s, c) => s + c[2], 0);

  // 클립마다 갈 자리를 정한다. 붙어 있어도 책상에 닿는 것은 누워 있다.
  function aim() {
    let k = 0;
    if (stuck) {
      CHAINS[n].forEach(([dx, dz, len], j) => {
        for (let i = 0; i < len; i++, k++) {
          const c = clips[k], y = Y() - 0.02 - (i + 0.55) * STEP, x = dx * (0.42 + 0.4 * i);
          if (y - 0.36 > 0.02) { c.p.set(x, y, dz); c.q.setFromEuler(new THREE.Euler(0, (i + j) % 2 ? 0.75 : -0.2, Math.atan2(dx * 0.4, STEP), 'ZYX')); }
          else { c.p.set(dx * (1.2 + 0.7 * i), 0.05, dz + 0.25 * (i % 3)); c.q.copy(c.rest.q); }
        }
      });
    }
    for (; k < TOTAL; k++) { clips[k].p.copy(clips[k].rest.p); clips[k].q.copy(clips[k].rest.q); }
  }
  function wire() {
    const a = [magnet.position.x + em.a[0], Y() + em.a[1], em.a[2]], b = [magnet.position.x + em.b[0], Y() + em.b[1], em.b[2]];
    wTop.set([a, [a[0] + 0.5, a[1] + 0.15, a[2] + 0.25], [1.25, Math.max(0.7, a[1] * 0.55), 0.95], cSl.tail()]);
    wBot.set([b, [b[0] - 0.55, Math.max(0.12, b[1] - 0.05), b[2] + 0.1], [-1.9, Math.max(0.08, b[1] * 0.4), -0.1], cAm.tail()]);
  }
  function draw() {
    lever.rotation.z = closed ? 0 : 0.72;
    holderB.visible = link.mesh.visible = n === 2;
    cPlus.set(v([n === 2 ? BX + 1.25 : AX + 1.25, 0.63, HZ]), v([-0.6, -0.3, -0.74]));
    const e = cPlus.tail(), s = cSr.tail();
    wPlus.set(n === 2 ? [e, [3.1, 0.3, -0.9], [3.15, 0.08, 0.5], s] : [e, [0.45, 0.08, -1.5], [2.6, 0.08, -0.7], [2.9, 0.1, 0.6], s]);
    el.querySelectorAll('[data-act="cells"]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.n) === n)));
    el.querySelector('[data-act="switch"]').textContent = closed ? '스위치 열기' : '스위치 닫기';
    read('cells', `${n}개`); read('switch', closed ? '닫음' : '열림');
    wire(); aim();
  }
  function status() {
    read('clips', lifted() ? `${count()}개` : stuck ? '?' : '0개');
    el.dataset.v = `${n} ${closed ? 'closed' : 'open'} ${stuck ? 'stuck' : '-'} ${Y().toFixed(2)} ${got.size}`;
  }

  function say() {
    if (guess == null) return tip('전지를 2개로 늘리면 붙는 클립은 어떻게 될까요?');
    if (got.has(1) && got.has(2)) {
      if (closed) return tip('다 셌으면 스위치를 열어요. 오래 닫으면 뜨거워져요.');
      return tip(`${guess === 'skip' ? '' : guess === '더 많이 붙어요' ? '예상대로 ' : '예상과 달리 '}8개에서 15개로 늘었어요. 전지를 직렬로 더 이으면 전자석이 세져요.`);
    }
    if (got.has(n)) return tip(closed ? '다 셌으면 스위치를 열어요. 오래 닫으면 뜨거워져요.' : `위에서 「전지 ${3 - n}개」를 골라요.`);
    if (stuck) return tip(lifted() ? `클립이 ${count()}개 붙었어요.` : '전자석을 위로 끌어 올려요.');
    if (closed) return tip('전자석을 끌어 내려 클립에 대 봐요.');
    if (Y() > NEAR) return tip('전자석을 끌어 클립에 닿게 내려요.');
    return tip('이제 스위치를 닫아요.');
  }
  function guide() {
    need(el, null);
    if (guess == null || dragging) return hint(null);
    if (got.has(1) && got.has(2) && !closed) return hint(null);
    const move = (y, label) => hint({ from: () => v([0, Y() + 2.75, 0.3]), to: () => v([0, y + 2.75, 0.3]), label, far: 0.9 });
    const press = (label) => hint({ from: () => v([SW[0] + 0.5, 0.8, SW[1]]), to: () => v([SW[0] + 0.5, 0.8, SW[1]]), label });
    if (got.has(n)) { if (closed) return press('눌러서 열어요'); need(el, `[data-n="${3 - n}"]`); return hint(null); }
    if (stuck) return move(HIGH, '위로 끌어요');
    if (Y() > NEAR) return move(LOW, '아래로 끌어요');
    if (!closed) return press('눌러서 닫아요');
    return hint(null);
  }
  function update() {
    if (closed && !stuck && Y() <= NEAR) stuck = true;
    aim(); wire(); status();
    if (guess != null && lifted() && !got.has(n)) {
      got.add(n); recs = [...recs, [`${n}개`, `${count()}개`]]; table(recs); opts.onRecord?.(recs);
      step(got.size === 2 ? 3 : got.has(1) ? 2 : 1); status();
    }
    say();
  }

  const setClosed = (on) => { closed = on; if (!on) stuck = false; draw(); update(); guide(); };
  const setCells = (k) => { if (k === n) return; n = k; closed = false; stuck = false; step(got.size === 2 ? 3 : n === 2 ? 2 : 1); draw(); update(); guide(); };

  // 손잡이 누름 없이 단추로도 올리고 내릴 수 있게: 화살표 키
  const move = (y) => { magnet.position.y = clamp(y, LOW, HIGH); update(); };
  const tap = tapWatch(), pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (guess == null) return null;
      const h = ray.intersectObjects([grabS, grab], false)[0];
      return h ? { kind: h.object === grabS ? 'switch' : 'magnet', off: 0 } : null;
    },
    down: (h, ray) => {
      const p = onWall(THREE, ray, h.kind === 'magnet' ? 0 : SW[1], pt); tap.down(p);
      if (h.kind === 'magnet') { dragging = true; h.off = Y() - (p?.y ?? Y()); hint(null); need(el, null); }
    },
    move: (h, ray) => {
      const p = onWall(THREE, ray, h.kind === 'magnet' ? 0 : SW[1], pt); if (!p) return; tap.move(p);
      if (h.kind === 'magnet') move(p.y + h.off);
    },
    up: (h) => {
      if (h.kind === 'switch') { if (tap.tap) setClosed(!closed); return; }
      dragging = false; update(); guide();
    },
  });
  stage._on(lab.canvas, 'keydown', (e) => { if (guess == null || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return; e.preventDefault(); move(Y() + (e.key === 'ArrowUp' ? 0.3 : -0.3)); guide(); });
  lab.canvas.tabIndex = 0;

  function reset() {
    n = 1; closed = false; stuck = false; guess = null; got = new Set(); recs = []; dragging = false;
    magnet.position.y = 1.7; table(recs); step(0); draw(); status(); say(); hint(null); need(el, null);
    clips.forEach((c) => { c.g.position.copy(c.rest.p); c.g.quaternion.copy(c.rest.q); });
  }
  onActs(lab, el, {
    guess: (b) => { guess = b.dataset.guess; step(1); say(); guide(); lab.show(); },
    switch: () => { if (guess == null) return; setClosed(!closed); lab.show(); },
    cells: (b) => { if (guess == null) return; setCells(Number(b.dataset.n)); lab.show(); },
    reset,
  });

  lab.frames.add((dt) => {
    const k = reduced() ? 1 : 1 - Math.exp(-dt * 16);
    for (const c of clips) { c.g.position.lerp(c.p, k); c.g.quaternion.slerp(c.q, k); }
  });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    const slide = (to, ms) => { const from = Y(); hint(null); need(el, null); return ctl.tween(ms, (u) => move(from + (to - from) * u)); };
    reset();
    try {
      ctl.say('전지를 2개로 늘리면 붙는 클립은 어떻게 될까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) { guess = 'skip'; step(1); say(); }
      for (const k of [1, 2]) {
        if (k === 2) { ctl.say('이번에는 전지 2개를 직렬연결해요.'); await ctl.wait(1500); ctl.click('[data-act="cells"][data-n="2"]'); }
        await ctl.wait(1200);
        ctl.say('전자석을 내려 클립에 대요.');
        await slide(LOW, 1400);
        await ctl.wait(800);
        ctl.click('[data-act="switch"]'); hint(null); need(el, null);
        ctl.say('스위치를 닫았어요. 위로 들어 올려요.');
        await ctl.wait(1200);
        await slide(HIGH, 2000);
        hint(null); need(el, null);
        await ctl.wait(3000);
        ctl.click('[data-act="switch"]'); hint(null); need(el, null);
        await ctl.wait(1500);
      }
    } finally {
      if (guess != null) { say(); guide(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return recs; }, pause() {}, dispose: lab.dispose };
}
