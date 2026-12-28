// 5-2 날씨와 우리 생활 01 — 병 속은 왜 뿌옇게 될까요?
// 얼음 접시를 끌어 한 병의 입구에 올리고, 옆에서 관찰해 뿌옇게 흐려진 병을 톡 눌러 고른다.
import { openS523, onActs, carry, dragger, glide, proxy, shadows, deskMat } from './lab-s523-common.js';
import { autoRun } from './auto-run.js';

const X = [-1.4, 1.4], R = 0.85, H = 2.5, NAME = ['가', '나'];

export async function mountBottleFog(el, opts = {}) {
  const lab = await openS523(el, {
    name: 'bottlefog', aria: '따뜻한 물을 조금 부은 투명한 병 두 개와 얼음 접시. 접시를 끌어 병 입구에 올려요.',
    steps: ['예상하기', '접시 올리기', '옆에서 관찰'],
    choices: '<button type="button" class="btn" data-guess="접시를 올린 병">접시를<br>올린 병</button><button type="button" class="btn" data-guess="접시가 없는 병">접시가<br>없는 병</button><button type="button" class="btn" data-guess="두 병 모두">두 병<br>모두</button>',
    cells: [['c0', '가 병 윗부분'], ['c1', '나 병 윗부분']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['병', '입구', '윗부분'],
  });
  if (!lab) return {};
  const { THREE, P, W, stage, read, tip, table, step, hint } = lab;
  const root = stage.root;
  stage.setView({ theta: 0, phi: 1.27, frame: [[-2.45, -0.1, -0.9], [2.45, 3.85, 1.7]] });
  deskMat(lab, root, 6.4, 4.0, { z: 0.35 });

  const jars = X.map((x, i) => {
    const g = new THREE.Group(); g.position.x = x; root.add(g);
    P.cyl(g, R + 0.16, R + 0.2, 0.08, P.paint(i ? 0x2f7d6e : 0x3d6ea8), 0, 0.04, 0);
    const j = P.grp(g, 0, 0.08, 0);
    P.lathe(j, [[0, 0.02], [R - 0.12, 0.02], [R, 0.14], [R, H]], P.glass(0xbfdcea, 0.26), 0, 0, 0).renderOrder = 4;
    P.torus(j, R, 0.045, P.paint(0x8fb6c8), 0, H, 0).rotation.x = Math.PI / 2;
    P.torus(j, R - 0.05, 0.028, P.paint(0x8fb6c8), 0, 0.1, 0).rotation.x = Math.PI / 2;
    for (const k of [-1, 1]) P.line(j, [k * R, 0.14, 0], [k * R, H, 0], P.glass(0xffffff, 0.6), 0.018);
    W.pool(j, R - 0.05, 0.06, 0.55);
    const fog = P.grp(j);
    for (let n = 0; n < 90; n++) {
      const a = W.seed(n) * 2 * Math.PI, r = (R - 0.3) * Math.sqrt(W.seed(n + 3)), y = 1.3 + 1.05 * Math.pow(W.seed(n + 8), 0.6);
      W.cloud(fog, Math.sin(a) * r, y, Math.cos(a) * r, 0.56, 0.24, 0xa9b6bf);
    }
    fog.visible = false;
    shadows(g);
    const grab = proxy(THREE, g, R * 2 + 0.3, H + 0.3, R * 2, 0, H / 2, 0);
    return { x, g, fog, grab, sign: lab.sign(root, x, 3.42, 0, 0.36) };
  });

  const dish = new THREE.Group(); root.add(dish);
  const HOME = new THREE.Vector3(0, 0.02, 1.45), TOP = H + 0.1;
  P.lathe(dish, [[0, 0.02], [0.72, 0.02], [0.96, 0.26], [1.02, 0.28], [0.9, 0.28], [0.7, 0.08], [0, 0.08]], P.metal(0xc9d0d8, { side: THREE.DoubleSide }), 0, 0, 0);
  [[-0.38, 0.27, 0.05], [0.08, 0.27, -0.3], [0.42, 0.27, 0.1], [-0.02, 0.27, 0.34], [-0.02, 0.56, 0.02]].forEach(([x, y, z], i) => {
    const w = P.grp(dish, x, y, z); W.ice(w, 0, 0, 0, 0.34, { rot: [0.2 * i, i, 0.1] });
  });
  shadows(dish);
  const dishGrab = proxy(THREE, dish, 2.0, 1.2, 1.6, 0, 0.35, 0);
  const dishSign = lab.sign(dish, 0, 1.12, 0, 0.3);

  let phase = 0, guess = '', on = -1, seen = [null, null], busy = null;
  const word = (i) => (seen[i] == null ? '?' : seen[i] ? '뿌옇게 흐려요' : '맑아요');
  const rows = () => (on < 0 ? [] : [0, 1].map((i) => [`${NAME[i]} 병`, i === on ? '얼음 접시' : '접시 없음', word(i)]));
  const guideDish = () => hint({ from: () => dish.position.clone().setY(dish.position.y + 0.3), to: () => new THREE.Vector3(X[0], TOP + 0.3, 0), far: 0.6, label: '병 위에 올려요' });

  function choose(v) {
    guess = v; phase = 1; step(1); dishSign.set('얼음 접시'); guideDish();
    tip('선생님이 두 병에 따뜻한 물을 조금 부어 주셨어요. 얼음 접시를 끌어 한 병 위에 올려요.');
  }
  function place(i) {
    on = i; phase = 1.5; hint(null); dishSign.set('');
    glide(lab, dish, new THREE.Vector3(X[i], TOP, 0), 0.35);
    jars[i].sign.set(`${NAME[i]} 접시 올림`); jars[1 - i].sign.set(`${NAME[1 - i]} 접시 없음`);
    tip('두 병 속을 옆에서 잘 지켜봐요…');
    const fog = jars[i].fog; fog.visible = true;
    busy = lab.tween(4, (u) => {
      fog.children.forEach((m, k) => { m.material.opacity = 0.26 * Math.max(0, Math.min(1, u * 2 - (k % 10) * 0.08)); });
    }, () => {
      busy = null; phase = 2; step(2); table(rows());
      tip('윗부분이 뿌옇게 흐려진 병을 톡 눌러요.');
    });
  }
  function look(i) {
    if (seen[i] != null) return;
    seen[i] = i === on; read(`c${i}`, seen[i] ? '뿌옇다' : '맑다'); table(rows()); opts.onRecord?.(rows());
    if (seen[on] == null) { tip('이 병은 윗부분이 맑아요. 다른 병도 눌러 봐요.'); return; }
    if (seen[1 - on] == null) { seen[1 - on] = false; read(`c${1 - on}`, '맑다'); table(rows()); opts.onRecord?.(rows()); }
    phase = 3; step(3);
    tip(`얼음 접시 아래에서 수증기가 차가워져 작은 물방울로 응결했어요. 그래서 뿌옇게 보여요. (내 예상: ${guess === 'skip' ? '—' : guess})`);
  }

  carry(el, lab, {
    items: [{ obj: dish, grab: dishGrab }], plane: 'wall', z: 0.5,
    can: () => phase === 1,
    down: () => { hint(null); dishSign.set(''); },
    move: (it, p) => { p.x = Math.max(-2, Math.min(2, p.x)); p.y = Math.max(0.02, Math.min(3.1, p.y)); },
    up: (it, p) => {
      const i = X.findIndex((x) => Math.abs(p.x - x) < 0.9);
      if (i >= 0 && p.y > 1.4) place(i);
      else { glide(lab, dish, HOME, 0.4); dishSign.set('얼음 접시'); guideDish(); tip('병 입구 위까지 끌어 올려요.'); }
    },
  });
  dragger(el, lab, {
    pick: (ray) => { if (phase < 2) return null; const i = jars.findIndex((j) => ray.intersectObject(j.grab).length); return i < 0 ? null : { i }; },
    move: () => {},
    up: (h) => look(h.i),
  });

  function reset() {
    lab.clear(); busy = null; phase = 0; guess = ''; on = -1; seen = [null, null];
    dish.position.copy(HOME); dishSign.set('');
    jars.forEach((j, i) => { j.fog.visible = false; j.sign.set(`${NAME[i]} 병`); read(`c${i}`, '?'); });
    step(0); table([]); hint(null);
    tip('따뜻한 물을 부은 병에서, 윗부분이 뿌옇게 되는 것은 어느 병일까요?');
  }
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), reset });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    reset();
    try {
      ctl.say('어느 병의 윗부분이 뿌옇게 될까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      ctl.say('얼음 접시를 가 병 위에 올려요.');
      await ctl.wait(800);
      hint(null); dishSign.set('');
      const a = dish.position.clone(), b = new THREE.Vector3(X[0], TOP + 0.3, 0);
      await ctl.tween(1400, (u) => dish.position.lerpVectors(a, b, u));
      place(0);
      await ctl.until(() => phase >= 2, 30000);
      await ctl.wait(2000);
      look(1);
      await ctl.wait(2200);
      look(0);
    } finally {
      if (phase === 1) { dish.position.copy(HOME); dishSign.set('얼음 접시'); guideDish(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows(); }, pause() {}, dispose: lab.dispose };
}
