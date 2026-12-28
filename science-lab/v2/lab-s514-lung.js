// 5-1 4단원 「숨 쉬는 폐 모형」 — 페트병(가슴), 빨대(기관·기관지), 작은 풍선(폐), 고무막(가로막).
// 고무막의 매듭을 잡고 아래로 당기고 위로 밀어 풍선과 공기의 움직임을 본다. 병에 틈을 내고도 당겨 본다.
import { autoRun } from './auto-run.js';
import { dragger, onWall, shadows, proxy, clamp } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const Y = 1.3, UP = 0.42, DOWN = -0.8, REST = 0.05;
const PARTS = [['film', '고무막', '가로막'], ['balloon', '작은 풍선', '폐'], ['straw', '빨대', '기관과 기관지'], ['bottle', '페트병', '갈비뼈로 둘러싸인 가슴']];

export async function mountLungBottle(el, opts = {}) {
  const lab = await open321(el, {
    name: 'lung-bottle', aria: '페트병 속 풍선 두 개와 병 아래의 고무막. 고무막의 매듭을 잡고 아래위로 움직여요.',
    steps: ['예상하기', '당기고 밀기', '우리 몸과 잇기'],
    choices: choice('big', '커져요') + choice('small', '작아져요') + choice('same', '그대로예요'),
    cells: [['balloon', '풍선의 크기'], ['air', '공기의 움직임']],
    buttons: `<button type="button" class="btn" data-act="gap" hidden>병에 틈 내기</button><button type="button" class="btn" data-act="m-ribs" hidden>갈비뼈</button><button type="button" class="btn" data-act="m-dia" hidden>가로막</button><button type="button" class="btn" data-act="m-lung" hidden>폐</button>${AGAIN}`,
    head: ['', '풍선', '공기', '우리 몸'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const B = await import('../tools/textbook-3d/parts-s51-u04.js');
  if (!el.isConnected) return {};
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const world = new THREE.Group(); stage.root.add(world);
  B.petBottle(world, { y: Y });
  // Y자 빨대와 고무찰흙 마개
  const straw = P.paint(0xf3bd3a);
  B.pipe(world, [[0, Y + 4.55, 0], [0, Y + 2.4, 0]], 0.13, straw, { ends: false });
  for (const s of [-1, 1]) {
    B.pipe(world, [[0, Y + 2.55, 0], [s * 0.25, Y + 2.3, 0], [s * 0.56, Y + 2.02, 0]], 0.11, straw, { ends: false });
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.04, 8, 24), P.paint(0x2a3646)); t.position.set(s * 0.55, Y + 2.03, 0); t.rotation.set(Math.PI / 2, 0, -s * 0.75); world.add(t);
  }
  const clayTop = new THREE.Mesh(new THREE.SphereGeometry(0.4, 28, 16), P.matte(0x8fbf6a)); clayTop.scale.set(1, 0.36, 1); clayTop.position.y = Y + 4.12; world.add(clayTop);
  // 풍선: 끝이 빨대에 묶인 물방울 모양
  const drop = new THREE.LatheGeometry(Array.from({ length: 30 }, (_, i) => { const t = i / 29; return new THREE.Vector2(Math.max(0.001, Math.sin(Math.PI * t) ** 0.8 * (0.62 + 0.38 * (1 - t))) + (t > 0.93 ? 0.09 * (t - 0.93) / 0.07 : 0), t); }), 36);
  const skin = new THREE.MeshPhysicalMaterial({ color: 0xe9615c, roughness: 0.25, clearcoat: 1, transparent: true, opacity: 0.93, side: THREE.DoubleSide });
  const balloons = [-1, 1].map((s) => { const m = new THREE.Mesh(drop, skin); world.add(m); return { m, s }; });
  // 고무막
  const rubber = new THREE.MeshPhysicalMaterial({ color: 0xe8792f, roughness: 0.35, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
  const film = new THREE.Mesh(new THREE.BufferGeometry(), rubber); film.renderOrder = 4; world.add(film);
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.47, 0.065, 10, 64), P.paint(0x2a3646)); band.rotation.x = Math.PI / 2; band.position.y = Y + 0.12; world.add(band);
  const knot = new THREE.Group(); world.add(knot);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 18), P.paint(0xc25a1a)); knot.add(ball);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 0.3, 16), ball.material); neck.position.y = 0.24; knot.add(neck);
  proxy(THREE, knot, 1.8, 0.95, 1.8, 0, -0.1, 0.3);
  // 병에 낸 틈
  const gapHole = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshBasicMaterial({ color: 0x1b2340, toneMapped: false, depthTest: false, transparent: true }));
  gapHole.position.set(1.02, Y + 1.0, 1.04); gapHole.rotation.y = 0.78; gapHole.renderOrder = 8; gapHole.visible = false; world.add(gapHole);
  // 공기 알갱이
  const airMat = new THREE.MeshBasicMaterial({ color: 0x2f8fe0, transparent: true, opacity: 0.9, toneMapped: false, depthTest: false });
  const puffs = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 12), airMat); m.visible = false; m.renderOrder = 9; m.userData.noShadow = true; world.add(m); return { m, i }; });
  const flowName = plate(lab, world, '공기가 들어와요', 2.1, 0.46, { x: 1.45, y: Y + 4.7, z: 0.2, rx: 0 });
  const bodyNames = {
    bottle: plate(lab, world, '가슴(갈비뼈)', 1.75, 0.44, { x: -1.42, y: Y + 3.25, z: 1.2, rx: 0, bg: '#243184', color: '#ffffff', line: '#ffffff' }),
    straw: plate(lab, world, '기관·기관지', 1.75, 0.44, { x: -1.3, y: Y + 4.45, z: 0.3, rx: 0, bg: '#243184', color: '#ffffff', line: '#ffffff' }),
    balloon: plate(lab, world, '폐', 0.7, 0.44, { x: 0, y: Y + 1.4, z: 1.5, rx: 0, bg: '#243184', color: '#ffffff', line: '#ffffff' }),
    film: plate(lab, world, '가로막', 1.1, 0.44, { x: -1.55, y: Y - 0.4, z: 1.3, rx: 0, bg: '#243184', color: '#ffffff', line: '#ffffff' }),
  };
  Object.values(bodyNames).forEach((m) => { m.material.depthTest = false; m.renderOrder = 12; });
  flowName.material.depthTest = false; flowName.renderOrder = 12;
  world.traverse((o) => { if (o.isMesh && !o.userData.noShadow) o.castShadow = false; });
  stage.setView({ theta: 0, phi: 1.47, frame: [[-2.3, Y - 1.3, -0.6], [2.45, Y + 5.3, 0.6]] });

  let d = REST, phase = 'guess', guess = null, gap = false, held = null, rows = [], flow = 0, flowT = 0, moved = 0;
  const btn = (a) => el.querySelector(`[data-act="${a}"]`);
  const size = () => { const u = (REST - d) / (REST - DOWN); return gap ? 0.62 + 0.05 * clamp(u, -1, 1) : 0.66 + (u > 0 ? 0.56 * u : 0.26 * u * ((REST - DOWN) / (UP - REST))); };
  let lastShape = null;
  function pose() {
    const k = size();
    for (const { m, s } of balloons) { const w = 0.42 * k ** 1.5 + 0.02, h = 1.45 * k ** 0.8; m.position.set(s * (0.55 + w * 0.45), Y + 2.04 - h, 0); m.scale.set(w, h, w); m.rotation.z = s * 0.1 * k; }
    if (lastShape !== d) {
      lastShape = d;
      film.geometry.dispose();
      film.geometry = new THREE.LatheGeometry([[0.001, d], [0.5, d * 0.9], [1.0, d * 0.58], [1.44, 0.02], [1.5, 0.15]].map(([r, y]) => new THREE.Vector2(r, Y + y)), 64);
    }
    knot.position.set(0, Y + d - 0.34, 0);
    el.dataset.d = d.toFixed(2);
  }
  const words = () => {
    if (phase === 'guess') return ['?', '?'];
    const k = size();
    const s = k > 0.95 ? '커졌어요' : k < 0.55 ? '작아졌어요' : '보통이에요';
    const a = flow < 0 ? (gap ? '틈으로 들어와요' : '빨대로 들어와요') : flow > 0 ? (gap ? '틈으로 나가요' : '빨대로 나가요') : '멈췄어요';
    return [gap && d < -0.4 ? '거의 안 커져요' : s, a];
  };
  const say = () => { const [s, a] = words(); read('balloon', s); read('air', a); };
  const report = () => { lab.rows = rows; table(rows); if (rows.length) opts.onRecord?.(rows); el.dataset.rows = String(rows.length); };
  const push = (row) => { if (rows.some((r) => r[0] === row[0])) return false; rows.push(row); const order = ['아래로 당길 때', '위로 밀 때', '틈을 내고 당길 때']; rows.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])); report(); return true; };
  const setPhase = (p) => {
    phase = p; el.dataset.state = p;
    btn('gap').hidden = !(p === 'gap' || p === 'gapped');
    for (const a of ['m-ribs', 'm-dia', 'm-lung']) btn(a).hidden = p !== 'match';
    guide();
  };
  function guide() {
    hint(null);
    const at = () => knot.position.clone().add(V(0, 0, 0.3));
    if (phase === 'pull') hint({ from: at, to: () => V(0, Y + DOWN - 0.3, 0.3), label: '잡고 아래로 당겨요', far: 0.95 });
    else if (phase === 'push') hint({ from: at, to: () => V(0, Y + UP, 0.3), label: '이제 위로 밀어요', far: 0.95 });
    else if (phase === 'gapped') hint({ from: at, to: () => V(0, Y + DOWN - 0.3, 0.3), label: '다시 당겨 봐요', far: 0.95 });
  }
  function check() {
    if (phase === 'pull' && d <= -0.6) {
      push(['아래로 당길 때', '커져요', '들어와요', '숨 들이쉴 때']);
      tip(`풍선이 커지고 공기가 빨대로 들어와요. ${guess === 'skip' ? '' : guess === 'big' ? '예상이 맞았어요!' : '예상과 달랐네요.'} 이제 위로 밀어요.`);
      setPhase('push');
    } else if (phase === 'push' && d >= 0.3) {
      push(['위로 밀 때', '작아져요', '나가요', '숨 내쉴 때']);
      tip('풍선이 작아지고 공기가 나가요. 이번에는 병에 틈을 내 봐요.');
      setPhase('gap'); need(el, '[data-act="gap"]');
    } else if (phase === 'gapped' && d <= -0.6) {
      push(['틈을 내고 당길 때', '거의 안 커져요', '틈으로 들어와요', '-']);
      step(2); setPhase('match');
      tip('틈이 있으면 공기가 틈으로 들어와 풍선이 안 커져요. 고무막은 우리 몸의 무엇과 같을까요?');
    }
  }
  function setD(next) {
    const step_ = next - d; d = next;
    if (Math.abs(step_) > 0.004) { flow = step_ < 0 ? -1 : 1; flowT = 1.1; moved += Math.abs(step_); }
    pose(); say(); check();
  }
  lab.frames.add((dt, t) => {
    if (flowT > 0) { flowT -= dt; if (flowT <= 0) { flow = 0; say(); } }
    const on = flow !== 0;
    puffs.forEach(({ m, i }) => {
      m.visible = on;
      if (!on) return;
      const f = ((t * 1.4 + i / puffs.length) % 1), u = flow < 0 ? f : 1 - f;
      m.rotation.set(flow < 0 ? Math.PI : 0, 0, 0);
      if (gap) { m.position.set(2.1 - u * 1.05 + Math.sin(i) * 0.1, Y + 1.0 + ((i % 3) - 1) * 0.14, 1.25); m.rotation.set(0, 0, flow < 0 ? Math.PI / 2 : -Math.PI / 2); }
      else m.position.set(((i % 2) - 0.5) * 0.14, Y + 5.35 - u * 0.75, 0.15);
    });
    flowName.visible = on && !gap && phase !== 'guess';
    flowName.userData.say(flow < 0 ? '공기가 들어와요' : '공기가 나가요');
  });
  const MATCH = { 'm-dia': true, 'm-ribs': false, 'm-lung': false };
  function match(act) {
    if (phase !== 'match') return;
    if (!MATCH[act]) return tip(act === 'm-lung' ? '폐와 같은 것은 작은 풍선이에요. 고무막은 아래에서 오르내려요.' : '갈비뼈로 둘러싸인 가슴은 페트병이에요. 고무막은 아래에서 오르내려요.');
    setPhase('done'); Object.values(bodyNames).forEach((m) => { m.visible = true; });
    tip('고무막은 가로막이에요. 가로막이 내려가고 갈비뼈가 올라가면 가슴속이 넓어져 공기가 들어와요.');
    return undefined;
  }
  function toggleGap() {
    if (phase !== 'gap' && phase !== 'gapped') return;
    need(el, null); lab.show();
    const open = !gap;
    const from = d; lab.tween(0.4, (u) => { d = from + (REST - from) * u; pose(); });
    gap = open; gapHole.visible = open; btn('gap').textContent = open ? '틈 막기' : '병에 틈 내기';
    setPhase(open ? 'gapped' : 'gap'); pose(); say();
    tip(open ? '병에 구멍이 생겼어요. 고무막을 다시 아래로 당겨요.' : '틈을 막았어요. 틈을 다시 내고 당겨 봐요.');
  }

  let grab = null;
  dragger(el, lab, {
    pick: (ray) => {
      if (phase === 'guess') return null;
      stage.root.updateMatrixWorld(true);
      return ray.intersectObject(knot.children.find((m) => !m.visible), false)[0] || ray.intersectObject(film, false)[0] ? 'knot' : null;
    },
    down: (h, ray) => { held = true; hint(null); lab.clear(); const p = onWall(THREE, ray, 0.6); grab = { y: p ? p.y : Y + d, d }; },
    move: (h, ray) => { if (!held) return; const p = onWall(THREE, ray, 0.6); if (p) setD(clamp(grab.d + (p.y - grab.y) * 1.1, DOWN, UP)); },
    up: () => { held = false; guide(); },
  });

  const choose = (k) => {
    if (phase !== 'guess' && !(phase === 'pull' && rows.length === 0)) return;
    guess = k; step(1); setPhase('pull'); say(); tip('고무막 가운데 매듭을 잡고 아래로 당겨요.');
  };
  onChoose(lab, el, { guess: choose, again: () => reset(), more: { gap: toggleGap, 'm-ribs': () => match('m-ribs'), 'm-dia': () => match('m-dia'), 'm-lung': () => match('m-lung') } });
  function reset() {
    lab.clear(); d = REST; guess = null; gap = false; held = false; rows = []; flow = 0; flowT = 0; moved = 0;
    gapHole.visible = false; btn('gap').textContent = '병에 틈 내기'; flowName.visible = false;
    Object.values(bodyNames).forEach((m) => { m.visible = false; });
    el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed'));
    need(el, null); step(0); setPhase('guess'); report(); pose(); say();
    tip('고무막을 아래로 당기면 병 속 풍선은 어떻게 될까요?');
  }
  reset();

  // 자동 모드: 고무막을 당기고 밀고, 병에 틈을 낸 뒤 다시 당긴다.
  const auto = autoRun(el, {
    say: tip, keep: '[data-guess], [data-act^="m-"]',   // 우리 몸과 잇는 답은 아이가 눌러도 멈추지 않는다
    script: async ({ say: talk, wait, tween, until, click }) => {
      if (guess === 'skip' || rows.length || gap || d !== REST) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      const pull = async (to) => { hint(null); lab.clear(); const from = d; await tween(2200, (u) => setD(from + (to - from) * u)); hint(null); };
      talk('고무막의 매듭을 아래로 당겨요.');
      await wait(1200);
      await pull(DOWN);
      if (guess === 'skip') talk('풍선이 커지고 공기가 빨대로 들어와요.');
      await wait(2800);
      talk('이번에는 위로 밀어요.');
      await pull(UP);
      talk('풍선이 작아지고 공기가 나가요.');
      await wait(2800);
      click('[data-act="gap"]');
      await wait(1500);
      talk('병에 구멍을 냈어요. 고무막을 다시 아래로 당겨요.');
      await wait(1200);
      await pull(DOWN);
      talk('틈이 있으면 공기가 틈으로 들어와 풍선이 안 커져요.');
      await wait(3000);
      // 우리 몸의 무엇과 같은지는 아이가 고를 틈을 준다
      talk('고무막은 우리 몸의 무엇과 같을까요? 눌러 봐요.');
      await until(() => phase === 'done', 5000);
      if (phase !== 'done') click('[data-act="m-dia"]');
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    rows,
    at: (what) => lab.screenOf(what === 'knot' ? knot.position.clone().add(V(0, 0, 0.2)) : V(0, Y + (what === 'down' ? DOWN - 0.45 : what === 'up' ? UP + 0.25 : REST), 0.2)),
    pause() {},
    dispose: lab.dispose,
  };
}
