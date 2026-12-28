// 4-2 Ⅰ 밤하늘 관찰 「달의 모양은 날마다 어떻게 바뀔까요?」
// 밤하늘의 큰 달 아래 음력 날짜 길에서 노란 손잡이를 끌면 달의 모양이 이어서 바뀐다.
// 별표 날짜에 놓고 이름을 고르면 표에 적히고, 그날의 작은 달이 길 위에 남는다(달 일기).
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, proxy, clamp, reduced } from './lab-mag-common.js';
import { addCss, canvasTex, loadTex, TEX, nightSky, globe, mover, smooth, screenXY } from './lab-s4212-common.js';

const DAYS = [
  { d: 3, side: '오른쪽이 가늘게', name: '초승달' },
  { d: 8, side: '오른쪽 반', name: '상현달' },
  { d: 15, side: '둥글게 모두', name: '보름달' },
  { d: 22, side: '왼쪽 반', name: '하현달' },
  { d: 27, side: '왼쪽이 가늘게', name: '그믐달' },
];
const NAMES = ['초승달', '상현달', '보름달', '하현달', '그믐달'];
// 음력 날짜 → 해에서 떨어진 각(0~360). 180보다 작으면 오른쪽이 밝다.
const CURVE = [[1, 0], [3, 36], [8, 90], [15, 180], [22, 270], [27, 324], [30, 360]];
function sunDir(day) {
  let i = 1; while (i < CURVE.length - 1 && day > CURVE[i][0]) i++;
  const [a, x] = CURVE[i - 1], [b, y] = CURVE[i], e = x + (y - x) * clamp((day - a) / (b - a), 0, 1);
  const side = e <= 180 ? 1 : -1, el = e <= 180 ? e : 360 - e, t = Math.PI - (el * Math.PI) / 180;
  return [Math.sin(t) * side, 0, Math.cos(t)];
}
const X = (day) => -2.5 + ((day - 1) / 29) * 5;
const RAIL = 0.28;

