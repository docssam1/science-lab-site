// 5-2 1단원 「콩, 팥, 좁쌀을 어떻게 나눌까요?」 — 눈의 크기가 다른 체 두 개를 끌어다 올리고 좌우로 흔든다.
// 알갱이가 체의 눈보다 크면 남고, 작으면 빠져나간다. 표는 교재 표(차례·쓴 체·체에 남는 것·빠져나가는 것)와 같다.
import { open521, dragger, onFloor, shadows, proxy, deskMat, clamp, choice, onChoose, plate, need, AGAIN, rnd } from './lab-s521-common.js';
import { autoRun } from './auto-run.js';

const NAME = { bean: '콩', azuki: '팥', millet: '좁쌀' };
const KINDS = ['bean', 'azuki', 'millet'], COUNT = { bean: 26, azuki: 46, millet: 300 };
const SIEVES = [{ name: '눈이 큰 체', gap: 0.4, pass: ['azuki', 'millet'], x: -1.55 }, { name: '눈이 작은 체', gap: 0.19, pass: ['millet'], x: 1.55 }];
const UP = 2.35, HOME_Z = 3.35, SMALL = 0.6, SHAKE = 7.5, BOWL_Z = -3.0, BOWL_X = { bean: -2.25, azuki: 0, millet: 2.25 };
const list = (ks) => ks.map((k) => NAME[k]).join(', ');

