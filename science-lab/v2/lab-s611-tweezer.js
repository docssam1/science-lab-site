// 6-1 「산과 염기」 02 — 산성 용액과 염기성 용액에 물질을 넣으면 어떤 변화가 일어날까요?
// 물질을 고르고 예상한 뒤, 핀셋으로 집어 두 비커에 하나씩 넣고 「하루 지나기」로 견주어 본다.
import { openKit, chip, ring, tapper, spots, dragger, onActs, onFloor, proxy, shadows, deskMat, clamp, dispose } from './lab-s611-kit.js';
import { autoRun } from './auto-run.js';

const josa = (w) => ((w.charCodeAt(w.length - 1) - 0xac00) % 28 ? '을' : '를');
const BK = { hcl: { x: -1.2, name: '묽은 염산' }, naoh: { x: 1.2, name: '수산화 나트륨' } };
const MAT = [
  { k: 'shell', name: '달걀 껍데기', chip: '달걀<br>껍데기', acid: true },
  { k: 'marble', name: '대리석 조각', chip: '대리석<br>조각', acid: true },
  { k: 'white', name: '삶은 달걀흰자', chip: '삶은<br>달걀흰자', acid: false },
  { k: 'tofu', name: '두부', chip: '두부', acid: false },
];
const HOME = [[-0.8, 0.5, 2.15], [0.8, 0.5, 2.15]];
const R = 1.0, H = 1.9, LV = 1.42, FLOOR = 0.42;
const FIZZ = '기포가 나며 녹음', SOFT = '흐물흐물, 용액이 뿌예짐', NONE = '변화 없음';

