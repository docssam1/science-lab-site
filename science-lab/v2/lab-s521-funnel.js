// 5-2 1단원 「물 위에 뜬 식용유를 덜어 낼 수 있을까요?」 — 분별 깔때기: 가만히 두어 두 층을 만들고, 마개를 빼고,
// 꼭지를 꾹 눌러 열어 아래층의 물을 컵에 받는다. 경계가 꼭지에 닿을 때 손을 떼면 식용유만 깔때기에 남는다.
import { open521, dragger, onWall, shadows, proxy, deskMat, clamp, holdButton, choice, onChoose, plate, need, AGAIN, rnd } from './lab-s521-common.js';
import { autoRun } from './auto-run.js';

// 깔때기 옆모양(교재 그림 부품과 같은 값)
const SEP = [[0.1, 0], [0.1, 0.75], [0.14, 1.0], [0.42, 1.5], [0.86, 2.4], [1.04, 3.05], [0.98, 3.55], [0.7, 3.95], [0.28, 4.18], [0.26, 4.55]];
const sepR = (y) => { for (let i = 1; i < SEP.length; i++) if (y <= SEP[i][1]) { const [a, b] = SEP[i - 1], [c, d] = SEP[i]; return a + (c - a) * (y - b) / (d - b || 1); } return 0.26; };
const LOW = 0.72, TOP_W = 2.3, TOP_O = 3.25, BASE = 1.95, OK = 0.96, CUP_R = 0.66;
// 높이 ↔ 부피
const VOL = [0];
for (let y = LOW; y < 4; y += 0.01) VOL.push(VOL[VOL.length - 1] + Math.PI * (sepR(y + 0.005) - 0.035) ** 2 * 0.01);
const vol = (y) => VOL[clamp(Math.round((y - LOW) / 0.01), 0, VOL.length - 1)];
const height = (v) => { let i = 0; while (i < VOL.length - 1 && VOL[i] < v) i++; return LOW + i * 0.01; };
const WATER = 0x3ea9e6, OIL = 0xf2b20f;

