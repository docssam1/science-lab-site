// 5-2 2단원 「판을 따라 열은 어떻게 퍼질까요?」 — 열 변색 붙임딱지를 붙인 구리판·철판·유리판의 왼쪽 끝을
// 따뜻한 물에 함께 걸치고, 색이 바뀌는 차례를 견준다. 붙임딱지는 파랑 → 주황 → 노랑으로 바뀐다.
import { open521, dragger, onFloor, shadows, proxy, deskMat, clamp, choice, onChoose, plate, need, AGAIN, rnd } from './lab-s521-common.js';
import { autoRun } from './auto-run.js';

const Z = [-1.35, 0, 1.35], CELLS = 7, RUN = 10, HOME = [0.1, 3.0], PUT = [-2.2, 0];
const NAME = ['구리판', '철판', '유리판'], RANK = ['가장 빨라요', '중간이에요', '가장 느려요'];
// i번째 칸의 색이 바뀌는 데 걸리는 시간: 거리의 제곱에 비례하고, 구리 < 철 < 유리 차례로 오래 걸린다
const SLOW = [RUN / 50, RUN / 17, RUN / 2];
const COLD = 0x3f74c9, WARM = 0xe8862f, HOT = 0xf4cc36;

export async function mountPlateRace(el, opts = {}) {
  const lab = await open521(el, {
    name: 'plate-race', aria: '붙임딱지를 붙인 구리판, 철판, 유리판과 따뜻한 물이 든 긴 그릇. 그릇을 끌어 판의 왼쪽 끝 밑에 놓아요.',
    steps: ['예상하기', '데우기', '색 살피기'],
    choices: choice('0', '구리판') + choice('1', '철판') + choice('2', '유리판'),
    cells: [['p0', '구리판'], ['p1', '철판'], ['p2', '유리판']],
    buttons: AGAIN,
    head: ['판', '색이 바뀐 칸', '열이 퍼지는 빠르기'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, world, read, tip, table, step, hint } = lab;
  const W = await import('../tools/textbook-3d/parts-water.js');
  if (!el.isConnected) return {};
  deskMat(lab, world, 7.6, 6.6, { x: 0.25, z: 0.9, color: 0xd9c29a });

  const mats = [P.metal(0xc9773d, { roughness: 0.36 }), P.metal(0x848e99, { roughness: 0.42 }), lab.clearMat(0xbfe0ea, 0.5)];
  const plates = Z.map((z, i) => {
    const g = new THREE.Group(); g.position.z = z; world.add(g);
    const slab = P.box(g, 5.1, 0.13, 0.95, mats[i], -0.1, 1.15, 0, 0.04);
    if (i === 2) lab.still(slab, 2);
    const cells = Array.from({ length: CELLS }, (_, k) => { const m = P.box(g, 0.47, 0.035, 0.62, P.matte(COLD, { roughness: 0.5 }), -1.42 + k * 0.56, 1.232, 0, 0.012); return m.material; });
    for (const x of [-1.45, 2.22]) P.box(g, 0.26, 1.08, 0.62, P.matte(0x8a7f6c), x, 0.54, 0, 0.05);
    plate(lab, g, NAME[i], 1.15, 0.54, { x: 3.05, y: 1.2, z: 0, rx: -0.95 });
    return { g, cells, n: 0 };
  });

  // 따뜻한 물이 든 긴 그릇(가로로 놓였다가 판 밑으로 들어가면 세로가 된다)
  const tray = new THREE.Group(); world.add(tray);
  const L = 4.0, D = 0.92, H = 1.07, glassMat = lab.clearMat(0xbfdbe6, 0.34, { side: THREE.DoubleSide });
  for (const [w, h, d, x, y, z] of [[L, 0.06, D, 0, 0.03, 0], [L, H, 0.05, 0, H / 2, D / 2], [L, H, 0.05, 0, H / 2, -D / 2], [0.05, H, D, L / 2, H / 2, 0], [0.05, H, D, -L / 2, H / 2, 0]]) lab.still(P.box(tray, w, h, d, glassMat, x, y, z, 0.01), 4);
  lab.still(P.box(tray, L - 0.1, 0.8, D - 0.1, P.paint(0xe9742a, { transparent: true, opacity: 0.93, roughness: 0.18 }), 0, 0.46, 0, 0.02), 3);
  for (const y of [H]) for (const [a, b] of [[[-L / 2, y, D / 2], [L / 2, y, D / 2]], [[-L / 2, y, -D / 2], [L / 2, y, -D / 2]], [[-L / 2, y, -D / 2], [-L / 2, y, D / 2]], [[L / 2, y, -D / 2], [L / 2, y, D / 2]]]) lab.still(P.line(tray, a, b, lab.basic(0x6fa9c0), 0.022), 6);
  const sign = plate(lab, tray, '따뜻한 물', 1.9, 0.6, { x: 0, y: 0.52, z: D / 2 + 0.3, rx: -0.85 });
  const steam = Array.from({ length: 9 }, () => lab.still(W.cloud(tray, 0, 1.4, 0, 0.6, 0.3, 0xb7c7d2), 9));
  const grab = proxy(THREE, tray, L + 0.3, 1.8, 2, 0, 0.6, 0);
  shadows(world);

  let guess = null, phase = 'guess', t = 0, clock = 0, rows = [];
  const report = () => { lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  function paint() {
    plates.forEach((p, i) => {
      let n = 0;
      p.cells.forEach((m, k) => {
        const need1 = (k + 1) ** 2 * SLOW[i];
        const c = t >= need1 * 3 && t > 0 ? HOT : t >= need1 && t > 0 ? WARM : COLD;
        if (c !== COLD) n += 1;
        m.color.setHex(c);
      });
      p.n = n;
      read(`p${i}`, phase === 'run' || phase === 'done' ? `${n}칸` : '?');
    });
  }
  const guide = () => {
    need(el, null);
    if (phase === 'put') hint({ from: () => tray.localToWorld(new THREE.Vector3(0, 0.9, 0)), to: () => new THREE.Vector3(PUT[0], 0.9, 0.2), label: '판 밑에 놓아요', far: 0.85 });
    else hint(null);
  };
  const lay = (x, z, turn) => { tray.position.set(x, 0, z); tray.rotation.y = turn; sign.visible = turn < 0.4; };
  function put() {
    phase = 'busy'; hint(null);
    const from = tray.position.clone(), a0 = tray.rotation.y, mid = new THREE.Vector3(PUT[0] - 1.3, 0, 0), to = new THREE.Vector3(PUT[0], 0, 0);
    lab.tween(0.7, (u) => { tray.position.lerpVectors(from, mid, u); tray.rotation.y = a0 + (Math.PI / 2 - a0) * u; sign.visible = u < 0.3; }, () => {
      lab.tween(0.5, (u) => { tray.position.lerpVectors(mid, to, u); }, () => {
        phase = 'run'; t = 0; step(2); lab.state('run'); paint();
        tip('세 판의 왼쪽 끝이 함께 따뜻한 물에 닿았어요. 어느 판의 색이 멀리까지 바뀌는지 지켜봐요.');
      });
    });
  }
  function done() {
    phase = 'done'; lab.state('done'); step(3); paint();
    rows = plates.map((p, i) => [NAME[i], `${p.n}칸`, RANK[i]]); report();
    tip(`열은 판을 따라 따뜻한 곳에서 차가운 곳으로 이동해요. 구리판이 가장 빠르고 유리판이 가장 느려요.${guess === '0' ? ' 예상이 맞았어요!' : guess === '—' ? '' : ' 예상과 달랐네요.'}`);
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; t = 0; rows = [];
    lay(HOME[0], HOME[1], 0); paint(); report(); step(0); need(el, null); hint(null); lab.state('guess');
    tip('세 판의 왼쪽 끝을 따뜻한 물에 함께 걸쳐요. 색이 가장 멀리까지 바뀌는 판은 무엇일까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => ((phase === 'guess' || phase === 'put') && ray.intersectObject(grab).length ? {} : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 어느 판일지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      const at = onFloor(THREE, ray, 0.9, pt); h.off = at ? [tray.position.x - at.x, tray.position.z - at.z] : [0, 0]; hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const at = onFloor(THREE, ray, 0.9, pt); if (!at) return;
      lay(clamp(at.x + h.off[0], -2.6, 0.8), clamp(at.z + h.off[1], -0.2, 3.3), 0);
    },
    up: (h) => {
      if (h.locked) return;
      if (tray.position.z < 2.0 || tray.position.x < -1.3) { put(); return; }
      lay(HOME[0], HOME[1], 0); tip('그릇을 판 쪽으로 더 끌어요.'); guide();
    },
  });
  const start = (k) => {
    if (guess) return;
    guess = k; phase = 'put'; step(1); lab.state('put'); paint();
    tip('좋아요! 따뜻한 물이 든 그릇을 끌어 세 판의 왼쪽 끝 밑에 놓아요.'); guide();
  };
  onChoose(lab, el, { guess: start, again: reset });
  lab.frames.add((dt) => {
    clock += dt;
    steam.forEach((m, k) => { const f = (clock * 0.3 + rnd(k)) % 1; m.position.set((k / 8 - 0.5) * (L - 0.6), 1.0 + f * 0.9, 0); m.scale.setScalar(0.4 + f * 0.6); m.material.opacity = 0.34 * (1 - f); });
    if (phase === 'run') { t = Math.min(RUN, t + dt); paint(); if (t >= RUN) done(); }
  });
  stage.fitMargin = 1.02;
  stage.setView({ theta: 0, phi: 0.66, frame: [[-2.8, 0, -2.0], [3.65, 1.5, 4.0]] });
  reset();

  // ── 자동 모드: 그릇을 판 밑에 놓고 색이 바뀌는 것을 본다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      if (guess || phase !== 'guess') click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await wait(800);
      if (phase === 'put') { hint(null); say('따뜻한 물이 든 그릇을 세 판의 끝 밑에 놓아요.'); put(); }
      await until(() => phase === 'done', 60000);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: () => {}, dispose: lab.dispose,
    at: (what) => lab.screenOf(what === 'tray' ? tray.localToWorld(new THREE.Vector3(0, 0.9, 0)) : new THREE.Vector3(-2.0, 0.9, 0.3)),
  };
}
