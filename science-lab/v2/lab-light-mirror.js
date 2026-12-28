// 5-1 「빛의 성질」 01 — 평면거울에 빛을 비추어 보아요.
// 종이 위의 레이저를 손가락으로 끌어 방향을 바꾸면, 거울에서 나간 빛도 반대쪽으로 그만큼 비스듬해진다.
import { dragger, onFloor, proxy, shadows, clamp, reduced } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openS511, makeRay, dashed, dot, deg } from './lab-s511-common.js';
import { autoRun } from './auto-run.js';

const MZ = -1.25, Y = 0.2, LIN = 1.75, LOUT = 2.75, MAX = 58, TD = 2.5;

const binOf = (a) => { const v = Math.abs(a); return v < 6 ? '똑바로' : v < 26 ? '조금 비스듬히' : v < 43 ? '더 비스듬히' : '많이 비스듬히'; };

export async function mountLightMirror(el, opts = {}) {
  const lab = await openS511(el, {
    name: 'light-mirror', aria: '흰 종이 위에 평면거울과 레이저가 있어요. 레이저를 손가락으로 끌어 방향을 바꿀 수 있어요.',
    steps: ['예상하기', '방향 바꾸기', '오리 맞히기'],
    choices: '<button type="button" class="btn" data-guess="왔던 길로 돌아가요">왔던 길로<br>돌아가요</button><button type="button" class="btn" data-guess="반대쪽으로 나가요">반대쪽으로<br>나가요</button><button type="button" class="btn" data-guess="거울 뒤로 지나가요">거울 뒤로<br>지나가요</button>',
    cells: [['in', '레이저를 비춘 방향'], ['out', '거울에서 나간 빛']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['레이저를 비춘 방향', '거울에서 나간 빛'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const K = await import('../tools/textbook-3d/parts-s51-u02.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.5, frame: [[-2.5, 0, -1.35], [2.5, 1.3, 1.9]] });
  stage.fitMargin = 1.0;

  const paper = P.box(root, 6.0, 0.06, 4.3, P.matte(0xfdfcf6), 0, -0.02, 0.75, 0.02);
  paper.receiveShadow = true; paper.userData.noFrame = true;

  const content = P.grp(root);
  const holder = P.grp(content, 0, Y, 0);
  K.laser(holder, 0, 0, 0, 0, { plane: 'xz' });
  shadows(holder);
  const gunBox = proxy(THREE, holder, 2.3, 1.1, 1.3, -0.8, 0, 0);
  const M = K.mirror(root, 0, 0.72, MZ, 3.6, 1.15, { stand: true });
  M.g.traverse((o) => { if (o.isMesh && !o.userData.glass) o.receiveShadow = true; });
  dashed(THREE, root).set([0, Y, MZ + 0.05], [0, Y, MZ + 2.7]);
  const ray = makeRay(THREE, root);
  const spot = dot(THREE, root, 0.09); spot.position.set(0, Y, MZ + 0.012);

  // 과녁이 되는 장난감 오리
  const duck = P.grp(root); K.duck(duck, 0, 0, 0, 0.42, { ry: Math.PI });
  shadows(duck); duck.visible = false;
  duck.traverse((o) => { o.userData.noFrame = true; });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.5, 48), new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; ring.userData.noShadow = true; ring.userData.noFrame = true; duck.add(ring);

  let phase = 0, a = 34, on = 0, guess = '', rows = [], seen = new Set(), target = 0, moved = false, jump = 0;

  const dirOut = () => [Math.sin(a * deg), Math.cos(a * deg)];
  function place() {
    const d = [Math.sin(a * deg), -Math.cos(a * deg)];
    holder.position.set(-d[0] * LIN, Y, MZ - d[1] * LIN);
    holder.rotation.y = -Math.atan2(d[1], d[0]);
  }
  function draw() {
    place();
    const s = holder.position, hitZ = MZ + 0.03;
    if (on <= 0) { ray.clear(); spot.visible = false; }
    else {
      const u = Math.min(1, on), v = Math.max(0, on - 1), o = dirOut();
      const p = [s.x + (0 - s.x) * u, Y, s.z + (hitZ - s.z) * u];
      const pts = [[s.x, Y, s.z], p];
      const heads = u > 0.6 ? [[0, 0.56]] : [];
      if (v > 0) { pts.push([o[0] * LOUT * v, Y, hitZ + o[1] * LOUT * v]); if (v > 0.6) heads.push([1, 0.55], [1, 0.97]); }
      ray.set(pts, heads); spot.visible = u >= 1;
    }
    read('in', on > 0 ? binOf(a) : '?');
    read('out', on >= 2 ? (binOf(a) === '똑바로' ? '되돌아와요' : binOf(a)) : '?');
    el.dataset.angle = String(Math.round(a));
  }
  const record = () => {
    const k = binOf(a);
    if (!seen.has(k)) {
      seen.add(k);
      rows.push([k, k === '똑바로' ? '왔던 길로 되돌아와요' : `반대쪽으로 ${k} 나가요`]);
      table(rows); opts.onRecord?.(rows);
    }
  };
  const lasMid = () => holder.localToWorld(new THREE.Vector3(-0.8, 0.15, 0));
  const at = (deg_, r = LIN + 0.8) => new THREE.Vector3(-Math.sin(deg_ * deg) * r, Y + 0.15, MZ + Math.cos(deg_ * deg) * r);
  const guide = (to, label) => hint({ from: lasMid, to: () => at(to), far: 0.75, label });

  function choose(v) {
    guess = v; phase = 1; step(1); need(el, null);
    tip('빛이 나아가는 길을 봐요.');
    const done = () => {
      on = 2; draw(); record();
      tip(`${guess === '반대쪽으로 나가요' ? '예상이 맞았어요! ' : ''}빛이 거울에서 반사해 반대쪽으로 나갔어요. 레이저를 끌어 더 눕혀요.`);
      guide(55, '레이저를 끌어요');
    };
    lab.tween(1.3, (u) => { on = u * 2; draw(); }, done);
  }
  function setTarget() {
    target = Math.abs(a) < 36 ? 50 : 22;
    phase = 2; step(2); duck.visible = true;
    duck.position.set(Math.sin(target * deg) * TD, 0, MZ + Math.cos(target * deg) * TD);
    tip('오리가 나타났어요! 레이저를 끌어, 거울에서 나간 빛으로 오리를 맞혀요.');
    hint({ from: lasMid, to: () => at(target), far: 0.35, label: '빛으로 오리를 맞혀요' });
  }
  function release() {
    if (phase === 1) {
      record();
      const small = seen.has('조금 비스듬히'), big = seen.has('많이 비스듬히');
      if (small && big) setTarget();
      else if (!big) { tip('좋아요. 이번에는 더 많이 눕혀서 비춰요.'); guide(55, '더 눕혀요'); }
      else { tip('많이 눕히니 나간 빛도 많이 누웠어요. 이번에는 조금만 비스듬히 비춰요.'); guide(14, '조금만 비스듬히'); }
    } else if (phase === 2) {
      if (Math.abs(a - target) < 4) {
        a = target; phase = 3; step(3); draw(); record(); hint(null);
        lab.tween(0.7, (u) => { jump = Math.sin(Math.PI * u) * 0.4; duck.children[0].position.y = jump; });
        tip('맞혔어요! 빛을 비스듬히 비출수록 반사한 빛도 더 비스듬히 나가요.');
      } else tip(a < 0 ? '레이저를 가운데 점선의 왼쪽으로 옮겨요.' : a < target ? '빛이 오리 안쪽으로 갔어요. 레이저를 더 눕혀요.' : '빛이 오리 바깥으로 갔어요. 레이저를 더 세워요.');
    } else if (phase === 3) record();
  }
  function reset() {
    lab.clear(); phase = 0; a = 34; on = 0; guess = ''; rows = []; seen = new Set(); moved = false; table(rows);
    duck.visible = false; duck.children[0].position.y = 0; hint(null); step(0); need(el, null); draw();
    tip('레이저를 거울에 비스듬히 비추면, 빛은 어디로 갈까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (r) => (phase >= 1 && on >= 2 && r.intersectObject(gunBox).length ? {} : null),
    down: (h, r) => {
      hint(null);
      const p = onFloor(THREE, r, Y, pt); h.off = p ? a - Math.atan2(-p.x, p.z - MZ) / deg : 0;
    },
    move: (h, r) => {
      const p = onFloor(THREE, r, Y, pt); if (!p || p.z < MZ + 0.25) return;
      a = clamp(Math.atan2(-p.x, p.z - MZ) / deg + h.off, -MAX, MAX);
      moved = true; draw();
      if (phase === 2 && Math.abs(a - target) < 4) tip('지금이에요! 손을 떼요.');
    },
    up: () => { if (moved) { moved = false; release(); } },
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), reset });
  reset();

  // ── 자동 모드: 레이저를 돌리고 손을 뗀 것과 같은 함수를 부른다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      const turnTo = async (to, s) => {
        hint(null); say(s);
        const from = a;
        await tween(1800, (u) => { a = from + (to - from) * u; draw(); });
        release(); hint(null); await wait(2500);
      };
      click('[data-act="reset"]');
      await until(() => guess, 3500);
      if (!guess) choose('—');
      await until(() => on >= 2, 5000);
      hint(null); await wait(2000);
      await turnTo(55, '레이저를 더 눕혀요.');
      await turnTo(14, '이번에는 조금만 비스듬히 비춰요.');
      await turnTo(target, '나간 빛이 오리에 닿게 레이저를 눕혀요.');
      await turnTo(0, '레이저를 똑바로 세워 비춰요.');
      say('빛을 비스듬히 비출수록 반사한 빛도 더 비스듬히 나가요.');
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
