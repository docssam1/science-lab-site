// 5-1 3단원 「진하기가 다른 황설탕물은 어떻게 다를까요?」
// 황설탕을 1·5·10숟가락 녹인 비커 세 개. 흰 종이를 뒤에 대고 색을 견주고, 저울에 올려 무게를 잰다.
import { autoRun } from './auto-run.js';
import { dragger, onFloor, shadows, proxy, deskMat, clamp } from './lab-mag-common.js';
import { board } from './lab-s42-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

// [이름, 황설탕 숟가락, 색, 색 이름, 무게(g), 물빛, 윗면, 불투명]
const CUPS = [
  ['㉠', 5, '갈색', 169, 0xd69a35, 0xe7b95c, 0.62],
  ['㉡', 10, '짙은 갈색', 178, 0x8a4a10, 0xa9651f, 0.7],
  ['㉢', 1, '옅은 노란색', 162, 0xf1d78f, 0xf8e6b0, 0.55],
];
const X = [-1.85, 0, 1.85], R = 0.74, H = 2.0, LEVEL = 1.5, BZ = -0.45;
const SCALE = [0, 3.05], PAPER_HOME = [0, 0.1], FLAT_Z = 3.6, PAPER_Z = -1.3, TOP = 0.77;

export async function mountSugarShade(el, opts = {}) {
  const lab = await open321(el, {
    name: 'sugar-shade', aria: '황설탕물이 든 비커 세 개와 흰 종이, 전자저울. 흰 종이를 비커 뒤에 대고 색을 견줘요.',
    steps: ['예상하기', '색 견주기', '무게 재기'],
    choices: CUPS.map((c, i) => choice(String(i), `${c[0]} 비커`)).join(''),
    cells: [['weight', '저울의 무게'], ['count', '잰 비커']],
    buttons: AGAIN,
    head: ['비커', '색', '무게', '넣은 황설탕'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const W = await import('../tools/textbook-3d/parts-water.js');
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 6.8, 6.5, { z: 1.2, color: 0xd9b98c });
  // 어두운 칠판 벽: 흰 종이를 대기 전에는 색을 견주기 어렵다
  const wall = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.1, 0.14), P.matte(0x4a3526, { roughness: 0.9 }));
  wall.position.set(0, 1.55, -1.75); wall.receiveShadow = true; world.add(wall);

  const paper = new THREE.Group(); world.add(paper);
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(5.5, 2.55, 0.05), new THREE.MeshBasicMaterial({ color: 0xfffdf6, toneMapped: false }));
  sheet.position.y = 1.28; const stand = new THREE.Group(); stand.add(sheet); paper.add(stand);
  proxy(THREE, stand, 5.6, 2.7, 0.7, 0, 1.3, 0);
  const paperName = plate(lab, paper, '흰 종이', 1.5, 0.44, { x: 0, y: 0.09, z: 0.28 });

  const cups = CUPS.map(([name, spoons, color, grams, c, top, o], i) => {
    const g = new THREE.Group(); g.position.set(X[i], 0, BZ); world.add(g);
    W.beaker(g, 0, 0, 0, { r: R, h: H, marks: false });
    W.pool(g, R - 0.05, 0.07, LEVEL, { color: c, top, opacity: o });
    proxy(THREE, g, 1.65, 2.1, 1.65, 0, 1.0, 0);
    plate(lab, g, name, 0.92, 0.72, { x: 0, y: 0.5, z: R + 0.07, rx: -0.35 });
    return { g, name, spoons, color, grams, i, weighed: false };
  });
  const scaleGroup = new THREE.Group(); world.add(scaleGroup);
  W.scale(scaleGroup, SCALE[0], SCALE[1]);
  const lcd = board(lab, scaleGroup, 1.72, 0.4, (g, w, h, text = '0 g') => {
    g.fillStyle = '#dce8d2'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1f2b1c'; g.font = `900 ${h * 0.86}px Pretendard, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h * 0.55);
  }, { x: SCALE[0], y: 0.34, z: SCALE[1] + 1.405 });
  shadows(world); sheet.castShadow = false;
  stage.setView({ theta: 0, phi: 0.98, frame: [[-2.85, 0, -1.9], [2.85, 2.75, 4.5]] });

  let phase = 'guess', guess = null, order = [], held = null, on = null, papered = false, busy = false;
  const show = (i) => { const t = i == null ? '0\u00a0g' : `${cups[i].grams}\u00a0g`; lcd.set(t); read('weight', t); };
  const report = () => {
    const rows = papered ? cups.map((c) => [c.name, c.color, c.weighed ? `${c.grams} g` : '?', phase === 'done' ? `${c.spoons}숟가락` : '?']) : [];
    lab.rows = rows; table(rows); if (rows.length) opts.onRecord?.(rows);
    read('count', `${order.length}개`); el.dataset.weighed = String(order.length);
  };
  const setPhase = (p) => { phase = p; el.dataset.state = p; scaleGroup.visible = p === 'weigh' || p === 'done' || p === 'wait'; guide(); };
  function guide() {
    hint(null);
    if (phase === 'paper') hint({ from: () => paper.position.clone().add(new THREE.Vector3(0, 0.3, 0)), to: () => new THREE.Vector3(0, 0.6, PAPER_Z), label: '뒤로 끌어다 대요', far: 0.85 });
    else if (phase === 'weigh') {
      const c = cups.find((x) => !x.weighed); if (!c) return;
      hint({ from: () => c.g.position.clone().add(new THREE.Vector3(0, 1.1, 0)), to: () => new THREE.Vector3(SCALE[0], TOP + 0.9, SCALE[1]), label: '저울로 끌어요', far: 0.85 });
    }
  }
  // 눕힌 종이(0)에서 비커 뒤에 세운 종이(1)까지. 가운데에서는 비커보다 높이 든다.
  let slid = 0, grabZ = null;
  const slide = (u) => {
    slid = u;
    stand.rotation.x = -Math.PI / 2 * (1 - u);
    paper.position.set(0, PAPER_HOME[1] * (1 - u) + Math.sin(u * Math.PI) * 2.4, FLAT_Z + (PAPER_Z - FLAT_Z) * u);
    paperName.visible = u < 0.05;
  };
  const back = () => { const from = slid; lab.tween(0.35, (u) => slide(from * (1 - u)), () => guide()); };
  function placed() {
    papered = true;
    const from = slid;
    lab.tween(0.4, (u) => slide(from + (1 - from) * u));
    setPhase('wait'); report();
    tip('흰 종이를 대니 색이 또렷해요. ㉠은 갈색, ㉡은 짙은 갈색, ㉢은 옅은 노란색이에요.');
    lab.tween(1.8, () => {}, () => { step(2); setPhase('weigh'); tip('비커를 하나씩 저울로 끌어 올려 무게를 재요.'); });
  }
  function weigh(c) {
    on = c.i; c.weighed = true; if (!order.includes(c)) order.push(c);
    show(c.i); report();
    const last = order.length >= cups.length;
    tip(`${c.name} 비커는 ${c.grams}\u00a0g이에요. 표에 적었어요.`);
    // 저울 위의 비커가 뒤의 비커를 가리지 않게, 읽을 틈을 준 뒤 제자리로 돌려놓는다
    busy = true;
    lab.tween(1.3, () => {}, () => {
      if (on === c.i) { on = null; show(null); goHome(c); }
      busy = false;
      if (last && phase === 'weigh') finish();
      else if (phase === 'weigh') { tip(`${c.name} 비커는 ${c.grams}\u00a0g이에요. 다른 비커도 재요.`); guide(); }
    });
  }
  function finish() {
    setPhase('done'); report(); el.dataset.state = 'done';
    const ok = guess === '1';
    tip(`색이 가장 짙고 가장 무거운 ㉡\u2060이 가장 진해요. 황설탕을 가장 많이 녹였어요. ${guess === 'skip' ? '' : ok ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }
  const goHome = (c) => { const from = c.g.position.clone(), to = new THREE.Vector3(X[c.i], 0, BZ); lab.tween(0.35, (u) => { c.g.position.lerpVectors(from, to, u); c.g.position.y += Math.sin(u * Math.PI) * 0.9; }); };

  dragger(el, lab, {
    pick: (ray) => {
      if (busy) return null;
      stage.root.updateMatrixWorld(true);
      if (phase === 'paper') {
        const hit = ray.intersectObjects(stand.children.filter((m) => m.isMesh), false)[0];
        return hit ? 'paper' : null;
      }
      if (phase !== 'weigh' && phase !== 'done') return null;
      let best = null;
      for (const c of cups) { const m = c.g.children.find((x) => x.isMesh && !x.visible); const h = ray.intersectObject(m, false)[0]; if (h && (!best || h.distance < best.d)) best = { c, d: h.distance }; }
      return best?.c || null;
    },
    down: (h, ray) => {
      held = h; hint(null);
      if (h === 'paper') { grabZ = onFloor(THREE, ray, 0.5)?.z ?? null; return; }
      if (on === h.i) { on = null; show(null); }
    },
    move: (h, ray) => {
      if (held !== h) return;
      if (h === 'paper') {
        // 끄는 만큼 종이가 비커 위를 넘어 뒤로 간다
        const p = onFloor(THREE, ray, 0.5); if (!p || grabZ == null) return;
        slide(clamp((grabZ - p.z) / 3.2, 0, 1));
        return;
      }
      const p = onFloor(THREE, ray, 1.6); if (!p) return;
      const x = clamp(p.x, -2.5, 2.5), z = clamp(p.z, BZ, 3.6);
      const over = Math.abs(x - SCALE[0]) < 1.6 && Math.abs(z - SCALE[1]) < 1.3;
      h.g.position.set(x, over ? TOP + 0.45 : 1.0, z);
    },
    up: (h) => {
      if (held !== h) return;
      held = null;
      if (h === 'paper') {
        if (slid > 0.55) placed(); else { back(); tip('흰 종이를 비커 뒤까지 끌어요.'); }
        return;
      }
      release(h);
    },
  });
  // 비커를 놓은 자리가 저울 위면 올려 재고, 아니면 제자리로
  function release(h) {
    const x = h.g.position.x, z = h.g.position.z;
    if (Math.abs(x - SCALE[0]) < 1.7 && Math.abs(z - SCALE[1]) < 1.4) {
      const from = h.g.position.clone(), to = new THREE.Vector3(SCALE[0], TOP, SCALE[1] - 0.05);
      lab.tween(0.25, (u) => h.g.position.lerpVectors(from, to, u), () => weigh(h));
    } else { goHome(h); guide(); }
  }

  const choose = (k) => {
    if (papered) return;
    guess = k; step(1); setPhase('paper'); tip('앞에 있는 흰 종이를 비커 뒤로 끌어다 대요.');
  };
  onChoose(lab, el, { guess: choose, again: () => reset() });
  function reset() {
    lab.clear(); guess = null; order = []; held = null; on = null; papered = false; busy = false;
    cups.forEach((c) => { c.weighed = false; c.g.position.set(X[c.i], 0, BZ); });
    grabZ = null; slide(0);
    el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed'));
    step(0); setPhase('guess'); show(null); report();
    tip('황설탕을 가장 많이 녹인 비커는 어느 것일까요? 먼저 골라요.');
  }
  reset();

  // 자동 모드: 흰 종이를 대어 색을 견주고, 비커 세 개의 무게를 잰다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || papered || slid > 0) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      hint(null);
      say('흰 종이를 비커 뒤에 대요.');
      try {
        await tween(1800, (u) => slide(0.95 * u));
        placed();
      } finally { if (!papered && !lab.canvas.classList.contains('mg-dragging')) slide(0); }
      await until(() => phase === 'weigh', 600000);
      say('흰 종이를 대니 색이 또렷해요. ㉠은 갈색, ㉡은 짙은 갈색, ㉢은 옅은 노란색이에요.');
      hint(null); await wait(3000);
      for (const c of cups) {
        hint(null); busy = true;
        say(`${c.name} 비커를 저울에 올려요.`);
        const from = c.g.position.clone(), to = new THREE.Vector3(SCALE[0], TOP + 0.45, SCALE[1]);
        let put = false;
        try {
          await tween(1300, (u) => { c.g.position.lerpVectors(from, to, u); c.g.position.y += Math.sin(u * Math.PI) * 0.8; });
          put = true; busy = false; release(c);
        } finally { if (!put) { busy = false; goHome(c); } }
        await until(() => c.weighed && !busy, 600000);
        hint(null);
        if (phase !== 'done') { say(`${c.name} 비커는 ${c.grams}\u00a0g이에요. 표에 적었어요.`); await wait(2000); }
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    rows: lab.rows,
    at: (what) => lab.screenOf(what === 'paper' ? paper.position.clone().add(new THREE.Vector3(0, 0.1, -1.0))
      : what === 'behind' ? new THREE.Vector3(0, 0.5, PAPER_Z - 0.6)
        : what === 'pan' ? new THREE.Vector3(SCALE[0], TOP + 0.9, SCALE[1])
          : cups[what].g.position.clone().add(new THREE.Vector3(0, 0.9, 0))),
    pause() {},
    dispose: lab.dispose,
  };
}
