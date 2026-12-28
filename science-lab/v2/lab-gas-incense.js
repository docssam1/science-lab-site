// 4-2 「여러 가지 기체」 02 — 불씨만 남은 향불로 산소를 찾아요.
// 향불을 끌어 두 집기병에 넣어 본다. 산소 속에서는 불꽃이 살아나고, 이산화 탄소 속에서는 꺼진다.
import { autoRun } from './auto-run.js';
import { dragger, onWall, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { openLab, onActs, need } from './lab-s42-common.js';

const JX = 1.45, JR = 0.95, JH = 2.75, STICK = 2.5, HOME = { x: 0, y: 3.7 };
const NAME = ['(가)', '(나)'];
const SEE = { o2: '불꽃이 살아나요', co2: '꺼져요' };
const GAS = { o2: '산소', co2: '이산화 탄소' };

export async function mountGasIncense(el, opts = {}) {
  const lab = await openLab(el, {
    name: 'incense', aria: '기체가 든 집기병 두 개와 불씨만 남은 향불. 향을 끌어 병 속에 넣어요.',
    steps: ['예상하기', '향불 넣기', '산소 찾기'],
    choices: '<button type="button" class="btn" data-guess="불꽃이 살아나요">불꽃이<br>살아나요</button><button type="button" class="btn" data-guess="꺼져요">불씨가<br>꺼져요</button><button type="button" class="btn" data-guess="그대로예요">그대로<br>예요</button>',
    cells: [['ga', '(가) 병에서'], ['na', '(나) 병에서']],
    buttons: '<button type="button" class="btn" data-act="pick0" disabled>산소는 (가)</button><button type="button" class="btn" data-act="pick1" disabled>산소는 (나)</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['집기병', '향불을 넣었더니', '알아낸 기체'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const G = await import('../tools/textbook-3d/parts-gas.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 1.28, frame: [[-2.6, 0, -1], [2.6, 7.0, 1.2]] });
  deskMat(lab, root, 6.4, 3.4);

  const jars = [-1, 1].map((k, i) => {
    const g = P.grp(root, k * JX, 0.03, 0); G.jar(g, 0, 0, 0, { r: JR, h: JH }); shadows(g);
    const plate = P.box(g, 2.2, 0.09, 1.9, G.tr(0x9cc7d6, 0.6), 0, JH + 0.07, 0, 0.02);
    const name = KIT.label(NAME[i], { size: 0.5 }); name.position.set(k * JX, 0.4, 1.3); root.add(name);
    return { g, plate, x: k * JX, gas: 'o2', seen: false, slide: 0 };
  });
  // 향: 끝(불씨)이 가운데점. 위쪽 손잡이를 잡고 끈다.
  const stick = P.grp(root);
  P.cyl(stick, 0.055, 0.055, STICK, P.matte(0x8b6a3e), 0, STICK / 2 + 0.3, 0);
  P.cyl(stick, 0.075, 0.075, 0.42, P.matte(0xb0392f), 0, 0.26, 0);
  P.cyl(stick, 0.13, 0.13, 0.6, P.paint(0x243184), 0, STICK + 0.5, 0);
  const emberMat = G.flat(0xe8501e), ember = G.od(P.mesh(stick, new THREE.SphereGeometry(0.13, 20, 14), emberMat, 0, 0, 0), 10);
  const glow = KIT.puffCloud(1, { color: 0xff9a4a, opacity: 0.95, soft: 0.6, additive: false, renderOrder: 9 }); stick.add(glow);
  const fire = P.grp(stick); G.flame(fire, 0, 0, 0.05, 1.15); fire.traverse((o) => { o.userData.noFrame = true; }); fire.visible = false;
  const smoke = KIT.puffCloud(14, { color: 0x8d948f, opacity: 0.75, soft: 0.4 }); stick.add(smoke);
  const grab = proxy(THREE, stick, 1.4, STICK + 1.2, 1.2, 0, STICK / 2 + 0.3, 0);
  const handle = P.grp(stick, 0, STICK + 0.45, 0);

  let phase = 0, guess = '', inside = -1, state = 'ember', t = 0, auto = null, answered = false;
  const pos = { ...HOME };
  const rows = () => jars.map((j, i) => (j.seen ? [NAME[i], SEE[j.gas], answered ? GAS[j.gas] : '?'] : null)).filter(Boolean);
  const save = () => { table(rows()); opts.onRecord?.(rows()); };
  const picks = (on) => el.querySelectorAll('[data-act^="pick"]').forEach((b) => { b.disabled = !on; });
  function setState(s) {
    state = s;
    fire.visible = s === 'fire'; ember.visible = true;
    emberMat.color.set(s === 'out' ? 0x55504c : 0xe8501e);
    el.dataset.flame = s;
  }
  function place() {
    stick.position.set(pos.x, pos.y, 0);
    const i = jars.findIndex((j) => Math.abs(pos.x - j.x) < JR * 0.62 && pos.y < JH - 0.35);
    if (i !== inside) { const was = inside; inside = i; if (i >= 0) enter(i); else if (was >= 0) leave(); }
  }
  function enter(i) {
    const j = jars[i]; if (!phase) return;
    hint(null); setState(j.gas === 'o2' ? 'fire' : 'out'); j.seen = true;
    read(i ? 'na' : 'ga', SEE[j.gas]); save();
    tip(j.gas === 'o2' ? `${NAME[i]} 병: 화르르! 불꽃이 다시 살아났어요. 향을 병 밖으로 빼요.` : `${NAME[i]} 병: 피식… 불씨가 꺼졌어요. 향을 병 밖으로 빼요.`);
  }
  function leave() {
    const was = state; setState('ember');
    if (phase === 1 && jars.every((j) => j.seen)) {
      phase = 2; step(2); picks(true); need(el, null); tip('두 병에 모두 넣어 봤어요. 산소는 어느 병에 있을까요?');
    } else if (phase === 1) {
      tip(was === 'out' ? '새 향불을 만들었어요. 이번에는 다른 병에 넣어 봐요.' : '이번에는 다른 병에 넣어 봐요.');
      const j = jars.find((q) => !q.seen); guide(j);
    }
  }
  function guide(j) { if (j) hint({ from: () => handle, to: () => new THREE.Vector3(j.x, STICK + 1.2, 0), far: 0.85, label: '향을 끌어 넣어요' }); }
  function move(x, y) {
    let nx = clamp(x, -2.3, 2.3), ny = clamp(y, 0.45, HOME.y + 0.1);
    // 병 옆 유리는 지나갈 수 없다: 낮은 곳에서는 병 안에서만 움직인다
    const j = jars.find((q) => Math.abs(pos.x - q.x) < JR * 0.62 && pos.y < JH);
    if (j && ny < JH + 0.15) nx = clamp(nx, j.x - JR * 0.55, j.x + JR * 0.55);
    else if (ny < JH + 0.15 && !jars.some((q) => Math.abs(nx - q.x) < JR * 0.6) && jars.some((q) => Math.abs(nx - q.x) < JR + 0.15)) ny = JH + 0.15;
    else if (ny < JH + 0.15 && pos.y >= JH && jars.some((q) => Math.abs(nx - q.x) < JR + 0.15 && Math.abs(nx - q.x) >= JR * 0.6)) ny = JH + 0.15;
    pos.x = nx; pos.y = ny; place();
  }
  lab.frames.add((dt) => {
    t += dt;
    for (const j of jars) {
      const open = Math.abs(pos.x - j.x) < JR + 0.5 && pos.y < JH + 1.4 && phase > 0 ? 1 : 0;
      j.slide += (open - j.slide) * Math.min(1, dt * 9);
      j.plate.position.x = Math.sign(j.x) * j.slide * 1.25; j.plate.position.y = JH + 0.07 + j.slide * 0.02;
      j.plate.visible = j.slide < 0.96;
    }
    glow.userData.set(0, 0, 0, 0.08, 0.62 + 0.08 * Math.sin(t * 7), state === 'out' ? 0 : 0.85); glow.userData.commit(1);
    for (let i = 0; i < 14; i++) {
      const f = (t * 0.45 + i / 14) % 1, k = state === 'out' ? 0.85 : state === 'ember' ? 0.45 : 0;
      smoke.userData.set(i, 0.16 * Math.sin(i * 1.7 + f * 3) * f, 0.2 + f * 1.1, 0.1, 0.18 + 0.26 * f, k * (1 - f));
    }
    smoke.userData.commit(14);
    if (state === 'fire') { const s = 1 + 0.08 * Math.sin(t * 17) + 0.05 * Math.sin(t * 29); fire.scale.set(1, s, 1); }
  });
  function choose(v) {
    guess = v; phase = 1; step(1); guide(jars[0]);
    tip('향의 파란 손잡이를 끌어 병 속에 넣어요.');
  }
  function pick(i) {
    if (phase !== 2) return;
    if (jars[i].gas !== 'o2') { tip('향불의 불꽃이 살아난 병을 다시 떠올려 봐요.'); return; }
    answered = true; phase = 3; picks(false); save(); hint(null);
    tip(`맞아요! ${NAME[i]}가 산소예요. 산소는 다른 물질이 타는 것을 도와요.${guess === 'skip' ? '' : ` (내 예상: ${guess})`}`);   // 'skip': 자동 모드에서 예상을 안 누름
  }
  function reset() {
    lab.clear(); auto = null; phase = 0; guess = ''; inside = -1; answered = false;
    const first = Math.random() < 0.5 ? 0 : 1;
    jars.forEach((j, i) => { j.gas = i === first ? 'o2' : 'co2'; j.seen = false; });
    pos.x = HOME.x; pos.y = HOME.y; setState('ember'); place();
    step(0); table([]); hint(null); need(el, null); picks(false); read('ga', '?'); read('na', '?');
    tip('산소가 든 병에 불씨만 남은 향불을 넣으면 어떻게 될까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (phase && ray.intersectObject(grab).length ? {} : null),
    down: (h, ray) => { hint(null); const p = onWall(THREE, ray, 0, pt); h.dx = p ? pos.x - p.x : 0; h.dy = p ? pos.y - p.y : 0; },
    move: (h, ray) => { const p = onWall(THREE, ray, 0, pt); if (p) move(p.x + h.dx, p.y + h.dy); },
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), pick0: () => pick(0), pick1: () => pick(1), reset });
  reset();
  // 자동 모드: 향불을 (가), (나) 병에 차례로 넣어 본다. 어느 병이 산소인지는 아이가 고른다.
  const runner = autoRun(el, {
    say: tip, keep: '[data-guess], [data-pred], [data-act="pick0"], [data-act="pick1"]',
    script: async ({ say, wait, tween, until }) => {
      reset();
      say('산소가 든 병에 불씨만 남은 향불을 넣으면 어떻게 될까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      const go = (x, y, ms) => { const from = { ...pos }; return tween(ms, (u) => move(from.x + (x - from.x) * u, from.y + (y - from.y) * u)); };
      await wait(800);
      for (let i = 0; i < 2; i++) {
        hint(null); say(`향불을 ${NAME[i]} 병에 넣어요.`);
        await go(jars[i].x, HOME.y, 900);
        await go(jars[i].x, 1.3, 1200);
        hint(null); say(jars[i].gas === 'o2' ? `${NAME[i]} 병: 화르르! 불꽃이 다시 살아났어요.` : `${NAME[i]} 병: 피식… 불씨가 꺼졌어요.`);
        await wait(2800);
        await go(jars[i].x, HOME.y, 1100);
        await wait(600);
      }
      await go(HOME.x, HOME.y, 800);
      hint(null); say('산소는 어느 병에 있을까요? 눌러서 골라 봐요.');
      await until(() => answered, 8000);
    },
  });
  lab.stage._cleanups.push(() => runner.stop());
  return { get rows() { return rows(); }, pause() {}, dispose: lab.dispose };
}
