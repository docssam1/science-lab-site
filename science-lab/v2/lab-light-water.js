// 5-1 「빛의 성질」 02 — 빛이 물을 만나면 어떻게 나아갈까요?
// 물이 반쯤 든 수조에 레이저를 비추고, 레이저를 끌어 위·아래에서 여러 방향으로 비춰 본다.
// 꺾이는 각은 물의 굴절률 1.33으로 계산한다(공기→물은 수직선 쪽, 물→공기는 수면 쪽).
import { dragger, onWall, proxy, shadows, clamp } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openS511, makeRay, dashed, dot, quiet, deg } from './lab-s511-common.js';
import { autoRun } from './auto-run.js';

const W = 5.2, H3 = 3.0, D = 1.3, LEVEL = 1.71, Y0 = 1.45, SY = Y0 + 1.75, Z = 0.72, LIN = 1.65, OUT = 0.3;
const KINDS = {
  perp: ['수면에 똑바로', '꺾이지 않고 곧게 가요'],
  down: ['공기에서 물로 비스듬히', '꺾여서 더 아래쪽으로 가요'],
  up: ['물에서 공기로 비스듬히', '꺾여서 수면 쪽으로 누워요'],
};

export async function mountLightWater(el, opts = {}) {
  const lab = await openS511(el, {
    name: 'light-water', aria: '물이 반쯤 든 수조와 레이저. 레이저를 손가락으로 끌어 위에서도 아래에서도 비출 수 있어요.',
    steps: ['예상하기', '똑바로 비추기', '물에서 공기로'],
    choices: '<button type="button" class="btn" data-guess="①">① 곧게<br>그대로</button><button type="button" class="btn" data-guess="②">② 더<br>아래쪽으로</button><button type="button" class="btn" data-guess="③">③ 더<br>옆으로</button>',
    cells: [['how', '비춘 방법'], ['bend', '수면에서 빛은']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['비춘 방법', '수면에서 빛은'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const K = await import('../tools/textbook-3d/parts-s51-u02.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 1.43, frame: [[-2.85, -0.1, -0.7], [2.85, 5.95, 0.75]] });
  stage.fitMargin = 1.0;

  const desk = P.box(root, 6.6, 0.14, 2.6, P.matte(0xd9c4a0, { roughness: 0.85 }), 0, -0.08, 0, 0.05);
  desk.receiveShadow = true; desk.userData.noFrame = true;
  const tank = P.grp(root, 0, Y0, 0);
  K.tank(tank, { w: W, h: H3, d: D, level: LEVEL });
  for (const s of [-1, 1]) { P.box(root, 0.4, Y0, D + 0.1, P.paint(0x8a5a35), s * (W / 2 - 0.2), Y0 / 2 - 0.01, 0, 0.05); }
  for (const [n, y] of [['공기', SY + 0.55], ['물', Y0 + 0.5]]) { const s = KIT.label(n, { size: 0.34 }); s.position.set(-W / 2 + 0.45, y, Z + 0.1); root.add(s); }

  const gun = P.grp(root, 0, 0, Z);
  K.laser(gun, 0, 0, 0, 0, { s: 0.78 });
  shadows(gun);
  const gunBox = proxy(THREE, gun, 1.9, 1.1, 1.0, -0.7, 0, 0);
  const ray = makeRay(THREE, root, { top: true });
  const spot = dot(THREE, root, 0.085); spot.renderOrder = 9;
  const straight = dashed(THREE, root);
  // 예상용 길 세 개
  const picks = [45, 32, 62].map((a, i) => {
    const line = dashed(THREE, root, 0x2c4a86, 0.026);
    const v = [Math.sin(a * deg), -Math.cos(a * deg)], L = Math.min(1.55 / -v[1], 2.35);
    const tag = KIT.label('①②③'[i], { size: 0.34 });
    tag.position.set(v[0] * (L + 0.32), SY + v[1] * (L + 0.32), Z); root.add(tag);
    return { show: (on) => { line.set(on ? [v[0] * 0.1, SY + v[1] * 0.1, Z] : null, on ? [v[0] * L, SY + v[1] * L, Z] : null); tag.visible = on; } };
  });

  let phase = 0, side = 'above', a = 45, on = 0, guess = '', rows = [], seen = new Set(), moved = false;

  const kind = () => (Math.abs(a) < 6 ? 'perp' : side === 'above' ? (Math.abs(a) >= 18 ? 'down' : '') : Math.abs(a) >= 15 ? 'up' : '');
  // 빛이 지나는 점과 레이저 자리
  function path() {
    const s = Math.sin(a * deg), c = Math.cos(a * deg), O = [0, SY];
    if (side === 'above') {
      const d = [s, -c], q = K.snell(d, [0, 1], 1, K.N_WATER), k = (SY - (Y0 + 0.07)) / -q[1];
      const from = [-d[0] * LIN, SY - d[1] * LIN];
      return { from, dir: d, pts: [from, O, [q[0] * k, SY + q[1] * k]], cont: d };
    }
    const d = [s, c], k = (SY - Y0) / c, bottom = [-d[0] * k, Y0];
    const air = K.snell(d, [0, 1], K.N_WATER, 1);
    const inAir = [Math.sin(Math.asin(K.N_WATER * s)), Math.cos(Math.asin(K.N_WATER * s))];
    const from = [bottom[0] - inAir[0] * OUT, bottom[1] - inAir[1] * OUT];
    return { from, dir: inAir, pts: [from, bottom, O, [air[0] * 2.0, SY + air[1] * 2.0]], cont: d };
  }
  function draw() {
    const g = path(), v3 = (p) => [p[0], p[1], Z];
    gun.position.set(g.from[0], g.from[1], Z); gun.rotation.z = Math.atan2(g.dir[1], g.dir[0]);
    const pts = g.pts.map(v3), n = pts.length;
    if (on <= 0) { ray.clear(); spot.visible = false; straight.clear(); }
    else {
      const enter = n - 2;
      if (on < 1) {
        const u = on * (n - 1), i = Math.min(n - 2, Math.floor(u)), f = u - i;
        const p = pts[i].map((v, k) => v + (pts[i + 1][k] - v) * f);
        ray.set([...pts.slice(0, i + 1), p], []); spot.visible = false; straight.clear();
      } else {
        ray.set(pts, [[enter - 1, 0.55], [enter, 0.6]]);
        spot.visible = true; spot.position.set(0, SY, Z + 0.01);
        if (Math.abs(a) >= 6 && phase > 0) {
          const L = side === 'above' ? Math.min(1.6 / Math.cos(a * deg), 2.4) : 1.9;
          straight.set([g.cont[0] * 0.1, SY + g.cont[1] * 0.1, Z], [g.cont[0] * L, SY + g.cont[1] * L, Z]);
        } else straight.clear();
      }
    }
    const k = kind();
    read('how', on >= 1 && k ? (k === 'perp' ? '똑바로' : k === 'down' ? '공기→물' : '물→공기') : '?');
    read('bend', on >= 1 && k ? (k === 'perp' ? '곧게 가요' : k === 'down' ? '더 아래로 꺾여요' : '더 옆으로 꺾여요') : '?');
    el.dataset.state = `${side},${Math.round(a)}`;
  }
  const record = () => {
    const k = kind();
    if (k && !seen.has(k)) { seen.add(k); rows.push(KINDS[k]); table(rows); opts.onRecord?.(rows); }
    return k;
  };
  const lasMid = () => gun.localToWorld(new THREE.Vector3(-0.6, 0.1, 0));
  const to = (x, y) => () => new THREE.Vector3(x, y, Z);
  function guide() {
    if (!seen.has('perp')) { step(1); hint({ from: lasMid, to: to(0, SY + 2.3), far: 0.8, label: '똑바로 위로 끌어요' }); }
    else if (!seen.has('up')) { step(2); hint({ from: lasMid, to: to(-1.5, Y0 - 0.5), far: 0.6, label: '수조 아래로 끌어요' }); }
    else if (!seen.has('down')) { hint({ from: lasMid, to: to(-1.7, SY + 1.4), far: 0.6, label: '비스듬히 비춰요' }); }
    else { step(3); hint(null); }
  }
  function choose(v) {
    guess = v; phase = 1; step(1); need(el, null);
    tip('빛이 물속에서 어느 길로 가는지 봐요.');
    lab.tween(1.3, (u) => { on = u; draw(); }, () => {
      on = 1; picks.forEach((p) => p.show(false)); draw(); record();
      tip(`${guess === '②' ? '예상이 맞았어요! ' : '②번 길이었어요. '}점선보다 더 아래쪽으로 꺾였어요. 이제 레이저를 위로 끌어 똑바로 비춰요.`);
      guide();
    });
  }
  function release() {
    const k = record(); draw();
    if (seen.has('perp') && seen.has('up') && seen.has('down')) {
      step(3); hint(null);
      tip('빛은 공기와 물이 만나는 곳에서 꺾여 나아가요. 이것을 빛의 굴절이라고 해요.');
      return;
    }
    if (k === 'perp' && !seen.has('up')) tip('똑바로 비추면 꺾이지 않아요! 이제 레이저를 수조 아래로 끌어요.');
    else if (k === 'up' && !seen.has('perp')) tip('물에서 공기로 나올 때는 수면 쪽으로 누워요. 이제 똑바로도 비춰 봐요.');
    else if (!k) tip(side === 'above' && !seen.has('perp') ? '가운데 위에서 똑바로 아래로 비춰요.' : '조금 더 비스듬히 비춰요.');
    else tip('또 다른 방향으로 비춰 봐요.');
    guide();
  }
  function reset() {
    lab.clear(); phase = 0; side = 'above'; a = 45; on = 0; guess = ''; rows = []; seen = new Set(); moved = false; table(rows);
    picks.forEach((p) => p.show(true)); hint(null); step(0); need(el, null); draw();
    tip('레이저를 물에 비스듬히 비추면, 빛은 물속에서 어느 길로 갈까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (r) => (phase >= 1 && on >= 1 && r.intersectObject(gunBox).length ? {} : null),
    down: () => { hint(null); },
    move: (h, r) => {
      const p = onWall(THREE, r, Z, pt); if (!p) return;
      const x = p.x, y = p.y;
      if (y > SY + 0.35) side = 'above'; else if (y < SY - 0.55) side = 'below';
      a = side === 'above' ? clamp(Math.atan2(-x, Math.max(0.05, y - SY)) / deg, -62, 62)
        : clamp(Math.atan2(-x, Math.max(0.05, SY - y)) / deg, -40, 40);
      if (Math.abs(a) < 6) a = 0;
      moved = true; draw();
    },
    up: () => { if (moved) { moved = false; release(); } else guide(); },
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), reset });
  reset();

  // ── 자동 모드: 레이저를 옮기고 손을 뗀 것과 같은 함수를 부른다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      const turnTo = async (to) => {
        const from = a;
        await tween(1800, (u) => { a = from + (to - from) * u; draw(); });
      };
      click('[data-act="reset"]');
      await until(() => guess, 3500);
      if (!guess) choose('—');
      await until(() => on >= 1, 5000);
      hint(null); await wait(2500);
      say('레이저를 위에서 똑바로 비춰요.');
      await turnTo(0); release(); hint(null); await wait(2500);
      say('레이저를 수조 아래로 옮겨 비스듬히 비춰요.'); await wait(800);
      side = 'below'; draw();
      await turnTo(30); release(); hint(null);
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
