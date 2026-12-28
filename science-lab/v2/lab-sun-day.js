// 6-2 1단원 「태양 고도, 그림자 길이, 기온은 어떻게 변할까요?」
// 해를 끌어 동쪽에서 서쪽으로 옮기며 한 시간마다 태양 고도·그림자 길이·기온을 적고, 그래프에서 기온이 가장 높은 때를 찾는다.
import { open621, choice, onChoose, AGAIN, dragger, shadows, proxy, deskMat, clamp, drawn } from './lab-s621-common.js';
import { autoRun } from './auto-run.js';

// 교재 표
const DAY = [
  ['9시 30분', 38, 12.6, 22.5], ['10시 30분', 48, 8.9, 24.2], ['11시 30분', 56, 6.9, 25.8], ['12시 30분', 58, 6.2, 27.1],
  ['13시 30분', 56, 6.9, 28.0], ['14시 30분', 48, 8.9, 28.4], ['15시 30분', 38, 12.6, 28.1],
];
const HOT = 5, CM = 0.18, H = 10 * CM, R = 3.1, D = Math.PI / 180;
const at = (u, k) => {
  if (u <= 0) return DAY[0][k] + (DAY[1][k] - DAY[0][k]) * u * 0.6;
  if (u >= 6) return DAY[6][k] + (DAY[5][k] - DAY[6][k]) * (6 - u) * 0.6;
  const i = Math.min(5, Math.floor(u)), f = u - i;
  return DAY[i][k] + (DAY[i + 1][k] - DAY[i][k]) * f;
};

