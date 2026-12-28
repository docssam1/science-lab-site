// 5-2 자원과 에너지 01 — 바른 분리배출
// 페트병을 끌어 비우고 헹군 뒤, 라벨을 떼고, 위에서 눌러 납작하게 해서 알맞은 통에 넣는다. 종이·캔·유리병도 나눠 넣는다.
import { openS523, onActs, carry, dragger, onWall, glide, proxy, shadows, deskMat } from './lab-s523-common.js';
import { board } from './lab-s42-common.js';
import { autoRun } from './auto-run.js';

const BINS = [['paper', '종이', 0x2f6b4a], ['can', '캔', 0xd9a441], ['glass', '유리', 0x3f8f86], ['pet', '플라스틱', 0xb4512e]];
const BX = (i) => -2.25 + i * 1.5, BZ = -0.85, LIFT = 1.9;

export async function mountPetSort(el, opts = {}) {
  const lab = await openS523(el, {
    name: 'petsort', aria: '분리배출함 네 개와 음료가 조금 남은 페트병. 페트병을 끌어 차례대로 손질해 알맞은 통에 넣어요.',
    steps: ['예상하기', '헹구기', '라벨 떼기', '넣기'],
    choices: BINS.map(([, n]) => `<button type="button" class="btn" data-guess="${n}">${n}<br>통</button>`).join(''),
    cells: [['state', '페트병'], ['sorted', '통에 넣은 것']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['차례', '한 일'],
  });
  if (!lab) return {};
  const { THREE, P, W, stage, read, tip, table, step, hint } = lab;
  const U = await import('../tools/textbook-3d/parts-s52-u04.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.95, frame: [[-2.95, 0, -1.4], [2.95, 2.3, 1.8]] });
  deskMat(lab, root, 7.2, 4.6, { z: 0.15 });

  // 통 이름은 통 앞면 아래에 붙인 이름판에 쓴다
  BINS.forEach(([kind, name, color], i) => {
    U.bin(root, BX(i), BZ, color, kind, 1.08);
    board(lab, root, 1.22, 0.5, (c, w, h) => {
      c.fillStyle = '#fffdf6'; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 22); c.fill();
      c.font = `800 ${name.length > 3 ? 60 : 72}px Pretendard, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#141b5d'; c.fillText(name, w / 2, h / 2 + 3);
    }, { x: BX(i), y: 0.27, z: BZ + 0.54 });
  });

  // 개수대
  const sink = P.grp(root, -1.8, 0, 1.15);
  P.box(sink, 1.55, 0.22, 1.15, P.metal(0xcfd6db), 0, 0.11, 0, 0.08);
  P.box(sink, 1.25, 0.02, 0.85, P.matte(0x8fa8b8), 0, 0.23, 0, 0.01);
  P.tube(sink, [[-0.6, 0.2, -0.45], [-0.6, 1.6, -0.45], [-0.35, 1.85, -0.3], [0.05, 1.82, -0.05], [0.08, 1.65, 0]], 0.07, P.metal(0xaeb9c2));
  const stream = P.cyl(sink, 0.05, 0.06, 1.35, new THREE.MeshPhysicalMaterial({ color: 0x66bdea, transparent: true, opacity: 0.75, roughness: 0.1, depthWrite: false }), 0.08, 0.95, 0);
  stream.userData.noShadow = true; stream.visible = false;
  const pour = P.cyl(root, 0.055, 0.075, 1, new THREE.MeshPhysicalMaterial({ color: 0xe8862e, transparent: true, opacity: 0.9, roughness: 0.15, depthWrite: false }), 0, 0, 1.15);
  pour.userData.noShadow = true; pour.userData.noFrame = true; pour.visible = false;
  shadows(root);
  const sinkSign = lab.sign(sink, 0, 0.3, 0.75, 0.28);

  // 페트병
  const HOME = new THREE.Vector3(0.1, 0.02, 1.15);
  const bottle = new THREE.Group(); root.add(bottle);
  const tilt = P.grp(bottle, 0, 1.1, 0), body = P.grp(tilt, 0, -1.1, 0);
  U.pet(body, 0, 0, 0, 0.98, { label: false, cap: false });
  const drink = P.cyl(body, 0.47, 0.47, 0.65, new THREE.MeshPhysicalMaterial({ color: 0xe8862e, transparent: true, opacity: 0.85, roughness: 0.15, depthWrite: false }), 0, 0.39, 0);
  drink.userData.noShadow = true;
  shadows(bottle);
  const bottleGrab = proxy(THREE, bottle, 1.3, 2.7, 1.3, 0, 1.3, 0);
  const petSign = lab.sign(bottle, 0, 3.05, 0, 0.3);

  // 라벨: 병에 감겨 있다가, 떼면 납작하게 펴진다
  const label = new THREE.Group(); root.add(label);
  const ring = P.grp(label), flat = P.grp(label);
  const band = (r, h, c) => P.mesh(ring, new THREE.CylinderGeometry(r, r, h, 64, 1, true), P.paint(c, { side: THREE.DoubleSide }), 0, 0, 0);
  band(0.545, 0.62, 0x2f8a5b); band(0.549, 0.17, 0xf5f1e6);
  P.box(flat, 1.25, 0.03, 0.62, P.paint(0x2f8a5b), 0, 0, 0, 0.008); P.box(flat, 1.25, 0.034, 0.17, P.paint(0xf5f1e6), 0, 0.002, 0, 0.008);
  flat.visible = false;
  const labelGrab = proxy(THREE, label, 1.6, 1.1, 1.6, 0, 0, 0);
  const LABEL_HOME = new THREE.Vector3(HOME.x, 1.15, HOME.z), LABEL_END = new THREE.Vector3(2.05, 0.05, 1.45);

  // 다른 쓰레기
  const others = [['paper', '종이', -0.35], ['can', '캔', 0.95], ['glass', '유리', 2.25]].map(([kind, name, x], i) => {
    const obj = new THREE.Group(); root.add(obj);
    if (kind === 'paper') { const g = U.paperStack(obj, 0, 0, 0.55); g.rotation.y = 0.15; }
    if (kind === 'can') U.can(obj, 0, 0, 0, 0.7);
    if (kind === 'glass') U.glassBottle(obj, 0, 0, 0, 0.62);
    shadows(obj);
    const grab = proxy(THREE, obj, 1.2, 1.5, 1.1, 0, 0.6, 0);
    return { kind, name: ['헌 종이', '빈 캔', '유리병'][i], obj, grab, home: new THREE.Vector3(x, 0.02, 1.25), bin: i, in: false, sign: lab.sign(obj, 0, 0.12, 0.75, 0.28) };
  });

  let phase = 0, guess = '', done = [], count = 0, busy = null;
  let demo = false;   // 자동 모드가 손댄 판은 아이의 분류 기록으로 저장하지 않는다(처음부터 하면 다시 저장)
  const rows = () => done.map((t, i) => [`${i + 1}`, t]);
  function note(text) { done.push(text); table(rows()); if (!demo) opts.onRecord?.(rows()); }
  const guides = {
    1: () => hint({ from: () => bottle.position.clone().setY(1.0), to: () => new THREE.Vector3(-1.8, 1.0, 1.15), far: 0.7, label: '개수대로 끌어요' }),
    2: () => hint({ from: () => label.position.clone(), to: () => LABEL_END.clone().setY(0.9), far: 0.7, label: '라벨을 당겨요' }),
    3: () => hint({ from: () => new THREE.Vector3(HOME.x, 2.45, HOME.z), to: () => new THREE.Vector3(HOME.x, 0.6, HOME.z), far: 0.7, label: '아래로 눌러요' }),
    4: () => hint({ from: () => bottle.position.clone().setY(0.7), to: () => new THREE.Vector3(0.1, 1.9, BZ), far: 0.7, label: '통에 넣어요' }),
    5: () => { const o = others.find((q) => !q.in); if (o) hint({ from: () => o.obj.position.clone().setY(0.7), to: () => new THREE.Vector3(o.obj.position.x, 1.9, BZ), far: 0.7, label: '맞는 통에 넣어요' }); },
  };
  function go(p) { phase = p; guides[p]?.(); }

  function choose(v) {
    guess = v; step(1); go(1); sinkSign.set('개수대');
    tip('페트병에 음료가 조금 남았어요. 먼저 개수대로 끌어 비우고 헹궈요.');
  }
  function rinse() {
    phase = 1.5; hint(null); sinkSign.set(''); petSign.set(''); label.visible = false;
    const lab0 = new THREE.Vector3(-0.5, 0.7, 1.15);
    glide(lab, bottle, lab0, 0.3);
    tip('음료를 쏟아 내고 물로 헹궈요…');
    busy = lab.tween(2.8, (u) => {
      const a = u < 0.3 ? u / 0.3 : u > 0.82 ? (1 - u) / 0.18 : 1;
      tilt.rotation.z = 2.0 * Math.max(0, Math.min(1, u < 0.45 ? a : (0.55 - u) / 0.1));
      // 입구에서 개수대까지 쏟아지는 음료
      const mx = bottle.position.x - Math.sin(tilt.rotation.z) * 1.4, my = bottle.position.y + 1.1 + Math.cos(tilt.rotation.z) * 1.4;
      pour.visible = u > 0.13 && u < 0.38; pour.position.set(mx, (my + 0.24) / 2, 1.15); pour.scale.y = Math.max(0.01, my - 0.24);
      drink.scale.y = Math.max(0.001, 1 - u * 2.6); drink.position.y = 0.06 + 0.33 * drink.scale.y; drink.visible = u < 0.38;
      stream.visible = u > 0.55 && u < 0.85;
    }, () => {
      busy = null; tilt.rotation.z = 0; stream.visible = false; pour.visible = false; drink.visible = false;
      glide(lab, bottle, HOME, 0.45, () => { label.visible = true; }, 0.6);
      read('state', '깨끗해요'); note('비우고 헹궜어요'); step(2); go(2);
      tip('라벨은 재질이 달라요. 라벨을 옆으로 당겨 떼요.');
    });
  }
  function peeled() {
    phase = 2.5; hint(null); ring.visible = false; flat.visible = true; glide(lab, label, LABEL_END, 0.4, null, 0.4);
    read('state', '라벨 없음'); note('라벨을 떼어 따로 두었어요'); step(3); go(3);
    tip('부피를 줄여요. 페트병 위를 잡고 아래로 눌러 납작하게 해요.');
  }
  const squash = (k) => { body.scale.set(1 + (1 - k) * 0.25, k, 1 + (1 - k) * 0.1); };
  function squashed() {
    hint(null); squash(0.5); read('state', '납작해요'); note('눌러서 납작하게 했어요'); go(4);
    tip('이제 알맞은 통으로 끌어다 넣어요.');
  }
  function into(obj, i, sec, done2) {
    const to = new THREE.Vector3(BX(i), 1.75, BZ);
    glide(lab, obj, to, 0.25, () => glide(lab, obj, new THREE.Vector3(BX(i), 0.55, BZ), sec, () => { obj.visible = false; done2?.(); }));
  }
  const binAt = (p) => (p.z < 0.25 ? BINS.findIndex((_, i) => Math.abs(p.x - BX(i)) < 0.75) : -1);
  function dropPet(p) {
    const i = binAt(p);
    if (i !== 3) {
      glide(lab, bottle, HOME, 0.45); guides[4]();
      tip(i < 0 ? '통 위까지 끌어다 놓아요.' : `거기는 ${BINS[i][1]} 통이에요. 페트병은 무엇으로 만들었을까요?`); return;
    }
    hint(null); label.visible = false; petSign.set(''); into(bottle, 3, 0.3); count = 1; read('sorted', '1개'); read('state', '플라스틱 통'); note('페트병 → 플라스틱 통');
    others.forEach((o, k) => { o.obj.visible = true; o.obj.position.copy(o.home).setY(2.5); glide(lab, o.obj, o.home, 0.4 + k * 0.12); o.sign.set(o.name); });
    go(5); tip('잘했어요! 종이, 캔, 유리병도 섞이지 않게 맞는 통에 넣어요.');
  }
  function dropOther(o, p) {
    const i = binAt(p);
    if (i !== o.bin) {
      glide(lab, o.obj, o.home, 0.45); o.sign.set(o.name); guides[5]();
      tip(i < 0 ? '통 위까지 끌어다 놓아요.' : `거기는 ${BINS[i][1]} 통이에요. 섞이면 재활용하기 어려워요.`); return;
    }
    o.in = true; o.sign.set(''); into(o.obj, i, 0.3); count++; read('sorted', `${count}개`); note(`${o.name} → ${BINS[i][1]} 통`);
    if (others.every((q) => q.in)) { phase = 6; step(4); hint(null); tip(`비우고, 라벨 떼고, 납작하게, 종류별로! 분리배출 끝. (페트병 통 예상: ${guess === 'skip' ? '—' : guess})`); }
    else { guides[5](); tip('좋아요! 남은 것도 넣어요.'); }
  }
  const clampDrag = (it, p) => { p.x = Math.max(-2.8, Math.min(2.8, p.x)); p.z = Math.max(-1.0, Math.min(1.7, p.z)); };
  carry(el, lab, {
    items: [{ obj: bottle, grab: bottleGrab, pet: true }], plane: 'floor', lift: LIFT,
    can: () => (phase === 1 || phase === 4) && !busy,
    down: () => { hint(null); label.visible = false; petSign.set(''); },
    move: clampDrag,
    up: (it, p) => {
      if (phase === 1) {
        if (p.x < -1.1) rinse(); else { glide(lab, bottle, HOME, 0.4, () => { label.visible = true; }); guides[1](); tip('왼쪽 개수대까지 끌어가요.'); }
      } else dropPet(p);
    },
  });
  carry(el, lab, {
    items: [{ obj: label, grab: labelGrab }], plane: 'wall', z: LABEL_HOME.z,
    can: () => phase === 2 && label.visible,
    down: () => hint(null),
    move: (it, p) => { p.x = Math.max(-2.4, Math.min(2.6, p.x)); p.y = Math.max(0.25, Math.min(2.2, p.y)); },
    up: (it, p) => { if (Math.hypot(p.x - LABEL_HOME.x, p.y - LABEL_HOME.y) > 0.7) peeled(); else { glide(lab, label, LABEL_HOME, 0.3); guides[2](); tip('더 멀리 당겨요.'); } },
  });
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (phase === 3 && ray.intersectObject(bottleGrab).length ? {} : null),
    down: (h, ray) => { hint(null); h.y0 = onWall(THREE, ray, HOME.z, pt)?.y ?? 2; h.k = 1; },
    move: (h, ray) => { const p = onWall(THREE, ray, HOME.z, pt); if (!p) return; h.k = Math.max(0.5, Math.min(1, 1 - (h.y0 - p.y) / 1.6)); squash(h.k); },
    up: (h) => { if (h.k < 0.68) squashed(); else { squash(1); guides[3](); tip('더 세게, 아래까지 눌러요.'); } },
  });
  carry(el, lab, {
    items: others, plane: 'floor', lift: LIFT,
    can: (o) => phase === 5 && !o.in && o.obj.visible,
    down: (o) => { hint(null); o.sign.set(''); },
    move: clampDrag,
    up: (o, p) => dropOther(o, p),
  });

  function reset() {
    lab.clear(); busy = null; phase = 0; guess = ''; done = []; count = 0; demo = false;
    bottle.visible = true; bottle.position.copy(HOME); tilt.rotation.z = 0; squash(1); drink.visible = true; drink.scale.y = 1; drink.position.y = 0.39; stream.visible = false; pour.visible = false;
    label.visible = true; ring.visible = true; flat.visible = false; label.position.copy(LABEL_HOME); petSign.set('페트병'); sinkSign.set('');
    others.forEach((o) => { o.in = false; o.obj.visible = false; o.obj.position.copy(o.home); o.sign.set(''); });
    step(0); table([]); hint(null); read('state', '음료가 남음'); read('sorted', '0개');
    tip('음료를 마신 페트병은 어느 통에 넣어야 할까요?');
  }
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), reset });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    const move = (obj, to, ms) => { const a = obj.position.clone(); return ctl.tween(ms, (u) => obj.position.lerpVectors(a, to, u)); };
    const at = (x, z) => new THREE.Vector3(x, LIFT, z);
    reset(); demo = true;
    try {
      ctl.say('페트병은 어느 통에 넣어야 할까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      ctl.say('먼저 개수대에서 비우고 헹궈요.');
      await ctl.wait(1500);
      hint(null); label.visible = false; petSign.set('');
      await move(bottle, at(-1.8, 1.15), 1200);
      rinse();
      await ctl.until(() => phase === 2 && label.visible, 30000);
      await ctl.wait(2000);
      hint(null);
      await move(label, new THREE.Vector3(LABEL_HOME.x + 1.1, 1.3, LABEL_HOME.z), 1000);
      peeled();
      await ctl.wait(2500);
      hint(null);
      await ctl.tween(1200, (u) => squash(1 - 0.5 * u));
      squashed();
      await ctl.wait(2500);
      hint(null); petSign.set('');
      await move(bottle, at(BX(3), BZ), 1400);
      dropPet(bottle.position);
      await ctl.wait(2500);
      for (const o of others) {
        hint(null); o.sign.set('');
        await move(o.obj, at(BX(o.bin), BZ), 1200);
        dropOther(o, o.obj.position);
        await ctl.wait(1800);
      }
    } finally {
      // 옮기다 멈춘 것은 제자리로
      if (phase === 1) { bottle.position.copy(HOME); label.visible = true; petSign.set('페트병'); }
      else if (phase === 2) label.position.copy(LABEL_HOME);
      else if (phase === 3) squash(1);
      else if (phase === 4) { bottle.position.copy(HOME); }
      else if (phase === 5) others.forEach((o) => { if (!o.in) { o.obj.position.copy(o.home); o.sign.set(o.name); } });
      guides[phase]?.();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows(); }, pause() {}, dispose: lab.dispose };
}
