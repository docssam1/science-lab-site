// 3-2 감염병과 건강한 생활 「감염병 예방과 실천」 — 손 씻기
// 손을 손가락으로 문질러 반짝이를 씻어 낸다. 물로만 씻을 때와 비누로 구석구석 씻을 때를 비교한다.
import { open323, choiceBtns, soundBtn, onActs, need, dragger, shadows, proxy, clamp, reduced, fontReady, screenXY } from './lab-s323-common.js';
import { autoRun } from './auto-run.js';

const FINGERS = [[-0.45, 1.46], [-0.15, 1.66], [0.16, 1.58], [0.46, 1.36]];
const PARTS = [['palm', '손바닥'], ['back', '손등'], ['gap', '손가락 사이'], ['thumb', '엄지'], ['tip', '손톱 밑·손끝']];
const H = Math.PI / 2;

export async function mountHandWash(el, opts = {}) {
  const lab = await open323(el, {
    name: 'handwash', aria: '반짝이가 묻은 손과 수도꼭지. 손가락으로 손을 문질러 씻고, 손 뒤집기 단추로 손바닥과 손등을 바꿔 봐요.',
    steps: ['예상하기', '물로만', '비누로'],
    choices: choiceBtns(['물로만 씻어도<br>다 씻겨요', '물로만 씻으면<br>남아요']),
    cells: [['side', '보이는 쪽'], ['left', '남은 반짝이']],
    buttons: '<button type="button" class="btn s313-go s323-go" data-act="soap" hidden>비누 묻히기</button><button type="button" class="btn" data-act="flip">손 뒤집기</button><button type="button" class="btn" data-act="rinse" hidden>물로 헹구기</button>' + `${soundBtn}<button type="button" class="btn" data-act="again">처음부터</button>`,
    head: ['씻는 방법', '남은 곳'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint, sound } = lab;
  const [M, G] = await Promise.all([import('../tools/textbook-3d/parts-s51-u04.js'), import('../tools/textbook-3d/parts-s32-u04.js'), fontReady('손바닥손등')]);
  if (!el.isConnected) return {};
  el.querySelector('.mg-task').insertAdjacentHTML('afterend', `<ul class="s323-chips" aria-live="polite" hidden>${PARTS.map(([k, n]) => `<li data-part="${k}">${n}</li>`).join('')}</ul>`);
  const world = new THREE.Group(); stage.root.add(world);
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // 세면대
  const basin = new THREE.Group(); basin.position.set(0, -1.05, 0.05); basin.scale.set(1, 1, 1.18); basin.userData.noFrame = true; world.add(basin);
  P.lathe(basin, [[0, 0.02], [1.2, 0.08], [1.72, 0.55], [1.86, 0.62], [1.74, 0.68], [1.6, 0.6], [1.12, 0.2], [0, 0.14]], P.paint(0xf6f4ee, { side: THREE.DoubleSide }));
  P.cyl(basin, 0.16, 0.16, 0.03, P.metal(0xaab6bb), 0, 0.16, 0);

  // 손: 손목에서 손끝으로 +x. 처음에는 손바닥이 위를 본다
  const holder = new THREE.Group(); holder.rotation.y = H; holder.position.set(0, 0, 0.45); world.add(holder);
  const roll = new THREE.Group(); holder.add(roll);
  const hand = M.hand(roll, [0, 0, 0], [0, 0, 0], { curl: 0.02, fingers: FINGERS, arm: 0.95 });
  const skin = hand.children[0];
  // 소매를 길게 덧대어 팔 끝을 가린다
  const sleeve = P.cyl(hand, 0.47, 0.5, 0.95, P.matte(0x2f6b4a), -1.38, 0, 0); sleeve.rotation.z = -H;
  const ray = new THREE.Raycaster();
  // 손 표면의 점 찾기(side 1: 손등 쪽, -1: 손바닥 쪽)
  const onSkin = (x, z, side) => {
    hand.updateMatrixWorld(true);
    const from = hand.localToWorld(new THREE.Vector3(x, 3 * side, z)), to = hand.localToWorld(new THREE.Vector3(x, 0, z));
    ray.set(from, to.sub(from).normalize());
    const hit = ray.intersectObject(skin)[0];
    return hit ? hand.worldToLocal(hit.point.clone()) : null;
  };
  // 손톱(손등 쪽)과 손금(손바닥 쪽)
  const nail = P.matte(0xf6c9bd, { roughness: 0.3 });
  [...FINGERS, [-0.76, 0.96]].forEach(([z, L], i) => {
    const thumb = i === 4, p = onSkin(thumb ? 0.84 : L - 0.1, thumb ? -0.75 : z * 1.05, 1);
    if (!p) return;
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), nail); m.scale.set(0.11, 0.03, 0.062); m.position.copy(p); if (thumb) m.rotation.y = 0.35; hand.add(m);
  });
  const crease = P.matte(0xd29a7c, { roughness: 0.7 });
  for (const line of [[[0.62, -0.34], [0.55, -0.1], [0.6, 0.14], [0.72, 0.34]], [[0.46, -0.36], [0.34, -0.12], [0.32, 0.14], [0.36, 0.3]], [[0.5, -0.38], [0.24, -0.26], [0.06, -0.06], [0.0, 0.14]]]) {
    const pts = line.map(([x, z]) => onSkin(x, z, -1)).filter(Boolean);
    if (pts.length > 2) P.tube(hand, pts, 0.011, crease);
  }
  shadows(hand);

  // 반짝이
  const dots = [];
  const gold = G.gold, chip = new THREE.OctahedronGeometry(0.052);
  function dot(part, side, x, z) {
    const p = onSkin(x, z, side); if (!p) return;
    p.y += side * 0.022;
    const m = new THREE.Mesh(chip, gold); m.position.copy(p); m.rotation.set(rnd(dots.length) * 3, rnd(dots.length + 7) * 3, 0); m.userData.noShadow = true; hand.add(m);
    dots.push({ m, part, side, rub: 0, gone: false, easy: rnd(dots.length + 3) < 0.38 });
  }
  for (let i = 0; i < 16; i++) { const x = 0.14 + 0.56 * ((i % 4) / 3) + (rnd(i) - 0.5) * 0.08, z = -0.28 + 0.56 * (Math.floor(i / 4) / 3) + (rnd(i + 20) - 0.5) * 0.08; dot('palm', -1, x, z); dot('back', 1, x, z); }
  [-0.3, 0.005, 0.31].forEach((z) => { for (const x of [0.8, 0.95, 1.1]) { dot('gap', -1, x, z); dot('gap', 1, x, z); } });
  [[0.34, -0.52], [0.5, -0.64], [0.66, -0.7], [0.8, -0.73], [0.92, -0.75]].forEach(([x, z]) => { dot('thumb', -1, x, z); dot('thumb', 1, x + 0.03, z + 0.03); });
  FINGERS.forEach(([z, L]) => { dot('tip', -1, L - 0.04, z * 1.06); dot('tip', -1, L - 0.2, z * 1.05 + 0.02); dot('tip', 1, L + 0.03, z * 1.06); dot('tip', 1, L - 0.02, z * 1.06 + 0.06); });
  roll.rotation.x = Math.PI;

  // 거품
  const bubbleMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.74, clearcoat: 1, depthWrite: false });
  const bubbles = Array.from({ length: 90 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), bubbleMat); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; hand.add(m); return m; });
  let nextBubble = 0;
  const foamAt = (p, side) => { for (let i = 0; i < 2; i++) { const b = bubbles[nextBubble % bubbles.length], n = nextBubble++; b.visible = true; b.position.set(p.x + (rnd(n) - 0.5) * 0.24, p.y + side * (0.04 + 0.03 * rnd(n + 2)), p.z + (rnd(n + 5) - 0.5) * 0.24); b.scale.setScalar(0.045 + 0.055 * rnd(n + 9)); } };
  const clearFoam = () => { bubbles.forEach((b) => { b.visible = false; }); nextBubble = 0; };

  // 수도꼭지와 물줄기
  const tap = new THREE.Group(); tap.position.set(0, 0, -1.95); tap.userData.noFrame = true; world.add(tap);
  P.tube(tap, [[0, -0.55, -0.25], [0, 1.0, -0.25], [0, 1.45, 0.05], [0, 1.45, 0.45], [0, 1.22, 0.62]], 0.13, P.paint(0xbcc9d1, { roughness: 0.18, metalness: 0.3 }));
  const water = new THREE.MeshPhysicalMaterial({ color: 0x67c3ec, roughness: 0.08, transparent: true, opacity: 0.6, clearcoat: 1, depthWrite: false });
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, 1.1, 20, 1, true), water); stream.position.set(0, 0.66, 0.62); stream.userData.noShadow = true; tap.add(stream);
  const drops = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), water); m.userData.noShadow = true; m.userData.noFrame = true; world.add(m); return m; });
  let running = 0;
  const flow = (on) => { stream.visible = on; drops.forEach((m) => { m.visible = on && !reduced(); }); };

  const hitBox = proxy(THREE, world, 2.0, 0.7, 2.6, 0, 0, -0.35);
  let guess = null, phase = 'guess', rows = [], mode = '', strokes = 0, flip = null, rinse = null;
  const put = (how, left) => { rows = [...rows.filter((r) => r[0] !== how), [how, left]]; table(rows); opts.onRecord?.(rows); };
  const remaining = (part) => dots.filter((d) => !d.gone && (!part || d.part === part)).length;
  const side = () => (roll.rotation.x > H ? -1 : 1);
  const sideOfDots = () => (phase === 'guess' ? -1 : side());

  function counts() {
    read('side', side() < 0 ? '손바닥' : '손등');
    const n = remaining();
    read('left', phase === 'guess' ? '많아요' : n === 0 ? '없어요' : n > dots.length * 0.45 ? '많아요' : n > dots.length * 0.15 ? '조금 있어요' : '거의 없어요');
    PARTS.forEach(([k]) => { const li = el.querySelector(`[data-part="${k}"]`), ok = remaining(k) === 0; li.classList.toggle('ok', ok); li.textContent = `${ok ? '✓ ' : ''}${PARTS.find((p) => p[0] === k)[1]}`; });
  }
  const q = (s) => el.querySelector(s);
  function guide() {
    need(el, null);
    q('[data-act="soap"]').hidden = phase !== 'water-done';
    q('[data-act="rinse"]').hidden = phase !== 'soap';
    q('.s323-chips').hidden = !(phase === 'soap' || phase === 'done');
    if (phase === 'water' || phase === 'soap') {
      const here = dots.some((d) => !d.gone && d.side === side() && (phase === 'soap' || d.easy));
      if (phase === 'soap' && remaining() === 0) { hint(null); need(el, '[data-act="rinse"]'); return; }
      if (!here && phase === 'soap') { hint(null); need(el, '[data-act="flip"]'); return; }
      const target = () => {
        const d = dots.find((x) => !x.gone && x.side === side() && (phase === 'soap' || x.easy));
        return d ? d.m.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(0, 0.2, 0);
      };
      hint({ from: target, to: () => target().add(new THREE.Vector3(0.45, 0, -0.2)), label: '문질러요', far: 1 });
      return;
    }
    hint(null);
    if (phase === 'water-done') need(el, '[data-act="soap"]');
  }
  function reset() {
    guess = null; phase = 'guess'; rows = []; mode = ''; strokes = 0; rinse = null; flip = null; running = 0; sound.stop();
    dots.forEach((d) => { d.gone = false; d.rub = 0; d.m.visible = true; }); clearFoam(); flow(false);
    roll.rotation.x = Math.PI; holder.position.y = 0;
    table(rows); step(0); el.dataset.state = 'guess';
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    tip('손에 반짝이가 잔뜩 묻었어요. 물로만 씻으면 다 씻길까요?'); counts(); guide();
  }
  function rub(p) {
    const s = side();
    strokes += 1;
    if (mode === 'soap') foamAt(p, s);
    if (strokes % 4 === 1) sound.noise({ amp: mode === 'soap' ? 0.07 : 0.1, dur: 0.2, hz: mode === 'soap' ? 3800 : 1500, q: 1.2 });
    let changed = false;
    for (const d of dots) {
      if (d.gone || d.side !== s) continue;
      if (Math.hypot(d.m.position.x - p.x, d.m.position.z - p.z) > 0.19) continue;
      if (mode === 'water' && !d.easy) continue;
      d.rub += 1;
      if (d.rub >= 2) { d.gone = true; d.m.visible = false; changed = true; }
    }
    if (changed) counts();
    if (mode === 'water') {
      const easyLeft = dots.filter((d) => d.easy && !d.gone && d.side === s).length;
      if (strokes >= 30 && (easyLeft <= 3 || strokes >= 70)) {
        phase = 'water-done'; el.dataset.state = 'water-done'; running = 0.6;
        put('물로만 씻기', '많이 남았어요');
        tip(`${guess === '1' ? '예상이 맞았어요! ' : ''}물로만 문지르니 많이 남았어요. 이제 비누를 묻혀요.`); guide();
      }
    } else if (mode === 'soap') {
      if (remaining() === 0) { tip('구석구석 다 문질렀어요! 「물로 헹구기」를 눌러요.'); guide(); }
      else if (!dots.some((d) => !d.gone && d.side === s)) { tip(`${s < 0 ? '손바닥' : '손등'} 쪽은 다 했어요. 「손 뒤집기」를 눌러요.`); guide(); }
    }
  }
  function soap() {
    if (phase !== 'water-done') return;
    phase = 'soap'; mode = 'soap'; strokes = 0; el.dataset.state = 'soap'; step(2); flow(false); running = 0;
    for (let i = 0; i < 7; i++) foamAt(new THREE.Vector3(0.2 + 0.5 * rnd(i), side() * 0.2, (rnd(i + 4) - 0.5) * 0.5), side());
    sound.noise({ amp: 0.1, dur: 0.3, hz: 3200, q: 2 });
    tip('비누 거품으로 30초 넘게 씻어요. 손바닥, 손등, 사이, 엄지, 손끝까지!'); counts(); guide();
  }
  function turn() {
    if (flip) return;
    const from = roll.rotation.x, to = from > H ? 0 : Math.PI;
    hint(null);
    flip = { from, to, t: 0 }; clearFoam();
  }
  function startRinse() {
    if (phase !== 'soap' || rinse) return;
    hint(null); rinse = { t: 0 }; flow(true); el.dataset.state = 'wait'; lab.show();
    for (let i = 0; i < 5; i++) sound.noise({ amp: 0.13, dur: 0.4, hz: 1300, q: 0.5, delay: i * 0.25 });
    tip('흐르는 물에 비누 거품을 헹궈요.');
  }
  function endRinse() {
    rinse = null; clearFoam(); flow(false);
    const left = PARTS.filter(([k]) => remaining(k) > 0).map(([, n]) => n);
    if (!left.length) {
      phase = 'done'; step(3); el.dataset.state = 'done';
      put('비누로 구석구석', '안 남았어요');
      tip('비누로 구석구석 씻으니 깨끗해졌어요! 이제 내 수건으로 닦아요.');
    } else {
      el.dataset.state = 'soap';
      const list = left.length > 2 ? `${left.length}곳` : left.join(', ');
      put('비누로 씻기', `${list}에 남았어요`);
      tip(`아직 ${list}에 남았어요. 다시 문질러 씻어요.`);
    }
    counts(); guide();
  }

  const rc = new THREE.Vector3();
  const skinPoint = (r) => { const h = r.intersectObject(skin)[0]; return h ? hand.worldToLocal(h.point.clone()) : null; };
  dragger(el, lab, {
    pick: (r) => {
      if (flip || rinse) return null;
      return skinPoint(r) || r.intersectObject(hitBox)[0] ? { kind: 'rub' } : null;
    },
    down: (h, r) => {
      if (phase === 'guess') { h.locked = true; tip('먼저 어떻게 될지 골라요.'); need(el, '[data-guess]'); return; }
      if (phase === 'water-done') { h.locked = true; tip('이제 「비누 묻히기」를 눌러요.'); need(el, '[data-act="soap"]'); return; }
      if (phase === 'done') { h.locked = true; return; }
      hint(null); h.last = skinPoint(r);
      if (h.last) rub(h.last);
    },
    move: (h, r) => {
      if (h.locked || (phase !== 'water' && phase !== 'soap')) return;
      const p = skinPoint(r); if (!p) { h.last = null; return; }
      if (!h.last) { h.last = p; rub(p); return; }
      const dist = rc.subVectors(p, h.last).length(), n = Math.floor(dist / 0.07);
      if (!n) return;
      for (let i = 1; i <= Math.min(n, 12); i++) rub(h.last.clone().lerp(p, i / n));
      h.last = p;
    },
    up: (h) => { if (!h.locked) guide(); },
  });

  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 'guess') return;
      guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      phase = 'water'; mode = 'water'; step(1); el.dataset.state = 'water'; flow(true);
      tip('먼저 물로만 씻어요. 손가락으로 손을 여러 번 문질러요.'); counts(); guide();
    },
    soap: () => soap(),
    flip: () => turn(),
    rinse: () => startRinse(),
    sound: (b) => sound.toggle(b),
    again: () => reset(),
  });

  lab.frames.add((dt, t) => {
    const d = Math.min(dt, 0.05);
    drops.forEach((m, i) => {
      if (!m.visible) return;
      const u = (t * 1.6 + i / drops.length) % 1, a = i * 2.4;
      m.position.set(Math.cos(a) * (0.1 + u * 0.55), 0.22 - u * u * 0.9, -1.33 + Math.sin(a) * (0.08 + u * 0.3));
    });
    stream.scale.x = stream.scale.z = 1 + 0.08 * Math.sin(t * 17);
    if (running > 0) { running -= d; if (running <= 0 && phase === 'water-done') flow(false); }
    if (flip) {
      flip.t += d; const u = reduced() ? 1 : Math.min(1, flip.t / 0.55), e = u * u * (3 - 2 * u);
      roll.rotation.x = flip.from + (flip.to - flip.from) * e; holder.position.y = Math.sin(u * Math.PI) * 0.55;
      if (u >= 1) { flip = null; holder.position.y = 0; counts(); if (phase === 'soap') tip(`${side() < 0 ? '손바닥' : '손등'} 쪽이에요. 반짝이를 찾아 문질러요.`); guide(); }
    }
    if (rinse) {
      rinse.t += reduced() ? 2 : d;
      bubbles.forEach((b, i) => { if (b.visible && rinse.t > 0.2 + (i % 20) * 0.05) b.visible = false; });
      if (rinse.t >= 1.5) endRinse();
    }
  });

  stage.setView({ theta: 0, phi: 0.5, frame: [[-1.25, -0.3, -1.6], [1.25, 0.5, 1.45]] });
  reset();

  // 자동 모드: 물로만 문지르기 → 비누로 앞뒤를 문지르기 → 헹구기
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until }) => {
      reset();
      say('물로만 씻으면 어떻게 될지 눌러서 예상해 봐요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; phase = 'water'; mode = 'water'; step(1); el.dataset.state = 'water'; flow(true); counts(); guide(); }
      hint(null);
      say('먼저 물로만 손을 문질러 씻어요.');
      await wait(1500);
      const near = () => dots.filter((d) => !d.gone && d.side === side());
      const front = near();
      for (let n = 0; phase === 'water' && n < 90; n++) { rub(front[Math.floor(n / 2) % front.length].m.position.clone()); hint(null); await wait(110); }
      await wait(3000);
      soap(); hint(null);
      await wait(2000);
      for (let round = 0; round < 4 && phase === 'soap' && remaining() > 0; round++) {
        if (!near().length) { turn(); await until(() => !flip, 30000); hint(null); await wait(1000); }
        for (const d of near()) {
          if (d.gone) continue;
          const p = d.m.position.clone();
          rub(p); rub(p); hint(null);
          await wait(200);
        }
        await wait(1200);
      }
      startRinse();
      await until(() => !rinse, 30000); hint(null);
      await wait(2500);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() { sound.stop(); }, dispose: lab.dispose,
    // 검사용: 아직 남은 반짝이 가운데 지금 보이는 쪽의 화면 자리
    spots: () => dots.filter((d) => !d.gone && d.side === sideOfDots() && (mode !== 'water' || d.easy)).map((d) => screenXY(lab, d.m)),
    left: () => Object.fromEntries(PARTS.map(([k]) => [k, remaining(k)])),
  };
}
