// 3-1 Ⅰ 힘과 우리 생활 「빈 수레와 짐을 실은 수레를 밀면 어떨까요?」
// 수레를 누른 채 끌면 힘 화살표가 한 칸씩 늘어난다. 빈 수레는 2칸, 짐 실은 수레는 5칸에서 움직이거나 멈춘다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { fontReady, mover, smooth, screenXY } from './lab-s4212-common.js';
import { addCss311, choice, pressed, needChoice, clearNeed, onClicks } from './lab-s311-common.js';

const CARTS = [
  { id: 'load', name: '짐 실은 수레', load: 4, z: -1.9, need: 5, color: 0x3f6f9a, top: 3.05 },
  { id: 'empty', name: '빈 수레', load: 0, z: 1.75, need: 2, color: 0x2f7a56, top: 1.65 },
];
const START = -1.75, END = 1.75, UNIT = 0.4;

export async function mountPushCart(el, opts = {}) {
  addCss311();
  const lab = await openMagLab(el, {
    name: 'push-cart', aria: '빈 수레와 상자를 실은 수레. 수레를 누른 채 옆으로 끌면 힘 화살표가 늘어나요.',
    steps: ['예상하기', '밀어 보기', '멈춰 보기'],
    choices: choice('empty', '빈 수레') + choice('load', '짐 실은 수레'),
    cells: [['empty', '빈 수레에 든 힘'], ['load', '짐 실은 수레에 든 힘']],
    buttons: '<button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['수레', '움직일 때', '멈출 때'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [G] = await Promise.all([import('../tools/textbook-3d/parts-s31-u01.js'), fontReady('빈수레짐실은힘칸')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 8.4, 6.8, { color: 0xdcc69e });

  // 길: 두 줄. 굴러가는 느낌은 바닥 무늬를 뒤로 흘려서 보인다.
  const lanes = CARTS.map((c) => {
    const road = new THREE.Mesh(KIT.roundedBoxGeometry(7.6, 0.08, 1.9, 0.03, 2), P.matte(0x8e969f, { roughness: 0.9 }));
    road.position.set(0, -0.015, c.z); road.receiveShadow = true; world.add(road);
    const stripes = Array.from({ length: 8 }, () => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.1), P.matte(0xf4f1e6)); s.position.set(0, 0.032, c.z + 0.82); world.add(s); return s;
    });
    return { stripes, off: 0 };
  });
  const drawStripes = (l) => l.stripes.forEach((s, i) => { s.position.x = ((((i * 0.95 - l.off) % 7.6) + 7.6) % 7.6) - 3.6; });
  lanes.forEach(drawStripes);

  const carts = CARTS.map((c, i) => {
    const g = new THREE.Group(); world.add(g);
    G.cart(g, 0, 0, { load: c.load, c: c.color }); shadows(g);
    g.position.set(START, 0.025, c.z);
    const grab = proxy(THREE, g, 2.8, c.top, 1.5, -0.1, c.top / 2 + 0.1, 0);
    const tag = KIT.label(c.name, { size: 0.34 }); world.add(tag);
    // 힘 화살표: 칸 다섯 개와 뾰족한 끝
    const arrow = new THREE.Group(); world.add(arrow); arrow.visible = false;
    const mat = new THREE.MeshBasicMaterial({ color: 0xf07a1a, toneMapped: false });
    const blocks = Array.from({ length: 5 }, (_, k) => { const b = new THREE.Mesh(KIT.roundedBoxGeometry(UNIT - 0.06, 0.26, 0.14, 0.04, 2), mat); b.position.x = k * UNIT + UNIT / 2; arrow.add(b); return b; });
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.34, 3), mat); head.rotation.z = -Math.PI / 2; arrow.add(head);
    const num = KIT.label('힘 1칸', { size: 0.36, color: '#a64b00' }); num.visible = false; world.add(num);
    return { ...c, i, g, grab, tag, arrow, blocks, head, num, x: START, rolling: false, moved: false, stopped: false, force: 0, dir: 1 };
  });

  let guess = null, phase = 'guess', clock = 0, busy = false, gen = 0;
  const show = (c) => {
    c.g.position.x = c.x; c.tag.position.set(c.x, c.top + 0.3, c.z);
    c.arrow.visible = c.num.visible = c.force > 0;
    if (!c.force) return;
    const from = c.x - c.dir * 1.05;
    c.arrow.position.set(from, c.top + 1.0, c.z); c.arrow.rotation.y = c.dir > 0 ? 0 : Math.PI;
    c.blocks.forEach((b, k) => { b.visible = k < c.force; });
    c.head.position.x = c.force * UNIT + 0.14;
    KIT.relabel(c.num, `힘 ${c.force}칸`, { color: '#a64b00' });
    c.num.position.set(from + c.dir * (c.force * UNIT + 1.15), c.top + 1.0, c.z);
  };
  const rows = () => CARTS.slice().reverse().map((c) => { const k = carts.find((x) => x.id === c.id); return [c.name, k.moved ? `힘 ${c.need}칸` : '', k.stopped ? `힘 ${c.need}칸` : '']; }).filter((r) => r[1] || r[2]);
  const save = () => { lab.rows = rows(); table(lab.rows); opts.onRecord?.(lab.rows); };
  const cells = () => carts.forEach((c) => read(c.id, (phase === 'stop' || phase === 'done' ? c.stopped : c.moved) ? `${c.need}칸` : '?'));
  const waiting = () => (phase === 'push' ? carts.filter((c) => !c.moved) : phase === 'stop' ? carts.filter((c) => !c.stopped) : []);

  function guide() {
    const c = waiting().find((x) => x.id === 'empty') || waiting()[0];
    if (!c) return hint(null);
    const d = phase === 'push' ? 1 : -1;
    hint({ from: () => new THREE.Vector3(c.x, c.top * 0.5, c.z), to: () => new THREE.Vector3(c.x + d * 2.2, c.top * 0.5, c.z), label: phase === 'push' ? '누른 채 오른쪽으로' : '누른 채 왼쪽으로', far: 0.8 });
  }
  function startStop() {
    phase = 'stop'; step(2); el.dataset.state = 'stop';
    carts.forEach((c) => { c.x = 0; c.rolling = true; c.dir = -1; c.force = 0; show(c); });
    cells(); tip('이번엔 수레가 굴러가요! 잡고 왼쪽으로 끌어 멈춰요.'); guide();
  }
  // 힘이 모자라지 않으면 움직이거나 멈춘다
  function go(c) {
    busy = true; hint(null); c.force = c.need; show(c);
    if (phase === 'push') {
      tip(`움직였어요! ${c.name}는 힘 ${c.need}칸이 들었어요.`);
      move.add(1.1, (u) => { c.x = START + (END - START) * u * u; show(c); }, () => {
        c.moved = true; c.force = 0; show(c); busy = false; save(); cells();
        if (carts.every((x) => x.moved)) { const at = gen; move.add(1.4, () => {}, () => { if (at === gen) startStop(); }); }
        else { tip(`${c.name}는 힘 ${c.need}칸. 다른 수레도 밀어 봐요.`); guide(); }
      });
    } else {
      tip(`멈췄어요! ${c.name}는 힘 ${c.need}칸이 들었어요.`);
      c.rolling = false; c.stopped = true;
      move.add(0.7, (u) => { lanes[c.i].off += 0.02 * (1 - u); drawStripes(lanes[c.i]); }, () => {
        c.force = 0; show(c); busy = false; save(); cells();
        if (carts.every((x) => x.stopped)) finish(); else { tip(`${c.name}는 힘 ${c.need}칸. 다른 수레도 멈춰 봐요.`); guide(); }
      });
    }
  }
  function finish() {
    phase = 'done'; step(3); el.dataset.state = 'all'; hint(null);
    tip(`무거운 수레는 움직일 때도 멈출 때도 힘이 더 들어요.${guess === 'skip' ? '' : guess === 'load' ? ' 내 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);   // 'skip': 자동 모드에서 예상을 안 누름
  }
  function reset() {
    gen++; move.clear(); busy = false; guess = null; phase = 'guess'; pressed(el, null);
    carts.forEach((c) => { c.x = START; c.dir = 1; c.force = 0; c.moved = false; c.stopped = false; c.rolling = false; show(c); });
    lab.rows = []; table([]); cells(); step(0); hint(null); el.dataset.state = 'guess';
    tip('어느 수레를 밀 때 힘이 더 들까요?');
  }

  function begin(v) {
    guess = v; pressed(el, guess); clearNeed(el); phase = 'push'; step(1); el.dataset.state = 'push';
    tip('수레를 누른 채 오른쪽으로 끌어 밀어요.'); guide();
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => { const hit = ray.intersectObjects(carts.map((c) => c.grab))[0]; return hit ? { c: carts.find((c) => c.grab === hit.object) } : null; },
    down: (h, ray) => {
      if (phase === 'guess') { tip('먼저 힘이 더 드는 수레를 골라요.'); needChoice(el); h.locked = true; return; }
      if (busy || !waiting().includes(h.c)) { h.locked = true; return; }
      hint(null); h.c.dir = phase === 'push' ? 1 : -1;
      const p = onWall(THREE, ray, h.c.z, pt); h.x0 = p ? p.x : h.c.x;
    },
    move: (h, ray) => {
      if (h.locked || busy) return;
      const c = h.c, p = onWall(THREE, ray, c.z, pt); if (!p) return;
      const f = clamp(Math.floor(((p.x - h.x0) * c.dir) / UNIT), 0, c.need);
      if (f === c.force) return;
      c.force = f; show(c);
      if (f >= c.need) { h.locked = true; go(c); return; }
      tip(f ? `힘 ${f}칸. ${phase === 'push' ? '아직 안 움직여요' : '아직 안 멈춰요'}. 더 끌어요!` : (phase === 'push' ? '오른쪽으로 끌어요.' : '왼쪽으로 끌어요.'));
    },
    up: (h) => {
      if (h.locked || busy) return;
      h.c.force = 0; show(h.c); guide();
    },
  });
  onClicks(el, stage, (b) => {
    if (b.dataset.guess && phase === 'guess') begin(b.dataset.guess);
    else if (b.dataset.act === 'again') reset();
  });
  stage.update = (dt, t, raw) => {
    const d = Math.min(raw ?? dt, 0.1); move.tick(d); clock += d;
    carts.forEach((c) => {
      if (!c.rolling) { c.g.position.y = 0.025; return; }
      if (reduced()) return;
      lanes[c.i].off += d * 1.5; drawStripes(lanes[c.i]); c.g.position.y = 0.025 + 0.012 * Math.abs(Math.sin(clock * 11 + c.i));
    });
  };
  stage.setView({ theta: 0, phi: 0.8, frame: [[-3.1, 0, -2.5], [3.1, 4.1, 2.7]] });
  reset();
  // 자동 모드: 두 수레를 차례로 밀고, 굴러가는 두 수레를 차례로 멈춘다. 힘은 손으로 끌 때처럼 한 칸씩 늘린다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until }) => {
      reset();
      say('어느 수레를 밀 때 힘이 더 들까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) begin('skip');
      for (const now of ['push', 'stop']) {
        await until(() => phase === now && !busy, 6e5);
        await wait(900);
        for (const id of ['empty', 'load']) {
          const c = carts.find((x) => x.id === id);
          if (!waiting().includes(c)) continue;
          hint(null); c.dir = now === 'push' ? 1 : -1;
          try {
            for (let force = 1; force < c.need; force++) {
              c.force = force; show(c); say(`${c.name}: 힘 ${force}칸. ${now === 'push' ? '아직 안 움직여요.' : '아직 안 멈춰요.'}`);
              await wait(550);
            }
            go(c);
          } finally { if (!busy) { c.force = 0; show(c); } }
          await until(() => !busy, 6e5);
          if (waiting().length) { hint(null); say(`${c.name}는 힘 ${c.need}칸이 들었어요.`); }
          await wait(2200);
        }
      }
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i = 0) => { const c = carts.find((x) => x.id === what); return screenXY(lab, new THREE.Vector3(c.x + i, c.top * 0.5, c.z)); },
  };
}
