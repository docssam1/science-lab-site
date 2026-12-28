// 6-2 2단원 「초가 타면 무게는 어떻게 될까요?」
// 초와 받침을 저울에 올려 처음 무게를 재고, 불을 붙인 뒤 시계를 5분씩 돌려 무게를 적는다.
import { open621, choice, onChoose, plate, need, AGAIN, board, dragger, onFloor, onWall, shadows, proxy, deskMat, clamp, reduced, FIRE_SAFE } from './lab-s621-common.js';
import { autoRun } from './auto-run.js';

const WEIGHT = [45.0, 44.5, 44.0, 43.5], TALL = [1.3, 1.18, 1.06, 0.94];

export async function mountCandleWeigh(el, opts = {}) {
  const lab = await open621(el, {
    name: 'candle-weigh', aria: '전자저울과 받침에 꽂은 초, 시계. 초를 저울에 올리고 불을 붙인 뒤 시곗바늘을 돌려 무게를 재요.',
    top: FIRE_SAFE,
    steps: ['예상하기', '처음 무게', '타는 동안'],
    choices: choice('less', '줄어요') + choice('same', '같아요') + choice('more', '늘어요'),
    cells: [['time', '불 붙인 시간'], ['weight', '지금 무게']],
    buttons: '<button type="button" class="btn primary" data-act="light" hidden>초에 불 켜기</button>' + AGAIN,
    head: ['시간', '초와 받침의 무게'],
  });
  if (!lab) return {};
  const [F, W] = await Promise.all([import('../tools/textbook-3d/parts-s62-u02.js'), import('../tools/textbook-3d/parts-water.js')]);
  if (!el.isConnected) return {};
  const { THREE, P, stage, world, read, tip, table, step, hint } = lab;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const still = reduced();
  deskMat(lab, world, 8.4, 6.5, { color: 0x6f5a46 });

  const SX = -1.0, sc = W.scale(world, SX, 0);
  const lcd = board(lab, world, 1.3, 0.42, (g, w, h, v = '0.0 g') => {
    g.fillStyle = '#d9f0c6'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#12301a'; g.font = `900 ${Math.round(h * 0.72)}px Pretendard, sans-serif`; g.textAlign = 'right'; g.textBaseline = 'middle';
    g.fillText(v, w - h * 0.18, h * 0.54);
  }, { x: sc.lcd[0], y: sc.lcd[1] + 0.02, z: sc.lcd[2] + 0.02 });

  const candle = new THREE.Group(); world.add(candle);
  const made = F.candle(candle, 0, 0, 0, { h: 1.3, r: 0.25, lit: false, plate: 0.68 }).g;
  // 만든 초에서 받침을 뺀 몸통과 촛농을 한데 묶어, 타는 만큼 세로로 줄인다
  const wax = new THREE.Group(); wax.position.y = 0.09; made.add(wax);
  const parts = made.children.filter((o) => o !== wax);
  parts.slice(1, -1).forEach((o) => { wax.add(o); o.position.y -= 0.09; });
  parts[parts.length - 1].visible = false;
  shadows(candle);
  const wick = P.cyl(candle, 0.022, 0.028, 0.2, P.matte(0x2a2018), 0, 1.38, 0, 10);
  proxy(THREE, candle, 1.5, 1.9, 1.3, 0, 0.9, 0);
  const flame = F.fire(candle, 0.02, 1.42, 0.05, 0.85, { glow: 0.55 });
  const nameC = plate(lab, world, '초와 받침', 1.55, 0.55, { x: 1.7, y: 0.27, z: 1.75, rx: -0.6 });
  const HOME = V(1.7, 0, 0.55);

  // 시계
  const CL = V(1.5, 2.55, -0.5), CR = 1.15;
  const clock = new THREE.Group(); clock.position.copy(CL); world.add(clock);
  const face = P.cyl(clock, CR, CR, 0.12, P.matte(0xfffdf6), 0, 0, 0, 64); face.rotation.x = Math.PI / 2;
  P.torus(clock, CR, 0.09, P.paint(0x243184), 0, 0, 0.04);
  const num = document.createElement('canvas'); num.width = num.height = 512;
  const g = num.getContext('2d'); g.fillStyle = '#1b2340'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 60; i += 5) {
    const a = i / 60 * Math.PI * 2, big = i >= 5 && i <= 15;
    g.font = `900 ${big ? 58 : 34}px Pretendard, sans-serif`;
    g.fillStyle = big ? '#c2452d' : '#8a93b5';
    g.fillText(i === 0 ? '0' : `${i}`, 256 + Math.sin(a) * 186, 256 - Math.cos(a) * 186);
  }
  const tx = new THREE.CanvasTexture(num); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const dial = new THREE.Mesh(new THREE.PlaneGeometry(CR * 2, CR * 2), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false }));
  dial.position.z = 0.075; dial.userData.noShadow = true; clock.add(dial);
  const hand = new THREE.Group(); hand.position.z = 0.12; clock.add(hand);
  P.box(hand, 0.09, 0.62, 0.04, P.paint(0xf08a24), 0, 0.27, 0, 0.02);
  hand.scale.setScalar(1.02);
  P.cyl(hand, 0.13, 0.13, 0.1, P.paint(0xf08a24), 0, 0.58, 0, 32).rotation.x = Math.PI / 2;
  P.cyl(clock, 0.1, 0.1, 0.1, P.paint(0x243184), 0, 0, 0.16, 24).rotation.x = Math.PI / 2;
  P.line(world, [CL.x, 0, CL.z - 0.12], [CL.x, CL.y - CR, CL.z - 0.05], P.metal(0x9aa3ad), 0.07);
  proxy(THREE, clock, CR * 2.3, CR * 2.3, 0.6, 0, 0, 0.1);

  let phase = 'guess', guess = null, held = null, off = null, rows = [], mins = 0, got = 0;
  const lightBtn = el.querySelector('[data-act="light"]');
  const add = (a, b) => { rows = [...rows, [a, b]]; lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const show = (v) => { lcd.set(`${v.toFixed(1)} g`); read('weight', `${v.toFixed(1)} g`); };
  const tall = (h) => {
    const k = h / 1.3, top = 0.09 + 1.22 * k;
    wax.scale.y = k; wick.position.y = top + 0.06; flame.position.y = top + 0.1;
  };
  const at = (m) => {
    mins = m; hand.rotation.z = -m / 60 * Math.PI * 2;
    const u = m / 5, i = Math.min(2, Math.floor(u)), f = u - i;
    tall(TALL[i] + (TALL[i + 1] - TALL[i]) * f);
  };

  function set(p) { phase = p; el.dataset.state = p; guide(); }
  function guide() {
    hint(null);
    if (phase === 'put') hint({ from: () => candle.position.clone().add(V(0, 0.8, 0.3)), to: () => V(SX, sc.top + 0.8, 0.3), label: '저울에 올려요', far: 0.9 });
    else if (phase === 'turn') {
      const p = (m) => V(CL.x + Math.sin(m / 60 * Math.PI * 2) * 0.7, CL.y + Math.cos(m / 60 * Math.PI * 2) * 0.7, CL.z + 0.15);
      hint({ from: () => p(mins), to: () => p(got * 5 + 5), label: `${got * 5 + 5}분까지 돌려요`, far: 0.9 });
    }
  }
  function record() {
    got += 1; const v = WEIGHT[got];
    read('time', `${got * 5}분`); show(v); add(`${got * 5}분 뒤`, `${v.toFixed(1)} g`);
    if (got < 3) { tip(`${got * 5}분 뒤 ${v.toFixed(1)} g이에요. 초가 짧아졌어요. ${got * 5 + 5}분까지 더 돌려요.`); guide(); return; }
    held = null; set('done');
    tip(`무게가 점점 줄어들었어요. 초가 타면서 생긴 물(수증기)과 이산화 탄소가 공기 중으로 날아갔기 때문이에요.${guess === 'skip' ? '' : guess === 'less' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);
  }
  function placed() {
    candle.position.set(SX, sc.top, 0); nameC.visible = false; show(WEIGHT[0]); add('처음', `${WEIGHT[0].toFixed(1)} g`);
    step(2); set('light'); lightBtn.hidden = false; need(el, '[data-act="light"]'); lab.show();
    tip('처음 무게는 45.0 g이에요. 이제 초에 불을 켜요.');
  }
  function reset() {
    lab.clear(); rows = []; guess = null; held = null; got = 0; lab.rows = rows; table(rows);
    candle.position.copy(HOME); nameC.visible = true; flame.visible = false; lightBtn.hidden = true; need(el, null);
    at(0); lcd.set('0.0 g'); read('time', '0분'); read('weight', '?'); step(0); set('guess');
    tip('초에 불을 붙여 두면, 초와 받침의 무게는 어떻게 될까요?');
  }
  lab.frames.add((dt, t) => { if (!still && flame.visible) flame.rotation.z = Math.sin(t * 7) * 0.035; });

  stage.fitMargin = 0.97;
  lab.view({ theta: 0, phi: 1.2, frame: [[-2.45, 0, -0.8], [2.7, 3.75, 1.9]] });

  function choose(v) { if (phase !== 'guess') return; guess = v; step(1); set('put'); tip('먼저 처음 무게를 재요. 초와 받침을 끌어 저울에 올려요.'); }
  // 시곗바늘을 m분까지 돌린다(이번에 잴 시각까지만)
  function turnTo(m) {
    const next = got * 5 + 5;
    at(Math.min(next, m));
    read('time', `${Math.floor(mins)}분`); show(Math.round((45 - mins * 0.1) * 10) / 10);
    if (mins >= next - 0.25) { at(next); record(); }
  }
  onChoose(lab, el, {
    guess: choose,
    again: reset,
    more: {
      light: () => {
        if (phase !== 'light') return; lightBtn.hidden = true; need(el, null); flame.visible = true; set('turn'); lab.show();
        tip('초가 타기 시작했어요. 주황색 시곗바늘을 잡고 5분까지 돌려요.');
      },
    },
  });

  const minuteAt = (ray) => {
    const p = onWall(THREE, ray, CL.z + 0.12); if (!p) return null;
    let a = Math.atan2(p.x - CL.x, p.y - CL.y); if (a < 0) a += Math.PI * 2;
    return a / (Math.PI * 2) * 60;
  };
  dragger(el, lab, {
    pick: (ray) => {
      stage.root.updateMatrixWorld(true);
      if (phase === 'put') return ray.intersectObject(candle, true).length ? 'candle' : null;
      if (phase === 'turn') return ray.intersectObject(clock, true).length ? 'clock' : null;
      return null;
    },
    down: (h, ray) => {
      held = h; hint(null);
      if (h === 'candle') { const p = onWall(THREE, ray, 0); off = p ? p.clone().sub(candle.position) : V(0, 0, 0); }
    },
    move: (h, ray) => {
      if (held !== h) return;
      if (h === 'candle') { const p = onWall(THREE, ray, 0); if (p) candle.position.set(clamp(p.x - off.x, -2.2, 2.4), clamp(p.y - off.y, 0, 2.2), candle.position.z * 0.8); return; }
      const m = minuteAt(ray); if (m === null) return;
      // 시계 방향으로만 간다. 한 번에 크게 건너뛴 값은 버린다
      let d = m - (mins % 60); if (d < -30) d += 60; if (d > 30) d -= 60;
      if (d <= 0 || d > 14) return;
      turnTo(mins + d);
    },
    up: (h) => {
      if (held !== h) return; held = null;
      if (h === 'clock') { guide(); return; }
      if (Math.abs(candle.position.x - SX) < 0.9) placed();
      else {
        const from = candle.position.clone(); lab.tween(0.25, (u) => candle.position.lerpVectors(from, HOME, u));
        tip('초와 받침을 저울 위까지 끌어 올려요.'); guide();
      }
    },
  });

  lab.probe = {
    candle: () => candle.position.clone().add(V(0, 0.6, 0)), scale: () => V(SX, sc.top + 0.6, 0),
    clock: (m) => V(CL.x + Math.sin(m / 60 * Math.PI * 2) * 0.72, CL.y + Math.cos(m / 60 * Math.PI * 2) * 0.72, CL.z + 0.12),
  };
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    ctl.click('[data-act="again"]');
    try {
      ctl.say('초와 받침의 무게는 어떻게 될까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      await ctl.wait(1500);
      hint(null);
      const a = candle.position.clone(), b = V(SX, sc.top, 0);
      await ctl.tween(1500, (u) => { candle.position.lerpVectors(a, b, u); candle.position.y += Math.sin(Math.PI * u) * 0.6; });
      placed();
      await ctl.wait(2500);
      if (!ctl.click(lightBtn)) return;
      for (let k = 0; k < 3; k++) {
        await ctl.wait(2500);
        hint(null);
        const from = mins, to = k * 5 + 5;
        ctl.say(`시곗바늘을 ${to}분까지 돌려요.`);
        await ctl.tween(2200, (u) => { if (phase === 'turn' && got === k) turnTo(from + (to - from) * u); });
      }
    } finally {
      if (!held && phase === 'put') candle.position.copy(HOME);
      if (!held && (phase === 'put' || phase === 'turn')) guide();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: () => lab.dispose?.() };
}
