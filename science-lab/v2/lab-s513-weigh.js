// 5-1 3단원 「녹기 전과 녹은 뒤의 무게는 어떻게 다를까요?」
// 비커·유리 막대·설탕 약포지를 끌어다 저울에 올려 재고, 설탕을 쏟아 저어 녹인 다음 빈 약포지까지 다시 올린다.
import { autoRun } from './auto-run.js';
import { dragger, onFloor, shadows, proxy, deskMat, clamp } from './lab-mag-common.js';
import { board } from './lab-s42-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const BEFORE = '비커(물), 막대, 약포지(설탕)';
const AFTER = '비커(설탕물), 막대, 빈 약포지';
// 물이 든 비커, 유리 막대, 빈 약포지, 설탕의 무게(g). 다 올리면 교재 표처럼 183.0 g.
const G = { beaker: 168.6, rod: 9.0, paper: 0.4, sugar: 5.0 };
const R = 0.78, H = 1.9, TOP = 0.77, SZ = -0.9;
const HOME = { beaker: [-1.75, 0, 2.15], rod: [0, 0.07, 2.2], paper: [1.75, 0.04, 2.15] };
const SLOT = { beaker: [-0.6, TOP, SZ], paper: [0.82, TOP + 0.03, SZ + 0.1], rod: [0.82, TOP + 0.07, SZ - 0.75] };
const ROD = 2.3;

