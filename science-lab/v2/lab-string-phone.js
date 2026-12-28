// 3-2 소리의 성질 「실로도 소리가 전달될까요?」
// 오른쪽 친구를 끌어 실을 팽팽하게·느슨하게 하고, 왼쪽 친구를 눌러 「안녕!」 말한다. 실 가운데를 손으로 잡아 보기도 한다.
import { open323, choiceBtns, soundBtn, onActs, need, dragger, onWall, shadows, proxy, deskMat, clamp, reduced, fontReady, screenXY } from './lab-s323-common.js';
import { autoRun } from './auto-run.js';

const H = Math.PI / 2, Y = 2.02, KX = 2.65, CUP = 1.45, LEN = (KX - CUP) * 2, NEAR = 1.6;
const ROWS = { tight: ['팽팽하게', '잘 들려요'], loose: ['느슨하게', '잘 안 들려요'], pinch: ['가운데를 손으로 잡고', '잘 안 들려요'] };
const ORDER = ['tight', 'loose', 'pinch'];
const HANDS = [[-0.14, 1.95, 0.72], [0.14, 1.95, 0.72]];

export async function mountStringPhone(el, opts = {}) {
  const lab = await open323(el, {
    name: 'stringphone', aria: '두 친구가 실 전화기를 들고 있어요. 오른쪽 친구를 좌우로 끌면 실이 팽팽해지거나 느슨해져요. 왼쪽 친구를 누르면 안녕이라고 말해요.',
    steps: ['예상하기', '말해 보기', '알아보기'],
    choices: choiceBtns(['느슨해도<br>잘 들려요', '느슨하면<br>잘 안 들려요']),
    cells: [['line', '실'], ['heard', '들리는 소리']],
    buttons: `<button type="button" class="btn s313-go s323-go" data-act="speak">"안녕!" 말하기</button><button type="button" class="btn" data-act="pinch" aria-pressed="false">실 가운데 잡기</button>${soundBtn}<button type="button" class="btn" data-act="again">처음부터</button>`,
    head: ['실', '들리는 소리'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint, sound } = lab;
  const [A, U] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-s51-u01.js'), fontReady('안녕잘들려요')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 7.6, 2.4, { color: 0xecdfc4 });

  const person = (x, turn, shirt) => {
    const g = A.child(world, x, 0, { turn, shirt, hands: HANDS });
    const cup = new THREE.Group(); cup.position.set(0, Y, CUP); cup.rotation.x = -H; g.add(cup);
    U.paperCup(cup, 0, 0, 0, 0.55);
    shadows(g); return g;
  };
  const left = person(-KX, H, 0xc8453a), right = person(KX, -H, 0x2f6b4a);
  const holder = A.child(world, 0, -0.85, { turn: 0, shirt: 0x8c4a63, hands: [[-0.5, 1.0, 0.1], [0.04, 2.02, 0.84]], elbows: [[-0.55, 1.35, 0], [0.55, 1.6, 0.5]] });
  shadows(holder); holder.visible = false;

  const cord = P.matte(0x4a3a24);
  const string = new THREE.Mesh(new THREE.BufferGeometry(), cord); string.userData.noShadow = true; world.add(string);
  let curve = null;
  const ends = () => [new THREE.Vector3(-KX + CUP, Y, 0), new THREE.Vector3(right.position.x - CUP, Y, 0)];
  function draw() {
    const [a, b] = ends(), d = b.x - a.x, slack = Math.max(0, LEN - d);
    const sag = pinched ? 0 : Math.sqrt(0.55 * slack * d);
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24, p = a.clone().lerp(b, u);
      // 가운데를 잡으면 양쪽 실이 따로 처진다
      const low = pinched ? Math.sqrt(0.55 * slack * d) * 0.6 * Math.abs(Math.sin(u * Math.PI * 2)) : sag * 4 * u * (1 - u);
      p.y -= low; pts.push(p);
    }
    curve = new THREE.CatmullRomCurve3(pts);
    string.geometry.dispose(); string.geometry = new THREE.TubeGeometry(curve, 72, 0.032, 8, false);
  }
  const speakHit = proxy(THREE, left, 1.2, 2.8, 1.0, 0, 1.4, 0);
  const moveHit = proxy(THREE, right, 1.2, 2.8, 1.2, 0, 1.4, 0.1);
  const midHit = proxy(THREE, world, 0.9, 1.3, 0.8, 0, Y - 0.3, 0);

  const dot = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), new THREE.MeshBasicMaterial({ color: 0x2456c4, transparent: true, depthWrite: false, depthTest: false })); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; m.renderOrder = 6; world.add(m); return m; };
  const dots = [dot(), dot(), dot()];
  const bubble = (text) => { const s = KIT.label(text, { size: 0.46 }); s.userData.noFrame = true; s.visible = false; world.add(s); return s; };
  const hello = bubble('안녕!'); hello.position.set(-KX + 0.35, 3.15, 0);
  const reply = bubble('잘 들려요!');

  let guess = null, rows = [], phase = 'guess', talk = null, pinched = false, fade = 0, slide = null;
  const state = () => (pinched ? 'pinch' : (right.position.x - CUP) - (-KX + CUP) >= LEN - 0.07 ? 'tight' : 'loose');
  const has = (k) => rows.some((r) => r[0] === ROWS[k][0]);
  const LINE = { tight: '팽팽해요', loose: '느슨해요', pinch: '잡았어요' };
  function changed() {
    midHit.position.x = (right.position.x - KX) / 2;
    holder.position.x = midHit.position.x; holder.visible = pinched;
    el.querySelector('[data-act="pinch"]').setAttribute('aria-pressed', String(pinched));
    read('line', LINE[state()]); draw();
  }
  function quiet() { talk = null; fade = 0; hello.visible = reply.visible = false; dots.forEach((m) => { m.visible = false; }); sound.stop(); read('heard', '?'); }
  function guide() {
    need(el, null);
    if (phase !== 'go') return hint(null);
    const s = state();
    if (!has(s)) { hint({ from: () => new THREE.Vector3(-KX, 1.5, 0.4), to: () => new THREE.Vector3(-KX, 1.5, 0.4), label: '눌러서 말하기' }); need(el, '[data-act="speak"]'); return; }
    if (!has('tight')) { if (pinched) { hint({ from: () => new THREE.Vector3(midHit.position.x, Y, 0.2), to: () => new THREE.Vector3(midHit.position.x, Y, 0.2), label: '손 놓기' }); return; } hint({ from: () => new THREE.Vector3(right.position.x, 1.4, 0.4), to: () => new THREE.Vector3(KX + 0.2, 1.4, 0.4), label: '뒤로 끌기', far: 1 }); }
    else if (!has('loose')) { hint({ from: () => new THREE.Vector3(right.position.x, 1.4, 0.4), to: () => new THREE.Vector3(NEAR + 0.2, 1.4, 0.4), label: '앞으로 끌기', far: 1 }); }
    else if (!has('pinch')) { hint({ from: () => new THREE.Vector3(midHit.position.x, state() === 'tight' ? Y : Y - 0.5, 0.2), to: () => new THREE.Vector3(midHit.position.x, state() === 'tight' ? Y : Y - 0.5, 0.2), label: '실 잡기' }); need(el, '[data-act="pinch"]'); }
    else hint(null);
  }
  function reset() {
    guess = null; rows = []; phase = 'guess'; pinched = false; slide = null; right.position.x = 1.85;
    quiet(); changed(); table(rows); step(0); el.dataset.state = 'guess'; hint(null);
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    tip('실 전화기의 실이 느슨하게 처져 있어요. 이대로 말하면 친구에게 잘 들릴까요?');
  }
  function speak() {
    if (phase === 'guess') { tip('먼저 어떻게 될지 골라요.'); need(el, '[data-guess]'); return; }
    if (talk) return;
    lab.show(); hint(null); quiet();
    talk = { t: 0, s: state(), done: false };
    hello.visible = true;
    sound.tone(330, { amp: 0.3, dur: 0.22, type: 'sawtooth', muffle: 1500 }); sound.tone(277, { amp: 0.3, dur: 0.34, type: 'sawtooth', muffle: 1300, delay: 0.24 });
    if (reduced()) talk.t = 2;
  }
  function arrive(s) {
    const good = s === 'tight';
    const [a, b] = good ? [0.22, 1500] : [0.025, 320];
    sound.tone(330, { amp: a, dur: 0.22, type: 'sawtooth', muffle: b }); sound.tone(277, { amp: a, dur: 0.34, type: 'sawtooth', muffle: b, delay: 0.24 });
    KIT.relabel(reply, good ? '"안녕!" 잘 들려요' : '어? 잘 안 들려요', { size: 0.46 });
    reply.position.set(right.position.x - 0.45, 3.15, 0); reply.visible = true; fade = 2.6;
    read('heard', ROWS[s][1]);
    if (!has(s)) { rows = ORDER.filter((k) => k === s || has(k)).map((k) => ROWS[k]); table(rows); opts.onRecord?.(rows); }
    if (phase !== 'go') return;
    if (ORDER.every(has)) {
      phase = 'done'; step(3); el.dataset.state = 'done';
      tip(`${guess === '1' ? '예상이 맞았어요! ' : ''}실이 팽팽할 때 잘 들려요. 느슨하거나 손으로 잡으면 실이 잘 떨리지 못해요.`);
    } else if (good) tip('팽팽한 실은 떨림이 잘 전해져서 잘 들려요!');
    else if (s === 'loose') tip('느슨한 실로는 잘 안 들려요. 오른쪽 친구를 뒤로 끌어 실을 팽팽하게 해요.');
    else tip('손으로 잡으니 떨림이 멈춰 잘 안 들려요.');
    guide();
  }
  function pinch() {
    if (phase === 'guess') { tip('먼저 어떻게 될지 골라요.'); need(el, '[data-guess]'); return; }
    pinched = !pinched; quiet(); changed();
    tip(pinched ? '다른 친구가 실 가운데를 잡았어요. 다시 말해 봐요.' : '손을 놓았어요. 말해 봐요.');
    guide();
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (ray.intersectObject(midHit)[0]) return { kind: 'mid' };
      if (ray.intersectObject(moveHit)[0]) return { kind: 'move' };
      if (ray.intersectObject(speakHit)[0]) return { kind: 'speak' };
      return null;
    },
    down: (h, ray) => {
      if (h.kind !== 'move') return;
      if (phase === 'guess') { h.locked = true; tip('먼저 어떻게 될지 골라요.'); need(el, '[data-guess]'); return; }
      const p = onWall(THREE, ray, 0, pt); if (!p) { h.locked = true; return; }
      h.x0 = p.x; h.k0 = right.position.x; hint(null); slide = null;
    },
    move: (h, ray) => {
      if (h.kind !== 'move' || h.locked) return;
      const p = onWall(THREE, ray, 0, pt); if (!p) return;
      const x = clamp(h.k0 + p.x - h.x0, NEAR, KX);
      if (Math.abs(x - right.position.x) < 0.01) return;
      h.moved = true; right.position.x = x; quiet(); changed();
    },
    up: (h) => {
      if (h.locked) return;
      if (h.kind === 'mid') { pinch(); return; }
      if (h.kind === 'speak') { speak(); return; }
      if (right.position.x > KX - 0.25) right.position.x = KX;
      changed();
      if (phase === 'go' && h.moved) tip(state() === 'tight' ? '실이 팽팽해졌어요. 말해 봐요.' : pinched ? '실을 잡은 채예요. 말해 봐요.' : '실이 느슨해졌어요. 말해 봐요.');
      guide();
    },
  });

  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 'guess') return;
      guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      phase = 'go'; step(1); el.dataset.state = 'go';
      tip('왼쪽 친구를 눌러 "안녕!" 하고 말해 봐요.'); guide();
    },
    speak: () => speak(),
    pinch: () => pinch(),
    sound: (b) => sound.toggle(b),
    again: () => reset(),
  });

  lab.frames.add((dt) => {
    const d = Math.min(dt, 0.05);
    if (talk) {
      talk.t += d * 0.8;
      const s = talk.s, stop = s === 'tight' ? 1 : 0.5;
      dots.forEach((m, i) => {
        const u = talk.t - i * 0.12;
        m.visible = u > 0 && u < stop && !reduced();
        if (!m.visible) return;
        m.position.copy(curve.getPointAt(clamp(u, 0, 1)));
        // 팽팽하지 않으면 가는 길에 떨림이 약해진다
        const weak = s === 'tight' ? 1 : 1 - u / stop;
        m.material.opacity = 0.25 + 0.75 * weak; m.scale.setScalar((0.45 + 0.55 * weak) * (1 - i * 0.18));
      });
      if (talk.t >= 1.1) { talk = null; dots.forEach((m) => { m.visible = false; }); arrive(s); }
    }
    if (fade > 0) { fade -= d; if (fade <= 0) hello.visible = reply.visible = false; }
  });

  stage.setView({ theta: 0, phi: 1.34, frame: [[-3.05, 0, -0.3], [3.05, 3.4, 0.3]] });
  reset();

  // 자동 모드: 느슨한 실 → 팽팽한 실 → 가운데를 잡은 실로 말한다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      const talkOnce = async () => { speak(); await until(() => !talk, 30000); hint(null); await wait(3500); };
      say('잘 들릴지 눌러서 예상해 봐요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; phase = 'go'; step(1); el.dataset.state = 'go'; }
      hint(null);
      say('느슨한 실로 "안녕!" 하고 말해요.');
      await wait(2000);
      await talkOnce();
      say('오른쪽 친구를 뒤로 보내 실을 팽팽하게 해요.');
      quiet();
      const x0 = right.position.x;
      await tween(1500, (u) => { right.position.x = x0 + (KX - x0) * u; changed(); });
      await wait(1800);
      say('팽팽한 실로 "안녕!" 하고 말해요.');
      await wait(1200);
      await talkOnce();
      pinch(); hint(null);
      await wait(2500);
      await talkOnce();
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() { sound.stop(); }, dispose: lab.dispose,
    at: (what) => screenXY(lab, what === 'right' ? new THREE.Vector3(right.position.x, 1.4, 0.4) : what === 'mid' ? new THREE.Vector3(midHit.position.x, state() === 'tight' ? Y : Y - 0.4, 0) : new THREE.Vector3(-KX, 1.5, 0.4)),
  };
}
