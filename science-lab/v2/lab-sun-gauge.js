// 6-2 1단원 「태양 고도 측정기를 만들어 볼까요?」
// 눈금 종이를 붙인 판을 돌려 그림자를 눈금에 맞추고, 실을 그림자 끝까지 당긴 다음 각도기를 대어 태양 고도를 읽는다.
import { open621, choice, onChoose, need, AGAIN, dragger, onFloor, shadows, proxy, deskMat, clamp, drawn } from './lab-s621-common.js';
import { autoRun } from './auto-run.js';

const CM = 0.2, H = 10 * CM, TOP = 0.165;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// 교재 표의 값. dir: 그림자가 향하는 쪽(아침에는 북서쪽, 남중할 때는 북쪽)
const TIMES = [
  { time: '9시 30분', alt: 38, cm: 12.6, dir: Math.atan2(-0.6, 0.8), pick: [28, 38, 48] },
  { time: '12시 30분', alt: 58, cm: 6.2, dir: -Math.PI / 2, pick: [48, 58, 68] },
];

export async function mountSunGauge(el, opts = {}) {
  const lab = await open621(el, {
    name: 'sun-gauge', aria: '눈금 종이를 붙인 판과 10센티미터 막대. 판을 돌리고 실을 당기고 각도기를 대어 태양 고도를 재요.',
    steps: ['예상하기', '그림자 재기', '고도 재기'],
    choices: choice('short', '짧아져요') + choice('long', '길어져요'),
    cells: [['time', '시각'], ['alt', '태양 고도'], ['len', '그림자 길이']],
    buttons: '<button type="button" class="btn" data-act="deg" data-v="0" hidden></button><button type="button" class="btn" data-act="deg" data-v="1" hidden></button><button type="button" class="btn" data-act="deg" data-v="2" hidden></button><button type="button" class="btn primary" data-act="next" hidden>12시 30분에 다시 재기</button>' + AGAIN,
    head: ['시각', '태양 고도', '그림자 길이'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, world, read, tip, table, step, hint } = lab;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  deskMat(lab, world, 8, 7, { color: 0xcdbb95 });

  // 판
  const boardG = new THREE.Group(); world.add(boardG);
  P.box(boardG, 3.9, 0.16, 1.5, P.matte(0xc99a5e), 1.45, 0.08, 0, 0.05);
  const paper = drawn(lab, boardG, 3.5, 0.9, 1400, (g, w, h) => {
    g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h);
    const X = (c) => (0.3 + c * CM) / 3.5 * w;
    g.strokeStyle = '#3a3226'; g.fillStyle = '#2a2016';
    g.lineWidth = 6; g.beginPath(); g.moveTo(X(0), h * 0.5); g.lineTo(w - 10, h * 0.5); g.stroke();
    for (let c = 0; c <= 15; c++) {
      const t = c % 2 === 0 ? 0.24 : 0.15;
      g.lineWidth = c % 2 === 0 ? 8 : 5; g.beginPath(); g.moveTo(X(c), h * (0.5 - t)); g.lineTo(X(c), h * (0.5 + t)); g.stroke();
      if (c % 2 === 0) { g.font = '900 66px Pretendard, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(String(c), X(c), h * 0.93); }
    }
    g.font = '800 50px Pretendard, sans-serif'; g.fillText('cm', w - 70, h * 0.17);
  }, { transparent: false });
  paper.rotation.x = -Math.PI / 2; paper.position.set(1.45, TOP, 0);
  P.cyl(boardG, 0.14, 0.16, 0.1, P.matte(0x6e5236), 0, TOP + 0.05, 0, 40);
  P.line(boardG, [0, TOP, 0], [0, TOP + H, 0], P.paint(0xc8452f), 0.055);
  P.mesh(boardG, new THREE.SphereGeometry(0.085, 24, 16), P.metal(0x8a8f96), 0, TOP + H, 0);
  shadows(boardG);
  const boardBox = proxy(THREE, boardG, 3.9, 0.5, 1.5, 1.45, 0.2, 0);
  const rod = KIT.label('막대 10 cm', { size: 0.3 }); rod.position.set(-0.1, TOP + H + 0.35, 0); boardG.add(rod);

  // 그림자(판 위와 바닥 위를 나누어 그린다)
  const shade = new THREE.MeshBasicMaterial({ color: 0x3b3022, transparent: true, opacity: 0.62, depthWrite: false, toneMapped: false });
  const stripe = () => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.004, 0.13), shade); m.userData.noFrame = true; m.userData.noShadow = true; m.renderOrder = 2; world.add(m); return m; };
  const onPlank = stripe(), onGround = stripe();

  // 해
  const sun = new THREE.Group(); world.add(sun);
  const flat = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: o < 1, opacity: o, depthWrite: o === 1 });
  sun.add(new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 20), flat(0xffb81c)), new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 20), flat(0xffd964, 0.32)));
  sun.traverse((o) => { o.userData.noShadow = true; });

  // 실과 고리
  const thread = P.line(boardG, [0, 0, 0], [0, 1, 0], new THREE.MeshBasicMaterial({ color: 0xd4302a, toneMapped: false }), 0.016);
  thread.userData.noFrame = true; thread.userData.noShadow = true;
  const grip = new THREE.Group(); boardG.add(grip);
  const ring = P.torus(grip, 0.13, 0.035, P.paint(0xd4302a), 0, 0.02, 0); ring.rotation.x = Math.PI / 2;
  proxy(THREE, grip, 0.62, 0.5, 0.62, 0, 0.05, 0);
  const dot = V(0.35, TOP + 0.04, 0.55);
  function stringTo() {
    grip.position.copy(dot);
    const a = V(0, TOP + H, 0), d = dot.clone().sub(a), len = d.length();
    thread.geometry.dispose(); thread.geometry = new THREE.CylinderGeometry(0.016, 0.016, len, 10);
    thread.position.copy(a).addScaledVector(d, 0.5);
    thread.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  }

  // 각도기: 아래 가운데가 원점
  const R = 1.3;
  const pro = new THREE.Group(); boardG.add(pro);
  const face = drawn(lab, pro, R * 2.04, R * 1.04, 1224, (g, w, h) => {
    const cx = w / 2, cy = h - 12, r = w / 2 - 12;
    g.fillStyle = 'rgba(234,246,228,.8)'; g.beginPath(); g.arc(cx, cy, r, Math.PI, 0); g.closePath(); g.fill();
    g.strokeStyle = '#1e4631'; g.lineWidth = 7; g.stroke();
    for (let a = 0; a <= 180; a += 2) {
      const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), k = a % 10 === 0 ? 0.87 : 0.93;
      g.lineWidth = a % 10 === 0 ? 6 : 3; g.beginPath(); g.moveTo(cx - r * c, cy - r * s); g.lineTo(cx - r * k * c, cy - r * k * s); g.stroke();
    }
    g.fillStyle = '#16321f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 52px Pretendard, sans-serif';
    for (let a = 10; a <= 90; a += 10) { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); g.fillText(String(a), cx - r * 0.77 * c, cy - r * 0.77 * s); }
    g.beginPath(); g.arc(cx, cy, 14, 0, 7); g.fill();
  });
  face.position.set(0, R * 0.52 - 0.012, 0); face.renderOrder = 4; face.material.depthWrite = false;
  proxy(THREE, pro, R * 2, R, 0.4, 0, R / 2, 0);
  const PARK = V(2.35, 1.3, 0.06);
  const mark = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 12), new THREE.MeshBasicMaterial({ color: 0xd4302a, toneMapped: false }));
  mark.userData.noFrame = true; boardG.add(mark); mark.renderOrder = 5;
  let tag = null;

  let i = 0, a = 0, phase = 'guess', guess = null, rows = [], held = null, off = null;
  const T = () => TIMES[i];
  const L = () => T().cm * CM;

  function sky() {
    const t = T(), c = Math.cos(t.alt * Math.PI / 180), s = Math.sin(t.alt * Math.PI / 180);
    sun.position.set(-Math.cos(t.dir) * c * 4.1, TOP + s * 4.1, Math.sin(t.dir) * c * 4.1);
    boardG.rotation.y = a;
    // 판 밖으로 나간 그림자는 바닥에 놓는다
    const d = a - t.dir, ux = Math.cos(d), uz = Math.sin(d);
    let edge = 9;
    if (ux > 0.001) edge = Math.min(edge, 3.4 / ux); else if (ux < -0.001) edge = Math.min(edge, -0.5 / ux);
    if (Math.abs(uz) > 0.001) edge = Math.min(edge, 0.75 / Math.abs(uz));
    const put = (m, from, to, y) => {
      m.visible = to - from > 0.01; if (!m.visible) return;
      const mid = (from + to) / 2;
      m.scale.x = to - from; m.position.set(Math.cos(t.dir) * mid, y, -Math.sin(t.dir) * mid); m.rotation.y = t.dir;
    };
    put(onPlank, 0, Math.min(L(), edge), TOP + 0.006);
    put(onGround, Math.min(L(), edge), L(), 0.006);
  }

  const FAR = { theta: 0, phi: 0.72, frame: [[-2.8, 0, -2.4], [2.9, 3.65, 2.2]] };
  const NEAR = { theta: 0, phi: 1.12, frame: [[-0.55, 0, -0.8], [3.5, 2.5, 0.8]] };
  const SIDE = { theta: 0, phi: 1.42, frame: [[-0.55, 0, -0.5], [3.95, 2.55, 0.5]] };
  const picks = (on) => el.querySelectorAll('[data-act="deg"]').forEach((b, k) => { b.hidden = !on; if (on) { b.textContent = `${T().pick[k]}°`; b.dataset.deg = String(T().pick[k]); } });
  const nextBtn = el.querySelector('[data-act="next"]');

  function set(p) { phase = p; el.dataset.state = p; guide(); }
  function guide() {
    hint(null);
    const at = (x, y, z) => () => boardG.localToWorld(V(x, y, z));
    if (phase === 'turn') {
      hint({ from: at(2.7, 0.25, 0), to: () => world.localToWorld(V(Math.cos(T().dir) * 2.7, 0.25, -Math.sin(T().dir) * 2.7)), label: '판을 잡고 돌려요', far: 0.85 });
    } else if (phase === 'string') {
      hint({ from: () => grip.getWorldPosition(V(0, 0, 0)), to: at(L(), TOP, 0), label: '고리를 그림자 끝에 놓아요', far: 0.9 });
    } else if (phase === 'protractor') {
      hint({ from: () => pro.localToWorld(V(0, 0.45, 0)), to: at(L(), TOP + 0.45, 0), label: '각도기를 끌어 대요', far: 0.9 });
    }
  }
  function home() {
    pro.visible = false; grip.visible = false; thread.visible = false; mark.visible = false;
    if (tag) { tag.removeFromParent(); tag = null; }
    pro.position.copy(PARK); dot.set(0.35, TOP + 0.04, 0.55); stringTo();
    picks(false); nextBtn.hidden = true;
    read('time', T().time); read('alt', '?'); read('len', '?');
  }
  function startTurn() {
    home(); step(1); set('turn');
    tip('검은 그림자가 눈금 위에 오게, 판을 잡고 빙 돌려요.');
  }
  function aligned() {
    a = T().dir; sky(); held = null; set('wait');
    tip('그림자가 눈금 위에 왔어요!');
    const from = world.rotation.y, d = wrap(-T().dir - from);
    lab.look(NEAR, 1);
    lab.tween(1, (u) => { world.rotation.y = from + d * u * u * (3 - 2 * u); }, () => {
      grip.visible = true; thread.visible = true; set('string');
      tip('빨간 실의 고리를 끌어, 그림자가 끝나는 곳에 놓아요.');
    });
  }
  function tied() {
    dot.set(L(), TOP + 0.04, 0); stringTo(); set('wait');
    read('len', `${T().cm}\u00a0cm`);
    lab.look(SIDE, 0.8);
    lab.tween(0.8, () => {}, () => {
      step(2); pro.visible = true; set('protractor');
      tip(`그림자 길이는 ${T().cm}\u00a0cm예요. 이제 각도기를 끌어 그림자 끝에 가운데를 맞춰요.`);
    });
  }
  function placed() {
    pro.position.set(L(), TOP + 0.01, 0.06); set('read'); picks(true);
    const t = T().alt * Math.PI / 180;
    mark.position.set(L() - Math.cos(t) * R * 0.94, TOP + 0.01 + Math.sin(t) * R * 0.94, 0.09); mark.visible = true;
    tip('빨간 점이 가리키는 눈금을 읽고, 아래에서 골라요.');
  }
  function answer(deg) {
    if (phase !== 'read') return;
    if (deg !== T().alt) { tip(`0에서부터 눈금을 다시 세어 봐요. 빨간 점은 ${deg}°가 아니에요.`); return; }
    read('alt', `${deg}°`); picks(false);
    rows = [...rows, [T().time, `${T().alt}°`, `${T().cm}\u00a0cm`]]; lab.rows = rows; table(rows); opts.onRecord?.(rows);
    tag = KIT.label(`${deg}°`, { size: 0.36 }); tag.position.set(L() - 0.75, TOP + 0.3, 0.2); boardG.add(tag);
    if (i === 0) {
      set('between'); nextBtn.hidden = false;
      tip(`${T().time}의 태양 고도는 ${deg}°예요. 12시 30분에도 재 봐요.`);
    } else {
      set('done');
      tip(`해가 58°로 높아지니 그림자가 6.2\u00a0cm로 짧아졌어요.${guess === 'skip' ? '' : guess === 'short' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);
    }
  }
  function next() {
    if (phase !== 'between') return;
    i = 1; home(); set('wait');
    tip('해가 더 높이 떴어요. 그림자가 어떻게 되는지 봐요.');
    const fr = world.rotation.y;
    lab.look(FAR, 1); lab.show();
    lab.tween(1, (u) => { world.rotation.y = fr * (1 - u * u * (3 - 2 * u)); sky(); }, () => {
      world.rotation.y = 0; startTurn();
    });
  }
  function reset() {
    lab.clear(); i = 0; a = 1.25; rows = []; guess = null; held = null; lab.rows = rows; table(rows);
    world.rotation.y = 0; home(); sky(); lab.view(FAR); step(0); set('guess');
    tip('해가 더 높이 뜨면 막대의 그림자 길이는 어떻게 될까요?');
  }

  onChoose(lab, el, {
    guess: (v) => { if (phase !== 'guess') return; guess = v; startTurn(); },
    again: reset,
    more: { deg: (b) => answer(Number(b.dataset.deg)), next },
  });

  const floorLocal = (ray) => { const p = onFloor(THREE, ray, TOP); return p ? world.worldToLocal(p) : null; };
  const boardLocal = (ray, plane) => {
    const n = plane === 'wall' ? V(0, 0, 1) : V(0, 1, 0), pt = plane === 'wall' ? V(0, 0, 0.06) : V(0, TOP, 0);
    const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(n, pt).applyMatrix4(boardG.matrixWorld);
    const p = ray.ray.intersectPlane(pl, V(0, 0, 0));
    return p ? boardG.worldToLocal(p) : null;
  };
  dragger(el, lab, {
    pick: (ray) => {
      stage.root.updateMatrixWorld(true);
      const hit = (o) => ray.intersectObject(o, true).length > 0;
      if (phase === 'turn') return hit(boardBox) ? 'board' : null;
      if (phase === 'string') return hit(grip) ? 'grip' : null;
      if (phase === 'protractor') return hit(pro.children[1]) ? 'pro' : null;
      return null;
    },
    down: (h, ray) => {
      held = h; hint(null);
      if (h === 'board') { const p = floorLocal(ray); off = p ? Math.atan2(-p.z, p.x) - a : 0; }
      else if (h === 'pro') { const p = boardLocal(ray, 'wall'); off = p ? p.sub(pro.position) : V(0, 0.5, 0); }
    },
    move: (h, ray) => {
      if (held !== h) return;
      if (h === 'board') {
        const p = floorLocal(ray); if (!p) return;
        a = wrap(Math.atan2(-p.z, p.x) - off); sky();
        if (Math.abs(wrap(a - T().dir)) < 0.11) aligned();
      } else if (h === 'grip') {
        const p = boardLocal(ray, 'floor'); if (!p) return;
        dot.set(clamp(p.x, 0.1, 3.2), TOP + 0.04, clamp(p.z, -0.6, 0.65)); stringTo();
      } else {
        const p = boardLocal(ray, 'wall'); if (!p) return;
        pro.position.set(clamp(p.x - off.x, 0.3, 3.2), clamp(p.y - off.y, TOP, 1.6), 0.06);
      }
    },
    up: (h) => {
      if (held !== h) return; held = null;
      if (h === 'grip') {
        if (Math.abs(dot.x - L()) < 0.24 && Math.abs(dot.z) < 0.34) tied();
        else { tip('고리를 검은 그림자가 끝나는 곳에 딱 놓아요.'); guide(); }
      } else if (h === 'pro') {
        if (Math.abs(pro.position.x - L()) < 0.3 && pro.position.y < TOP + 0.35) placed();
        else { tip('각도기 아래 가운데 점을 그림자 끝에 맞춰요.'); guide(); }
      } else if (h === 'board' && phase === 'turn') guide();
    },
  });

  lab.probe = {
    board: () => boardG.localToWorld(V(2.7, TOP, 0)), boardGoal: () => world.localToWorld(V(Math.cos(T().dir) * 2.7, TOP, -Math.sin(T().dir) * 2.7)),
    grip: () => grip.getWorldPosition(V(0, 0, 0)), tip: () => boardG.localToWorld(V(L(), TOP + 0.04, 0)),
    pro: () => pro.localToWorld(V(0, 0.4, 0)), proGoal: () => boardG.localToWorld(V(L(), TOP + 0.41, 0.06)),
  };
  reset();

  const auto = autoRun(el, { say: tip, keep: '[data-guess], [data-act="deg"]', script: async (ctl) => {
    ctl.click('[data-act="again"]');
    try {
      ctl.say('그림자 길이는 어떻게 될까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) { guess = 'skip'; startTurn(); }
      for (const k of [0, 1]) {
        if (k === 1) { await ctl.wait(3000); next(); }
        await ctl.until(() => phase === 'turn', 30000);
        await ctl.wait(1000);
        hint(null);
        const a0 = a, d = wrap(T().dir - a0);
        await ctl.tween(1600, (u) => { a = wrap(a0 + d * u); sky(); });
        aligned();
        await ctl.until(() => phase === 'string', 30000);
        await ctl.wait(800);
        hint(null);
        const s0 = dot.clone(), s1 = V(L(), TOP + 0.04, 0);
        await ctl.tween(1400, (u) => { dot.lerpVectors(s0, s1, u); stringTo(); });
        tied();
        await ctl.until(() => phase === 'protractor', 30000);
        await ctl.wait(1500);
        hint(null);
        const p0 = pro.position.clone(), p1 = V(L(), TOP + 0.01, 0.06);
        await ctl.tween(1400, (u) => pro.position.lerpVectors(p0, p1, u));
        placed();
        await ctl.until(() => phase !== 'read', 5000);
        if (phase === 'read') {
          ctl.say(`빨간 점이 가리키는 눈금은 ${T().alt}°예요. 자동 보기가 눌러요.`);
          await ctl.wait(2200);
          answer(T().alt);
        }
      }
    } finally {
      if (!held && (phase === 'turn' || phase === 'string' || phase === 'protractor')) guide();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: () => lab.dispose?.() };
}