export async function mountOilFunnel(el, opts = {}) {
  const lab = await open521(el, {
    name: 'oil-funnel', aria: '스탠드에 건 분별 깔때기 속에 물과 식용유가 섞여 있고 아래에 컵이 있어요. 마개를 빼고 꼭지를 열어요.',
    steps: ['예상하기', '기다리기', '꼭지 열기'],
    choices: choice('water', '물') + choice('oil', '식용유'),
    cells: [['up', '위층'], ['down', '아래층']],
    buttons: `<button type="button" class="btn primary" data-act="rest" hidden>가만히 두고 기다려요</button><button type="button" class="btn primary hold" data-act="open" hidden>꾹 눌러 꼭지를 열어요</button>${AGAIN}`,
    head: ['언제', '본 것'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, world, read, tip, table, step, hint } = lab;
  const [S, K, W] = await Promise.all([import('../tools/textbook-3d/parts-s52-u01.js'), import('../tools/textbook-3d/parts-gas.js'), import('../tools/textbook-3d/parts-water.js')]);
  if (!el.isConnected) return {};
  deskMat(lab, world, 7.6, 4.4, { x: -0.3, color: 0xe4d2ae });
  K.stand(world, -2.15, -0.05, { h: 6.5, ringY: BASE + 2.4, rx: 2.15, rr: 0.9 });
  const cup = new THREE.Group(); world.add(cup);
  W.beaker(cup, 0, 0, 0, { r: CUP_R + 0.08, h: 1.7, spout: false });
  plate(lab, cup, '받는 컵', 1.5, 0.5, { x: 0, y: 0.3, z: 1.12, rx: -0.3 });
  const funnel = S.sepFunnel(world, 0, BASE, 0, { water: 0, oil: 0, cap: false });
  const handle = funnel.children.find((c) => c.userData.k);

  const liquid = (color, opacity, order) => {
    const m = lab.still(new THREE.Mesh(new THREE.BufferGeometry(), lab.clearMat(color, opacity)), order); funnel.add(m);
    const top = lab.still(new THREE.Mesh(new THREE.CircleGeometry(1, 56), lab.clearMat(color, Math.min(0.96, opacity + 0.16), { side: THREE.DoubleSide })), order + 1);
    top.rotation.x = -Math.PI / 2; funnel.add(top);
    let was = '';
    return (y0, y1, a = 1) => {
      const show = y1 - y0 > 0.015 && a > 0.01;
      m.visible = top.visible = show;
      if (!show) return;
      m.material.opacity = opacity * a; top.material.opacity = Math.min(0.96, opacity + 0.16) * a;
      const key = `${y0.toFixed(2)}|${y1.toFixed(2)}`;
      if (key === was) return;
      was = key;
      const pts = [new THREE.Vector2(0, y0)];
      for (let i = 0; i <= 24; i++) { const y = y0 + (y1 - y0) * i / 24; pts.push(new THREE.Vector2(Math.max(0.02, sepR(y) - 0.04), y)); }
      pts.push(new THREE.Vector2(0, y1));
      m.geometry.dispose(); m.geometry = new THREE.LatheGeometry(pts, 64);
      top.position.y = y1; top.scale.setScalar(Math.max(0.02, sepR(y1) - 0.04));
    };
  };
  const mixed = liquid(0x9db86a, 0.78, 2), water = liquid(WATER, 0.76, 2), oil = liquid(OIL, 0.84, 2);
  const edge = lab.still(new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 10, 72), lab.basic(0xffffff)), 6); edge.rotation.x = Math.PI / 2; funnel.add(edge);
  // 섞였을 때 떠 있는 기름방울
  const drops = Array.from({ length: 46 }, (_, i) => {
    const y = 0.95 + rnd(i) * 2.2, a = i * 2.39996, r = (sepR(y) - 0.16) * Math.sqrt(rnd(i + 9)), s = 0.055 + 0.055 * rnd(i + 3);
    const m = lab.still(W.ball(funnel, r * Math.cos(a), y, r * Math.sin(a), s, s, s, lab.clearMat(0xffd24a, 0.95)), 5);
    return { m, y };
  });
  const stem = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 16), lab.clearMat(WATER, 0.9)), 3); funnel.add(stem);
  const flow = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 1, 14), lab.clearMat(WATER, 0.9)), 4); world.add(flow);
  const cupMat = [lab.clearMat(WATER, 0.7), lab.clearMat(OIL, 0.85)];
  const cupFill = cupMat.map((mat) => { const m = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(CUP_R, CUP_R, 1, 48), mat), 2); cup.add(m); return m; });
  // 마개
  const cap = new THREE.Group(); world.add(cap);
  P.cyl(cap, 0.31, 0.24, 0.32, lab.clearMat(0x86bfd0, 0.92), 0, 0, 0);
  W.ball(cap, 0, 0.24, 0, 0.3, 0.16, 0.3, P.paint(0x2f6b4a));
  const capGrab = proxy(THREE, cap, 1.8, 1.6, 1.4, 0, 0.1, 0);
  const tag = (text) => { const l = KIT.label(text, { size: 0.42 }); l.visible = false; world.add(l); return l; };
  const tagOil = tag('식용유'), tagWater = tag('물');
  shadows(funnel);

  let guess = null, phase = 'guess', sep = 0, yb = TOP_W, extra = 0, opened = false, clock = 0, rows = [];
  const rest = el.querySelector('[data-act="rest"]'), openBtn = el.querySelector('[data-act="open"]');
  const CAP_HOME = new THREE.Vector3(0, BASE + 4.62, 0);
  const report = () => { lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  function draw() {
    const total = vol(TOP_W) + (vol(TOP_O) - vol(TOP_W));
    const out = vol(TOP_W) - vol(yb) + extra;
    const top = height(total - out);
    mixed(LOW, TOP_O, 1 - sep);
    water(LOW, Math.min(yb, top), sep);
    oil(Math.max(LOW, yb), top, sep);
    edge.visible = sep > 0.9 && yb > LOW + 0.01 && top > yb + 0.02;
    edge.position.y = yb; edge.scale.setScalar(Math.max(0.05, sepR(yb) - 0.02));
    drops.forEach(({ m, y }, i) => {
      m.visible = sep < 0.98;
      const goal = TOP_W + 0.1 + rnd(i + 7) * (TOP_O - TOP_W - 0.2);
      m.position.y = y + (goal - y) * clamp(sep * 1.35 - rnd(i + 5) * 0.3, 0, 1);
    });
    const inStem = extra > 0 ? OIL : WATER;
    stem.visible = opened || extra > 0.001 || yb < TOP_W - 0.02;
    stem.material.color.setHex(inStem);
    stem.scale.y = LOW; stem.position.y = LOW / 2;
    const hw = (vol(TOP_W) - vol(yb)) / (Math.PI * CUP_R * CUP_R), ho = extra / (Math.PI * CUP_R * CUP_R);
    cupFill[0].visible = hw > 0.01; cupFill[0].scale.y = Math.max(hw, 0.001); cupFill[0].position.y = 0.05 + hw / 2;
    cupFill[1].visible = ho > 0.01; cupFill[1].scale.y = Math.max(ho, 0.001); cupFill[1].position.y = 0.05 + hw + ho / 2;
    const level = 0.05 + hw + ho;
    flow.visible = opened && top > LOW + 0.02;
    flow.material.color.setHex(inStem); flow.scale.y = Math.max(0.05, BASE - level); flow.position.set(0, (BASE + level) / 2, 0);
    handle.rotation.z = opened ? Math.PI / 2 : 0; handle.scale.x = opened ? 0.6 : 1;
    const side = 1.6;
    tagOil.position.set(side, BASE + clamp((Math.max(LOW, yb) + top) / 2, yb + 0.35, 4), 0.2);
    tagWater.position.set(side, BASE + clamp((LOW + yb) / 2, 0.7, 4), 0.2);
    tagOil.visible = sep > 0.9 && top > LOW + 0.05; tagWater.visible = sep > 0.9 && yb > LOW + 0.06;
  }
  const guide = () => {
    need(el, null);
    if (phase === 'rest') { hint(null); need(el, '[data-act="rest"]'); }
    else if (phase === 'cap') hint({ from: () => cap.localToWorld(new THREE.Vector3(0, 0.1, 0.3)), to: () => new THREE.Vector3(1.7, BASE + 5.1, 0), label: '마개를 끌어 빼요', far: 0.9 });
    else if (phase === 'drain') { hint(null); need(el, '[data-act="open"]'); }
    else hint(null);
  };
  function done() {
    phase = 'done'; lab.state('done'); step(3); openBtn.hidden = true; hint(null); need(el, null);
    rows = [...rows, ['꼭지를 열면', '아래의 물부터 컵에 모여요'], ['경계에서 잠그면', '식용유는 깔때기에 남아요']]; report();
    tip(`식용유는 물에 섞이지 않고 물 위에 떠요. 그래서 아래의 물만 먼저 내보내 나눌 수 있어요. ${guess === 'water' ? '예상이 맞았어요!' : '먼저 나온 것은 물이에요.'}`);
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; sep = 0; yb = TOP_W; extra = 0; opened = false; rows = [];
    cap.position.copy(CAP_HOME); cap.rotation.set(0, 0, 0);
    rest.hidden = true; openBtn.hidden = true; rest.disabled = false;
    read('up', '?'); read('down', '?'); report(); step(0); need(el, null); hint(null); lab.state('guess'); draw();
    tip('물과 식용유를 깔때기에 넣고 흔들었어요. 두 층이 생긴 뒤 꼭지를 열면 먼저 나오는 것은 무엇일까요?');
  }
  const pt = new THREE.Vector3();
  const hand = {
    pick: (ray) => (phase === 'cap' && ray.intersectObject(capGrab).length ? {} : null),
    down: (h, ray) => { const at = onWall(THREE, ray, 0, pt); h.off = at ? [cap.position.x - at.x, cap.position.y - at.y] : [0, 0]; hint(null); },
    move: (h, ray) => {
      const at = onWall(THREE, ray, 0, pt); if (!at) return;
      cap.position.set(clamp(at.x + h.off[0], -1.6, 2.3), clamp(at.y + h.off[1], CAP_HOME.y - 0.2, CAP_HOME.y + 0.8), 0);
    },
    up: () => {
      if (cap.position.distanceTo(CAP_HOME) < 0.4) { cap.position.copy(CAP_HOME); tip('마개를 잡고 위나 옆으로 더 끌어요.'); guide(); return; }
      phase = 'busy'; const from = cap.position.clone(), to = new THREE.Vector3(1.75, 0.18, 0.7);
      lab.tween(0.6, (u) => { cap.position.lerpVectors(from, to, u); cap.position.y += Math.sin(Math.PI * u) * 1.2; }, () => {
        phase = 'drain'; lab.state('drain'); step(2); openBtn.hidden = false;
        tip('아래 단추를 꾹 눌러 꼭지를 열어요. 두 층의 경계가 꼭지 가까이 오면 손을 떼요.'); guide();
      });
    },
  };
  dragger(el, lab, hand);
  const start = (k) => {
    if (guess) return;
    guess = k; phase = 'rest'; step(1); lab.state('rest'); rest.hidden = false;
    tip('좋아요! 지금은 물과 식용유가 마구 섞여 있어요. 아래 단추를 눌러 가만히 두어요.'); guide();
  };
  onChoose(lab, el, {
    guess: start,
    again: reset,
    more: { rest: () => {
      if (phase !== 'rest') return;
      phase = 'busy'; rest.disabled = true; need(el, null); lab.show(); tip('기름방울이 위로 올라가요. 지켜봐요.');
      lab.tween(3.2, (u) => { sep = u; draw(); }, () => {
        sep = 1; draw(); rest.hidden = true; phase = 'cap'; lab.state('cap');
        read('up', '식용유'); read('down', '물');
        rows = [['가만히 두면', '식용유는 위, 물은 아래에 있어요']]; report();
        tip('두 층이 생겼어요. 위는 식용유, 아래는 물이에요. 이제 깔때기 위의 마개를 끌어 빼요.'); guide();
      });
    } },
  });
  const openCock = () => {
    if (phase !== 'drain') return;
    opened = true; need(el, null); tip('아래층이 컵으로 내려가요. 경계를 잘 봐요.'); draw();
  };
  const closeCock = () => {
    if (!opened) return;
    opened = false; draw();
    if (phase !== 'drain') return;
    if (yb <= OK) done();
    else { tip('아직 물이 남았어요. 다시 꾹 눌러 경계를 꼭지 가까이 내려요.'); need(el, '[data-act="open"]'); }
  };
  holdButton(lab, openBtn, openCock, closeCock);
  lab.frames.add((dt) => {
    clock += dt;
    if (!(opened && phase === 'drain')) return;
    if (yb > LOW) {
      yb = Math.max(LOW, yb - dt * (yb > 1.55 ? 0.42 : 0.17));
      if (yb <= OK) tip('지금이에요! 손을 떼요.');
    } else {
      extra += dt * 0.12;
      if (extra > 0.085) {
        phase = 'fail'; lab.state('fail'); opened = false; openBtn.hidden = true;
        extra = 0.3; step(2);
        tip('식용유까지 컵에 들어갔어요. 「처음부터」를 눌러 다시 해 봐요. 경계가 꼭지에 오면 바로 손을 떼요.');
        need(el, '[data-act="again"]');
      }
    }
    draw();
  });
  stage.fitMargin = 1.0;
  stage.setView({ theta: 0, phi: 1.34, frame: [[-3.0, -0.2, -0.9], [2.2, 7.1, 1.35]] });
  reset();

  // ── 자동 모드: 마개를 빼고, 꼭지 단추를 누르고 있다가 경계에서 뗀다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess || phase !== 'guess') click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await until(() => phase === 'rest', 5000);
      await wait(1200); click('[data-act="rest"]');
      await until(() => phase === 'cap', 15000);
      hint(null); await wait(2000);
      say('깔때기 위의 마개를 빼요.');
      const from = cap.position.clone(), to = new THREE.Vector3(1.4, CAP_HOME.y + 0.6, 0);
      await tween(1400, (u) => cap.position.lerpVectors(from, to, u));
      hand.up();
      await until(() => phase === 'drain', 8000);
      hint(null); await wait(1200);
      // 경계가 꼭지에 오는 바로 그 장면에서 손을 뗀다
      const watch = () => { if (yb <= OK) closeCock(); };
      lab.frames.add(watch);
      try {
        openCock(); say('꼭지를 열어요. 두 층의 경계가 꼭지 가까이 오면 잠가요.');
        await until(() => !opened, 60000);
      } finally { lab.frames.delete(watch); closeCock(); }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: () => { opened = false; draw(); }, dispose: lab.dispose,
    at: (what) => lab.screenOf(what === 'cap' ? cap.localToWorld(new THREE.Vector3(0, 0.1, 0.3)) : what === 'out' ? new THREE.Vector3(1.6, BASE + 5.2, 0) : new THREE.Vector3(0, BASE + 2, 0)),
    level: () => yb,
  };
}
