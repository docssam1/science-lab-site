// 3-2 감염병과 건강한 생활 「손에 묻은 것은 어떻게 퍼질까요?」
// 여섯 친구 가운데 한 명의 손에 반짝이를 묻히고, 친구를 끌어 짝과 악수시킨다. 세 친구가 손을 씻을 때와 비교한다.
// 짝과 씻는 친구는 교재 활동의 규칙(scenes/glitter-model.js)을 그대로 쓴다.
import { open323, choiceBtns, soundBtn, onActs, need, dragger, onFloor, shadows, proxy, clamp, reduced, fontReady, screenXY } from './lab-s323-common.js';
import { ROUNDS, WASHERS, FRIENDS, glitterAfter } from '../scenes/glitter-model.js';
import { autoRun } from './auto-run.js';

const R = 2.3, K = 0.84;
const SPOT = FRIENDS.map((_, i) => { const a = Math.PI / 2 + (i * Math.PI) / 3; return [-Math.cos(a) * R, -Math.sin(a) * R]; });
const HOME_TURN = SPOT.map(([x, z]) => Math.atan2(-x, -z));
const SHIRT = [0xe35d5b, 0x3d7dd8, 0xf2b234, 0x4aa36c, 0x8b62c9, 0x2fa8b5];
const idx = (f) => FRIENDS.indexOf(f);
const ease = (u) => u * u * (3 - 2 * u);

