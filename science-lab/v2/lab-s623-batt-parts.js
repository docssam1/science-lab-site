// 6-2 「전기의 이용」 01 — 전지의 수와 방향을 바꾸면 전구·전동기·버저·발광 다이오드는 어떻게 될까요?
// 전지를 끌어다 직렬연결하고, 스위치를 눌러 닫고, 부품을 바꿔 끼우며 표를 채운다.
import { dragger, onFloor, proxy, shadows, deskMat, reduced } from './lab-mag-common.js';
import { onActs, board, need } from './lab-s42-common.js';
import { openElec, clipEnd, wireLine, sagPath, tapWatch } from './lab-s623-common.js';
import { autoRun } from './auto-run.js';

const AX = -1.36, BX = 1.36, HZ = 1.15, WAIT = [1.36, 2.85], SW = [-1.45, -1.35], PT = [1.35, -1.35];
const PARTS = [['bulb', '전구'], ['motor', '전동기'], ['buzzer', '버저'], ['led', '발광 다이오드']];
// 교과서 결과: [전지 1개, 전지 2개, 전지 2개의 방향을 바꿈]
const RESULT = {
  bulb: ['켜져요', '더 밝아요', '똑같이 밝아요'],
  motor: ['돌아요', '더 빨리 돌아요', '반대로 돌아요'],
  buzzer: ['작은 소리', '큰 소리', '소리 안 남'],
  led: ['안 켜져요', '켜져요', '안 켜져요'],
};
const name = Object.fromEntries(PARTS);
const COND = ['전지 1개', '전지 2개', '방향 바꿈'];

