// 6-2 「전기의 이용」 01 — 어떻게 이어야 전구에 불이 켜질까요?
// 전선 두 개의 집게 네 개를 끌어 전지의 (+)극·(−)극과 전구의 꼭지·옆 쇠붙이·유리에 물려 본다.
import { dragger, onFloor, proxy, shadows, deskMat } from './lab-mag-common.js';
import { onActs } from './lab-s42-common.js';
import { openElec, clipEnd, wireLine, sagPath } from './lab-s623-common.js';
import { autoRun } from './auto-run.js';

const Y = 0.7, BX = -1.25, BZ = -1.5, S = 1.7, HZ = 1.55;
const T = {
  P: [[[1.24, 0.63, HZ], [-1, 0, 0]], [[1.2, 0.7, HZ + 0.03], [-0.4, -0.25, -0.88]]],
  M: [[[-1.24, 0.63, HZ], [1, 0, 0]], [[-1.2, 0.7, HZ + 0.03], [0.4, -0.25, -0.88]]],
  tip: [[[BX - 0.01, Y, BZ], [1, 0, 0]], [[BX + 0.01, Y + 0.03, BZ + 0.05], [0.55, 0, -0.84]]],
  side: [[[BX + 0.6, Y, BZ + 0.36], [0, 0, -1]], [[BX + 0.6, Y + 0.3, BZ + 0.22], [0, -0.8, -0.6]]],
  glass: [[[BX + 1.82, Y, BZ + 0.68], [0, 0, -1]], [[BX + 2.15, Y, BZ + 0.6], [-0.4, 0, -0.92]]],
};
// 0·1은 빨간 전선, 2·3은 검은 전선의 두 끝. 처음에는 책상에 놓여 있다.
const HOME = [[[2.05, 0.12, 0.6], [1, 0, 0]], [[2.05, 0.12, -0.35], [1, 0, 0]], [[-2.05, 0.12, 0.6], [-1, 0, 0]], [[-2.05, 0.12, -0.35], [-1, 0, 0]]];
const WHERE = { P: '(+)극', M: '(−)극', tip: '꼭지', side: '옆 쇠붙이', glass: '유리' };

const count = (n, v) => n.filter((x) => x === v).length;
const bulbEnds = (n) => n.filter((x) => x === 'tip' || x === 'side' || x === 'glass');

// 전선으로 이어진 곳끼리 묶어 불이 켜지는지, 전지를 바로 이었는지(합선) 알아본다.
export function circuit(n) {
  const up = {}, find = (k) => (up[k] && up[k] !== k ? (up[k] = find(up[k])) : k);
  for (const [a, b] of [[n[0], n[1]], [n[2], n[3]]]) if (a && b) up[find(a)] = find(b);
  const same = (a, b) => find(a) === find(b);
  const short = same('P', 'M');
  const lit = !short && ((same('P', 'tip') && same('M', 'side')) || (same('P', 'side') && same('M', 'tip')));
  return { short, lit };
}

const TASKS = [
  { row: ['(가)', '(+)극·(−)극을 전구의 꼭지·옆 쇠붙이에', '켜져요'], ok: (n) => circuit(n).lit,
    say: '집게 네 개를 끌어 전지 두 극과 전구에 물려 불을 켜요.' },
  { row: ['(나)', '전선 두 개를 모두 (+)극에', '안 켜져요'], ok: (n) => count(n, 'P') === 2 && count(n, 'tip') === 1 && count(n, 'side') === 1,
    say: '이번에는 (−)극에 문 집게를 (+)극으로 옮겨요.' },
  { row: ['(다)', '한 끝이 전구에 닿지 않게', '안 켜져요'], ok: (n) => count(n, 'P') === 1 && count(n, 'M') === 1 && bulbEnds(n).length === 1 && bulbEnds(n)[0] !== 'glass',
    say: '전지 두 극에 하나씩 물리고, 전구 집게 하나는 떼어 책상에 놓아요.' },
  { row: ['(라)', '한 끝을 전구의 유리에', '안 켜져요'], ok: (n) => count(n, 'P') === 1 && count(n, 'M') === 1 && count(n, 'glass') === 1 && bulbEnds(n).length === 2,
    say: '떼어 놓은 집게를 전구의 유리에 대어 봐요.' },
];

