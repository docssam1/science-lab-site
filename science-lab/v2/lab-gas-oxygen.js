// 4-2 「여러 가지 기체」 02 — 산소는 어떻게 모을 수 있을까요?
// 핀치 집게를 누르고 있으면 묽은 과산화 수소수가 흘러 산소가 나온다. 처음 병은 버리고 다시 모은다.
import { autoRun } from './auto-run.js';
import { dragger, onWall, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { openLab, holdButton, onActs, need } from './lab-s42-common.js';

const FX = -2.1, TX = FX + 3.1, JX = 2.4, JY = 0.62, JH = 2.75, JR = 0.85, TOP = JY + JH, LOW = 1.0, FILL = 3.6;

export async function mountGasOxygen(el, opts = {}) {
  const lab = await openLab(el, {
    name: 'oxygen', aria: '산소 모으기 장치. 깔때기 아래 핀치 집게를 누르고 있으면 기체가 집기병에 모여요.',
    steps: ['예상하기', '첫 병 모으기', '버리고 다시'],
    choices: '<button type="button" class="btn" data-guess="위">병의 위쪽부터<br>모여요</button><button type="button" class="btn" data-guess="아래">병의 아래쪽부터<br>모여요</button>',
    cells: [['clip', '핀치 집게'], ['gas', '집기병 속 기체']],
    buttons: '<button type="button" class="btn primary hold" data-act="open" disabled>집게 열고 있기</button><button type="button" class="btn" data-act="toss" hidden>첫 병 버리기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['살펴본 것', '알게 된 것'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [G, W] = await Promise.all([import('../tools/textbook-3d/parts-gas.js'), import('../tools/textbook-3d/parts-water.js')]);
  const root = stage.root, $open = el.querySelector('[data-act="open"]'), $toss = el.querySelector('[data-act="toss"]');
  stage.setView({ theta: 0, phi: 1.3, frame: [[-4.3, 0, -0.8], [4.05, 6.6, 1.2]] });
  stage.fitMargin = 0.99;
  deskMat(lab, root, 11, 4.4, { x: -0.2 });

  const app = new THREE.Group(); root.add(app);
  G.stand(app, FX - 1.2, -0.1, { ringY: 5.72, rx: 1.2, rr: 0.72, h: 6.5 });
  G.flask(app, FX, 0, 0, { arm: true, powder: 0x35312e });
  G.glassTube(app, [[FX, 3.75, 0], [FX, 3.2, 0], [FX, 2.3, 0]], 0.09); G.stopper(app, FX, 3.06, 0);
  G.funnel(app, FX, 5.12, 0, {});
  G.rubber(app, [[FX, 4.62, 0], [FX, 4.1, 0], [FX, 3.6, 0]]);
  G.rubber(app, [[FX + 1.0, 2.67, 0], [FX + 1.5, 2.95, 0], [FX + 2.1, 3.45, 0], [FX + 2.65, 3.5, 0], [FX + 3.0, 3.15, 0], [TX, 2.7, 0]]);
  G.trough(app, 2.35, 0, { w: 3.5, d: 2.6, h: 2.15, level: 1.75 });
  G.glassTube(app, [[TX, 2.95, 0], [TX, 1.6, 0], [TX, 0.36, 0], [TX + 0.18, 0.24, 0], [(TX + JX) / 2, 0.24, 0], [JX - 0.15, 0.24, 0]], 0.09);
  G.bridge(app, JX, 0.05, 0);
  // 깔때기 속 과산화 수소수와 플라스크 속 액체
  const liquid = P.grp(app, FX, 5.12, 0);
  G.od(P.lathe(liquid, [[0, 0.1], [0.1, 0.1], [0.7, 0.85], [0, 0.85]], G.tr(0xaed8ea, 0.75)), 2);
  const pool = P.grp(app, FX, 0.06, 0);
  G.od(P.lathe(pool, [[0, 0], [1.14, 0], [1.21, 0.08], [1.18, 0.2], [0.9, 0.9], [0, 0.9]], G.tr(0x9fd4e8, 0.55)), 2);
  shadows(app);
  const shut = P.grp(root); G.pinch(shut, FX, 4.12, 0.02, 1.25, false);
  const open = P.grp(root); G.pinch(open, FX, 4.12, 0.02, 1.25, true); shadows(shut); shadows(open);
  const clipBox = proxy(THREE, root, 1.9, 1.3, 1.4, FX + 0.2, 4.15, 0.2);
  const clipAt = new THREE.Vector3(FX + 0.15, 4.12, 0.3);
  // 거품
  const bubble = (n, s) => Array.from({ length: n }, () => { const m = G.od(W.ball(root, 0, 0, 0, s, s, s, G.tr(0xffffff, 0.92)), 4); m.visible = false; m.userData.noFrame = true; return m; });
  const inFlask = bubble(22, 0.085), inJar = bubble(9, 0.1), drips = bubble(3, 0.07), burst = bubble(10, 0.12);
  drips.forEach((m) => { m.material = G.tr(0x6fbfe0, 0.95); });
  // 집기병(움직이는 것)
  const jar = P.grp(root, JX, JY, 0);
  G.jar(jar, 0, 0, 0, { inv: true, r: JR, h: JH });
  const water = P.grp(jar); G.od(P.cyl(water, JR - 0.06, JR - 0.06, 1, G.tr(0x3f9fdc, 0.66), 0, 0.5, 0), 2);
  const surf = G.od(P.cyl(jar, JR - 0.06, JR - 0.06, 0.03, G.tr(0x1c6fb0, 0.95), 0, JH, 0), 3);
  const plate = P.box(jar, 2.0, 0.09, 1.9, G.tr(0x9cc7d6, 0.6), 0, JH + 0.09, 0, 0.02); plate.visible = false;
  shadows(jar);
  const jarBox = proxy(THREE, jar, 2.1, JH + 0.6, 1.8, 0, JH / 2, 0);
  const tag = KIT.label('산소', { size: 0.46 }); tag.position.set(JX, TOP + 1.25, 0.4); tag.visible = false; root.add(tag);
  const mixed = KIT.label('공기가 섞인 기체', { size: 0.42 }); mixed.position.set(JX - 0.4, TOP + 1.45, 0.4); mixed.visible = false; root.add(mixed);

  let phase = 0, round = 1, gas = 0, guess = '', holding = false, rows = [], clock = 0, lift = 0, busy = false;
  const amount = () => (gas <= 0 ? '?' : gas >= 1 ? '가득' : gas > 0.45 ? '반쯤' : '조금');
  function draw() {
    const level = TOP - gas * (TOP - LOW), h = Math.max(0.01, level - JY);
    water.scale.y = h; surf.position.y = h;
    pool.scale.y = 0.36 + 0.64 * clamp(gas * 3 + (round - 1), 0, 1);
    liquid.scale.setScalar(1 - 0.18 * (round - 1) - 0.18 * gas);
    open.visible = holding; shut.visible = !holding;
    read('clip', holding ? '열림' : '닫힘'); read('gas', amount());
    el.dataset.gas = gas.toFixed(2); el.dataset.round = String(round);
  }
  const add = (k, v) => { if (rows.some((r) => r[0] === k)) return; rows.push([k, v]); table(rows); opts.onRecord?.(rows); };
  function start() {
    if (holding || busy || (phase !== 1 && phase !== 3)) return;
    holding = true; hint(null); need(el, null); draw();
    tip('과산화 수소수가 똑똑! 거품이 생기고 기체가 집기병으로 가요.');
  }
  function stop() {
    if (!holding) return;
    holding = false; draw();
    for (const m of [...inFlask, ...inJar, ...drips]) m.visible = false;
    if (gas < 1 && (phase === 1 || phase === 3)) { tip('집게를 놓으니 멈췄어요. 가득 찰 때까지 다시 눌러요.'); guideClip(); }
  }
  function guideClip() { need(el, '[data-act="open"]'); hint({ from: () => clipAt, to: () => clipAt, far: 0, label: '집게를 꾹 눌러요' }); }
  function filled() {
    holding = false; gas = 1; draw();
    for (const m of [...inFlask, ...inJar, ...drips]) m.visible = false;
    add('집게를 열면', '거품이 보글보글 생겨요');
    add('집기병 속', '위부터 기체가 차고 물이 밀려 내려가요');
    if (phase === 1) {
      phase = 2; step(2); $open.disabled = true; $toss.hidden = false; need(el, '[data-act="toss"]'); mixed.visible = true;
      hint({ from: () => jar.position.clone().add(new THREE.Vector3(0, 1.6, 0.8)), to: () => jar.position.clone().add(new THREE.Vector3(0, 4.4, 0.8)), far: 0.8, label: '병을 위로 끌어요' });
      tip(`${guess === '위' ? '예상대로 ' : ''}위부터 찼어요! 처음 기체에는 공기가 섞여 있어요. 병을 위로 끌어 버려요.`);
    } else {
      phase = 4; $open.disabled = true; tag.visible = true; busy = true;
      plate.visible = true; lab.tween(0.7, (u) => { plate.position.x = (1 - u) * 2.2; }, () => { busy = false; });
      add('다시 모은 기체', '산소 · 색깔과 냄새가 없어요');
      tip('산소가 가득! 유리판으로 덮었어요. 산소는 색깔도 냄새도 없어요.');
    }
  }
  function toss() {
    if (phase !== 2 || busy) return;
    busy = true; hint(null); need(el, null); lab.show(); $toss.hidden = true; mixed.visible = false;
    add('처음 모인 기체', '공기가 섞여 있어 버려요');
    const from = jar.position.y;
    lab.tween(0.8, (u) => {
      jar.position.y = from + (4.3 - from) * u; jar.position.x = JX + 0.5 * u;
      burst.forEach((m, i) => { m.visible = u < 1; const f = (u * 1.6 + i / burst.length) % 1; m.position.set(JX + Math.sin(i * 2.3) * 0.6 + 0.5 * u, jar.position.y + f * 1.6, 0.7 + Math.cos(i) * 0.2); });
    }, () => {
      burst.forEach((m) => { m.visible = false; });
      gas = 0; round = 2; draw();
      lab.tween(0.9, (u) => { jar.position.x = JX; jar.position.y = 4.3 + (JY - 4.3) * u; }, () => {
        busy = false; phase = 3; $open.disabled = false; guideClip();
        tip('물을 가득 채운 새 병이에요. 다시 집게를 눌러 산소를 모아요.');
      });
    });
  }
  function choose(v) {
    guess = v; phase = 1; step(1); $open.disabled = false; guideClip();
    tip('핀치 집게를 꾹 눌러요. 과산화 수소수가 조금씩 흘러가요.');
  }
  lab.frames.add((dt) => {
    if (!holding) return;
    clock += dt; gas = Math.min(1, gas + dt / FILL); draw();
    inFlask.forEach((m, i) => { const f = (clock * 1.4 + i * 0.137) % 1, a = i * 2.4, k = 0.75 * ((i % 5) / 5 + 0.15); m.visible = true; m.position.set(FX + k * Math.cos(a), 0.15 + f * 0.75 * pool.scale.y, k * Math.sin(a) * 0.7 + 0.35); });
    const level = TOP - gas * (TOP - LOW);
    inJar.forEach((m, i) => { const f = (clock * 1.1 + i / inJar.length) % 1; m.visible = true; m.position.set(JX - 0.1 + 0.22 * Math.sin(i * 2.1 + f * 4), 0.34 + f * Math.max(0.1, level - 0.4), 0.3); });
    drips.forEach((m, i) => { const f = (clock * 1.8 + i / drips.length) % 1; m.visible = true; m.position.set(FX, 2.25 - f * 1.3, 0.1); });
    if (gas >= 1) filled();
  });
  function reset() {
    lab.clear(); phase = 0; round = 1; gas = 0; guess = ''; holding = false; busy = false; rows = []; table(rows);
    jar.position.set(JX, JY, 0); plate.visible = false; plate.position.x = 0; tag.visible = false; mixed.visible = false;
    for (const m of [...inFlask, ...inJar, ...drips, ...burst]) m.visible = false;
    $open.disabled = true; $toss.hidden = true; need(el, null); hint(null); step(0); draw();
    tip('산소를 모으면 집기병의 어느 쪽부터 찰까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => ((phase === 1 || phase === 3) && ray.intersectObject(clipBox).length ? { clip: true } : phase === 2 && !busy && ray.intersectObject(jarBox).length ? { jar: true } : null),
    down: (h, ray) => { if (h.clip) { start(); return; } hint(null); h.y0 = onWall(THREE, ray, 0, pt)?.y ?? 0; },
    move: (h, ray) => {
      if (!h.jar || busy || phase !== 2) return;
      const p = onWall(THREE, ray, 0, pt); if (!p) return;
      jar.position.y = clamp(JY + p.y - h.y0, JY, 4.3);
      if (jar.position.y > JY + 1.3) toss();
    },
    up: (h) => { if (h.clip) stop(); else if (phase === 2 && !busy) { jar.position.y = JY; tip('병을 더 위까지 끌어 올려요.'); } },
  });
  holdButton(lab, $open, start, stop);
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), toss, reset });
  reset();
  // 자동 모드: 집게를 열어 첫 병을 모으고, 버린 뒤 다시 모은다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      stop(); reset();
      say('산소를 모으면 집기병의 어느 쪽부터 찰까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      await wait(1200);
      const fill = async () => {
        lab.show();
        try { start(); await until(() => !holding, 6e5); } finally { stop(); }
      };
      await fill();
      await wait(3000);
      click($toss);
      await until(() => phase === 3, 6e5);
      await wait(1800);
      await fill();
      await wait(2500);
    },
  });
  lab.stage._cleanups.push(() => runner.stop());
  return { get rows() { return rows; }, pause: stop, dispose: lab.dispose };
}
