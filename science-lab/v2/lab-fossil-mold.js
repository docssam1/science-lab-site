// 5-1 「지층과 화석」 02 — 화석이 만들어지는 과정을 모형으로 나타내기.
// 조개껍데기를 찰흙에 끌어다 눌렀다 떼고, 자국에 석고 반죽을 부어 굳힌 뒤 떼어 낸다.
import { dragger, onFloor, proxy, shadows, deskMat, clamp } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openS511, quiet } from './lab-s511-common.js';
import { autoRun } from './auto-run.js';

const TOP = 0.62, S = 0.92, DZ = 0.05, HOME = { x: 0, z: 2.55 };

export async function mountFossilMold(el, opts = {}) {
  const lab = await openS511(el, {
    name: 'fossil-mold', aria: '찰흙과 조개껍데기, 석고 반죽 컵. 손가락으로 끌어 찰흙에 누르고, 자국에 석고를 부어요.',
    steps: ['예상하기', '눌렀다 떼기', '석고 붓기'],
    choices: '<button type="button" class="btn" data-guess="들어간 모양">안으로<br>들어간 모양</button><button type="button" class="btn" data-guess="튀어나온 모양">밖으로<br>튀어나온 모양</button>',
    cells: [['clay', '찰흙'], ['plaster', '석고']],
    buttons: '<button type="button" class="btn primary" data-act="wait" hidden>굳을 때까지 기다리기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['모형에서', '모습', '실제에서는'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const F = await import('../tools/textbook-3d/parts-s51-u01.js');
  const root = stage.root, $wait = el.querySelector('[data-act="wait"]');
  stage.setView({ theta: 0.06, phi: 0.74, frame: [[-2.05, 0, -1.55], [2.05, 1.5, 3.35]] });
  stage.fitMargin = 1.0;
  deskMat(lab, root, 6.2, 7.2, { z: 0.9 });

  // 눌린 자국: 조개껍데기 겉모양만큼 안으로 들어간다
  const dent = (x, z) => { const [h, on] = F.shellH(x, z - DZ, S); return [-0.92 * h - 0.02 * on, 0.16 * on * Math.min(1, h * 2.4)]; };
  const clay = (R, n) => { const g = P.grp(root); F.slab(g, { w: 3.8, d: 3.1, th: TOP, c: 0xc98f62, dark: 0x7a4a2c, kind: 'clay', n, edge: 0.03, round: 0.6, grain: 0.3, R }); shadows(g); return g; };
  const flatClay = clay(() => [0, 0], 260), dented = clay(dent, 420);

  const shell = P.grp(root), shellIn = P.grp(shell);
  F.shell(shellIn, S, { n: 230 }); shadows(shell);
  const shellBox = proxy(THREE, shell, 3.0, 0.9, 2.0, 0, 0.1, 0);

  // 자국 모양의 석고 윗면
  const surface = (mat) => {
    const n = 170, pos = [], idx = [], on = [], X = (i) => (i / n - 0.5) * 3.6, Z = (j) => (j / n - 0.5) * 2.9;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { on.push(F.shellH(X(i), Z(j) - DZ, S)[1] > 0.5); pos.push(X(i), 0, Z(j)); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, q = [a, a + n + 1, a + 1, a + n + 2]; if (q.every((k) => on[k])) idx.push(q[0], q[1], q[2], q[2], q[1], q[3]); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    return new THREE.Mesh(g, mat);
  };
  const white = P.matte(0xfbf8f0, { roughness: 0.42, side: THREE.DoubleSide });
  // 떼어 낼 석고 조각: 윗면(평평)과 아랫면(조개껍데기 모양)
  const cast = P.grp(root), castTop = surface(white), castUnder = P.grp(cast);
  cast.add(castTop);
  F.shell(castUnder, S, { c: [0xd9d3c2, 0xfffdf6], n: 230 });
  castUnder.rotation.z = Math.PI; castUnder.position.z = DZ;
  shadows(cast);
  const castBox = proxy(THREE, cast, 3.2, 1.0, 2.2, 0, -0.1, 0);

  const cup = P.grp(root), tilt = P.grp(cup, 0, 0.6, 0), body = P.grp(tilt, 0, -0.6, 0);
  F.paperCup(body, 0, 0, 0, 0.8, { band: 0xc58b45 });
  const fill = P.cyl(body, 0.52, 0.52, 0.04, white, 0, 0.92, 0, 40);
  shadows(cup);
  const cupBox = proxy(THREE, cup, 1.5, 1.6, 1.5, 0, 0.65, 0);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1, 16), white); stream.visible = false; quiet(stream); root.add(stream);
  const tags = {};
  for (const [k, text] of [['shell', '조개껍데기'], ['cup', '석고 반죽']]) { const s = KIT.label(text, { size: 0.34 }); s.position.set(k === 'shell' ? 0 : 1.45, 0.2, HOME.z + (k === 'shell' ? 1.02 : 0.35)); root.add(s); tags[k] = s; }
  const clayTag = KIT.label('찰흙', { size: 0.34 }); clayTag.position.set(-1.65, TOP + 0.2, -1.35); root.add(clayTag);

  let phase = 'guess', guess = '', rows = [], busy = false;
  const put = (row) => { if (!rows.some((r) => r[0] === row[0])) { rows.push(row); table(rows); opts.onRecord?.(rows); } };
  const restShell = () => { shell.position.set(HOME.x, 0.02, HOME.z); shellIn.rotation.z = 0; shellIn.scale.setScalar(1); };
  const PRESSED = TOP + 0.015;
  function look() {
    flatClay.visible = phase === 'guess' || phase === 'press';
    dented.visible = !flatClay.visible;
    shell.visible = ['guess', 'press', 'lift'].includes(phase);
    cup.visible = phase === 'pour';
    cast.visible = ['pouring', 'wait', 'peel', 'done'].includes(phase);
    castUnder.visible = phase === 'peel' || phase === 'done';
    tags.shell.visible = phase === 'guess' || phase === 'press';
    tags.cup.visible = phase === 'pour';
    clayTag.visible = phase !== 'done';
    $wait.hidden = phase !== 'wait';
    read('clay', phase === 'guess' || phase === 'press' ? '평평해요' : '자국이 있어요');
    read('plaster', phase === 'pouring' || phase === 'wait' ? '부었어요' : phase === 'peel' || phase === 'done' ? '굳었어요' : '아직 없어요');
    el.dataset.phase = phase;
  }
  const above = (v, dy = 0.3) => () => v.clone().add(new THREE.Vector3(0, dy, 0));
  const center = new THREE.Vector3(0, TOP + 0.3, 0.2);
  function guide() {
    if (phase === 'press') hint({ from: above(shell.position), to: () => center, far: 0.8, label: '찰흙에 끌어다 놓아요' });
    else if (phase === 'lift') hint({ from: above(shell.position), to: () => new THREE.Vector3(HOME.x, 1, HOME.z), far: 0.8, label: '끌어서 떼어요' });
    else if (phase === 'pour') hint({ from: above(cup.position, 0.9), to: () => center, far: 0.8, label: '컵을 자국으로 끌어요' });
    else if (phase === 'peel') hint({ from: above(cast.position), to: () => new THREE.Vector3(HOME.x, 1.2, HOME.z), far: 0.8, label: '석고를 끌어 떼어요' });
    else hint(null);
  }
  function press() {
    busy = true; hint(null); lab.show();
    const from = shell.position.clone();
    lab.tween(0.6, (u) => { shell.position.set(from.x * (1 - u), from.y + (PRESSED + 0.7 - from.y) * u, from.z + (DZ - from.z) * u); shellIn.rotation.z = Math.PI * u; }, () => {
      phase = 'pressing'; flatClay.visible = false; dented.visible = true;
      lab.tween(0.7, (u) => { shell.position.y = PRESSED + 0.7 * (1 - u * u); shellIn.scale.y = 1; }, () => {
        shell.position.y = PRESSED; phase = 'lift'; busy = false; look(); guide();
        put(['찰흙', '조개껍데기가 묻혔어요', '생물이 묻힌 지층']); put(['조개껍데기', '찰흙에 눌렸어요', '옛날 생물']);
        tip('꾹 눌렀어요. 이제 조개껍데기를 끌어서 떼어 봐요.');
      });
    });
  }
  function lift() {
    busy = true; hint(null);
    const from = shell.position.clone();
    lab.tween(0.7, (u) => { shell.position.set(from.x + (HOME.x - from.x) * u, from.y + (0.02 - from.y) * u + Math.sin(Math.PI * u) * 1.1, from.z + (HOME.z - from.z) * u); shellIn.rotation.z = Math.PI * (1 - u); }, () => {
      busy = false; put(['찰흙의 자국', '들어간 조개 모양', '화석']);
      tip(`찰흙에 조개 모양이 안으로 들어가 남았어요.${guess === '들어간 모양' ? ' 예상이 맞았어요!' : ''} 이 자국이 화석에 해당해요.`);
      lab.tween(1.6, () => {}, () => { phase = 'pour'; step(2); restShell(); look(); guide(); tip('이번에는 석고 반죽 컵을 자국 위로 끌어 부어요.'); });
    });
  }
  function pour() {
    busy = true; hint(null); lab.show();
    const from = cup.position.clone(), at = new THREE.Vector3(1.25, 1.55, 0.2);
    cast.position.set(0, TOP - 0.45, 0); cast.rotation.set(0, 0, 0);
    lab.tween(0.5, (u) => { cup.position.lerpVectors(from, at, u); tilt.rotation.z = 1.75 * u; }, () => {
      phase = 'pouring'; look(); cup.visible = true;
      lab.tween(1.8, (u) => {
        cast.position.y = TOP - 0.45 + 0.462 * u; fill.visible = u < 0.7;
        const a = new THREE.Vector3(0.42, 1.95, 0.2), y = cast.position.y;
        stream.visible = u > 0.02 && u < 0.96; stream.position.set(0.36, (a.y + y) / 2, 0.2); stream.scale.y = a.y - y;
      }, () => {
        stream.visible = false; cast.position.y = TOP + 0.012;
        lab.tween(0.5, (u) => { cup.position.lerpVectors(at, from, u); tilt.rotation.z = 1.75 * (1 - u); }, () => {
          busy = false; phase = 'wait'; cup.position.set(HOME.x, 0, HOME.z); look(); need(el, '[data-act="wait"]');
          tip('자국에 석고 반죽이 가득 찼어요. 굳을 때까지 기다려요.');
        });
      });
    });
  }
  function wait() {
    if (phase !== 'wait' || busy) return;
    busy = true; need(el, null); $wait.hidden = true;
    tip('석고가 굳고 있어요…');
    lab.tween(1.8, () => {}, () => { busy = false; phase = 'peel'; look(); guide(); tip('석고가 굳었어요! 석고를 끌어서 떼어 봐요.'); });
  }
  function peel() {
    busy = true; hint(null);
    const from = cast.position.clone(), to = new THREE.Vector3(0, 0.55, HOME.z - 0.15);
    lab.tween(1.1, (u) => {
      cast.position.lerpVectors(from, to, u); cast.position.y += Math.sin(Math.PI * u) * 1.3;
      cast.rotation.z = Math.PI * clamp((u - 0.2) / 0.7, 0, 1);
    }, () => {
      cast.position.copy(to); cast.rotation.z = Math.PI; busy = false; phase = 'done'; step(3); look();
      put(['굳은 석고', '튀어나온 조개 모양', '화석']);
      tip('석고에는 조개 모양이 튀어나와요. 자국과 굳은 석고는 화석에 해당해요. 진짜 화석은 아주 오랜 시간이 걸려요.');
    });
  }
  function choose(v) {
    guess = v; phase = 'press'; step(1); need(el, null); look(); guide();
    tip('조개껍데기를 끌어 찰흙 위에 놓고 눌러요.');
  }
  function reset() {
    lab.clear(); phase = 'guess'; guess = ''; rows = []; busy = false; table(rows);
    restShell(); cup.position.set(HOME.x, 0, HOME.z); tilt.rotation.z = 0; fill.visible = true; stream.visible = false;
    cast.position.set(0, TOP - 0.45, 0); cast.rotation.set(0, 0, 0);
    hint(null); step(0); need(el, null); look();
    tip('조개껍데기를 눌렀다가 떼면, 찰흙에는 어떤 모양이 남을까요?');
  }
  const PICK = { press: [shellBox, 'shell'], lift: [shellBox, 'shell'], pour: [cupBox, 'cup'], peel: [castBox, 'cast'] };
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (r) => { const p = PICK[phase]; if (busy || !p) return null; return r.intersectObject(p[0]).length ? { what: p[1] } : null; },
    down: (h, r) => {
      const o = h.what === 'shell' ? shell : h.what === 'cup' ? cup : cast;
      h.o = o; h.y = phase === 'press' ? 1.0 : phase === 'lift' ? 1.3 : h.what === 'cup' ? 0.9 : 1.3;
      const p = onFloor(THREE, r, h.y, pt); h.x0 = p ? p.x : 0; h.z0 = p ? p.z : 0; h.from = o.position.clone(); h.far = 0; hint(null);
    },
    move: (h, r) => {
      const p = onFloor(THREE, r, h.y, pt); if (!p || busy) return;
      h.far = Math.max(h.far, Math.hypot(p.x - h.x0, p.z - h.z0));
      if (h.far < 0.12) return;
      h.o.position.set(clamp(h.from.x + p.x - h.x0, -2, 2), h.what === 'cup' ? 0.75 : Math.max(h.from.y + 0.5, 1.1), clamp(h.from.z + p.z - h.z0, -1.2, 3));
    },
    up: (h) => {
      if (busy) return;
      const tapped = h.far < 0.12, o = h.o.position;
      if (phase === 'press') { if (tapped || (Math.abs(o.x) < 1.5 && o.z < 1.4)) press(); else { restShell(); guide(); tip('조개껍데기를 찰흙 위까지 끌어요.'); } }
      else if (phase === 'lift') lift();
      else if (phase === 'pour') { if (tapped || (Math.abs(o.x) < 1.6 && o.z < 1.5)) pour(); else { o.set(HOME.x, 0, HOME.z); guide(); tip('컵을 자국 위까지 끌어요.'); } }
      else if (phase === 'peel') peel();
    },
  });
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), wait, reset });
  reset();

  // ── 자동 모드: 톡 눌렀을 때와 같은 함수로 차례대로 한다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait: rest, until, click }) => {
      const reach = async (p) => { await until(() => phase === p && !busy, 10000); hint(null); };
      click('[data-act="reset"]');
      await until(() => guess, 3500);
      if (!guess) choose('—');
      hint(null); say('조개껍데기를 찰흙에 꾹 눌러요.');
      await rest(1200); press();
      await reach('lift'); await rest(1500);
      say('조개껍데기를 떼어 봐요.'); lift();
      await reach('pour'); await rest(1000);
      say('석고 반죽을 자국에 부어요.'); pour();
      await reach('wait'); await rest(1500);
      click('[data-act="wait"]');
      await reach('peel'); await rest(1500);
      say('굳은 석고를 떼어 봐요.'); peel();
      await reach('done');
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
