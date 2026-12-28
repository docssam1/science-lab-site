// 6-1 「물체의 운동」 02 — 속력과 교통안전.
// 같은 선에서 브레이크를 눌러, 느린 차와 빠른 차가 멈추기까지 더 간 거리를 견준다.
import { openKit, chip, spots, onActs, shadows } from './lab-s611-kit.js';
import { autoRun } from './auto-run.js';

const START = -2.3, LINE = -0.55, WALK = [1.05, 2.15], SC = 0.42;
const RUN = [
  { name: '느린 차', v: 0.85, d: 0.62, bar: 0x2f8a5b, z: 0.82 },
  { name: '빠른 차', v: 1.6, d: 2.3, bar: 0xc8453a, z: 1.2 },
];

export async function mountS612Brake(el, opts = {}) {
  const lab = await openKit(el, {
    name: 's612-brake', aria: '자동차가 횡단보도를 향해 달려요. 노란 선에서 브레이크를 눌러 멈추는 데 간 거리를 견줘요.',
    steps: ['예상', '느린 차', '빠른 차', '견주기'],
    choices: chip('guess', 'long', '빠른 차가 더 멀리 가요', { cls: 'call' }) + chip('guess', 'same', '둘 다 똑같이 서요', { cls: 'call' }),
    cells: [],
    buttons: '<button type="button" class="btn primary big" data-go="start" hidden>출발!</button><button type="button" class="btn primary big" data-go="brake" hidden>브레이크!</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['자동차', '멈추며 간 거리', '횡단보도에서'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, tip, table, step } = lab;
  const [U2, S4, L] = await Promise.all([import('../tools/textbook-3d/parts-s61-u02.js'), import('../tools/textbook-3d/parts-s42-u04.js'), import('../tools/textbook-3d/parts-land.js')]);
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.84, frame: [[-3.55, 0, -1.6], [2.9, 1.3, 1.7]] });
  stage.fitMargin = 1.0;
  P.box(root, 7.4, 0.1, 4.3, P.matte(0x9fc27a, { roughness: 0.9 }), 0, -0.08, -0.05, 0.04).userData.noFrame = true;
  P.box(root, 7.3, 0.04, 2.3, P.matte(0x8b8d90), 0, 0, 0.35, 0.01);
  for (let i = 0; i < 6; i++) P.box(root, WALK[1] - WALK[0], 0.012, 0.21, P.matte(0xf6f4ee), (WALK[0] + WALK[1]) / 2, 0.028, -0.6 + i * 0.38, 0.004);
  P.box(root, 0.1, 0.016, 2.3, P.paint(0xf0b429), LINE, 0.03, 0.35, 0.004);
  const kid = U2.walker(root, (WALK[0] + WALK[1]) / 2, -1.25); kid.scale.setScalar(0.55); kid.rotation.y = 0;
  L.tree(root, -2.6, 0, -1.55, 0.85);
  const tag = (text, x, y, z, size = 0.3) => { const l = KIT.label(text, { size }); l.position.set(x, y, z); root.add(l); return l; };
  tag('브레이크 선', LINE, 0.2, -1.05); tag('횡단보도', (WALK[0] + WALK[1]) / 2, 0.15, 1.9);

  const holder = P.grp(root, START, 0, 0.1);
  const cars = RUN.map((r) => { const g = P.grp(holder, 0, 0, 0); S4.car(g, 0, 0.03, 0, SC, { color: r.bar }); g.visible = false; shadows(g); return g; });
  const HALF = 1.6 * SC;
  // 멈추며 간 거리 막대
  const bars = RUN.map((r) => { const m = P.box(root, 1, 0.05, 0.16, P.paint(r.bar), LINE, 0.06, r.z, 0.004); m.visible = false; m.userData.noShadow = true; return m; });
  shadows(root);

  const startBtn = el.querySelector('[data-go="start"]'), brakeBtn = el.querySelector('[data-go="brake"]');
  let i = 0, state = 'guess', run = null, guess = '', rows = [];
  const setBar = (k, from, to) => { const b = bars[k]; b.visible = to - from > 0.02; b.scale.x = Math.max(0.02, to - from); b.position.x = (from + to) / 2; };
  const place = (front) => { holder.position.x = front - HALF; el.dataset.front = front.toFixed(2); };
  const paint = () => {
    startBtn.hidden = state !== 'ready';
    brakeBtn.hidden = !(state === 'drive' || state === 'brake');
    brakeBtn.disabled = state === 'brake';
    cars.forEach((g, k) => { g.visible = k === Math.min(i, 1); });
    el.dataset.state = state;
  };
  function ready() {
    state = 'ready'; run = null; place(START); bars[i].visible = false; paint();
  }
  lab.frames.add((dt) => {
    if (!run) return;
    const r = RUN[i];
    if (state === 'drive' || run.wait) {
      run.x += r.v * dt;
      if (run.wait && run.x >= LINE) { run.wait = false; run.from = LINE; run.s = (run.x - LINE) / r.v; state = 'brake'; paint(); }
      else if (!run.wait && run.x > LINE + 0.45) {
        place(run.x); ready(); tip('늦었어요. 앞머리가 노란 선에 닿을 때 눌러요. 다시 「출발!」');
        return;
      }
      if (state !== 'brake') { place(run.x); return; }
    } else run.s += dt;
    // 같은 세기로 속력이 줄어든다
    const T = 2 * r.d / r.v, s = Math.min(run.s, T), x = run.from + r.v * s - r.v * s * s / (2 * T);
    place(x); setBar(i, run.from, x);
    if (run.s >= T) done();
  });
  function start() {
    if (state !== 'ready') return;
    state = 'drive'; run = { x: START, s: 0, from: LINE, wait: false }; lab.show(); paint();
    tip('앞머리가 노란 선에 닿으면 「브레이크!」를 눌러요.');
  }
  function brake() {
    if (state !== 'drive' || !run || run.wait) return;
    if (run.x < LINE - 0.75) { ready(); tip('너무 빨리 눌렀어요. 노란 선에서 눌러요. 다시 「출발!」'); return; }
    if (run.x < LINE) { run.wait = true; brakeBtn.disabled = true; return; }
    run.from = run.x; run.s = 0; state = 'brake'; paint();
  }
  function done() {
    const front = +el.dataset.front, k = i;
    run = null;
    rows[k] = [RUN[k].name, '?', front > WALK[0] ? '안으로 들어갔어요' : '앞에서 섰어요'];
    table(rows); opts.onRecord?.(rows);
    if (k === 0) {
      state = 'next'; paint();
      tip(`${front > WALK[0] ? '느린 차가 횡단보도에 들어갔어요.' : '느린 차는 횡단보도 앞에 섰어요.'} 초록 막대를 잘 봐요.`);
      lab.tween(1.6, () => {}, () => { i = 1; step(2); ready(); tip('이번에는 빠른 차예요. 「출발!」을 누르고 같은 선에서 멈춰요.'); });
      return;
    }
    state = 'end'; paint(); step(3);
    rows[0][1] = '짧아요'; rows[1][1] = '길어요'; table(rows); opts.onRecord?.(rows);
    tip(`속력이 클수록 멈추는 데 더 긴 거리가 필요해요. ${guess === 'long' ? '예상이 맞았어요!' : '빨간 막대와 초록 막대를 견줘 봐요.'}`);
  }
  function pick(b) {
    if (state !== 'guess') return;
    guess = b.dataset.v; step(1); lab.choose(''); ready();
    tip('먼저 느린 차예요. 「출발!」을 눌러요.');
  }
  function reset() {
    lab.clear(); i = 0; state = 'guess'; run = null; guess = ''; rows = [];
    bars.forEach((b) => { b.visible = false; });
    place(START); table([]); step(0); paint();
    lab.choose(chip('guess', 'long', '빠른 차가 더 멀리 가요', { cls: 'call' }) + chip('guess', 'same', '둘 다 똑같이 서요', { cls: 'call' }));
    tip('같은 선에서 브레이크를 밟으면 어떻게 될까요? 골라요.');
  }
  stage._on(brakeBtn, 'pointerdown', (e) => { if (e.button <= 0) brake(); });
  stage._on(brakeBtn, 'keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); brake(); } });
  stage._on(startBtn, 'click', start);
  onActs(lab, el, { guess: pick, reset });
  spots(el, lab, (n) => (n === 'car' ? holder : null));
  reset();
  // 자동 모드: 느린 차와 빠른 차를 같은 선에서 멈춘다
  const auto = autoRun(el, {
    say: tip, keep: '[data-act="guess"]',
    script: async ({ say, wait, until }) => {
      reset();
      say('어느 차가 더 멀리 갈지 눌러서 예상해 봐요.');
      await until(() => state !== 'guess', 3500);
      if (state === 'guess') pick({ dataset: { v: 'skip' } });
      for (let k = 0; k < 2; k++) {
        await until(() => state === 'ready' && i === k, 30000);
        say(k ? '이번에는 빠른 차를 출발시켜요.' : '먼저 느린 차를 출발시켜요.');
        await wait(1500);
        start();
        say('앞머리가 노란 선에 닿을 때 브레이크를 밟아요.');
        await until(() => !run || run.x >= LINE - 0.4, 30000);
        brake();
        await until(() => !run, 30000);
        await wait(2500);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
