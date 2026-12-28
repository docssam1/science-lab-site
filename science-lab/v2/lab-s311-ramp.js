// 3-1 Ⅰ 힘과 우리 생활 「수레를 똑바로 들어 올릴 때와 빗면으로 끌 때는?」
// 용수철저울의 고리를 잡고 끌어 수레를 올린다. 똑바로 300 g, 가파른 빗면 200 g, 완만한 빗면 100 g.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, shadows, proxy, deskMat, clamp, reduced, drop } from './lab-mag-common.js';
import { fontReady, mover, smooth, screenXY } from './lab-s4212-common.js';
import { addCss311, choice, pressed, needChoice, clearNeed, onClicks } from './lab-s311-common.js';

const H = 1.6, EDGE = 1.2, CART = 0.6;
const WAYS = [
  { id: 'lift', name: '똑바로 들기', g: 300, ang: Math.PI / 2, road: '짧아요' },
  { id: 'steep', name: '가파른 빗면', g: 200, ang: Math.asin(2 / 3), road: '조금 길어요' },
  { id: 'gentle', name: '완만한 빗면', g: 100, ang: Math.asin(1 / 3), road: '가장 길어요' },
];

export async function mountRampPull(el, opts = {}) {
  addCss311();
  const lab = await openMagLab(el, {
    name: 'ramp-pull', aria: '수레에 용수철저울을 걸었어요. 저울 고리를 잡고 끌어 수레를 높은 곳에 올려요.',
    steps: ['예상하기', '올리기', '비교하기'],
    choices: choice('lift', '똑바로 들기') + choice('steep', '가파른 빗면') + choice('gentle', '완만한 빗면'),
    cells: [['way', '올리는 방법'], ['g', '저울 눈금']],
    buttons: WAYS.map((w) => `<button type="button" class="btn s311-third" data-way="${w.id}" aria-pressed="false">${w.id === 'lift' ? '똑바로' : w.id === 'steep' ? '가파르게' : '완만하게'}</button>`).join('') + '<button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['올리는 방법', '저울 눈금', '끌고 간 길'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s311-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [G] = await Promise.all([import('../tools/textbook-3d/parts-s31-u01.js'), fontReady('올릴곳수레똑바로가파른완만한빗면g0123456789')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 7.4, 2.6, { x: -0.35, color: 0xdcc69e });

  // 올릴 곳(단)
  P.box(world, 1.55, H, 1.5, P.matte(0xb98a58, { roughness: 0.7 }), EDGE + 0.775, H / 2, 0, 0.05);
  P.box(world, 1.6, 0.1, 1.54, P.matte(0x8a5f38), EDGE + 0.775, H - 0.04, 0, 0.03);
  const goal = KIT.label('올릴 곳', { size: 0.34 }); goal.position.set(EDGE + 0.8, H * 0.45, 0.8); world.add(goal);
  let slope = null;
  function buildSlope(w) {
    if (slope) drop(slope);
    slope = new THREE.Group(); world.add(slope);
    if (w.id === 'lift') return;
    const run = H / Math.tan(w.ang);
    G.wedge(slope, [[EDGE - run, 0], [EDGE, 0], [EDGE, H]], 1.3, P.matte(w.id === 'steep' ? 0xe3bd80 : 0xecd39a, { roughness: 0.65 }));
    shadows(slope);
  }

  // 수레(가운데 바닥이 원점, 앞이 +x)
  const cart = new THREE.Group(); world.add(cart);
  P.box(cart, CART * 2, 0.14, 0.82, P.paint(0x2f7a56), 0, 0.34, 0, 0.05);
  for (const x of [-0.4, 0.4]) for (const z of [-0.45, 0.45]) G.wheel(cart, x, 0.18, z, 0.18, 0.12);
  G.crate(cart, -0.05, 0.41, 0, 0.66);
  // 용수철저울: 원점 = 수레에 거는 곳, +x 방향으로 당긴다
  const scale = new THREE.Group(); world.add(scale);
  P.line(scale, [0, 0, 0], [0.2, 0, 0], P.metal(0x8b949c), 0.03);
  P.box(scale, 1.0, 0.34, 0.2, P.paint(0xf3bd3a), 0.68, 0, 0, 0.09);
  P.box(scale, 0.82, 0.2, 0.03, P.paint(0xfbf8ee), 0.68, 0, 0.11, 0.01);
  for (let i = 0; i <= 3; i++) P.line(scale, [0.38 + i * 0.2, -0.09, 0.132], [0.38 + i * 0.2, 0.03, 0.132], P.matte(0x26303c), 0.011);
  const mark = P.box(scale, 0.055, 0.24, 0.04, P.paint(0xd2321f), 0.38, 0, 0.15, 0.012);
  const pull = new THREE.Group(); scale.add(pull);
  P.line(pull, [0.75, 0, 0], [1.42, 0, 0], P.metal(0x8b949c), 0.035);
  P.torus(pull, 0.2, 0.055, P.paint(0xd2553f), 1.62, 0, 0);
  shadows(cart); shadows(scale);
  const grab = proxy(THREE, pull, 1.5, 1.1, 1.2, 1.3, 0, 0);
  const grabCart = proxy(THREE, cart, 1.3, 0.9, 1.1, 0, 0.5, 0);
  const num = KIT.label('0 g', { size: 0.46, color: '#a81f12' }); world.add(num);

  let guess = null, way = WAYS[0], s = 0, shown = 0, holding = false, busy = false, over = false;
  const done = new Map();
  const len = () => (way.id === 'lift' ? H + 0.05 : H / Math.sin(way.ang) - CART);
  const startAt = () => (way.id === 'lift' ? new THREE.Vector2(EDGE - 0.8, 0) : new THREE.Vector2(EDGE - H / Math.tan(way.ang) + Math.cos(way.ang) * CART, Math.sin(way.ang) * CART));
  const dir = () => new THREE.Vector2(Math.cos(way.ang), Math.sin(way.ang));
  function pose(x, y, tilt, aim) {
    cart.position.set(x, y, 0); cart.rotation.z = tilt;
    // 저울을 거는 곳: 빗면이면 수레 앞, 똑바로 들 때는 상자 위
    const up = way.id === 'lift' && !over;
    const hx = up ? x : x + Math.cos(tilt) * CART - Math.sin(tilt) * 0.34, hy = up ? y + 1.05 : y + Math.sin(tilt) * CART + Math.cos(tilt) * 0.34;
    scale.position.set(hx, hy, 0); scale.rotation.z = aim;
    num.position.set(hx + Math.cos(aim) * 0.9 - Math.sin(aim) * 0.62 - (up ? 0.3 : 0), hy + Math.sin(aim) * 0.9 + Math.cos(aim) * 0.62, 0.2);
  }
  function place() {
    if (over) return;
    const a = startAt(), d = dir().multiplyScalar(len() * s);
    pose(a.x + d.x, a.y + d.y, way.id === 'lift' ? 0 : way.ang, way.ang);
  }
  function setRead(v) {
    shown = v; const k = v / 100;
    mark.position.x = 0.38 + k * 0.2; pull.position.x = k * 0.1;
    num.visible = v > 0; if (v > 0) KIT.relabel(num, `${Math.round(v / 100) * 100 || 100} g`, { color: '#a81f12' });
  }
  const cells = () => { read('way', way.name); read('g', done.has(way.id) || (holding && shown >= way.g) ? `${way.g} g` : '?'); el.querySelector('[data-read="way"]')?.classList.add('s311-long'); };
  const buttons = () => el.querySelectorAll('[data-way]').forEach((b) => { b.setAttribute('aria-pressed', String(!!guess && b.dataset.way === way.id)); b.disabled = !guess; });
  const nextWay = () => WAYS.find((w) => !done.has(w.id));
  function guide() {
    if (!guess || done.has(way.id)) return hint(null);
    const at = () => { const a = startAt(), d = dir(); return new THREE.Vector3(a.x + d.x * (len() * s + 1.9), a.y + d.y * (len() * s + 1.9) + (way.id === 'lift' ? 1.05 : 0.34), 0); };
    hint({ from: () => pull.localToWorld(new THREE.Vector3(1.62, 0, 0)), to: at, label: way.id === 'lift' ? '고리를 잡고 위로' : '고리를 잡고 끌어요', far: 0.75 });
  }
  function setWay(w, quiet) {
    move.clear(); busy = false; way = w; s = 0; over = false; buildSlope(w); place(); setRead(0); cells(); buttons();
    if (!quiet) { el.dataset.state = 'ready'; tip(done.has(w.id) ? `${w.name}: ${w.g} g. 다시 해 볼 수 있어요.` : `${w.name}! 빨간 고리를 잡고 ${w.id === 'lift' ? '위로 들어요' : '빗면을 따라 끌어요'}.`); guide(); }
  }
  function arrive() {
    busy = true; holding = false; over = false; hint(null);
    done.set(way.id, way.g);
    const rows = WAYS.filter((w) => done.has(w.id)).map((w) => [w.name, `${w.g} g`, w.road]);
    lab.rows = rows; table(rows); opts.onRecord?.(rows); cells();
    const fx = cart.position.x, fy = cart.position.y, ft = cart.rotation.z, w = way;
    move.add(0.6, (u) => {
      const k = smooth(u); over = true;
      pose(fx + (EDGE + 0.75 - fx) * k, fy + (H - fy) * k + 0.25 * Math.sin(Math.PI * u), ft * (1 - k), w.ang * (1 - k));
    }, () => {
      busy = false; setRead(0); scale.visible = false;
      if (done.size === 3) {
        step(3); el.dataset.state = 'all';
        tip(`빗면이 완만할수록 힘이 적게 들어요. 대신 길이 길어요.${guess === 'skip' ? '' : guess === 'gentle' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);   // 'skip': 자동 모드에서 예상을 안 누름
      } else {
        const n = nextWay(); el.dataset.state = 'up';
        tip(`${w.name}: ${w.g} g! 이번엔 「${n.id === 'lift' ? '똑바로' : n.id === 'steep' ? '가파르게' : '완만하게'}」를 눌러요.`);
        el.querySelector(`[data-way="${n.id}"]`)?.classList.add('mg-need');
      }
    });
  }
  function reset() {
    move.clear(); busy = false; holding = false; guess = null; pressed(el, null); done.clear(); lab.rows = []; table([]); clearNeed(el);
    scale.visible = true; setWay(WAYS[0], true); step(0); hint(null); el.dataset.state = 'guess';
    tip('힘이 가장 적게 드는 방법은 무엇일까요?');
  }

  function begin(v) { guess = v; pressed(el, guess); clearNeed(el); step(1); setWay(WAYS[0]); }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (scale.visible && ray.intersectObjects([grab, grabCart]).length ? {} : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 힘이 가장 적게 들 것 같은 방법을 골라요.'); needChoice(el); h.locked = true; return; }
      if (busy || over) { h.locked = true; return; }
      move.clear(); holding = true; hint(null);
      const p = onWall(THREE, ray, 0, pt), d = dir(); h.from = p ? p.x * d.x + p.y * d.y : 0; h.s = s;
      setRead(way.g); cells(); tip('저울 눈금을 보면서 끝까지 끌어요.');
    },
    move: (h, ray) => {
      if (h.locked || !holding) return;
      const p = onWall(THREE, ray, 0, pt); if (!p) return;
      const d = dir(); s = clamp(h.s + (p.x * d.x + p.y * d.y - h.from) / len(), 0, 1); place();
      if (s >= 1) { h.locked = true; arrive(); }
    },
    up: (h) => {
      if (h.locked) return;
      holding = false; setRead(0); cells();
      if (s > 0.02) {
        const from = s; tip('손을 놓으면 수레가 도로 내려가요. 끝까지 끌어요.');
        move.add(0.45, (u) => { s = from * (1 - smooth(u)); place(); }, () => guide());
      } else { tip('고리를 잡은 채 끝까지 끌어요.'); guide(); }
    },
  });
  onClicks(el, stage, (b) => {
    if (b.dataset.guess && !guess) begin(b.dataset.guess);
    else if (b.dataset.way && guess) { clearNeed(el); scale.visible = true; if (done.size < 3) step(1); setWay(WAYS.find((w) => w.id === b.dataset.way)); }
    else if (b.dataset.act === 'again') reset();
  });
  stage.update = (dt, t, raw) => { move.tick(Math.min(raw ?? dt, 0.1)); };
  stage.setView({ theta: 0, phi: 1.28, frame: [[-3.55, 0, -0.7], [2.75, 3.75, 0.9]] });
  reset();
  // 자동 모드: 똑바로 → 가파르게 → 완만하게 차례로 저울 고리를 끝까지 끈다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      reset();
      say('힘이 가장 적게 드는 방법은 무엇일까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) begin('skip');
      for (const w of WAYS) {
        click(`[data-way="${w.id}"]`); hint(null);
        await wait(900);
        try {
          holding = true; setRead(w.g); cells();
          say(`${w.name}! 저울 눈금을 봐요.`);
          await wait(900);
          await tween(1800, (u) => { s = u; place(); });
          arrive();
        } finally { if (holding) { holding = false; s = 0; place(); setRead(0); cells(); } }
        await until(() => !busy, 6e5);
        if (done.size < 3) { clearNeed(el); say(`${w.name}: 저울 눈금은 ${w.g} g, 끌고 간 길은 ${w.road}.`); }
        await wait(2400);
      }
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i = 0) => {
      stage.root.updateMatrixWorld(true);
      if (what === 'ring') return screenXY(lab, pull.localToWorld(new THREE.Vector3(1.62, 0, 0)));
      const d = dir(), p = pull.localToWorld(new THREE.Vector3(1.62, 0, 0)); p.x += d.x * i; p.y += d.y * i; return screenXY(lab, p);
    },
  };
}
