// 5-1 「빛의 성질」 01 — 구멍 뚫린 판 세 개를 빛이 지나가요.
// 레이저를 켜고, 판을 손가락으로 끌어 옆으로 옮기면 곧게 가던 빛이 그 판에 막힌다.
import { dragger, onFloor, proxy, shadows, deskMat, clamp } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openS511, makeRay, dot } from './lab-s511-common.js';
import { autoRun } from './auto-run.js';

const HY = 1.25, HOLE = 0.13, XS = [-1.45, 0.15, 1.75], SCREEN = 3.25, TIP = -2.75, W = 1.5, LIMIT = 0.68;

export async function mountLightHoles(el, opts = {}) {
  const lab = await openS511(el, {
    name: 'light-holes', aria: '레이저와 구멍 뚫린 판 세 개, 흰 종이. 판을 손가락으로 끌어 옆으로 옮길 수 있어요.',
    steps: ['예상하기', '레이저 켜기', '판 옮기기'],
    choices: '<button type="button" class="btn" data-guess="그대로 보여요">점이<br>그대로 보여요</button><button type="button" class="btn" data-guess="사라져요">점이<br>사라져요</button>',
    cells: [['laser', '레이저'], ['paper', '흰 종이']],
    buttons: '<button type="button" class="btn primary" data-act="laser" disabled>레이저 켜기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['구멍의 자리', '흰 종이', '빛이 간 곳'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const K = await import('../tools/textbook-3d/parts-s51-u02.js');
  const root = stage.root, $laser = el.querySelector('[data-act="laser"]');
  stage.setView({ theta: -0.66, phi: 0.96, frame: [[-4.4, 0, -1.25], [3.4, 2.45, 1.25]] });
  stage.fitMargin = 1.0;
  deskMat(lab, root, 9.4, 4.2, { x: -0.5 });

  const stand = new THREE.Group(); root.add(stand);
  P.box(stand, 0.7, 0.75, 0.6, P.paint(0x5b5140), -3.55, 0.45, 0, 0.06);
  P.box(stand, 0.5, 0.28, 0.4, P.paint(0x5b5140), -3.55, 0.96, 0, 0.04);
  const gun = K.laser(stand, TIP, HY, 0, 0);
  const sw = P.box(gun, 0.3, 0.1, 0.18, P.paint(0xd8372e, { emissive: 0x000000 }), -0.78, 0.22, 0, 0.04);
  const gunBox = proxy(THREE, stand, 2.0, 1.2, 1.2, -3.6, HY, 0);
  shadows(stand);

  const boards = XS.map((x) => {
    const g = K.holeBoard(root, x, HY, { w: W, h: 2.15 });
    shadows(g);
    const box = proxy(THREE, g, 0.55, 2.3, W + 0.1, 0, 1.15, 0);
    return { g, box, x };
  });
  const paper = K.screen(root, SCREEN + 0.04, { w: 1.7, h: 2.2 }); shadows(paper);
  const names = [['레이저', -3.55, 2.05], ['흰 종이', SCREEN, 2.62]].map(([n, x, y]) => {
    const s = KIT.label(n, { size: 0.3 }); s.position.set(x, y, 0); root.add(s); return s;
  });
  void names;

  const ray = makeRay(THREE, root);
  const spot = dot(THREE, root, 0.11); spot.rotation.y = -Math.PI / 2;

  let phase = 0, guess = '', on = false, moved = false, back = false, rows = [];

  // 빛이 처음 막히는 판. 모두 지나가면 -1
  const blocker = () => boards.findIndex((b) => Math.abs(b.g.position.z) > HOLE - 0.03);
  function draw() {
    const k = blocker();
    if (on) {
      const end = k < 0 ? SCREEN : boards[k].x - 0.04;
      const marks = [];
      const pts = [[TIP, HY, 0], [end, HY, 0]];
      const L = end - TIP;
      for (const x of [-2.1, -0.65, 0.95, 2.5]) if (x < end - 0.25) marks.push([0, (x - TIP) / L]);
      ray.set(pts, marks); spot.visible = true; spot.position.set(end - 0.012, HY, 0);
    } else { ray.clear(); spot.visible = false; }
    sw.material.emissive.set(on ? 0xff2a1a : 0x000000);
    read('laser', on ? '켜짐' : '꺼짐');
    read('paper', !on ? '?' : k < 0 ? '점이 보여요' : '점이 없어요');
    el.dataset.state = `${on ? 'on' : 'off'},${k}`;
  }
  const record = (k) => {
    const row = k < 0 ? ['한 줄', '빨간 점이 생겨요', '흰 종이까지 곧게'] : ['판을 옆으로 옮김', '점이 없어요', '옮긴 판까지'];
    if (!rows.some((r) => r[0] === row[0])) { rows.push(row); table(rows); opts.onRecord?.(rows); }
  };
  const mid = boards[1];
  const guideBoard = () => hint({ from: () => mid.g.localToWorld(new THREE.Vector3(0, 1.75, 0.3)), to: () => mid.g.localToWorld(new THREE.Vector3(0, 1.75, 1.3)), far: 0.7, label: '가운데 판을 끌어요' });
  function turn() {
    if (phase < 1) return;
    on = !on; $laser.textContent = on ? '레이저 끄기' : '레이저 켜기'; need(el, null);
    draw();
    if (!on) { hint(null); tip('레이저를 다시 켜요.'); need(el, '[data-act="laser"]'); return; }
    const k = blocker(); record(k);
    if (phase === 1) {
      phase = 2; step(2);
      tip('빛이 구멍 세 개를 지나 흰 종이에 닿았어요. 이제 가운데 판을 옆으로 끌어요.');
      guideBoard();
    } else tip(k < 0 ? '빛이 흰 종이까지 곧게 갔어요.' : '빛이 옮긴 판에 막혔어요.');
  }
  function choose(v) {
    guess = v; phase = 1; step(1); $laser.disabled = false; need(el, '[data-act="laser"]');
    tip('레이저를 켜서 구멍을 지나가는 빛을 봐요.');
  }
  function reset() {
    lab.clear(); phase = 0; guess = ''; on = false; moved = false; back = false; rows = []; table(rows);
    boards.forEach((b) => { b.g.position.z = 0; });
    $laser.disabled = true; $laser.textContent = '레이저 켜기'; need(el, null); hint(null); step(0); draw();
    tip('가운데 판을 옆으로 옮기면, 흰 종이의 빨간 점은 어떻게 될까요?');
  }
  function settle(b) {
    if (Math.abs(b.g.position.z) < 0.24) b.g.position.z = 0;
    else if (Math.abs(b.g.position.z) < 0.3) b.g.position.z = 0.3 * Math.sign(b.g.position.z);
    draw();
    if (!on) { tip('판을 옮겼어요. 레이저를 켜서 확인해요.'); need(el, '[data-act="laser"]'); return; }
    const k = blocker(); record(k);
    if (k >= 0) {
      moved = true;
      tip('점이 사라졌어요! 곧게 가던 빛이 판에 막혔어요. 판을 다시 가운데로 끌어요.');
      hint({ from: () => b.g.localToWorld(new THREE.Vector3(0, 1.75, 0)), to: () => new THREE.Vector3(b.x, 1.75, 0), far: 0.9, label: '제자리로 끌어요' });
    } else if (moved && !back) {
      back = true; step(3); hint(null);
      tip(`구멍이 한 줄이 되니 점이 다시 생겼어요. 빛은 곧게 나아가요!${guess === '사라져요' ? ' 예상도 맞았어요.' : ''}`);
    } else if (!moved) { tip('판을 더 옆으로 끌어 봐요.'); guideBoard(); } else tip('빛은 곧게 나아가요. 이것을 빛의 직진이라고 해요.');
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (r) => {
      if (phase < 1) return null;
      let best = null;
      for (const b of boards) { const h = r.intersectObject(b.box)[0]; if (h && (!best || h.distance < best.d)) best = { board: b, d: h.distance, p: h.point }; }
      const g = r.intersectObject(gunBox)[0];
      if (g && (!best || g.distance < best.d)) return { gun: true };
      return best;
    },
    down: (h, r) => {
      if (h.gun) return;
      hint(null); h.y = h.p.y; h.off = h.board.g.position.z - (onFloor(THREE, r, h.y, pt)?.z ?? 0);
    },
    move: (h, r) => {
      if (h.gun) return;
      const p = onFloor(THREE, r, h.y, pt); if (!p) return;
      h.board.g.position.z = clamp(p.z + h.off, -LIMIT, LIMIT); h.did = true; draw();
    },
    up: (h) => { if (h.gun) turn(); else if (h.did) settle(h.board); else if (on && phase === 2) guideBoard(); },
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), laser: turn, reset });
  reset();

  // ── 자동 모드: 레이저 단추를 누르고 가운데 판을 옮겼다가 되돌린다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      const slide = async (z) => {
        const z0 = mid.g.position.z; hint(null);
        await tween(1800, (u) => { mid.g.position.z = z0 + (z - z0) * u; draw(); });
        settle(mid); hint(null);
      };
      click('[data-act="reset"]');
      await until(() => guess, 3500);
      if (!guess) choose('—');
      say('레이저를 켜요.'); await wait(1200);
      if (!on) click('[data-act="laser"]');
      hint(null); await wait(2500);
      say('가운데 판을 옆으로 옮겨요.'); await wait(800);
      await slide(0.6); await wait(2500);
      say('판을 다시 가운데로 옮겨요.'); await wait(800);
      await slide(0);
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
