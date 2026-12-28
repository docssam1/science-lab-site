// 4-2 Ⅱ 생물과 환경 「먹이 관계를 모형으로 나타내면 어떤 모양일까요?」
// 게시판에 꽂은 생물 사진 카드를, 먹히는 생물에서 먹는 생물로 손가락으로 끌어 실로 잇는다.
// 다 이으면 카드 하나를 빼 보고, 먹이를 잃는 생물을 찾아 표에 적는다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, shadows, proxy, clamp, reduced } from './lab-mag-common.js';
import { addCss, canvasTex, loadImg, PHOTO, fontReady, photoCard, mover, smooth, screenXY } from './lab-s4212-common.js';

const LIVING = [
  { id: 'rice', name: '벼', eats: [] },
  { id: 'foxtail', name: '강아지풀', eats: [] },
  { id: 'hopper', name: '메뚜기', eats: ['rice', 'foxtail'] },
  { id: 'sparrow', name: '참새', eats: ['rice', 'foxtail', 'hopper'] },
  { id: 'frog', name: '개구리', eats: ['hopper'] },
  { id: 'kestrel', name: '황조롱이', eats: ['sparrow', 'frog'] },
];
const BY = Object.fromEntries(LIVING.map((c) => [c.id, c]));
// 먹히는 생물 → 먹는 생물
const EDGES = LIVING.flatMap((c) => c.eats.map((f) => [f, c.id]));
const TALL = { rice: [-1.42, 0.9], foxtail: [1.42, 0.9], hopper: [-1.42, 3.15], sparrow: [1.42, 3.15], frog: [-1.42, 5.4], kestrel: [1.42, 5.4] };
const WIDE = { rice: [-3.0, 3.35], foxtail: [-3.0, 1.0], hopper: [0, 3.35], sparrow: [0, 1.0], frog: [3.0, 3.35], kestrel: [3.0, 1.0] };
const CW = 1.34, CH = 1.5;
const josa = (w, a, b) => ((w.charCodeAt(w.length - 1) - 0xac00) % 28 ? w + a : w + b);

