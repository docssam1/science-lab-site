// 6-1 「물체의 운동」 02 — 종이 자동차의 속력 재기.
// 차를 고르고 부채질을 한 뒤, 출발선과 도착선에서 초시계를 눌러 세 번 재고 가운데 값으로 속력을 구한다.
import { openKit, chip, spots, onActs, shadows } from './lab-s611-kit.js';
import { board } from './lab-s42-common.js';
import { autoRun } from './auto-run.js';

const CAR = [
  { k: 'red', name: '빨간 차', c: 0xc8453a, t: [6.1, 6.0, 5.8] },
  { k: 'green', name: '초록 차', c: 0x2f8a5b, t: [5.2, 4.8, 5.0] },
  { k: 'yellow', name: '노란 차', c: 0xe0a82e, t: [7.9, 7.5, 7.4] },
];
const S = -1.05, F = 2.45, SC = 1.0, HALF = 0.9 * SC, READY = S - 0.45;

export async function mountS612Car(el, opts = {}) {
  const carChips = CAR.map((c, i) => chip('car', i, c.name, { cls: 'q call' })).join('');
  const lab = await openKit(el, {
    name: 's612-car', aria: '3 m 길이의 달리기 길 위의 종이 자동차와 부채, 초시계. 부채질하고 출발선과 도착선에서 초시계를 눌러요.',
    steps: ['차 고르기', '세 번 재기', '가운데 값'],
    choices: carChips,
    cells: [['w', '초시계'], ['n', '잰 횟수']],
    buttons: '<button type="button" class="btn primary big" data-go="fan" hidden>부채질하기</button><button type="button" class="btn primary big" data-go="watch" hidden>출발선에서 누르기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['자동차', '1회', '2회', '3회', '가운데 값', '속력'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const U2 = await import('../tools/textbook-3d/parts-s61-u02.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.92, frame: [[-3.2, 0, -1.55], [3.05, 1.65, 1.35]] });
  stage.fitMargin = 1.0;
  P.box(root, 6.5, 0.12, 4.4, P.matte(0xd9c4a0, { roughness: 0.85 }), 0, -0.07, -0.1, 0.05).userData.noFrame = true;
  P.box(root, 6.1, 0.03, 1.5, P.matte(0xf1e7d0), 0, 0.01, 0, 0.006);
  for (const [x, c] of [[S, 0xc8453a], [F, 0x2a3646]]) P.box(root, 0.09, 0.02, 1.5, P.paint(c), x, 0.035, 0, 0.004);
  P.box(root, F - S, 0.015, 0.09, P.paint(0xf0c23c), (S + F) / 2, 0.035, 0.92, 0.004);
  for (let i = 0; i <= 3; i++) { const x = S + (F - S) * i / 3; P.box(root, 0.04, 0.02, 0.3, P.matte(0x2a3646), x, 0.04, 0.92, 0.003); }
  const tag = (text, x, y, z, size = 0.32) => { const l = KIT.label(text, { size }); l.position.set(x, y, z); root.add(l); return l; };
  tag('출발선', S, 0.1, 1.45); tag('도착선', F, 0.1, 1.45); tag('3 m', (S + F) / 2, 0.1, 1.45);

  // 종이 자동차 세 대 중 고른 것만 보인다
  const holder = P.grp(root, READY - HALF, 0, 0);
  const cars = CAR.map((c) => { const g = U2.paperCar(holder, 0, 0, { c: c.c }); g.scale.setScalar(SC); g.visible = false; shadows(g); return g; });
  // 부채
  const fan = P.grp(root, -2.82, 0.8, 0.05); fan.rotation.y = -0.75;
  const face = P.cyl(fan, 0.55, 0.55, 0.05, P.paint(0x2f6fc4), 0, 0.35, 0); face.rotation.z = Math.PI / 2;
  for (let i = -3; i <= 3; i++) P.line(fan, [0.035, -0.15, 0], [0.035, 0.35 + 0.5 * Math.cos(i * 0.42), 0.5 * Math.sin(i * 0.42)], P.paint(0xf6f4ee), 0.014);
  P.cyl(fan, 0.06, 0.06, 0.62, P.matte(0xb47f45), 0, -0.4, 0);
  const wind = [-0.35, 0, 0.35].map((dz) => { const w = P.box(root, 0.55, 0.035, 0.035, new THREE.MeshBasicMaterial({ color: 0x7fc2e6, transparent: true, opacity: 0.85 }), -2.3, 0.75 + dz * 0.5, dz, 0.01); w.visible = false; w.userData.noShadow = true; w.userData.noFrame = true; return w; });
  U2.stopwatch(root, 1.95, 0.68, -1.25, 0.72);
  const clock = board(lab, root, 2.2, 0.82, (g, w, h, text = '0.0') => {
    g.fillStyle = '#1b2340'; g.beginPath(); g.roundRect(0, 0, w, h, h * 0.2); g.fill();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.56}px Pretendard, sans-serif`; g.fillText(`${text}초`, w / 2, h * 0.54);
  }, { x: 0.1, y: 0.72, z: -1.25, px: 320 });
  shadows(root);

  const fanBtn = el.querySelector('[data-go="fan"]'), watchBtn = el.querySelector('[data-go="watch"]');
  let car = -1, state = 'idle', t = 0, fanT = 9, pressAt = 0, shown = 0, rows = new Map();
  let trials = [];
  const data = () => [...rows.values()];
  const speedText = (m) => { const v = 3 / m, r = Math.round(v * 10) / 10; return `${Math.abs(v - r) > 0.005 ? '약 ' : ''}${r.toFixed(1)}\u00a0m/s`; };
  const median = (a) => [...a].sort((x, y) => x - y)[1];
  const paint = () => {
    cars.forEach((g, i) => { g.visible = i === car; });
    fanBtn.hidden = state !== 'ready';
    watchBtn.hidden = !(state === 'run' || state === 'timing' || state === 'late');
    watchBtn.textContent = state === 'timing' ? '도착선에서 누르기' : '출발선에서 누르기';
    watchBtn.disabled = state === 'late';
    read('n', car < 0 ? '?' : `${trials.length} / 3`);
    el.dataset.state = state;
  };
  const show = (v) => { shown = v; clock.set(v.toFixed(1)); read('w', `${v.toFixed(1)}초`); };
  // 달리기: 뒤에서 점점 빨라져 출발선에 닿고, 3 m는 같은 빠르기
  let run = null;
  const frontAt = (s) => {
    const { T, ramp } = run, v = (F - S) / T;
    if (s < ramp) return READY + (S - READY) * (s / ramp) ** 2;
    if (s < ramp + T) return S + v * (s - ramp);
    const q = Math.min(1, (s - ramp - T) / 0.9);
    return F + 0.45 * (2 * q - q * q);
  };
  lab.frames.add((dt) => {
    if (fanT < 1.1) {
      fanT += dt; fan.rotation.z = Math.sin(fanT * 16) * 0.45 * (1 - fanT / 1.1);
      wind.forEach((w, i) => { w.visible = fanT < 1; w.position.x = -2.55 + ((fanT * 1.8 + i * 0.17) % 0.6); });
    }
    if (!run) return;
    t += dt;
    holder.position.x = frontAt(t) - HALF;
    el.dataset.t = (t - run.ramp).toFixed(2);
    if (state === 'timing') show(t - pressAt);
    if (t > run.ramp + run.T + 0.9) {
      const s = state; run = null; el.dataset.busy = '';
      if (s === 'run') fail('출발선에 닿을 때 초시계를 눌러야 해요. 다시 부채질해요.');
      else if (s === 'timing') fail('도착선에 닿을 때 다시 눌러야 해요. 다시 부채질해요.');
    }
  });
  function ready() {
    state = 'ready'; run = null; t = 0; holder.position.x = READY - HALF; show(0); paint(); el.dataset.busy = '';
  }
  function fail(msg) { ready(); state = 'ready'; paint(); tip(msg); }
  function fanOn() {
    if (state !== 'ready') return;
    const T = CAR[car].t[trials.length];
    run = { T, ramp: 2 * (S - READY) * T / (F - S) }; t = 0; fanT = 0; state = 'run'; hint(null); lab.show(); paint();
    tip('앞머리가 빨간 출발선에 닿으면 초시계를 눌러요!');
  }
  function press() {
    if (!run) return;
    if (state === 'run') {
      if (Math.abs(t - run.ramp) > 0.8) { fail(t < run.ramp ? '아직 출발선 앞이에요. 닿을 때 눌러요. 다시 해 봐요.' : '조금 늦었어요. 출발선에 닿을 때 눌러요. 다시 해 봐요.'); return; }
      pressAt = t; state = 'timing'; paint(); tip('좋아요! 앞머리가 도착선에 닿으면 한 번 더 눌러요.'); return;
    }
    if (state !== 'timing') return;
    // 제때 눌렀으면 교과서 표의 시간으로 적는다
    const m = run.T;
    if (Math.abs(t - pressAt - m) > 0.6) { state = 'late'; run = null; fail('도착선에 닿는 순간에 눌러야 해요. 다시 해 봐요.'); return; }
    state = 'got'; show(m); trials.push(m);
    const r = rows.get(CAR[car].k) || [CAR[car].name, '?', '?', '?', '?', '?'];
    r[trials.length] = `${m.toFixed(1)}초`; rows.set(CAR[car].k, r); table(data()); opts.onRecord?.(data());
    paint();
    lab.tween(1.2, () => {}, () => {
      if (trials.length < 3) { const v = m.toFixed(1); ready(); tip(`${v}초! 한 번 더 재요. 「부채질하기」를 눌러요.`); return; }
      run = null; state = 'mid'; step(2); paint(); show(m);
      lab.choose(trials.map((v) => chip('mid', v, `${v.toFixed(1)}초`, { cls: 'q call' })).join(''));
      tip('세 번 잰 시간 가운데 가운데 값을 골라요.');
    });
  }
  function pickCar(i) {
    if (state === 'run' || state === 'timing' || state === 'got') return;
    car = i; trials = []; rows.delete(CAR[i].k); table(data());
    el.querySelectorAll('[data-act="car"]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.v === i)));
    step(1); ready(); lab.show();
    tip(`${CAR[i].name}를 뒤에 놓았어요. 「부채질하기」를 눌러요.`);
  }
  function mid(v) {
    if (state !== 'mid') return;
    const m = median(trials);
    if (Math.abs(+v - m) > 0.001) { tip('가장 긴 시간과 가장 짧은 시간이 아닌 것을 골라요.'); return; }
    const r = rows.get(CAR[car].k); r[4] = `${m.toFixed(1)}초`; r[5] = speedText(m); table(data()); opts.onRecord?.(data());
    state = 'idle'; step(0); lab.choose(carChips); paint();
    el.querySelectorAll('[data-act="car"]').forEach((b) => b.classList.toggle('done', rows.has(CAR[+b.dataset.v].k)));
    tip(rows.size > 1 ? `속력 = 3 m ÷ ${m.toFixed(1)}초 = ${speedText(m)}. 속력이 클수록 더 빨라요.` : `속력 = 3 m ÷ ${m.toFixed(1)}초 = ${speedText(m)}. 다른 차도 재 봐요.`);
    car = -1; paint();
    cars.forEach((g) => { g.visible = false; });
  }
  function reset() {
    lab.clear(); run = null; car = -1; state = 'idle'; t = 0; fanT = 9; trials = []; rows = new Map(); fan.rotation.z = 0;
    for (const w of wind) w.visible = false;
    holder.position.x = READY - HALF; show(0); step(0); lab.choose(carChips); table([]); hint(null);
    el.querySelectorAll('[data-act="car"]').forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.classList.remove('done'); });
    paint();
    tip('속력을 잴 종이 자동차를 골라요.');
  }
  stage._on(watchBtn, 'pointerdown', (e) => { if (e.button <= 0) press(); });
  stage._on(watchBtn, 'keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } });
  stage._on(fanBtn, 'click', fanOn);
  onActs(lab, el, { car: (b) => pickCar(+b.dataset.v), mid: (b) => mid(b.dataset.v), reset });
  spots(el, lab, (n) => (n === 'car' ? holder : null));
  reset();
  // 자동 모드: 세 차를 세 번씩 잰다. 가운데 값 고르기는 아이가 고를 때만 적힌다.
  const auto = autoRun(el, {
    say: tip, keep: '[data-act="mid"]',
    script: async ({ say, wait, until }) => {
      reset();
      for (let i = 0; i < CAR.length; i++) {
        lab.choose(carChips);
        pickCar(i);
        await wait(800);
        for (let n = 0; n < 3; n++) {
          fanOn();
          await until(() => !run || t >= run.ramp, 60000);
          press();
          await until(() => !run || t - pressAt >= run.T, 60000);
          press();
          await until(() => state === 'ready' || state === 'mid', 30000);
          await wait(n < 2 ? 600 : 0);
        }
        say('세 번 잰 시간 가운데 가운데 값을 골라 봐요.');
        await until(() => state !== 'mid', 4000);
        await wait(state === 'mid' ? 0 : 2500);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return { get rows() { return data(); }, pause() {}, dispose: lab.dispose };
}