export async function mountSunDay(el, opts = {}) {
  const lab = await open621(el, {
    name: 'sun-day', aria: '막대와 해. 해를 끌어 동쪽에서 서쪽으로 옮기면 그림자의 길이와 온도계의 눈금이 달라져요.',
    steps: ['예상하기', '해 옮기기', '그래프 읽기'],
    choices: choice('12', '낮 12시 30분') + choice('14', '오후 2시 30분'),
    cells: [['time', '시각'], ['alt', '태양 고도'], ['len', '그림자'], ['temp', '기온']],
    buttons: AGAIN,
    head: ['시각', '태양 고도', '그림자 길이', '기온'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, world, read, tip, table, step, hint, extra } = lab;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  deskMat(lab, world, 9, 8, { color: 0xd9c9a2 });
  const flat = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: o < 1, opacity: o, depthWrite: o === 1 });
  const skyPos = (u) => {
    const az = (-54 + 18 * u) * D, al = at(u, 1) * D;
    return V(Math.sin(az) * Math.cos(al) * R, Math.sin(al) * R, -Math.cos(az) * Math.cos(al) * R);
  };
  // 방위
  const dirs = [['동', -2.45, -0.45], ['서', 2.45, -0.45], ['남', 0.65, -2.3], ['북', 0, 1.95]];
  for (const [s, x, z] of dirs) {
    const m = drawn(lab, world, 0.72, 0.72, 160, (g, w) => {
      g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 6, 0, 7); g.fill();
      g.lineWidth = 8; g.strokeStyle = '#8a6b45'; g.stroke();
      g.fillStyle = '#2a2016'; g.font = '900 90px Pretendard, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, w / 2 + 6);
    });
    m.rotation.x = -0.9; m.position.set(x, 0.3, z);
  }
  // 해가 지나가는 길
  const dots = new THREE.Group(); world.add(dots);
  for (let u = -0.6; u <= 6.61; u += 0.2) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), flat(0xd99a2b)); m.position.copy(skyPos(u)); m.userData.noShadow = true; dots.add(m);
  }
  const marks = DAY.map((r, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), flat(0xb9a27a)); m.position.copy(skyPos(i)); m.userData.noShadow = true; dots.add(m); return m;
  });
  for (const i of [0, 3, 6]) {
    const l = drawn(lab, world, 1.3, 0.48, 270, (g, w, h) => {
      g.fillStyle = '#fffaf0'; g.beginPath(); g.roundRect(3, 3, w - 6, h - 6, 24); g.fill(); g.lineWidth = 5; g.strokeStyle = '#c7a66e'; g.stroke();
      g.fillStyle = '#2a2016'; g.font = '900 60px Pretendard, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(DAY[i][0].replace('시 ', ':').replace('분', ''), w / 2, h / 2 + 4);
    });
    l.position.copy(skyPos(i)).add(V(i === 0 ? -0.3 : i === 6 ? 0.3 : 0, i === 3 ? 0.55 : -0.66, 0));
  }
  // 막대와 그림자
  P.cyl(world, 0.2, 0.24, 0.12, P.matte(0x8a6b45), 0, 0.06, 0, 40);
  const stick = P.line(world, [0, 0, 0], [0, H, 0], P.paint(0xc8452f), 0.085);
  P.mesh(world, new THREE.SphereGeometry(0.125, 24, 16), P.metal(0x8a8f96), 0, H, 0);
  shadows(world);
  const shadow = new THREE.Mesh(new THREE.BoxGeometry(1, 0.006, 0.2), flat(0x3b3022, 0.68)); shadow.userData.noFrame = true; shadow.userData.noShadow = true; world.add(shadow);
  stick.castShadow = false;
  // 온도계
  const thermo = new THREE.Group(); thermo.position.set(2.45, 0, 1.55); thermo.scale.setScalar(1.05); world.add(thermo);
  P.box(thermo, 0.42, 1.55, 0.1, P.matte(0xfbf8ef), 0, 0.8, 0, 0.05);
  P.line(thermo, [0, 0.32, 0.07], [0, 1.45, 0.07], flat(0xcfe2ea), 0.045);
  P.mesh(thermo, new THREE.SphereGeometry(0.11, 24, 16), P.paint(0xd2332b), 0, 0.26, 0.07);
  const juice = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 16), flat(0xd2332b)); juice.userData.noShadow = true; thermo.add(juice);
  for (let i = 0; i <= 8; i++) P.line(thermo, [0.08, 0.45 + i * 0.118, 0.07], [i % 2 ? 0.14 : 0.19, 0.45 + i * 0.118, 0.07], flat(0x3a3226), 0.008);
  // 해
  const sun = new THREE.Group(); world.add(sun);
  sun.add(new THREE.Mesh(new THREE.SphereGeometry(0.24, 32, 20), flat(0xffb81c)), new THREE.Mesh(new THREE.SphereGeometry(0.38, 32, 20), flat(0xffd964, 0.32)));
  sun.traverse((o) => { o.userData.noShadow = true; });
  proxy(THREE, sun, 1.15, 1.15, 1.15);

  stage.fitMargin = 0.93;
  lab.view({ theta: 0, phi: 1.16, frame: [[-2.75, 0, -1.9], [2.75, 3.2, 1.9]] });

  let phase = 'guess', guess = null, u = -0.6, got = new Set(), held = false, last = null;

  function place() {
    sun.position.copy(skyPos(u));
    const az = (-54 + 18 * u) * D, len = at(u, 2) * CM, dx = -Math.sin(az), dz = Math.cos(az);
    shadow.scale.x = len; shadow.position.set(dx * len / 2, 0.012, dz * len / 2); shadow.rotation.y = Math.atan2(-dz, dx);
    const h = clamp(0.2 + (at(u, 3) - 20) / 10 * 0.95, 0.1, 1.1);
    juice.scale.y = h; juice.position.set(0, 0.28 + h / 2, 0.075);
  }
  const rowsNow = () => [...got].sort((a, b) => a - b).map((i) => [DAY[i][0], `${DAY[i][1]}°`, `${DAY[i][2]}\u00a0cm`, `${DAY[i][3].toFixed(1)}\u00a0℃`]);
  function show(i) {
    read('time', i === null ? '?' : DAY[i][0]); read('alt', i === null ? '?' : `${DAY[i][1]}°`);
    read('len', i === null ? '?' : `${DAY[i][2]}cm`); read('temp', i === null ? '?' : `${DAY[i][3].toFixed(1)}℃`);
  }
  function record(i) {
    if (got.has(i)) return;
    got.add(i); marks[i].material.color.set(0x2f9e6e); marks[i].scale.setScalar(1.35);
    lab.rows = rowsNow(); table(lab.rows); opts.onRecord?.(lab.rows);
  }
  function set(p) { phase = p; el.dataset.state = p; }
  function guide() {
    hint(null);
    if (phase !== 'drag') return;
    const next = DAY.findIndex((_, i) => !got.has(i)); if (next < 0) return;
    hint({ from: () => sun.position, to: () => skyPos(next === 0 ? 0 : next), label: got.size ? '해를 다음 점까지 끌어요' : '해를 잡고 서쪽으로 끌어요', far: 0.9 });
  }

  function graph() {
    const X = (i) => 36 + i * 49, Ya = (a) => 108 - (a - 38) * 3.2, Yt = (t) => 226 - (t - 22.5) * 12.5;
    const line = (f, c) => `<polyline fill="none" stroke="${c}" stroke-width="3" points="${DAY.map((r, i) => `${X(i)},${f(r)}`).join(' ')}"/>`;
    const num = (x, y, v, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="800" fill="${c}">${v}</text>`;
    extra.innerHTML = `<svg viewBox="0 0 366 264" role="img" aria-label="시각에 따른 태양 고도와 기온 그래프">
      ${DAY.map((r, i) => `<line x1="${X(i)}" y1="24" x2="${X(i)}" y2="236" stroke="#e6ebf7"/>${num(X(i), 254, r[0].replace('시 ', ':').replace('분', ''), '#4b5683')}`).join('')}
      <line x1="16" y1="132" x2="350" y2="132" stroke="#c6cde4"/><line x1="16" y1="238" x2="350" y2="238" stroke="#9aa3c0"/>
      <text x="8" y="14" font-size="13" font-weight="800" fill="#8a5600">태양 고도(°)</text>
      <text x="8" y="148" font-size="13" font-weight="800" fill="#a3201a">기온(℃)</text>
      ${line((r) => Ya(r[1]), '#e08a00')}${line((r) => Yt(r[3]), '#d2332b')}
      ${DAY.map((r, i) => `<circle cx="${X(i)}" cy="${Ya(r[1])}" r="4.5" fill="#e08a00"/>${num(X(i), Ya(r[1]) - 9, r[1], '#8a5600')}`).join('')}
      ${DAY.map((r, i) => `<circle cx="${X(i)}" cy="${Yt(r[3])}" r="6" fill="#d2332b"/>${num(X(i), Yt(r[3]) - 12, r[3].toFixed(1), '#a3201a')}<circle data-t="${i}" cx="${X(i)}" cy="${Yt(r[3])}" r="21" fill="transparent" tabindex="0" role="button" aria-label="${r[0]} 기온 ${r[3]}도"/>`).join('')}
    </svg>`;
    extra.hidden = false;
  }
  function finishDrag() {
    set('graph'); step(2); hint(null); graph();
    tip('아래 그래프의 빨간 선에서 기온이 가장 높은 점을 눌러요.');
  }
  function answer(i) {
    if (phase !== 'graph') return;
    if (i !== HOT) { tip(`${DAY[i][0]}보다 기온이 더 높은 때가 있어요. 빨간 점을 다시 봐요.`); return; }
    set('done');
    const c = extra.querySelector(`[data-t="${i}"]`); c.setAttribute('stroke', '#243184'); c.setAttribute('stroke-width', '3'); c.setAttribute('r', '13');
    tip(`기온은 14시 30분에 가장 높아요. 태양 고도가 가장 높은 12시\u00a030분보다 늦어요.${guess === 'skip' ? '' : guess === '14' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);
  }
  function reset() {
    u = -0.6; got = new Set(); guess = null; held = false; lab.rows = []; table([]);
    marks.forEach((m) => { m.material.color.set(0xb9a27a); m.scale.setScalar(1); });
    extra.hidden = true; extra.innerHTML = ''; place(); show(null); step(0); set('guess'); hint(null);
    tip('하루 중 기온이 가장 높은 때는 언제일까요?');
  }
  function choose(v) {
    if (phase !== 'guess') return; guess = v; step(1); set('drag'); guide();
    tip('해를 잡고 동쪽에서 서쪽으로 끌어요. 초록 점을 지날 때마다 표에 적혀요.');
  }
  onChoose(lab, el, { guess: choose, again: reset });
  stage._on(extra, 'click', (e) => { const c = e.target.closest('[data-t]'); if (c) answer(Number(c.dataset.t)); });
  stage._on(extra, 'keydown', (e) => { const c = e.target.closest('[data-t]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); answer(Number(c.dataset.t)); } });

  // 해가 지나는 길에서 손가락에 가장 가까운 곳
  function nearest(ray) {
    let best = u, d = Infinity;
    for (let k = -0.6; k <= 6.601; k += 0.04) { const q = ray.ray.distanceSqToPoint(skyPos(k)); if (q < d) { d = q; best = k; } }
    return best;
  }
  dragger(el, lab, {
    pick: (ray) => { if (phase === 'guess') return null; stage.root.updateMatrixWorld(true); return ray.intersectObject(sun, true).length ? 'sun' : null; },
    down: () => { held = true; last = u; hint(null); },
    move: (h, ray) => {
      if (!held) return;
      const to = nearest(ray);
      // 한 번에 멀리 건너뛰면(길의 다른 쪽) 천천히 따라간다
      sunTo(last + clamp(to - last, -1.2, 1.2)); last = u;
    },
    up: () => { held = false; guide(); },
  });
  function sunTo(v) {
    u = v; place();
    let on = null;
    DAY.forEach((_, i) => { if (Math.abs(u - i) < 0.12) on = i; });
    // 지나온 점은 차례대로 모두 적는다
    while (got.size < 7 && u >= got.size - 0.12) record(got.size);
    const latest = on ?? [...got].filter((i) => i <= u + 0.12).sort((a, b) => b - a)[0];
    show(latest ?? null);
    if (got.size === 7 && phase === 'drag') finishDrag();
  }

  lab.probe = { sun: () => sun.position.clone(), path: (k) => skyPos(k) };
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    ctl.click('[data-act="again"]');
    try {
      ctl.say('하루 중 기온이 가장 높은 때는 언제일까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      await ctl.wait(1500);
      for (let i = 0; i < DAY.length; i++) {
        hint(null);
        const u0 = u;
        await ctl.tween(1200, (k) => sunTo(u0 + (i - u0) * k));
        if (phase === 'drag') ctl.say(`${DAY[i][0]}의 태양 고도, 그림자 길이, 기온을 표에 적었어요.`);
        await ctl.wait(2000);
      }
      await ctl.until(() => phase !== 'graph', 6000);
      if (phase === 'graph') {
        ctl.say('빨간 선에서 14시 30분의 점이 가장 높아요. 자동 보기가 눌러요.');
        await ctl.wait(2500);
        answer(HOT);
      }
    } finally {
      if (!held && phase === 'drag') guide();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return lab.rows || []; }, pause() {}, dispose: () => lab.dispose?.() };
}
