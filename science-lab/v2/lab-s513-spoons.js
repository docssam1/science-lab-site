// 5-1 3단원 「어떤 가루가 물에 가장 많이 녹을까요?」
// 같은 온도의 물 50 mL가 든 비커 세 개에 소금·설탕·베이킹 소다를 한 숟가락씩 넣고 저어, 바닥에 남는지 본다.
// 숫자는 교재 표: 설탕은 10숟가락까지 모두 녹고, 소금은 9숟가락부터, 베이킹 소다는 3숟가락부터 바닥에 남는다.
import { autoRun } from './auto-run.js';
import { dragger, onWall, shadows, proxy, deskMat, clamp } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

// [열쇠, 이름, 처음 바닥에 남는 숟가락 수]
const KINDS = [['salt', '소금', 9], ['sugar', '설탕', 99], ['soda', '베이킹 소다', 3]];
const X = [-1.85, 0, 1.85], R = 0.76, H = 2.0, LEVEL = 1.35, UP = 3.15, MAX = 10;
const COLS = [['1~2숟가락', 1, 2], ['3~8숟가락', 3, 8], ['9~10숟가락', 9, 10]];

export async function mountSpoonLimit(el, opts = {}) {
  const lab = await open321(el, {
    name: 'spoon-limit', aria: '물이 든 비커 세 개와 가루를 뜬 숟가락 세 개. 숟가락을 아래로 끌어 한 숟가락씩 넣어요.',
    steps: ['예상하기', '넣고 젓기', '견주기'],
    choices: KINDS.map(([k, n]) => choice(k, n)).join(''),
    cells: [['count', '비커마다 넣은 가루']],
    buttons: `<button type="button" class="btn primary" data-act="add" disabled>한 숟가락씩 넣고 젓기</button>${AGAIN}`,
    head: ['', ...COLS.map((c) => c[0])],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const [W, S] = await Promise.all([import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-s51-u03.js')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 6.6, 3.6, { z: 0.35, color: 0xd9b98c });
  const grain = { salt: [S.POWDER.salt, 0.06, true], sugar: [S.POWDER.sugar, 0.08, true], soda: [S.POWDER.soda, 0.036, false] };

  const cups = KINDS.map(([kind, name, first], i) => {
    const g = new THREE.Group(); g.position.set(X[i], 0, 0); world.add(g);
    W.beaker(g, 0, 0, 0, { r: R, h: H });
    W.pool(g, R - 0.05, 0.07, LEVEL, { color: 0x5fb9e4, top: 0xa6ddf3, opacity: 0.3 });
    const rest = new THREE.Group(); rest.position.y = 0.07; g.add(rest);
    const [color, size, cube] = grain[kind];
    S.heap(rest, 0, 0, 0, { r: 0.6, h: 0.42, color, grain: size, n: 170, cube });
    rest.visible = false;
    const haze = new THREE.Group(); g.add(haze); S.haze(haze, R - 0.2, 0.12, LEVEL - 0.08, { n: 6 }); haze.visible = false;
    const stirrer = new THREE.Group(); g.add(stirrer); S.rodStick(stirrer, [0.2, 0.2, 0], [0.62, 2.55, 0], 0.055); stirrer.visible = false;
    // 가루를 뜬 숟가락: 머리가 비커 위, 손잡이는 뒤쪽
    const spoon = new THREE.Group(); spoon.position.set(X[i], UP, 0); world.add(spoon);
    const tilt = new THREE.Group(); spoon.add(tilt);
    S.spoon(tilt, 0, 0, 0, { rot: [0, Math.PI / 2, 0.16], len: 1.45, s: 1.25 });
    const load = new THREE.Group(); tilt.add(load); S.heap(load, 0, 0.13, 0, { r: 0.33, h: 0.27, color, grain: size, n: 70, cube });
    proxy(THREE, spoon, 1.4, 1.2, 1.6, 0, 0.1, -0.3);
    const bits = Array.from({ length: 22 }, (_, k) => {
      const m = new THREE.Mesh(cube ? new THREE.BoxGeometry(size, size, size) : new THREE.SphereGeometry(size * 0.7, 6, 5), P.matte(color, { roughness: 0.5, emissive: color, emissiveIntensity: 0.14 }));
      m.visible = false; m.userData.noFrame = true; g.add(m); return { m, k };
    });
    plate(lab, world, name, 1.6, 0.5, { x: X[i], y: 0.05, z: 1.45 });
    return { g, kind, name, first, rest, haze, stirrer, spoon, tilt, load, bits };
  });
  shadows(world);
  stage.setView({ theta: 0, phi: 1.12, frame: [[-2.75, 0, -1.1], [2.75, 3.75, 1.7]] });

  let count = 0, guess = null, busy = false, started = false, grab = null;
  const addBtn = () => el.querySelector('[data-act="add"]');
  const amount = (c, n) => (n < c.first ? 0 : n - c.first + 1);
  const report = () => {
    const rows = count < COLS[0][2] ? [] : KINDS.map(([, name, first]) => [name, ...COLS.map(([, a, b]) => (count < b ? '?' : a >= first ? '바닥에 남음' : '모두 녹음'))]);
    lab.rows = rows; table(rows); if (rows.length) opts.onRecord?.(rows);
    read('count', `${count}숟가락`); el.dataset.count = String(count);
  };
  const heapAt = (c, k) => {
    c.rest.visible = k > 0.02;
    const s = Math.min(1, 0.5 + k * (c.kind === 'soda' ? 0.065 : 0.2));
    c.rest.scale.set(s, k > 0.02 ? Math.min(1.3, 0.55 + k * (c.kind === 'soda' ? 0.095 : 0.22)) : 0.01, s);
  };
  const guide = () => {
    if (!started || count >= MAX || busy) return hint(null);
    if (count > 0) return hint(null);
    hint({ from: () => cups[1].spoon.position.clone(), to: () => new THREE.Vector3(0, H + 0.15, 0), label: '아래로 끌어 넣어요', far: 0.95 });
  };
  function say() {
    const left = cups.filter((c) => count >= c.first).map((c) => c.name);
    if (count === 3) return tip('3숟가락째예요. 베이킹 소다 비커 바닥에 가루가 남았어요.');
    if (count === 9) return tip('9숟가락째예요. 소금 비커 바닥에도 가루가 남았어요.');
    tip(`${count}숟가락을 넣었어요. ${left.length ? `바닥에 남은 비커: ${left.join(', ')}` : '세 비커 모두 다 녹았어요.'}`);
  }
  function add() {
    if (!started || busy || count >= MAX) return;
    busy = true; hint(null); need(el, null); addBtn().disabled = true; lab.show();
    const n = count + 1;
    tip(`${n}숟가락째를 넣어요.`);
    const from = cups[0].spoon.position.y;
    lab.tween(0.25, (u) => cups.forEach((c) => { c.spoon.position.y = from + (H + 0.45 - from) * u; c.tilt.rotation.x = 0.85 * u; }), () => {
      lab.tween(0.55, (u) => cups.forEach((c) => {
        c.load.scale.setScalar(Math.max(0.001, 1 - u * 1.4));
        c.bits.forEach(({ m, k }) => {
          const f = u * 1.8 - (k / c.bits.length) * 0.8; m.visible = f > 0 && f < 1;
          m.position.set(((k * 7) % 9 - 4) * 0.035, (H + 0.35) - f * f * (H + 0.2), 0.12 + ((k * 5) % 7 - 3) * 0.035);
          m.rotation.set(k + u * 7, k * 2, u * 5);
        });
      }), () => {
        cups.forEach((c) => { c.bits.forEach(({ m }) => { m.visible = false; }); c.stirrer.visible = true; c.haze.visible = true; });
        lab.tween(0.85, (u) => {
          cups.forEach((c) => {
            c.stirrer.rotation.y = u * Math.PI * 4; c.haze.rotation.y = -u * 3;
            // 저을 때 흩어졌다가, 다 녹지 못한 만큼 다시 가라앉는다
            heapAt(c, amount(c, count) + (amount(c, n) - amount(c, count)) * u + (amount(c, n) ? 0 : (1 - u) * 0.6));
          });
          cups.forEach((c) => { c.spoon.position.y = H + 0.45 + (UP - H - 0.45) * u; c.tilt.rotation.x = 0.85 * (1 - u); });
        }, () => {
          count = n;
          cups.forEach((c) => { c.stirrer.visible = false; c.haze.visible = false; heapAt(c, amount(c, count)); c.load.scale.setScalar(count >= MAX ? 0.001 : 1); });
          busy = false; report();
          if (count >= MAX) finish(); else { addBtn().disabled = false; need(el, '[data-act="add"]'); say(); }
        });
      });
    });
  }
  function finish() {
    step(2); hint(null); el.dataset.state = 'done';
    tip(`설탕이 가장 많이 녹고, 다음은 소금, 베이킹 소다 차례예요. ${guess === 'skip' ? '' : guess === 'sugar' ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }

  dragger(el, lab, {
    pick: (ray) => {
      if (!started || busy || count >= MAX) return null;
      stage.root.updateMatrixWorld(true);
      return cups.some((c) => ray.intersectObjects(c.spoon.children.filter((m) => m.isMesh && !m.visible), false).length) ? 'spoon' : null;
    },
    down: (h, ray) => { const p = onWall(THREE, ray, 0); grab = { y: p ? p.y : UP, low: UP }; hint(null); },
    move: (h, ray) => {
      if (!grab) return;
      const p = onWall(THREE, ray, 0); if (!p) return;
      const y = clamp(UP + (p.y - grab.y), H + 0.45, UP + 0.2);
      grab.low = Math.min(grab.low, y);
      cups.forEach((c) => { c.spoon.position.y = y; });
    },
    up: () => {
      if (!grab) return;
      const moved = UP - grab.low; grab = null;
      // 톡 누르기만 해도, 아래까지 끌어도 넣는다
      if (moved < 0.08 || moved > 0.4) add();
      else { cups.forEach((c) => { c.spoon.position.y = UP; }); tip('숟가락을 비커 입구까지 더 내려요.'); guide(); }
    },
  });
  const choose = (k) => {
    if (count > 0) return;
    guess = k; started = true; step(1); el.dataset.state = 'go';
    addBtn().disabled = false; need(el, '[data-act="add"]');
    tip('숟가락을 아래로 끌어 세 비커에 한 숟가락씩 넣어요.'); guide();
  };
  onChoose(lab, el, { guess: choose, again: () => reset(), more: { add } });
  function reset() {
    lab.clear(); count = 0; guess = null; busy = false; started = false; grab = null;
    cups.forEach((c) => {
      c.spoon.position.y = UP; c.tilt.rotation.x = 0; c.load.scale.setScalar(1); c.stirrer.visible = false; c.haze.visible = false; heapAt(c, 0);
      c.bits.forEach(({ m }) => { m.visible = false; });
    });
    el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed'));
    addBtn().disabled = true; need(el, null); step(0); el.dataset.state = 'guess'; hint(null); report();
    tip('같은 온도의 물 50 mL에 가장 많이 녹는 가루는 무엇일까요?');
  }
  reset();

  // 자동 모드: 세 비커에 한 숟가락씩 열 번 넣고 젓는다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      if (guess === 'skip' || busy || count > 0) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      hint(null);
      say('세 비커에 가루를 한 숟가락씩 넣고 저어요.');
      await wait(1500);
      while (count < MAX) {
        const n = count + 1;
        click('[data-act="add"]');
        await until(() => count >= n && !busy, 600000);
        if (count < MAX) await wait(count === 3 || count === 9 ? 2500 : 900);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    rows: lab.rows,
    at: (what) => lab.screenOf(what === 'spoon' ? cups[1].spoon.position.clone() : new THREE.Vector3(0, H + 0.2, 0)),
    pause() {},
    dispose: lab.dispose,
  };
}
