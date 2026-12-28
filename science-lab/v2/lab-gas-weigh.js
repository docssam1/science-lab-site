// 4-2 「여러 가지 기체」 01 — 공기를 더 넣으면 무게가 달라질까요?
// 저울에 올린 페트병 마개의 손잡이를 눌러 공기를 넣는다. 0번 · 15번 · 30번의 무게를 적는다.
import { autoRun } from './auto-run.js';
import { dragger, proxy, shadows, deskMat, reduced } from './lab-mag-common.js';
import { openLab, holdButton, board, onActs, need } from './lab-s42-common.js';

const UP = 0.55, GAP = 0.2;
const weight = (n) => (n <= 15 ? 45.2 + (0.7 * n) / 15 : 45.9 + (0.8 * (n - 15)) / 15);
const gram = (n) => `${weight(n).toFixed(1)} g`;

export async function mountGasWeigh(el, opts = {}) {
  const lab = await openLab(el, {
    name: 'gasweigh', aria: '전자저울에 올린 페트병. 마개의 주황색 손잡이를 누르고 있으면 공기가 들어가요.',
    steps: ['예상하기', '손잡이 누르기', '병 눌러 보기'],
    choices: '<button type="button" class="btn" data-guess="무거워져요">무거워<br>져요</button><button type="button" class="btn" data-guess="그대로예요">그대로<br>예요</button><button type="button" class="btn" data-guess="가벼워져요">가벼워<br>져요</button>',
    cells: [['n', '누른 횟수'], ['g', '저울의 무게']],
    buttons: '<button type="button" class="btn primary hold" data-act="pump" disabled>손잡이 누르고 있기</button><button type="button" class="btn" data-act="squeeze">병 눌러 보기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['누른 횟수', '병의 무게'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const [G, W] = await Promise.all([import('../tools/textbook-3d/parts-gas.js'), import('../tools/textbook-3d/parts-water.js')]);
  const root = stage.root, $pump = el.querySelector('[data-act="pump"]');
  stage.setView({ theta: 0, phi: 1.3, frame: [[-2.3, 0, -1], [2.3, 6.75, 1.5]] });
  deskMat(lab, root, 6.6, 4.2);
  const scale = new THREE.Group(); root.add(scale); const s = W.scale(scale); shadows(scale);
  const lcd = board(lab, root, 2.3, 0.56, (g, w, h, t = '') => {
    g.fillStyle = '#dcead2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3b4a3a'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#14301f'; g.font = `900 ${h * 0.74}px Pretendard, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h * 0.54);
  }, { y: 0.34, z: 1.41 });
  const BS = 1.18;
  const bottle = new THREE.Group(); bottle.position.y = s.top; root.add(bottle);
  G.pumpBottle(bottle, 0, 0, 0, { up: UP, s: BS }); shadows(bottle);
  const body = bottle.children[0];
  const part = (r) => body.children.find((o) => o.geometry?.parameters?.radiusTop === r);
  const rod = part(0.11), knob = part(0.42);
  const setKnob = (u) => { knob.position.y = 4.28 + u; rod.scale.y = (0.2 + u) / (0.2 + UP); rod.position.y = 4.1 + u / 2; };
  const grabKnob = proxy(THREE, body, 1.9, 1.3, 1.6, 0, 4.55, 0);
  const knobAt = () => knob;
  // 병을 누르는 두 손가락 자리
  const skin = P.matte(0xf2c9a2, { roughness: 0.65 }), sleeve = P.matte(0x2f5f9e);
  const pads = [-1, 1].map((k) => {
    const g = new THREE.Group(); g.position.set(k * 2, s.top + 1.55, 0); g.visible = false; g.userData.k = k; root.add(g);
    for (let i = 0; i < 4; i++) P.box(g, 0.62, 0.2, 0.24, skin, -k * 0.1, 0.34 - i * 0.22, 0.2 - (i % 3 === 0 ? 0.05 : 0), 0.1);
    P.box(g, 0.34, 0.86, 0.42, skin, k * 0.24, 0.0, 0.08, 0.16);
    const th = P.box(g, 0.55, 0.22, 0.26, skin, -k * 0.02, 0.5, -0.18, 0.11); th.rotation.z = k * 0.25;
    P.box(g, 0.5, 0.62, 0.56, sleeve, k * 0.62, -0.08, 0.06, 0.14);
    g.traverse((o) => { o.userData.noFrame = true; }); shadows(g);
    return g;
  });
  let n = 0, rows = [], guess = '', phase = 0, holding = false, clock = 0, squeezed = false;
  const show = () => { read('n', `${n}번`); read('g', gram(n)); lcd.set(gram(n)); el.dataset.n = String(n); };
  const record = () => { if (rows.some((r) => r[0] === `${n}번`)) return; rows.push([`${n}번`, gram(n)]); table(rows); opts.onRecord?.(rows); };
  function press() {
    lab.tween(GAP * 0.9, (u) => setKnob(UP - (UP - 0.05) * Math.sin(Math.PI * u)));
    n++; show();
    if (n === 15) { release(); record(); tip(`15번! 저울이 ${gram(0)}에서 ${gram(15)}이 됐어요. 손을 뗐다가 30번까지 더 눌러요.`); }
    else if (n === 30) { release(); record(); finishPump(); }
    else tip('쉭, 쉭! 병 속에 공기가 들어가요.');
  }
  function start() {
    if (phase !== 1 || holding) return;
    holding = true; clock = 0; hint(null); press();
  }
  function release() { holding = false; }
  lab.frames.add((dt) => { if (!holding) return; clock += dt; if (clock >= GAP) { clock = 0; press(); } });
  function finishPump() {
    phase = 2; step(2); $pump.disabled = true; need(el, '[data-act="squeeze"]');
    hint({ from: () => pads[0], to: () => body, far: 0.4, label: '병을 눌러 봐요' });
    pads.forEach((m) => { m.position.x = m.userData.k * 2; m.visible = true; });
    tip(`30번 뒤에는 ${gram(30)}! 이제 병을 눌러 얼마나 단단한지 알아봐요.`);
  }
  function squeeze() {
    lab.show(); hint(null);
    const dent = 0.2 - (0.17 * n) / 30;
    pads.forEach((m) => { m.visible = true; });
    const R = 0.86 * BS;
    lab.tween(1.3, (u) => {
      const e = Math.sin(Math.PI * u);
      body.scale.x = BS * (1 - dent * e);
      pads.forEach((m) => { const far = 2.0, near = R * (1 - dent) + 0.34; const k = Math.min(1, e * 1.4); m.position.x = m.userData.k * (far + (near - far) * k); });
    }, () => { body.scale.x = BS; if (phase !== 2) pads.forEach((m) => { m.visible = false; }); });
    if (phase === 2) {
      squeezed = true; need(el, null);
      tip(`단단해요! 모양은 거의 그대로인데 ${(weight(30) - weight(0)).toFixed(1)} g 무거워졌어요. 공기도 무게가 있어요.${guess === 'skip' ? '' : ` (내 예상: ${guess})`}`);   // 'skip': 자동 모드에서 예상을 안 누름
    } else tip(n < 15 ? '말랑말랑, 잘 눌려요.' : '아까보다 단단해졌어요.');
  }
  function choose(v) {
    guess = v; phase = 1; step(1); $pump.disabled = false; record(); need(el, '[data-act="pump"]');
    hint({ from: knobAt, to: () => bottle.position.clone().add(new THREE.Vector3(0, 3.6 * BS, 0)), far: 1, label: '꾹 눌러요' });
    tip(`처음 무게는 ${gram(0)}! 주황색 손잡이를 꾹 눌러요.`);
  }
  function reset() {
    lab.clear(); n = 0; rows = []; table(rows); guess = ''; phase = 0; holding = false; squeezed = false;
    step(0); setKnob(UP); body.scale.x = BS; pads.forEach((m) => { m.visible = false; }); $pump.disabled = true; need(el, null); hint(null); show();
    tip('공기를 더 넣으면 병의 무게는 어떻게 될까요?');
  }
  dragger(el, lab, {
    pick: (ray) => (phase === 1 && ray.intersectObject(grabKnob).length ? {} : phase !== 1 && ray.intersectObject(body, true).length ? { squeeze: true } : null),
    down: (h) => { if (h.squeeze) squeeze(); else start(); },
    move: () => {},
    up: release,
  });
  holdButton(lab, $pump, start, release);
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), squeeze, reset });
  if (reduced()) setKnob(UP);
  reset();
  // 자동 모드: 처음 무게를 적고 15번, 30번까지 손잡이를 누른 뒤 병을 눌러 본다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      release(); reset();
      say('공기를 더 넣으면 병의 무게는 어떻게 될까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      await wait(2000);
      try {
        for (const goal of [15, 30]) {
          start();
          await until(() => n >= goal, 6e5);
          await wait(2800);
        }
      } finally { release(); }
      click('[data-act="squeeze"]');
      await wait(2500);
    },
  });
  lab.stage._cleanups.push(() => runner.stop());
  return { get rows() { return rows; }, pause: release, dispose: lab.dispose };
}
