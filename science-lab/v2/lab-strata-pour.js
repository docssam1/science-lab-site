// 5-1 「지층과 화석」 01 — 층은 어떤 차례로 쌓일까요?
// 자갈, 모래, 진흙이 든 컵을 손가락으로 끌어(또는 톡 눌러) 물통에 차례로 붓는다.
// 고른 차례 그대로 층이 쌓이고, 먼저 쌓인 층이 어느 것인지 눌러서 찾는다.
import { dragger, onWall, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openS511, quiet } from './lab-s511-common.js';
import { autoRun } from './auto-run.js';

const SOIL = {
  gravel: { name: '자갈', ga: '자갈이', t: 0.55, layer: { k: 'gravel', s: 1.2 }, bits: [0x8d8f92, 0xd9cbb4, 0xa1674d, 0x6c7278], r: 0.065, n: 110, band: 0x5b6b7a },
  sand: { name: '모래', ga: '모래가', t: 0.55, layer: { k: 'sand' }, bits: [0xf0d39c, 0xc99a58, 0xdcb577], r: 0.03, n: 340, band: 0xc58b45 },
  mud: { name: '진흙', ga: '진흙이', t: 0.45, layer: { k: 'mud', c: 0x86694c }, bits: [0x7b644c, 0x9a8166, 0x6e573f], r: 0.022, n: 420, band: 0x6d4a2c },
};
const ORDER = ['mud', 'sand', 'gravel'], WHERE = ['맨 아래', '가운데', '맨 위'], NTH = ['첫째', '둘째', '셋째'];
const TW = 3.6, TH = 2.1, TD = 1.6, BASE = 1.3, FLOOR = BASE + 0.06, CUP = 0.68;