export async function mountGrainSieve(el, opts = {}) {
  const lab = await open521(el, {
    name: 'grain-sieve', aria: '콩, 팥, 좁쌀이 섞인 접시와 눈의 크기가 다른 체 두 개. 체를 끌어다 올리고 좌우로 흔들어요.',
    steps: ['예상하기', '거르기', '또 거르기'],
    choices: choice('bean', '콩') + choice('azuki', '팥') + choice('millet', '좁쌀'),
    cells: [['stay', '체에 남은 것'], ['out', '빠져나간 것']],
    buttons: AGAIN,
    head: ['차례', '쓴 체', '체에 남은 것', '빠져나간 것'],
  });
  if (!lab) return {};
  const { THREE, P, stage, world, read, tip, table, step, hint } = lab;
  const S = await import('../tools/textbook-3d/parts-s52-u01.js');
  if (!el.isConnected) return {};
  deskMat(lab, world, 8.6, 9, { z: 0.2, color: 0xe4d2ae });
  S.plate(world, 0, 0, 2.05);
  const bowls = {};
  for (const k of KINDS) {
    S.bowl(world, BOWL_X[k], BOWL_Z, 0.82, 0.55);
    bowls[k] = plate(lab, world, '?', 1.3, 0.56, { x: BOWL_X[k], y: 0.34, z: BOWL_Z + 1.12, rx: -0.55 });
  }

  const sieves = SIEVES.map((d, i) => {
    const g = new THREE.Group(); world.add(g);
    S.sieve(g, 0, 0, 0, { r: 1.6, h: 0.55, gap: d.gap, handle: true });
    const sign = plate(lab, g, d.name, 2.7, 0.74, { x: 0, y: 0.14, z: 2.1, rx: -0.75 });
    const grab = proxy(THREE, g, 4.2, 1.2, 4.4, 0, 0.3, 0.3);
    return { i, ...d, g, grab, sign, used: false };
  });

  // 알갱이 — 자리는 담긴 곳(접시·체·그릇)을 따라간다
  const grains = [];
  const meshes = {};
  for (const kind of KINDS) {
    const t = S.KIND[kind], n = COUNT[kind], m = new THREE.InstancedMesh(t.geo(), t.mat(), n), c = new THREE.Color();
    const eye = t.eye ? new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), P.matte(t.eye), n) : null;
    for (let i = 0; i < n; i++) {
      const s = t.r * (0.88 + 0.24 * rnd(i + n));
      m.setColorAt(i, c.set(t.c[Math.floor(rnd(i * 7 + n) * t.c.length)]));
      grains.push({ kind, i, sx: s * t.s[0], sy: s * t.s[1], sz: s * t.s[2], r: rnd(i * 3 + n) * 6.28, at: 'tray', p: new THREE.Vector3(), w: new THREE.Vector3(), fly: null });
    }
    m.frustumCulled = false; world.add(m); m.castShadow = true; m.userData.noFrame = true;
    if (eye) { eye.frustumCulled = false; eye.userData.noFrame = true; world.add(eye); }
    meshes[kind] = { m, eye };
  }
  // 담긴 곳마다의 자리(그 곳 가운데 기준)
  const spot = (g, where) => {
    const n = COUNT[g.kind], seed = g.i + (g.kind === 'bean' ? 0 : g.kind === 'azuki' ? 100 : 300);
    const a = g.i * 2.39996 + rnd(seed) * 0.9, f = Math.sqrt((g.i + 0.5) / n), low = S.KIND[g.kind].r * 0.8;
    if (where === 'tray') {
      const R = g.kind === 'bean' ? 1.45 : 1.55, h = 0.62, rr = f * R;
      return new THREE.Vector3(rr * Math.cos(a), 0.06 + Math.max(low, h * (1 - (rr / 1.62) ** 1.6) + S.KIND[g.kind].r * (0.2 + 0.6 * rnd(seed + 5))), rr * Math.sin(a));
    }
    if (where === 'bowl') {
      const R = 0.62, rr = f * R;
      return new THREE.Vector3(rr * Math.cos(a), 0.1 + low + (g.kind === 'millet' ? 0.3 : 0.34) * (1 - (rr / R) ** 2) * (0.5 + 0.5 * rnd(seed + 2)), rr * Math.sin(a));
    }
    const R = g.kind === 'bean' ? 1.3 : 1.38, rr = f * R;
    return new THREE.Vector3(rr * Math.cos(a), 0.09 + low + 0.26 * (1 - (rr / R) ** 2) * rnd(seed + 8), rr * Math.sin(a));
  };
  const origin = (where, out) => {
    if (where === 'tray') return out.set(0, 0, 0);
    if (where.startsWith('sieve')) return out.copy(sieves[+where.slice(5)].g.position);
    const k = where.slice(5); return out.set(BOWL_X[k], 0, BOWL_Z);
  };
  const type = (where) => (where === 'tray' ? 'tray' : where.startsWith('sieve') ? 'sieve' : 'bowl');
  const tmp = new THREE.Vector3();
  const worldOf = (g, out) => {
    origin(g.at, out);
    const k = g.at.startsWith('sieve') ? sieves[+g.at.slice(5)].g.scale.x : 1;
    return out.addScaledVector(g.p, k);
  };
  const put = (g, where) => { g.at = where; g.p.copy(spot(g, type(where))); g.fly = null; };
  const send = (g, where, { dur = 0.5, delay = 0, arc = 0.8 } = {}) => {
    const from = g.fly ? g.w.clone() : worldOf(g, new THREE.Vector3());
    g.at = where; g.p.copy(spot(g, type(where)));
    g.fly = { from, t: -delay, dur, arc };
  };
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(), ep = new THREE.Vector3();
  const paint = (dt) => {
    for (const g of grains) {
      worldOf(g, tmp);
      if (g.fly) {
        g.fly.t += dt;
        const u = clamp(g.fly.t / g.fly.dur, 0, 1);
        g.w.lerpVectors(g.fly.from, tmp, u); g.w.y += Math.sin(Math.PI * u) * g.fly.arc;
        if (u >= 1) g.fly = null;
      } else g.w.copy(tmp);
      const { m, eye } = meshes[g.kind];
      q.setFromAxisAngle(up, g.r);
      m.setMatrixAt(g.i, m4.compose(g.w, q, sc.set(g.sx, g.sy, g.sz)));
      if (eye) { ep.set(g.sx * 0.2, g.sy * 0.95, g.sz * 0.15).applyQuaternion(q).add(g.w); eye.setMatrixAt(g.i, m4.compose(ep, q, sc.set(g.sx * 0.42, g.sy * 0.1, g.sz * 0.13))); }
    }
    for (const k of KINDS) { meshes[k].m.instanceMatrix.needsUpdate = true; if (meshes[k].eye) meshes[k].eye.instanceMatrix.needsUpdate = true; }
  };

  let guess = null, phase = 'guess', active = null, round = 0, acc = 0, rows = [], timer = [];
  const later = (sec, fn) => timer.push({ t: sec, fn });
  const home = (s) => { s.sign.visible = true; s.g.position.set(s.x, 0.02, HOME_Z); s.g.scale.setScalar(SMALL); s.g.rotation.set(0, 0, 0); };
  const report = () => { lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const guideHint = () => {
    need(el, null);
    if (phase === 'pick') {
      const s = sieves.find((v) => !v.used);
      hint({ from: () => s.g.localToWorld(new THREE.Vector3(0, 0.5, 0.3)), to: () => new THREE.Vector3(0, UP, 0), label: '체를 끌어 올려요', far: 0.85 });
    } else if (phase === 'shake') hint({ from: () => active.g.localToWorld(new THREE.Vector3(0, 0.55, 1.6)), to: () => new THREE.Vector3(1.5, UP + 0.55, 1.6), label: '좌우로 흔들어요', far: 0.9 });
    else hint(null);
  };
  function use(s) {
    active = s; s.used = true; phase = 'busy'; hint(null);
    s.load = grains.filter((g) => g.at === 'tray'); s.sign.visible = false;
    const from = s.g.position.clone(), k = s.g.scale.x;
    lab.tween(0.5, (u) => { s.g.position.lerpVectors(from, tmp.set(0, UP, 0), u); s.g.scale.setScalar(k + (1 - k) * u); }, () => {
      s.load.forEach((g, n) => send(g, `sieve${s.i}`, { dur: 0.6, delay: (n % 40) * 0.012, arc: 1.4 }));
      read('stay', '?'); read('out', '?');
      later(1.15, () => { phase = 'shake'; acc = 0; lab.state('shake'); tip('체를 잡고 좌우로 여러 번 흔들어요. 무엇이 빠져나가는지 지켜봐요.'); guideHint(); });
    });
  }
  function shaken() {
    phase = 'busy'; hint(null); lab.state('sorted');
    const s = active, stay = KINDS.filter((k) => grains.some((g) => g.kind === k && g.at === `sieve${s.i}`));
    const out = KINDS.filter((k) => grains.some((g) => g.kind === k && g.at === 'tray'));
    const fromX = s.g.position.x;
    lab.tween(0.3, (u) => { s.g.position.x = fromX * (1 - u); });
    read('stay', list(stay)); read('out', list(out));
    rows = [...rows, [round ? '둘째' : '첫째', s.name, list(stay), list(out)]]; report();
    round += 1;
    tip(`${s.name}에는 ${list(stay)}이 남고, ${list(out)}은 빠져나갔어요.`);
    later(1.6, () => {
      const pure = stay.length === 1 ? stay : out.length === 1 ? out : [];
      const toBowl = round >= 2 ? [...stay, ...out] : pure;
      let n = 0;
      grains.forEach((g) => { if (toBowl.includes(g.kind)) send(g, `bowl-${g.kind}`, { dur: 0.7, delay: (n++ % 50) * 0.008, arc: 1.3 }); });
      toBowl.forEach((k) => later(0.9, () => bowls[k].userData.say(NAME[k])));
      if (round < 2) grains.forEach((g) => { if (!toBowl.includes(g.kind) && g.at !== 'tray') send(g, 'tray', { dur: 0.7, delay: (n++ % 50) * 0.008, arc: 0.4 }); });
      later(1.2, () => {
        const from = s.g.position.clone();
        s.sign.visible = true;
        lab.tween(0.5, (u) => { s.g.position.lerpVectors(from, tmp.set(s.x, 0.02, HOME_Z), u); s.g.scale.setScalar(1 - (1 - SMALL) * u); });
        if (round < 2) {
          const left = KINDS.filter((k) => !toBowl.includes(k)), other = sieves.find((v) => !v.used);
          phase = 'pick'; step(2); lab.state('pick2');
          tip(`아직 ${list(left)}이 섞여 있어요. 이번에는 ${other.name}를 끌어 올려요.`);
          later(0.55, guideHint);
        } else {
          phase = 'done'; lab.state('done'); step(3);
          tip(`콩, 팥, 좁쌀이 모두 나뉘었어요. 알갱이가 체의 눈보다 크면 남고, 작으면 빠져나가요. ${guess === 'bean' ? '예상이 맞았어요!' : '눈이 큰 체에 남는 것은 콩이에요.'}`);
        }
      });
    });
  }
  function reset() {
    lab.clear(); timer = []; guess = null; phase = 'guess'; active = null; round = 0; acc = 0; rows = [];
    sieves.forEach((s) => { s.used = false; home(s); });
    grains.forEach((g) => put(g, 'tray'));
    for (const k of KINDS) bowls[k].userData.say('?');
    read('stay', '?'); read('out', '?'); report(); step(0); need(el, null); hint(null); lab.state('guess'); paint(0);
    tip('콩, 팥, 좁쌀이 섞여 있어요. 눈이 큰 체로 흔들면 체에 남는 것은 무엇일까요?');
  }

  const pt = new THREE.Vector3();
  // 좌우로 흔든 만큼 작은 알갱이가 빠져나간다(h.x: 바로 전 자리)
  const shake = (h, x) => {
    if (phase !== 'shake') return;
    acc += Math.abs(x - h.x); h.x = x; active.g.position.x = x;
    const small = active.load.filter((g) => active.pass.includes(g.kind));
    const gone = Math.floor(clamp(acc / SHAKE, 0, 1) * small.length);
    for (let k = 0; k < gone; k++) {
      const g = small[(k * 131) % small.length];
      if (g.at === `sieve${active.i}`) send(g, 'tray', { dur: 0.42, delay: rnd(k) * 0.08, arc: 0 });
    }
    if (acc >= SHAKE) { small.forEach((g) => { if (g.at !== 'tray') send(g, 'tray', { dur: 0.42, arc: 0 }); }); shaken(); }
  };
  dragger(el, lab, {
    pick: (ray) => {
      if (phase === 'shake') return ray.intersectObject(active.grab).length ? { shake: true } : null;
      if (phase !== 'guess' && phase !== 'pick') return null;
      const s = sieves.find((v) => v.g.position.y < 1 && ray.intersectObject(v.grab).length);
      return s ? { s } : null;
    },
    down: (h, ray) => {
      if (!guess) { tip('먼저 체에 무엇이 남을지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      if (h.s && h.s.used) { tip('이번에는 다른 체를 써요.'); h.locked = true; return; }
      const y = h.shake ? UP : 1.2;
      const at = onFloor(THREE, ray, y, pt);
      const obj = h.shake ? active.g : h.s.g;
      h.y = y; h.off = at ? [obj.position.x - at.x, obj.position.z - at.z] : [0, 0]; h.x = obj.position.x;
      hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const at = onFloor(THREE, ray, h.y, pt); if (!at) return;
      if (h.shake) { shake(h, clamp(at.x + h.off[0], -0.75, 0.75)); return; }
      h.s.g.position.set(clamp(at.x + h.off[0], -2.2, 2.2), h.y, clamp(at.z + h.off[1], -1, HOME_Z + 0.3));
      h.near = Math.hypot(h.s.g.position.x, h.s.g.position.z);
    },
    up: (h) => {
      if (h.locked) return;
      if (h.s) {
        if (h.near != null && h.near < 1.8) { use(h.s); return; }
        home(h.s); tip('체를 섞인 곡식 위까지 끌어 올려요.');
      }
      if (phase === 'shake' && acc < SHAKE) tip('더 흔들어요. 아직 빠져나갈 알갱이가 남았어요.');
      guideHint();
    },
  });
  const start = (k) => {
    if (guess) return;
    guess = k; phase = 'pick'; step(1); lab.state('pick');
    tip('좋아요! 체 하나를 끌어 섞인 곡식 위에 올려요.'); guideHint();
  };
  onChoose(lab, el, { guess: start, again: reset });
  lab.frames.add((dt) => {
    for (const j of [...timer]) { if (!timer.includes(j)) continue; j.t -= dt; if (j.t <= 0) { timer.splice(timer.indexOf(j), 1); j.fn(); } }
    paint(dt);
  });
  shadows(world);
  stage.fitMargin = 1.0;
  stage.setView({ theta: 0, phi: 0.66, frame: [[-3.15, 0, -3.3], [3.15, 1.6, 5.05]] });
  reset();

  // ── 자동 모드: 체를 올리고 손으로 흔들 때와 같은 함수로 흔든다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess || phase !== 'guess') click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      for (const s of sieves) {
        await until(() => phase === 'pick', 10000);
        if (s.used || phase !== 'pick') continue;
        await wait(1500);
        hint(null); say(`${s.name}를 섞인 곡식 위에 올려요.`); await wait(800);
        use(s);
        await until(() => phase === 'shake', 10000);
        hint(null); say('체를 좌우로 흔들어요.');
        const h = { x: active.g.position.x };
        for (let k = 0; k < 30 && phase === 'shake'; k++) {
          const from = h.x, to = k % 2 ? -0.7 : 0.7;
          await tween(450, (u) => shake(h, from + (to - from) * u));
        }
      }
      await until(() => phase === 'done', 10000);
      hint(null);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: () => {}, dispose: lab.dispose,
    at: (what) => lab.screenOf(what === 'big' ? sieves[0].g.localToWorld(new THREE.Vector3(0, 0.4, 0)) : what === 'small' ? sieves[1].g.localToWorld(new THREE.Vector3(0, 0.4, 0)) : what === 'side' ? new THREE.Vector3(1.2, UP, 0) : what === 'other' ? new THREE.Vector3(-1.2, UP, 0) : new THREE.Vector3(0, UP, 0)),
  };
}
