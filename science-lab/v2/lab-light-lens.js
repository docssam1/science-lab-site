// 5-1 「빛의 성질」 02 — 나란한 빛을 두 렌즈에 비추어 보아요.
// 렌즈를 손가락으로 끌어 세 줄기 빛 위에 놓는다. 빛이 꺾이는 길은 렌즈의 두 둥근 면에서
// 굴절(유리 1.5)을 계산해 그려서, 끄는 동안에도 렌즈 자리에 맞게 바뀐다.
import { dragger, onFloor, proxy, shadows, clamp } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openS511, makeRay, dashed, quiet, deg } from './lab-s511-common.js';
import { autoRun } from './auto-run.js';

const HY = 0.26, X0 = -2.75, X1 = 2.95, ZS = [-0.5, 0, 0.5], HALF = 0.85, TRAY = 2.05;
const NAME = { convex: '볼록 렌즈', concave: '오목 렌즈' };
const RESULT = { none: '그대로 나란히 가요', convex: '가운데로 모여요', concave: '바깥으로 퍼져요' };

export async function mountLightLens(el, opts = {}) {
  const lab = await openS511(el, {
    name: 'light-lens', aria: '흰 종이 위에 나란한 빛 세 줄기와 볼록 렌즈, 오목 렌즈. 렌즈를 손가락으로 끌어 빛 위에 놓을 수 있어요.',
    steps: ['예상하기', '볼록 렌즈', '오목 렌즈'],
    choices: '<button type="button" class="btn" data-guess="모여요">가운데로<br>모여요</button><button type="button" class="btn" data-guess="퍼져요">바깥으로<br>퍼져요</button><button type="button" class="btn" data-guess="그대로예요">그대로<br>나란해요</button>',
    cells: [['lens', '놓은 렌즈'], ['ray', '나란한 빛']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['렌즈', '빛의 모양'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const K = await import('../tools/textbook-3d/parts-s51-u02.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.5, frame: [[-3.55, 0, -1.15], [3.05, 0.5, 2.95]] });
  stage.fitMargin = 1.0;

  const paper = P.box(root, 7.4, 0.06, 5.0, P.matte(0xfdfcf6), -0.2, -0.03, 0.85, 0.02);
  paper.receiveShadow = true; paper.userData.noFrame = true;

  const box = P.grp(root);
  P.box(box, 0.72, 0.42, 1.65, P.paint(0x40564a), -3.18, 0.23, 0, 0.08);
  for (const z of ZS) P.cyl(box, 0.085, 0.085, 0.22, P.metal(0xd9b45a), -2.77, HY, z, 24).rotation.z = Math.PI / 2;
  shadows(box);

  const rays = ZS.map(() => makeRay(THREE, root, { top: true, r: 0.028 }));
  // 렌즈를 놓을 자리
  const slot = [dashed(THREE, root, 0x8b93ab, 0.016, 2), dashed(THREE, root, 0x8b93ab, 0.016, 2), dashed(THREE, root, 0x8b93ab, 0.016, 2), dashed(THREE, root, 0x8b93ab, 0.016, 2)];
  { const a = 0.38, b = HALF + 0.08, c = [[-a, 0.03, -b], [a, 0.03, -b], [a, 0.03, b], [-a, 0.03, b]]; slot.forEach((l, i) => l.set(c[i], c[(i + 1) % 4])); }

  const lens = ['convex', 'concave'].map((kind, i) => {
    const shape = K.lensShape(kind, { half: HALF, R: kind === 'convex' ? 2.5 : 2.3, mid: kind === 'convex' ? 0.12 : 0.18 });
    const g = P.grp(root), flat = P.grp(g);
    K.lensMesh(flat, shape, { depth: 0.36 });
    flat.rotation.x = Math.PI / 2; flat.position.y = 0.19; // 옆선이 위에서 보이게 눕힌다
    const grab = proxy(THREE, g, 0.95, 0.6, HALF * 2 + 0.2, 0, HY, 0);
    const home = new THREE.Vector3(i ? 0.85 : -0.85, 0, TRAY);
    g.position.copy(home);
    const tag = KIT.label(NAME[kind], { size: 0.33 }); tag.position.set(home.x + (i ? 1.25 : -1.25), 0.25, TRAY); root.add(tag);
    return { kind, shape, g, grab, home };
  });

  let phase = 0, guess = '', on = 0, rows = [], seen = new Set();

  // 지금 빛이 지나는 렌즈(빛 위에 걸친 것)
  const inBeam = () => lens.find((l) => Math.abs(l.g.position.x) < 1.6 && Math.abs(l.g.position.z) < HALF + 0.45) || null;
  const placed = () => lens.find((l) => l.g.position.lengthSq() < 0.001) || null;
  function draw() {
    const l = inBeam();
    ZS.forEach((z, i) => {
      if (on <= 0) { rays[i].clear(); return; }
      let pts = [[X0, HY, z], [X1, HY, z]];
      if (l) {
        const lx = l.g.position.x, lz = l.g.position.z, rel = z - lz;
        if (Math.abs(rel) < HALF - 0.02) pts = K.traceLens(l.shape, rel, X0 - lx, X1 - lx).pts.map(([x, y]) => [x + lx, HY, y + lz]);
      }
      if (on < 1) {
        const end = X0 + (X1 - X0) * on;
        pts = [[X0, HY, z], [end, HY, z]];
      }
      rays[i].set(pts, on >= 1 ? (pts.length > 2 ? [[0, 0.55], [pts.length - 2, 0.5]] : [[0, 0.22], [0, 0.74]]) : []);
    });
    const p = placed(), k = p ? p.kind : l ? null : 'none';
    read('lens', on < 1 ? '?' : p ? NAME[p.kind] : l ? '옮기는 중' : '없어요');
    read('ray', on < 1 || !k ? '?' : RESULT[k]);
    el.dataset.state = k || 'moving';
  }
  const record = () => {
    const p = placed(), k = p ? p.kind : inBeam() ? '' : 'none';
    if (k && !seen.has(k)) { seen.add(k); rows.push([p ? NAME[k] : '렌즈가 없을 때', RESULT[k]]); table(rows); opts.onRecord?.(rows); }
  };
  function guide() {
    const next = !seen.has('convex') ? lens[0] : !seen.has('concave') ? lens[1] : null;
    step(!seen.has('convex') ? 1 : !seen.has('concave') ? 2 : 3);
    if (!next) { hint(null); return; }
    hint({ from: () => next.g.position.clone().add(new THREE.Vector3(0, HY + 0.15, 0.3)), to: () => new THREE.Vector3(0, HY, 0), far: 0.75, label: `${NAME[next.kind]}를 끌어 놓아요` });
  }
  function choose(v) {
    guess = v; phase = 1; step(1); need(el, null);
    tip('나란한 빛 세 줄기를 켰어요.');
    lab.tween(0.9, (u) => { on = u; draw(); }, () => {
      on = 1; draw(); record(); guide();
      tip('렌즈가 없으면 빛이 나란히 가요. 볼록 렌즈를 점선 자리로 끌어요.');
    });
  }
  function release(l) {
    if (l.g.position.distanceTo(new THREE.Vector3(0, 0, 0)) < 1.0) {
      for (const o of lens) if (o !== l && Math.abs(o.g.position.z - TRAY) > 0.1) o.g.position.copy(o.home);
      l.g.position.set(0, 0, 0);
    } else l.g.position.copy(l.home);
    draw(); record();
    const p = placed();
    if (seen.has('convex') && seen.has('concave')) {
      step(3); hint(null);
      tip(`볼록 렌즈는 빛을 모으고, 오목 렌즈는 빛을 퍼지게 해요. ${p ? '가운데 빛은 꺾이지 않았어요.' : ''}`.trim());
      return;
    }
    if (!p) tip('렌즈를 점선 자리에 놓아요.');
    else if (p.kind === 'convex') tip(`${guess === '모여요' ? '예상이 맞았어요! ' : ''}빛이 가운데로 모였어요. 이번에는 오목 렌즈를 놓아요.`);
    else tip('빛이 바깥으로 퍼졌어요. 이번에는 볼록 렌즈를 놓아요.');
    guide();
  }
  function reset() {
    lab.clear(); phase = 0; guess = ''; on = 0; rows = []; seen = new Set(); table(rows);
    lens.forEach((l) => l.g.position.copy(l.home)); hint(null); step(0); need(el, null); draw();
    tip('볼록 렌즈에 나란한 빛을 비추면, 빛은 어떻게 될까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (r) => {
      if (phase < 1 || on < 1) return null;
      let best = null;
      for (const l of lens) { const h = r.intersectObject(l.grab)[0]; if (h && (!best || h.distance < best.d)) best = { l, d: h.distance }; }
      return best;
    },
    down: (h, r) => {
      hint(null); const p = onFloor(THREE, r, HY, pt);
      h.dx = p ? h.l.g.position.x - p.x : 0; h.dz = p ? h.l.g.position.z - p.z : 0;
      // 다른 렌즈가 빛 위에 있으면 먼저 제자리로
      for (const o of lens) if (o !== h.l) o.g.position.copy(o.home);
    },
    move: (h, r) => {
      const p = onFloor(THREE, r, HY, pt); if (!p) return;
      h.l.g.position.set(clamp(p.x + h.dx, -1.7, 1.7), 0, clamp(p.z + h.dz, -0.35, TRAY)); draw();
    },
    up: (h) => release(h.l),
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), reset });
  reset();

  // ── 자동 모드: 렌즈를 점선 자리로 옮기고 놓는다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      click('[data-act="reset"]');
      await until(() => guess, 3500);
      if (!guess) choose('—');
      await until(() => seen.has('none'), 5000);
      hint(null); await wait(2000);
      for (const l of lens) {
        say(`${NAME[l.kind]}를 점선 자리에 놓아요.`);
        for (const o of lens) if (o !== l) o.g.position.copy(o.home);
        const from = l.g.position.clone(), to = new THREE.Vector3();
        await tween(1800, (u) => { l.g.position.lerpVectors(from, to, u); draw(); });
        release(l); hint(null); await wait(2500);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