export async function mountStrataPour(el, opts = {}) {
  const lab = await openS511(el, {
    name: 'strata-pour', aria: '투명한 통과 자갈, 모래, 진흙이 든 컵 세 개. 컵을 손가락으로 끌어 통에 부을 수 있어요.',
    steps: ['예상하기', '세 가지 붓기', '차례 찾기'],
    choices: '<button type="button" class="btn" data-guess="맨 아래">맨 아래에<br>놓여요</button><button type="button" class="btn" data-guess="맨 위">맨 위에<br>놓여요</button>',
    cells: [['n', '부은 차례'], ['top', '맨 위에 있는 층']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['부은 차례', '흙', '놓인 곳'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const F = await import('../tools/textbook-3d/parts-s51-u01.js');
  const root = stage.root;
  stage.setView({ theta: -0.14, phi: 1.2, frame: [[-2.35, 0, -0.9], [2.35, 4.75, 2.55]] });
  stage.fitMargin = 1.0;
  deskMat(lab, root, 6.6, 5.0, { z: 0.8 });

  const stand = P.grp(root);
  P.box(stand, TW + 0.3, BASE - 0.02, TD + 0.14, P.paint(0x8a5a35), 0, (BASE - 0.02) / 2, 0, 0.06);
  P.box(stand, TW + 0.5, 0.1, TD + 0.3, P.paint(0xa8733f), 0, BASE - 0.05, 0, 0.03);
  shadows(stand);
  const tank = P.grp(root, 0, BASE, 0);
  F.tank(tank, TW, TH, TD);
  // 층은 종류마다 한 번만 만들어 두고, 부을 때 자리를 정해 키운다
  const layers = {};
  for (const key of ORDER) {
    const s = SOIL[key], g = P.grp(root, 0, FLOOR, 0);
    F.strata(g, { w: TW - 0.14, d: TD - 0.12, h: s.t, layers: [{ t: s.t, ...s.layer }], cover: 'none', joints: 0, wave: 0.03, rough: 0.45, res: 70, top: () => s.t });
    g.visible = false; g.traverse((o) => { o.userData.noFrame = true; o.userData.noShadow = true; });
    layers[key] = g;
  }

  const cups = ORDER.map((key, i) => {
    const s = SOIL[key], home = new THREE.Vector3((i - 1) * 1.4, 0, 1.95);
    const g = P.grp(root, home.x, home.y, home.z), tilt = P.grp(g, 0, 0.75 * CUP, 0), body = P.grp(tilt, 0, -0.75 * CUP, 0);
    body.scale.setScalar(CUP);
    F.paperCup(body, 0, 0, 0, 1, { c: 0xfbf7ee, level: 0.6, fill: key, band: s.band });
    // paperCup의 앞 세 조각은 컵 몸(옆, 테두리, 띠)이고 나머지가 담긴 알갱이다
    const full = body.children[0].children.slice(3);
    shadows(g);
    const grab = proxy(THREE, g, 1.3, 1.5, 1.2, 0, 0.6, 0);
    const tag = KIT.label(s.name, { size: 0.34 }); tag.position.set(home.x, 0.1, home.z + 0.75); root.add(tag);
    return { key, g, tilt, full, grab, home };
  });
  const front = () => cups.find((c) => !poured.includes(c.key));

  // 떨어지는 알갱이
  const MAXN = 420, geo = new THREE.IcosahedronGeometry(1, 0);
  const falls = new THREE.InstancedMesh(geo, P.matte(0xffffff), MAXN);
  falls.userData.noFrame = true; falls.userData.noShadow = true; falls.frustumCulled = false; falls.visible = false; root.add(falls);
  const dummy = new THREE.Object3D(), col = new THREE.Color();
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };

  let phase = 0, guess = '', poured = [], level = FLOOR, busy = false, rows = [];

  function stream(key, lip, u) {
    const s = SOIL[key]; falls.visible = u < 1; falls.count = s.n;
    for (let i = 0; i < s.n; i++) {
      const delay = (i / s.n) * 0.66, t = clamp((u - delay) / 0.3, 0, 1);
      const x = (rnd(i) - 0.5) * (TW - 0.5), z = (rnd(i + 999) - 0.5) * (TD - 0.4);
      const y1 = level + s.t * clamp(delay * 1.4, 0, 1);
      dummy.position.set(lip.x + (x - lip.x) * t * t, lip.y + (y1 - lip.y) * t * t, lip.z + (z - lip.z) * t);
      dummy.scale.setScalar(t > 0 && t < 1 ? s.r * (0.7 + 0.6 * rnd(i + 5)) : 0); dummy.rotation.set(rnd(i + 1) * 6, rnd(i + 2) * 6, 0); dummy.updateMatrix();
      falls.setMatrixAt(i, dummy.matrix); falls.setColorAt(i, col.set(s.bits[i % s.bits.length]));
    }
    falls.instanceMatrix.needsUpdate = true; if (falls.instanceColor) falls.instanceColor.needsUpdate = true;
  }
  function status() {
    read('n', poured.length ? poured.map((k) => SOIL[k].name).join('→') : '?');
    read('top', poured.length ? SOIL[poured[poured.length - 1]].name : '?');
    el.dataset.state = poured.join(',');
  }
  function guide() {
    const c = front(); if (!c) { hint(null); return; }
    hint({ from: () => c.g.position.clone().add(new THREE.Vector3(0, 0.8, 0.4)), to: () => new THREE.Vector3(0.4, BASE + TH + 0.2, 0.4), far: 0.8, label: '컵을 통 위로 끌어요' });
  }
  function pour(c) {
    if (busy || phase !== 1 || poured.includes(c.key)) return;
    busy = true; hint(null); lab.show();
    const s = SOIL[c.key], from = c.g.position.clone(), at = new THREE.Vector3(1.2, BASE + TH + 0.25, 0);
    const lip = new THREE.Vector3(0.6, BASE + TH + 0.75, 0);
    lab.tween(0.45, (u) => { c.g.position.lerpVectors(from, at, u); c.tilt.rotation.z = 1.9 * u; }, () => {
      const g = layers[c.key]; g.position.y = level; g.visible = true;
      lab.tween(1.7, (u) => { g.scale.y = Math.max(0.02, clamp((u - 0.18) / 0.8, 0, 1)); stream(c.key, lip, u); if (u > 0.6) c.full.forEach((m) => { m.visible = false; }); }, () => {
        g.scale.y = 1; falls.visible = false; level += s.t; poured.push(c.key); c.full.forEach((m) => { m.visible = false; });
        const i = poured.length - 1;
        rows.push([NTH[i], s.name, WHERE[i]]); table(rows); opts.onRecord?.(rows); status();
        lab.tween(0.45, (u) => { c.g.position.lerpVectors(at, c.home, u); c.tilt.rotation.z = 1.9 * (1 - u); }, () => {
          c.g.position.copy(c.home); c.tilt.rotation.z = 0; busy = false; next();
        });
      });
    });
  }
  function next() {
    if (poured.length < 3) {
      tip(`${SOIL[poured[poured.length - 1]].ga} ${poured.length === 1 ? '바닥에 쌓였어요' : '그 위에 쌓였어요'}. 다음 컵을 골라 부어요.`);
      guide();
    } else {
      phase = 2; step(2); hint(null);
      tip('세 층이 생겼어요! 가장 먼저 쌓인 층을 톡 눌러요.');
    }
  }
  function answer(k) {
    if (k === 0) {
      phase = 3; step(3);
      tip(`맞아요! ${SOIL[poured[0]].name} 층이 맨 아래예요. 먼저 넣은 것이 아래에 놓여요.${guess === '맨 아래' ? ' 예상도 맞았어요.' : ''}`);
    } else tip(`그 층은 ${NTH[k]}로 부었어요. 가장 먼저 부은 것은 ${SOIL[poured[0]].name}이에요. 그 층을 찾아 눌러요.`);
  }
  function choose(v) {
    guess = v; phase = 1; step(1); need(el, null);
    tip('컵 하나를 골라 통 위로 끌어 부어요. 톡 눌러도 부어져요.'); guide();
  }
  function reset() {
    lab.clear(); phase = 0; guess = ''; poured = []; level = FLOOR; busy = false; rows = []; table(rows); falls.visible = false;
    for (const k of ORDER) layers[k].visible = false;
    cups.forEach((c) => { c.g.position.copy(c.home); c.tilt.rotation.z = 0; c.full.forEach((m) => { m.visible = true; }); });
    hint(null); step(0); need(el, null); status();
    tip('맨 먼저 부은 흙은 어디에 놓일까요?');
  }
  // 층 누르기(차례 찾기)
  const slabs = [0, 1, 2].map(() => proxy(THREE, root, TW, 0.5, TD + 0.1, 0, 0, 0));
  function placeSlabs() { let y = FLOOR; poured.forEach((k, i) => { const t = SOIL[k].t; slabs[i].scale.y = t / 0.5; slabs[i].position.y = y + t / 2; slabs[i].updateMatrixWorld(); y += t; }); }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (r) => {
      if (busy) return null;
      if (phase === 1) {
        let best = null;
        for (const c of cups) { if (poured.includes(c.key)) continue; const h = r.intersectObject(c.grab)[0]; if (h && (!best || h.distance < best.d)) best = { cup: c, d: h.distance }; }
        return best;
      }
      if (phase === 2 || phase === 3) { placeSlabs(); const h = r.intersectObjects(slabs)[0]; return h ? { layer: slabs.indexOf(h.object) } : null; }
      return null;
    },
    down: (h, r) => {
      if (!h.cup) return;
      hint(null); const p = onWall(THREE, r, 1.05, pt); h.x0 = p ? p.x : 0; h.y0 = p ? p.y : 0; h.far = 0;
    },
    move: (h, r) => {
      if (!h.cup || busy) return;
      const p = onWall(THREE, r, 1.05, pt); if (!p) return;
      h.far = Math.max(h.far, Math.hypot(p.x - h.x0, p.y - h.y0));
      if (h.far < 0.15) return;
      h.cup.g.position.set(clamp(p.x, -2.3, 2.3), clamp(p.y - 0.5, 0, BASE + TH + 0.6), 1.05);
    },
    up: (h) => {
      if (!h.cup) { if (phase === 2) answer(h.layer); return; }
      const g = h.cup.g.position;
      if (h.far < 0.15 || (Math.abs(g.x) < 2.0 && g.y > BASE + 0.8)) pour(h.cup);
      else { g.copy(h.cup.home); tip('컵을 통 위까지 끌어 올려요.'); guide(); }
    },
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), reset });
  reset();

  // ── 자동 모드: 컵을 톡 누른 것처럼 차례로 붓는다. 층 고르기는 아이 몫으로 남긴다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      click('[data-act="reset"]');
      await until(() => guess, 3500);
      if (!guess) choose('—');
      hint(null); say('컵을 하나씩 통에 부어요.');
      for (const c of cups) {
        await wait(1200);
        if (!poured.includes(c.key)) pour(c);
        await until(() => poured.includes(c.key) && !busy, 10000);
        hint(null);
      }
      await until(() => phase === 3, 4000);
      if (phase === 2) say(`먼저 부은 ${SOIL[poured[0]].name} 층이 맨 아래예요. 먼저 넣은 것이 아래에 놓여요.`);
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
