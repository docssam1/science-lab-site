// 3-2 소리의 성질 「책상에 귀를 대면?」
// 친구 손을 좌우로 끌어 책상을 살살 긁고, 듣는 친구의 머리를 끌어 귀를 책상에 대 본다. 앉아서 들을 때와 비교한다.
import { open323, choiceBtns, soundBtn, onActs, need, dragger, onWall, shadows, proxy, deskMat, clamp, reduced, fontReady, screenXY } from './lab-s323-common.js';
import { autoRun } from './auto-run.js';

const ROWS = { up: ['앉아서 듣기', '공기(기체)', '작게 들려요'], down: ['귀를 대고 듣기', '책상(고체)', '또렷하게 들려요'] };
const TH = 1.75, LX = -2.5, FX = 2.7, HANDZ = 1.15, OFFS = [-0.32, -0.16, 0, 0.16, 0.32], H = Math.PI / 2;
// 듣는 친구의 머리 자리(앉은 자세 / 귀를 댄 자세)
const HEAD = { up: [LX + 0.05, 2.55, 0], down: [LX + 1.32, 2.17, 0] };

export async function mountDeskEar(el, opts = {}) {
  const lab = await open323(el, {
    name: 'deskear', aria: '긴 책상 오른쪽에서 친구가 책상을 긁고, 왼쪽 친구가 들어요. 손을 끌어 긁고, 왼쪽 친구의 머리를 끌어 귀를 책상에 대요.',
    steps: ['예상하기', '긁고 듣기', '알아보기'],
    choices: choiceBtns(['더 또렷하게<br>들려요', '똑같이<br>들려요', '안<br>들려요']),
    cells: [['pose', '듣는 자세'], ['heard', '들리는 소리']],
    buttons: `${soundBtn}<button type="button" class="btn" data-act="again">처음부터</button>`,
    head: ['듣는 자세', '소리가 지나온 것', '들리는 소리'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint, sound } = lab;
  const [A, C] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-s32-u01.js'), fontReady('작게들려요또렷하게')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 7.6, 2.6, { color: 0xecdfc4 });

  // 책상
  P.box(world, 3.9, 0.16, 1.5, P.matte(0xd3a066), 0, TH - 0.08, 0, 0.05);
  for (const x of [-1.75, 1.75]) for (const z of [-0.55, 0.55]) P.box(world, 0.16, TH - 0.16, 0.16, P.matte(0xb98553), x, (TH - 0.16) / 2, z, 0.04);
  C.chair(world, LX - 0.05, 0, 0.72, H);

  // 듣는 친구: 앉은 자세와 귀를 댄 자세
  const seat = { hip: [0, 1.35, -0.05], knees: [[-0.22, 1.35, 0.6], [0.22, 1.35, 0.6]], feet: [[-0.22, 0.1, 0.65], [0.22, 0.1, 0.65]] };
  const listener = {
    up: A.child(world, LX, 0, { turn: H, shirt: 0xd9a441, ...seat, chest: [0, 1.95, 0], head: [0, 2.55, 0.05], hands: [[-0.34, 1.55, 0.55], [0.34, 1.55, 0.55]] }),
    down: A.child(world, LX, 0, { turn: H, shirt: 0xd9a441, ...seat, chest: [0, 1.85, 0.5], head: [0, 2.17, 1.32], hands: [[-0.45, 1.85, 1.2], [0.45, 1.3, 0.4]] }),
  };
  const headDown = listener.down.children.find((c) => c.isGroup && Math.abs(c.position.y - 2.17) < 0.01);
  if (headDown) headDown.rotation.z = -1.3;
  // 긁는 친구: 손 자리가 조금씩 다른 자세를 번갈아 보여 준다
  const friends = OFFS.map((o) => A.child(world, FX, 0, { turn: -H, shirt: 0x2f6b4a, hands: [[-0.45, 1.1, 0.2], [0.35, 1.85, HANDZ + o]] }));
  shadows(world);
  const handX = (i) => FX - HANDZ - OFFS[i];
  const HZ = -0.35;

  // 긁은 자리, 책상을 타고 가는 떨림, 공기로 퍼지는 소리
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3), new THREE.MeshBasicMaterial({ color: 0x8a5a35, transparent: true, opacity: 0.35, depthWrite: false }));
  mark.rotation.x = -H; mark.position.set(FX - HANDZ, TH + 0.006, HZ); mark.userData.noShadow = true; world.add(mark);
  const flat = (color) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, depthTest: false, side: THREE.DoubleSide });
  const make = (geo, color) => { const m = new THREE.Mesh(geo, flat(color)); m.userData.noShadow = true; m.userData.noFrame = true; m.visible = false; m.renderOrder = 5; world.add(m); return m; };
  const woodWaves = Array.from({ length: 6 }, () => ({ m: make(new THREE.TorusGeometry(0.66, 0.065, 8, 48, 1.7), 0x1f4fd0), t: -1, from: 0 }));
  const airWaves = Array.from({ length: 6 }, () => ({ m: make(new THREE.TorusGeometry(0.5, 0.022, 8, 40, 1.5), 0x5f86c4), t: -1, from: 0 }));

  // 귀를 댔을 때, 책상을 타고 온 떨림이 귀에 닿는 것을 보여 준다
  const glow = make(new THREE.TorusGeometry(0.3, 0.045, 8, 48), 0x1f4fd0);
  glow.position.set(HEAD.down[0] - 0.05, TH + 0.05, 0.05); glow.rotation.x = -H;
  let ping = 0;

  const say = { up: KIT.label('작게 들려요', { size: 0.44 }), down: KIT.label('또렷하게 들려요!', { size: 0.44 }) };
  Object.entries(say).forEach(([k, s]) => { s.userData.noFrame = true; s.visible = false; s.position.set(HEAD[k][0] + 0.25, HEAD[k][1] + 0.85, 0); world.add(s); });

  const headHit = proxy(THREE, world, 1.1, 1.1, 1.2, HEAD.up[0], HEAD.up[1], 0);
  const scratchHit = proxy(THREE, world, 2.0, 0.8, 1.3, FX - HANDZ + 0.1, TH + 0.1, HZ);

  let guess = null, rows = [], phase = 'guess', pose = 'up', pick = 2, strokes = 0, talk = 0, auto = null;
  const has = (k) => rows.some((r) => r[0] === ROWS[k][0]);
  function show() {
    listener.up.visible = pose === 'up'; listener.down.visible = pose === 'down';
    headHit.position.set(HEAD[pose][0], HEAD[pose][1], 0);
    friends.forEach((f, i) => { f.visible = i === pick; });
    read('pose', pose === 'up' ? '앉아서' : '귀를 책상에');
  }
  function guide() {
    need(el, null);
    if (phase !== 'go') return hint(null);
    const scratch = () => hint({ from: () => new THREE.Vector3(FX - HANDZ - 0.35, TH + 0.15, HZ), to: () => new THREE.Vector3(FX - HANDZ + 0.4, TH + 0.15, HZ), label: '좌우로 긁기', far: 1 });
    if (!has(pose)) scratch();
    else if (pose === 'up') hint({ from: () => new THREE.Vector3(...HEAD.up), to: () => new THREE.Vector3(HEAD.down[0], HEAD.down[1], 0), label: '귀를 책상에', far: 0.9 });
    else hint({ from: () => new THREE.Vector3(...HEAD.down), to: () => new THREE.Vector3(HEAD.up[0], HEAD.up[1], 0), label: '일으키기', far: 0.9 });
  }
  function reset() {
    guess = null; rows = []; phase = 'guess'; pose = 'up'; pick = 2; strokes = 0; talk = 0; auto = null; sound.stop();
    [...woodWaves, ...airWaves].forEach((w) => { w.t = -1; w.m.visible = false; });
    say.up.visible = say.down.visible = false;
    table(rows); step(0); el.dataset.state = 'guess'; show(); read('heard', '?'); hint(null);
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    tip('친구가 책상 끝을 살살 긁어요. 책상에 귀를 대면 소리가 어떻게 들릴까요?');
  }
  function stroke() {
    strokes += 1; talk = 1.6;
    const down = pose === 'down';
    sound.noise({ amp: down ? 0.55 : 0.07, dur: 0.16, hz: down ? 1400 : 2600, q: down ? 0.5 : 2 });
    const w = woodWaves.find((x) => x.t < 0), a = airWaves.find((x) => x.t < 0);
    if (w) { w.t = 0; w.from = handX(pick); }
    if (a) { a.t = 0; a.from = handX(pick); }
    say.up.visible = !down; say.down.visible = down;
    read('heard', down ? '또렷해요' : '작아요');
    if (strokes < 3 || phase === 'guess' || has(pose)) return;
    rows = ['up', 'down'].filter((k) => k === pose || has(k)).map((k) => ROWS[k]); table(rows); opts.onRecord?.(rows);
    if (phase !== 'go') return;
    if (has('up') && has('down')) {
      phase = 'done'; step(3); el.dataset.state = 'done';
      tip(`${guess === '0' ? '예상이 맞았어요! ' : ''}책상에 귀를 대면 더 또렷하게 들려요. 소리는 나무 같은 고체를 지나서도 전해져요.`);
    } else if (pose === 'up') tip('앉아서 들으니 작게 들려요. 이번에는 친구 머리를 끌어 귀를 책상에 대 봐요.');
    else tip('책상에 귀를 대니 또렷해요! 친구를 다시 일으켜 앉아서도 들어 봐요.');
    guide();
  }
  function setPose(next) {
    if (next === pose) return;
    pose = next; strokes = 0; talk = 0; say.up.visible = say.down.visible = false; read('heard', '?'); show();
    if (phase === 'go') tip(has(pose) ? '이 자세는 들어 봤어요. 다른 자세로 바꿔 봐요.' : pose === 'down' ? '귀를 책상에 댔어요. 다시 책상을 긁어요.' : '바르게 앉았어요. 책상을 긁어 봐요.');
    guide();
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (ray.intersectObject(headHit)[0]) return { kind: 'head' };
      if (ray.intersectObject(scratchHit)[0]) return { kind: 'scratch' };
      return null;
    },
    down: (h, ray) => {
      if (phase === 'guess') { h.locked = true; tip('먼저 어떻게 들릴지 골라요.'); need(el, '[data-guess]'); return; }
      const p = onWall(THREE, ray, h.kind === 'head' ? 0 : HZ, pt); if (!p) { h.locked = true; return; }
      h.x0 = p.x; h.y0 = p.y; h.last = p.x; h.run = 0; h.moved = false; hint(null); auto = null;
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, h.kind === 'head' ? 0 : HZ, pt); if (!p) return;
      if (h.kind === 'head') {
        const dx = p.x - h.x0, dy = p.y - h.y0;
        if (Math.hypot(dx, dy) > 0.15) h.moved = true;
        if (pose === 'up' && (dx > 0.45 || dy < -0.3)) { setPose('down'); hint(null); h.x0 = p.x; h.y0 = p.y; }
        else if (pose === 'down' && (dx < -0.45 || dy > 0.3)) { setPose('up'); hint(null); h.x0 = p.x; h.y0 = p.y; }
        return;
      }
      const x = clamp(p.x, handX(4), handX(0));
      let best = 0; OFFS.forEach((o, i) => { if (Math.abs(handX(i) - x) < Math.abs(handX(best) - x)) best = i; });
      if (best !== pick) { pick = best; show(); }
      h.run += Math.abs(x - h.last); h.last = x;
      if (h.run > 0.3) { h.run = 0; h.moved = true; stroke(); }
    },
    up: (h) => {
      if (h.locked) return;
      if (!h.moved) {
        if (h.kind === 'head') setPose(pose === 'up' ? 'down' : 'up');
        else auto = { n: 0, t: 0 };
      }
      guide();
    },
  });

  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 'guess') return;
      guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      phase = 'go'; step(1); el.dataset.state = 'go';
      tip('먼저 바르게 앉아서 들어요. 오른쪽 친구의 손을 좌우로 끌어 책상을 긁어요.'); guide();
    },
    sound: (b) => sound.toggle(b),
    again: () => reset(),
  });

  lab.frames.add((dt) => {
    const d = Math.min(dt, 0.05);
    if (auto) {
      auto.t += d;
      if (auto.t > 0.22) { auto.t = 0; auto.n += 1; pick = auto.n % 2 ? 1 : 3; show(); stroke(); if (auto && auto.n >= 3) { auto = null; pick = 2; show(); } }
    }
    const ear = HEAD[pose];
    woodWaves.forEach((w) => {
      if (w.t < 0) return;
      w.t += d * 1.35;
      const u = Math.min(1, w.t), end = LX + 1.55;
      w.m.visible = !reduced() && u < 1;
      // 책상 윗면 위를 따라 왼쪽으로 가는 반원 모양 물결
      w.m.position.set(w.from + (end - w.from) * u, TH + 0.02, HZ * (1 - u));
      w.m.rotation.set(-H, 0, Math.PI - 0.85);
      w.m.material.opacity = 0.95 * (1 - u * 0.2);
      if (w.t >= 1) { w.t = -1; if (pose === 'down') ping = 0.45; }
    });
    if (ping > 0) { ping -= d; const u = 1 - Math.max(0, ping) / 0.45, k = 1 + u * 1.3; glow.visible = !reduced() && ping > 0; glow.scale.set(k, k, 1); glow.material.opacity = 1 - u * 0.7; } else glow.visible = false;
    airWaves.forEach((w) => {
      if (w.t < 0) return;
      w.t += d * 1.2;
      const u = Math.min(1, w.t), size = 0.6 + u * 1.5;
      w.m.visible = !reduced() && u < 1;
      w.m.position.set(w.from + (ear[0] + 0.5 - w.from) * u, TH + 0.45 + (ear[1] - TH - 0.45) * u, HZ * (1 - u));
      w.m.scale.set(size, size, 1); w.m.rotation.z = Math.PI - 0.75;
      // 공기로 퍼지는 소리는 멀리 갈수록 옅어진다
      w.m.material.opacity = 0.85 * (1 - u) * (1 - u) + 0.08;
      if (w.t >= 1) w.t = -1;
    });
    if (talk > 0) { talk -= d; if (talk <= 0) say.up.visible = say.down.visible = false; }
  });

  stage.setView({ theta: -0.08, phi: 1.24, frame: [[-3.15, 0, -0.5], [3.15, 3.55, 0.5]] });
  reset();

  // 자동 모드: 앉아서 한 번, 귀를 대고 한 번 긁는 소리를 듣는다
  const autoMode = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until }) => {
      reset();
      say('어떻게 들릴지 눌러서 예상해 봐요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; phase = 'go'; step(1); el.dataset.state = 'go'; }
      hint(null);
      for (const p of ['up', 'down']) {
        setPose(p); hint(null);
        say(p === 'up' ? '바르게 앉아서 들어요. 친구가 책상을 살살 긁어요.' : '이번에는 귀를 책상에 대고 들어요.');
        await wait(2500);
        for (let n = 0; n < 2; n++) {
          auto = { n: 0, t: 0 };
          await until(() => !auto, 30000); hint(null);
          await wait(1200);
        }
        if (phase !== 'done') say('앉아서 들으니 작게 들려요.');
        await wait(3000);
      }
    },
  });
  stage._cleanups.push(() => autoMode.stop());

  return {
    get rows() { return rows; }, pause() { sound.stop(); }, dispose: lab.dispose,
    at: (what) => screenXY(lab, what === 'head' ? new THREE.Vector3(...HEAD[pose]) : new THREE.Vector3(FX - HANDZ, TH + 0.1, HZ)),
    point: (x, y, z) => screenXY(lab, new THREE.Vector3(x, y, z)),
  };
}