export async function mountS611Tweezer(el, opts = {}) {
  const chips = MAT.map((m, i) => chip('mat', i, m.chip, { cls: 'q' })).join('');
  const lab = await openKit(el, {
    name: 's611-tweezer', aria: '묽은 염산 비커와 묽은 수산화 나트륨 용액 비커, 앞 접시의 물질 두 조각. 조각을 핀셋처럼 끌어 비커에 넣어요.',
    steps: ['고르고 예상', '두 비커에 넣기', '하루 지나기'],
    choices: chips,
    cells: [['hcl', '묽은 염산'], ['naoh', '수산화 나트륨']],
    buttons: '<button type="button" class="btn primary big" data-act="day" disabled>하루 지나기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['넣은 물질', '묽은 염산', '수산화 나트륨'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [W, U] = await Promise.all([import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-s61-u01.js')]);
  const root = stage.root;
  stage.setView({ theta: 0, phi: 1.02, frame: [[-2.25, 0, -1.0], [2.25, 3.0, 2.6]] });
  deskMat(lab, root, 6.4, 5.6, { z: 0.6 });

  const beakers = {};
  for (const [k, b] of Object.entries(BK)) {
    const g = P.grp(root, b.x, 0, 0);
    W.beaker(g, 0, 0.02, 0, { r: R, h: H, marks: false });
    const mat = new THREE.MeshPhysicalMaterial({ color: 0xbfe2ee, roughness: 0.14, transparent: true, opacity: 0.22, depthWrite: false, clearcoat: 1 });
    const body = P.cyl(g, R - 0.03, R - 0.03, LV - 0.08, mat, 0, (LV + 0.08) / 2, 0); body.renderOrder = 2;
    const top = P.cyl(g, R - 0.03, R - 0.03, 0.014, mat, 0, LV, 0); top.renderOrder = 3;
    const l = KIT.label(b.name, { size: 0.31 }); l.position.set(b.x, 2.45, -0.3); root.add(l);
    beakers[k] = { g, mat, x: b.x, piece: null, ring: ring(lab, root, R + 0.08, b.x, H + 0.1, 0) };
  }
  P.box(root, 3.3, 0.12, 1.3, P.paint(0xf7f5ee, { roughness: 0.3 }), 0, 0.07, 2.15, 0.06);
  const when = { tag: null };
  function stamp(text) {
    if (when.tag) { when.tag.removeFromParent(); when.tag.material.dispose(); }
    when.tag = KIT.label(text, { size: 0.34 }); when.tag.position.set(0, 3.15, -0.6); root.add(when.tag);
  }

  // 물질 한 조각: group 원점이 가운데. soften(u) = 흐물흐물해짐, melt(u) = 녹아 작아짐
  function make(kind) {
    const g = new THREE.Group(); root.add(g);
    const a = P.grp(g), b = P.grp(g);
    if (kind === 'shell') { U.shellPiece(a, 0.1, 0.02, 0.05, { s: 1.15, rot: [0.5, 0.3, 0.2] }); U.shellPiece(a, -0.02, -0.06, -0.08, { s: 0.75, rot: [2.4, 1.1, 0.3] }); }
    if (kind === 'marble') U.marble(a, 0, 0, 0, 0.44, 1).material.color.set(0xb9b2a4);
    if (kind === 'white') { U.curd(a, 0, -0.1, 0, { egg: true, color: 0xfffdf2 }); U.curd(b, 0, -0.14, 0, { egg: true, soft: true, color: 0xe6dcb4 }); }
    if (kind === 'tofu') { U.curd(a, 0, 0, 0, { color: 0xebd9a2 }); U.curd(b, 0, -0.08, 0, { soft: true, color: 0xcda440 }); }
    a.scale.setScalar(1.12); b.scale.setScalar(1.12); b.visible = false;
    shadows(g);
    const grab = proxy(THREE, g, 1.3, 1.2, 1.2, 0, 0.1, 0);
    return { g, a, b, grab, at: '' };
  }

  // 핀셋
  const tw = P.grp(root); tw.visible = false; tw.userData.noFrame = true;
  const steel = P.metal(0xc3ccd4, { roughness: 0.3 });
  for (const k of [-1, 1]) { P.line(tw, [k * 0.3, 0.16, 0], [k * 0.34, 0.75, 0], steel, 0.04); P.line(tw, [k * 0.34, 0.75, 0], [0.55, 1.85, 0], steel, 0.055); }
  P.box(tw, 0.2, 0.3, 0.14, steel, 0.56, 1.95, 0, 0.05).userData.noShadow = true;

  // 거품
  const bc = document.createElement('canvas'); bc.width = bc.height = 64;
  const bx = bc.getContext('2d'); bx.strokeStyle = '#4f86a0'; bx.lineWidth = 6; bx.fillStyle = 'rgba(255,255,255,.75)'; bx.beginPath(); bx.arc(32, 32, 26, 0, 7); bx.fill(); bx.stroke(); bx.fillStyle = '#fff'; bx.beginPath(); bx.arc(23, 22, 7, 0, 7); bx.fill();
  const bubbleTex = new THREE.CanvasTexture(bc); bubbleTex.colorSpace = THREE.SRGBColorSpace;
  const bubbleMat = new THREE.SpriteMaterial({ map: bubbleTex, transparent: true, depthWrite: false, toneMapped: false });
  const bubbles = Array.from({ length: 46 }, (_, i) => { const s = new THREE.Sprite(bubbleMat); s.renderOrder = 6; s.visible = false; s.userData.noFrame = true; root.add(s); return { s, u: (i * 0.618) % 1, a: i * 2.39996, r: 0.08 + 0.36 * ((i * 7) % 11) / 11, sp: 0.5 + ((i * 5) % 9) / 14, size: 0.07 + ((i * 3) % 5) * 0.018 }; });
  let fizzing = false;
  const crumbs = P.grp(root, BK.naoh.x, 0, 0); crumbs.userData.noFrame = true;
  for (let i = 0; i < 60; i++) { const a = i * 2.39996, r = 0.85 * Math.sqrt((i + 0.5) / 60); W.ball(crumbs, r * Math.cos(a), 0.14 + ((i * 13) % 60) / 60 * 0.95, r * Math.sin(a) * 0.9, 0.028 + (i % 3) * 0.012, 0.022, 0.028, new THREE.MeshStandardMaterial({ color: 0xfbf6e4, emissive: 0x6f6a58, transparent: true, opacity: 0 })).userData.noShadow = true; }
  crumbs.visible = false;

  let mat = -1, guess = '', phase = 0, pieces = [], busy = false, drag = null, hover = '';
  const rows = new Map();
  const data = () => [...rows.values()];
  lab.frames.add((dt) => {
    if (!fizzing) return;
    const host = beakers.hcl.piece; if (!host) return;
    const x0 = host.g.position.x, z0 = host.g.position.z;
    for (const b of bubbles) {
      b.u = (b.u + dt * b.sp * 0.7) % 1;
      b.s.visible = true;
      b.s.position.set(x0 + Math.cos(b.a + b.u * 3) * b.r * (1 + b.u * 0.8), 0.3 + b.u * (LV - 0.34), z0 + Math.sin(b.a) * b.r);
      b.s.scale.setScalar(b.size * (0.7 + b.u * 0.7));
    }
  });
  const paint = () => {
    for (const [k, b] of Object.entries(beakers)) { b.ring.visible = phase === 1 && !b.piece && !busy; b.ring.material.color.set(hover === k ? 0x2f9a4a : 0xf0a020); b.ring.scale.setScalar(hover === k ? 1.08 : 1); }
    const d = el.querySelector('[data-act="day"]'); d.disabled = !(phase === 2 && !busy);
    el.dataset.busy = busy ? '1' : ''; el.dataset.phase = String(phase);
  };
  const chipState = () => el.querySelectorAll('[data-act="mat"]').forEach((b) => { const i = +b.dataset.v; b.setAttribute('aria-pressed', String(i === mat)); b.classList.toggle('done', rows.has(MAT[i].k)); });
  const askHtml = () => chip('guess', 'hcl', '묽은 염산에서<br>변해요', { cls: 'call' }) + chip('guess', 'naoh', '수산화 나트륨<br>용액에서 변해요', { cls: 'call' });

  function clearPieces() {
    for (const p of pieces) dispose(p.g);
    pieces = []; fizzing = false; tw.visible = false;
    for (const b of bubbles) b.s.visible = false;
    for (const b of Object.values(beakers)) { b.piece = null; b.mat.color.set(0xbfe2ee); b.mat.opacity = 0.22; }
    crumbs.visible = false;
  }
  function setup(i) {
    lab.clear(); busy = false; drag = null; hover = '';
    clearPieces(); mat = i; guess = ''; phase = 0;
    pieces = [0, 1].map((n) => { const p = make(MAT[i].k); p.g.position.set(...HOME[n]); p.home = n; return p; });
    read('hcl', '?'); read('naoh', '?'); stamp('처음'); step(0); chipState(); lab.choose(askHtml()); hint(null); paint(); lab.show();
    tip(`${MAT[i].name}: 어느 용액에서 변할까요?`);
  }
  function choose(v) {
    if (phase !== 0 || mat < 0) return;
    guess = v; phase = 1; step(1); lab.choose(''); paint(); guideNext();
    tip(`접시의 ${MAT[mat].name}${josa(MAT[mat].name)} 끌어 두 비커에 하나씩 넣어요.`);
  }
  function guideNext() {
    const p = pieces.find((q) => !q.at), k = Object.keys(beakers).find((x) => !beakers[x].piece);
    if (phase === 1 && p && k) hint({ from: () => p.grab, to: () => beakers[k].ring, far: 0.8, label: '비커로 끌어요' });
    else hint(null);
  }
  const over = (k) => new THREE.Vector3(beakers[k].x, H + 0.75, 0);
  function glide(p, where, sec, done) {
    const a = p.g.position.clone();
    lab.tween(sec, (u) => { const e = u * u * (3 - 2 * u); p.g.position.lerpVectors(a, where, e); p.g.position.y += Math.sin(Math.PI * e) * 0.6; tw.position.copy(p.g.position); }, done);
  }
  function goHome(p) { busy = true; paint(); glide(p, new THREE.Vector3(...HOME[p.home]), 0.35, () => { busy = false; tw.visible = false; paint(); guideNext(); }); }
  function put(p, k) {
    const b = beakers[k];
    if (b.piece) { tip(`${BK[k].name} 비커에는 벌써 넣었어요. 다른 비커에 넣어요.`); goHome(p); return; }
    busy = true; p.at = k; b.piece = p; hover = ''; hint(null); paint();
    tw.visible = true;
    glide(p, over(k), 0.35, () => {
      const top = over(k), bottom = new THREE.Vector3(b.x, FLOOR, 0);
      tw.visible = false;
      lab.tween(0.55, (u) => { p.g.position.lerpVectors(top, bottom, u * u); }, () => {
        busy = false;
        if (k === 'hcl' && MAT[mat].acid) fizzing = true;
        if (pieces.every((q) => q.at)) {
          phase = 2; step(2); hint(null);
          tip(fizzing ? '어, 거품이 생겨요! 이제 「하루 지나기」를 눌러 견주어 봐요.' : '아직 그대로예요. 「하루 지나기」를 눌러 견주어 봐요.');
        } else { tip(k === 'hcl' && fizzing ? '묽은 염산에서 거품이 나요! 남은 조각도 넣어요.' : '남은 조각도 다른 비커에 넣어요.'); guideNext(); }
        paint();
      });
    });
  }
  function day() {
    if (phase !== 2 || busy) return;
    busy = true; paint(); lab.show(); tip('하루가 지나가요…');
    const m = MAT[mat], h = beakers.hcl.piece, n = beakers.naoh.piece;
    lab.tween(2.4, (u) => {
      if (u > 0.5) stamp('하루 뒤');
      const e = clamp((u - 0.1) / 0.8, 0, 1);
      if (m.acid) { h.g.scale.setScalar(1 - 0.45 * e); h.g.position.y = FLOOR - 0.1 * e; }
      else {
        if (e > 0.35 && !n.b.visible) { n.a.visible = false; n.b.visible = true; }
        beakers.naoh.mat.color.set(0xbfe2ee).lerp(new THREE.Color(0xfffaea), e); beakers.naoh.mat.opacity = 0.22 + 0.36 * e;
        crumbs.visible = e > 0.3; for (const c of crumbs.children) c.material.opacity = e * 0.95;
      }
    }, () => {
      busy = false; phase = 3;
      if (m.acid) fizzing = false;
      if (m.acid) for (const b of bubbles) { b.s.visible = b.u < 0.3; }
      const a = m.acid ? FIZZ : NONE, z = m.acid ? NONE : SOFT;
      read('hcl', m.acid ? '녹았어요' : '그대로'); read('naoh', m.acid ? '그대로' : '흐물흐물');
      rows.set(m.k, [m.name, a, z]); table(data()); opts.onRecord?.(data());
      const right = (guess === 'hcl') === m.acid;
      const fact = m.acid ? '묽은 염산에서 기포가 나며 녹았어요.' : '수산화 나트륨 용액에서 흐물흐물해졌어요.';
      step(0); lab.choose(chips); chipState(); paint();
      tip(rows.size === 4 ? '산성 용액은 껍데기·대리석을 녹이고, 염기성 용액은 흰자·두부를 흐물흐물하게 해요.' : `${guess === 'skip' ? '' : right ? '예상이 맞았어요! ' : '예상과 달랐어요. '}${fact} 다른 물질도 골라요.`);
    });
  }
  function reset() {
    lab.clear(); busy = false; drag = null; hover = ''; rows.clear(); mat = -1; phase = 0; guess = '';
    clearPieces(); read('hcl', '?'); read('naoh', '?'); stamp('처음'); step(0); lab.choose(chips); chipState(); table([]); hint(null); paint();
    tip('비커에 넣어 볼 물질을 하나 골라요.');
  }

  const nearBeaker = (ray) => {
    let best = '', d = 1.0;
    const p = new THREE.Vector3();
    for (const [k, b] of Object.entries(beakers)) for (const y of [0.4, 1.2, 2.0, 2.6]) { p.set(b.x, y, 0); const q = ray.ray.distanceToPoint(p); if (q < d) { d = q; best = k; } }
    return best;
  };
  const free = (ray) => (phase === 1 && !busy ? pieces.find((p) => !p.at && ray.intersectObject(p.grab, false).length) || null : null);
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: free,
    down: (p) => { drag = p; hint(null); tw.visible = true; tw.position.copy(p.g.position); },
    move: (p, ray) => {
      hover = nearBeaker(ray);
      if (hover) p.g.position.copy(over(hover));
      else if (onFloor(THREE, ray, 0.9, pt)) p.g.position.set(clamp(pt.x, -2.2, 2.2), 1.1, clamp(pt.z, -0.6, 2.4));
      tw.position.copy(p.g.position); paint();
    },
    up: (p) => { drag = null; if (hover) put(p, hover); else goHome(p); },
  });
  tapper(el, lab, (ray) => {
    if (phase !== 1 || busy || drag) return null;
    const k = nearBeaker(ray), p = pieces.find((q) => !q.at);
    return k && p ? { p, k } : null;
  }, ({ p, k }) => put(p, k));
  onActs(lab, el, { mat: (b) => { if (!busy) setup(+b.dataset.v); }, guess: (b) => choose(b.dataset.v), day, reset });
  spots(el, lab, (n) => (n === 'hcl' || n === 'naoh' ? beakers[n].ring : pieces[+n]?.grab || null));
  reset();
  // 자동 모드: 네 물질을 두 비커에 넣고 하루를 보낸다
  const auto = autoRun(el, {
    say: tip, keep: '[data-act="guess"]',
    script: async ({ say, wait, until }) => {
      reset();
      for (let i = 0; i < MAT.length; i++) {
        setup(i);
        say(`${MAT[i].name}: 어느 용액에서 변할까요? 눌러서 예상해 봐요.`);
        await until(() => phase === 1, 3500);
        if (phase === 0) choose('skip');
        hint(null);
        say(`${MAT[i].name}${josa(MAT[i].name)} 두 비커에 하나씩 넣어요.`);
        await wait(700);
        for (const [n, k] of [[0, 'hcl'], [1, 'naoh']]) {
          put(pieces[n], k);
          await until(() => !busy, 30000); hint(null);
          await wait(1000);
        }
        day();
        await until(() => phase === 3 && !busy, 30000);
        await wait(3000);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return { get rows() { return data(); }, pause() {}, dispose: lab.dispose };
}
