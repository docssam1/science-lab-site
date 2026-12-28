// 4-2 Ⅱ 생물과 환경 「생물은 저마다 어떻게 양분을 얻을까요?」
// 책상 위의 생물 사진 카드를, 양분을 얻는 방법에 따라 세 바구니에 손가락으로 끌어 나눈다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { addCss, canvasTex, loadImg, PHOTO, FONT, roundRect, fontReady, photoCard, mover, smooth, screenXY } from './lab-s4212-common.js';

const GROUPS = [
  { id: 'make', name: '생산자', how: ['스스로', '만들어요'], long: '햇빛을 받아 스스로 만들어요', color: 0x4f8f4a },
  { id: 'eat', name: '소비자', how: ['다른 생물을', '먹어요'], long: '다른 생물을 먹어요', color: 0xd9822b },
  { id: 'break', name: '분해자', how: ['죽은 것을', '분해해요'], long: '죽은 생물을 분해해요', color: 0x8a5a9a },
];
const LIVING = [
  { id: 'hopper', name: '메뚜기', group: 'eat', note: '메뚜기는 풀잎을 갉아 먹어요.' },
  { id: 'clover', name: '토끼풀', group: 'make', note: '토끼풀은 초록 잎에 햇빛을 받아요.' },
  { id: 'mushroom', name: '버섯', group: 'break', note: '버섯은 죽은 나무에 붙어 자라며 나무를 분해해요.' },
  { id: 'sparrow', name: '참새', group: 'eat', note: '참새는 곤충과 낟알을 먹어요.' },
  { id: 'oak', name: '참나무', group: 'make', note: '참나무는 초록 잎에 햇빛을 받아요.' },
  { id: 'frog', name: '개구리', group: 'eat', note: '개구리는 곤충을 잡아먹어요.' },
];
const CW = 1.22, CH = 1.42, SMALL = 0.76;