export async function mountMoonPhase(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'moonphase', aria: '밤하늘의 달과 음력 날짜 길. 노란 손잡이를 좌우로 끌어 날짜를 바꾸면 달 모양이 달라져요.',
    steps: ['예상하기', '달 바꾸기', '달 이름'],
    choices: '<button type="button" class="btn" data-guess="right" aria-pressed="false">오른쪽이 밝아요</button><button type="button" class="btn" data-guess="left" aria-pressed="false">왼쪽이 밝아요</button>',
    cells: [['date', '음력 날짜'], ['side', '밝은 쪽'], ['name', '달 이름']],
    buttons: NAMES.map((n) => `<button type="button" class="btn s42-third" data-name="${n}" disabled>${n}</button>`).join(''),
    head: ['음력 날짜', '밝은 쪽', '달 이름'],
  });
  if (!lab) return {};
  const { THREE, KIT, stage, read, tip, table, step, hint } = lab;
  const [map, hm] = await Promise.all([loadTex(THREE, TEX + 'moon.webp'), loadTex(THREE, TEX + 'moon-h.webp')]);
  if (!el.isConnected) return {};
  nightSky(lab);
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(THREE, 256, 256, (g) => {
    const r = g.createRadialGradient(128, 128, 60, 128, 128, 128); r.addColorStop(0, 'rgba(255,246,214,.55)'); r.addColorStop(1, 'rgba(255,246,214,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  }), transparent: true, depthWrite: false, toneMapped: false }));
  halo.position.set(0, 2.55, -0.4); halo.scale.set(3.9, 3.9, 1); halo.userData.noFrame = true; world.add(halo);
  const moon = globe(THREE, 1.33, map, { hm, bump: 4.2, sun: sunDir(1), gain: 1.14, dark: 0.03 });
  moon.position.set(0, 2.55, 0); world.add(moon);

  // 날짜 길
  const gold = new THREE.MeshBasicMaterial({ color: 0xffc94a, toneMapped: false }), dim = new THREE.MeshBasicMaterial({ color: 0x8595c4, toneMapped: false });
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 5.1, 16), dim); rail.rotation.z = Math.PI / 2; rail.position.set(0, RAIL, -0.05); world.add(rail);
  for (let d = 1; d <= 30; d++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), dim); m.position.set(X(d), RAIL, 0); world.add(m); }
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.055 : 0.13; star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const starGeo = new THREE.ShapeGeometry(star);
  for (const t of DAYS) {
    const m = new THREE.Mesh(starGeo, gold); m.position.set(X(t.d), RAIL, 0.06); world.add(m);
    const l = KIT.label(`${t.d}일`, { size: 0.28 }); l.position.set(X(t.d), RAIL - 0.42, 0); world.add(l);
  }
  const knob = new THREE.Group(); world.add(knob);
  knob.add(new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 16, 40), gold));
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.09, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); knob.add(core);
  const grab = proxy(THREE, knob, 0.9, 0.9, 0.6);
  const railGrab = proxy(THREE, world, 5.5, 0.55, 0.3, 0, RAIL, 0);

  let guess = null, day = 1, at = null, rows = [], miss = 0;
  const done = new Map(), minis = [];   // 길 위에 남긴 작은 달
  const btns = [...el.querySelectorAll('[data-name]')];
  const enable = (on) => btns.forEach((b) => { b.disabled = !on; });
  const press = () => el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.guess === guess)));

  function setDay(d) {
    day = clamp(d, 1, 30);
    knob.position.set(X(day), RAIL, 0.08);
    moon.material.uniforms.L.value.set(...sunDir(day));
    moon.material.uniforms.bump.value = Math.abs(day - 15) < 3 ? 2 : 4.2;
    halo.material.opacity = 0.2 + 0.8 * (1 - Math.abs(day - 15.5) / 14.5);
    read('date', `${Math.round(day)}일`);
    const rec = done.get(Math.round(day));
    read('side', rec ? rec[1] : '?'); read('name', rec ? rec[2] : '?');
  }
  function glide(to, then) {
    const from = day;
    move.add(0.25, (u) => setDay(from + (to - from) * smooth(u)), then);
  }
  const nextDay = () => (done.has(8) ? DAYS.find((t) => !done.has(t.d)) : DAYS[1]);
  function guide() {
    const t = nextDay(); at = null; enable(false); step(1);
    if (!t) return;
    el.dataset.state = 'go';
    hint({ from: () => knob, to: () => new THREE.Vector3(X(t.d), RAIL, 0), label: `${t.d}일로 끌어요`, far: 0.9 });
  }
  function arrive() {
    const t = DAYS.find((x) => Math.abs(x.d - day) <= 1.2);
    if (!t) { tip('별표(★)가 있는 날짜에 손잡이를 놓아 보세요.'); guide(); return; }
    glide(t.d, () => {
      at = t; hint(null); miss = 0;
      if (done.has(t.d)) { tip(`음력 ${t.d}일은 ${t.name}이에요. 다른 별표 날짜로 옮겨요.`); guide(); return; }
      step(2); enable(true); el.dataset.state = 'name';
      tip(`음력 ${t.d}일 달이에요. 어느 쪽이 얼마나 밝은지 보고 이름을 골라요.`);
    });
  }
  function record(name) {
    const t = at; if (!t) return;
    if (name !== t.name) {
      miss++;
      tip(miss < 2 ? '아니에요. 밝은 쪽이 어디인지, 얼마나 밝은지 다시 봐요.' : '힌트! 가늘면 초승달·그믐달, 반쪽이면 상현달·하현달이에요. 앞은 오른쪽, 뒤는 왼쪽이 밝아요.');
      return;
    }
    const first = t.d === 8 && !done.has(8);
    done.set(t.d, [`${t.d}일`, t.side, t.name]);
    rows = DAYS.filter((x) => done.has(x.d)).map((x) => done.get(x.d)); table(rows); opts.onRecord?.(rows);
    read('side', t.side); read('name', t.name);
    const small = globe(THREE, 0.19, map, { sun: sunDir(t.d), gain: 1.2, dark: 0.04 });
    small.position.set(X(t.d), RAIL + 0.45, 0); world.add(small); minis.push(small);
    move.add(0.35, (u) => small.scale.setScalar(0.2 + 0.8 * smooth(u)));
    const said = first && guess !== 'skip' ? (guess === 'right' ? '내 예상이 맞았어요! ' : '예상과 달리 오른쪽이 밝아요. ') : '';   // 'skip': 자동 모드에서 예상을 안 누름
    at = null; enable(false);
    if (done.size === DAYS.length) {
      step(3); hint(null); el.dataset.state = 'all';
      tip('달은 오른쪽부터 차올라 보름달이 되고, 다시 오른쪽부터 줄어요. 약 30일마다 되풀이돼요.');
    } else { tip(`${said}${t.name}, 맞아요! 다음 별표 날짜로 옮겨요.`); guide(); }
  }

  dragger(el, lab, {
    pick: (ray) => (ray.intersectObject(grab).length || ray.intersectObject(railGrab).length ? {} : null),
    down: (h) => {
      if (!guess) { tip('먼저 예상을 하나 골라요.'); el.querySelectorAll('[data-guess]').forEach((b) => b.classList.add('mg-need')); h.locked = true; return; }
      move.clear(); hint(null); at = null; enable(false);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, 0.08); if (!p) return;
      setDay(1 + ((p.x + 2.5) / 5) * 29); h.moved = true; step(1);
      tip('달 모양이 바뀌어요. 별표(★) 날짜에서 손을 떼요.');
    },
    up: (h) => { if (!h.locked) arrive(); },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) {
      guess = b.dataset.guess; press(); el.querySelectorAll('.mg-need').forEach((x) => x.classList.remove('mg-need'));
      tip('노란 손잡이를 손가락으로 끌어 음력 8일로 옮겨요.'); guide();
    } else if (b.dataset.name) record(b.dataset.name);
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => move.tick(Math.min(raw ?? dt, 0.1));
  stage.setView({ theta: 0, phi: Math.PI / 2, target: new THREE.Vector3(0, 1.9, 0), frame: [[-2.75, -0.35, 0], [2.75, 3.95, 0]] });
  setDay(1); read('date', '?'); el.dataset.state = 'guess';
  tip('음력 8일 밤, 달은 어느 쪽이 밝게 보일까요?');
  // 자동 모드: 달 일기를 비우고, 별표 날짜로 차례로 옮겨 이름을 보여 주며 적는다. 이름 단추는 먼저 눌러 볼 수 있게 잠깐 기다린다.
  const runner = autoRun(el, {
    say: tip, keep: '[data-guess], [data-pred], [data-name]',
    script: async ({ say, wait, tween, until, click }) => {
      move.clear(); done.clear(); minis.splice(0).forEach((m) => { m.removeFromParent(); m.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); });
      rows = []; table(rows); guess = null; press(); at = null; enable(false); miss = 0; hint(null); step(0);
      setDay(1); read('date', '?'); el.dataset.state = 'guess';
      say('음력 8일 밤, 달은 어느 쪽이 밝게 보일까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; press(); guide(); }
      while (done.size < DAYS.length) {
        const t = nextDay(), from = day;
        move.clear(); hint(null); at = null; enable(false); step(1);
        say(`음력 ${t.d}일로 손잡이를 옮겨요. 달 모양이 바뀌어요.`);
        await tween(1500, (u) => setDay(from + (t.d - from) * u));
        arrive();
        await until(() => at === t || done.has(t.d), 6e5);
        say(`음력 ${t.d}일 달이에요. 이름은 무엇일까요?`);
        await until(() => done.has(t.d), 2500);
        if (!done.has(t.d)) click(`[data-name="${t.name}"]`);
        if (done.size < DAYS.length) { hint(null); say(`음력 ${t.d}일 달은 ${t.name}이에요.`); }
        await wait(2000);
      }
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, d) => screenXY(lab, what === 'knob' ? knob : new THREE.Vector3(X(d), RAIL, 0)),
  };
}
