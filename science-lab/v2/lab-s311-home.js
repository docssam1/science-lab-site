// 3-1 Ⅱ 동물의 생활 「땅 위와 땅속에 사는 동물」부터 「사막과 극지방에 사는 동물」까지
// 동물 카드를 한 장씩 끌어 사는 곳에 놓는다. 마지막에 사막여우와 북극여우의 귀를 나란히 견준다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onFloor, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { fontReady, mover, smooth, screenXY, loadImg, photoCard } from './lab-s4212-common.js';
import { addCss311, choice, pressed, needChoice, clearNeed, onClicks } from './lab-s311-common.js';

const PHOTO = 'https://docssam1.github.io/science-lab-assets/textbook/s31-u02/';
const PLACES = [
  { id: 'sky', name: '하늘', x: -1.42, z: -3.55 },
  { id: 'land', name: '땅', x: 1.42, z: -3.55 },
  { id: 'pond', name: '강·호수', x: -1.42, z: -1.05 },
  { id: 'sea', name: '바다·갯벌', x: 1.42, z: -1.05 },
  { id: 'desert', name: '사막', x: -1.42, z: 1.45 },
  { id: 'polar', name: '극지방', x: 1.42, z: 1.45 },
];
// fx: 사진에서 동물이 있는 가로 위치. fit이면 자르지 않고 다 보인다.
const ANIMALS = [
  { id: 'chipmunk', name: '다람쥐', at: 'land', fx: 0.3, note: '날카로운 발톱과 긴 꼬리로 나무를 올라요' },
  { id: 'crucian', name: '붕어', at: 'pond', fx: 0.5, note: '지느러미로 헤엄치고 아가미로 숨 쉬어요' },
  { id: 'swallow', name: '제비', at: 'sky', fx: 0.4, note: '깃털이 있는 날개로 날아요' },
  { id: 'camel', name: '낙타', at: 'desert', fx: 0.52, note: '혹에 지방이 있고 발바닥이 넓어요' },
  { id: 'octopus', name: '문어', at: 'sea', fx: 0.56, note: '빨판이 있는 다리 8개로 기어요' },
  { id: 'polarbear', name: '북극곰', at: 'polar', fx: 0.48, note: '두꺼운 털과 지방이 있어요' },
  { id: 'mole', name: '두더지', at: 'land', fx: 0.36, note: '삽 같은 앞발로 땅속에 굴을 파요' },
  { id: 'otter', name: '수달', at: 'pond', fx: 0.42, note: '발가락 사이 물갈퀴로 헤엄쳐요' },
  { id: 'bat', name: '박쥐', at: 'sky', fx: 0.55, note: '긴 앞발가락 사이의 얇은 막이 날개예요' },
  { id: 'fiddler', name: '흰발농게', at: 'sea', fx: 0.45, note: '집게가 있고 갯벌을 옆으로 기어요' },
  { id: 'fennec', name: '사막여우', at: 'desert', fit: true, note: '아주 큰 귀로 열을 내보내요' },
  { id: 'arcticfox', name: '북극여우', at: 'polar', fit: true, note: '작은 귀와 두꺼운 흰 털이 있어요' },
];
const HOLD = new Float32Array([0, 0.75, 3.85]);

// 투명 바탕 그림에서 동물이 그려진 부분만 잘라 낸다(옅은 그림자는 뺀다).
function inside(img) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
  for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 200) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return x1 > x0 ? [x0, y0, x1 - x0 + 2, y1 - y0 + 2] : [0, 0, img.width, img.height];
}
function cardImage(a, img) {
  if (!img) return null;
  const c = document.createElement('canvas'); c.width = 704; c.height = 668; const g = c.getContext('2d');
  if (a.fit) {
    const v = g.createLinearGradient(0, 0, 0, c.height); v.addColorStop(0, '#b9d3f4'); v.addColorStop(1, '#7fa9dc'); g.fillStyle = v; g.fillRect(0, 0, c.width, c.height);
    const [x0, y0, bw, bh] = inside(img);
    const k = Math.min(c.width * 0.95 / bw, c.height * 0.92 / bh); g.drawImage(img, x0, y0, bw, bh, (c.width - bw * k) / 2, (c.height - bh * k) / 2, bw * k, bh * k);
    return c;
  }
  const r = c.width / c.height, sw = Math.min(img.width, img.height * r), sh = sw / r;
  g.drawImage(img, clamp(a.fx * img.width - sw / 2, 0, img.width - sw), (img.height - sh) / 2, sw, sh, 0, 0, c.width, c.height);
  return c;
}

