// 3-1 생물의 한살이 「강낭콩 씨가 싹트려면 무엇이 필요할까요?」
// 물병을 끌어 물을 주고, 접시를 끌어 냉장고에 넣은 뒤 며칠 기다려 어느 씨가 싹트는지 비교한다.
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced, drop } from './lab-mag-common.js';
import { addCss, plate, mover, smooth, screenXY, setPressed, need, fontReady } from './lab-s313-common.js';
import { autoRun } from './auto-run.js';

const NAMES = ['가', '나', '다'];
const HOMES = [[-1.68, 0.55], [0, 0.55], [1.68, 0.55]];
const FR = { x: 0.3, z: -2.2 };
const BOTTLE = { x: -1.3, z: 2.75 };

export async function mountGerm(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'germ', aria: '강낭콩 씨가 든 접시 세 개, 물병, 냉장고. 물병과 접시를 끌어 조건을 다르게 하고 며칠 기다려요.',
    steps: ['예상하기', '준비하기', '결과 보기'],
    choices: '<button type="button" class="btn" data-guess="0" aria-pressed="false">가<small>교실, 물 없음</small></button><button type="button" class="btn" data-guess="1" aria-pressed="false">나<small>교실, 물 있음</small></button><button type="button" class="btn" data-guess="2" aria-pressed="false">다<small>냉장고, 물 있음</small></button>',
    cells: [['day', '지난 날'], ['water', '물 준 접시']],
    buttons: '<button type="button" class="btn s313-go" data-act="wait" hidden>며칠 기다리기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['접시', '물', '둔 곳', '결과'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s313-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [U] = await Promise.all([import('../tools/textbook-3d/parts-s31-u04.js'), fontReady('가나다냉장고물병교실싹텄어요그대로')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 5.8, 8.6, { color: 0xd8bd90, z: -0.1 });

  const box = (p, w, h, d, m, x, y, z, r = 0.04) => { const o = new THREE.Mesh(KIT.roundedBoxGeometry(w, h, d, r, 3), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; p.add(o); return o; };

  // 냉장고(속이 보이게 윗면을 열었다). 문은 아래 경첩으로 앞으로 눕는다
  const fridge = new THREE.Group(); fridge.position.set(FR.x, 0, FR.z); world.add(fridge);
  const shell = P.paint(0xe9eef2, { roughness: 0.3 }), inside = P.matte(0xcfe6f7, { roughness: 0.7 });
  box(fridge, 2.3, 0.12, 2.0, inside, 0, 0.06, 0);
  box(fridge, 2.3, 1.5, 0.16, shell, 0, 0.75, -1.0); box(fridge, 2.0, 1.25, 0.04, inside, 0, 0.72, -0.9);
  box(fridge, 0.16, 0.9, 2.0, shell, -1.15, 0.45, 0); box(fridge, 0.16, 0.9, 2.0, shell, 1.15, 0.45, 0);
  for (const y of [0.55, 0.85]) P.line(fridge, [-1.0, y, -0.86], [1.0, y, -0.86], P.metal(0xbfccd6), 0.022);
  const door = new THREE.Group(); door.position.set(0, 0.1, 1.04); fridge.add(door);
  box(door, 2.36, 0.82, 0.14, shell, 0, 0.41, 0); box(door, 0.9, 0.1, 0.1, P.metal(0x9fb0bd), 0, 0.68, 0.11);
  const fname = plate(lab, fridge, '냉장고', { h: 0.46, border: '#3a7fb5' }); fname.position.set(0, 1.78, -1.0);

  // 접시와 씨
  function dishModel(wet, sprout) {
    const g = new THREE.Group();
    const d = U.petri(g, 0, 0, 0.76, { wet });
    if (wet) d.children.forEach((m) => { if (m.material && !m.material.transparent) m.material.color.offsetHSL(0, 0, -0.06); });
    [[-0.3, -0.18, 0.5], [0.3, -0.12, -0.9], [0.02, 0.33, 2.4]].forEach(([x, z, turn], i) => {
      const s = sprout ? 0.54 : 0.4, y = sprout ? 0.37 : 0.31;
      U.beanSeed(g, x, y, z, s, { turn, c: sprout ? 0xa4493c : 0x8e3b32 });
      if (sprout) {
        // 뿌리는 배꼽(흰 줄)이 있는 쪽에서 나온다. 흰 솜 위에서 보이게 연한 노란색
        const dx = -Math.sin(turn), dz = -Math.cos(turn), sx = -dz, sz = dx, k = i % 2 ? 1 : -1;
        const at = (l, side, dy) => [x + dx * l + sx * side * k, y + dy, z + dz * l + sz * side * k];
        const root = [at(0.08, 0, 0.02), at(0.23, 0, 0.07), at(0.34, 0.07, 0.03), at(0.38, 0.19, -0.02)];
        P.tube(g, root, 0.056, P.matte(0xf0c95c), { n: 24 });
        P.mesh(g, new THREE.SphereGeometry(0.062, 12, 10), P.matte(0xd99a2b), ...root[3]);
      }
    });
    shadows(g);
    return g;
  }
  const dishes = NAMES.map((n, i) => {
    const g = new THREE.Group(); world.add(g);
    const inner = new THREE.Group(); g.add(inner);
    const tag = plate(lab, g, `${n} 접시`, { h: 0.36 }); tag.position.set(0, 0.34, 1.02); tag.rotation.x = -0.9;
    const grab = proxy(THREE, g, 1.55, 0.6, 1.6);
    return { n, i, g, inner, tag, grab, wet: false, cold: false, sprout: false };
  });
  const results = dishes.map((d) => [true, false].map((ok) => { const m = plate(lab, d.g, ok ? '싹텄어요!' : '그대로', ok ? { h: 0.46, bg: '#1f7a45', color: '#ffffff', border: '#ffffff' } : { h: 0.42 }); m.position.set(0, 0.9, -0.55); m.rotation.x = -0.6; m.visible = false; return m; }));
  const showResults = (on) => dishes.forEach((d) => { results[d.i][0].visible = on && d.sprout; results[d.i][1].visible = on && !d.sprout; });
  const redraw = (d) => { [...d.inner.children].forEach(drop); d.inner.add(dishModel(d.wet, d.sprout)); };

  // 물병
  const bottle = new THREE.Group(); world.add(bottle);
  const bb = new THREE.Group(); bottle.add(bb);
  P.lathe(bb, [[0, 0], [0.3, 0], [0.34, 0.08], [0.34, 0.8], [0.24, 1.0], [0.11, 1.08], [0.11, 1.18], [0, 1.18]], P.glass(0xbfe6f7, 0.42), 0, 0, 0);
  const wat = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.62, 40), new THREE.MeshPhysicalMaterial({ color: 0x4fb0e8, roughness: 0.1, transparent: true, opacity: 0.8 })); wat.position.y = 0.36; bb.add(wat);
  P.cyl(bb, 0.13, 0.13, 0.14, P.paint(0x2c7fc4), 0, 1.23, 0); P.cyl(bb, 0.03, 0.06, 0.3, P.paint(0x2c7fc4), 0, 1.43, 0);
  shadows(bb);
  const bottleGrab = proxy(THREE, bottle, 1.0, 1.7, 1.0, 0, 0.75, 0);
  const bottleTag = plate(lab, world, '물병', { h: 0.36, border: '#2c7fc4' }); bottleTag.position.set(BOTTLE.x + 0.95, 0.16, BOTTLE.z); bottleTag.rotation.x = -1.05;
  const dropG = new THREE.SphereGeometry(0.055, 12, 10), dropM = new THREE.MeshPhysicalMaterial({ color: 0x4fb0e8, roughness: 0.05, transparent: true, opacity: 0.9 });
  const drops = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(dropG, dropM); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; world.add(m); return m; });

  // 덮는 상자
  const covers = dishes.map(() => {
    const g = new THREE.Group(); world.add(g);
    const card = P.matte(0xb98a52, { roughness: 0.9 });
    box(g, 1.62, 0.86, 1.66, card, 0, 0.43, 0, 0.05);
    box(g, 1.64, 0.04, 0.3, P.matte(0xd8b57c), 0, 0.875, 0, 0.01);
    g.userData.noFrame = true; g.visible = false; return g;
  });

  let guess = null, rows = [], phase = 'set', pour = null;
  const posOf = (d) => new THREE.Vector3(d.cold ? FR.x : HOMES[d.i][0], d.cold ? 0.13 : 0, d.cold ? FR.z + 0.05 : HOMES[d.i][1]);
  const waterRead = () => read('water', dishes.filter((d) => d.wet).map((d) => d.n).join(', ') || '없음');
  function guideNext() {
    if (phase !== 'set' || !guess) return hint(null);
    const [, b, c] = dishes;
    const water = (d) => hint({ from: () => new THREE.Vector3(BOTTLE.x, 0.9, BOTTLE.z), to: () => d.g.position, label: `${d.n} 접시에 물 주기`, far: 0.7 });
    if (!b.wet) water(b);
    else if (!c.wet) water(c);
    else if (!c.cold) hint({ from: () => c.g, to: () => new THREE.Vector3(FR.x, 0.5, FR.z), label: '다 접시를 냉장고로', far: 0.7 });
    else { hint(null); tip('조건을 만들었어요. 「며칠 기다리기」를 눌러요.'); }
  }
  const tags = () => dishes.forEach((d) => { d.tag.position.z = d.cold ? 0.9 : 1.02; });
  function reset(keepGuess) {
    move.clear(); showResults(false); phase = 'set'; pour = null; drops.forEach((m) => { m.visible = false; });
    dishes.forEach((d) => { d.wet = d.cold = d.sprout = false; redraw(d); d.g.position.copy(posOf(d)); });
    covers.forEach((c) => { c.visible = false; }); door.rotation.x = 1.56;
    bottle.position.set(BOTTLE.x, 0, BOTTLE.z); bb.rotation.z = 0; tags(); waterRead(); read('day', '0일'); hint(null);
    el.querySelector('[data-act="wait"]').textContent = '며칠 기다리기';
    if (keepGuess && guess) { el.querySelector('[data-act="wait"]').hidden = false; step(1); el.dataset.state = 'go'; tip('이번에는 조건을 바꾸어 만들어 봐요.'); return; }
    guess = null; rows = []; table(rows);
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    el.querySelector('[data-act="wait"]').hidden = true; step(0); el.dataset.state = 'guess';
    tip('가에는 물을 안 주고, 나와 다에는 물을 줘요. 다는 냉장고에 넣어요. 어느 씨가 싹틀까요?');
  }
  function conclude() {
    const has = (wet, cold) => dishes.some((d) => d.wet === wet && d.cold === cold);
    const water = has(true, false) && has(false, false), temp = has(true, false) && has(true, true);
    const n = dishes.filter((d) => d.sprout).map((d) => d.n);
    const said = guess != null && guess !== 'skip' ? (dishes[+guess].sprout ? '예상이 맞았어요! ' : '예상과 달랐네요. ') : '';
    if (water && temp) return `${said}${n.join(', ')} 접시만 싹텄어요. 씨가 싹트려면 물과 알맞은 온도가 필요해요!`;
    if (water) return `${said}물을 준 씨만 싹텄어요. 이번에는 냉장고에도 넣어 비교해 봐요.`;
    if (temp) return `${said}냉장고 속 씨는 싹트지 않았어요. 이번에는 물을 안 준 접시도 비교해 봐요.`;
    return `${said}${n.length ? `${n.join(', ')} 접시가 싹텄어요.` : '아무것도 싹트지 않았어요.'} 조건 하나만 다른 접시끼리 비교해 봐요.`;
  }
  function wait() {
    phase = 'wait'; hint(null); el.querySelector('[data-act="wait"]').hidden = true; el.dataset.state = 'wait';
    tip('교실 접시는 상자로 덮어 냉장고처럼 어둡게 했어요. 며칠 기다려요.');
    const room = dishes.filter((d) => !d.cold);
    room.forEach((d) => { covers[d.i].visible = true; covers[d.i].position.set(HOMES[d.i][0], 3, HOMES[d.i][1]); });
    move.add(0.6, (u) => { const e = smooth(u); room.forEach((d) => { covers[d.i].position.y = 3 * (1 - e); }); door.rotation.x = 1.56 * (1 - e); }, () => {
      let shown = 0;
      move.add(2.4, (u) => { const day = Math.min(4, 1 + Math.floor(u * 4)); if (day !== shown) { shown = day; read('day', `${day}일`); } }, () => {
        dishes.forEach((d) => { d.sprout = d.wet && !d.cold; redraw(d); });
        move.add(0.7, (u) => { const e = smooth(u); room.forEach((d) => { covers[d.i].position.y = 3 * e; }); door.rotation.x = 1.56 * e; }, () => {
          covers.forEach((c) => { c.visible = false; }); phase = 'done'; showResults(true);
          rows = dishes.map((d) => [d.n, d.wet ? '줬어요' : '안 줬어요', d.cold ? '냉장고' : '교실', d.sprout ? '싹텄어요' : '그대로']); table(rows); opts.onRecord?.(rows);
          step(3); el.dataset.state = 'done'; tip(conclude());
          const w = el.querySelector('[data-act="wait"]'); w.hidden = false; w.textContent = '조건 바꾸어 다시 하기';
        });
      });
    });
  }
  function startPour(d) {
    phase = 'pour'; hint(null);
    const from = bottle.position.clone(), to = posOf(d).add(new THREE.Vector3(-0.95, 1.55, 0));
    move.add(0.3, (u) => { const e = smooth(u); bottle.position.lerpVectors(from, to, e); bb.rotation.z = -1.9 * e; }, () => {
      pour = { d, t: 0 };
      move.add(0.8, () => {}, () => {
        pour = null; drops.forEach((m) => { m.visible = false; });
        d.wet = true; redraw(d); waterRead();
        const a = bottle.position.clone();
        move.add(0.35, (u) => { const e = smooth(u); bottle.position.lerpVectors(a, new THREE.Vector3(BOTTLE.x, 0, BOTTLE.z), e); bb.rotation.z = -1.9 * (1 - e); }, () => { phase = 'set'; tip(`${d.n} 접시의 솜이 촉촉해졌어요.`); guideNext(); });
      });
    });
  }

  const pt = new THREE.Vector3();
  const nearest = (p) => dishes.find((d) => Math.hypot(p.x - d.g.position.x, p.z - d.g.position.z) < 0.95);
  dragger(el, lab, {
    pick: (ray) => {
      if (move.busy() || phase !== 'set') return null;
      if (ray.intersectObject(bottleGrab)[0]) return { kind: 'bottle' };
      const hit = ray.intersectObjects(dishes.map((d) => d.grab))[0];
      return hit ? { kind: 'dish', d: dishes.find((d) => d.grab === hit.object) } : null;
    },
    down: (h) => {
      if (!guess) { tip('먼저 어느 접시의 씨가 싹틀지 골라요.'); need(el, '[data-guess]'); h.locked = true; return; }
      hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const y = h.kind === 'bottle' ? 0.9 : 0.6;
      const p = onFloor(THREE, ray, y, pt); if (!p) return;
      h.moved = true;
      if (h.kind === 'bottle') bottle.position.set(clamp(p.x, -2.4, 2.4), y - 0.5, clamp(p.z, -2.6, 3.1));
      else h.d.g.position.set(clamp(p.x, -2.4, 2.4), y, clamp(p.z, -2.6, 2.4));
    },
    up: (h) => {
      if (h.locked) return;
      if (h.kind === 'bottle') {
        const d = h.moved && nearest(bottle.position);
        if (d && !d.wet) { startPour(d); return; }
        bottle.position.set(BOTTLE.x, 0, BOTTLE.z);
        tip(d ? `${d.n} 접시는 이미 촉촉해요.` : '물병을 접시 위까지 끌어요.'); guideNext(); return;
      }
      const d = h.d, p = d.g.position, inFridge = h.moved && Math.abs(p.x - FR.x) < 1.3 && p.z < FR.z + 1.25;
      let cold = d.cold;
      if (h.moved) cold = inFridge;
      if (cold && dishes.some((o) => o !== d && o.cold)) { cold = d.cold; tip('냉장고에는 접시 하나만 넣어요.'); }
      else if (cold && !d.cold) tip(`${d.n} 접시를 냉장고에 넣었어요. 냉장고 속은 차가워요.`);
      else if (!cold && d.cold) tip(`${d.n} 접시를 교실로 꺼냈어요.`);
      d.cold = cold; tags();
      const from = d.g.position.clone(), to = posOf(d);
      move.add(0.3, (u) => d.g.position.lerpVectors(from, to, smooth(u)), () => guideNext());
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess != null) {
      guess = b.dataset.guess; setPressed(el, '[data-guess]', b);
      step(1); el.dataset.state = 'go'; el.querySelector('[data-act="wait"]').hidden = false;
      tip('물병을 끌어 물을 주고, 접시를 끌어 냉장고에 넣어요.'); guideNext();
    } else if (b.dataset.act === 'wait') {
      if (move.busy()) return;
      if (phase === 'done') { reset(true); guideNext(); } else if (phase === 'set') wait();
    } else if (b.dataset.act === 'again') reset(false);
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => {
    const d = Math.min(raw ?? dt, 0.1); move.tick(d);
    if (pour) {
      pour.t += d; const mouth = bb.localToWorld(new THREE.Vector3(0, 1.6, 0)); world.worldToLocal(mouth);
      drops.forEach((m, i) => { const q = (pour.t * 2.4 + i / drops.length) % 1; m.visible = true; m.position.set(mouth.x + q * 0.4, mouth.y - q * q * (mouth.y - 0.25), mouth.z + Math.sin(i * 3) * 0.05); });
    }
  };
  stage.setView({ theta: 0, phi: 0.62, frame: [[-2.55, 0, -3.35], [2.55, 2.1, 3.3]] });
  reset(false);

  // 자동 모드: 나·다 접시에 물을 주고 다 접시를 냉장고에 넣은 뒤 며칠 기다린다
  // 자동 모드에서 예상할 시간이 지난 뒤에는 고르기 단추를 눌러도 기록이 바뀌지 않게 한다
  const lock = (on) => { el.querySelector('.mg-choices').style.pointerEvents = on ? 'none' : ''; };
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait: pause, tween, until }) => {
      reset(false);
      try {
        say('어느 접시의 씨가 싹틀지 눌러서 예상해 봐요.');
        await until(() => guess != null, 3500);
        if (guess == null) { guess = 'skip'; step(1); el.dataset.state = 'go'; el.querySelector('[data-act="wait"]').hidden = false; }
        lock(true); hint(null);
        const [, b, c] = dishes;
        for (const d of [b, c]) {
          say(`${d.n} 접시에 물을 줘요.`);
          await pause(1000);
          startPour(d);
          await until(() => phase === 'set', 30000); hint(null);
          await pause(1800);
        }
        say('다 접시를 냉장고에 넣어요.');
        await pause(800);
        const from = c.g.position.clone(), over = new THREE.Vector3(FR.x, 0.6, FR.z);
        await tween(1300, (u) => c.g.position.lerpVectors(from, over, u));
        c.cold = true; tags();
        await tween(400, (u) => c.g.position.lerpVectors(over, posOf(c), u));
        say('다 접시를 냉장고에 넣었어요. 냉장고 속은 차가워요.');
        await pause(2500);
        wait();
        await until(() => phase === 'done', 30000);
        await pause(3000);
      } finally { lock(false); if (phase === 'set') dishes.forEach((d) => d.g.position.copy(posOf(d))); }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, id) => screenXY(lab, what === 'bottle' ? new THREE.Vector3(bottle.position.x, 0.75, bottle.position.z) : what === 'dish' ? new THREE.Vector3(dishes[id].g.position.x, dishes[id].g.position.y + 0.25, dishes[id].g.position.z) : new THREE.Vector3(FR.x, 0.4, FR.z)),
  };
}
