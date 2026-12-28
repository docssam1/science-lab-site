// 5-2 2단원 「손은 따뜻함을 정확하게 알까요?」 — 왼손은 얼음물, 오른손은 따뜻한 물에 담갔다가
// 두 손을 미지근한 물에 함께 넣어 느낌을 견준다.
import { open521, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced, choice, onChoose, plate, need, AGAIN, rnd } from './lab-s521-common.js';
import { autoRun } from './auto-run.js';

const AT = [[-1.5, -0.55], [0, 1.6], [1.5, -0.55]], UP = 1.75, DOWN = 0.8, HOME = [[-2.05, 2.3], [2.05, 2.3]], WAIT = 3, TURN = [-0.62, 0.62];
const HAND = ['왼손', '오른손'], FIRST = ['얼음물', '따뜻한 물'], FEEL = ['따뜻해요', '차가워요'];

export async function mountHandTemp(el, opts = {}) {
  const lab = await open521(el, {
    name: 'hand-temp', aria: '얼음물, 미지근한 물, 따뜻한 물이 든 그릇 세 개와 두 손. 손을 끌어 그릇에 담가요.',
    steps: ['예상하기', '따로 담그기', '함께 담그기'],
    choices: choice('same', '두 손이 똑같이 느껴요') + choice('differ', '두 손이 다르게 느껴요'),
    cells: [['l', '왼손 느낌'], ['r', '오른손 느낌']],
    buttons: AGAIN,
    head: ['손', '먼저 담근 물', '미지근한 물에서'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, world, read, tip, table, step, hint } = lab;
  const [S, W] = await Promise.all([import('../tools/textbook-3d/parts-s52-u01.js'), import('../tools/textbook-3d/parts-water.js')]);
  if (!el.isConnected) return {};
  deskMat(lab, world, 7.6, 5.6, { z: 0.9, color: 0xe4d2ae });

  const COLORS = [0x6fc3f0, 0x9fdcd8, 0xf0a877], NAMES = ['얼음물', '미지근한 물', '따뜻한 물'];
  const bowls = AT.map(([x, z], i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); world.add(g);
    P.lathe(g, [[0, 0.05], [0.7, 0.05], [0.96, 0.34], [1.05, 0.9]], lab.clearMat(0xbfe2ef, 0.24, { side: THREE.DoubleSide }));
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.035, 10, 72), lab.clearMat(0x7fb0c5, 0.95)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.9; lab.still(rim, 6); g.add(rim);
    const water = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(0.97, 0.68, 0.6, 48), lab.clearMat(COLORS[i], 0.45)), 2); water.position.y = 0.37; g.add(water);
    const top = lab.still(new THREE.Mesh(new THREE.CircleGeometry(0.97, 48), lab.clearMat(COLORS[i], 0.3)), 3); top.rotation.x = -Math.PI / 2; top.position.y = 0.675; g.add(top);
    plate(lab, g, NAMES[i], 1.85, 0.54, i === 1 ? { x: 0, y: 0.24, z: 1.4, rx: -0.6 } : { x: 0, y: 1.3, z: -1.2, rx: -0.5 });
    return { x, z, g, top };
  });
  for (let k = 0; k < 7; k++) { const a = k * 2.4, r = 0.7 * Math.sqrt(rnd(k + 2)); const c = W.ice(bowls[0].g, r * Math.cos(a), 0.66, r * Math.sin(a), 0.27 + 0.07 * rnd(k), { rot: [rnd(k), rnd(k + 1) * 3, rnd(k + 2)] }); c.traverse((o) => { o.userData.noFrame = true; o.userData.noShadow = true; }); }
  const steam = Array.from({ length: 6 }, () => { const m = lab.still(W.cloud(bowls[2].g, 0, 1.2, 0, 0.8, 0.3, 0xb7c7d2), 9); return m; });

  const hands = [0, 1].map((i) => {
    const g = new THREE.Group(); world.add(g);
    // 손끝이 그릇 쪽(뒤)을 보고, 소매는 아이 쪽
    const turn = new THREE.Group(); turn.rotation.y = TURN[i]; g.add(turn);
    const h = S.hand(turn, 0, 0, 0, { s: 0.92, sleeve: i ? 0xd9822b : 0x2f6b4a, rot: [0, Math.PI, 0], curl: 0.15 });
    if (i === 0) h.scale.x *= -1;
    const grab = proxy(THREE, turn, 1.3, 1.1, 2.6, 0, 0, 0.45);
    const say = KIT.label(FEEL[i], { size: 0.46, color: i ? '#1f63b5' : '#c2452d' }); say.position.set(i ? 0.9 : -0.9, 1.25, 0); say.visible = false; g.add(say);
    return { i, g, grab, say, in: -1 };
  });
  shadows(world);

  let guess = null, phase = 'guess', wait = 0, clock = 0, rows = [];
  const report = () => { lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const home = (h) => { h.g.position.set(HOME[h.i][0], UP, HOME[h.i][1]); h.g.rotation.set(0, 0, 0); h.in = -1; };
  const goal = (h) => (phase === 'mix' ? 1 : h.i ? 2 : 0);
  const spot = (h, b) => new THREE.Vector3(bowls[b].x + (b === 1 ? (h.i ? 0.45 : -0.45) : h.i ? 0.2 : -0.2), DOWN, bowls[b].z + 0.3);
  const guide = () => {
    need(el, null);
    if (phase !== 'first' && phase !== 'mix') { hint(null); return; }
    const h = hands.find((v) => v.in !== goal(v)); if (!h) { hint(null); return; }
    const b = goal(h);
    hint({ from: () => h.g.localToWorld(new THREE.Vector3(0, 0.1, 0.1)), to: () => new THREE.Vector3(bowls[b].x, 1.0, bowls[b].z), label: `${HAND[h.i]}: ${NAMES[b]}로`, far: 0.85 });
  };
  function dip(h, b) {
    h.in = b;
    const from = h.g.position.clone(), to = spot(h, b), over = new THREE.Vector3(to.x, UP, to.z);
    lab.tween(0.25, (u) => { h.g.position.lerpVectors(from, over, u); }, () => {
      lab.tween(0.35, (u) => { h.g.position.lerpVectors(over, to, u); h.g.rotation.x = -0.42 * u; }, () => {
        if (hands.every((v) => v.in === goal(v))) {
          if (phase === 'first') {
            phase = 'soak'; wait = reduced() ? 0.01 : WAIT; hint(null); lab.state('soak');
            tip('두 손을 30초쯤 담그고 있어요. 조금만 기다려요.');
          } else if (phase === 'mix') finish();
        } else {
          tip(phase === 'first' ? `이번에는 ${HAND[1 - h.i]}을 ${NAMES[goal(hands[1 - h.i])]}에 담가요.` : `${HAND[1 - h.i]}도 미지근한 물에 넣어요.`);
          guide();
        }
      });
    });
  }
  function finish() {
    phase = 'done'; lab.state('done'); step(3); hint(null);
    hands.forEach((h) => { h.say.visible = true; });
    read('l', FEEL[0]); read('r', FEEL[1]);
    rows = [['왼손', FIRST[0], '따뜻하게 느껴요'], ['오른손', FIRST[1], '차갑게 느껴요']]; report();
    tip(`같은 물인데 두 손의 느낌이 달라요. 손으로는 온도를 정확히 알 수 없어서 온도계를 써요.${guess === 'differ' ? ' 예상이 맞았어요!' : guess === '—' ? '' : ' 예상과 달랐네요.'}`);
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; wait = 0; rows = [];
    hands.forEach((h) => { home(h); h.say.visible = false; });
    read('l', '?'); read('r', '?'); report(); step(0); need(el, null); hint(null); lab.state('guess');
    tip('왼손은 얼음물, 오른손은 따뜻한 물에 담갔다가, 두 손을 미지근한 물에 함께 넣으면 어떻게 느낄까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (phase !== 'guess' && phase !== 'first' && phase !== 'mix') return null;
      const hit = hands.map((h) => ({ h, d: ray.intersectObject(h.grab)[0]?.distance })).filter((v) => v.d != null && (phase === 'guess' || v.h.in !== goal(v.h))).sort((a, b) => a.d - b.d)[0];
      return hit ? { h: hit.h } : null;
    },
    down: (s, ray) => {
      if (!guess) { tip('먼저 두 손이 어떻게 느낄지 골라요.'); need(el, '.mg-choices .btn'); s.locked = true; return; }
      const g = s.h.g;
      s.from = g.position.clone(); s.tilt = g.rotation.x; g.position.y = UP; g.rotation.x = 0;
      const at = onFloor(THREE, ray, UP, pt); s.off = at ? [g.position.x - at.x, g.position.z - at.z] : [0, 0]; hint(null);
    },
    move: (s, ray) => {
      if (s.locked) return;
      const at = onFloor(THREE, ray, UP, pt); if (!at) return;
      s.h.g.position.set(clamp(at.x + s.off[0], -2.6, 2.6), UP, clamp(at.z + s.off[1], -1, 3));
    },
    up: (s) => {
      if (s.locked) return;
      const h = s.h, p = h.g.position, far = (v) => Math.hypot(p.x - v.x, p.z - v.z - 0.3);
      const b = [0, 1, 2].filter((k) => far(bowls[k]) < 1.25).sort((a, c) => far(bowls[a]) - far(bowls[c]))[0] ?? -1;
      if (b === goal(h)) { dip(h, b); return; }
      const was = h.in; p.copy(s.from); h.g.rotation.x = s.tilt; h.in = was;
      tip(b < 0 ? '손을 그릇 위까지 끌어요.' : `${HAND[h.i]}은 ${NAMES[goal(h)]}에 담가요.`); guide();
    },
  });
  const start = (k) => {
    if (guess) return;
    guess = k; phase = 'first'; step(1); lab.state('first');
    tip('좋아요! 왼손은 얼음물에, 오른손은 따뜻한 물에 끌어다 담가요.'); guide();
  };
  onChoose(lab, el, { guess: start, again: reset });
  lab.frames.add((dt) => {
    clock += dt;
    steam.forEach((m, k) => { const f = (clock * 0.3 + k / steam.length) % 1; m.position.set(Math.sin(k * 2.2 + clock * 0.6) * 0.45, 0.8 + f * 1.1, Math.cos(k * 1.7) * 0.4); m.scale.setScalar(0.5 + f * 0.6); m.material.opacity = 0.34 * (1 - f); });
    if (phase === 'soak') {
      wait -= dt;
      if (wait <= 0) { phase = 'mix'; step(2); lab.state('mix'); tip('이제 두 손을 가운데 미지근한 물에 끌어다 넣어요.'); guide(); }
    }
  });
  stage.fitMargin = 1.0;
  stage.setView({ theta: 0, phi: 0.66, frame: [[-2.75, 0, -1.9], [2.75, 1.9, 3.45]] });
  reset();

  // ── 자동 모드: 손을 놓았을 때와 같은 함수로 그릇에 담근다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      const put = async (h, b) => {
        hint(null); dip(h, b);
        await until(() => h.g.rotation.x < -0.41, 5000);
        hint(null); await wait(1000);
      };
      if (guess || phase !== 'guess') click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await wait(800);
      say('왼손은 얼음물에, 오른손은 따뜻한 물에 담가요.');
      for (const h of hands) await put(h, goal(h));
      await until(() => phase === 'mix', 15000);
      hint(null); await wait(1500);
      say('이제 두 손을 미지근한 물에 함께 넣어요.');
      for (const h of hands) await put(h, 1);
      await until(() => phase === 'done', 5000);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: () => {}, dispose: lab.dispose,
    at: (what, i) => lab.screenOf(what === 'hand' ? hands[i].g.localToWorld(new THREE.Vector3(0, 0.1, 0.1)) : new THREE.Vector3(bowls[i].x, UP, bowls[i].z + 0.3)),
  };
}
