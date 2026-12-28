// 3-1 식물의 생활 「부레옥잠 연못에 식물 심기」
// 선반의 식물 네 가지를 끌어, 땅·물가·물 가운데 알맞게 사는 곳에 심는다. 연못 모형은 scenes/_pond.js.
import { openMagLab, dragger, onWall, shadows, proxy, clamp, reduced } from './lab-mag-common.js';
import { addCss, plate, mover, smooth, screenXY, setPressed, need, fontReady } from './lab-s313-common.js';
import { autoRun } from './auto-run.js';

const PLANTS = [
  { id: 'hyacinth', name: '부레옥잠', ok: ['물가', '물'], spot: 0.95, z: 0.55, place: '물 위', look: '물에 떠서 살아요' },
  { id: 'lily', name: '수련', ok: ['물'], spot: -0.3, z: 0.35, place: '물', look: '뿌리는 바닥에, 잎은 물 위에' },
  { id: 'hydrilla', name: '검정말', ok: ['물'], spot: 1.75, z: 0.85, place: '물속', look: '몸 전체가 물에 잠겨요' },
  { id: 'cattail', name: '부들', ok: ['물가'], spot: -1.45, z: 0.45, place: '물가', look: '물가에서 곧게 자라요' },
];
const WRONG = {
  hyacinth: { 땅: '땅에서는 시들어요. 부레옥잠은 어디에서 살까요?' },
  lily: { 땅: '땅에서는 시들어요. 수련은 물에서 살아요.', 물가: '여기는 물이 너무 얕아요. 더 깊은 곳을 찾아봐요.' },
  hydrilla: { 땅: '땅에서는 말라 버려요. 검정말은 물속에서 살아요.', 물가: '얕은 곳에서는 잠기지 못해요. 더 깊은 곳을 찾아봐요.' },
  cattail: { 땅: '부들은 물이 있는 곳에 뿌리를 내려요.', 물: '물이 너무 깊어서 잠겨요. 얕은 곳을 찾아봐요.' },
};
const zoneOf = (x) => (x < -1.95 ? '땅' : x < -0.85 ? '물가' : '물');
const SHELF = [[-1.85, 3.02], [-0.62, 3.02], [0.62, 3.02], [1.85, 3.02]];
const GROWN = 1.25;
const TRAYS = { hyacinth: { s: 1.3, dy: 0.56 }, lily: { s: 1.2, dy: 0.05 }, hydrilla: { s: 1.3, dy: 0.08 }, cattail: { s: 0.8, dy: 0.08 } };

