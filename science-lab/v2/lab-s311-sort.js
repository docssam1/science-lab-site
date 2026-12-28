// 3-1 Ⅱ 동물의 생활 「내가 정한 기준으로 나누어 봐요」
// 동물 카드 여덟 장을 손가락으로 끌어 「예」와 「아니요」 자리에 놓는다. 한 무리는 다른 기준으로 한 번 더 나눈다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onFloor, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { fontReady, mover, smooth, screenXY, loadImg, photoCard } from './lab-s4212-common.js';
import { addCss311, choice, pressed, needChoice, clearNeed, onClicks } from './lab-s311-common.js';

const PHOTO = 'https://docssam1.github.io/science-lab-assets/textbook/s31-u02/';
const CRIT = { leg: { name: '다리', ask: '다리가 있나요?' }, wing: { name: '날개', ask: '날개가 있나요?' }, feel: { name: '더듬이', ask: '더듬이가 있나요?' } };
// has: 있으면 true, 뒤의 글은 잘못 놓았을 때 알려 주는 관찰 내용
const ANIMALS = [
  { id: 'ant', name: '개미', leg: [true, '다리가 6개 있어요'], wing: [false, '일개미는 날개가 없어요'], feel: [true, '머리에 더듬이가 있어요'] },
  { id: 'sparrow', name: '참새', leg: [true, '다리가 2개 있어요'], wing: [true, '날개가 있어요'], feel: [false, '더듬이가 없어요'] },
  { id: 'spider', name: '거미', leg: [true, '다리가 8개 있어요'], wing: [false, '날개가 없어요'], feel: [false, '더듬이가 없어요'] },
  { id: 'crucian', name: '붕어', leg: [false, '다리가 없고 지느러미가 있어요'], wing: [false, '날개가 없어요'], feel: [false, '더듬이가 없어요'] },
  { id: 'swallowtail', name: '호랑나비', leg: [true, '다리가 6개 있어요'], wing: [true, '날개가 있어요'], feel: [true, '머리에 더듬이가 있어요'] },
  { id: 'worm', name: '지렁이', leg: [false, '다리가 없어요'], wing: [false, '날개가 없어요'], feel: [false, '더듬이가 없어요'] },
  { id: 'treefrog', name: '청개구리', leg: [true, '다리가 4개 있어요'], wing: [false, '날개가 없어요'], feel: [false, '더듬이가 없어요'] },
  { id: 'dragonfly', name: '잠자리', leg: [true, '다리가 6개 있어요'], wing: [true, '날개가 있어요'], feel: [true, '머리에 더듬이가 있어요'] },
];
const ORDER = [0, 5, 4, 1, 3, 7, 2, 6];
const trayAt = (k, n) => { const cols = Math.min(4, n), row = Math.floor(k / 4), inRow = row ? n - 4 : cols; return [((k % 4) - (inRow - 1) / 2) * 1.42, 1.2 + row * 1.66]; };
const matAt = (side, k) => [(side ? 1.5 : -1.5) + ((k % 2) - 0.5) * 1.27, -3.55 + Math.floor(k / 2) * 1.33];

