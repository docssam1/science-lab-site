// 5-1 3단원 「메추리알은 어떤 용액에서 높이 뜰까요?」
// 숟가락에 올린 메추리알을 물·연한 소금물·진한 소금물 비커에 끌어 넣는다. 그다음 물 비커에 소금을 넣거나 물을 더 넣어 본다.
// 뜨는 높이는 교재 표(바닥·중간·수면 위)와 확인 문제(소금 0·2숟가락 바닥, 4숟가락 중간, 6숟가락 수면 위)를 따른다.
import { autoRun } from './auto-run.js';
import { dragger, shadows, proxy, deskMat, clamp } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

// [이름, 뜨는 단계(0 바닥·1 중간·2 수면 위), 물빛, 윗면, 불투명]
const CUPS = [['물', 0, 0x8fd0ec, 0xbfe6f6, 0.32], ['연한 소금물', 1, 0x6fc0e2, 0xaee0f0, 0.38], ['진한 소금물', 2, 0x4aa9d6, 0x8ccfe8, 0.44]];
const PLACE = ['바닥에 가라앉음', '중간에 떠 있음', '수면 위로 떠오름'];
const X = [-1.9, 0, 1.9], R = 0.8, H = 2.4, LEVEL = 1.75, Y = [0.34, 1.0, 1.78], HOME = [0, 0.42, 3.15];