export async function mountGlitterShake(el, opts = {}) {
  const lab = await open323(el, {
    name: 'glittershake', aria: '여섯 친구가 둥글게 서 있고 한 친구의 손에 반짝이가 묻었어요. 친구를 끌어 짝에게 데려가면 모두 악수해요.',
    steps: ['예상하기', '악수하기', '씻고 하기'],
    choices: choiceBtns(['1명', '3명', '6명']),
    cells: [['round', '악수'], ['count', '반짝이 손']],
    buttons: `<button type="button" class="btn s313-go s323-go" data-act="wash" hidden>세 친구 손 씻기</button>${soundBtn}<button type="button" class="btn" data-act="again">처음부터</button>`,
    head: ['악수', '아무도 안 씻음', '세 명이 씻음'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint, sound } = lab;
  const [A, M] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-s32-u04.js'), fontReady('씻기명')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const mat = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.75, R + 0.75, 0.12, 80), P.matte(0xd5e6ee, { roughness: 0.85 }));
  mat.position.y = -0.07; mat.receiveShadow = true; mat.userData.noFrame = true; world.add(mat);
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const kids = FRIENDS.map((f, i) => {
    const g = A.child(world, 0, 0, { turn: 0, shirt: SHIRT[i], hair: [0x2a201a, 0x3a2b22, 0x5a3b28][i % 3], hands: [[-0.34, 1.22, 0.55], [0.34, 1.22, 0.55]] });
    shadows(g); g.scale.setScalar(K); g.position.set(SPOT[i][0], 0, SPOT[i][1]); g.rotation.y = HOME_TURN[i];
    const shine = new THREE.Group(); g.add(shine);
    for (const s of [-1, 1]) M.sparkle(shine, 16, (n) => [s * 0.34 + (rnd(n + i * 31 + s) - 0.5) * 0.34, 1.24 + (rnd(n + 5 + s) - 0.5) * 0.3, 0.62 + (rnd(n + 9 + s) - 0.5) * 0.26], 0.062);
    shine.traverse((o) => { o.userData.noShadow = true; });
    const grab = proxy(THREE, g, 1.1, 2.7, 1.1, 0, 1.35, 0.1);
    const soap = new THREE.Group(); soap.visible = false; g.add(soap);
    const bm = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.06, transparent: true, opacity: 0.8, clearcoat: 1, depthWrite: false });
    for (let n = 0; n < 22; n++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.05 + 0.07 * rnd(n + i), 16, 12), bm); b.position.set((rnd(n) - 0.5) * 0.95, 1.22 + (rnd(n + 3) - 0.5) * 0.5, 0.62 + (rnd(n + 7) - 0.5) * 0.3); b.userData.noShadow = true; b.userData.noFrame = true; soap.add(b); }
    const badge = KIT.label('씻기', { size: 0.4 }); badge.position.set(0, 3.05, 0); badge.visible = false; badge.userData.noFrame = true; g.add(badge);
    return { f, i, g, shine, grab, soap, badge };
  });
  // 이번 차례의 짝을 바닥에 잇는 띠
  const links = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, 0.2), new THREE.MeshBasicMaterial({ color: 0x2456c4, transparent: true, opacity: 0.55, depthWrite: false })); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; world.add(m); return m; });
  // 손이 만날 때 튀는 반짝이
  const bursts = [0, 1, 2].map(() => { const g = new THREE.Group(); g.visible = false; g.userData.noFrame = true; world.add(g); M.sparkle(g, 26, (n) => { const a = n * 2.4, r = 0.15 + 0.4 * rnd(n); return [Math.cos(a) * r, (rnd(n + 2) - 0.5) * 0.6, Math.sin(a) * r]; }, 0.07); g.traverse((o) => { o.userData.noShadow = true; }); return g; });

  let guess = null, phase = 'guess', rule = 0, round = 0, marked = new Set(['A']), anim = null, washed = false;
  let cells = [[null, null], [null, null], [null, null], [null, null]];
  const pairs = () => (round < 3 ? ROUNDS[round] : []);
  const paintKids = () => { kids.forEach((k) => { k.shine.visible = marked.has(k.f); k.badge.visible = rule === 1 && WASHERS[1].includes(k.f); }); read('count', `${marked.size}명`); read('round', `${round}번`); };
  function record() {
    cells[round][rule] = `${marked.size}명`;
    const rows = cells.map((c, i) => [i ? `${i}번` : '처음', c[0] ?? '?', c[1] ?? '?']).filter((r) => r[1] !== '?' || r[2] !== '?');
    table(rows); opts.onRecord?.(rows); out = rows;
  }
  let out = [];
  function showLinks() {
    const ready = (phase === 'shake') && (rule === 0 || washed);
    links.forEach((m, i) => {
      const p = pairs()[i]; m.visible = ready && !!p;
      if (!m.visible) return;
      const [a, b] = p.map((f) => SPOT[idx(f)]);
      m.position.set((a[0] + b[0]) / 2, 0.01, (a[1] + b[1]) / 2); m.scale.x = Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.7; m.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    });
  }
  // 끌어 보라고 알려 줄 짝: 반짝이가 묻은 친구부터
  const lead = () => { const p = pairs().find((x) => x.some((f) => marked.has(f))) ?? pairs()[0]; return marked.has(p[0]) ? [p[0], p[1]] : [p[1], p[0]]; };
  const at = (f, y = 1.2) => new THREE.Vector3(SPOT[idx(f)][0], y, SPOT[idx(f)][1]);
  function guide() {
    need(el, null); showLinks();
    const wash = el.querySelector('[data-act="wash"]');
    wash.hidden = !(phase === 'shake' && rule === 1 && !washed) && !(phase === 'between');
    wash.textContent = phase === 'between' ? '처음으로 돌아가 씻고 하기' : '세 친구 손 씻기';
    if (!wash.hidden) need(el, '[data-act="wash"]');
    if (phase !== 'shake' || (rule === 1 && !washed)) return hint(null);
    const [a, b] = lead();
    hint({ from: () => at(a), to: () => at(b), label: '끌어서 악수', far: 0.8 });
  }
  function reset() {
    guess = null; phase = 'guess'; rule = 0; round = 0; marked = new Set(['A']); anim = null; washed = false;
    cells = [[null, null], [null, null], [null, null], [null, null]]; out = [];
    kids.forEach((k) => { k.g.position.set(SPOT[k.i][0], 0, SPOT[k.i][1]); k.g.rotation.y = HOME_TURN[k.i]; k.soap.visible = false; });
    bursts.forEach((b) => { b.visible = false; });
    table([]); paintKids(); step(0); el.dataset.state = 'guess';
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    tip('빨간 옷 친구 손에만 반짝이가 묻었어요. 짝을 바꿔 악수를 세 번 하면 몇 명에게 묻을까요?');
    guide();
  }
  function wash() {
    if (anim) return;
    if (phase === 'between') {
      phase = 'shake'; rule = 1; round = 0; marked = new Set(['A']); washed = false; paintKids(); record(); step(2);
      tip('이번에는 「씻기」 친구 세 명이 악수하기 전마다 손을 씻어요. 먼저 「세 친구 손 씻기」를 눌러요.'); guide(); return;
    }
    if (phase !== 'shake' || rule !== 1 || washed) return;
    hint(null);
    anim = { kind: 'wash', t: 0 };
    el.querySelector('[data-act="wash"]').hidden = true;
    kids.forEach((k) => { k.soap.visible = WASHERS[1].includes(k.f); });
    for (let i = 0; i < 7; i++) sound.noise({ amp: 0.1, dur: 0.12, hz: 3000 + i * 260, q: 3, delay: i * 0.11 });
  }
  function shake() {
    if (phase !== 'shake' || anim || (rule === 1 && !washed)) return;
    hint(null); links.forEach((m) => { m.visible = false; });
    anim = { kind: 'shake', t: 0, met: false, pairs: pairs().map((p) => p.map(idx)), from: kids.map((k) => k.g.position.clone()) };
    el.dataset.state = 'wait';
  }
  // 짝이 마주 보고 다가선 자리
  function meetSpot(i, j) {
    const [ax, az] = SPOT[i], [bx, bz] = SPOT[j], mx = (ax + bx) / 2, mz = (az + bz) / 2, d = Math.hypot(ax - mx, az - mz), gap = 0.56;
    return { x: mx + ((ax - mx) / d) * gap, z: mz + ((az - mz) / d) * gap, turn: Math.atan2(mx - ax, mz - az), mid: [mx, mz] };
  }
  const turnTo = (a, b, u) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * u;
  function meet() {
    const after = new Set(glitterAfter(round + 1, rule));
    const spread = after.size > marked.size;
    marked = after; paintKids();
    anim.pairs.forEach((p, n) => {
      const has = p.some((i) => after.has(FRIENDS[i]));
      const m = meetSpot(...p);
      bursts[n].visible = has; bursts[n].position.set(m.mid[0], 1.05, m.mid[1]); bursts[n].scale.setScalar(0.3);
    });
    sound.tone(spread ? 660 : 440, { amp: 0.2, dur: 0.3, type: 'sine' }); sound.tone(spread ? 990 : 550, { amp: 0.16, dur: 0.45, type: 'sine', delay: 0.1 });
  }
  function done() {
    anim = null; round += 1; washed = false; kids.forEach((k) => { k.soap.visible = false; });
    bursts.forEach((b) => { b.visible = false; });
    paintKids(); record(); el.dataset.state = 'go';
    if (round < 3) {
      if (rule === 0) tip(`악수 ${round}번! 반짝이 손이 ${marked.size}명이 되었어요. 짝을 바꿔 또 악수해요.`);
      else tip(`씻고 악수 ${round}번! 반짝이 손은 ${marked.size}명이에요. 다시 「세 친구 손 씻기」를 눌러요.`);
    } else if (rule === 0) {
      phase = 'between';
      tip(`악수 세 번에 ${marked.size}명 모두에게 묻었어요! ${guess === '2' ? '예상이 맞았어요. ' : ''}세 친구가 손을 씻으면 어떨까요?`);
    } else {
      phase = 'done'; step(3); el.dataset.state = 'done';
      tip(`씻지 않으면 6명, 세 친구가 씻으면 ${marked.size}명! 손을 씻으면 손에 묻은 것이 덜 퍼져요.`);
    }
    guide();
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (anim) return null;
      const hit = ray.intersectObjects(kids.map((k) => k.grab))[0];
      return hit ? { k: kids.find((k) => k.grab === hit.object) } : null;
    },
    down: (h, ray) => {
      if (phase === 'guess') { h.locked = true; tip('먼저 몇 명이 될지 골라요.'); need(el, '[data-guess]'); return; }
      if (phase !== 'shake') { h.locked = true; guide(); return; }
      if (rule === 1 && !washed) { h.locked = true; tip('악수하기 전에 「세 친구 손 씻기」를 눌러요.'); need(el, '[data-act="wash"]'); return; }
      const p = onFloor(THREE, ray, 1.2, pt); if (!p) { h.locked = true; return; }
      h.pair = pairs().find((x) => x.includes(h.k.f)).map(idx);
      h.x0 = p.x; h.z0 = p.z; h.u = 0; h.moved = false; hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onFloor(THREE, ray, 1.2, pt); if (!p) return;
      const other = h.pair.find((i) => i !== h.k.i), [ax, az] = SPOT[h.k.i], [bx, bz] = SPOT[other];
      const dx = bx - ax, dz = bz - az, u = clamp(((p.x - h.x0) * dx + (p.z - h.z0) * dz) / (dx * dx + dz * dz), 0, 0.5);
      if (u > 0.04) h.moved = true;
      h.u = u; h.k.g.position.set(ax + dx * u, 0, az + dz * u);
    },
    up: (h) => {
      if (h.locked) return;
      if (h.moved && h.u < 0.1) { h.k.g.position.set(SPOT[h.k.i][0], 0, SPOT[h.k.i][1]); tip('짝 친구 쪽으로 더 끌어요.'); guide(); return; }
      shake();
    },
  });

  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 'guess') return;
      guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      phase = 'shake'; step(1); el.dataset.state = 'go'; record();
      tip('파란 띠로 이은 친구가 짝이에요. 빨간 옷 친구를 끌어 짝에게 데려가요.'); guide();
    },
    wash: () => wash(),
    sound: (b) => sound.toggle(b),
    again: () => reset(),
  });

  lab.frames.add((dt, t) => {
    const d = Math.min(dt, 0.05);
    kids.forEach((k) => { if (k.shine.visible) k.shine.children.forEach((m, n) => { m.rotation.y = t * 2 + n; }); });
    if (!anim) return;
    anim.t += reduced() ? 2 : d;
    if (anim.kind === 'wash') {
      kids.forEach((k) => { if (k.soap.visible) k.soap.children.forEach((b, n) => { b.scale.setScalar(0.85 + 0.3 * Math.sin(t * 9 + n)); }); });
      if (anim.t > 0.45) kids.forEach((k) => { if (WASHERS[1].includes(k.f)) { marked.delete(k.f); k.shine.visible = false; } });
      read('count', `${marked.size}명`);
      if (anim.t >= 1) { anim = null; washed = true; kids.forEach((k) => { k.soap.visible = false; }); tip('세 친구 손이 깨끗해졌어요. 이제 친구를 끌어 악수해요.'); guide(); }
      return;
    }
    const go = 0.55, hold = 0.75, back = 0.45, T = anim.t;
    anim.pairs.forEach((p) => p.forEach((i, n) => {
      const k = kids[i], m = meetSpot(i, p[1 - n]);
      const u = T < go ? ease(T / go) : T < go + hold ? 1 : 1 - ease(Math.min(1, (T - go - hold) / back));
      const x0 = T < go ? anim.from[i].x : SPOT[i][0], z0 = T < go ? anim.from[i].z : SPOT[i][1];
      k.g.position.set(x0 + (m.x - x0) * u, T > go && T < go + hold ? Math.abs(Math.sin((T - go) * 16)) * 0.08 : 0, z0 + (m.z - z0) * u);
      k.g.rotation.y = turnTo(HOME_TURN[i], m.turn, u);
    }));
    if (!anim.met && T >= go) { anim.met = true; meet(); }
    bursts.forEach((b) => { if (b.visible) { b.scale.setScalar(0.4 + Math.min(1.2, Math.max(0, T - go) * 2.2)); b.rotation.y = t * 1.5; if (T > go + hold * 0.8) b.visible = false; } });
    if (T >= go + hold + back) done();
  });

  stage.setView({ theta: 0, phi: 0.78, frame: [[-R - 0.45, 0, -R - 0.25], [R + 0.45, 2.3, R + 0.45]] });
  reset();

  // 자동 모드: 그냥 악수 세 번, 세 친구가 씻고 악수 세 번
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until }) => {
      reset();
      say('몇 명에게 묻을지 눌러서 예상해 봐요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; phase = 'shake'; step(1); el.dataset.state = 'go'; record(); guide(); }
      hint(null);
      for (let r = 0; r < 2; r++) {
        if (r) { wash(); hint(null); await wait(2500); }
        for (let n = 0; n < 3; n++) {
          if (r) { wash(); await until(() => washed, 30000); hint(null); await wait(1000); }
          shake();
          await until(() => !anim, 30000); hint(null);
          await wait(2200);
        }
        await wait(1000);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return out; }, pause() { sound.stop(); }, dispose: lab.dispose,
    at: () => { const [a] = lead(); return screenXY(lab, at(a)); },
    partner: () => { const [, b] = lead(); return screenXY(lab, at(b)); },
  };
}