export async function mountAnimalSort(el, opts = {}) {
  addCss311();
  const lab = await openMagLab(el, {
    name: 'animal-sort', aria: '동물 카드 여덟 장과 예, 아니요 자리. 카드를 끌어 알맞은 자리에 놓아요.',
    steps: ['고르기', '나누기', '한 번 더'],
    choices: Object.entries(CRIT).map(([k, c]) => choice(k, c.ask)).join(''),
    cells: [['crit', '지금 기준'], ['left', '남은 카드']],
    buttons: '<button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['차례', '기준', '예', '아니요'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s311-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint, canvas } = lab;
  const [imgs] = await Promise.all([Promise.all(ANIMALS.map((a) => loadImg(`${PHOTO}ph-${a.id}.jpg`))), fontReady(ANIMALS.map((a) => a.name).join('') + '예아니요')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 6.4, 8.6, { z: -0.35, color: 0xd9c29a });

  const mats = [0xbfe0b4, 0xf3cdbb].map((col, i) => {
    const m = new THREE.Mesh(KIT.roundedBoxGeometry(2.86, 0.08, 4.1, 0.04, 2), P.matte(col));
    m.position.set(i ? 1.5 : -1.5, 0.02, -2.3); m.receiveShadow = true; world.add(m);
    const t = KIT.label(i ? '아니요' : '예', { size: 0.42 }); t.position.set(i ? 1.5 : -1.5, 0.3, -4.5); world.add(t);
    const ring = new THREE.Mesh(KIT.roundedBoxGeometry(2.98, 0.04, 4.22, 0.02, 2), new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false }));
    ring.position.set(m.position.x, -0.0, m.position.z); ring.visible = false; ring.userData.noFrame = true; world.add(ring);
    return { m, ring };
  });

  const cards = ANIMALS.map((a, i) => {
    const g = new THREE.Group(); world.add(g);
    const face = photoCard(lab, g, imgs[i], a.name, { w: 1.24, h: 1.42 }); face.rotation.x = -Math.PI / 2;
    return { ...a, g, face, side: null };
  });

  let crit = null, first = null, round = 0, queue = [], counts = [0, 0], busy = false, zoom = null, pickable = [];
  const results = [];
  const names = (list) => list.map((c) => c.name).join(', ');
  const fly = (c, x, z, s = 1, dur = 0.35, done) => {
    const from = c.g.position.clone(), s0 = c.g.scale.x, to = new THREE.Vector3(x, 0.12, z);
    move.add(dur, (u) => { const k = smooth(u); c.g.position.lerpVectors(from, to, k); c.g.position.y += 0.5 * Math.sin(Math.PI * u); c.g.scale.setScalar(s0 + (s - s0) * k); }, done);
  };
  const left = () => queue.filter((c) => c.side === null);
  const cells = () => { read('crit', crit ? CRIT[crit].name : '?'); read('left', crit ? `${left().length}장` : `${cards.length}장`); };
  function guide() {
    const c = left()[0]; if (!c || !crit) return hint(null);
    hint({ from: () => c.g, to: () => new THREE.Vector3(c[crit][0] ? -1.5 : 1.5, 0.2, -2.3), label: '카드를 끌어요', far: 0.35 });
  }
  function lay(list) {
    queue = list; counts = [0, 0];
    list.forEach((c, k) => { c.side = null; c.g.visible = true; const [x, z] = trayAt(k, list.length); fly(c, x, z, 1, 0.45); });
  }
  function askSecond() {
    step(2); el.dataset.state = 'ask2'; hint(null); el.querySelector('.mg-task').dataset.step = '0';
    pressed(el, null);
    el.querySelectorAll('[data-guess]').forEach((b) => { b.hidden = b.dataset.guess === first; });
    tip('한 무리를 더 나눠요. 둘째 기준을 골라요.');
  }
  function finishRound() {
    hint(null);
    const yes = queue.filter((c) => c.side === 0), no = queue.filter((c) => c.side === 1);
    results.push([round ? '둘째' : '첫째', CRIT[crit].name, names(yes), names(no)]);
    lab.rows = results.map((r) => r.slice()); table(lab.rows); opts.onRecord?.(lab.rows);
    if (!round) { first = crit; busy = true; tip(`${CRIT[crit].name}로 두 무리가 되었어요!`); move.add(1.3, () => {}, () => { busy = false; askSecond(); }); }
    else { step(3); el.dataset.state = 'all'; tip('두 번 나누었어요. 기준이 다르면 무리도 달라져요.'); }
  }
  function startFirst(k) {
    crit = k; round = 0; step(1); el.dataset.state = 'sort'; clearNeed(el); pressed(el, k);
    queue = ORDER.map((i) => cards[i]); counts = [0, 0];
    tip(`${CRIT[k].ask} 카드를 「예」나 「아니요」로 끌어요.`); cells(); guide();
  }
  function startSecond(k) {
    const groups = [0, 1].map((s) => queue.filter((c) => c.side === s));
    const splits = groups.map((g) => g.some((c) => c[k][0]) && g.some((c) => !c[k][0]));
    const which = splits[0] && (!splits[1] || groups[0].length >= groups[1].length) ? 0 : splits[1] ? 1 : null;
    if (which === null) { tip('그 기준으로는 둘로 안 나뉘어요. 다른 것을 골라요.'); return; }
    crit = k; round = 1; step(2); el.dataset.state = 'sort2'; pressed(el, k);
    groups[1 - which].forEach((c) => { c.g.visible = false; });
    lay(groups[which]); cells();
    tip(`「${CRIT[first].name}」가 ${which ? '없는' : '있는'} 무리예요. 이 카드를 ${CRIT[k].name}로 다시 나눠요.`);
    move.add(0.5, () => {}, guide);
  }
  function unzoom() {
    if (!zoom) return;
    const { c, from, s } = zoom; zoom = null;
    const a = c.g.position.clone(), s0 = c.g.scale.x;
    move.add(0.25, (u) => { c.g.position.lerpVectors(a, from, smooth(u)); c.g.scale.setScalar(s0 + (s - s0) * u); });
  }
  function look(c) {
    zoom = { c, from: c.g.position.clone(), s: c.g.scale.x };
    const a = c.g.position.clone(), s0 = c.g.scale.x, to = new THREE.Vector3(0, 2.6, -0.3);
    move.add(0.3, (u) => { c.g.position.lerpVectors(a, to, smooth(u)); c.g.scale.setScalar(s0 + (3.1 - s0) * smooth(u)); });
    tip(`${c.name}를 살펴봐요. 다시 누르면 내려놓아요.`);
  }
  function reset() {
    move.clear(); crit = first = null; round = 0; busy = false; zoom = null; results.length = 0; lab.rows = []; table([]);
    pressed(el, null); el.querySelectorAll('[data-guess]').forEach((b) => { b.hidden = false; });
    queue = ORDER.map((i) => cards[i]);
    queue.forEach((c, k) => { c.side = null; c.g.visible = true; const [x, z] = trayAt(k, queue.length); c.g.position.set(x, 0.12, z); c.g.scale.setScalar(1); });
    mats.forEach((m) => { m.ring.visible = false; });
    cells(); step(0); hint(null); el.dataset.state = 'choose';
    tip('어떤 기준으로 나눌까요? 하나를 골라요.');
  }

  const pt = new THREE.Vector3();
  const sideAt = (p) => (p.z < -0.15 ? (p.x < 0 ? 0 : 1) : null);
  dragger(el, lab, {
    pick: (ray) => {
      if (zoom) return { close: true };
      pickable = queue.filter((c) => c.g.visible);
      const hit = ray.intersectObjects(pickable.map((c) => c.g), true)[0];
      if (!hit) return null;
      return { c: pickable.find((c) => { let o = hit.object; while (o && o !== c.g) o = o.parent; return !!o; }) };
    },
    down: (h, ray) => {
      if (h.close) return;
      h.from = h.c.g.position.clone(); h.s = h.c.g.scale.x;
      const p = onFloor(THREE, ray, 0.4, pt); if (p) { h.dx = h.from.x - p.x; h.dz = h.from.z - p.z; h.x0 = p.x; h.z0 = p.z; }
    },
    move: (h, ray) => {
      if (h.close || h.dx === undefined || busy) return;
      const p = onFloor(THREE, ray, 0.4, pt); if (!p) return;
      if (!h.moved && Math.hypot(p.x - h.x0, p.z - h.z0) < 0.18) return;
      h.moved = true;
      if (!crit || el.dataset.state === 'ask2') { needChoice(el); tip('먼저 위에서 기준을 골라요.'); return; }
      if (h.c.side !== null) return;
      hint(null);
      h.c.g.position.set(clamp(p.x + h.dx, -2.6, 2.6), 0.55, clamp(p.z + h.dz, -4.1, 3.0));
      const s = sideAt(h.c.g.position); mats.forEach((m, i) => { m.ring.visible = s === i; });
    },
    up: (h) => {
      if (h.close) { unzoom(); if (crit) guide(); return; }
      mats.forEach((m) => { m.ring.visible = false; });
      if (!h.moved) { hint(null); look(h.c); return; }
      const c = h.c;
      if (!crit || c.side !== null || el.dataset.state === 'ask2') return;
      const side = sideAt(c.g.position);
      const k = queue.indexOf(c), [tx, tz] = trayAt(k, queue.length);
      if (side === null) { fly(c, tx, tz, 1); guide(); return; }
      const right = c[crit][0] ? 0 : 1;
      if (side !== right) { fly(c, tx, tz, 1); tip(`다시 살펴봐요. ${c.name}는 ${c[crit][1]}.`); guide(); return; }
      settle(c, side);
    },
  });
  function settle(c, side) {
    c.side = side;
    const [x, z] = matAt(side, counts[side]++); fly(c, x, z, 0.93, 0.25);
    cells(); tip(`맞아요! ${c.name}는 ${c[crit][1]}.`);
    if (!left().length) finishRound(); else guide();
  }
  onClicks(el, stage, (b) => {
    if (b.dataset.guess) { if (!crit) startFirst(b.dataset.guess); else if (el.dataset.state === 'ask2') { unzoom(); startSecond(b.dataset.guess); } }
    else if (b.dataset.act === 'again') reset();
  });
  stage.update = (dt, t, raw) => { move.tick(Math.min(raw ?? dt, 0.1)); };
  stage.setView({ theta: 0, phi: 0.2, frame: [[-2.92, 0, -4.7], [2.92, 0.3, 3.65]] });
  reset();
  // 자동 모드: 카드를 알맞은 자리에 하나씩 놓아 보여 주고, 한 무리를 둘째 기준으로 다시 나눈다. 기준은 먼저 눌러 고를 수 있다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      say('어떤 기준으로 나눌까요? 하나를 골라요.');
      await until(() => crit, 3500);
      if (!crit) { startFirst('leg'); say(`이번에는 「${CRIT.leg.ask}」로 나누는 모습을 보여 줄게요.`); await wait(1200); }
      const sortAll = async () => {
        for (const c of left()) {
          if (c.side !== null) continue;
          const side = c[crit][0] ? 0 : 1, k = queue.indexOf(c), [tx, tz] = trayAt(k, queue.length);
          hint(null); say(`${c.name}는 ${c[crit][1]}.`);
          try {
            const from = c.g.position.clone(), over = new THREE.Vector3(side ? 1.5 : -1.5, 0.55, -2.3);
            await tween(800, (u) => { if (c.side === null) c.g.position.lerpVectors(from, over, u); });
            mats[side].ring.visible = true; await wait(200); mats[side].ring.visible = false;
            if (c.side === null) settle(c, side);
          } finally { mats[side].ring.visible = false; if (c.side === null) fly(c, tx, tz, 1); }
          if (left().length) { hint(null); say(`${c.name}는 ${c[crit][1]}.`); }
          await wait(800);
        }
      };
      await wait(600);
      await sortAll();
      await until(() => el.dataset.state === 'ask2', 6e5);
      await until(() => el.dataset.state !== 'ask2', 3500);
      if (el.dataset.state === 'ask2') {
        unzoom();
        for (const k of ['wing', 'leg', 'feel']) { if (k === first) continue; startSecond(k); if (el.dataset.state !== 'ask2') break; }
      }
      await wait(1500);
      await sortAll();
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i = 0) => {
      stage.root.updateMatrixWorld(true);
      if (what === 'card') return screenXY(lab, cards.find((c) => c.id === i).g);
      return screenXY(lab, new THREE.Vector3(i ? 1.5 : -1.5, 0.2, -2.3));
    },
    left: () => left().map((c) => ({ id: c.id, yes: crit ? c[crit][0] : null })),
  };
}
