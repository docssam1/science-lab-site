// 3-2 감염병과 건강한 생활 「감염병 예방과 실천」 — 기침 예절
// 손바닥·휴지·옷소매 안쪽으로 가리고 기침한 뒤, 친구를 끌어 문손잡이를 잡게 한다. 무엇이 옮겨 가는지 비교한다.
import { open323, choiceBtns, soundBtn, onActs, need, dragger, onWall, shadows, proxy, deskMat, clamp, reduced, fontReady, screenXY } from './lab-s323-common.js';
import { autoRun } from './auto-run.js';

const WAYS = {
  hand: { name: '손바닥', row: ['손바닥', '손바닥', '옮겨 갔어요'] },
  tissue: { name: '휴지', row: ['휴지', '휴지(버리고 손 씻기)', '안 옮겨 갔어요'] },
  sleeve: { name: '옷소매 안쪽', row: ['옷소매 안쪽', '옷소매', '안 옮겨 갔어요'] },
};
const ORDER = ['hand', 'tissue', 'sleeve'];
const HOME = -0.85, TURN = 0.4, KNOB = { x: 1.42, y: 1.34, z: 0.2 }, REACH_TURN = 1.28, AT = KNOB.x - 0.8;
const SHIRT = 0x3d7dd8, HAIR = 0x2a201a;

