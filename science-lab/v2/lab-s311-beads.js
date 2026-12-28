// 3-1 Ⅰ 힘과 우리 생활 「귤은 바둑돌 몇 개와 무게가 같을까요?」
// 물건을 왼쪽 접시로 끌어 올리고, 바둑돌 그릇을 누르거나 끌어 오른쪽 접시를 채운다. 수평이 되면 표에 적힌다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, shadows, proxy, deskMat, clamp, reduced, drop } from './lab-mag-common.js';
import { fontReady, mover, smooth, screenXY } from './lab-s4212-common.js';
import { addCss311, choice, pressed, needChoice, clearNeed, onClicks } from './lab-s311-common.js';

const THINGS = [
  { id: 'eraser', name: '지우개', need: 9 },
  { id: 'orange', name: '귤', need: 26 },
  { id: 'apple', name: '사과', need: 40 },
];
const TOP = 3.0, ARM = 1.75, HANG = 1.75, FRONT = 0.95;

export async function mountBeadScale(el, opts = {}) {
  addCss311();
  const lab = await openMagLab(el, {
    name: 'bead-scale', aria: '양팔저울, 지우개와 귤과 사과, 바둑돌 그릇 두 개. 물건을 왼쪽 접시에 올리고 바둑돌을 오른쪽 접시에 올려요.',
    steps: ['예상하기', '무게 재기', '비교하기'],
    choices: choice('eraser', '지우개') + choice('orange', '귤') + choice('apple', '사과'),
    cells: [['obj', '왼쪽 접시'], ['n', '오른쪽 바둑돌'], ['state', '저울']],
    buttons: '<button type="button" class="btn" data-act="less">바둑돌 1개 빼기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['물건', '바둑돌'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s311-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [G] = await Promise.all([import('../tools/textbook-3d/parts-s31-u01.js'), fontReady('지우개귤사과개씩바둑돌')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 6.4, 5.4, { z: 0.8, color: 0xdcc69e });

  // ── 저울
  const wood = P.paint(0xdca96a), steel = P.metal(0xbfc7cf);
  P.box(world, 1.6, 0.22, 0.95, wood, 0, 0.11, -0.2, 0.08); P.cyl(world, 0.09, 0.13, TOP, P.metal(0x9aa4af), 0, TOP / 2, -0.2);
  P.line(world, [0, TOP, -0.1], [0, TOP - 0.7, -0.1], P.paint(0xd2553f), 0.022);
  P.box(world, 0.36, 0.14, 0.04, P.paint(0xf4eedf), 0, TOP - 0.86, -0.12, 0.02);
  const beam = new THREE.Group(); beam.position.set(0, TOP, -0.2); world.add(beam);
  P.box(beam, ARM * 2 + 0.2, 0.13, 0.13, wood, 0, 0, 0, 0.05); P.cyl(beam, 0.11, 0.11, 0.24, steel, 0, 0, 0).rotation.x = Math.PI / 2;
  const needle = new THREE.Group(); needle.position.set(0, TOP, -0.06); world.add(needle);
  P.line(needle, [0, 0, 0], [0, -0.9, 0], P.matte(0x26303c), 0.02);
  const pans = [-1, 1].map(() => {
    const g = new THREE.Group(); world.add(g);
    P.cyl(g, 0.86, 0.82, 0.07, P.metal(0xd4dbe1, { roughness: 0.35 }), 0, 0, 0); P.torus(g, 0.85, 0.035, steel, 0, 0.04, 0).rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3 + Math.PI / 2; P.line(g, [0.82 * Math.cos(a), 0.04, 0.82 * Math.sin(a)], [0, HANG, 0], P.matte(0x8a7f6c), 0.015); }
    P.torus(g, 0.06, 0.018, steel, 0, HANG - 0.03, 0);
    return g;
  });
  const setBeam = (a) => {
    beam.rotation.z = a; needle.rotation.z = a;
    pans.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(s * ARM * Math.cos(a), TOP + s * ARM * Math.sin(a) - HANG, -0.2); });
  };

  // ── 바둑돌
  const beadGeo = new THREE.SphereGeometry(0.11, 22, 14), black = P.paint(0x262b31), white = P.paint(0xf1efe8);
  const spots = [];
  for (const [r, k, lv] of [[0, 1, 0], [0.23, 6, 0], [0.45, 12, 0], [0.66, 16, 0], [0.12, 3, 1], [0.34, 9, 1], [0.54, 13, 1], [0.2, 5, 2]]) for (let j = 0; j < k; j++) { const t = j * 2 * Math.PI / k + r * 3; spots.push([r * Math.cos(t), 0.1 + lv * 0.11, r * Math.sin(t)]); }
  const bead = (parent, x, y, z, i) => { const m = new THREE.Mesh(beadGeo, i % 2 ? white : black); m.scale.y = 0.6; m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; };
  const onPan = spots.slice(0, 55).map((s, i) => { const m = bead(pans[1], s[0], s[1], s[2], i); m.visible = false; return m; });
  const BOWLS = [{ k: 1, x: 0.75, name: '1개씩' }, { k: 5, x: 2.25, name: '5개씩' }];
  const bowls = BOWLS.map((b) => {
    const g = new THREE.Group(); g.position.set(b.x, 0, 2.05); world.add(g);
    P.lathe(g, [[0, 0.02], [0.42, 0.02], [0.66, 0.3], [0.7, 0.46], [0.63, 0.47], [0.56, 0.3], [0.36, 0.12], [0, 0.12]], P.paint(0xa8673d, { side: THREE.DoubleSide }), 0, 0, 0);
    spots.slice(0, b.k === 1 ? 22 : 30).forEach((s, i) => bead(g, s[0] * 0.7, s[1] + 0.07, s[2] * 0.7, i));
    const tag = KIT.label(b.name, { size: 0.34 }); tag.position.set(0, 0.06, 0.95); g.add(tag);
    const grab = proxy(THREE, g, 1.45, 0.9, 1.5, 0, 0.35, 0);
    return { ...b, g, grab };
  });

  // ── 물건
  const things = THINGS.map((t, i) => {
    const g = new THREE.Group(); world.add(g);
    const inner = new THREE.Group(); g.add(inner);
    if (t.id === 'eraser') { const e = P.eraser(inner); e.scale.setScalar(0.75); e.position.y = 0.21; }
    else if (t.id === 'orange') G.orange(inner, 0, 0, 0, 1.05);
    else G.apple(inner, 0, 0, 0, 1.15);
    const home = new THREE.Vector3(-2.45 + i * 0.95, 0.03, [2.45, 1.75, 2.45][i]);
    g.position.copy(home);
    const tag = KIT.label(t.name, { size: 0.3 }); tag.position.set(0, -0.0, 0.55); g.add(tag);
    const grab = proxy(THREE, g, 0.95, 1.1, 0.95, 0, 0.45, 0);
    return { ...t, g, home, tag, grab };
  });
  shadows(world);
  const rings = pans.map((p) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.045, 10, 56), new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false })); r.rotation.x = Math.PI / 2; r.position.y = 0.06; r.visible = false; r.userData.noFrame = true; p.add(r); return r; });

  let guess = null, on = null, n = 0, ang = 0, clock = 0, ghost = null;
  const weighed = new Map();
  const want = () => { const diff = (on ? on.need : 0) - n; return diff ? Math.sign(diff) * Math.min(0.2, 0.06 + Math.abs(diff) * 0.012) : 0; };
  const stateWord = () => (!on && !n ? '비었어요' : want() > 0 ? '왼쪽이 내려가요' : want() < 0 ? '오른쪽이 내려가요' : '수평이에요');
  function refresh() {
    onPan.forEach((m, i) => { m.visible = i < n; });
    read('obj', on ? on.name : '비었어요'); read('n', `${n}개`); read('state', stateWord());
    el.querySelector('[data-read="state"]')?.classList.add('s311-long');
    el.querySelector('[data-act="less"]').disabled = !n;
  }
  function guide() {
    if (!guess || weighed.size === 3) return hint(null);
    if (!on) { el.dataset.hand = ''; const t = things.find((x) => !weighed.has(x.id)); return hint({ from: () => t.g, to: () => pans[0], label: '왼쪽 접시로 끌어요', far: 0.8 }); }
    if (n < on.need) { const b = bowls[on.need - n >= 5 ? 1 : 0]; el.dataset.hand = 'right'; return hint({ from: () => b.g, to: () => pans[1], label: n ? '더 올려요' : '눌러서 올려요', far: n ? 0 : 0.5 }); }
    hint(null);
  }
  function check() {
    refresh();
    if (!on) { guide(); return; }
    if (n === on.need) {
      weighed.set(on.id, n);
      const rows = THINGS.filter((t) => weighed.has(t.id)).map((t) => [t.name, `${weighed.get(t.id)}개`]);
      lab.rows = rows; table(rows); opts.onRecord?.(rows);
      if (weighed.size === 3) {
        step(3); el.dataset.state = 'all'; hint(null);
        tip(`바둑돌이 많을수록 무거워요. 사과가 가장 무거워요.${guess === 'skip' ? '' : guess === 'apple' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);   // 'skip': 자동 모드에서 예상을 안 누름
      } else {
        el.dataset.state = 'level'; tip(`수평! ${on.name} = 바둑돌 ${n}개. 다른 물건도 올려 봐요.`);
        el.dataset.hand = ''; const t = things.find((x) => !weighed.has(x.id)); hint({ from: () => t.g, to: () => pans[0], label: '다음 물건', far: 0.6 });
      }
      return;
    }
    el.dataset.state = 'weigh';
    tip(n < on.need ? `왼쪽이 내려가요. 바둑돌을 더 올려요.` : '오른쪽이 내려가요! 접시를 눌러 빼요.');
    guide();
  }
  function add(k) {
    if (!on) { tip('먼저 물건을 왼쪽 접시에 올려요.'); guide(); return; }
    const before = n; n = Math.min(55, n + k); refresh();
    for (let i = before; i < n; i++) { const m = onPan[i], y = spots[i][1]; move.add(0.25 + (i - before) * 0.04, (u) => { m.position.y = y + (1 - u * u) * 0.9; }); }
    check();
  }
  function less() { if (!n) return; n--; check(); }
  function back(t) {
    if (t.g.parent !== world) world.attach(t.g);
    const from = t.g.position.clone(); move.add(0.4, (u) => t.g.position.lerpVectors(from, t.home, smooth(u)), () => { t.tag.visible = true; });
  }
  function put(t) {
    if (on && on !== t) back(on);
    on = t; n = 0; pans[0].add(t.g); t.g.position.set(0, 0.04, 0); t.tag.visible = false; check();
  }
  function reset() {
    move.clear(); guess = null; pressed(el, null); weighed.clear(); lab.rows = []; table([]);
    if (ghost) { drop(ghost); ghost = null; }
    things.forEach((t) => { world.add(t.g); t.g.position.copy(t.home); t.tag.visible = true; });
    on = null; n = 0; ang = 0; setBeam(0); onPan.forEach((m, i) => { m.position.y = spots[i][1]; }); rings.forEach((r) => { r.visible = false; });
    refresh(); step(0); hint(null); el.dataset.state = 'guess';
    tip('셋 가운데 무엇이 가장 무거울까요?');
  }

  const pt = new THREE.Vector3(), far = new THREE.Vector3();
  const nearPan = (ray, i) => {
    ray.ray.at(10, far); const a = screenXY(lab, far);
    const c = screenXY(lab, pans[i].position.clone().setY(pans[i].position.y + 0.5));
    const e = screenXY(lab, pans[i].position.clone().setX(pans[i].position.x + 1));
    return Math.hypot(a[0] - c[0], a[1] - c[1]) < Math.abs(e[0] - screenXY(lab, pans[i].position)[0]) * 1.25;
  };
  function begin(v) {
    guess = v; pressed(el, guess); clearNeed(el); step(1); el.dataset.state = 'weigh';
    tip('물건 하나를 왼쪽 접시로 끌어 올려요.'); guide();
  }
  dragger(el, lab, {
    pick: (ray) => {
      const loose = things.filter((t) => t !== on);
      const list = [...loose.map((t) => t.grab), ...bowls.map((b) => b.grab)];
      const hit = ray.intersectObjects(list)[0];
      if (hit) return { thing: loose.find((t) => t.grab === hit.object), bowl: bowls.find((b) => b.grab === hit.object) };
      return n && nearPan(ray, 1) ? { pan: true } : null;
    },
    down: (h, ray) => {
      if (!guess) { tip('먼저 가장 무거울 것 같은 것을 골라요.'); needChoice(el); h.locked = true; return; }
      ray.ray.at(10, far); h.at = screenXY(lab, far); hint(null);
      if (h.thing) { world.attach(h.thing.g); h.thing.tag.visible = false; }
    },
    move: (h, ray) => {
      if (h.locked) return;
      ray.ray.at(10, far); const a = screenXY(lab, far);
      if (Math.hypot(a[0] - h.at[0], a[1] - h.at[1]) > 8) h.moved = true;
      if (!h.moved || h.pan) return;
      const p = onWall(THREE, ray, FRONT, pt); if (!p) return;
      p.set(clamp(p.x, -2.8, 2.8), clamp(p.y, 0.05, 3.6), p.z);
      if (h.thing) h.thing.g.position.set(p.x, p.y - 0.35, p.z);
      else {
        if (!ghost) { ghost = new THREE.Group(); world.add(ghost); spots.slice(0, h.bowl.k).forEach((s, i) => bead(ghost, s[0], s[1], s[2], i)); }
        ghost.position.copy(p);
      }
      rings[0].visible = !!h.thing && nearPan(ray, 0); rings[1].visible = !!h.bowl && nearPan(ray, 1);
    },
    up: (h) => {
      if (h.locked) return;
      const onLeft = rings[0].visible, onRight = rings[1].visible;
      rings.forEach((r) => { r.visible = false; });
      if (ghost) { drop(ghost); ghost = null; }
      if (h.pan) { less(); return; }
      if (h.thing) { if (onLeft || !h.moved) put(h.thing); else { back(h.thing); guide(); } return; }
      if (onRight || !h.moved) add(h.bowl.k); else guide();
    },
  });
  onClicks(el, stage, (b) => {
    if (b.dataset.guess && !guess) begin(b.dataset.guess);
    else if (b.dataset.act === 'less') less();
    else if (b.dataset.act === 'again') reset();
  });
  stage.update = (dt, t, raw) => {
    const d = Math.min(raw ?? dt, 0.1); move.tick(d); clock += d;
    const w = want();
    ang = reduced() ? w : ang + (w - ang) * (1 - Math.exp(-d * 6));
    setBeam(ang);
  };
  stage.setView({ theta: 0, phi: 1.08, frame: [[-2.95, 0, -0.8], [2.95, 3.35, 2.95]] });
  reset();
  // 자동 모드: 지우개 → 귤 → 사과를 왼쪽 접시에 올리고, 수평이 될 때까지 바둑돌을 5개씩, 1개씩 올린다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      say('셋 가운데 무엇이 가장 무거울까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) begin('skip');
      await wait(600);
      for (const t of things) {
        if (weighed.has(t.id)) continue;
        hint(null); say(`${t.name}${t.id === 'orange' ? '을' : '를'} 왼쪽 접시에 올려요.`);
        if (on !== t) {
          try {
            world.attach(t.g); t.tag.visible = false;
            const from = t.g.position.clone(), over = pans[0].position.clone(); over.y += 0.5; over.z = FRONT * 0.4;
            await tween(1000, (u) => t.g.position.lerpVectors(from, over, u));
            put(t);
          } finally { if (on !== t) back(t); }
        }
        await wait(1000);
        while (n < t.need) { hint(null); add(t.need - n >= 5 ? 5 : 1); hint(null); await wait(550); }
        if (weighed.size < 3) { hint(null); say(`수평! ${t.name} = 바둑돌 ${n}개예요.`); }
        await wait(2400);
      }
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i = 0) => {
      stage.root.updateMatrixWorld(true);
      if (what === 'thing') return screenXY(lab, things[i].g.localToWorld(new THREE.Vector3(0, 0.35, 0)));
      if (what === 'bowl') return screenXY(lab, bowls[i].g.localToWorld(new THREE.Vector3(0, 0.3, 0)));
      return screenXY(lab, pans[i].localToWorld(new THREE.Vector3(0, 0.4, 0)));
    },
  };
}