export async function mountNutrient(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'nutrient', aria: '생물 사진 카드 여섯 장과 바구니 세 개. 카드를 끌어 양분을 얻는 방법이 같은 바구니에 담아요.',
    steps: ['예상하기', '카드 담기', '결과 보기'],
    choices: '<button type="button" class="btn" data-guess="make" aria-pressed="false">스스로 만들어요</button><button type="button" class="btn" data-guess="eat" aria-pressed="false">다른 생물을 먹어요</button><button type="button" class="btn" data-guess="break" aria-pressed="false">죽은 것을 분해해요</button>',
    cells: [['count', '담은 카드'], ['card', '고른 카드']],
    buttons: '<button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['양분을 얻는 방법', '무리', '생물'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s42-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [imgs] = await Promise.all([Promise.all(LIVING.map((c) => loadImg(`${PHOTO}ph-${c.id}.jpg`))), fontReady('생산자소비자분해자스스로만들어요다른생물을먹죽은것분해해')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 6.4, 7.6, { color: 0xd8bd90 });

  // 바구니
  const baskets = GROUPS.map((g) => {
    const b = new THREE.Group(); world.add(b);
    const side = P.matte(g.color, { roughness: 0.75 }), inside = P.matte(0xf6ecd8, { roughness: 0.9 });
    const box = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(KIT.roundedBoxGeometry(w, h, d, 0.03, 2), m); o.position.set(x, y, z); b.add(o); return o; };
    box(1.46, 0.08, 2.05, 0, 0.04, 0, inside);
    box(1.52, 0.34, 0.09, 0, 0.17, -1.02, side); box(1.52, 0.34, 0.09, 0, 0.17, 1.02, side);
    box(0.09, 0.34, 2.05, -0.72, 0.17, 0, side); box(0.09, 0.34, 2.05, 0.72, 0.17, 0, side);
    shadows(b);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.12), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, map: canvasTex(THREE, 384, 288, (c, w, h) => {
      const col = `#${g.color.toString(16).padStart(6, '0')}`;
      c.fillStyle = '#fffdf8'; roundRect(c, 5, 5, w - 10, h - 10, 30); c.fill(); c.lineWidth = 10; c.strokeStyle = col; c.stroke();
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#1b2340'; c.font = FONT(62);
      c.fillText(g.how[0], w / 2, 70, w - 36); c.fillText(g.how[1], w / 2, 142, w - 36);
      c.fillStyle = col; roundRect(c, 62, 190, w - 124, 74, 37); c.fill(); c.fillStyle = '#fff'; c.font = FONT(52); c.fillText(g.name, w / 2, 230);
    }) }));
    sign.position.set(0, 0.36, 1.66); sign.rotation.x = -1.05; sign.userData.noShadow = true; b.add(sign);
    const rim = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.05), new THREE.MeshBasicMaterial({ color: 0xffc94a, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false }));
    rim.rotation.x = -Math.PI / 2; rim.position.y = 0.095; rim.visible = false; b.add(rim);
    return { ...g, g: b, rim, list: [] };
  });
  const basket = (id) => baskets.find((b) => b.id === id);

  const cards = LIVING.map((c, i) => {
    const g = new THREE.Group(); world.add(g);
    const face = photoCard(lab, g, imgs[i], c.name, { w: CW, h: CH });
    face.rotation.x = -Math.PI / 2;
    const grab = proxy(THREE, g, CW + 0.1, 0.4, CH + 0.1);
    return { ...c, g, face, grab, home: new THREE.Vector3(), at: null };
  });

  let dx = null, guess = null, rows = [], told = false;
  function layout() {
    const c = lab.canvas, next = c.clientWidth < c.clientHeight * 0.95 ? 1 : 1.3;
    if (next === dx) return;
    dx = next; move.clear();
    cards.forEach((k, i) => k.home.set((i % 3 - 1) * 1.5 * dx, 0.08, i < 3 ? -2.55 : -0.92));
    baskets.forEach((b, i) => b.g.position.set((i - 1) * 1.6 * dx, 0, 1.3));
    for (const k of cards) { if (!k.at) k.g.position.copy(k.home); else k.g.position.copy(spot(k)); }
    const half = 2.36 * dx + (dx > 1 ? 0.05 : 0);
    stage.setView({ theta: 0, phi: 0.5, frame: [[-half, 0, -3.3], [half, 0.5, 3.25]] });
  }
  function spot(k) {
    const b = basket(k.at), i = b.list.indexOf(k);
    return new THREE.Vector3(b.g.position.x, 0.14 + i * 0.07, b.g.position.z + 0.45 - i * 0.47);
  }
  const count = () => read('count', `${cards.filter((c) => c.at).length}/${cards.length}`);
  function guideNext() {
    const k = cards.find((c) => !c.at); if (!k) return hint(null);
    if (cards.filter((c) => c.at).length === 0) hint({ from: () => k.g, to: () => basket(k.group).g, label: '바구니로 끌어요', far: 0.7 }); else hint(null);
  }
  function record() {
    rows = baskets.filter((b) => b.list.length).map((b) => [b.long, b.name, b.list.map((k) => k.name).join(', ')]);
    table(rows); opts.onRecord?.(rows);
  }
  function put(k, b) {
    k.at = b.id; b.list.push(k);
    const from = k.g.position.clone(), to = spot(k);
    move.add(0.35, (u) => { const e = smooth(u); k.g.position.lerpVectors(from, to, e); k.g.position.y += Math.sin(Math.PI * e) * 0.4; k.g.scale.setScalar(1 + (SMALL - 1) * e); });
    count(); record(); hint(null);
    const hit = k.id === 'mushroom' && guess !== 'skip' ? (guess === 'break' ? ' 내 예상이 맞았어요!' : ' 예상과 달랐네요.') : '';   // 'skip': 자동 모드에서 예상을 안 누름
    if (k.id === 'mushroom') told = true;
    if (cards.every((c) => c.at)) {
      step(3); el.dataset.state = 'all';
      tip(`양분을 얻는 방법에 따라 생산자, 소비자, 분해자로 나눌 수 있어요.${told ? '' : hit}`);
    } else tip(`${k.name}: ${b.long}. ${b.name}예요!${hit}`);
  }
  function reset() {
    move.clear(); guess = null; told = false;
    baskets.forEach((b) => { b.list = []; b.rim.visible = false; });
    cards.forEach((k) => { k.at = null; k.g.position.copy(k.home); k.g.scale.setScalar(1); });
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    rows = []; table(rows); count(); read('card', '?'); step(0); hint(null); el.dataset.state = 'guess';
    tip('버섯은 어떤 방법으로 양분을 얻을까요?');
  }

  function begin() {
    step(1); el.dataset.state = 'go'; tip('카드를 끌어 양분을 얻는 방법이 맞는 바구니에 담아요. 카드를 누르면 사는 모습을 알려 줘요.'); guideNext();
  }
  const pt = new THREE.Vector3();
  const under = (p) => baskets.find((b) => Math.abs(p.x - b.g.position.x) < 0.8 * (dx || 1) && Math.abs(p.z - b.g.position.z) < 1.45);
  dragger(el, lab, {
    pick: (ray) => { const hit = ray.intersectObjects(cards.map((c) => c.grab))[0]; return hit ? { k: cards.find((c) => c.grab === hit.object) } : null; },
    down: (h) => {
      read('card', h.k.name);
      if (!guess) { tip('먼저 버섯이 양분을 얻는 방법을 예상해서 골라요.'); el.querySelectorAll('[data-guess]').forEach((x) => x.classList.add('mg-need')); h.locked = true; return; }
      if (h.k.at) { tip(h.k.note); h.locked = true; return; }
      move.clear(); cards.forEach((c) => { if (c !== h.k) { c.g.position.copy(c.at ? spot(c) : c.home); c.g.scale.setScalar(c.at ? SMALL : 1); } });
      hint(null); tip(h.k.note); h.from = h.k.home.clone();
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onFloor(THREE, ray, 0.7, pt); if (!p) return;
      if (Math.hypot(p.x - h.from.x, p.z - h.from.z) > 0.4) h.moved = true;
      if (!h.moved) return;
      h.k.g.position.set(clamp(p.x, -3.6, 3.6), 0.7, clamp(p.z, -3.2, 2.9));
      const t = under(p); baskets.forEach((b) => { b.rim.visible = b === t; });
    },
    up: (h) => {
      if (h.locked) return;
      baskets.forEach((b) => { b.rim.visible = false; });
      if (!h.moved) { h.k.g.position.copy(h.k.home); guideNext(); return; }
      const t = under(h.k.g.position);
      if (t && t.id === h.k.group) { put(h.k, t); return; }
      const from = h.k.g.position.clone();
      move.add(0.35, (u) => h.k.g.position.lerpVectors(from, h.k.home, smooth(u)));
      if (t) tip(`다시 생각해 봐요. ${h.k.note}`);
      guideNext();
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) {
      guess = b.dataset.guess; el.querySelectorAll('[data-guess]').forEach((x) => { x.setAttribute('aria-pressed', String(x === b)); x.classList.remove('mg-need'); });
      begin();
    } else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => { if (!move.busy()) layout(); move.tick(Math.min(raw ?? dt, 0.1)); };
  layout(); reset();
  // 자동 모드: 처음으로 되돌린 뒤 카드를 하나씩 바구니에 담아 보여 준다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      say('버섯은 어떤 방법으로 양분을 얻을까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; begin(); }
      for (const k of cards) {
        if (k.at) continue;
        const b = basket(k.group);
        move.clear(); hint(null); read('card', k.name); say(k.note);
        try {
          await wait(1000);
          const from = k.home.clone(), over = new THREE.Vector3(b.g.position.x, 0.7, b.g.position.z);
          await tween(900, (u) => { if (!k.at) k.g.position.lerpVectors(from, over, u); });
          b.rim.visible = true; await wait(300); b.rim.visible = false;
          if (!k.at) put(k, b);
        } finally { b.rim.visible = false; if (!k.at) k.g.position.copy(k.home); }
        await wait(1800);
      }
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, id) => screenXY(lab, what === 'card' ? cards.find((c) => c.id === id).g : basket(id).g),
  };
}