export async function mountBattParts(el, opts = {}) {
  const lab = await openElec(el, {
    name: 'battparts', aria: '전지, 스위치, 부품을 이은 전기 회로. 전지를 끌어다 잇고 스위치를 눌러 닫아요.',
    top: `<div class="mg-chips s623-chips" role="group" aria-label="이을 부품">${PARTS.map(([k, t]) => `<button type="button" data-act="part" data-part="${k}" aria-pressed="${k === 'bulb'}">${t}</button>`).join('')}</div>`,
    steps: ['예상하기', '전구 알아보기', '부품 바꾸기'],
    choices: ['더 밝아져요', '똑같아요', '더 어두워져요'].map((t) => `<button type="button" class="btn" data-guess="${t}">${t}</button>`).join(''),
    cells: [['cells', '전지'], ['switch', '스위치'], ['see', '보이는 것']],
    buttons: '<button type="button" class="btn primary" data-act="switch">스위치 닫기</button><button type="button" class="btn" data-act="flip">전지 방향 바꾸기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['부품', '전지 1개', '전지 2개', '방향 바꿈'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, U, stage, read, tip, table, step, hint } = lab;
  el.querySelector('.mg-table').classList.add('s623-small');
  const root = stage.root, v = (a) => new THREE.Vector3(...a);
  stage.setView({ theta: 0, phi: 0.52, frame: [[-3.0, 0, -1.9], [3.0, 2.3, 3.3]] });
  deskMat(lab, root, 7.4, 6.6, { z: 0.6 });

  const [px, pz] = PT;
  const sub = (x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); root.add(g); return g; };
  // 전지 끼우개 두 개
  const holderA = sub(AX, 0, HZ), holderB = sub(WAIT[0], 0, WAIT[1]);
  const fill = (g, flip) => {
    [...g.children].forEach((c) => { if (c.userData.cell) g.remove(c); });
    const w = new THREE.Group(); w.userData.cell = true; g.add(w); U.holder(w, 0, 0, { n: 1, flip }); shadows(w);
  };
  const grabA = proxy(THREE, holderA, 2.3, 0.9, 1.1, 0, 0.4, 0), grabB = proxy(THREE, holderB, 2.3, 0.9, 1.1, 0, 0.4, 0);

  const slot = sub(), dash = P.matte(0xf0a020);
  for (let i = 0; i < 8; i++) for (const k of [-1, 1]) P.box(slot, 0.18, 0.02, 0.045, dash, BX - 1.0 + i * 0.285, 0.006, HZ + k * 0.6, 0.008);
  const slotText = board(lab, root, 1.8, 0.45, (g, W, H) => { g.font = `800 ${H * 0.7}px Pretendard, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8a5a00'; g.fillText('전지 자리', W / 2, H / 2); }, { x: BX, y: 0.008, z: HZ, px: 384 }).mesh;
  slotText.rotation.x = -Math.PI / 2;

  // 스위치
  const swG = sub(); const swEnds = U.knife(swG, SW[0], SW[1], { closed: false }); shadows(swG);
  const lever = swG.children[0].children.find((c) => c.isGroup);
  const grabS = proxy(THREE, root, 2.0, 1.1, 1.1, SW[0], 0.5, SW[1]);

  // 부품 네 가지
  const bulbs = ['off', 'dim', 'bright'].map((k) => {
    const g = sub(); U.socket(g, px, pz, { on: k !== 'off' }); shadows(g);
    const b = g.children[0].children.at(-1), glows = b.children.filter((o) => o.isSprite), rays = b.children.filter((o) => o.isMesh && o.material.color?.getHex() === 0xf2a900);
    glows.forEach((s) => { s.material.depthTest = false; s.scale.setScalar(k === 'dim' ? 1.0 : 2.5); if (k === 'dim') s.material.opacity = 0.55; });
    if (k === 'dim') { rays.forEach((r) => b.remove(r)); b.children.forEach((o) => { if (o.material?.emissiveIntensity && o.material.emissive?.getHex()) o.material.emissiveIntensity = 0.3; }); }
    return g;
  });
  const motorG = sub(px, 0, pz);
  P.box(motorG, 1.0, 0.5, 0.95, P.matte(0xc99a5b), 0, 0.25, -0.1, 0.05);
  const motorIn = new THREE.Group(); motorIn.position.y = 0.5; motorIn.scale.setScalar(0.72); motorG.add(motorIn);
  U.motor(motorIn, 0, 0, { fan: true }); shadows(motorG);
  const fan = motorIn.children[0].children.filter((c) => c.isGroup).at(-1);
  const arrow = new THREE.Group(); arrow.position.set(px, 0.95, pz + 0.75); root.add(arrow);
  {
    const red = new THREE.MeshBasicMaterial({ color: 0xd23b34, toneMapped: false }), R = 1.08, A = 1.5;
    const arc = new THREE.Mesh(new THREE.TorusGeometry(R, 0.055, 10, 48, A), red); arc.rotation.z = Math.PI / 2 - A / 2; arrow.add(arc);
    const end = Math.PI / 2 + A / 2, head = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 24), red);
    head.position.set(Math.cos(end) * R, Math.sin(end) * R, 0); head.rotation.z = end; arrow.add(head);
  }
  const buzzG = sub(); U.buzzer(buzzG, px, pz); shadows(buzzG);
  const waves = sub(px, 0.55, pz);
  const arcs = [0.55, 0.85, 1.15].map((r) => {
    const g = new THREE.Group(); waves.add(g);
    for (const a0 of [0.2, Math.PI - 0.95]) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 8, 32, 0.75), new THREE.MeshBasicMaterial({ color: 0x2456c4, toneMapped: false })); m.rotation.z = a0; g.add(m); }
    return g;
  });
  const ledY = 1.4;
  const leds = [false, true].map((on) => { const g = sub(); U.led(g, px, ledY, pz, { long: 'right', on, legL: 1.22, legS: 0.86 }); shadows(g); if (on) g.children[0].children.filter((o) => o.isSprite).forEach((s) => { s.material.depthTest = false; }); return g; });
  const ledBase = sub();
  P.box(ledBase, 0.34, 0.46, 0.4, P.paint(0x2f6b4a), px - 0.55, 0.23, pz, 0.05);
  P.box(ledBase, 0.34, 0.12, 0.4, P.paint(0x2f6b4a), px + 0.55, 0.06, pz, 0.03); shadows(ledBase);
  const legTag = KIT.label('긴 다리', { size: 0.34 }); legTag.position.set(px + 1.35, 1.55, pz); root.add(legTag);

  const TERM = {
    bulb: [[px - 0.66, 0.34, pz], [px + 0.66, 0.34, pz]],
    motor: [[px - 0.36, 0.95, pz - 0.43], [px + 0.36, 0.95, pz - 0.43]],
    buzzer: [[px - 0.82, 0.13, pz], [px + 0.82, 0.13, pz]],
    led: [[px - 0.55, 0.54, pz], [px + 0.55, 0.18, pz]],
  };

  // 전선: A(−) → 스위치 → 부품 → (B) → A(+)
  const clip = (color) => clipEnd(lab, root, color);
  const cAm = clip(U.BLACK), cSl = clip(U.BLACK), cSr = clip(U.BLACK), cPl = clip(U.BLACK), cPr = clip(U.RED), cPlus = clip(U.RED);
  const wBack = wireLine(lab, root, U.BLACK), wMid = wireLine(lab, root, U.BLACK), wPlus = wireLine(lab, root, U.RED), link = wireLine(lab, root, U.RED, 0.06);
  cAm.set(v([AX - 1.25, 0.63, HZ]), v([0.6, -0.3, 0.74]));
  cSl.set(v(swEnds.left), v([0.65, -0.2, -0.73])); cSr.set(v(swEnds.right), v([-0.65, -0.2, -0.73]));
  wBack.set(sagPath(THREE, cAm, cSl, { via: [[-3.1, 0.07, -0.1]] }));
  link.set([[AX + 1.22, 0.64, HZ], [(AX + BX) / 2 - 0.2, 0.95, HZ], [(AX + BX) / 2 + 0.2, 0.95, HZ], [BX - 1.22, 0.64, HZ]]);

  let part, n, flip, closed, guess, got, recs, busy;
  const cond = () => (flip ? (n === 2 ? 2 : -1) : n - 1);
  const has = (p, c) => got.has(`${p} ${c}`);
  const rowsNow = () => PARTS.map(([k, t]) => [t, ...[0, 1, 2].map((c) => (has(k, c) ? RESULT[k][c] : '?'))]);
  const see = () => (!closed ? '아무 일 없음' : RESULT[part][flip ? (part !== 'bulb' || n === 2 ? 2 : 0) : n - 1]);

  let audio = null, osc = null, stopAt = 0;
  function quiet() { try { osc?.stop(); } catch { /* 이미 멈춤 */ } osc = null; }
  function beep() {
    quiet();
    if (!(closed && part === 'buzzer' && !flip)) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume?.();
      const g = audio.createGain(); g.gain.value = n === 2 ? 0.07 : 0.015; g.connect(audio.destination);
      osc = audio.createOscillator(); osc.type = 'square'; osc.frequency.value = 2200; osc.connect(g); osc.start(); osc.stop(audio.currentTime + 1.2);
    } catch { /* 소리를 낼 수 없는 기기 */ }
  }

  function draw() {
    const on = closed, lit = part === 'bulb' ? (on ? (n === 2 ? 2 : 1) : 0) : 0;
    bulbs.forEach((g, i) => { g.visible = part === 'bulb' && i === lit; });
    motorG.visible = part === 'motor'; arrow.visible = part === 'motor' && on; arrow.scale.x = flip ? -1 : 1;
    buzzG.visible = part === 'buzzer'; waves.visible = part === 'buzzer' && on && !flip;
    arcs.forEach((a, i) => { a.visible = n === 2 || i === 0; });
    const ledOn = on && n === 2 && !flip;
    leds[0].visible = part === 'led' && !ledOn; leds[1].visible = part === 'led' && ledOn; ledBase.visible = legTag.visible = part === 'led';
    lever.rotation.z = on ? 0 : 0.72;
    slot.visible = slotText.visible = n === 1;
    const [l, r] = TERM[part];
    cPl.set(v(l), v([0.72, -0.25, -0.65])); cPr.set(v(r), v([-0.72, -0.25, -0.65]));
    cPlus.set(v([n === 2 ? BX + 1.25 : AX + 1.25, 0.63, HZ]), v([-0.6, -0.3, 0.74]));
    wMid.set(sagPath(THREE, cSr, cPl, { sag: 0.2 }));
    wPlus.set(sagPath(THREE, cPr, cPlus, { via: n === 2 ? [[3.1, 0.07, -0.1]] : [[px + 0.3, 0.07, -0.15], [0.5, 0.07, 0.35]] }));
    link.mesh.visible = n === 2;
    el.querySelectorAll('[data-part]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.part === part)));
    const sw = el.querySelector('[data-act="switch"]'); sw.textContent = on ? '스위치 열기' : '스위치 닫기';
    read('cells', `${n}개${flip ? ' (바꿈)' : ''}`); read('switch', on ? '닫음' : '열림'); read('see', see());
    el.dataset.v = `${part} ${n} ${flip ? 'flip' : '-'} ${closed ? 'closed' : 'open'} ${got.size}`;
  }

  // 아직 빈 칸 가운데 다음에 알아볼 것
  function nextCell() {
    for (const c of [0, 1]) if (!has('bulb', c)) return ['bulb', c];
    const order = [...new Set([part, 'motor', 'buzzer', 'led', 'bulb'])];
    for (const p of order) for (const c of [0, 1, 2]) if (!has(p, c)) return [p, c];
    return null;
  }
  function guide() {
    need(el, null);
    if (guess == null || busy) return hint(null);
    const next = nextCell(); if (!next) return hint(null);
    const [p, c] = next, wantN = c === 0 ? 1 : 2, wantFlip = c === 2;
    const at = (vec, label) => hint({ from: () => v(vec), to: () => v(vec), label });
    if (p !== part) { need(el, `[data-part="${p}"]`); return hint(null); }
    if (n !== wantN) {
      return wantN === 2 ? hint({ from: () => holderB.position, to: () => v([BX, 0, HZ]), label: '빈자리로 끌어요', far: 0.9 })
        : hint({ from: () => holderB.position, to: () => v([WAIT[0], 0, WAIT[1]]), label: '아래로 끌어 빼요', far: 0.9 });
    }
    if (flip !== wantFlip) { need(el, '[data-act="flip"]'); return hint(null); }
    if (!closed) return at([SW[0] + 0.55, 0.9, SW[1]], '눌러서 닫아요');
    return hint(null);
  }
  function say() {
    if (guess == null) return tip('전지 두 개를 직렬연결하면 전구는 어떻게 될까요?');
    const next = nextCell();
    if (!next) return tip('전지를 늘리면 더 세져요. 방향을 바꾸면 전동기는 반대로 돌고, 버저와 발광 다이오드는 안 돼요.');
    if (has('bulb', 1) && part === 'bulb' && got.size === 2) return tip(`${guess === 'skip' ? '' : guess === '더 밝아져요' ? '예상대로 ' : '예상과 달리 '}더 밝아졌어요. 이제 위에서 다른 부품을 골라요.`);
    const [p, c] = next, wantN = c === 0 ? 1 : 2, wantFlip = c === 2;
    if (p !== part) return tip(`위에서 「${name[p]}」를 골라요.`);
    if (n !== wantN) return tip(wantN === 2 ? '아래 전지를 끌어다 빈자리에 이어요.' : '이어 놓은 전지를 아래로 끌어 빼요.');
    if (flip !== wantFlip) return tip(wantFlip ? '「전지 방향 바꾸기」를 눌러요.' : '전지 방향을 다시 되돌려요.');
    if (!closed) return tip('스위치를 눌러 닫아요.');
    return tip(`${name[part]}: ${see()}.`);
  }

  function record() {
    const c = cond();
    if (guess == null || !closed || c < 0 || has(part, c)) return false;
    got.add(`${part} ${c}`); recs = [...recs, [name[part], COND[c], RESULT[part][c]]];
    table(rowsNow()); opts.onRecord?.(recs);
    step(!(has('bulb', 0) && has('bulb', 1)) ? 1 : got.size === 12 ? 3 : 2);
    return true;
  }
  // 바꾼 뒤: 그리고, 적고, 안내한다. 방금 적었으면 잠깐 결과를 보여 준다.
  function change() {
    lab.clear(); busy = false; draw(); beep();
    if (record() && nextCell()) {
      busy = true; hint(null); need(el, null); tip(`${name[part]}, ${COND[cond()]}: ${see()}. 표에 적었어요.`);
      lab.tween(2, () => {}, () => { busy = false; say(); guide(); });
      return;
    }
    say(); guide();
  }

  function reset() {
    lab.clear(); quiet(); part = 'bulb'; n = 1; flip = false; closed = false; guess = null; got = new Set(); recs = []; busy = false;
    fill(holderA, false); fill(holderB, false); holderB.position.set(WAIT[0], 0, WAIT[1]);
    table(rowsNow()); step(0); draw(); say(); hint(null); need(el, null);
  }

  const setFlip = () => { flip = !flip; fill(holderA, flip); fill(holderB, flip); change(); };
  const toggle = () => { closed = !closed; change(); };
  const tap = tapWatch(), pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (guess == null) return null;
      const hit = ray.intersectObjects([grabS, grabA, grabB], false)[0];
      if (!hit) return null;
      return { kind: hit.object === grabS ? 'switch' : hit.object === grabA ? 'flip' : 'battery', off: new THREE.Vector3() };
    },
    down: (h, ray) => {
      const p = onFloor(THREE, ray, 0.4, pt); tap.down(p);
      if (h.kind === 'battery' && p) { h.off.subVectors(holderB.position, p); h.off.y = 0; }
    },
    move: (h, ray) => {
      const p = onFloor(THREE, ray, 0.4, pt); if (!p) return; tap.move(p);
      if (h.kind !== 'battery' || !tap.moved) return;
      if (!h.lifted) { h.lifted = true; hint(null); if (n === 2) { n = 1; draw(); beep(); } }
      holderB.position.set(Math.max(-1.8, Math.min(1.9, p.x + h.off.x)), 0.2, Math.max(0.2, Math.min(3.0, p.z + h.off.z)));
    },
    up: (h) => {
      if (h.kind === 'switch') { if (tap.tap) toggle(); return; }
      if (h.kind === 'flip') { if (tap.tap) setFlip(); return; }
      const p = holderB.position;
      let into = Math.abs(p.x - BX) < 1.0 && Math.abs(p.z - HZ) < 0.85;
      if (!h.lifted) into = n === 1;
      n = into ? 2 : 1;
      const from = p.clone(), to = v(into ? [BX, 0, HZ] : [WAIT[0], 0, WAIT[1]]);
      link.mesh.visible = false;
      lab.tween(0.25, (u) => holderB.position.lerpVectors(from, to, u), change);
    },
  });

  onActs(lab, el, {
    guess: (b) => { guess = b.dataset.guess; step(1); change(); lab.show(); },
    part: (b) => { part = b.dataset.part; change(); },
    switch: () => { toggle(); lab.show(); },
    flip: () => { setFlip(); lab.show(); },
    reset,
  });

  lab.frames.add((dt, t) => {
    if (fan && part === 'motor' && closed && !reduced()) fan.rotation.z += dt * (flip ? -1 : 1) * (n === 2 ? 11 : 3.5);
    if (waves.visible && !reduced()) arcs.forEach((a, i) => { a.scale.setScalar(1 + 0.07 * Math.sin(t * 7 - i * 1.3)); });
  });
  stage._on(document, 'visibilitychange', () => { if (document.hidden) quiet(); });
  stage._cleanups.push(() => { quiet(); audio?.close?.(); });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    let moving = false;
    const settle = () => holderB.position.set(n === 2 ? BX : WAIT[0], 0, n === 2 ? HZ : WAIT[1]);
    // 결과를 적는 동안(busy)은 기다렸다가 다음 조작을 한다
    const next = async () => { await ctl.until(() => !busy, 30000); await ctl.wait(1200); hint(null); need(el, null); };
    const battery = async (want) => {
      if (n === want) return;
      moving = true; hint(null); need(el, null);
      if (n === 2) { n = 1; draw(); beep(); }
      const a = holderB.position.clone(), b = v(want === 2 ? [BX, 0, HZ] : [WAIT[0], 0, WAIT[1]]);
      link.mesh.visible = false;
      await ctl.tween(1000, (u) => { holderB.position.lerpVectors(a, b, u); holderB.position.y = Math.sin(Math.PI * u) * 0.5; });
      moving = false; n = want; change();
      await next();
    };
    const turn = async (want) => { if (flip === want) return; ctl.click('[data-act="flip"]'); await next(); };
    reset();
    try {
      ctl.say('전지 두 개를 직렬연결하면 전구는 어떻게 될까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) { guess = 'skip'; step(1); change(); }
      await next();
      ctl.click('[data-act="switch"]'); await next();
      // 전구 → 전동기 → 버저 → 발광 다이오드. 바꾸는 손이 적게 가는 차례로 세 가지씩 알아본다.
      for (const [p, forward] of [['bulb', true], ['motor', false], ['buzzer', true], ['led', false]]) {
        if (part !== p) { ctl.click(`[data-part="${p}"]`); await next(); }
        if (forward) { await battery(1); await turn(false); await battery(2); await turn(true); }
        else { await battery(2); await turn(true); await turn(false); await battery(1); }
      }
    } finally {
      if (moving) { settle(); draw(); }
      if (guess != null && !busy) { say(); guide(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return recs; }, pause() { quiet(); }, dispose: lab.dispose };
}