export async function mountPondPlant(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'pondplant', aria: '연못 단면과 선반 위의 식물 네 가지. 식물을 끌어 알맞게 사는 곳에 심어요.',
    steps: ['예상하기', '심기', '결과 보기'],
    choices: '<button type="button" class="btn" data-guess="land" aria-pressed="false">땅에서 살아요</button><button type="button" class="btn" data-guess="edge" aria-pressed="false">물가에 뿌리내려요</button><button type="button" class="btn" data-guess="float" aria-pressed="false">물에 떠서 살아요</button>',
    cells: [['plant', '고른 식물'], ['count', '심은 식물']],
    buttons: '<button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['식물', '사는 곳', '사는 모습'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s313-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [M] = await Promise.all([import('../scenes/_pond.js'), fontReady('부레옥잠수련검정말부들땅물가')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  const pond = M.pond(); world.add(pond);
  pond.userData.surface.material.opacity = 0.3;

  // 선반
  const shelf = new THREE.Mesh(KIT.roundedBoxGeometry(5.1, 0.14, 1.0, 0.05, 2), P.matte(0xc99a5f, { roughness: 0.75 }));
  shelf.position.set(0, 2.9, 0.1); shelf.castShadow = false; shelf.receiveShadow = true; world.add(shelf);

  const make = (id) => {
    if (id === 'hyacinth') return M.hyacinth();
    if (id === 'lily') { const g = M.waterLily(); g.userData.place(0.45); return g; }
    if (id === 'hydrilla') return M.hydrilla(0.62);
    return M.cattail(1.55);
  };
  const plants = PLANTS.map((p, i) => {
    const holder = new THREE.Group(); world.add(holder);
    const g = make(p.id); holder.add(g);
    const T = TRAYS[p.id];
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.27, 0.14, 40), P.matte(0x8f5a3c, { roughness: 0.7 })); pot.position.set(SHELF[i][0], SHELF[i][1], 0.1); world.add(pot);
    const tag = plate(lab, world, p.name, { h: 0.34 }); tag.position.set(SHELF[i][0], 2.64, 0.66);
    const grab = proxy(THREE, holder, 1.25, 1.35, 1.0, 0, 0.3, 0);
    const home = new THREE.Vector3(SHELF[i][0], SHELF[i][1] + T.dy, 0.1);
    return { ...p, holder, g, grab, pot, tag, home, small: T.s, done: false };
  });
  const zoneTags = [['땅', -2.45], ['물가', -1.4], ['물', 0.7]].map(([t, x]) => { const m = plate(lab, world, t, { h: 0.38, bg: '#243184', color: '#ffffff', border: '#ffffff' }); m.position.set(x, 0.26, 1.2); return m; });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.34), new THREE.MeshBasicMaterial({ color: 0xffc94a, transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false }));
  glow.position.set(0, 1.12, 1.19); glow.visible = false; glow.userData.noShadow = true; glow.userData.noFrame = true; glow.renderOrder = 5; world.add(glow);
  const SPAN = { 땅: [-2.95, -1.95], 물가: [-1.95, -0.85], 물: [-0.85, 2.7] };

  let guess = null, rows = [], started = false, demo = false;
  const shown = new WeakSet();   // 자동 모드가 심어 보인 줄(아이 기록으로 저장하지 않는다)
  const count = () => read('count', `${plants.filter((p) => p.done).length}/${plants.length}`);
  const shelve = (p) => { p.holder.position.copy(p.home); p.holder.scale.setScalar(p.small); if (p.id === 'lily') p.g.userData.place(0.45); p.holder.rotation.z = 0; };
  const restY = (p, x) => (p.id === 'hyacinth' ? M.SURF : M.bottomAt(x));
  const hyHint = () => hint({ from: () => new THREE.Vector3(plants[0].home.x, 3.4, 0.1), to: () => new THREE.Vector3(plants[0].spot, 1.1, 0), label: '연못으로 끌어요', far: 0.75 });
  function plant(p) {
    p.done = true; p.pot.visible = false; p.tag.visible = false; hint(null);
    const from = p.holder.position.clone(), s0 = p.holder.scale.x, x = p.spot, to = new THREE.Vector3(x, restY(p, x), p.z);
    if (p.id === 'lily') p.g.userData.place(M.SURF - M.bottomAt(x));
    move.add(0.55, (u) => { const e = smooth(u); p.holder.position.lerpVectors(from, to, e); p.holder.position.y += Math.sin(Math.PI * e) * 0.3; p.holder.scale.setScalar(s0 + ((p.id === 'cattail' ? 1 : p.id === 'hydrilla' ? 1.55 : GROWN) - s0) * e); });
    started = true; count();
    rows = [...rows, [p.name, p.place, p.look]]; table(rows);
    if (demo) shown.add(rows.at(-1)); else opts.onRecord?.(rows.filter((r) => !shown.has(r)));
    const said = p.id === 'hyacinth' && guess !== 'skip' ? (guess === 'float' ? '예상이 맞았어요! ' : '예상과 달랐네요. ') : '';
    if (plants.every((q) => q.done)) { shelf.visible = false; step(3); el.dataset.state = 'done'; tip('사는 곳에 따라 식물의 생김새가 달라요. 연못 식물을 모두 심었어요!'); }
    else tip(`${said}${p.name}: ${p.look}.`);
  }
  function wilt(p, zone) {
    const x = clamp(p.holder.position.x, ...SPAN[zone].map((v, i) => v + (i ? -0.35 : 0.35)));
    const from = p.holder.position.clone(), s0 = p.holder.scale.x, y = zone === '땅' ? M.bottomAt(x) + (p.id === 'hyacinth' ? 0.3 : 0) : M.bottomAt(x), to = new THREE.Vector3(x, y, 0.6);
    move.add(0.35, (u) => { const e = smooth(u); p.holder.position.lerpVectors(from, to, e); p.holder.scale.setScalar(s0 + (1 - s0) * e); }, () => {
      move.add(0.8, (u) => { p.holder.rotation.z = -0.7 * smooth(u); p.holder.scale.y = 1 - 0.4 * smooth(u); }, () => {
        move.add(0.6, () => {}, () => { const a = p.holder.position.clone(); move.add(0.4, (u) => { const e = smooth(u); p.holder.position.lerpVectors(a, p.home, e); p.holder.scale.setScalar(1 + (p.small - 1) * e); p.holder.rotation.z = -0.7 * (1 - e); }, () => shelve(p)); });
      });
    });
    tip(WRONG[p.id][zone]);
  }
  function reset() {
    move.clear(); guess = null; started = false; shelf.visible = true;
    plants.forEach((p) => { p.done = false; p.pot.visible = true; p.tag.visible = true; shelve(p); });
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    glow.visible = false; rows = []; table(rows); count(); read('plant', '?'); step(0); hint(null); el.dataset.state = 'guess';
    tip('부레옥잠은 어디에서 살까요?');
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (move.busy()) return null;
      const hit = ray.intersectObjects(plants.filter((p) => !p.done).map((p) => p.grab))[0];
      return hit ? { p: plants.find((p) => p.grab === hit.object) } : null;
    },
    down: (h) => {
      read('plant', h.p.name);
      if (!guess) { tip('먼저 부레옥잠이 사는 곳을 예상해서 골라요.'); need(el, '[data-guess]'); h.locked = true; return; }
      hint(null); tip(`${h.p.name}을 땅, 물가, 물 가운데 알맞은 곳에 놓아요.`);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const q = onWall(THREE, ray, 0.1, pt); if (!q) return;
      if (Math.hypot(q.x - h.p.home.x, q.y - h.p.home.y) > 0.45) h.moved = true;
      if (!h.moved) return;
      h.p.holder.position.set(clamp(q.x, -2.6, 2.4), clamp(q.y - 0.3, 0.1, 3.6), 0.4); h.p.holder.scale.setScalar(1);
      if (h.p.holder.position.y < 2.3) {
        const [a, b] = SPAN[zoneOf(h.p.holder.position.x)]; glow.visible = true; glow.scale.set(b - a - 0.06, 0.16, 1); glow.position.set((a + b) / 2, 0.54, 1.19);
      } else glow.visible = false;
    },
    up: (h) => {
      if (h.locked) return;
      glow.visible = false;
      if (!h.moved || h.p.holder.position.y >= 2.3) { shelve(h.p); tip('연못까지 끌어 내려요.'); if (!plants.some((p) => p.done)) hyHint(); return; }
      const zone = zoneOf(h.p.holder.position.x);
      if (h.p.ok.includes(zone)) plant(h.p); else wilt(h.p, zone);
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) {
      guess = b.dataset.guess; setPressed(el, '[data-guess]', b);
      step(1); el.dataset.state = 'go'; tip('선반의 식물을 끌어 연못의 알맞은 곳에 심어요.'); hyHint();
    } else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  let t = 0;
  const hydr = plants[2].g;
  stage.update = (dt, time, raw) => {
    const d = Math.min(raw ?? dt, 0.1); move.tick(d);
    if (started && !reduced()) { t += d; pond.userData.ripple(t); if (plants[2].done) hydr.userData.sway(t); if (plants[0].done && !move.busy()) plants[0].holder.position.y = M.SURF + Math.sin(t * 1.4) * 0.012; }
  };
  stage.setView({ theta: 0, phi: 1.12, frame: [[-2.62, 0.05, -0.8], [2.62, 4.25, 1.2]] });
  reset();

  // 자동 모드: 네 식물을 알맞은 곳에 심어 보여 준다. 보여 준 것은 아이의 기록으로 저장하지 않는다.
  // 자동 모드에서 예상할 시간이 지난 뒤에는 고르기 단추를 눌러도 기록이 바뀌지 않게 한다
  const lock = (on) => { el.querySelector('.mg-choices').style.pointerEvents = on ? 'none' : ''; };
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset(); demo = true;
      try {
        say('부레옥잠은 어디에서 살까요? 눌러서 예상해 봐요.');
        await until(() => guess, 3500);
        if (!guess) guess = 'skip';
        lock(true); step(1); el.dataset.state = 'go'; hint(null);
        for (const p of plants) {
          read('plant', p.name);
          say(`${p.name}을 ${p.place}에 심어요.`);
          await wait(1500);
          const from = p.holder.position.clone(), s0 = p.holder.scale.x, over = new THREE.Vector3(p.spot, 1.9, 0.4);
          await tween(1400, (u) => { p.holder.position.lerpVectors(from, over, u); p.holder.scale.setScalar(s0 + (1 - s0) * u); });
          plant(p);
          await until(() => !move.busy(), 30000);
          await wait(2800);
        }
      } finally {
        demo = false; lock(false);
        plants.forEach((p) => { if (!p.done) shelve(p); });
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, id) => {
      if (what === 'plant') { const p = plants.find((q) => q.id === id); return screenXY(lab, new THREE.Vector3(p.home.x, p.home.y + 0.3, 0.1)); }
      return screenXY(lab, new THREE.Vector3(id, 1.1, 0.1));
    },
  };
}