export async function mountFoodWeb(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'foodweb', aria: '게시판에 꽂은 벼, 강아지풀, 메뚜기, 참새, 개구리, 황조롱이 카드. 먹히는 생물에서 먹는 생물로 끌어 실을 이어요.',
    steps: ['예상하기', '실 잇기', '카드 빼기'],
    choices: '<button type="button" class="btn" data-guess="line" aria-pressed="false">한 줄 모양</button><button type="button" class="btn" data-guess="net" aria-pressed="false">그물 모양</button>',
    cells: [['count', '이은 실'], ['card', '고른 카드'], ['out', '뺀 카드']],
    buttons: '<button type="button" class="btn" data-act="rest" disabled>나머지 실 잇기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['뺀 생물', '먹이를 잃는 생물', '남은 먹이'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [imgs] = await Promise.all([Promise.all(LIVING.map((c) => loadImg(`${PHOTO}ph-${c.id}.jpg`))), fontReady('벼강아지풀메뚜기참새개구리황조롱이')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);

  // 게시판
  const cork = canvasTex(THREE, 512, 512, (g, w, h) => {
    g.fillStyle = '#cf9f66'; g.fillRect(0, 0, w, h);
    let s = 3; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 5200; i++) { g.fillStyle = ['rgba(120,78,40,.38)', 'rgba(240,206,160,.45)', 'rgba(150,100,55,.3)'][i % 3]; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 3.4, 1 + rnd() * 2.2, rnd() * 3, 0, 7); g.fill(); }
  });
  const board = new THREE.Group(); world.add(board);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.16), new THREE.MeshStandardMaterial({ map: cork, roughness: 0.95 })); panel.position.z = -0.17; panel.receiveShadow = true; board.add(panel);
  const wood = P.matte(0x8a5a32, { roughness: 0.6 });
  const rails = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.3), wood); m.position.z = -0.12; m.castShadow = true; m.receiveShadow = true; board.add(m); return m; });
  function frameBoard(w, h, cy) {
    panel.scale.set(w, h, 1); panel.position.set(0, cy, -0.17);
    const t = 0.2;
    [[0, cy + h / 2 + t / 2, w + t * 2, t], [0, cy - h / 2 - t / 2, w + t * 2, t], [-w / 2 - t / 2, cy, t, h], [w / 2 + t / 2, cy, t, h]].forEach(([x, y, sw, sh], i) => { rails[i].position.set(x, y, -0.12); rails[i].scale.set(sw, sh, 1); });
  }

  const cards = LIVING.map((c, i) => {
    const g = photoCard(lab, world, imgs[i], c.name, { w: CW, h: CH });
    const pin = new THREE.Group(); pin.position.set(0, CH / 2 - 0.1, 0.09); g.add(pin);
    pin.add(new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), P.paint(0xd23c32)));
    const grab = proxy(THREE, g, CW + 0.1, CH + 0.1, 0.3);
    return { ...c, g, grab, home: new THREE.Vector3(), out: false };
  });
  const card = (id) => cards.find((c) => c.id === id);

  // 실과 화살표
  const yarn = () => new THREE.MeshStandardMaterial({ color: 0xc2352b, roughness: 0.75, emissive: 0x3a0806, transparent: true });
  const strings = [];
  function curveOf(a, b) {
    const d = b.clone().sub(a), len = d.length(); d.normalize();
    // 카드 가장자리까지만
    const cut = (v) => Math.min((CW / 2 + 0.05) / Math.max(1e-3, Math.abs(v.x)), (CH / 2 + 0.05) / Math.max(1e-3, Math.abs(v.y)));
    const t = Math.min(cut(d), len * 0.45);
    const p = a.clone().addScaledVector(d, t), q = b.clone().addScaledVector(d, -t);
    const mid = p.clone().add(q).multiplyScalar(0.5); mid.z = 0.3;
    p.z = 0.08; q.z = 0.12;
    return new THREE.QuadraticBezierCurve3(p, mid, q);
  }
  function drawString(group, curve) {
    group.children.slice().forEach((o) => { o.geometry.dispose(); group.remove(o); });
    const mat = group.userData.mat;
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.035, 8), mat); tube.castShadow = true; group.add(tube);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.27, 20), mat), tan = curve.getTangentAt(1);
    head.position.copy(curve.getPointAt(1)).addScaledVector(tan, -0.11); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan); head.castShadow = true; group.add(head);
  }
  function makeString() { const g = new THREE.Group(); g.userData.mat = yarn(); g.userData.noFrame = true; world.add(g); return g; }
  const temp = makeString(); temp.visible = false;
  function addString(from, to, grow = true) {
    const g = makeString(); strings.push({ from, to, g });
    const a = card(from).home, b = card(to).home, curve = curveOf(a, b);
    if (grow) move.add(0.3, (u) => drawString(g, new THREE.QuadraticBezierCurve3(curve.v0, curve.v0.clone().lerp(curve.v1, smooth(u)), curve.v0.clone().lerp(curve.v2, Math.max(0.06, smooth(u))))), () => drawString(g, curve));
    else drawString(g, curve);
  }
  const has = (a, b) => strings.some((s) => s.from === a && s.to === b);

  let wide = null, guess = null, phase = 'guess', removed = null, second = null, rows = [], told = false;
  const done = new Map();
  const restBtn = el.querySelector('[data-act="rest"]'), task = el.querySelector('.mg-task'), choices = el.querySelector('.mg-choices');
  const firstChoices = choices.innerHTML;
  const count = () => read('count', `${strings.length}/${EDGES.length}`);

  function layout() {
    const c = lab.canvas, next = c.clientWidth >= c.clientHeight * 1.05;
    if (next === wide) return;
    wide = next; move.clear();
    const at = wide ? WIDE : TALL;
    for (const c2 of cards) { c2.home.set(at[c2.id][0], at[c2.id][1], 0); if (!c2.out) { c2.g.position.copy(c2.home); c2.g.rotation.set(0, 0, 0); } }
    if (wide) frameBoard(8.0, 4.4, 2.18); else frameBoard(4.55, 6.4, 3.15);
    cards.filter((c2) => c2.out).forEach((c2) => { c2.g.position.copy(outAt()); });
    for (const s of strings) drawString(s.g, curveOf(card(s.from).home, card(s.to).home));
    stage.setView({ theta: 0, phi: Math.PI / 2, frame: wide ? [[-4.2, -1.45, 0], [4.2, 4.6, 0]] : [[-2.48, -1.55, 0], [2.48, 6.55, 0]] });
  }
  const outAt = () => new THREE.Vector3(0, wide ? -0.75 : -0.85, 0.35);
  const eatsText = (c) => (c.eats.length ? `${josa(c.name, '은', '는')} ${josa(c.eats.map((f) => BY[f].name).join(', '), '을', '를')} 먹어요.` : `${josa(c.name, '은', '는')} 햇빛을 받아 스스로 양분을 만들어요.`);
  function nextHint() {
    const e = EDGES.find(([a, b]) => !has(a, b));
    if (e) hint({ from: () => card(e[0]).g, to: () => card(e[1]).g, label: '먹는 쪽으로 끌어요', far: 0.85 }); else hint(null);
  }
  function startStrings() {
    phase = 'string'; step(1); el.dataset.state = 'string'; count(); nextHint();
    tip('먹히는 생물에서 먹는 생물로 끌어 실을 이어요. 카드를 누르면 무엇을 먹는지 알려 줘요.');
  }
  function connected() {
    phase = 'ask'; hint(null); restBtn.disabled = true; restBtn.classList.remove('mg-need'); el.dataset.state = 'ask';
    step(2); task.dataset.step = '0';
    choices.classList.add('s42-three');
    choices.innerHTML = '<button type="button" class="btn" data-second="frog">개구리만</button><button type="button" class="btn" data-second="both">참새와 개구리</button><button type="button" class="btn" data-second="none">아무도 없어요</button>';
    tip(`실이 ${guess === 'net' ? '예상대로 ' : ''}그물 모양이 됐어요! 메뚜기를 빼면 먹이가 줄어드는 생물은 누구일까요?`);
  }
  function addEdge(a, b) {
    addString(a, b); count();
    if (strings.length >= 3 && strings.length < EDGES.length) restBtn.disabled = false;
    if (strings.length === EDGES.length) connected();
    else { tip(`맞아요! ${josa(BY[b].name, '은', '는')} ${josa(BY[a].name, '을', '를')} 먹어요. 남은 실 ${EDGES.length - strings.length}개`); nextHint(); }
  }
  // id를 빼면 먹이를 잃는 생물과 남은 먹이
  function hungry(id) {
    const list = cards.filter((c) => c.eats.includes(id));
    return { list, left: list.map((c) => ({ c, rest: c.eats.filter((f) => f !== id) })) };
  }
  function takeOut(c) {
    removed = c; c.out = true; phase = 'out'; hint(null);
    const from = c.g.position.clone(), to = outAt();
    move.add(0.45, (u) => { const k = smooth(u); c.g.position.lerpVectors(from, to, k); c.g.rotation.z = -0.12 * k; });
    for (const s of strings.filter((x) => x.from === c.id || x.to === c.id)) move.add(0.6, (u) => { s.g.position.y = -0.5 * u * u; s.g.userData.mat.opacity = 1 - u; }, () => { s.g.visible = false; });
    const { left } = hungry(c.id);
    for (const h of left) h.c && card(h.c.id).g.userData.glow(h.rest.length ? 0xf0a020 : 0xd23c32);
    const who = left.length ? left.map((h) => h.c.name).join(', ') : '없어요';
    const rest = left.length ? left.map((h) => `${h.c.name}: ${h.rest.length ? h.rest.map((f) => BY[f].name).join('·') : '없어요'}`).join(' / ') : '-';
    done.set(c.id, [c.name, who, rest]); rows = [...done.values()]; table(rows); opts.onRecord?.(rows);
    read('out', c.name); step(3); el.dataset.state = 'out';
    restBtn.textContent = '카드 다시 꽂기'; restBtn.disabled = false; restBtn.classList.add('mg-need');
    if (c.id === 'hopper') {
      const hit = second === 'both';
      tip(`참새와 개구리의 먹이가 줄어요${hit ? ', 예상이 맞았어요' : ''}! 참새는 벼·강아지풀이 남지만 개구리는 먹이가 없어져요.`);
      told = true;
    } else if (!left.length) tip(`${josa(c.name, '을', '를')} 먹는 생물은 여기에 없어요. 다시 꽂고 다른 카드도 빼 봐요.`);
    else tip(left.map((h) => (h.rest.length ? `${josa(h.c.name, '은', '는')} 다른 먹이가 있어요.` : `${josa(h.c.name, '은', '는')} 먹이가 없어져요.`)).join(' '));
  }
  function putBack() {
    const c = removed; if (!c) return;
    removed = null; c.out = false; phase = 'free'; el.dataset.state = 'free';
    const from = c.g.position.clone();
    move.add(0.4, (u) => { const k = smooth(u); c.g.position.lerpVectors(from, c.home, k); c.g.rotation.z = -0.12 * (1 - k); });
    for (const s of strings) { s.g.visible = true; s.g.position.y = 0; s.g.userData.mat.opacity = 1; }
    cards.forEach((x) => x.g.userData.glow(null));
    restBtn.textContent = '나머지 실 잇기'; restBtn.disabled = true; restBtn.classList.remove('mg-need');
    read('out', '?'); step(2);
    tip('이번에는 다른 카드를 아래로 끌어 빼 봐요. 먹이가 여러 가지인 생물은 어떨까요?');
  }
  function reset() {
    move.clear();
    for (const s of strings) { s.g.removeFromParent(); } strings.length = 0;
    cards.forEach((c) => { c.out = false; c.g.position.copy(c.home); c.g.rotation.set(0, 0, 0); c.g.userData.glow(null); });
    temp.visible = false; guess = null; second = null; removed = null; told = false; phase = 'guess'; done.clear(); rows = []; table(rows);
    choices.innerHTML = firstChoices; choices.classList.remove('s42-three');
    restBtn.textContent = '나머지 실 잇기'; restBtn.disabled = true; restBtn.classList.remove('mg-need');
    read('card', '?'); read('out', '?'); count(); step(0); hint(null); el.dataset.state = 'guess';
    tip('먹이 관계를 실로 모두 이으면 어떤 모양이 될까요?');
  }

  const pt = new THREE.Vector3();
  const over = (p, except) => cards.find((c) => c !== except && !c.out && Math.abs(p.x - c.home.x) < CW / 2 + 0.12 && Math.abs(p.y - c.home.y) < CH / 2 + 0.12);
  function pull(c0, p) {
    const a = c0.home.clone(), b = p.clone();
    temp.visible = a.distanceTo(b) > 0.8; if (temp.visible) { const mid = a.clone().lerp(b, 0.5); mid.z = 0.45; drawString(temp, new THREE.QuadraticBezierCurve3(a.setZ(0.15), mid, b.setZ(0.25))); }
    const t = over(b, c0); cards.forEach((c) => c.g.userData.glow(c === t ? 0xf0a020 : null));
  }
  function pickSecond(v) {
    second = v; phase = 'free'; task.dataset.step = '2'; el.dataset.state = 'free';
    tip('메뚜기 카드를 손가락으로 끌어 게시판 아래로 빼요.');
    hint({ from: () => card('hopper').g, to: outAt, label: '아래로 빼요', far: 0.6 });
  }
  dragger(el, lab, {
    pick: (ray) => { const hit = ray.intersectObjects(cards.map((c) => c.grab))[0]; return hit ? { c: cards.find((c) => c.grab === hit.object) } : null; },
    down: (h, ray) => {
      const p = onWall(THREE, ray, 0, pt); h.start = p ? p.clone() : h.c.home.clone();
      read('card', h.c.name);
      if (!guess) { tip('먼저 「한 줄 모양」이나 「그물 모양」을 골라요.'); el.querySelectorAll('[data-guess]').forEach((x) => x.classList.add('mg-need')); h.locked = true; return; }
      if (phase === 'ask') { tip('먼저 위에서 예상을 하나 골라요.'); h.locked = true; return; }
      if (phase === 'out') { tip(h.c === removed ? '「카드 다시 꽂기」를 눌러요.' : eatsText(h.c)); h.locked = true; return; }
      if (phase === 'string') hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, phase === 'string' ? 0.2 : 0.4, pt); if (!p) return;
      if (Math.hypot(p.x - h.start.x, p.y - h.start.y) > 0.3) h.moved = true;
      if (!h.moved) return;
      if (phase === 'string') {
        pull(h.c, p);
      } else h.c.g.position.set(clamp(p.x, -4, 4), clamp(p.y, -1.2, 6.2), 0.45);
    },
    up: (h) => {
      if (h.locked) return;
      temp.visible = false;
      if (phase === 'string') {
        cards.forEach((c) => c.g.userData.glow(null));
        if (!h.moved) { tip(eatsText(h.c)); nextHint(); return; }
        const t = over(pt, h.c), a = h.c.id;
        if (!t) { nextHint(); return; }
        if (has(a, t.id)) tip('이미 이은 실이에요. 다른 생물을 이어 봐요.');
        else if (t.eats.includes(a)) { addEdge(a, t.id); return; }
        else if (h.c.eats.includes(t.id)) tip(`거꾸로예요! 먹히는 ${t.name}에서 먹는 ${h.c.name} 쪽으로 끌어요.`);
        else tip(`${josa(t.name, '은', '는')} ${josa(h.c.name, '을', '를')} 먹지 않아요. 카드를 눌러 먹이를 확인해요.`);
        nextHint();
      } else {
        if (!h.moved) { tip(eatsText(h.c)); return; }
        const from = h.c.g.position.clone();
        if (Math.hypot(from.x - h.c.home.x, from.y - h.c.home.y) < 0.8) { move.add(0.3, (u) => h.c.g.position.lerpVectors(from, h.c.home, smooth(u))); return; }
        if (!told && h.c.id !== 'hopper') { move.add(0.3, (u) => h.c.g.position.lerpVectors(from, h.c.home, smooth(u))); tip('먼저 메뚜기 카드를 끌어 빼 봐요.'); return; }
        takeOut(h.c);
      }
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) { guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => { x.setAttribute('aria-pressed', String(x === b)); x.classList.remove('mg-need'); }); startStrings(); }
    else if (b.dataset.second) pickSecond(b.dataset.second);
    else if (b.dataset.act === 'rest') {
      if (removed) putBack();
      else if (phase === 'string') { EDGES.filter(([a, c]) => !has(a, c)).forEach(([a, c]) => addString(a, c)); count(); connected(); }
    } else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => { if (!move.busy()) layout(); move.tick(Math.min(raw ?? dt, 0.1)); };
  layout(); reset();
  // 자동 모드: 처음으로 되돌린 뒤 실을 하나씩 잇고, 메뚜기부터 카드를 하나씩 빼 본다.
  const runner = autoRun(el, {
    say: tip, keep: '[data-guess], [data-pred], [data-second]',
    script: async ({ say, wait, tween, until, click }) => {
      reset();
      say('먹이 관계를 실로 모두 이으면 어떤 모양이 될까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; startStrings(); }
      for (const [a, b] of EDGES) {
        if (has(a, b)) continue;
        hint(null);
        const from = card(a).home.clone(), to = card(b).home.clone();
        try { await tween(800, (u) => pull(card(a), from.clone().lerp(to, u))); }
        finally { temp.visible = false; cards.forEach((c) => c.g.userData.glow(null)); }
        if (has(a, b)) continue;
        addEdge(a, b);
        if (strings.length < EDGES.length) { hint(null); say(`${josa(BY[b].name, '은', '는')} ${josa(BY[a].name, '을', '를')} 먹어요.`); }
        await wait(600);
      }
      if (phase === 'ask') {
        await until(() => second, 4500);
        if (!second) { second = 'skip'; pickSecond(second); }
      }
      await wait(600);
      for (const id of ['hopper', 'frog', 'sparrow', 'rice', 'foxtail', 'kestrel']) {
        if (removed) { click(restBtn); await wait(1000); }
        const c = card(id);
        hint(null); say(`${c.name} 카드를 빼 봐요.`);
        const from = c.g.position.clone(), to = outAt();
        try { await tween(800, (u) => c.g.position.lerpVectors(from, to, u)); takeOut(c); }
        finally { if (!c.out) c.g.position.copy(c.home); }
        await wait(id === 'hopper' ? 3500 : 2200);
      }
      say('먹이가 여러 가지인 생물은 하나가 없어져도 다른 먹이가 남아요.');
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, id) => screenXY(lab, what === 'card' ? card(id).g : outAt()),
  };
}
