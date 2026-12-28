// 5-1 4단원 「펌프로 심장이 하는 일을 알아봐요」
// 수조의 붉은 물을 주머니 펌프로 10초 동안 천천히, 그리고 빠르게 눌러 옮기고 양을 견준다.
// 이어서 교재의 「운동하면 몸에 어떤 변화가 생길까요?」 표의 1분 맥박 수(82·128·86)대로 심장이 뛰는 것을 본다.
import { autoRun } from './auto-run.js';
import { dragger, shadows, proxy, deskMat } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const TX = 2.15, TR = 1.0, FULL = 2.45, PER = 0.085, BY = 2.75, SEC = 10;
const PACE = { slow: 1.5, fast: 0.28 };
const BEATS = [['rest', '운동 전', 82], ['run', '운동 직후', 128], ['after', '5분 쉰 뒤', 86]];

export async function mountHeartPump(el, opts = {}) {
  const lab = await open321(el, {
    name: 'heart-pump', aria: '붉은 물이 든 수조와 빈 수조, 두 수조를 관으로 이은 주머니 펌프. 펌프를 눌러 물을 옮겨요.',
    steps: ['예상하기', '10초 누르기', '운동과 잇기'],
    choices: choice('more', '더 많아요') + choice('same', '같아요') + choice('less', '더 적어요'),
    cells: [['time', '남은 시간'], ['moved', '옮겨진 물']],
    buttons: `<button type="button" class="btn primary" data-act="pump" hidden>펌프 누르기</button><button type="button" class="btn" data-act="rest" hidden>운동 전</button><button type="button" class="btn" data-act="run" hidden>운동 직후</button><button type="button" class="btn" data-act="after" hidden>5분 쉰 뒤</button>${AGAIN}`,
    head: ['', '결과'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const B = await import('../tools/textbook-3d/parts-s51-u04.js');
  if (!el.isConnected) return {};
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 7.2, 3.6, { z: 0.2, color: 0xd9b98c });

  const water = new THREE.MeshPhysicalMaterial({ color: 0xd8473c, roughness: 0.15, transparent: true, opacity: 0.72 });
  const tanks = [-1, 1].map((s) => {
    const g = new THREE.Group(); g.position.set(s * TX, 0, 0); world.add(g);
    const wall = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.02], [TR - 0.06, 0.02], [TR, 0.1], [TR + 0.03, 2.9], [TR + 0.08, 2.92]].map(([x, y]) => new THREE.Vector2(x, y)), 56),
      new THREE.MeshPhysicalMaterial({ color: 0xbfe0ea, roughness: 0.06, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
    wall.renderOrder = 5; g.add(wall);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(TR + 0.055, 0.04, 10, 72), new THREE.MeshBasicMaterial({ color: 0x7fb4c6 })); rim.rotation.x = Math.PI / 2; rim.position.y = 2.92; g.add(rim);
    const fill = new THREE.Mesh(new THREE.CylinderGeometry(TR - 0.07, TR - 0.09, 1, 48), water); fill.renderOrder = 2; g.add(fill);
    return { g, fill };
  });
  // 오른쪽 수조의 눈금(5칸마다 숫자)
  for (let n = 1; n <= 28; n++) {
    const y = 0.08 + n * PER, long = n % 5 === 0;
    const pts = Array.from({ length: 8 }, (_, i) => { const a = -0.34 + (long ? 0.36 : 0.16) * i / 7; return V(TX + Math.sin(a) * (TR + 0.05), y, Math.cos(a) * (TR + 0.05)); });
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x1b2340 })); l.renderOrder = 7; world.add(l);
    if (long && n % 10 === 0) { const m = plate(lab, world, String(n), 0.42, 0.3, { x: TX + 0.5, y, z: TR + 0.12, rx: 0 }); m.material.depthTest = false; m.renderOrder = 9; }
  }
  // 관: 왼쪽 수조 바닥 근처 → 펌프 → 오른쪽 수조
  const tubeMat = new THREE.MeshPhysicalMaterial({ color: 0xef9a90, roughness: 0.2, transparent: true, opacity: 0.85, clearcoat: 1 });
  const path = [-1, 1].map((s) => [V(s * 0.88, BY, 0), V(s * 1.35, BY + 0.62, 0), V(s * TX * 0.93, BY + 0.55, 0), V(s * TX, 2.3, 0), V(s * TX, 0.42, 0)]);
  const curves = path.map((p) => new THREE.CatmullRomCurve3(p, false, 'centripetal'));
  for (const c of curves) world.add(new THREE.Mesh(new THREE.TubeGeometry(c, 90, 0.13, 14), tubeMat));
  const bulb = new THREE.Group(); bulb.position.set(0, BY, 0); world.add(bulb);
  const sac = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), P.paint(0x2f6b4a, { roughness: 0.45 })); sac.scale.set(0.82, 0.62, 0.62); bulb.add(sac);
  for (const s of [-1, 1]) P.cyl(bulb, 0.2, 0.2, 0.24, P.paint(0x2a3646), s * 0.86, 0, 0).rotation.z = Math.PI / 2;
  proxy(THREE, bulb, 2.0, 1.7, 1.6);
  const stand = P.box(world, 0.34, BY - 0.6, 0.34, P.matte(0x9a6a45), 0, (BY - 0.6) / 2, -0.15, 0.06);
  P.box(world, 1.3, 0.14, 0.9, P.matte(0x9a6a45), 0, 0.07, -0.15, 0.05);
  // 심장 모형(운동 장면에서 펌프 자리에 나타난다)
  const heart = new THREE.Group(); heart.position.set(0, BY, 0.1); world.add(heart);
  const hg = new THREE.Group(); hg.position.set(-0.08 * 2.3, -6.72 * 2.3, -0.2 * 2.3); hg.scale.setScalar(2.3); heart.add(hg); B.heart(hg, { s: 0.016 });
  heart.visible = false; stand.userData.noFrame = false;
  const dots = Array.from({ length: 10 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), new THREE.MeshBasicMaterial({ color: 0x8f1d18, toneMapped: false, depthTest: false, transparent: true })); m.renderOrder = 8; m.visible = false; m.userData.noShadow = true; world.add(m); return { m, i }; });
  const names = [
    plate(lab, world, '펌프(심장)', 1.6, 0.42, { x: 0, y: BY + 1.2, z: 0.6, rx: 0 }),
    plate(lab, world, '관(혈관)', 1.3, 0.42, { x: -1.9, y: BY + 1.2, z: 0.6, rx: 0 }),
    plate(lab, world, '붉은 물(혈액)', 1.85, 0.42, { x: -TX, y: 0.34, z: TR + 0.35, rx: -0.5 }),
  ];
  const beatName = plate(lab, world, '1분에 82번', 2.2, 0.55, { x: 0, y: BY - 1.45, z: 1.1, rx: 0, bg: '#243184', color: '#ffffff', line: '#ffffff' });
  shadows(world);
  stage.setView({ theta: 0, phi: 1.34, frame: [[-3.2, 0, -0.8], [3.2, BY + 1.45, 1.3]] });

  let phase = 'guess', mode = null, guess = null, moved = 0, level = 0, left = SEC, running = false, last = -9, clock = 0, flow = 0, rows = [], count = { slow: 0, fast: 0 }, beat = null, beatT = 0, seen = new Set(), sq = 0;
  const btn = (a) => el.querySelector(`[data-act="${a}"]`);
  const fillTo = (lv) => {
    level = lv;
    const h = [Math.max(0.04, FULL - lv), Math.max(0.001, lv)];
    tanks.forEach((t, i) => { t.fill.scale.y = h[i]; t.fill.position.y = 0.06 + h[i] / 2; t.fill.visible = h[i] > 0.01; });
  };
  const report = () => { lab.rows = rows; table(rows); if (rows.length) opts.onRecord?.(rows); el.dataset.rows = String(rows.length); };
  const push = (row) => { const i = rows.findIndex((r) => r[0] === row[0]); if (i < 0) rows.push(row); else rows[i] = row; report(); };
  const show = () => {
    read('time', phase === 'slow' || phase === 'fast' ? `${Math.ceil(left)}초` : '-');
    read('moved', phase === 'beat' || phase === 'done' ? '-' : `눈금 ${moved}칸`);
    el.dataset.moved = String(moved);
  };
  const setPhase = (p) => {
    phase = p; el.dataset.state = p;
    btn('pump').hidden = !(p === 'slow' || p === 'fast');
    for (const [k] of BEATS) btn(k).hidden = !(p === 'beat' || p === 'done');
    guide(); show();
  };
  function guide() {
    hint(null);
    if ((phase === 'slow' || phase === 'fast') && !running) hint({ from: () => V(0, BY + 0.3, 0.6), to: () => V(0, BY - 0.3, 0.6), label: phase === 'slow' ? '천천히 꾹 눌러요' : '빠르게 눌러요', far: 0.9 });
  }
  const squash = () => { sq = 1; };
  function press() {
    if ((phase !== 'slow' && phase !== 'fast') || left <= 0) return;
    if (clock - last < PACE[phase]) { if (phase === 'slow') tip('천천히! 주머니가 다시 부풀면 눌러요.'); return; }
    last = clock; need(el, null);
    if (!running) { running = true; hint(null); tip(phase === 'slow' ? '10초 동안 천천히 눌러요.' : '10초 동안 빠르게 눌러요.'); }
    squash(); flow = 0.45; moved = Math.min(28, moved + 1); count[phase] = moved; show();
    const from = level; lab.tween(phase === 'slow' ? 0.4 : 0.2, (u) => fillTo(from + (moved * PER - from) * u));
  }
  function timeUp() {
    running = false; const was = phase;
    fillTo(moved * PER);
    if (was === 'slow') {
      push(['천천히 누를 때', `눈금 ${moved}칸`]);
      setPhase('wait'); tip(`천천히 눌렀더니 눈금 ${moved}칸이 옮겨졌어요. 물을 다시 왼쪽에 담을게요.`);
      lab.tween(1.6, (u) => fillTo(count.slow * PER * (1 - u)), () => {
        moved = 0; left = SEC; last = -9; setPhase('fast'); need(el, '[data-act="pump"]'); tip('이번에는 10초 동안 빠르게 눌러요.');
      });
      return;
    }
    if (moved <= count.slow) {
      setPhase('wait'); tip('천천히 누를 때보다 더 빠르게 눌러 봐요. 다시 해요.');
      lab.tween(1.4, (u) => fillTo(count.fast * PER * (1 - u)), () => { moved = 0; left = SEC; last = -9; setPhase('fast'); });
      return;
    }
    push(['빠르게 누를 때', `눈금 ${moved}칸`]);
    step(2); setPhase('beat'); names.forEach((n) => { n.visible = true; });
    tip(`빠르게 누르니 같은 10초에 더 많이 옮겨졌어요. ${guess === 'skip' ? '' : guess === 'more' ? '예상이 맞았어요!' : '예상과 달랐네요.'} 이제 운동 전 단추를 눌러요.`);
    need(el, '[data-act="rest"]');
  }
  function beats(k) {
    if (phase !== 'beat' && phase !== 'done') return;
    const found = BEATS.find((b) => b[0] === k); need(el, null); lab.show();
    beat = found; beatT = 0; seen.add(k);
    heart.visible = true; bulb.visible = false; names[0].userData.say('심장'); beatName.visible = true; beatName.userData.say(`1분에 ${found[2]}번`);
    el.dataset.beat = String(found[2]);
    push([found[1], `1분 맥박 ${found[2]}회`]);
    if (seen.size === BEATS.length && phase !== 'done') { setPhase('done'); el.dataset.state = 'done'; tip('운동하면 심장이 더 빨리 뛰어 혈액을 더 많이 보내요. 쉬면 처음에 가까워져요.'); }
    else if (phase !== 'done') {
      const next = BEATS.find((b) => !seen.has(b[0]));
      tip(`${found[1]}에는 1분에 ${found[2]}번 뛰어요. ‘${next[1]}’도 눌러 봐요.`); need(el, `[data-act="${next[0]}"]`);
    } else tip(`${found[1]}에는 1분에 ${found[2]}번 뛰어요.`);
  }
  lab.frames.add((dt) => {
    clock += dt;
    if (running && !(autoBeat && performance.now() - autoBeat > 800)) {   // 자동 모드를 잠깐 멈추면 시간도 멈춘다
      left = Math.max(0, left - dt); read('time', `${Math.ceil(left)}초`);
      if (left <= 0) timeUp();
    }
    sq = Math.max(0, sq - dt * (phase === 'fast' ? 5 : 2.4));
    const s = Math.sin(sq * Math.PI); sac.scale.set(0.82 + 0.1 * s, 0.62 - 0.3 * s, 0.62 - 0.18 * s);
    if (beat) {
      beatT += dt;
      const f = (beatT * beat[2] / 60) % 1, p = f < 0.35 ? Math.sin(f / 0.35 * Math.PI) : 0;
      heart.scale.setScalar(1 - 0.13 * p); flow = 0.2;
    }
    if (flow > 0) flow -= dt;
    dots.forEach(({ m, i }) => {
      m.visible = flow > 0;
      if (!m.visible) return;
      const f = (clock * (beat ? beat[2] / 90 : phase === 'fast' ? 1.5 : 0.7) + i / 5) % 1;
      // 왼쪽 관은 수조에서 펌프로, 오른쪽 관은 펌프에서 수조로
      m.position.copy(i < 5 ? curves[0].getPoint(1 - f) : curves[1].getPoint(f));
    });
  });

  dragger(el, lab, {
    pick: (ray) => {
      if (phase !== 'slow' && phase !== 'fast') return null;
      stage.root.updateMatrixWorld(true);
      return ray.intersectObject(bulb.children.find((m) => !m.visible), false)[0] ? 'bulb' : null;
    },
    down: () => press(), move: () => {}, up: () => {},
  });
  const choose = (k) => {
    if (phase !== 'guess' && !(phase === 'slow' && !running)) return;
    guess = k; step(1); setPhase('slow'); need(el, '[data-act="pump"]'); tip('먼저 10초 동안 천천히 눌러요. 펌프를 누르면 시간이 가요.');
  };
  onChoose(lab, el, { guess: choose, again: () => reset(), more: { pump: press, rest: () => beats('rest'), run: () => beats('run'), after: () => beats('after') } });
  let autoBeat = 0;   // 자동 모드가 누르는 동안 계속 새로 쓰는 시각(0이면 손으로 하는 중)
  function reset() {
    lab.clear(); guess = null; moved = 0; left = SEC; running = false; last = -9; flow = 0; rows = []; count = { slow: 0, fast: 0 }; beat = null; sq = 0; seen = new Set();
    heart.visible = false; bulb.visible = true; beatName.visible = false; names.forEach((n) => { n.visible = false; }); names[0].userData.say('펌프(심장)');
    el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed'));
    need(el, null); step(0); fillTo(0); setPhase('guess'); report();
    tip('같은 10초 동안 펌프를 빠르게 누르면 옮겨지는 물은 어떨까요?');
  }
  reset();

  // 자동 모드: 10초 동안 천천히, 빠르게 누른 다음 운동 전·직후·5분 뒤의 맥박을 본다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      if (guess === 'skip' || moved || running || rows.length) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      hint(null);
      try {
        while (phase === 'slow' || phase === 'fast' || phase === 'wait') {
          if (phase !== 'wait') {
            const gap = phase === 'slow' ? PACE.slow : 0.42;
            autoBeat = performance.now();
            if (left > 0 && clock - last >= gap) click('[data-act="pump"]');
            hint(null);
          }
          await wait(40);
        }
      } finally {
        // 10초를 다 채우기 전에 그만두면 그 횟수는 적지 않고 처음부터 다시 누르게 한다.
        autoBeat = 0;
        if ((phase === 'slow' || phase === 'fast') && (running || moved)) {
          lab.clear(); running = false; moved = 0; left = SEC; last = -9; fillTo(0); show(); need(el, '[data-act="pump"]');
          tip('10초를 처음부터 다시 재요. 펌프를 눌러요.');
        }
      }
      await wait(3000);
      for (const [key, name, n] of BEATS) {
        click(`[data-act="${key}"]`);
        if (phase !== 'done') say(`${name}에는 1분에 ${n}번 뛰어요.`);
        await wait(3000);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    rows,
    at: () => lab.screenOf(V(0, BY, 0.5)),
    pause() {},
    dispose: lab.dispose,
  };
}
