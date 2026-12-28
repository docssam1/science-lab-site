// 5-1 「지층과 화석」 01 — 이암, 사암, 역암 관찰하기.
// 돋보기를 손가락으로 끌어 세 암석 위에 가져가면 교재의 확대 모습이 보인다.
// 다 본 뒤에는 알갱이가 작은 것부터 암석을 차례로 누른다.
import { dragger, onFloor, proxy, shadows, deskMat, clamp } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openS511, quiet } from './lab-s511-common.js';
import { autoRun } from './auto-run.js';

const ASSET = 'https://docssam1.github.io/science-lab-assets/textbook/s51-u01/';
const INFO = {
  mud: { name: '이암', look: '알갱이가 잘 안 보여요', main: '진흙' },
  sand: { name: '사암', look: '작은 알갱이가 빽빽해요', main: '모래' },
  gravel: { name: '역암', look: '크고 작은 알갱이가 섞여 있어요', main: '자갈 (모래, 진흙도 섞여요)' },
};
// 가, 나, 다 자리에 놓는 암석
const SPOTS = [['sand', '가', -1.75], ['gravel', '나', 0], ['mud', '다', 1.75]];
const SHAPE = { mud: { sd: 4.2, sh: [1.25, 0.66, 1.02] }, sand: { sd: 2.1, sh: [1.22, 0.8, 1] }, gravel: { sd: 7.7, sh: [1.22, 0.86, 1] } };
const HOME = { x: 0, z: 2.25 }, LY = 1.25;

