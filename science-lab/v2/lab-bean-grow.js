// 3-1 생물의 한살이 「물과 햇빛이 식물의 자람에 어떤 영향을 줄까요?」
// 물뿌리개나 상자를 한 화분에만 끌어다 놓고, 3일씩 지나며 키와 잎을 비교한다.
import { openMagLab, dragger, onWall, shadows, proxy, deskMat, clamp, reduced, drop } from './lab-mag-common.js';
import { addCss, canvasTex, plate, mover, smooth, screenXY, lerp, setPressed, need, fontReady } from './lab-s313-common.js';
import { autoRun } from './auto-run.js';

const PX = [-1.3, 1.3];
const CM = 0.125, SOIL = 1.0;
const GOOD = { h: [10, 13, 17, 20], n: [4, 5, 6, 8], c: [0x4f8f3a, 0x4a8c36, 0x468934, 0x428632], droop: [0, 0, 0, 0], word: ['초록', '초록', '초록', '초록'], thin: 0 };
const DRY = { h: [10, 10, 10, 10], n: [4, 4, 3, 3], c: [0x4f8f3a, 0x7d8f3c, 0x9c933a, 0xa98a38], droop: [0, 0.35, 0.65, 0.85], word: ['초록', '시든', '시든', '누런'], thin: 0 };
const DARK = { h: [10, 15, 19, 23], n: [4, 4, 5, 5], c: [0x4f8f3a, 0x8fb44e, 0xc0c65c, 0xddd06c], droop: [0, 0.05, 0.1, 0.16], word: ['초록', '연한 초록', '노란', '노란'], thin: 1 };