export async function mountCoughCover(el, opts = {}) {
  const lab = await open323(el, {
    name: 'coughcover', aria: '친구가 기침을 가리는 방법을 고르고, 기침한 뒤 문 쪽으로 끌어 문손잡이를 잡게 해요.',
    steps: ['예상하기', '기침하기', '손잡이'],
    choices: choiceBtns(['손잡이에도<br>옮겨 가요', '손잡이는<br>깨끗해요']),
    cells: [['way', '가린 곳'], ['knob', '문손잡이']],
    buttons: `${ORDER.map((k) => `<button type="button" class="btn s323-len" data-act="way" data-way="${k}" aria-pressed="false">${WAYS[k].name}</button>`).join('')}<button type="button" class="btn s313-go s323-go" data-act="cough" hidden>콜록! 기침하기</button><button type="button" class="btn s313-go s323-go" data-act="wash" hidden>휴지 버리고 손 씻기</button>${soundBtn}<button type="button" class="btn" data-act="again">처음부터</button>`,
    head: ['가린 곳', '묻은 곳', '문손잡이'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint, sound } = lab;
  const [A, M] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-s32-u04.js'), fontReady('손잡이에옮겨갔어요친구손에도깨끗해')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 4.9, 2.4, { color: 0xecdfc4 });
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // 문과 손잡이
  const door = new THREE.Group(); world.add(door);
  P.box(door, 1.2, 3.0, 0.14, P.matte(0xc99a62), 1.85, 1.5, -0.02, 0.03);
  for (const y of [0.85, 2.15]) P.box(door, 0.78, 0.92, 0.05, P.matte(0xb98553), 1.95, y, 0.06, 0.03);
  for (const x of [1.2, 2.5]) P.box(door, 0.1, 3.1, 0.22, P.matte(0x8a5a35), x, 1.55, -0.02, 0.02);
  P.box(door, 1.4, 0.12, 0.22, P.matte(0x8a5a35), 1.85, 3.1, -0.02, 0.02);
  P.cyl(door, 0.05, 0.05, 0.16, P.metal(0xcfd6dc), KNOB.x, KNOB.y, 0.12).rotation.x = Math.PI / 2;
  P.mesh(door, new THREE.SphereGeometry(0.13, 28, 20), P.metal(0xd9b25a, { roughness: 0.25 }), KNOB.x, KNOB.y, KNOB.z);
  shadows(door);

  const germMat = new THREE.MeshStandardMaterial({ color: 0x8b3fd1, roughness: 0.35, emissive: 0x3d1470, emissiveIntensity: 0.55 });
  const germGeo = new THREE.SphereGeometry(1, 12, 10);
  function germs(parent, c, spread, n = 14, r = 0.042, seed = 0) {
    const g = new THREE.Group(); parent.add(g);
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(germGeo, germMat); m.position.set(c[0] + (rnd(i + seed) - 0.5) * spread[0], c[1] + (rnd(i + seed + 40) - 0.5) * spread[1], c[2] + (rnd(i + seed + 80) - 0.5) * spread[2]); m.scale.setScalar(r * (0.7 + 0.7 * rnd(i + seed + 120))); m.userData.noShadow = true; g.add(m); }
    return g;
  }
  const knobGerms = germs(door, [KNOB.x - 0.02, KNOB.y, KNOB.z + 0.09], [0.22, 0.22, 0.1], 16, 0.036, 7);
  knobGerms.visible = false;

  const stand = [[-0.5, 1.0, 0.1], [0.5, 1.0, 0.1]];
  const build = (pose, shirt = SHIRT, hair = HAIR) => { const g = A.child(world, 0, 0, { turn: 0, shirt, hair, ...pose }); shadows(g); g.visible = false; return g; };
  const tissueBox = (g, x, y, z) => P.box(g, 0.44, 0.3, 0.07, P.matte(0xfdfdfb), x, y, z, 0.03);
  const poses = {
    stand: build({ hands: stand }),
    coverHand: build({ head: [0, 2.14, 0.1], tilt: 0.12, elbows: [[-0.5, 1.3, 0.05], [0.46, 1.38, 0.3]], hands: [[-0.5, 1.0, 0.1], [0.05, 1.99, 0.52]] }),
    showHand: build({ elbows: [[-0.5, 1.3, 0.05], [0.58, 1.28, 0.25]], hands: [[-0.5, 1.0, 0.1], [0.42, 1.55, 0.66]] }),
    coverTissue: build({ head: [0, 2.14, 0.1], tilt: 0.12, elbows: [[-0.55, 1.4, 0.25], [0.55, 1.4, 0.25]], hands: [[-0.16, 1.92, 0.52], [0.16, 1.92, 0.52]] }),
    showTissue: build({ elbows: [[-0.55, 1.3, 0.2], [0.55, 1.3, 0.2]], hands: [[-0.2, 1.45, 0.66], [0.2, 1.45, 0.66]] }),
    coverSleeve: M.cougher(world, 0, 0, { turn: 0, shirt: SHIRT, cover: true, hair: HAIR }),
    showSleeve: build({ elbows: [[-0.5, 1.3, 0.05], [0.62, 1.42, 0.3]], hands: [[-0.5, 1.0, 0.1], [-0.12, 1.55, 0.7]] }),
    reach: build({ hands: [[-0.5, 1.0, 0.1], [0.3, 1.32, 0.78]] }),
  };
  shadows(poses.coverSleeve);
  tissueBox(poses.coverTissue, 0, 1.98, 0.6); tissueBox(poses.showTissue, 0, 1.55, 0.74);
  const marks = {
    showHand: germs(poses.showHand, [0.42, 1.62, 0.76], [0.2, 0.24, 0.08]),
    showTissue: germs(poses.showTissue, [0, 1.55, 0.79], [0.34, 0.22, 0.04], 14, 0.038, 3),
    showSleeve: germs(poses.showSleeve, [0.27, 1.5, 0.62], [0.42, 0.14, 0.1], 14, 0.042, 11),
    reachHand: germs(poses.reach, [0.31, 1.36, 0.88], [0.2, 0.2, 0.12], 12, 0.04, 19),
  };
  const friend = A.child(world, AT, KNOB.z + 0.09, { turn: REACH_TURN, shirt: 0xf2b234, hair: 0x5a3b28, hands: [[-0.5, 1.0, 0.1], [0.3, 1.32, 0.78]] });
  shadows(friend); friend.visible = false;
  const friendGerms = germs(friend, [0.31, 1.36, 0.88], [0.2, 0.2, 0.12], 10, 0.04, 29);

  // 휴지통
  const bin = new THREE.Group(); bin.position.set(-1.72, 0, 0.3); world.add(bin);
  P.lathe(bin, [[0, 0], [0.24, 0], [0.32, 0.62], [0.28, 0.62], [0.22, 0.05], [0, 0.05]], P.paint(0x6b7785, { side: THREE.DoubleSide }));
  const used = P.box(bin, 0.26, 0.18, 0.22, P.matte(0xfdfdfb), 0, 0.6, 0, 0.07); used.visible = false;
  shadows(bin);

  const spray = Array.from({ length: 36 }, () => { const m = new THREE.Mesh(germGeo, germMat); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; world.add(m); return m; });
  const foam = new THREE.Group(); foam.visible = false; foam.userData.noFrame = true; world.add(foam);
  const bubble = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.06, transparent: true, opacity: 0.8, clearcoat: 1, depthWrite: false });
  for (let i = 0; i < 26; i++) { const b = new THREE.Mesh(germGeo, bubble); b.position.set((rnd(i) - 0.5) * 0.7, (rnd(i + 3) - 0.5) * 0.4, (rnd(i + 7) - 0.5) * 0.3); b.scale.setScalar(0.05 + 0.07 * rnd(i + 9)); b.userData.noShadow = true; foam.add(b); }
  const knobSay = KIT.label('손잡이에 옮겨 갔어요', { size: 0.4 }); knobSay.userData.noFrame = true; knobSay.visible = false; knobSay.position.set(1.0, 3.3, 0.3); world.add(knobSay);
  const coughSay = KIT.label('콜록!', { size: 0.44 }); coughSay.userData.noFrame = true; coughSay.visible = false; world.add(coughSay);

  const grab = proxy(THREE, world, 1.3, 2.8, 1.3, HOME, 1.4, 0);
  const knobHit = proxy(THREE, world, 0.8, 0.9, 0.7, KNOB.x, KNOB.y, KNOB.z);
  let guess = null, rows = [], phase = 'guess', way = '', pos = HOME, pose = '', anim = null;
  const has = (k) => rows.some((r) => r[0] === WAYS[k].name);
  const at = () => new THREE.Vector3(pos, 1.5, 0.5);

  function setPose(name, x = pos) {
    pose = name; pos = x;
    Object.entries(poses).forEach(([k, g]) => { g.visible = k === name; g.position.set(x, 0, name === 'reach' ? KNOB.z + 0.09 : 0); g.rotation.y = name === 'reach' ? REACH_TURN : name === 'stand' && x > HOME + 0.3 ? 0.9 : TURN; });
    grab.position.x = x;
  }
  const q = (s) => el.querySelector(s);
  function guide() {
    need(el, null);
    q('[data-act="cough"]').hidden = phase !== 'cough';
    q('[data-act="wash"]').hidden = phase !== 'wash';
    el.querySelectorAll('[data-act="way"]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.way === way)); b.disabled = phase === 'guess' || !!anim; });
    if (phase === 'cough') { need(el, '[data-act="cough"]'); hint({ from: at, to: at, label: '눌러서 기침' }); return; }
    if (phase === 'wash') { need(el, '[data-act="wash"]'); hint(null); return; }
    if (phase === 'walk') { hint({ from: at, to: () => new THREE.Vector3(AT, 1.5, 0.5), label: '문으로 끌기', far: 1 }); return; }
    hint(null);
    if (phase === 'result') { const n = ORDER.find((k) => !has(k)); if (n) need(el, `[data-way="${n}"]`); }
  }
  function choose(k) {
    if (phase === 'guess' || anim) return;
    way = k; phase = 'cough'; knobGerms.visible = false; knobSay.visible = false; friend.visible = false; used.visible = false; marks.reachHand.visible = false;
    setPose('stand', HOME); read('way', WAYS[k].name); read('knob', '?'); step(1); el.dataset.state = 'cough';
    tip(`${k === 'hand' ? '손바닥으로' : k === 'tissue' ? '휴지로' : '옷소매 안쪽으로'} 가리기를 골랐어요. 친구를 눌러 기침해요.`); guide();
  }
  const coverPose = () => ({ hand: 'coverHand', tissue: 'coverTissue', sleeve: 'coverSleeve' }[way]);
  const showPose = () => ({ hand: 'showHand', tissue: 'showTissue', sleeve: 'showSleeve' }[way]);
  function cough() {
    if (phase !== 'cough' || anim) return;
    lab.show(); hint(null); setPose(coverPose(), HOME);
    anim = { kind: 'cough', t: 0 };
    coughSay.position.set(HOME - 0.55, 3.05, 0.3); coughSay.visible = true;
    for (const [delay, hz] of [[0, 700], [0.3, 560]]) sound.noise({ amp: 0.45, dur: 0.18, hz, q: 1.1, delay });
    guide();
  }
  function wash() {
    if (phase !== 'wash' || anim) return;
    hint(null); used.visible = true; setPose('stand', HOME);
    anim = { kind: 'wash', t: 0 }; foam.visible = true; foam.position.set(HOME + 0.1, 1.1, 0.45);
    for (let i = 0; i < 6; i++) sound.noise({ amp: 0.1, dur: 0.14, hz: 3000 + i * 240, q: 3, delay: i * 0.13 });
    tip('휴지는 휴지통에 버리고, 손을 씻어요.'); guide();
  }
  function touch() {
    hint(null); phase = 'touch'; el.dataset.state = 'wait';
    setPose('reach', AT); marks.reachHand.visible = way === 'hand';
    const dirty = way === 'hand';
    anim = { kind: 'touch', t: 0, dirty, seen: false };
    guide();
  }
  function result() {
    anim = null; phase = 'result'; step(2); el.dataset.state = 'result';
    const k = way;
    rows = ORDER.filter((o) => o === k || has(o)).map((o) => WAYS[o].row); table(rows); opts.onRecord?.(rows);
    if (ORDER.every(has)) {
      step(3); el.dataset.state = 'done';
      tip(`${guess === '0' ? '예상이 맞았어요! ' : ''}손바닥으로 가리면 물건에 옮겨 가요. 휴지나 옷소매 안쪽으로 가려요!`);
    } else if (k === 'hand') tip('손에 묻은 것이 손잡이로, 친구 손으로 옮겨 갔어요! 다른 방법을 골라요.');
    else if (k === 'tissue') tip('휴지를 버리고 손을 씻어서 손잡이에 안 옮겨 갔어요. 다른 방법도 해 봐요.');
    else tip('옷소매는 손으로 만지는 일이 적어 손잡이에 안 옮겨 갔어요. 다른 방법도 해 봐요.');
    guide();
  }
  function reset() {
    guess = null; rows = []; phase = 'guess'; way = ''; anim = null; sound.stop();
    knobGerms.visible = friend.visible = knobSay.visible = coughSay.visible = foam.visible = used.visible = marks.reachHand.visible = false;
    spray.forEach((m) => { m.visible = false; });
    setPose('stand', HOME); table(rows); read('way', '?'); read('knob', '?'); step(0); el.dataset.state = 'guess';
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    tip('손바닥으로 기침을 가린 뒤 문손잡이를 잡으면 어떻게 될까요?'); guide();
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (anim) return null;
      if (ray.intersectObject(grab)[0]) return { kind: 'kid' };
      if (ray.intersectObject(knobHit)[0]) return { kind: 'knob' };
      return null;
    },
    down: (h, ray) => {
      if (phase === 'guess') { h.locked = true; tip('먼저 어떻게 될지 골라요.'); need(el, '[data-guess]'); return; }
      const p = onWall(THREE, ray, 0.3, pt); h.x0 = p ? p.x : 0; h.k0 = pos; h.moved = false;
    },
    move: (h, ray) => {
      if (h.locked || h.kind !== 'kid' || phase !== 'walk') return;
      const p = onWall(THREE, ray, 0.3, pt); if (!p) return;
      const x = clamp(h.k0 + p.x - h.x0, HOME, AT);
      if (Math.abs(x - h.k0) > 0.08) { h.moved = true; hint(null); }
      if (!h.moved) return;
      pos = x; grab.position.x = x; poses[pose].position.x = x;
    },
    up: (h) => {
      if (h.locked) return;
      if (phase === 'cough' && h.kind === 'kid') { cough(); return; }
      if (phase === 'walk') {
        if (h.kind === 'knob' || pos > AT - 0.4) { touch(); return; }
        tip('친구를 문손잡이 앞까지 끌어요.'); guide(); return;
      }
      if (phase === 'result' || phase === 'done') tip('아래에서 가리는 방법을 골라요.');
    },
  });

  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 'guess') return;
      guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      phase = 'result'; step(1); el.dataset.state = 'go'; guide();
      tip('기침을 가리는 방법을 하나 골라요. 먼저 「손바닥」을 눌러 봐요.'); need(el, '[data-way="hand"]');
    },
    way: (b) => choose(b.dataset.way),
    cough: () => cough(),
    wash: () => wash(),
    sound: (b) => sound.toggle(b),
    again: () => reset(),
  });

  const mouth = new THREE.Vector3(), aim = new THREE.Vector3();
  const COVER = { coverHand: [0.05, 2.0, 0.5], coverTissue: [0, 1.98, 0.56], coverSleeve: [0.0, 1.98, 0.6] };
  lab.frames.add((dt, t) => {
    const d = Math.min(dt, 0.05);
    if (!anim) return;
    anim.t += reduced() ? 3 : d;
    if (anim.kind === 'cough') {
      const g = poses[pose], c = COVER[pose];
      g.updateMatrixWorld(true);
      g.localToWorld(mouth.set(0, 2.02, 0.36)); g.localToWorld(aim.set(...c));
      spray.forEach((m, i) => {
        const u = anim.t * 1.9 - rnd(i + 2) * 0.7;
        m.visible = u > 0 && u < 1 && !reduced();
        if (!m.visible) return;
        const e = u * u * (3 - 2 * u), far = 0.55;
        m.position.lerpVectors(mouth, aim, e);
        m.position.x += (rnd(i) - 0.5) * far * e; m.position.y += (rnd(i + 31) - 0.5) * far * e; m.position.z += Math.sin(u * Math.PI) * 0.3 + rnd(i + 17) * 0.1;
        m.scale.setScalar(0.03 + 0.03 * rnd(i + 5));
      });
      if (anim.t >= 1.3) {
        anim = null; coughSay.visible = false; spray.forEach((m) => { m.visible = false; });
        setPose(showPose(), HOME);
        if (way === 'tissue') { phase = 'wash'; el.dataset.state = 'wash'; tip('침방울이 휴지에 묻었어요. 휴지를 버리고 손을 씻어요.'); }
        else { phase = 'walk'; el.dataset.state = 'walk'; tip(`침방울이 ${way === 'hand' ? '손바닥' : '옷소매'}에 묻었어요. 친구를 끌어 문손잡이를 잡게 해요.`); }
        guide();
      }
    } else if (anim.kind === 'wash') {
      foam.children.forEach((b, i) => { b.position.y += Math.sin(t * 8 + i) * 0.002; });
      if (anim.t >= 1.4) { anim = null; foam.visible = false; phase = 'walk'; el.dataset.state = 'walk'; tip('손이 깨끗해졌어요. 친구를 끌어 문손잡이를 잡게 해요.'); guide(); }
    } else if (anim.kind === 'touch') {
      if (anim.t > 0.6 && !anim.seen) {
        anim.seen = true; knobGerms.visible = anim.dirty; marks.reachHand.visible = anim.dirty;
        KIT.relabel(knobSay, anim.dirty ? '손잡이에 옮겨 갔어요' : '손잡이는 깨끗해요', { size: 0.4 }); knobSay.visible = true;
        read('knob', anim.dirty ? '옮겨 갔어요' : '깨끗해요');
        sound.tone(anim.dirty ? 300 : 700, { amp: 0.18, dur: 0.35, type: 'sine' });
      }
      // 다음 친구가 같은 손잡이를 잡는다
      if (anim.t > 1.7 && pose === 'reach') { setPose('stand', HOME); friend.visible = true; friendGerms.visible = false; }
      if (anim.t > 2.3) { friendGerms.visible = anim.dirty; KIT.relabel(knobSay, anim.dirty ? '친구 손에도 묻었어요' : '친구 손도 깨끗해요', { size: 0.4 }); }
      if (anim.t > 3) result();
    }
  });

  stage.setView({ theta: 0, phi: 1.3, frame: [[-1.95, 0, -0.2], [2.45, 3.4, 0.5]] });
  reset();

  // 자동 모드: 손바닥 → 휴지 → 옷소매 안쪽을 차례로 해 본다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      say('문손잡이에도 옮겨 갈지 눌러서 예상해 봐요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; phase = 'result'; step(1); el.dataset.state = 'go'; guide(); }
      hint(null);
      for (const k of ORDER) {
        choose(k); hint(null);
        await wait(2000);
        cough(); await until(() => !anim, 30000); hint(null);
        await wait(2000);
        if (phase === 'wash') { wash(); await until(() => !anim, 30000); hint(null); await wait(1500); }
        say('친구를 문손잡이 앞까지 데려가요.');
        const x0 = pos;
        await tween(1300, (u) => { pos = x0 + (AT - x0) * u; grab.position.x = pos; poses[pose].position.x = pos; });
        touch();
        await until(() => !anim, 30000); hint(null);
        await wait(3000);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() { sound.stop(); }, dispose: lab.dispose,
    at: () => screenXY(lab, at()),
    goal: () => screenXY(lab, new THREE.Vector3(AT, 1.5, 0.5)),
  };
}
