// 5-2 2단원 「두 온도는 시간이 지나며 어떻게 바뀔까요?」 — 찬물이 든 작은 비커를 따뜻한 물이 든 큰 비커에 넣고
// 2분마다 온도를 읽는다. 온도 값은 교재 표와 같다.
import { open521, dragger, onWall, shadows, proxy, deskMat, clamp, choice, onChoose, plate, need, AGAIN } from './lab-s521-common.js';
import { autoRun } from './auto-run.js';

const MIN = [0, 2, 4, 6, 8, 10], COLD = [15, 28, 35, 39, 41, 42], WARM = [60, 52, 48, 46, 44, 43];
const IN_X = 0.55, OUT = [2.75, 0.3], Y0 = 0.42, LEN = 3.6, MAX = 70;
const Y = (v) => Y0 + (v / MAX) * LEN;

export async function mountTwoBeakers(el, opts = {}) {
  const lab = await open521(el, {
    name: 'two-beakers', aria: '따뜻한 물이 든 큰 비커와 찬물이 든 작은 비커, 온도계 두 개. 작은 비커를 끌어 큰 비커에 넣어요.',
    steps: ['예상하기', '넣기', '온도 읽기'],
    choices: choice('near', '서로 가까워져요') + choice('same', '그대로예요') + choice('far', '더 벌어져요'),
    cells: [['time', '지난 시간'], ['cold', '작은 비커(찬물)'], ['warm', '큰 비커(따뜻한 물)']],
    buttons: `<button type="button" class="btn primary" data-act="next" hidden>2분 지나기</button>${AGAIN}`,
    head: ['시간', '작은 비커(찬물)', '큰 비커(따뜻한 물)'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, world, read, tip, table, step, hint } = lab;
  const W = await import('../tools/textbook-3d/parts-water.js');
  if (!el.isConnected) return {};
  deskMat(lab, world, 6.8, 4.4, { x: 0.55, z: 0.25, color: 0xe4d2ae });
  const water = (parent, r, order) => {
    const m = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 56), lab.clearMat(0xffffff, 0.56)), order);
    const top = lab.still(new THREE.Mesh(new THREE.CircleGeometry(r, 56), lab.clearMat(0xffffff, 0.72)), order + 1); top.rotation.x = -Math.PI / 2;
    parent.add(m, top);
    return (h, color) => { m.scale.y = h; m.position.y = 0.05 + h / 2; top.position.y = 0.05 + h; m.material.color.copy(color); top.material.color.copy(color); };
  };
  // 온도계: 빨간 기둥이 눈금을 따라 오르내린다
  const thermo = (parent, x, z, ink) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
    const tube = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, LEN + 0.5, 20), lab.clearMat(0xd6ecf4, 0.4)), 6); tube.position.y = Y0 + LEN / 2; g.add(tube);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14), P.paint(0xd8342c)); bulb.position.y = 0.28; g.add(bulb);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1, 12), lab.basic(0xd8342c)); col.renderOrder = 7; g.add(col);
    for (let v = 10; v <= MAX - 10; v += 10) { const t = lab.still(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.02), lab.basic(0x2a3646)), 8); t.position.set(0.14, Y(v), 0.02); g.add(t); }
    const tag = KIT.label('15 ℃', { size: 0.46, color: ink }); tag.position.y = Y0 + LEN + 0.55; g.add(tag);
    return { g, set: (v) => { const h = Y(v) - 0.28; col.scale.y = h; col.position.y = 0.28 + h / 2; KIT.relabel(tag, `${Math.round(v)} ℃`, { size: 0.46, color: ink }); }, tag };
  };

  const big = new THREE.Group(); world.add(big);
  W.beaker(big, 0, 0, 0, { r: 1.5, h: 2.6 });
  const bigWater = water(big, 1.43, 2);
  const warmT = thermo(big, -0.82, 0.25, '#c2452d');
  plate(lab, big, '큰 비커: 따뜻한 물', 2.6, 0.54, { x: -0.1, y: 0.32, z: 1.95, rx: -0.5 });

  const small = new THREE.Group(); world.add(small);
  W.beaker(small, 0, 0, 0, { r: 0.68, h: 2.25, marks: false, spout: false });
  const smallWater = water(small, 0.62, 3);
  const coldT = thermo(small, 0, 0.05, '#1f63b5');
  const smallSign = plate(lab, small, '찬물', 0.95, 0.5, { x: 0, y: 0.55, z: 0.86, rx: -0.25 });
  const grab = proxy(THREE, small, 1.9, 4.4, 1.9, 0, 2, 0);
  shadows(world);

  const cool = new THREE.Color(0x5fb4ee), hot = new THREE.Color(0xf29a62);
  const tint = (v) => cool.clone().lerp(hot, clamp((v - 15) / 45, 0, 1));
  let guess = null, phase = 'guess', at = 0, inside = 0, cold = COLD[0], warm = WARM[0], rows = [];
  const next = el.querySelector('[data-act="next"]');
  const report = () => { lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  function draw() {
    bigWater(1.55 + 0.35 * inside, tint(warm));
    smallWater(1.6, tint(cold));
    coldT.set(cold); warmT.set(warm);
  }
  const cells = () => { read('time', `${MIN[at]}분`); read('cold', `${Math.round(cold)} ℃`); read('warm', `${Math.round(warm)} ℃`); };
  const record = () => { rows = [...rows, [`${MIN[at]}분`, `${COLD[at]} ℃`, `${WARM[at]} ℃`]]; report(); };
  const guide = () => {
    need(el, null);
    if (phase === 'put') hint({ from: () => small.localToWorld(new THREE.Vector3(0, 1.4, 0.6)), to: () => new THREE.Vector3(IN_X, 3.4, 0.6), label: '큰 비커에 넣어요', far: 0.9 });
    else { hint(null); if (phase === 'read') need(el, '[data-act="next"]'); }
  };
  function put() {
    phase = 'busy'; hint(null);
    const from = small.position.clone(), over = new THREE.Vector3(IN_X, 2.75, 0), down = new THREE.Vector3(IN_X, 0.09, 0);
    lab.tween(0.45, (u) => { small.position.lerpVectors(from, over, u); }, () => {
      lab.tween(0.8, (u) => { small.position.lerpVectors(over, down, u); inside = clamp((u - 0.25) / 0.75, 0, 1); draw(); }, () => {
        phase = 'read'; step(2); lab.state('read'); smallSign.visible = false; next.hidden = false; record(); cells();
        tip('처음 온도를 표에 적었어요. 아래 단추를 눌러 2분씩 지나게 해요.'); guide();
      });
    });
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; at = 0; inside = 0; cold = COLD[0]; warm = WARM[0]; rows = [];
    small.position.set(OUT[0], 0, OUT[1]); smallSign.visible = true; next.hidden = true; next.disabled = false;
    draw(); cells(); report(); step(0); need(el, null); hint(null); lab.state('guess');
    tip('찬물이 든 작은 비커를 따뜻한 물이 든 큰 비커에 넣으면 두 온도는 어떻게 될까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => ((phase === 'guess' || phase === 'put') && ray.intersectObject(grab).length ? {} : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 두 온도가 어떻게 될지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      const p = onWall(THREE, ray, small.position.z, pt); h.z = small.position.z; h.off = p ? [small.position.x - p.x, small.position.y - p.y] : [0, 0]; hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, h.z, pt); if (!p) return;
      const x = clamp(p.x + h.off[0], -1.2, 3.1), y = clamp(p.y + h.off[1], 0, 3.0);
      small.position.set(x, x < 2.2 && y < 2.7 ? Math.max(y, 2.7 * clamp((2.2 - x) / 0.6, 0, 1)) : y, x < 2.2 ? 0 : OUT[1]);
    },
    up: (h) => {
      if (h.locked) return;
      if (small.position.x < 1.75) { put(); return; }
      small.position.set(OUT[0], 0, OUT[1]); tip('작은 비커를 큰 비커 위까지 끌어요.'); guide();
    },
  });
  const start = (k) => {
    if (guess) return;
    guess = k; phase = 'put'; step(1); lab.state('put');
    tip('좋아요! 찬물이 든 작은 비커를 끌어 큰 비커에 넣어요.'); guide();
  };
  onChoose(lab, el, {
    guess: start,
    again: reset,
    more: { next: () => {
      if (phase !== 'read' || at >= 5) return;
      phase = 'busy'; next.disabled = true; need(el, null); lab.show();
      const i = at; at = i + 1;
      lab.tween(0.9, (u) => { cold = COLD[i] + (COLD[at] - COLD[i]) * u; warm = WARM[i] + (WARM[at] - WARM[i]) * u; draw(); read('cold', `${Math.round(cold)} ℃`); read('warm', `${Math.round(warm)} ℃`); }, () => {
        cells(); record(); next.disabled = false;
        if (at < 5) { phase = 'read'; tip(`${MIN[at]}분이 지났어요. 찬물은 ${COLD[at]} ℃, 따뜻한 물은 ${WARM[at]} ℃예요. 계속 눌러요.`); need(el, '[data-act="next"]'); return; }
        phase = 'done'; lab.state('done'); step(3); next.hidden = true;
        tip(`찬물은 올라가고 따뜻한 물은 내려가서 두 온도가 가까워져요. 열이 따뜻한 물에서 찬물로 이동했어요.${guess === 'near' ? ' 예상이 맞았어요!' : guess === '—' ? '' : ' 예상과 달랐네요.'}`);
      });
    } },
  });
  stage.fitMargin = 1.0;
  stage.setView({ theta: 0, phi: 1.22, frame: [[-1.7, 0, -1.3], [3.55, 4.85, 2.1]] });
  reset();

  // ── 자동 모드: 작은 비커를 넣고, 시간 단추를 누른다
  const auto = autoRun(el, {
    say: tip, keep: '[data-guess], [data-act="next"]',
    script: async ({ say, wait, until, click }) => {
      if (guess || phase !== 'guess') click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await wait(800);
      if (phase === 'put') { hint(null); say('찬물이 든 작은 비커를 큰 비커에 넣어요.'); put(); }
      for (let k = 0; k < 8 && phase !== 'done'; k++) {
        await until(() => phase === 'read' || phase === 'done', 10000);
        hint(null);
        if (phase !== 'read') break;
        await wait(2000);
        if (phase === 'read') click(next);
      }
      await until(() => phase === 'done', 8000);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: () => {}, dispose: lab.dispose,
    at: (what) => lab.screenOf(what === 'small' ? small.localToWorld(new THREE.Vector3(0, 1.4, 0.6)) : new THREE.Vector3(IN_X, 3.6, 0.3)),
  };
}