export async function mountBeanGrow(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'beangrow', aria: '비슷한 강낭콩 화분 두 개. 물뿌리개나 상자를 한 화분에만 끌어다 놓고 자라는 모습을 비교해요.',
    steps: ['고르기', '키우기', '결과 보기'],
    choices: '<button type="button" class="btn" data-q="water" aria-pressed="false">물이 필요할까?</button><button type="button" class="btn" data-q="sun" aria-pressed="false">햇빛이 필요할까?</button>',
    cells: [['what', '다르게 하는 것'], ['day', '지난 날']],
    buttons: '<button type="button" class="btn s313-go" data-act="wait" hidden>3일 지나기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['지난 날', '1번 화분', '2번 화분'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [U] = await Promise.all([import('../tools/textbook-3d/parts-s31-u04.js'), fontReady('번화분물줌안햇빛상자 cm0123456789뿌리개')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 6.0, 4.4, { color: 0xd8bd90, z: 0.6 });

  // 가운데 자(흙 위에서부터 cm)
  const rulerTex = canvasTex(THREE, 180, 1040, (c, W, H) => {
    c.fillStyle = '#f7d96a'; c.fillRect(0, 0, W, H);
    const y0 = H - 20, per = (H - 140) / 24;
    c.strokeStyle = '#2b3340'; c.fillStyle = '#2b3340'; c.font = '800 62px Pretendard, sans-serif'; c.textAlign = 'right'; c.textBaseline = 'middle';
    for (let i = 0; i <= 24; i += 2) { const y = y0 - i * per, big = i % 4 === 0; c.lineWidth = big ? 8 : 5; c.beginPath(); c.moveTo(0, y); c.lineTo(big ? 62 : 36, y); c.stroke(); if (big && i) c.fillText(String(i), W - 12, y); }
    c.textAlign = 'center'; c.font = '800 50px Pretendard, sans-serif'; c.fillText('cm', W / 2, 34);
  });
  const RH = 24 * CM * 1040 / 900;
  const ruler = new THREE.Mesh(new THREE.PlaneGeometry(RH * 180 / 1040, RH), new THREE.MeshBasicMaterial({ map: rulerTex, toneMapped: false }));
  ruler.position.set(0, SOIL - (20 / 1040) * RH + RH / 2, -0.35); world.add(ruler);
  P.cyl(world, 0.04, 0.04, SOIL, P.matte(0x8a6a45), 0, SOIL / 2, -0.36);

  // 해
  const sun = new THREE.Group(); sun.position.set(-1.95, 4.05, -0.7); sun.scale.setScalar(0.75); world.add(sun);
  const sm = new THREE.MeshBasicMaterial({ color: 0xffc933, toneMapped: false });
  sun.add(new THREE.Mesh(new THREE.CircleGeometry(0.3, 40), sm));
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.07), sm); m.position.set(Math.cos(a) * 0.47, Math.sin(a) * 0.47, 0); m.rotation.z = a; sun.add(m); }

  const free3 = (o) => { o.removeFromParent(); o.traverse((m) => { m.geometry?.dispose(); for (const x of [].concat(m.material || [])) { x.map?.dispose(); x.dispose(); } }); };
  function plantModel(h, n, color, droop, thin) {
    const g = new THREE.Group(), stem = P.matte(new THREE.Color(0x6fa04a).lerp(new THREE.Color(0xd9e4a0), thin).getHex());
    const at = (t) => [0.05 * Math.sin(t * 5) + droop * h * 0.3 * t * t * t, h * t - droop * h * 0.2 * t * t * t, 0];
    P.tube(g, Array.from({ length: 9 }, (_, i) => at(i / 8)), lerp(0.066, 0.03, thin), stem);
    const size = lerp(0.74, 0.54, thin);
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 1 : 0.3 + 0.7 * (i / (n - 1)), side = i % 2 ? 1 : -1, a = (side > 0 ? 0 : Math.PI) + [0.35, -0.35, -0.5, 0.5][i % 4], base = at(t);
      const tip = [base[0] + 0.3 * Math.cos(a), base[1] + 0.14 - droop * 0.45, base[2] - 0.3 * Math.sin(a)];
      P.tube(g, [base, [(base[0] + tip[0]) / 2, (base[1] + tip[1]) / 2 + 0.08, (base[2] + tip[2]) / 2], tip], 0.022, stem);
      const b = U.blade(g, tip, size, color, a, 0.22 - droop * 1.25);
      // 잎 넓은 면이 앞에서 보이게 눕힌다
      b.children[0].rotation.x = (Math.cos(a) > 0 ? 1 : -1) * 0.75;
    }
    shadows(g);
    return g;
  }

  const pots = PX.map((x, i) => {
    U.pot(world, x, 0, 0.9);
    const holder = new THREE.Group(); holder.position.set(x, SOIL, 0); world.add(holder);
    const grab = proxy(THREE, world, 1.7, 3.0, 1.4, x, 1.7, 0);
    return { i, x, holder, grab, care: GOOD, size: null, tag: null, state: null };
  });
  function setTag(p, text, bg) {
    if (p.tag) free3(p.tag);
    p.tag = plate(lab, world, text, { h: 0.38, ...(bg ? { bg, color: '#ffffff', border: '#ffffff' } : {}) });
    p.tag.position.set(p.x, 0.5, 0.95);
  }
  function setSize(p, text) {
    if (p.size) free3(p.size);
    p.size = null; if (!text) return;
    p.size = plate(lab, world, text, { h: 0.34 }); p.size.position.set(p.x, SOIL + p.state.h * CM + 0.55, 0.3);
  }
  function setPlant(p, s) {
    [...p.holder.children].forEach(free3);
    p.state = s; p.holder.add(plantModel(s.h * CM, s.n, s.c, s.droop, s.thin));
  }
  const stateAt = (care, k) => ({ h: care.h[k], n: care.n[k], c: care.c[k], droop: care.droop[k], thin: care.thin ? Math.min(1, k / 2) : 0 });

  // 물뿌리개와 상자
  const HOME = new THREE.Vector3(0, 0, 1.95);
  const can = new THREE.Group(); world.add(can);
  const canBody = new THREE.Group(); can.add(canBody);
  const blue = P.paint(0x2c8fd0, { roughness: 0.3 });
  P.cyl(canBody, 0.34, 0.38, 0.56, blue, 0, 0.29, 0);
  const rim = P.torus(canBody, 0.33, 0.03, P.paint(0x1f6a9c), 0, 0.57, 0); rim.rotation.x = Math.PI / 2;
  P.tube(canBody, [[0.3, 0.16, 0], [0.62, 0.38, 0], [0.86, 0.62, 0]], 0.065, blue);
  const rose = P.cyl(canBody, 0.14, 0.07, 0.14, P.paint(0x1f6a9c), 0.91, 0.67, 0); rose.rotation.z = -0.8;
  P.tube(canBody, [[-0.12, 0.56, 0], [-0.3, 0.86, 0], [-0.56, 0.6, 0], [-0.36, 0.2, 0]], 0.045, blue);
  shadows(canBody);
  const canGrab = proxy(THREE, can, 1.6, 1.2, 1.0, 0.15, 0.45, 0);

  const card = new THREE.MeshStandardMaterial({ color: 0xb98a52, roughness: 0.9, transparent: true });
  const edgeM = new THREE.LineBasicMaterial({ color: 0x6b4a24 });
  const boxG = new THREE.Group(); world.add(boxG);
  const BW = 1.72, BH = 4.1, BD = 1.5;
  const geo = new THREE.BoxGeometry(BW, BH, BD);
  const shell = new THREE.Mesh(geo, card); shell.position.y = BH / 2; boxG.add(shell);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeM); edges.position.y = BH / 2; boxG.add(edges);
  boxG.userData.noFrame = true; shell.userData.noFrame = true; edges.userData.noFrame = true;
  const boxGrab = proxy(THREE, world, 1.3, 1.2, 1.0, HOME.x, 0.55, HOME.z);
  const toolTag = plate(lab, world, '물뿌리개', { h: 0.34 }); const boxTag = plate(lab, world, '상자', { h: 0.34 });
  toolTag.position.set(1.45, 0.25, 2.0); boxTag.position.set(1.05, 0.25, 2.0);
  const see = (a) => { card.opacity = a; card.depthWrite = a > 0.9; shell.renderOrder = a > 0.9 ? 0 : 7; };

  const dropG = new THREE.SphereGeometry(0.05, 10, 8), dropM = new THREE.MeshPhysicalMaterial({ color: 0x4fb0e8, roughness: 0.05, transparent: true, opacity: 0.9 });
  const drops = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(dropG, dropM); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; world.add(m); return m; });

  let q = null, chosen = -1, k = 0, rows = [], phase = 'choose', pour = 0;
  const toolHome = () => {
    can.visible = q !== 'sun'; toolTag.visible = can.visible; can.position.copy(HOME); canBody.rotation.z = 0;
    boxG.visible = q === 'sun'; boxTag.visible = boxG.visible; boxG.position.copy(HOME); boxG.scale.setScalar(0.27); see(1);
  };
  const canAt = (p) => new THREE.Vector3(p.x - 0.98, 2.15, 0.25);
  function water(done) {
    const p = pots[chosen], from = can.position.clone(), to = canAt(p);
    move.add(0.35, (u) => { const e = smooth(u); can.position.lerpVectors(from, to, e); canBody.rotation.z = -0.5 * e; }, () => {
      pour = 0.001;
      move.add(0.7, () => {}, () => {
        pour = 0; drops.forEach((m) => { m.visible = false; });
        const a = can.position.clone();
        move.add(0.35, (u) => { const e = smooth(u); can.position.lerpVectors(a, HOME, e); canBody.rotation.z = -0.5 * (1 - e); }, done);
      });
    });
  }
  const cellText = (care, i) => `${care.h[i]}cm, ${care.word[i]} 잎 ${care.n[i]}장`;
  function record() {
    rows = [...rows, [`${k * 3}일`, cellText(pots[0].care, k), cellText(pots[1].care, k)]]; table(rows); opts.onRecord?.(rows);
    pots.forEach((p) => setSize(p, `${p.care.h[k]}cm`));
  }
  function choose(i) {
    chosen = i; phase = 'grow'; hint(null);
    const me = pots[i], other = pots[1 - i];
    if (q === 'water') { me.care = GOOD; other.care = DRY; setTag(me, `${i + 1}번: 물 줌`, '#1f6fb2'); setTag(other, `${2 - i}번: 물 안 줌`); }
    else { me.care = DARK; other.care = GOOD; setTag(me, `${i + 1}번: 상자`, '#8a5a28'); setTag(other, `${2 - i}번: 햇빛`); }
    const ready = () => { record(); el.querySelector('[data-act="wait"]').hidden = false; el.dataset.state = 'grow0'; tip(q === 'water' ? '햇빛은 똑같이, 물만 다르게 했어요. 「3일 지나기」를 눌러요.' : '물은 똑같이, 햇빛만 다르게 했어요. 「3일 지나기」를 눌러요.'); };
    el.dataset.state = 'set';
    if (q === 'water') { boxTag.visible = false; toolTag.visible = false; water(ready); }
    else {
      boxTag.visible = false;
      const from = boxG.position.clone(), s0 = boxG.scale.x, to = new THREE.Vector3(me.x, 0, 0);
      move.add(0.5, (u) => { const e = smooth(u); boxG.position.lerpVectors(from, to, e); boxG.position.y += Math.sin(Math.PI * e) * 0.6; boxG.scale.setScalar(s0 + (1 - s0) * e); }, () => move.add(0.5, (u) => see(1 - 0.84 * u), ready));
    }
  }
  function wait() {
    if (move.busy() || phase !== 'grow' || k >= 3) return;
    const btn = el.querySelector('[data-act="wait"]'); btn.disabled = true; el.dataset.state = 'wait';
    pots.forEach((p) => setSize(p, ''));
    tip(q === 'sun' ? '상자 속은 어두워요. 3일이 지나가요.' : '1번과 2번 화분을 그대로 두고 3일이 지나가요.');
    const n = k + 1;
    const grow = () => {
      let last = -1;
      move.add(1.3, (u) => {
        const s = Math.min(6, Math.floor(u * 6.999)); if (s === last) return; last = s;
        read('day', `${k * 3 + Math.round(s / 2)}일`);
        pots.forEach((p) => {
          const a = stateAt(p.care, k), b = stateAt(p.care, n), f = s / 6;
          setPlant(p, { h: lerp(a.h, b.h, f), n: f < 0.6 ? a.n : b.n, c: new THREE.Color(a.c).lerp(new THREE.Color(b.c), f).getHex(), droop: lerp(a.droop, b.droop, f), thin: lerp(a.thin, b.thin, f) });
        });
      }, () => {
        k = n; read('day', `${k * 3}일`);
        const after = () => {
          record(); btn.disabled = false;
          if (k >= 3) {
            phase = 'done'; step(3); el.dataset.state = 'done'; btn.textContent = '다른 것도 알아보기';
            tip(q === 'water' ? '물을 준 화분만 잘 자랐어요. 식물이 자라려면 물이 필요해요!' : '상자 속 식물은 가늘고 길어지며 노랗게 됐어요. 식물이 자라려면 햇빛이 필요해요!');
          } else {
            el.dataset.state = `grow${k}`;
            tip(q === 'water' ? '키와 잎을 비교해 봐요. 다시 「3일 지나기」를 눌러요.' : '상자 속을 들여다봤어요. 키와 잎 색을 비교해 봐요.');
          }
        };
        if (q === 'sun') move.add(0.4, (u) => see(1 - 0.84 * u), after); else after();
      });
    };
    if (q === 'water') water(grow); else move.add(0.4, (u) => see(0.16 + 0.84 * u), grow);
  }
  function reset() {
    move.clear(); q = null; chosen = -1; k = 0; rows = []; table(rows); phase = 'choose'; pour = 0; drops.forEach((m) => { m.visible = false; });
    el.querySelectorAll('[data-q]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    const btn = el.querySelector('[data-act="wait"]'); btn.hidden = true; btn.disabled = false; btn.textContent = '3일 지나기';
    pots.forEach((p) => { p.care = GOOD; setPlant(p, stateAt(GOOD, 0)); setSize(p, ''); setTag(p, `${p.i + 1}번`); });
    toolHome(); read('what', '?'); read('day', '0일'); step(0); hint(null); el.dataset.state = 'guess';
    tip('비슷한 강낭콩 화분 두 개가 있어요. 무엇을 알아볼까요?');
  }
  const toolHint = () => hint({ from: () => new THREE.Vector3(HOME.x, 0.7, HOME.z), to: () => new THREE.Vector3(pots[0].x, 1.9, 1.0), label: q === 'water' ? '한 화분에만 물 주기' : '한 화분만 가리기', far: 0.75 });

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (move.busy() || phase === 'grow' || phase === 'done') return null;
      const g = q === 'sun' ? boxGrab : canGrab;
      return ray.intersectObject(g)[0] ? {} : null;
    },
    down: (h) => { if (!q) { tip('먼저 무엇을 알아볼지 골라요.'); need(el, '[data-q]'); h.locked = true; return; } hint(null); },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, 1.2, pt); if (!p) return;
      if (Math.hypot(p.x - HOME.x, p.y - 0.5) > 0.5) h.moved = true;
      if (!h.moved) return;
      const obj = q === 'sun' ? boxG : can;
      obj.position.set(clamp(p.x, -1.9, 1.9), clamp(p.y - 0.4, 0, 2.6), 1.2);
      h.x = p.x; h.y = p.y;
    },
    up: (h) => {
      if (h.locked) return;
      const i = h.moved ? (h.x < -0.35 ? 0 : h.x > 0.35 ? 1 : -1) : -1;
      if (i >= 0 && h.y > 0.6) { choose(i); return; }
      toolHome(); tip(q === 'water' ? '물뿌리개를 화분 위까지 끌어요.' : '상자를 화분 위까지 끌어요.'); toolHint();
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.q) {
      q = b.dataset.q; setPressed(el, '[data-q]', b); toolHome(); step(1); phase = 'set'; el.dataset.state = 'go';
      read('what', q === 'water' ? '물' : '햇빛');
      tip(q === 'water' ? '물뿌리개를 끌어 한 화분에만 물을 줘요.' : '상자를 끌어 한 화분만 덮어요. 물은 둘 다 줘요.'); toolHint();
    } else if (b.dataset.act === 'wait') { if (phase === 'done') reset(); else wait(); }
    else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => {
    const d = Math.min(raw ?? dt, 0.1); move.tick(d);
    if (pour) {
      pour += d; const mouth = canBody.localToWorld(new THREE.Vector3(0.98, 0.72, 0)); world.worldToLocal(mouth);
      const tx = pots[chosen].x - 0.15;
      drops.forEach((m, i) => { const f = (pour * 2.2 + i / drops.length) % 1; m.visible = true; m.position.set(lerp(mouth.x, tx, f) + Math.sin(i * 5) * 0.05, mouth.y - f * f * (mouth.y - SOIL - 0.1), mouth.z + Math.cos(i * 3) * 0.07); });
    }
  };
  stage.setView({ theta: 0, phi: 1.3, frame: [[-2.25, 0, -0.45], [2.25, 4.25, 2.2]] });
  reset();

  // 자동 모드: 고른 것 하나(안 고르면 물, 이미 알아본 뒤라면 다른 것)를 1번 화분으로 9일 동안 알아본다
  // 자동 모드에서 예상할 시간이 지난 뒤에는 고르기 단추를 눌러도 기록이 바뀌지 않게 한다
  const lock = (on) => { el.querySelector('.mg-choices').style.pointerEvents = on ? 'none' : ''; };
  const auto = autoRun(el, {
    say: tip, keep: '[data-q]',
    script: async ({ say, wait: pause, until, click }) => {
      const other = phase === 'done' && q === 'water' ? 'sun' : 'water';
      reset();
      try {
        say('무엇을 알아볼까요? 눌러서 골라요.');
        await until(() => q, 3500);
        if (!q) click(`[data-q="${other}"]`);
        lock(true); hint(null);
        say(q === 'water' ? '1번 화분에만 물을 줘요.' : '1번 화분만 상자로 덮어요.');
        await pause(1500);
        choose(0);
        await until(() => rows.length >= 1 && !move.busy(), 30000);
        for (let n = 2; n <= 4; n++) {
          await pause(3500);
          wait();
          await until(() => rows.length >= n && !el.querySelector('[data-act="wait"]').disabled, 30000);
        }
        await pause(3000);
      } finally { lock(false); if (phase === 'set') toolHome(); }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, i) => screenXY(lab, what === 'tool' ? new THREE.Vector3(HOME.x, 0.45, HOME.z) : new THREE.Vector3(pots[i].x, 1.9, 1.2)),
  };
}