export async function mountDissolveWeigh(el, opts = {}) {
  const lab = await open321(el, {
    name: 'dissolve-weigh', aria: '전자저울과 물이 든 비커, 유리 막대, 설탕을 담은 약포지. 끌어다 저울에 올려 무게를 재요.',
    steps: ['예상하기', '녹이기 전 재기', '녹이고 다시 재기'],
    choices: choice('light', '가벼워져요') + choice('same', '같아요') + choice('heavy', '무거워져요'),
    cells: [['weight', '저울의 무게']],
    buttons: AGAIN,
    head: ['', '녹이기 전', '녹인 뒤'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const [W, S] = await Promise.all([import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-s51-u03.js')]);
  if (!el.isConnected) return {};
  const V = (a) => new THREE.Vector3(...a);
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 7.4, 7.2, { z: 0.6, color: 0xe4d2ae });
  W.scale(world, 0, SZ);
  const lcd = board(lab, world, 1.72, 0.4, (g, w, h, text = '0.0 g') => {
    g.fillStyle = '#dce8d2'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1f2b1c'; g.font = `900 ${h * 0.84}px Pretendard, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h * 0.55);
  }, { x: 0, y: 0.34, z: SZ + 1.405 });

  // 비커(설탕이 가라앉았다가 녹는 곳까지)
  const beaker = new THREE.Group(); world.add(beaker);
  W.beaker(beaker, 0, 0, 0, { r: R, h: H });
  W.pool(beaker, R - 0.05, 0.07, 1.22, { color: 0x5fb9e4, top: 0xa6ddf3, opacity: 0.42 });
  const inside = new THREE.Group(); beaker.add(inside); inside.position.set(-0.12, 0.08, 0.05);
  S.heap(inside, 0, 0, 0, { r: 0.46, h: 0.3, color: S.POWDER.sugar, grain: 0.055, n: 130, cube: true });
  const haze = new THREE.Group(); beaker.add(haze); S.haze(haze, R - 0.2, 0.15, 1.15, { n: 7 });
  proxy(THREE, beaker, 1.75, 1.6, 1.75, 0, 0.8, 0);
  // 유리 막대
  const rod = new THREE.Group(); world.add(rod);
  S.rodStick(rod, [0, 0, 0], [0, ROD, 0], 0.075);
  proxy(THREE, rod, 0.62, ROD + 0.2, 0.62, 0, ROD / 2, 0);
  // 약포지와 설탕
  const paper = new THREE.Group(); world.add(paper);
  S.paperSheet(paper, 0, 0, 0, 1.15);
  const load = new THREE.Group(); paper.add(load);
  S.heap(load, 0, 0.01, 0, { r: 0.36, h: 0.22, color: S.POWDER.sugar, grain: 0.055, n: 110, cube: true });
  proxy(THREE, paper, 1.35, 0.7, 1.35, 0, 0.2, 0);
  const grains = new THREE.Group(); world.add(grains);
  const bits = Array.from({ length: 34 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), P.matte(S.POWDER.sugar, { roughness: 0.5 }));
    m.visible = false; m.userData.noFrame = true; grains.add(m); return { m, i };
  });
  shadows(world);
  const names = {
    beaker: plate(lab, world, '물 비커', 1.45, 0.46, { x: HOME.beaker[0], y: 0.05, z: 3.5 }),
    rod: plate(lab, world, '유리 막대', 1.45, 0.46, { x: 0, y: 0.05, z: 3.8 }),
    paper: plate(lab, world, '설탕', 1.2, 0.46, { x: HOME.paper[0], y: 0.05, z: 3.5 }),
  };
  stage.setView({ theta: 0, phi: 0.7, frame: [[-2.6, 0, -2.05], [2.6, 2.4, 3.95]] });

  const items = { beaker: { g: beaker, on: false }, rod: { g: rod, on: false }, paper: { g: paper, on: false } };
  let phase = 'guess', guess = null, sugarAt = 'paper', before = null, after = null, stirred = 0, held = null;

  const weight = () => (items.beaker.on ? G.beaker + (sugarAt === 'beaker' ? G.sugar : 0) : 0)
    + (items.rod.on ? G.rod : 0) + (items.paper.on ? G.paper + (sugarAt === 'paper' ? G.sugar : 0) : 0);
  const shown = () => `${weight().toFixed(1)}\u00a0g`;
  const show = () => { lcd.set(shown()); read('weight', shown()); el.dataset.weight = weight().toFixed(1); };
  const report = () => {
    const rows = [
      ['저울에 올린 것', before ? BEFORE : '?', after ? AFTER : '?'],
      ['전체 무게', before || '?', after || '?'],
    ];
    lab.rows = before ? rows : []; table(lab.rows); if (before) opts.onRecord?.(lab.rows);
  };
  const setPhase = (p) => { phase = p; el.dataset.state = p; guide(); };
  // 이름표는 물건이 제자리에 있을 때만 보인다.
  lab.frames.add(() => {
    for (const n of ['beaker', 'rod', 'paper']) names[n].visible = !items[n].on && held !== n && (n !== 'paper' || load.visible);
  });

  // 막대는 비커와 같이 있으면 비커에 꽂혀 있다
  function rodPose(over = null) {
    const it = items.rod;
    if (it.on && items.beaker.on) {
      const b = beaker.position, a = over ?? 0;
      const tip_ = new THREE.Vector3(b.x + Math.cos(a) * 0.62, b.y + 2.3, b.z + Math.sin(a) * 0.5);
      const foot = new THREE.Vector3(b.x - Math.cos(a) * 0.36, b.y + 0.14, b.z - Math.sin(a) * 0.32);
      rod.position.copy(foot); rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip_.sub(foot).normalize());
    } else if (it.on) { rod.position.set(SLOT.rod[0] - ROD / 2 - 0.1, SLOT.rod[1], SLOT.rod[2]); rod.rotation.set(0, 0, -Math.PI / 2); }
    else { rod.position.set(HOME.rod[0], HOME.rod[1], HOME.rod[2] - ROD / 2); rod.rotation.set(Math.PI / 2, 0, 0); }
  }
  function settle(name) {
    const it = items[name];
    if (name === 'rod') { rodPose(); return; }
    const to = V(it.on ? SLOT[name] : HOME[name]), from = it.g.position.clone();
    it.g.rotation.set(0, 0, 0);
    lab.tween(0.25, (u) => { it.g.position.lerpVectors(from, to, u); if (name === 'beaker') rodPose(); });
  }
  function guide() {
    hint(null);
    const onPan = new THREE.Vector3(0, TOP + 0.4, SZ);
    if (phase === 'load') {
      const k = ['beaker', 'rod', 'paper'].find((n) => !items[n].on); if (!k) return;
      const from = () => (k === 'rod' ? rod.localToWorld(new THREE.Vector3(0, ROD * 0.75, 0)) : items[k].g.position.clone().add(new THREE.Vector3(0, k === 'beaker' ? 1 : 0.25, 0)));
      hint({ from, to: () => onPan, label: '끌어서 저울에 올려요', far: 0.85 });
    } else if (phase === 'pour') {
      hint({ from: () => paper.position.clone().add(new THREE.Vector3(0, 0.25, 0)), to: () => beaker.position.clone().add(new THREE.Vector3(0, H + 0.4, 0)), label: '비커로 끌어 쏟아요', far: 0.9 });
    } else if (phase === 'stir') {
      hint({ from: () => rod.localToWorld(new THREE.Vector3(0, ROD - 0.1, 0)), to: () => beaker.position.clone().add(new THREE.Vector3(-0.7, 2.2, 0.3)), label: '잡고 빙빙 돌려요', far: 0.9 });
    } else if (phase === 'back') {
      hint({ from: () => paper.position.clone().add(new THREE.Vector3(0, 0.25, 0)), to: () => new THREE.Vector3(SLOT.paper[0], TOP + 0.4, SLOT.paper[2]), label: '저울에 올려요', far: 0.9 });
    }
  }

  function weighed() {
    before = shown(); report(); setPhase('wait');
    tip(`녹이기 전 무게는 ${before}이에요. 표에 적었어요.`);
    lab.tween(1.4, () => {}, () => { step(2); setPhase('pour'); tip('이제 약포지를 끌어 설탕을 비커에 쏟아요.'); });
  }
  function pour() {
    setPhase('pouring'); held = null; items.paper.on = false; show();
    const from = paper.position.clone(), b = beaker.position.clone();
    const over = new THREE.Vector3(b.x + R + 0.28, b.y + H + 0.5, b.z);
    tip('설탕이 물속으로 들어가요.');
    lab.tween(0.45, (u) => { paper.position.lerpVectors(from, over, u); paper.rotation.z = 0.75 * u; }, () => {
      const lip = new THREE.Vector3(b.x + 0.35, b.y + H + 0.35, b.z);
      lab.tween(1.1, (u) => {
        load.scale.setScalar(Math.max(0.001, 1 - u));
        bits.forEach(({ m, i }) => {
          const f = u * 1.9 - (i / bits.length) * 0.9; m.visible = f > 0 && f < 1;
          m.position.set(lip.x - f * 0.45 + ((i * 7) % 9 - 4) * 0.025, lip.y - f * f * (lip.y - b.y - 0.25), lip.z + ((i * 5) % 7 - 3) * 0.035);
          m.rotation.set(i + u * 9, i * 2, u * 6);
        });
        inside.visible = u > 0.35; inside.scale.setScalar(Math.max(0.001, clamp((u - 0.35) / 0.65, 0, 1)));
        sugarAt = u > 0.55 ? 'beaker' : 'none'; show();
      }, () => {
        bits.forEach(({ m }) => { m.visible = false; }); sugarAt = 'beaker'; load.visible = false; show();
        const up = paper.position.clone();
        lab.tween(0.5, (u) => { paper.position.lerpVectors(up, V(HOME.paper), u); paper.rotation.z = 0.75 * (1 - u); }, () => {
          setPhase('stir'); tip('설탕이 바닥에 가라앉아 있어요. 유리 막대를 잡고 빙빙 돌려 저어요.');
        });
      });
    });
  }
  function stir(amount, angle) {
    stirred = Math.min(1, stirred + amount);
    rodPose(angle);
    inside.scale.set(Math.max(0.001, 1 - stirred * 0.45), Math.max(0.001, 1 - stirred), Math.max(0.001, 1 - stirred * 0.45));
    inside.visible = stirred < 0.985;
    haze.visible = stirred > 0.03 && stirred < 1; haze.rotation.y = -angle * 0.6;
    el.dataset.stirred = stirred.toFixed(2);
    if (stirred >= 1 && phase === 'stir') {
      inside.visible = false; haze.visible = false; held = null; rodPose(0); setPhase('back');
      tip(`설탕이 다 녹아 보이지 않아요. 저울은 ${shown()}이에요. 처음처럼 빈 약포지도 올려요.`);
    } else if (phase === 'stir') tip(stirred > 0.5 ? '설탕이 조금밖에 안 보여요. 더 저어요.' : '설탕이 녹고 있어요. 계속 저어요.');
  }
  function finish() {
    after = shown(); report(); setPhase('done');
    const ok = guess === 'same';
    tip(`녹인 뒤에도 ${after}이에요. 녹은 설탕은 없어지지 않고 물속에 있어요. ${guess === 'skip' ? '' : ok ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }

  const boxes = () => [beaker, rod, paper].map((g) => ({ g, m: g.children.find((c) => c.isMesh && c.visible === false) }));
  const nameOf = (g) => (g === beaker ? 'beaker' : g === rod ? 'rod' : 'paper');
  const can = (name) => (phase === 'load') || (phase === 'pour' && name === 'paper') || (phase === 'stir' && name === 'rod') || (phase === 'back' && name === 'paper');
  let last = null, lastAngle = 0;
  dragger(el, lab, {
    pick: (ray) => {
      stage.root.updateMatrixWorld(true);
      const list = boxes().filter((b) => can(nameOf(b.g)));
      let best = null;
      for (const b of list) { const h = ray.intersectObject(b.m, false)[0]; if (h && (!best || h.distance < best.d)) best = { name: nameOf(b.g), d: h.distance }; }
      // 막대는 가늘어서 비커 안에 있어도 먼저 잡힌다
      const r = list.find((b) => b.g === rod);
      if (r && ray.intersectObject(r.m, false)[0]) return 'rod';
      return best?.name || null;
    },
    down: (name, ray) => {
      held = name; hint(null); need(el, null);
      if (name === 'rod' && phase === 'stir') { last = onFloor(THREE, ray, 2.3); return; }
      items[name].on = false; show();
      if (name === 'beaker' && items.rod.on) rodPose();
    },
    move: (name, ray) => {
      if (held !== name) return;
      if (name === 'rod' && phase === 'stir') {
        const p = onFloor(THREE, ray, 2.3); if (!p) return;
        const a = Math.atan2(p.z - beaker.position.z, p.x - beaker.position.x);
        const d = last ? Math.min(0.7, p.distanceTo(last)) : 0; last = p; lastAngle = a;
        if (d > 0.005) stir(d / 11, a);
        return;
      }
      const p = onFloor(THREE, ray, name === 'beaker' ? 1.6 : 1.2); if (!p) return;
      const x = clamp(p.x, -2.8, 2.8), z = clamp(p.z, -2.0, 3.2);
      if (name === 'rod') { rod.position.set(x, 1.1, z - 0.4); rod.rotation.set(0.35, 0, -0.35); return; }
      const lift = name === 'beaker' ? 1.15 : Math.hypot(x - beaker.position.x, z - beaker.position.z) < 1.5 ? beaker.position.y + H + 0.35 : 1.35;
      items[name].g.position.set(x, lift, z);
      if (name === 'beaker') rodPose();
      if (name === 'paper' && phase === 'pour' && Math.hypot(x - beaker.position.x, z - beaker.position.z) < 1.0) pour();
    },
    up: (name) => {
      if (held !== name) return;
      held = null;
      if (name === 'rod' && phase === 'stir') { guide(); return; }
      release(name);
    },
  });
  // 손을 뗀 자리가 저울 위면 올려놓는다
  function release(name) {
      const g = items[name].g.position;
      const x = name === 'rod' ? g.x : g.x, z = name === 'rod' ? g.z + 0.4 : g.z;
      items[name].on = Math.abs(x) < 2.0 && z < SZ + 1.75 && z > SZ - 1.9;
      settle(name); show();
      if (phase === 'load') {
        if (['beaker', 'rod', 'paper'].every((n) => items[n].on)) weighed();
        else { guide(); tip(items[name].on ? '하나 올렸어요. 남은 것도 저울에 올려요.' : '저울의 은색 판 위에 놓아요.'); }
      } else if (phase === 'back') { if (items.paper.on) finish(); else guide(); }
      else guide();
  }

  const choose = (k) => {
    if (phase !== 'guess' && phase !== 'load') return;
    guess = k;
    if (phase === 'guess') { step(1); setPhase('load'); tip('비커, 유리 막대, 설탕을 모두 끌어 저울에 올려요.'); }
  };
  onChoose(lab, el, { guess: choose, again: () => reset() });
  function reset() {
    lab.clear(); guess = null; before = after = null; stirred = 0; held = null; sugarAt = 'paper';
    for (const n of ['beaker', 'rod', 'paper']) items[n].on = false;
    beaker.position.set(...HOME.beaker); paper.position.set(...HOME.paper); paper.rotation.set(0, 0, 0); rodPose();
    load.visible = true; load.scale.setScalar(1); inside.visible = false; inside.scale.setScalar(1); haze.visible = false;
    bits.forEach(({ m }) => { m.visible = false; });
    el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed'));
    step(0); show(); report(); setPhase('guess');
    tip('설탕을 물에 녹이면 무게는 어떻게 될까요? 먼저 골라요.');
  }
  reset();

  // 자동 모드: 녹이기 전 무게를 재고, 설탕을 녹인 뒤 다시 잰다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || before || Object.values(items).some((i) => i.on) || (phase !== 'guess' && phase !== 'load')) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      // 끌어다 놓기: 그만두면 손에 든 것을 제자리에 내려놓는다.
      const carry = async (name, to, then) => {
        hint(null); held = name; items[name].on = false; show();
        const g = items[name].g, from = g.position.clone();
        let ok = false;
        try {
          await tween(1300, (u) => {
            g.position.lerpVectors(from, to, u); g.position.y += Math.sin(u * Math.PI) * 0.6;
            if (name === 'rod') rod.rotation.set(Math.PI / 2 * (1 - u) + 0.35 * u, 0, -0.35 * u);
            if (name === 'beaker') rodPose();
          });
          ok = true; held = null; then();
        } finally { if (!ok && !lab.canvas.classList.contains('mg-dragging')) { held = null; settle(name); show(); } }
      };
      const onPan = async (name, to) => { await carry(name, to, () => release(name)); hint(null); };
      say('비커, 유리 막대, 설탕을 저울에 올려요.');
      await onPan('beaker', new THREE.Vector3(SLOT.beaker[0], 1.15, SZ)); await wait(1500);
      await onPan('rod', new THREE.Vector3(0.3, 1.1, SZ - 0.4)); await wait(1500);
      await onPan('paper', new THREE.Vector3(SLOT.paper[0], 1.35, SLOT.paper[2]));
      await until(() => phase === 'pour', 600000);
      say(`녹이기 전 무게는 ${before}이에요. 이제 설탕을 비커에 쏟아요.`);
      hint(null); await wait(2000);
      await carry('paper', new THREE.Vector3(beaker.position.x + 0.6, beaker.position.y + H + 0.35, beaker.position.z), pour);
      await until(() => phase === 'stir', 600000);
      say('설탕이 바닥에 가라앉아 있어요. 유리 막대로 저어요.');
      hint(null); await wait(2000);
      let last = 0;
      await tween(6000, (u) => {
        if (phase !== 'stir') return;
        stir(u - last, u * Math.PI * 8); last = u;
        if (phase === 'stir') say('유리 막대로 빙빙 저어요. 설탕이 녹고 있어요.');
      });
      if (phase === 'stir') stir(1, 0);
      say('설탕이 다 녹아 보이지 않아요. 처음처럼 빈 약포지도 올려요.');
      hint(null); await wait(2500);
      await onPan('paper', new THREE.Vector3(SLOT.paper[0], 1.35, SLOT.paper[2]));
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    rows: lab.rows,
    at: (what) => lab.screenOf(what === 'beaker' ? beaker.position.clone().add(new THREE.Vector3(0, 0.8, 0))
      : what === 'rod' ? rod.localToWorld(new THREE.Vector3(0, ROD * 0.75, 0))
        : what === 'paper' ? paper.position.clone().add(new THREE.Vector3(0, 0.25, 0))
          : what === 'pan' ? new THREE.Vector3(0, TOP + 0.5, SZ)
            : what === 'panpaper' ? new THREE.Vector3(SLOT.paper[0], 1.2, SLOT.paper[2])
              : beaker.position.clone().add(new THREE.Vector3(Math.cos(what) * 0.8, 1.5, Math.sin(what) * 0.8))),
    pause() {},
    dispose: lab.dispose,
  };
}