export async function mountRockLens(el, opts = {}) {
  const lab = await openS511(el, {
    name: 'rock-lens', aria: '책상 위의 암석 세 개와 돋보기. 돋보기를 손가락으로 끌어 암석 위에 가져갈 수 있어요.',
    steps: ['예상하기', '돋보기로 보기', '차례 정하기'],
    choices: '<button type="button" class="btn" data-guess="가">가</button><button type="button" class="btn" data-guess="나">나</button><button type="button" class="btn" data-guess="다">다</button>',
    cells: [['name', '보고 있는 암석'], ['main', '주로 이루는 알갱이']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['암석', '돋보기로 본 모습', '알갱이'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [F, K] = await Promise.all([import('../tools/textbook-3d/parts-s51-u01.js'), import('../tools/textbook-3d/parts-s51-u02.js')]);
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.86, frame: [[-2.55, 0, -0.7], [2.55, 2.9, 2.7]] });
  stage.fitMargin = 1.0;
  deskMat(lab, root, 7.2, 5.0, { z: 0.5 });

  const loader = new THREE.TextureLoader();
  const rocks = SPOTS.map(([kind, mark, x]) => {
    const g = P.grp(root, x, 0, 0);
    F.chunk(g, kind, 0, 0, 0, 0.73, { ...SHAPE[kind], seg: 250 });
    shadows(g);
    const hit = proxy(THREE, g, 1.72, 1.3, 1.6, 0, 0.6, 0);
    const tag = KIT.label(mark, { size: 0.36 }); tag.position.set(x, 0.12, 1.1); root.add(tag);
    const tex = loader.load(`${ASSET}zoom-${kind}.webp`); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const zoom = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false }));
    zoom.scale.set(2.25, 2.2, 1); zoom.position.set(clamp(x, -1.45, 1.45), 2.2, -0.35); zoom.renderOrder = 30; zoom.visible = false;
    zoom.userData.noFrame = true; root.add(zoom);
    return { kind, mark, x, g, hit, tag, zoom };
  });

  const lens = P.grp(root, HOME.x, LY, HOME.z);
  K.magnifier(lens, 0, 0, 0, { r: 0.55, s: 1, spin: -0.75 });
  lens.traverse((o) => { o.userData.noFrame = true; });
  const lensBox = proxy(THREE, lens, 1.7, 0.6, 1.7, -0.15, 0, 0.2);

  let phase = 0, guess = '', seen = new Set(), rows = [], over = null, dwell = 0, held = false, order = [];

  function name(r) { return seen.has(r.kind) ? `${r.mark} ${INFO[r.kind].name}` : r.mark; }
  function relabel(r, extra = '') { KIT.relabel(r.tag, extra ? `${extra} ${name(r)}` : name(r), { size: 0.36 }); }
  // 눈에 보이는 대로 — 카메라에서 돋보기 가운데를 지나는 선이 암석 높이에서 닿는 곳
  const MID = 0.65, tmp = new THREE.Vector3();
  const along = (from, y) => tmp.copy(from).sub(stage.camera.position).multiplyScalar((y - stage.camera.position.y) / (from.y - stage.camera.position.y)).add(stage.camera.position);
  const under = () => { const g = along(lens.position, MID); return rocks.find((r) => Math.hypot(g.x - r.x, g.z) < 0.85) || null; };
  function show(r) {
    over = r; dwell = 0;
    rocks.forEach((o) => { o.zoom.visible = o === r; });
    read('name', r ? name(r) : '?'); read('main', r && seen.has(r.kind) ? INFO[r.kind].main : '?');
    el.dataset.over = r ? r.kind : '';
  }
  function record(r) {
    if (!r || seen.has(r.kind) || phase !== 1) return;
    seen.add(r.kind); relabel(r); const i = INFO[r.kind];
    rows.push([`${r.mark} ${i.name}`, i.look, i.main]); table(rows); opts.onRecord?.(rows);
    read('name', name(r)); read('main', i.main);
    const left = 3 - seen.size;
    tip(`${i.name}이에요. ${i.look}. ${left ? '다른 암석도 돋보기로 봐요.' : '손을 떼요.'}`);
  }
  function guide() {
    const r = rocks.find((o) => !seen.has(o.kind)); if (!r) return;
    hint({ from: () => lens.position.clone(), to: () => along(new THREE.Vector3(r.x, MID, 0), LY).clone(), far: 0.8, label: '돋보기를 끌어요' });
  }
  function toOrder() {
    phase = 2; step(2); show(null); lens.visible = false; hint(null);
    tip('알갱이가 작은 암석부터 차례로 눌러요.');
  }
  function pickOrder(r) {
    const want = ['mud', 'sand', 'gravel'][order.length];
    if (order.includes(r.kind)) return;
    if (r.kind !== want) { tip(`알갱이가 더 작은 암석이 있어요. 표를 보고 다시 눌러요.`); return; }
    order.push(r.kind); relabel(r, `${order.length}.`);
    if (order.length < 3) { tip(`좋아요! 그다음으로 작은 암석을 눌러요.`); return; }
    phase = 3; step(3);
    const first = SPOTS.find(([k]) => k === 'mud')[1];
    tip(`이암, 사암, 역암 차례로 알갱이가 커져요. 색이 아니라 알갱이 크기로 나눠요.${guess === first ? ' 예상도 맞았어요.' : ''}`);
  }
  function choose(v) {
    guess = v; phase = 1; step(1); need(el, null);
    tip('돋보기를 끌어 암석 위에 가져가요.'); guide();
  }
  function reset() {
    phase = 0; guess = ''; seen = new Set(); rows = []; order = []; held = false; table(rows);
    lens.visible = true; lens.position.set(HOME.x, LY, HOME.z); rocks.forEach((r) => relabel(r));
    hint(null); step(0); need(el, null); show(null);
    tip('알갱이가 가장 작은 암석은 어느 것일까요?');
  }
  lab.frames.add((dt) => {
    if (phase !== 1 || !over || seen.has(over.kind)) return;
    dwell += dt; if (dwell > 0.5) record(over);
  });
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (r) => {
      if (phase === 1) return r.intersectObject(lensBox).length ? { lens: true } : null;
      if (phase === 2) { let best = null; for (const o of rocks) { const h = r.intersectObject(o.hit)[0]; if (h && (!best || h.distance < best.d)) best = { rock: o, d: h.distance }; } return best; }
      return null;
    },
    down: (h, r) => {
      if (!h.lens) return;
      hint(null); held = true; const p = onFloor(THREE, r, LY, pt); h.dx = p ? lens.position.x - p.x : 0; h.dz = p ? lens.position.z - p.z : 0;
    },
    move: (h, r) => {
      if (!h.lens || phase !== 1) return;
      const p = onFloor(THREE, r, LY, pt); if (!p) return;
      lens.position.set(clamp(p.x + h.dx, -2.3, 2.3), LY, clamp(p.z + h.dz, -0.6, 2.3));
      const u = under(); if (u !== over) show(u);
    },
    up: (h) => {
      if (h.rock) { pickOrder(h.rock); return; }
      held = false; if (phase !== 1) return;
      record(under());
      if (seen.size === 3) { toOrder(); return; }
      if (!over) tip('돋보기를 암석 위에 놓아요.');
      guide();
    },
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), reset });
  reset();

  // ── 자동 모드: 돋보기를 암석마다 옮긴다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      click('[data-act="reset"]');
      await until(() => guess, 3500);
      if (!guess) choose('—');
      for (const r of rocks) {
        hint(null); say(`돋보기를 ${r.mark} 암석 위에 가져가요.`);
        const a = lens.position.clone(), b = along(new THREE.Vector3(r.x, MID, 0), LY).clone();
        await tween(1500, (u) => { lens.position.lerpVectors(a, b, u); const o = under(); if (o !== over) show(o); });
        await until(() => seen.has(r.kind), 2000);
        if (!seen.has(r.kind)) { show(r); record(r); }
        say(`${INFO[r.kind].name}이에요. ${INFO[r.kind].look}.`);
        await wait(2500);
      }
      if (phase === 1) toOrder();
      // 차례 누르기: 아이가 먼저 누를 틈을 주고, 안 누르면 보여 준다
      await until(() => order.length > 0, 4000);
      if (order.length) return;
      say('알갱이가 작은 암석부터 눌러 볼게요.');
      for (const kind of ['mud', 'sand', 'gravel']) {
        await wait(1500);
        pickOrder(rocks.find((r) => r.kind === kind));
      }
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