export async function mountQuailFloat(el, opts = {}) {
  const lab = await open321(el, {
    name: 'quail-float', aria: '물, 연한 소금물, 진한 소금물 비커와 숟가락에 올린 메추리알. 알을 끌어 비커에 넣어요.',
    steps: ['예상하기', '비커에 넣기', '소금 넣어 띄우기'],
    choices: CUPS.map((c, i) => choice(String(i), c[0])).join(''),
    cells: [['salt', '물 비커에 넣은 소금']],
    buttons: `<button type="button" class="btn primary" data-act="salt" hidden>소금 2숟가락 넣기</button><button type="button" class="btn" data-act="water" hidden>물 더 넣기</button>${AGAIN}`,
    head: ['비커', '메추리알의 위치'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const [W, S] = await Promise.all([import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-s51-u03.js')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 6.8, 5.6, { z: 1.3, color: 0xd9b98c });

  const cups = CUPS.map(([name, level, color, top, opacity], i) => {
    const g = new THREE.Group(); g.position.set(X[i], 0, 0); world.add(g);
    W.beaker(g, 0, 0, 0, { r: R, h: H, marks: false });
    const liquid = new THREE.Group(); g.add(liquid); W.pool(liquid, R - 0.05, 0.07, LEVEL, { color, top, opacity });
    plate(lab, world, name, 1.82, 0.66, { x: X[i], y: 0.14, z: 1.25, rx: -1.05 });
    const egg = new THREE.Group(); g.add(egg); S.quailEgg(egg, 0, 0, 0, 1.12); egg.visible = false;
    return { g, liquid, egg, name, level, i, done: false };
  });
  // 손에 든 숟가락과 알
  const hand = new THREE.Group(); hand.position.set(...HOME); world.add(hand);
  const spoon = new THREE.Group(); hand.add(spoon); S.spoon(spoon, 0, -0.42, 0, { rot: [0, -0.55, 0], len: 1.5, s: 1.3 });
  S.quailEgg(hand, 0, 0, 0, 1.12);
  proxy(THREE, hand, 1.9, 1.3, 1.3, 0.25, -0.05, 0);
  const salt = Array.from({ length: 26 }, (_, k) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), P.matte(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.3 }));
    m.visible = false; m.userData.noFrame = true; world.add(m); return { m, k };
  });
  shadows(world);
  stage.setView({ theta: 0, phi: 1.02, frame: [[-2.8, 0, -0.9], [2.8, 3.1, 3.8]] });

  let phase = 'guess', guess = null, spoons = 0, extra = 0, busy = false, held = false, rows = [], plane = null, grabOff = null;
  const btn = (a) => el.querySelector(`[data-act="${a}"]`);
  const push = (row) => { if (!rows.some((r) => r[0] === row[0])) rows.push(row); lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const setPhase = (p) => {
    phase = p; el.dataset.state = p;
    btn('salt').hidden = btn('water').hidden = !(p === 'salt' || p === 'done');
    hand.visible = p !== 'salt' && p !== 'done';
    guide();
  };
  const mouth = (i) => new THREE.Vector3(X[i], H + 0.35, 0);
  function guide() {
    hint(null);
    if (phase !== 'drop' || busy) return;
    const c = cups.find((x) => !x.done); if (!c) return;
    hint({ from: () => hand.position, to: () => mouth(c.i), label: '끌어서 비커에 넣어요', far: 0.8 });
  }
  function fall(egg, from, level, done) {
    // 물에 들어가 내려갔다가 제 높이에 멈춘다
    const to = Y[level], deep = Math.max(0.34, to - 0.55);
    lab.tween(1.5, (u) => {
      egg.position.y = u < 0.45 ? from + (deep - from) * (u / 0.45) ** 1.6 : to + (deep - to) * Math.cos((u - 0.45) / 0.55 * Math.PI * 1.5) * (1 - (u - 0.45) / 0.55) * (level ? 1 : 0) + (level ? 0 : (deep - to) * (1 - (u - 0.45) / 0.55));
      egg.rotation.z = Math.sin(u * 7) * 0.14 * (1 - u);
    }, () => { egg.position.y = to; egg.rotation.z = 0; done?.(); });
  }
  function put(c) {
    busy = true; hint(null); c.done = true;
    const from = hand.position.clone(), over = mouth(c.i);
    lab.tween(0.35, (u) => hand.position.lerpVectors(from, over, u), () => {
      hand.visible = false; c.egg.visible = true; c.egg.position.set(0, H + 0.35, 0);
      tip(`${c.name}에 넣은 메추리알을 지켜봐요.`);
      fall(c.egg, H + 0.35, c.level, () => {
        busy = false; push([c.name, PLACE[c.level]]);
        hand.position.set(...HOME); hand.visible = true;
        if (cups.every((x) => x.done)) {
          step(2); setPhase('salt');
          const ok = guess === '2';
          tip(`진한 소금물에서 가장 높이 떴어요. ${guess === 'skip' ? '' : ok ? '예상이 맞았어요!' : '예상과 달랐네요.'} 이제 소금 단추를 눌러 물 비커에 넣어요.`);
          need(el, '[data-act="salt"]');
        } else { tip(`${c.name}에서는 ${PLACE[c.level]}. 다른 비커에도 넣어요.`); guide(); }
      });
    });
  }
  // 물 비커: 소금 2숟가락마다, 물을 더 넣으면 한 단계 낮아진다
  const levelNow = () => Math.max(0, (spoons >= 6 ? 2 : spoons >= 4 ? 1 : 0) - extra);
  const paintWater = () => { read('salt', `${spoons}숟가락`); el.dataset.spoons = String(spoons); };
  function moveEgg(done) {
    const egg = cups[0].egg, from = egg.position.y, to = Y[levelNow()];
    lab.tween(1.1, (u) => { egg.position.y = from + (to - from) * u * u * (3 - 2 * u); egg.rotation.z = Math.sin(u * 9) * 0.12 * (1 - u); }, done);
  }
  function addSalt() {
    if (busy || (phase !== 'salt' && phase !== 'done')) return;
    if (spoons >= 6) return tip('메추리알이 벌써 수면 위에 떠 있어요. 물을 더 넣어 봐요.');
    busy = true; hint(null); need(el, null); lab.show();
    const c = cups[0];
    lab.tween(0.7, (u) => salt.forEach(({ m, k }) => {
      const f = u * 1.8 - (k / salt.length) * 0.8; m.visible = f > 0 && f < 1;
      m.position.set(X[0] + ((k * 7) % 11 - 5) * 0.06, H + 0.5 - f * f * (H + 0.3 - 0.2), ((k * 5) % 7 - 3) * 0.07);
      m.rotation.set(k + u * 8, k, u * 6);
    }), () => {
      salt.forEach(({ m }) => { m.visible = false; }); spoons += 2; extra = 0; paintWater();
      tip('저어서 녹여요.');
      moveEgg(() => {
        busy = false;
        const lv = levelNow();
        push([`물 + 소금 ${spoons}숟가락`, PLACE[lv]]);
        tip(`소금 ${spoons}숟가락: 메추리알이 ${lv === 0 ? '아직 바닥에 있어요. 소금을 더 넣어요.' : lv === 1 ? '중간까지 떠올랐어요. 더 넣어 볼까요?' : '수면 위로 떠올랐어요! 용액이 진해졌어요. 물도 더 넣어 봐요.'}`);
        need(el, lv < 2 ? '[data-act="salt"]' : '[data-act="water"]');
      });
    });
    return undefined;
  }
  function addWater() {
    if (busy || (phase !== 'salt' && phase !== 'done')) return;
    if (levelNow() === 0) return tip('메추리알이 바닥에 있어요. 소금을 넣어 띄운 뒤에 물을 넣어 봐요.');
    if (extra >= 1) return tip('비커가 가득 차 가요. 소금을 더 넣으면 다시 떠올라요.');
    busy = true; hint(null); need(el, null); lab.show();
    const c = cups[0];
    lab.tween(0.8, (u) => { c.liquid.scale.y = 1 + 0.16 * u; c.liquid.position.y = -0.07 * 0.16 * u; }, () => {
      extra = 1; tip('물이 늘어 소금물이 연해졌어요.');
      moveEgg(() => {
        busy = false; setPhase('done'); push([`소금 ${spoons}숟가락에 물 더 넣기`, PLACE[levelNow()]]);
        tip('물을 더 넣으니 연해져서 메추리알이 더 낮게 떠요.');
      });
    });
    return undefined;
  }

  const ray0 = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (busy || phase !== 'drop') return null;
      stage.root.updateMatrixWorld(true);
      return ray.intersectObject(hand.children.find((m) => m.isMesh && !m.visible), false)[0] ? 'egg' : null;
    },
    down: (h, ray) => {
      held = true; hint(null);
      plane = new THREE.Plane().setFromNormalAndCoplanarPoint(stage.camera.getWorldDirection(new THREE.Vector3()), hand.position);
      const p = ray.ray.intersectPlane(plane, ray0); grabOff = p ? hand.position.clone().sub(p) : new THREE.Vector3();
    },
    move: (h, ray) => {
      if (!held) return;
      const p = ray.ray.intersectPlane(plane, ray0); if (!p) return;
      hand.position.copy(p).add(grabOff);
    },
    up: () => {
      if (!held) return;
      held = false;
      // 화면에서 알이 어느 비커 위에 있는지로 고른다
      const [ex, ey] = lab.screenOf(hand.position.clone());
      const c = cups.find((x) => {
        const [mx, my] = lab.screenOf(new THREE.Vector3(X[x.i], H, 0));
        const [rx] = lab.screenOf(new THREE.Vector3(X[x.i] + R * 1.15, H, 0));
        const [, by] = lab.screenOf(new THREE.Vector3(X[x.i], 0.2, 0));
        return Math.abs(ex - mx) < rx - mx && ey > my - 110 && ey < by;
      });
      if (c && !c.done) put(c);
      else {
        const from = hand.position.clone();
        lab.tween(0.3, (u) => hand.position.lerpVectors(from, new THREE.Vector3(...HOME), u), () => { tip(c ? `${c.name}에는 벌써 넣었어요. 다른 비커에 넣어요.` : '메추리알을 비커 입구까지 끌어 놓아요.'); guide(); });
      }
    },
  });

  const choose = (k) => {
    if (phase !== 'guess' && !(phase === 'drop' && !cups.some((c) => c.done))) return;
    guess = k; step(1); setPhase('drop'); tip('숟가락의 메추리알을 끌어 세 비커에 하나씩 넣어요.');
  };
  onChoose(lab, el, { guess: choose, again: () => reset(), more: { salt: addSalt, water: addWater } });
  function reset() {
    lab.clear(); guess = null; spoons = 0; extra = 0; busy = false; held = false; rows = []; lab.rows = rows;
    cups.forEach((c) => { c.done = false; c.egg.visible = false; c.liquid.scale.y = 1; c.liquid.position.y = 0; });
    salt.forEach(({ m }) => { m.visible = false; });
    hand.position.set(...HOME);
    el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed'));
    need(el, null); step(0); setPhase('guess'); table(rows); paintWater();
    tip('메추리알이 가장 높이 뜨는 비커는 어느 것일까요?');
  }
  reset();

  // 자동 모드: 세 비커에 메추리알을 넣은 다음, 물 비커에 소금을 넣고 물을 더 넣어 본다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || busy || cups.some((c) => c.done)) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      for (const c of cups) {
        hint(null); busy = true;
        say(`${c.name}에 메추리알을 넣어요.`);
        const from = hand.position.clone(), to = mouth(c.i);
        let ok = false;
        try {
          await tween(1100, (u) => { hand.position.lerpVectors(from, to, u); hand.position.y += Math.sin(u * Math.PI) * 0.4; });
          ok = true; put(c);
        } finally { if (!ok) { busy = false; hand.position.set(...HOME); } }
        await until(() => !busy, 600000);
        hint(null);
        if (!cups.every((x) => x.done)) say(`${c.name}에서는 ${PLACE[c.level]}.`);
        await wait(cups.every((x) => x.done) ? 3000 : 2000);
      }
      for (const n of [2, 4, 6]) {
        say(`물 비커에 소금을 넣어요. 모두 ${n}숟가락이 돼요.`);
        await wait(900);
        click('[data-act="salt"]');
        await until(() => spoons === n && !busy, 600000);
        await wait(2200);
      }
      say('이번에는 물을 더 넣어요.');
      await wait(900);
      click('[data-act="water"]');
      await until(() => phase === 'done' && !busy, 600000);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    rows,
    at: (what) => lab.screenOf(what === 'egg' ? hand.position.clone() : mouth(what)),
    pause() {},
    dispose: lab.dispose,
  };
}