export async function mountBulbWire(el, opts = {}) {
  const lab = await openElec(el, {
    name: 'bulbwire', aria: '전지와 꼬마전구, 집게 달린 전선 두 개. 집게를 끌어 전지와 전구에 물려요.',
    steps: ['예상하기', '불 켜기', '바꿔 보기'],
    choices: '<button type="button" class="btn" data-guess="한 극">전선을 한쪽<br>극에만 이어요</button><button type="button" class="btn" data-guess="두 극">전선을 두 극에<br>모두 이어요</button>',
    cells: [['lamp', '전구'], ['done', '알아본 방법']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['', '어떻게 이었나', '전구'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, U, stage, read, tip, table, step, hint } = lab;
  el.querySelector('.lab3d-read').classList.add('s623-two');
  el.querySelector('.mg-table').classList.add('s623-small');
  const root = stage.root, v = (a) => new THREE.Vector3(...a);
  stage.setView({ theta: 0, phi: 0.52, frame: [[-2.65, 0, -2.2], [2.65, 1.5, 2.5]] });
  deskMat(lab, root, 6.8, 5.8);

  const holder = new THREE.Group(); root.add(holder);
  U.holder(holder, 0, HZ, { n: 1 }); shadows(holder);
  P.box(root, 0.34, 0.36, 0.95, P.matte(0xc99a5b), BX + 0.6, 0.17, BZ, 0.04).castShadow = true;
  const lamp = (on) => {
    const g = U.bulb(root, BX, Y, BZ, { on, s: S }); g.rotation.z = -Math.PI / 2; shadows(g);
    if (on) { g.children.filter((o) => o.isMesh && o.material.color?.getHex() === 0xf2a900).forEach((o) => g.remove(o)); g.children.filter((o) => o.isSprite).forEach((o) => { o.material.depthTest = false; o.scale.setScalar(1.6); }); }
    return g;
  };
  const off = lamp(false), on = lamp(true); on.visible = false;
  const rays = new THREE.Group(); root.add(rays); rays.visible = false;
  const amber = new THREE.MeshBasicMaterial({ color: 0xf2a900, toneMapped: false }), cx = BX + 1.06 * S;
  for (let i = 0; i < 8; i++) {
    const a = -1.9 + i * 3.8 / 7, at = (r) => [cx + Math.cos(a) * r, Y, BZ + Math.sin(a) * r];
    P.line(rays, at(0.86), at(1.2), amber, 0.035).userData.noShadow = true;
  }

  const tags = [['(+)극', [1.45, 0.3, HZ + 0.85]], ['(−)극', [-1.45, 0.3, HZ + 0.85]], ['꼭지', [BX - 0.65, 0.9, BZ - 0.45]], ['옆 쇠붙이', [BX + 0.6, 1.0, BZ - 0.85]], ['유리', [BX + 2.45, 0.9, BZ - 0.55]]];
  for (const [text, at] of tags) { const l = KIT.label(text, { size: 0.34 }); l.position.set(...at); root.add(l); }

  const rings = Object.values(T).map(([[at]]) => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.04, 10, 40), new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false, depthTest: false }));
    r.rotation.x = Math.PI / 2; r.position.set(...at); r.visible = false; r.renderOrder = 5; root.add(r); return r;
  });
  const clips = HOME.map((_, i) => clipEnd(lab, root, i < 2 ? U.RED : U.BLACK));
  const grabs = clips.map((c) => proxy(THREE, c.g, 0.95, 0.62, 0.62, -0.3, 0, 0));
  const wires = [wireLine(lab, root, U.RED), wireLine(lab, root, U.BLACK)];

  let nodes, loose, task, guess, recs = [], waiting = false;
  const slotOf = (i) => nodes.slice(0, i).filter((x) => x === nodes[i]).length;
  function place() {
    clips.forEach((c, i) => {
      if (nodes[i]) { const s = T[nodes[i]][Math.min(1, slotOf(i))]; c.set(v(s[0]), v(s[1])); }
      else c.set(v(loose[i][0]), v(loose[i][1]));
    });
    wire();
  }
  function wire() {
    wires[0].set(sagPath(THREE, clips[0], clips[1]));
    wires[1].set(sagPath(THREE, clips[2], clips[3]));
  }
  function show() {
    const { lit } = circuit(nodes);
    on.visible = rays.visible = lit; off.visible = !lit;
    read('lamp', lit ? '켜짐' : '꺼짐'); read('done', `${recs.length} / 4`);
    el.dataset.v = `${nodes.map((n) => n || '-').join(',')} ${lit ? 'on' : 'off'} ${task}`;
  }

  // 손가락 안내: 지금 차례에 끌 집게와 갈 곳
  function guide() {
    if (guess == null || waiting || task >= TASKS.length) return hint(null);
    const go = (i, to, label) => hint({ from: () => clips[i].g.position, to: () => v(to), label, far: 0.9 });
    const free = (pair) => {
      const open = [0, 1, 2, 3].filter((i) => !nodes[i]);
      return open.find((i) => (i < 2) === (pair === 'red')) ?? open[0];
    };
    const want = (node, pair) => { const i = free(pair); return i == null ? hint(null) : go(i, T[node][0][0], `${WHERE[node]}${node === 'glass' ? '로' : '에'} 끌어요`); };
    if (task === 0) {
      if (!count(nodes, 'P')) return want('P', 'red');
      if (!count(nodes, 'M')) return want('M', 'black');
      if (!count(nodes, 'side')) return want('side', 'red');
      if (!count(nodes, 'tip')) return want('tip', 'black');
      return hint(null);
    }
    if (task === 1) {
      const m = nodes.indexOf('M');
      if (m >= 0) return go(m, T.P[1][0], '(+)극으로 끌어요');
      if (count(nodes, 'P') < 2) return want('P', 'black');
      if (!count(nodes, 'side')) return want('side', 'red');
      if (!count(nodes, 'tip')) return want('tip', 'black');
      return hint(null);
    }
    if (count(nodes, 'P') > 1) return go(nodes.lastIndexOf('P'), T.M[0][0], '(−)극으로 끌어요');
    if (!count(nodes, 'P')) return want('P', 'red');
    if (!count(nodes, 'M')) return want('M', 'black');
    if (task === 2) {
      const b = nodes.findIndex((x) => x === 'tip' || x === 'side');
      if (bulbEnds(nodes).length >= 2 && b >= 0) return go(b, [b < 2 ? 2.1 : -2.1, 0.12, -1.0], '떼어 내려놓아요');
      if (!bulbEnds(nodes).length) return want('tip', 'black');
      return hint(null);
    }
    if (count(nodes, 'glass') === 0) return bulbEnds(nodes).length >= 2 ? go(nodes.findIndex((x) => x === 'tip' || x === 'side'), T.glass[0][0], '유리로 끌어요') : want('glass', 'red');
    if (bulbEnds(nodes).length < 2) return want('tip', 'black');
    return hint(null);
  }

  function say() {
    if (guess == null) return tip('어떻게 이어야 불이 켜질까요? 먼저 골라요.');
    if (circuit(nodes).short) return tip('전구 없이 두 극을 바로 이으면 뜨거워져요. 바로 떼어요.');
    if (task >= TASKS.length) return conclude();
    tip(TASKS[task].say);
  }
  function conclude() {
    const lit = recs.filter((r) => r[2] === '켜져요').length;
    tip(`${guess === 'skip' ? '' : guess === '두 극' ? '예상대로 ' : '예상과 달리 '}${recs.length}가지 중 ${lit}가지만 켜졌어요. (+)극 → 전구 → (−)극이 끊기지 않아야 켜져요.`);
  }

  function judge() {
    if (guess == null || waiting || task >= TASKS.length) return;
    if (!TASKS[task].ok(nodes)) return;
    recs = [...recs, TASKS[task].row]; table(recs); read('done', `${recs.length} / 4`); opts.onRecord?.(recs);
    el.querySelector('.mg-table tbody tr:last-child td:last-child')?.classList.add('s623-ok');
    const done = TASKS[task];
    waiting = true; hint(null);
    tip(done.row[2] === '켜져요' ? '불이 켜졌어요! 표에 적었어요.' : '불이 안 켜져요. 표에 적었어요.');
    lab.tween(1.8, () => {}, () => { waiting = false; task += 1; step(task >= TASKS.length ? 3 : task >= 1 ? 2 : 1); say(); guide(); show(); judge(); });
  }

  function reset() {
    lab.clear(); nodes = [null, null, null, null]; loose = HOME.map(([a, d]) => [a.slice(), d.slice()]); task = 0; guess = null; recs = []; waiting = false;
    table(recs); step(0); place(); show(); say(); hint(null);
  }

  const pt = new THREE.Vector3();
  const near = (p) => {
    let best = null, d = 0.56;
    for (const [k, [[at]]] of Object.entries(T)) { const q = Math.hypot(p.x - at[0], p.z - at[2]); if (q < d) { d = q; best = k; } }
    return best;
  };
  dragger(el, lab, {
    pick: (ray) => {
      if (guess == null) return null;
      const h = ray.intersectObjects(grabs, false)[0];
      return h ? { i: grabs.indexOf(h.object), at: null } : null;
    },
    down: (h) => { h.at = clips[h.i].g.position.clone(); hint(null); rings.forEach((r) => { r.visible = true; }); },
    move: (h, ray) => {
      if (!onFloor(THREE, ray, Y, pt)) return;
      pt.x = Math.max(-2.7, Math.min(2.7, pt.x)); pt.z = Math.max(-2.1, Math.min(2.2, pt.z));
      if (h.at.distanceTo(pt) < 0.12 && !h.lifted) return;
      h.lifted = true;
      const to = near(pt);
      if (nodes[h.i] !== to) { nodes[h.i] = to; show(); }
      if (to) { const s = T[to][Math.min(1, nodes.filter((x, k) => x === to && k !== h.i).length)]; clips[h.i].set(v(s[0]), v(s[1])); }
      else { loose[h.i][0] = [pt.x, Y, pt.z]; clips[h.i].set(pt, clips[h.i].dir); }
      wire();
    },
    up: (h) => {
      rings.forEach((r) => { r.visible = false; });
      if (h.lifted && !nodes[h.i]) { const p = clips[h.i].g.position; loose[h.i] = [[p.x, 0.12, p.z], [p.x < 0 ? -1 : 1, 0, 0]]; }
      place(); show(); say(); judge(); if (!waiting) guide();
    },
  });

  onActs(lab, el, {
    guess: (b) => { guess = b.dataset.guess; step(1); say(); guide(); lab.show(); },
    reset,
  });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    let moving = false;
    // 집게 하나를 끌어다 무는(to) 것처럼 옮긴다. to가 없으면 책상(aside)에 내려놓는다.
    const bring = async (i, to, aside) => {
      hint(null); moving = true; nodes[i] = null; show();
      const c = clips[i], p0 = c.g.position.clone(), d0 = c.dir.clone();
      const s = to ? T[to][Math.min(1, count(nodes, to))] : aside, p1 = v(s[0]), d1 = v(s[1]).normalize();
      await ctl.tween(1300, (u) => {
        const p = p0.clone().lerp(p1, u); p.y += Math.sin(Math.PI * u) * 0.8;
        c.set(p, d0.clone().lerp(d1, u).add(v([0, 0.3 * Math.sin(Math.PI * u), 0.01]))); wire();
      });
      moving = false; nodes[i] = to; if (!to) loose[i] = [p1.toArray(), d1.toArray()];
      place(); show(); say(); judge(); hint(null);
      await ctl.wait(500);
    };
    const STEPS = [
      [[0, 'P'], [2, 'M'], [1, 'side'], [3, 'tip']],
      [[2, 'P']],
      [[2, 'M'], [3, null, [[-2.1, 0.12, -1.0], [-1, 0, 0]]]],
      [[3, 'glass']],
    ];
    reset();
    try {
      ctl.say('어떻게 이어야 불이 켜질까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) { guess = 'skip'; step(1); say(); }
      for (let k = 0; k < STEPS.length; k++) {
        say(); hint(null);
        await ctl.wait(1800);
        for (const [i, to, aside] of STEPS[k]) await bring(i, to, aside);
        await ctl.until(() => task > k && !waiting, 30000);
        if (task <= k) return;
        hint(null);
      }
    } finally {
      if (moving) place();
      if (guess != null && !waiting) { show(); say(); guide(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return recs; }, pause() {}, dispose: lab.dispose };
}