export async function mountAnimalHome(el, opts = {}) {
  addCss311();
  const lab = await openMagLab(el, {
    name: 'animal-home', aria: '하늘, 땅, 강과 호수, 바다와 갯벌, 사막, 극지방. 동물 카드를 끌어 사는 곳에 놓아요.',
    steps: ['예상하기', '놓기', '비교하기'],
    choices: choice('fennec', '사막여우') + choice('arcticfox', '북극여우'),
    cells: [['name', '지금 동물'], ['count', '놓은 카드']],
    buttons: '<button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['동물', '사는 곳', '특징'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [LAND, imgs] = await Promise.all([
    import('../tools/textbook-3d/parts-land.js'),
    Promise.all(ANIMALS.map((a) => loadImg(`${PHOTO}${a.fit ? '' : 'ph-'}${a.id}.${a.fit ? 'webp' : 'jpg'}`))),
    fontReady(ANIMALS.map((a) => a.name).join('') + PLACES.map((p) => p.name).join('')),
  ]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 6.3, 10.1, { z: -0.05, color: 0xd9c29a });

  // ── 사는 곳 여섯 칸
  const M = (color, o) => P.matte(color, o);
  const ell = (p, x, y, z, a, b, c, m) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), m); o.position.set(x, y, z); o.scale.set(a, b, c); p.add(o); return o; };
  const slab = (p, w, h, d, x, y, z, m) => { const o = new THREE.Mesh(KIT.roundedBoxGeometry(w, h, d, 0.04, 2), m); o.position.set(x, y, z); p.add(o); return o; };
  const water = (color, opacity) => new THREE.MeshStandardMaterial({ color, roughness: 0.12, metalness: 0.08, transparent: opacity < 1, opacity });
  const ripple = (p, x, y, z, r) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.018, 8, 40, Math.PI), M(0xe8f7ff)); t.rotation.x = -Math.PI / 2; t.position.set(x, y, z); p.add(t); };
  const rings = {}, tags = [];
  const BASE = { sky: 0xa9d8f5, land: 0x86ad58, pond: 0x93b862, sea: 0x3f9fd0, desert: 0xe9cf93, polar: 0x6fb8dc };
  PLACES.forEach((pl) => {
    const g = new THREE.Group(); g.position.set(pl.x, 0, pl.z); world.add(g);
    slab(g, 2.7, 0.16, 2.34, 0, 0.08, 0, M(BASE[pl.id]));
    const back = -0.82;
    if (pl.id === 'sky') {
      for (const [x, z, s] of [[-0.85, -0.55, 1], [0.8, -0.75, 0.8], [0.15, 0.85, 0.55]]) for (const [dx, dz, r] of [[0, 0, 0.27], [0.26, 0.05, 0.2], [-0.25, 0.06, 0.18]]) ell(g, x + dx * s, 0.2, z + dz * s, r * s, r * 0.55 * s, r * 0.75 * s, M(0xffffff));
    } else if (pl.id === 'land') {
      LAND.tree(g, -0.95, 0.16, back, 0.95, 0); LAND.tree(g, 0.95, 0.16, back - 0.05, 0.75, 1);
      ell(g, 0.32, 0.17, back + 0.05, 0.3, 0.09, 0.22, M(0x9b6a40)); ell(g, 0.32, 0.23, back + 0.09, 0.13, 0.04, 0.1, M(0x2b1c12));
      for (let i = 0; i < 14; i++) LAND.pebble(g, -1.2 + ((i * 0.73) % 2.4), 0.16, 0.9 + 0.18 * Math.sin(i * 2.1), 0.035, 0x6f9a47);
    } else if (pl.id === 'pond') {
      ell(g, 0, 0.15, 0.08, 1.2, 0.035, 0.95, water(0x58bce0, 1));
      for (const x of [-1.05, -0.8, 0.95]) LAND.reeds(g, x, 0.16, back - 0.08, 1.9);
      for (const [x, z] of [[0.35, -0.7], [0.65, -0.5]]) ell(g, x, 0.195, z, 0.2, 0.014, 0.16, M(0x4f8f3f));
      ripple(g, -0.3, 0.2, -0.55, 0.22);
    } else if (pl.id === 'sea') {
      slab(g, 0.95, 0.05, 2.34, 0.875, 0.175, 0, M(0x8a7458, { roughness: 0.55 }));
      for (const [x, z] of [[-0.9, -0.75], [-0.3, -0.55], [-0.7, 0.85]]) { ripple(g, x, 0.175, z, 0.24); ripple(g, x + 0.3, 0.175, z + 0.07, 0.16); }
      for (const [x, z] of [[0.7, -0.8], [1.05, -0.55], [0.85, 0.9]]) LAND.pebble(g, x, 0.21, z, 0.07, 0x6e5c46);
    } else if (pl.id === 'desert') {
      ell(g, -0.55, 0.14, back, 0.75, 0.24, 0.3, M(0xdcbb78)); ell(g, 0.45, 0.14, back - 0.1, 0.65, 0.33, 0.24, M(0xe3c584));
      const cac = M(0x4f8f4a);
      P.tube(g, [[0.98, 0.16, back + 0.18], [0.98, 0.85, back + 0.18]], 0.09, cac); ell(g, 0.98, 0.85, back + 0.18, 0.09, 0.09, 0.09, cac);
      P.tube(g, [[0.98, 0.45, back + 0.18], [0.76, 0.5, back + 0.18], [0.74, 0.7, back + 0.18]], 0.06, cac); ell(g, 0.74, 0.7, back + 0.18, 0.06, 0.06, 0.06, cac);
    } else {
      slab(g, 2.0, 0.09, 2.0, -0.2, 0.19, -0.06, M(0xf4fbff));
      for (const [x, z, s] of [[-0.95, back, 0.34], [-0.62, back - 0.1, 0.24], [0.95, back - 0.02, 0.27]]) ell(g, x, 0.24, z, s, s * 0.85, s * 0.8, M(0xdff1fb));
    }
    shadows(g);
    const tag = KIT.label(pl.name, { size: 0.3 }); tag.position.set(pl.x, 0.26, pl.z - 0.84); world.add(tag); tags.push(tag);
    const ring = slab(world, 2.82, 0.05, 2.46, pl.x, 0.03, pl.z, new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false })); ring.visible = false; ring.userData.noFrame = true; rings[pl.id] = ring;
  });

  // ── 카드
  const cards = ANIMALS.map((a, i) => {
    const g = new THREE.Group(); world.add(g);
    const face = photoCard(lab, g, cardImage(a, imgs[i]), a.name, { w: 1.24, h: 1.42 }); face.rotation.x = -Math.PI / 2;
    return { ...a, g, placed: false };
  });
  const pile = [0, 1].map((i) => {
    const m = new THREE.Mesh(KIT.roundedBoxGeometry(1.7, 0.06, 1.95, 0.02, 2), M(i ? 0xe8eefb : 0xf6f8fe));
    m.position.set(HOLD[0] + 0.16 * (2 - i), 0.05 + 0.04 * i, HOLD[2] - 0.08 * (2 - i)); m.userData.noShadow = true; world.add(m); return m;
  });

  let guess = null, idx = 0, busy = false, compare = false;
  const now = () => cards[idx];
  const slotOf = (c) => {
    const pl = PLACES.find((p) => p.id === c.at), k = ANIMALS.filter((a) => a.at === c.at).findIndex((a) => a.id === c.id);
    return new THREE.Vector3(pl.x + (k ? 0.63 : -0.63), 0.34, pl.z + 0.36);
  };
  const fly = (c, to, s, dur = 0.35, done) => {
    const from = c.g.position.clone(), s0 = c.g.scale.x;
    move.add(dur, (u) => { const k = smooth(u); c.g.position.lerpVectors(from, to, k); c.g.position.y += 0.6 * Math.sin(Math.PI * u); c.g.scale.setScalar(s0 + (s - s0) * k); }, done);
  };
  const hold = () => new THREE.Vector3(HOLD[0], HOLD[1], HOLD[2]);
  function show() {
    cards.forEach((c, i) => { c.g.visible = c.placed || i === idx; });
    pile.forEach((m, i) => { m.visible = cards.length - idx > 2 - i; });
    read('name', idx < cards.length ? now().name : '끝'); read('count', `${Math.min(idx, cards.length)}/${cards.length}`);
  }
  function guide() {
    const c = now(); if (!guess || !c) return hint(null);
    const pl = PLACES.find((p) => p.id === c.at);
    hint(idx === 0 ? { from: () => c.g.position.clone().add(new THREE.Vector3(0, 0, -0.3)), to: () => new THREE.Vector3(pl.x, 0.4, pl.z), label: '사는 곳으로 끌어요', far: 0.6 } : null);
  }
  function rows() {
    const r = cards.filter((c) => c.placed).map((c) => [c.name, PLACES.find((p) => p.id === c.at).name, c.note]);
    lab.rows = r; table(r); opts.onRecord?.(r);
  }
  function finish() {
    step(2); el.dataset.state = 'compare'; hint(null); busy = true; compare = true;
    tip('사막여우와 북극여우의 귀를 견주어 봐요.');
    move.add(0.5, () => {}, () => {
      tags.forEach((t) => { t.visible = false; });
      ['fennec', 'arcticfox'].forEach((id, i) => { const c = cards.find((x) => x.id === id); c.big = true; fly(c, new THREE.Vector3(i ? 1.32 : -1.32, 2.2, 1.0), 2.05, 0.6); });
      move.add(0.7, () => {}, () => {
        busy = false; step(3); el.dataset.state = 'all';
        tip(`사막여우는 귀가 크고 북극여우는 작아요.${guess === 'skip' ? '' : guess === 'fennec' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'} 누르면 내려가요.`);   // 'skip': 자동 모드에서 예상을 안 누름
      });
    });
  }
  function close() {
    compare = false; tags.forEach((t) => { t.visible = true; });
    ['fennec', 'arcticfox'].forEach((id) => { const c = cards.find((x) => x.id === id); fly(c, slotOf(c), 0.8, 0.4); });
    tip('사는 곳에 따라 생김새가 달라요.');
  }
  function reset() {
    move.clear(); busy = false; compare = false; guess = null; idx = 0; pressed(el, null); lab.rows = []; table([]);
    cards.forEach((c) => { c.placed = false; c.g.position.copy(hold()); c.g.scale.setScalar(1.45); });
    Object.values(rings).forEach((r) => { r.visible = false; });
    tags.forEach((t) => { t.visible = true; });
    show(); step(0); hint(null); el.dataset.state = 'guess';
    tip('사막여우와 북극여우 가운데 귀가 더 큰 여우는?');
  }

  const pt = new THREE.Vector3();
  const placeAt = (p) => PLACES.find((pl) => Math.abs(p.x - pl.x) <= 1.42 && Math.abs(p.z - pl.z) <= 1.25) || null;
  dragger(el, lab, {
    pick: (ray) => {
      if (compare) return { close: true };
      const c = now(); if (!c) return null;
      return ray.intersectObject(c.g, true).length ? { c } : null;
    },
    down: (h, ray) => {
      if (h.close) return;
      if (!guess) { tip('먼저 귀가 더 큰 여우를 골라요.'); needChoice(el); h.locked = true; return; }
      if (busy) { h.locked = true; return; }
      hint(null);
      const p = onFloor(THREE, ray, 0.9, pt); if (p) { h.x0 = p.x; h.z0 = p.z; }
    },
    move: (h, ray) => {
      if (h.close || h.locked) return;
      const p = onFloor(THREE, ray, 0.9, pt); if (!p) return;
      if (!h.moved && Math.hypot(p.x - h.x0, p.z - h.z0) < 0.15) return;
      h.moved = true;
      h.c.g.position.set(clamp(p.x, -2.5, 2.5), 0.9, clamp(p.z, -4.5, 4.2)); h.c.g.scale.setScalar(0.95);
      const pl = placeAt(h.c.g.position); Object.entries(rings).forEach(([k, r]) => { r.visible = pl?.id === k; });
      tip(pl ? `${pl.name}! 여기면 손을 떼요.` : `${h.c.name}${(h.c.name.charCodeAt(h.c.name.length - 1) - 0xac00) % 28 ? '이' : '가'} 사는 곳으로 끌어요.`);
    },
    up: (h) => {
      if (h.close) { close(); return; }
      if (h.locked) return;
      Object.values(rings).forEach((r) => { r.visible = false; });
      const c = h.c, pl = h.moved ? placeAt(c.g.position) : null;
      if (!pl) { fly(c, hold(), 1.45); tip('카드를 잡고 사는 곳까지 끌어요.'); guide(); return; }
      if (pl.id !== c.at) { fly(c, hold(), 1.45); tip(`다시 생각해 봐요. ${c.name}: ${c.note}.`); return; }
      settle(c);
    },
  });
  function settle(c) {
    busy = true; c.placed = true;
    fly(c, slotOf(c), 0.8, 0.3, () => { busy = false; if (idx >= cards.length) return; const n = now(); n.g.position.copy(hold()); n.g.scale.setScalar(1.45); });
    tip(`맞아요! ${c.name}: ${c.note}.`);
    idx++; rows(); show();
    if (idx >= cards.length) finish();
  }
  function begin(v) {
    guess = v; pressed(el, guess); clearNeed(el); step(1); el.dataset.state = 'place';
    tip('아래 카드를 사는 곳으로 끌어요.'); guide();
  }
  onClicks(el, stage, (b) => {
    if (b.dataset.guess && !guess) begin(b.dataset.guess);
    else if (b.dataset.act === 'again') reset();
  });
  stage.update = (dt, t, raw) => { move.tick(Math.min(raw ?? dt, 0.1)); };
  stage.setView({ theta: 0, phi: 0.42, frame: [[-2.85, 0, -4.9], [2.85, 0.6, 4.95]] });
  reset();
  // 자동 모드: 카드를 한 장씩 사는 곳에 놓아 보여 주고, 마지막에 두 여우의 귀를 견준다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      say('사막여우와 북극여우 가운데 귀가 더 큰 여우는? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) begin('skip');
      await wait(500);
      while (idx < cards.length) {
        await until(() => !busy, 6e5);
        const c = now(), pl = PLACES.find((p) => p.id === c.at);
        hint(null); say(`${c.name}${(c.name.charCodeAt(c.name.length - 1) - 0xac00) % 28 ? '은' : '는'} ${pl.name}에 살아요.`);
        try {
          const from = c.g.position.clone(), s0 = c.g.scale.x, over = new THREE.Vector3(pl.x, 0.9, pl.z);
          await tween(800, (u) => { if (!c.placed) { c.g.position.lerpVectors(from, over, u); c.g.scale.setScalar(s0 + (0.95 - s0) * u); } });
          rings[pl.id].visible = true; await wait(200); rings[pl.id].visible = false;
          if (!c.placed) settle(c);
        } finally { rings[pl.id].visible = false; if (!c.placed) { c.g.position.copy(hold()); c.g.scale.setScalar(1.45); } }
        if (idx < cards.length) { hint(null); say(`${c.name}: ${c.note}.`); }
        await wait(1600);
      }
      await until(() => el.dataset.state === 'all', 6e5);
      await wait(2500);
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i) => {
      stage.root.updateMatrixWorld(true);
      if (what === 'card') return screenXY(lab, now().g);
      const pl = PLACES.find((p) => p.id === i); return screenXY(lab, new THREE.Vector3(pl.x, 0.9, pl.z));
    },
    now: () => now()?.at,
  };
}
