// 6-2 「과학과 나의 진로」 — 제빵사의 하루: 반죽이 가장 잘 부푸는 온도를 찾아요.
// 같은 반죽 컵 세 개를 온도가 다른 곳으로 끌어 놓고, 1시간 기다린 뒤 자를 대어 높이를 잰다(교과서 표의 값).
import { dragger, onFloor, proxy, shadows, deskMat } from './lab-mag-common.js';
import { openLab, onActs, board } from './lab-s42-common.js';
import { tapWatch, addCss } from './lab-s623-common.js';
import { autoRun } from './auto-run.js';

const CM = 0.19, START = 5, TEMPS = [10, 20, 30], END = { 10: 5.5, 20: 7, 30: 10 };
const PLACE = [-1.82, 0, 1.82], BACK = -0.75, FRONT = 1.3, REST = 2.4;
const PAD = { 10: 0xbfe0f2, 20: 0xe9d8ae, 30: 0xf6b57a };

export async function mountDoughTemp(el, opts = {}) {
  const lab = await openLab(el, {
    name: 'dough', aria: '같은 반죽이 든 컵 세 개. 온도가 다른 세 곳으로 끌어 놓고, 자를 대어 높이를 재요.',
    steps: ['예상하기', '컵 놓기', '높이 재기'],
    choices: TEMPS.map((t) => `<button type="button" class="btn" data-guess="${t}">${t} ℃</button>`).join(''),
    cells: [['time', '지난 시간'], ['height', '잰 높이']],
    buttons: '<button type="button" class="btn primary" data-act="wait" disabled>1시간 기다리기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['놓은 곳', '처음 높이', '1시간 뒤'],
  });
  if (!lab) return {};
  addCss();
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  el.querySelector('.lab3d-read').classList.add('s623-two');
  const root = stage.root, v = (a) => new THREE.Vector3(...a);
  stage.setView({ theta: 0, phi: 1.2, frame: [[-2.7, 0, -1.3], [3.05, 3.4, 2.6]] });
  deskMat(lab, root, 6.4, 4.8, { z: 0.6 });
  const sub = (x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); root.add(g); return g; };
  // 온도 팻말
  const sign = (t, place, x) => {
    board(lab, root, 1.5, 0.82, (g, W, H) => {
      g.fillStyle = '#fff'; g.strokeStyle = ['#4a9bd0', '#c9a043', '#e8782f'][TEMPS.indexOf(t)]; g.lineWidth = H * 0.07;
      g.beginPath(); g.roundRect(H * 0.05, H * 0.05, W - H * 0.1, H * 0.9, H * 0.18); g.fill(); g.stroke();
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#141b5d';
      g.font = `900 ${H * 0.46}px Pretendard, sans-serif`; g.fillText(`${t} ℃`, W / 2, H * 0.36);
      g.font = `800 ${H * 0.26}px Pretendard, sans-serif`; g.fillText(place, W / 2, H * 0.74);
    }, { x, y: 3.0, z: BACK - 0.4, px: 384 });
  };
  // 온도가 다른 세 곳
  TEMPS.forEach((t, i) => {
    const g = sub(PLACE[i], 0, BACK);
    P.box(g, 1.68, 0.07, 1.5, P.matte(PAD[t]), 0, 0.035, 0, 0.03);
    if (t === 10) for (const [x, z, s] of [[-0.62, 0.5, 0.3], [0.62, 0.48, 0.26], [-0.6, -0.45, 0.26], [0.64, -0.4, 0.3]]) { const c = P.box(g, s, s, s, P.glass(0xd8f2fb, 0.75), x, 0.07 + s / 2, z, 0.05); c.rotation.y = x * 3; }
    if (t === 30) for (const x of [-0.7, 0.7]) P.tube(g, [[x, 0.1, -0.35], [x + 0.14, 0.55, -0.35], [x - 0.1, 0.95, -0.35], [x + 0.08, 1.4, -0.35]], 0.04, new THREE.MeshBasicMaterial({ color: 0xf07f2e, toneMapped: false }), { n: 50 });
    sign(t, ['차가운 곳', '교실', '따뜻한 곳'][i], PLACE[i]);
  });

  // 반죽 컵: 높이를 cm로 바꿔 그린다
  const doughMat = P.matte(0xeac47c), top = P.matte(0xf2d494), hole = P.matte(0xb98a45);
  const rand = (i) => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
  const cups = PLACE.map((x, ci) => {
    const g = sub(x, 0, FRONT);
    P.lathe(g, [[0, 0.02], [0.56, 0.02], [0.62, 2.3], [0.645, 2.32], [0.66, 2.29], [0.6, 0], [0, 0]], P.glass(0xcfe9f5, 0.16));
    P.torus(g, 0.635, 0.025, P.glass(0x9fcfe4, 0.8), 0, 2.31, 0).rotation.x = Math.PI / 2;
    const body = P.cyl(g, 0.53, 0.52, 1, doughMat, 0, 0.5, 0, 48);
    const dome = P.mesh(g, new THREE.SphereGeometry(0.53, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), top, 0, 0.8, 0);
    const holes = Array.from({ length: 26 }, (_, i) => {
      const a = -1.3 + 2.6 * rand(i + 3), f = 0.08 + 0.82 * rand(i + 41);
      const m = P.mesh(g, new THREE.SphereGeometry(1, 12, 8), hole, 0.522 * Math.sin(a), 0, 0.522 * Math.cos(a));
      m.rotation.y = a; return { m, f, k: 0.022 + 0.035 * rand(i + 77) };
    });
    const mark = P.torus(g, 0.6, 0.016, P.matte(0xd23b34), 0, START * CM, 0); mark.rotation.x = Math.PI / 2;
    const grab = proxy(THREE, g, 1.35, 2.4, 1.3, 0, 1.2, 0);
    const set = (cm) => {
      const H = cm * CM, grown = (cm - START) / 5;
      body.scale.y = H - 0.12; body.position.y = (H - 0.12) / 2 + 0.02; dome.scale.y = 0.19; dome.position.y = H - 0.1;
      holes.forEach((o, i) => { const k = o.k * (1 + 1.6 * grown); o.m.visible = i < 8 + 18 * grown * 1.1; o.m.scale.set(k, k * 0.9, k * 0.3); o.m.position.y = 0.1 + (H - 0.3) * o.f; });
    };
    shadows(g); set(START);
    return { g, grab, set, ci, at: null, cm: START, measured: false };
  });

  // 자
  const ruler = sub();
  const face = board(lab, ruler, 0.5, 12.6 * CM, (g, W, H) => {
    g.fillStyle = '#ffe9a8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#6b5210'; g.lineWidth = W * 0.02; g.strokeRect(0, 0, W, H);
    const y = (cm) => H - (cm / 12.6) * H;
    g.fillStyle = '#3b2c05'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.font = `800 ${W * 0.27}px Pretendard, sans-serif`;
    for (let c = 0; c <= 12; c += 0.5) { const big = c % 1 === 0; g.fillRect(0, y(c) - W * 0.008, W * (big ? 0.34 : 0.2), W * 0.018); if (big && c && c % 2 === 0) g.fillText(String(c), W * 0.94, y(c)); }
    g.fillText('cm', W * 0.94, y(0.7));
  }, { x: 0, y: 6.3 * CM, z: 0, px: 160 });
  face.mesh.material.side = THREE.DoubleSide;
  const rulerGrab = proxy(THREE, ruler, 0.9, 12.6 * CM, 0.6, 0, 6.3 * CM, 0);
  const level = P.box(root, 0.95, 0.03, 0.02, new THREE.MeshBasicMaterial({ color: 0xd23b34, toneMapped: false, depthTest: false }), 0, 0, 0, 0.008); level.visible = false; level.userData.noShadow = true; level.renderOrder = 6;
  const reading = [KIT.label('5.5 cm', { size: 0.44 }), KIT.label('7 cm', { size: 0.44 }), KIT.label('10 cm', { size: 0.44 })];
  reading.forEach((l) => { l.visible = false; root.add(l); });
  // 눕힌 자(처음)와 세운 자
  const layDown = () => { ruler.position.set(-1.2, 0.11, REST); ruler.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); };

  let guess, waited, waiting, recs, shown;
  const placed = () => cups.filter((c) => c.at != null).length;
  const rowsNow = () => TEMPS.map((t, i) => { const c = cups.find((x) => x.at === i); return [`${t} ℃`, waited ? '5 cm' : '?', c?.measured ? `${END[t]} cm` : '?']; });
  const measured = () => cups.filter((c) => c.measured).length;
  function draw() {
    el.querySelector('[data-act="wait"]').disabled = waiting || waited || placed() < 3;
    el.querySelector('[data-act="wait"]').classList.toggle('mg-need', !waiting && !waited && placed() === 3);
    table(rowsNow());
    el.dataset.v = `${placed()} ${waited ? 'waited' : '-'} ${measured()}`;
  }
  function say() {
    if (guess == null) return tip('어느 온도에서 반죽이 가장 많이 부풀까요?');
    if (waiting) return tip('효모가 반죽을 부풀리고 있어요.');
    if (!waited) return tip(placed() < 3 ? '빨간 줄까지 담은 반죽 컵을 온도가 다른 곳에 하나씩 끌어 놓아요.' : '「1시간 기다리기」를 눌러요.');
    if (measured() < 3) return tip(measured() ? `${END[TEMPS[shown.at]]} cm예요. 다른 컵에도 자를 대요.` : '자를 컵 옆으로 끌어 높이를 재요.');
    return tip(`${guess === 'skip' ? '' : guess === '30' ? '예상대로 ' : '예상과 달리 '}30 ℃에서 10 cm로 가장 많이 부풀었어요. 효모는 따뜻한 곳에서 활발해요.`);
  }
  function guide() {
    if (guess == null || waiting) return hint(null);
    if (!waited) {
      const c = cups.find((x) => x.at == null); if (!c) return hint(null);
      const i = [0, 1, 2].find((k) => !cups.some((x) => x.at === k));
      return hint({ from: () => v([c.g.position.x, 1.2, c.g.position.z]), to: () => v([PLACE[i], 1.2, BACK]), label: '끌어다 놓아요', far: 0.9 });
    }
    const c = [...cups].sort((a, b) => a.at - b.at).find((x) => !x.measured); if (!c) return hint(null);
    hint({ from: () => v([ruler.position.x + (ruler.rotation.x ? 1.2 : 0), ruler.rotation.x ? 0.15 : 1.2, ruler.position.z]), to: () => v([PLACE[c.at] + 0.8, 1.2, BACK + 0.2]), label: '자를 대요', far: 0.9 });
  }
  const fly = (obj, to, done) => { const from = obj.position.clone(); lab.tween(0.3, (u) => obj.position.lerpVectors(from, to, u), done); };
  function measure(c) {
    const t = TEMPS[c.at], H = c.cm * CM, side = 1;
    ruler.rotation.set(0, 0, 0); ruler.position.set(PLACE[c.at] + side * 0.93, 0, BACK);
    level.visible = true; level.position.set(PLACE[c.at] + side * 0.47, H, BACK);
    reading.forEach((l, i) => { l.visible = l.visible && i !== c.at; });
    const l = reading[c.at]; l.position.set(PLACE[c.at], 0.3, BACK + 1.6); l.visible = true;
    reading.forEach((r, i) => { r.visible = i === c.at || cups.some((x) => x.measured && x.at === i); });
    read('height', `${END[t]} cm`); shown = c;
    if (!c.measured) {
      c.measured = true; recs = [...recs, [`${t} ℃`, '5 cm', `${END[t]} cm`]]; opts.onRecord?.(recs);
      if (measured() === 3) step(3);
    }
  }
  function reset() {
    lab.clear(); guess = null; waited = false; waiting = false; recs = []; shown = null;
    cups.forEach((c, i) => { c.at = null; c.cm = START; c.measured = false; c.set(START); c.g.position.set(PLACE[i], 0, FRONT); });
    reading.forEach((l) => { l.visible = false; }); level.visible = false; layDown();
    read('time', '0분'); read('height', '?'); step(0); draw(); say(); hint(null); el.querySelector('[data-act="wait"]').classList.remove('mg-need');
  }

  const tap = tapWatch(), pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (guess == null || waiting) return null;
      if (waited) {
        const h = ray.intersectObjects([rulerGrab, ...cups.map((c) => c.grab)], false)[0];
        if (!h) return null;
        return h.object === rulerGrab ? { ruler: true, off: new THREE.Vector3() } : { cup: cups.find((c) => c.grab === h.object), off: new THREE.Vector3() };
      }
      const h = ray.intersectObjects(cups.map((c) => c.grab), false)[0];
      return h ? { cup: cups.find((c) => c.grab === h.object), off: new THREE.Vector3() } : null;
    },
    down: (h, ray) => {
      hint(null);
      const p = onFloor(THREE, ray, 0.6, pt); tap.down(p);
      if (!p) return;
      if (h.ruler) {
        if (ruler.rotation.x) { ruler.rotation.set(0, 0, 0); ruler.position.set(p.x, 0, p.z); }
        h.off.set(ruler.position.x - p.x, 0, ruler.position.z - p.z);
      } else h.off.set(h.cup.g.position.x - p.x, 0, h.cup.g.position.z - p.z);
    },
    move: (h, ray) => {
      const p = onFloor(THREE, ray, 0.6, pt); if (!p) return; tap.move(p);
      if (!tap.moved) return;
      const x = Math.max(-2.4, Math.min(2.9, p.x + h.off.x)), z = Math.max(-1.0, Math.min(2.6, p.z + h.off.z));
      if (h.ruler) { ruler.position.set(x, 0, z); level.visible = false; }
      else if (!waited) { h.cup.at = null; h.cup.g.position.set(x, 0.15, z); }
    },
    up: (h) => {
      if (waited) {
        let c = h.cup;
        if (h.ruler) {
          const x = ruler.position.x, z = ruler.position.z;
          c = z < 0.9 ? [...cups].sort((a, b) => Math.abs(PLACE[a.at] + 0.93 - x) - Math.abs(PLACE[b.at] + 0.93 - x))[0] : null;
        }
        if (c) measure(c); else layDown();
        draw(); say(); guide(); return;
      }
      const c = h.cup, p = c.g.position;
      const i = [0, 1, 2].find((k) => Math.abs(p.x - PLACE[k]) < 1.05 && Math.abs(p.z - BACK) < 0.95 && !cups.some((o) => o !== c && o.at === k));
      c.at = i ?? null;
      const home = i == null ? v([PLACE[c.ci], 0, FRONT]) : v([PLACE[i], 0.07, BACK]);
      fly(c.g, home, () => { draw(); say(); guide(); });
    },
  });

  onActs(lab, el, {
    guess: (b) => { guess = b.dataset.guess; step(1); say(); guide(); lab.show(); },
    wait: () => {
      if (waiting || waited || placed() < 3) return;
      waiting = true; hint(null); draw(); say(); lab.show();
      lab.tween(3.2, (u) => {
        read('time', `${Math.round(u * 60)}분`);
        cups.forEach((c) => { c.cm = START + (END[TEMPS[c.at]] - START) * u; c.set(c.cm); });
      }, () => { waiting = false; waited = true; step(2); draw(); say(); guide(); });
    },
    reset,
  });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    const move = (obj, to, ms) => { const a = obj.position.clone(); return ctl.tween(ms, (u) => obj.position.lerpVectors(a, to, u)); };
    reset();
    try {
      ctl.say('어느 온도에서 가장 많이 부풀까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) { guess = 'skip'; step(1); say(); }
      for (const c of cups) {
        await ctl.wait(1200);
        hint(null);
        await move(c.g, v([PLACE[c.ci], 0.15, BACK]), 1200);
        c.at = c.ci; c.g.position.y = 0.07; draw(); say(); guide();
      }
      await ctl.wait(2000);
      ctl.click('[data-act="wait"]');
      await ctl.until(() => waited, 30000);
      for (const c of cups) {
        await ctl.wait(2000);
        hint(null); level.visible = false;
        if (ruler.rotation.x) { ruler.rotation.set(0, 0, 0); ruler.position.z = BACK; }
        await move(ruler, v([PLACE[c.at] + 0.93, 0, BACK]), 900);
        measure(c); draw(); say(); hint(null);
      }
    } finally {
      // 옮기다 멈춘 컵은 제자리로
      if (guess != null && !waited) cups.forEach((c) => { if (c.at == null) c.g.position.set(PLACE[c.ci], 0, FRONT); });
      if (guess != null) { draw(); if (!waiting) guide(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return recs; }, pause() {}, dispose: lab.dispose };
}
