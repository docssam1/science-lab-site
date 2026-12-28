// 4-2 「여러 가지 기체」 01 — 주사기를 누르면 공기와 물은 어떻게 될까요?
// 끝을 막은 주사기 두 개의 손잡이를 끌어 내려 약하게 · 세게 눌러 본다.
import { autoRun } from './auto-run.js';
import { dragger, onWall, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { openLab, onActs, need } from './lab-s42-common.js';

const K = 0.065, L = 3.3, R = 0.62, ROD = 2.3, BASE = 0.62;
const X = { air: -1.35, water: 1.35 };

export async function mountGasSyringe(el, opts = {}) {
  const lab = await openLab(el, {
    name: 'syringe', aria: '끝을 막은 주사기 두 개. 위쪽 손잡이를 잡고 아래로 끌어 눌러요.',
    steps: ['예상하기', '공기 누르기', '물 누르기'],
    choices: '<button type="button" class="btn" data-guess="공기가 눌려요">공기가<br>눌려요</button><button type="button" class="btn" data-guess="물이 눌려요">물이<br>눌려요</button><button type="button" class="btn" data-guess="둘 다 눌려요">둘 다<br>눌려요</button>',
    cells: [['air', '공기 주사기'], ['water', '물 주사기']],
    buttons: '<button type="button" class="btn" data-act="weak" disabled>약하게 누르기</button><button type="button" class="btn" data-act="strong" disabled>세게 누르기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['주사기', '안 누를 때', '약하게', '세게'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [G, W] = await Promise.all([import('../tools/textbook-3d/parts-gas.js'), import('../tools/textbook-3d/parts-water.js')]);
  const root = stage.root;
  stage.setView({ theta: 0, phi: 1.34, frame: [[-2.4, -0.1, -0.8], [2.4, 6.35, 1.3]] });
  deskMat(lab, root, 6.4, 3.4);

  function syringe(kind) {
    const g = new THREE.Group(); g.position.x = X[kind]; root.add(g);
    P.box(g, 2.0, 0.3, 1.7, P.matte(0xc9593f), 0, 0.15, 0, 0.07);
    const b = P.grp(g, 0, BASE, 0);
    let fill = null, bal = null;
    if (kind === 'water') {
      fill = P.grp(b); G.od(P.cyl(fill, R - 0.05, R - 0.05, 1, G.tr(W.W.water, 0.72), 0, 0.5, 0), 2);
      G.od(P.cyl(b, 0.1, 0.1, 0.34, G.tr(W.W.water, 0.8), 0, -0.14, 0), 2);
    } else {
      bal = P.grp(b);
      G.od(W.ball(bal, 0, 0, 0, 0.4, 0.45, 0.4, G.tr(0xe4572e, 0.95)), 3);
      G.od(W.ball(bal, -0.14, 0.17, 0.33, 0.07, 0.1, 0.04, G.flat(0xffd8c8)), 4);
      P.cyl(bal, 0.03, 0.09, 0.12, P.paint(0xc4431f), 0, -0.48, 0);
    }
    G.vessel(b, [[0.11, -0.4], [0.13, -0.06], [0.2, 0], [R - 0.04, 0.02], [R, 0.08], [R, L]], { o: 0.2, lip: 0.05, t: 0.022 });
    G.od(P.box(b, 2.05, 0.1, 0.95, G.tr(0xa9d3e4, 0.75), 0, L + 0.02, 0, 0.05), 8);
    for (let ml = 5; ml <= 45; ml += 5) {
      const big = ml % 10 === 0, a = big ? 0.5 : 0.26;
      G.od(P.tube(b, Array.from({ length: 7 }, (_, i) => { const u = -0.36 + (a * i) / 6; return [Math.sin(u) * (R + 0.012), ml * K, Math.cos(u) * (R + 0.012)]; }), 0.016, P.matte(0x3c5a6e)), 9);
      if (big) P.letter(b, String(ml), 0.33, ml * K, R + 0.04, 0.36, { color: '#14204a' }).renderOrder = 12;
    }
    const piston = P.grp(b), white = P.paint(0xf6f4ee);
    G.od(P.cyl(piston, R - 0.035, R - 0.035, 0.3, P.matte(0x3a3732), 0, 0.15, 0), 3);
    P.box(piston, 0.34, ROD, 0.1, white, 0, 0.3 + ROD / 2, 0, 0.02); P.box(piston, 0.1, ROD, 0.34, white, 0, 0.3 + ROD / 2, 0, 0.02);
    P.cyl(piston, 0.62, 0.62, 0.16, P.paint(kind === 'air' ? 0xd9732e : 0x2f7fc4), 0, 0.3 + ROD, 0);
    const grab = proxy(THREE, piston, 1.7, ROD + 0.5, 1.4, 0, 0.3 + ROD / 2, 0);
    const knob = P.grp(piston, 0, 0.3 + ROD, 0);
    shadows(g);
    const name = KIT.label(kind === 'air' ? '공기' : '물', { size: 0.42 }); name.position.set(X[kind], 0.14, 1.15); root.add(name);
    return { kind, g, piston, fill, bal, grab, knob, v: 40, to: 40 };
  }
  const air = syringe('air'), water = syringe('water'), all = [air, water];

  let phase = 0, guess = '', rec, drag = null, auto = null;
  const rows = () => [['공기', '40 mL', rec.air.weak, rec.air.strong], ['물', '40 mL', rec.water.weak, rec.water.strong]];
  const draw = () => {
    for (const s of all) {
      s.piston.position.y = s.v * K;
      if (s.fill) s.fill.scale.y = s.v * K;
      if (s.bal) { const f = Math.cbrt(s.v / 40); s.bal.scale.setScalar(f); s.bal.position.y = Math.max(0.56 * f, s.v * K * 0.42); }
      read(s.kind, `${Math.round(s.v)} mL`);
    }
    el.dataset.v = `${Math.round(air.v)},${Math.round(water.v)}`;
  };
  lab.frames.add((dt) => {
    for (const s of all) { const d = s.to - s.v; if (Math.abs(d) < 0.02) s.v = s.to; else s.v += d * Math.min(1, dt * 11); }
    draw();
  });
  const level = (d) => (d >= 14 ? 'strong' : d >= 5 ? 'weak' : '');
  function press(s, d) {
    const lv = level(d);
    if (s.kind === 'air') { s.to = lv === 'strong' ? 20 : lv === 'weak' ? 30 : 40; }
    else { s.to = 40 - clamp(d, 0, 20) * 0.025; }
    if (reduced()) { s.v = s.to; draw(); }
    if (drag && lv) drag.lv = lv === 'strong' || drag.lv === 'strong' ? 'strong' : 'weak';
    tip(!lv ? '더 아래로 눌러 봐요.' : s.kind === 'air'
      ? (lv === 'strong' ? '세게 누르니 공기 부피가 20 mL! 속 풍선도 작아졌어요. 손을 떼 봐요.' : '약하게 눌렀어요. 공기 부피가 30 mL가 됐어요. 손을 떼 봐요.')
      : (lv === 'strong' ? '세게 눌러도 물은 거의 안 들어가요! 손을 떼 봐요.' : '어? 물 주사기는 손잡이가 안 내려가요. 손을 떼 봐요.'));
  }
  function release(s, lv) {
    s.to = 40; if (reduced()) { s.v = 40; draw(); }
    if (!lv) { tip('더 아래까지 눌렀다가 손을 떼요.'); return; }
    rec[s.kind][lv] = s.kind === 'water' ? '40 mL' : lv === 'strong' ? '20 mL' : '30 mL';
    table(rows()); opts.onRecord?.(rows()); advance(s, lv);
  }
  const full = (k) => rec[k].weak !== '?' && rec[k].strong !== '?';
  function advance(s, lv) {
    const other = lv === 'weak' ? '세게' : '약하게';
    if (phase === 1 && full('air')) { phase = 2; step(2); guideTo(water); tip('손을 떼면 공기는 다시 40 mL! 이번에는 물 주사기를 눌러요.'); }
    else if (phase === 2 && full('water')) { phase = 3; hint(null); need(el, null); tip(`공기는 세게 누를수록 부피가 많이 줄고, 물은 그대로예요.${guess === 'skip' ? '' : ` (내 예상: ${guess})`}`); }   // 'skip': 자동 모드에서 예상을 안 누름
    else if (!full(s.kind)) tip(`손을 떼니 40 mL로 돌아왔어요. 이번에는 ${other} 눌러 봐요.`);
  }
  function guideTo(s) {
    need(el, null);
    hint({ from: () => s.knob, to: () => s.g, far: 0.6, label: '아래로 눌러요' });
  }
  function choose(v) {
    guess = v; phase = 1; step(1); el.querySelectorAll('[data-act="weak"], [data-act="strong"]').forEach((b) => { b.disabled = false; });
    guideTo(air); tip('공기 주사기의 주황색 손잡이를 아래로 눌러요.');
  }
  function byButton(lv) {
    if (!phase || auto || drag) return;
    const s = phase === 1 ? air : water; lab.show(); hint(null);
    drag = { s, lv: '' }; press(s, lv === 'strong' ? 16 : 7);
    auto = lab.tween(1.1, () => {}, () => { auto = null; const d = drag; drag = null; release(s, d.lv || lv); });
    if (!auto && drag) { const d = drag; drag = null; release(s, d.lv || lv); }
  }
  function reset() {
    lab.clear(); auto = null; drag = null; phase = 0; guess = '';
    rec = { air: { weak: '?', strong: '?' }, water: { weak: '?', strong: '?' } };
    for (const s of all) { s.v = s.to = 40; }
    step(0); table([]); hint(null); need(el, null); draw();
    el.querySelectorAll('[data-act="weak"], [data-act="strong"]').forEach((b) => { b.disabled = true; });
    tip('주사기를 누르면 공기와 물 가운데 어느 것이 눌릴까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => { if (!phase || auto) return null; const s = all.find((q) => ray.intersectObject(q.grab).length); return s ? { s } : null; },
    down: (h, ray) => { hint(null); h.y0 = onWall(THREE, ray, 0, pt)?.y ?? 0; h.lv = ''; drag = h; },
    move: (h, ray) => { const p = onWall(THREE, ray, 0, pt); if (p) press(h.s, (h.y0 - p.y) / K); },
    up: (h) => { drag = null; release(h.s, h.lv); if (phase && phase < 3 && !full(h.s.kind)) guideTo(h.s); },
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), weak: () => byButton('weak'), strong: () => byButton('strong'), reset });
  reset();
  // 자동 모드: 공기 주사기를 약하게·세게, 이어서 물 주사기를 약하게·세게 눌렀다 놓는다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until }) => {
      reset();
      say('누르면 공기와 물 가운데 어느 것이 눌릴까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      const SEE = {
        air: { weak: '약하게 눌렀더니 공기 부피가 30 mL가 됐어요.', strong: '세게 눌렀더니 공기 부피가 20 mL! 속 풍선도 작아졌어요.' },
        water: { weak: '약하게 눌러도 물 주사기는 손잡이가 안 내려가요.', strong: '세게 눌러도 물은 거의 안 들어가요.' },
      };
      await wait(800);
      for (const s of [air, water]) for (const lv of ['weak', 'strong']) {
        lab.show(); hint(null);
        const mine = drag = { s, lv: '' };
        try {
          press(s, lv === 'strong' ? 16 : 7); say(SEE[s.kind][lv]);
          await wait(2400);
          drag = null; release(s, lv); hint(null);
        } finally { if (drag === mine) { drag = null; s.to = 40; } }
        if (phase < 3) say('손을 떼니 40 mL로 돌아왔어요.');
        await wait(1500);
      }
    },
  });
  lab.stage._cleanups.push(() => runner.stop());
  return { get rows() { return rec ? rows() : []; }, pause() {}, dispose: lab.dispose };
}
