// 6-1 「식물의 구조와 기능」 02 — 빛을 받은 잎에는 무엇이 생겼을까요?
// 잎 한쪽을 알루미늄박으로 감싸 햇빛을 받게 한 뒤, 알코올로 초록색을 빼고 아이오딘-아이오딘화 칼륨 용액을 떨어뜨린다.
import { dragger, onFloor, onWall, proxy, shadows, deskMat, clamp } from './lab-mag-common.js';
import { open613, onChoose, choice, AGAIN, canvasTex, reduced } from './lab-s613-common.js';
import { autoRun } from './auto-run.js';

const PI = Math.PI, BAND = [0.6, 1.0];

export async function mountLeafStarch(el, opts = {}) {
  const lab = await open613(el, {
    name: 'starch', aria: '알루미늄박으로 감싼 잎으로 녹말을 확인하는 실험. 화면의 물체를 끌어요.',
    steps: ['예상', '빛 주기', '색 빼기', '확인'],
    choices: choice('청람색이 돼요', '가린 곳도<br>청람색이 돼요') + choice('거의 안 변해요', '가린 곳은<br>거의 안 변해요'),
    cells: [['cov', '가린 곳'], ['lit', '빛 받은 곳']],
    buttons: AGAIN,
    head: ['잎의 부분', '햇빛', '아이오딘 용액 뒤'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [B, WA, L] = await Promise.all([import('../tools/textbook-3d/parts-s61-u03.js'), import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-life.js')]);
  const root = stage.root;
  const desk = deskMat(lab, root, 6.4, 4.4);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  const VIEW = {
    sun: { theta: 0, phi: 1.2, frame: [[-1.75, 0, -0.5], [2.15, 3.85, 0.9]] },
    alc: { theta: 0, phi: 1.3, frame: [[-1.85, 0, -0.7], [1.85, 2.75, 0.8]] },
    io: { theta: 0, phi: 0.42, frame: [[-1.75, 0, -1.55], [1.95, 0.9, 1.55]] },
  };

  // ── 잎(그림을 다시 그릴 수 있는 잎)
  const sh = new THREE.Shape();
  sh.moveTo(0, 0.02); sh.bezierCurveTo(0.34, 0.1, 0.64, 0.46, 0.54, 0.82); sh.bezierCurveTo(0.45, 1.18, 0.14, 1.32, 0, 1.64);
  sh.bezierCurveTo(-0.14, 1.32, -0.45, 1.18, -0.54, 0.82); sh.bezierCurveTo(-0.64, 0.46, -0.34, 0.1, 0, 0.02);
  const outline = sh.getPoints(40);
  const inside = (x, y) => {
    let c = false;
    for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
      const a = outline[i], b = outline[j];
      if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) c = !c;
    }
    return c;
  };
  const halfWidth = (y) => { let w = 0; for (let x = 0; x < 0.7; x += 0.01) if (inside(x, y)) w = x; return w; };
  const leafGeo = new THREE.ShapeGeometry(sh, 48);
  {
    const a = leafGeo.attributes.position, uv = leafGeo.attributes.uv;
    for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i); uv.setXY(i, (X + 0.8) / 1.6, Y / 1.7); a.setZ(i, 0.1 * X * X - 0.03 * Y * Y); }
    leafGeo.computeVertexNormals();
  }
  const GREEN = [79, 150, 54], PALE = [236, 230, 184];
  const ink = canvasTex(THREE, 512, 544, (g, w, h, st = { fade: 0, drops: [] }) => {
    const X = (v) => (v + 0.8) / 1.6 * w, Y = (v) => (1 - v / 1.7) * h, k = st.fade;
    g.fillStyle = `rgb(${GREEN.map((c, i) => Math.round(c + (PALE[i] - c) * k)).join(',')})`; g.fillRect(0, 0, w, h);
    const spot = (d, color) => {
      const r = d.r * w / 1.6, gr = g.createRadialGradient(X(d.x), Y(d.y), r * 0.55, X(d.x), Y(d.y), r);
      gr.addColorStop(0, color); gr.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
      g.fillStyle = gr; g.beginPath(); g.arc(X(d.x), Y(d.y), r, 0, 7); g.fill();
    };
    for (const [y0, y1, color] of [[-0.1, BAND[0], 'rgba(40,36,92,1)'], [BAND[0], BAND[1], 'rgba(219,172,84,1)'], [BAND[1], 1.8, 'rgba(40,36,92,1)']]) {
      g.save(); g.beginPath(); g.rect(0, Y(y1), w, Y(y0) - Y(y1)); g.clip();
      for (const d of st.drops) spot(d, color);
      g.restore();
    }
    g.strokeStyle = k > 0.5 ? (st.drops.length > 6 ? 'rgba(150,140,190,.8)' : '#cfc88f') : '#b5d08a'; g.lineCap = 'round';
    g.lineWidth = 8; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(0), Y(1.45)); g.stroke();
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
      const y0 = 0.18 + i * 0.23; g.lineWidth = 5 - i * 0.6; g.beginPath(); g.moveTo(X(0), Y(y0));
      g.quadraticCurveTo(X(s * 0.22), Y(y0 + 0.14), X(s * (0.5 - i * 0.07)), Y(y0 + 0.3)); g.stroke();
    }
  });
  ink.tex.wrapS = ink.tex.wrapT = THREE.ClampToEdgeWrapping;
  const leafMat = new THREE.MeshStandardMaterial({ map: ink.tex, roughness: 0.62, side: THREE.DoubleSide });
  const leaf = new THREE.Group(); root.add(leaf);
  const blade = new THREE.Mesh(leafGeo, leafMat); leaf.add(blade);
  const stalk = P.tube(leaf, [[0, -0.3, -0.01], [0, -0.1, 0.01], [0, 0.1, 0]], 0.035, P.matte(B.STEM));
  const leafGrab = proxy(THREE, leaf, 1.4, 1.9, 0.5, 0, 0.82, 0);
  shadows(leaf);

  // ── 알루미늄박
  const foil = new THREE.Group(); root.add(foil);
  {
    const w = halfWidth(BAND[0]) + 0.08, w2 = halfWidth(BAND[1]) + 0.08, geo = new THREE.PlaneGeometry(1, 1, 30, 9), q = geo.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const u = q.getX(i) * 2, v = q.getY(i) + 0.5, half = Math.max(w, w2) + 0.02;
      q.setXYZ(i, u * half, (v - 0.5) * (BAND[1] - BAND[0]), (Math.sin(i * 12.9898) * 43758.5453 % 1) * 0.013 + 0.06 - 0.02 * u * u);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xf6f8fa, roughness: 0.3, metalness: 0.55, emissive: 0x2a2d30, flatShading: true, side: THREE.DoubleSide }));
    foil.add(m);
  }
  const foilGrab = proxy(THREE, foil, 1.7, 0.9, 0.6);
  const foilName = KIT.label('알루미늄박', { size: 0.26 }); foil.add(foilName); foilName.position.set(0, 0.46, 0.1);
  shadows(foil);

  // ── 화분
  const gPot = new THREE.Group(); root.add(gPot);
  P.lathe(gPot, [[0, 0], [0.36, 0], [0.5, 0.66], [0.56, 0.68], [0.56, 0.8], [0.46, 0.8], [0.46, 0.7], [0, 0.7]], P.matte(0xc0643c, { roughness: 0.85 }), -0.95, 0, -0.1);
  P.cyl(gPot, 0.46, 0.46, 0.04, P.matte(0x6a4628), -0.95, 0.72, -0.1);
  P.tube(gPot, [[-0.95, 0.72, -0.1], [-0.92, 1.4, -0.1], [-0.98, 2.1, -0.12], [-0.93, 2.6, -0.1]], 0.07, P.matte(B.STEM));
  B.sprig(gPot, [-0.94, 2.55, -0.1], { a: 150, s: 0.55 }); B.sprig(gPot, [-0.95, 1.9, -0.1], { a: 185, s: 0.55 }); B.sprig(gPot, [-0.94, 2.6, -0.1], { a: 50, s: 0.4 });
  P.tube(gPot, [[-0.94, 1.25, -0.1], [-0.55, 1.4, -0.04], [-0.25, 1.45, 0]], 0.045, P.matte(B.STEM));
  shadows(gPot);
  const LEAF_ON = { p: V(0.02, 1.42, 0), r: -1.08, s: 1.3 };
  const onLeaf = (y, z = 0) => V(LEAF_ON.p.x + Math.sin(-LEAF_ON.r) * y * LEAF_ON.s, LEAF_ON.p.y + Math.cos(LEAF_ON.r) * y * LEAF_ON.s, z);
  const BANDAT = onLeaf((BAND[0] + BAND[1]) / 2, 0.02);
  const FOIL_HOME = V(1.1, 0.55, 0.6);

  // ── 해
  const gSun = new THREE.Group(); root.add(gSun);
  const flat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
  const sun = new THREE.Group(); gSun.add(sun);
  WA.ball(sun, 0, 0, 0, 0.23, 0.23, 0.23, flat(0xffc12e));
  WA.ball(sun, 0, 0, 0, 0.34, 0.34, 0.34, flat(0xffd964, { transparent: true, opacity: 0.32, depthWrite: false }));
  const sunGrab = proxy(THREE, sun, 1.0, 1.0, 0.8);
  const sunAt = (t) => V(-1.35 + 3.0 * t, 3.0 + Math.sin(PI * t) * 0.45, -0.4);
  for (let i = 0; i < 24; i++) { const p = sunAt(i / 23); WA.ball(gSun, p.x, p.y, p.z, 0.022, 0.022, 0.022, flat(0xd9a520)); }
  const sunName = KIT.label('하루 넘게', { size: 0.24 }); sunName.position.set(0.15, 3.9, -0.4); gSun.add(sunName);
  gSun.traverse((o) => { o.userData.noShadow = true; o.userData.noFrame = true; });

  // ── 알코올 컵과 뜨거운 물, 헹굼 물
  const gAlc = new THREE.Group(); root.add(gAlc);
  const hot = P.grp(gAlc, -0.55, 0, 0); hot.scale.setScalar(0.6); WA.hotplate(hot);
  const bath = P.grp(gAlc, -0.55, 0.36, 0);
  WA.beaker(bath, 0, 0, 0, { r: 0.92, h: 0.62, spout: false, marks: false });
  B.liquid(bath, 0, 0, 0.86, 0.3, 0x9fd8f2, 0.3);
  const cup = P.grp(bath, 0, 0.06, 0);
  WA.beaker(cup, 0, 0, 0, { r: 0.62, h: 1.75, spout: false, marks: false });
  const alcMat = L.soft(0xcdeef8, 0.22), alc = P.cyl(cup, 0.58, 0.58, 1.45, alcMat, 0, 0.77, 0); alc.renderOrder = 2;
  WA.steam(gAlc, -1.15, 1.5, -0.2, 6, 0.55);
  const rinse = P.grp(gAlc, 1.15, 0, 0.1);
  WA.beaker(rinse, 0, 0, 0, { r: 0.62, h: 0.9, spout: false, marks: false });
  B.liquid(rinse, 0, 0, 0.58, 0.62, 0x9fd8f2, 0.4);
  shadows(gAlc);
  const alcName = KIT.label('알코올', { size: 0.25 }); alcName.position.set(-0.55, 2.4, 0); gAlc.add(alcName);
  const bathName = KIT.label('뜨거운 물', { size: 0.23 }); bathName.position.set(-1.35, 0.22, 0.95); gAlc.add(bathName);
  const rinseName = KIT.label('헹굼 물', { size: 0.23 }); rinseName.position.set(1.15, 0.2, 0.85); gAlc.add(rinseName);
  gAlc.traverse((o) => { o.userData.noFrame = true; });

  // ── 접시와 아이오딘 스포이트
  const gIo = new THREE.Group(); root.add(gIo);
  WA.dish(gIo, 0, 0, 1.55);
  const dropper = new THREE.Group(); gIo.add(dropper);
  P.cyl(dropper, 0.09, 0.09, 0.66, P.glass(0xd8eef4, 0.5), 0, 0.45, 0);
  P.cyl(dropper, 0.062, 0.062, 0.4, L.soft(0x9a5410, 0.96), 0, 0.3, 0);
  P.cyl(dropper, 0.086, 0.02, 0.22, P.glass(0xd8eef4, 0.55), 0, 0.01, 0);
  WA.ball(dropper, 0, 0.95, 0, 0.17, 0.25, 0.17, P.matte(0x3a3f46));
  const dropGrab = proxy(THREE, dropper, 1.0, 1.5, 1.0, 0, 0.55, 0);
  const ioName = KIT.label('아이오딘 용액', { size: 0.22 }); ioName.position.set(0, 1.35, 0); dropper.add(ioName);
  const DROP_HOME = V(1.45, 0.7, 0.9);
  const falling = WA.ball(gIo, 0, 0, 0, 0.065, 0.085, 0.065, P.paint(0x9a5410));
  gIo.traverse((o) => { o.userData.noFrame = true; });

  // ── 진행
  let phase = 'guess', guess = '', busy = false, hours = 0, fade = 0, drops = [], rec, since = 0, dripping = false;
  const rows = () => [['알루미늄박으로 가린 곳', '못 받았어요', rec.cov || '?'], ['빛을 받은 곳', '받았어요', rec.lit || '?']];
  const commit = () => { table(rows()); read('cov', rec.cov || '?'); read('lit', rec.lit || '?'); if (rec.lit) opts.onRecord?.(rows()); };
  const redraw = () => { ink.paint({ fade, drops }); el.dataset.drops = String(drops.length); };
  const S = 1.5;
  const flatLeaf = () => { leaf.position.set(0, 0.16, 0.82 * S); leaf.rotation.set(-PI / 2, 0, 0); leaf.scale.setScalar(S); };
  const putLeafOn = () => { leaf.position.copy(LEAF_ON.p); leaf.rotation.set(0, 0, LEAF_ON.r); leaf.scale.setScalar(LEAF_ON.s); };
  const wrapFoil = () => { foil.position.copy(BANDAT); foil.rotation.set(0, 0, LEAF_ON.r); foil.scale.setScalar(LEAF_ON.s); foilName.visible = false; };
  const looseFoil = () => { foil.position.copy(FOIL_HOME); foil.rotation.set(0, -0.25, 0.15); foil.scale.setScalar(0.9); foilName.visible = true; };
  const show = (name) => {
    gPot.visible = name === 'sun'; foil.visible = name === 'sun'; gSun.visible = false;
    gAlc.visible = name === 'alc'; gIo.visible = name === 'io'; desk.visible = true;
    lab.view(VIEW[name], 0);
  };

  function go(next) {
    phase = next; el.dataset.phase = next;
    if (next === 'wrap') {
      step(1); show('sun'); putLeafOn(); looseFoil();
      tip('알루미늄박을 끌어 큰 잎의 가운데를 감싸요.');
      hint({ from: () => foil, to: () => BANDAT, far: 0.85, label: '감싸요' });
    } else if (next === 'sun') {
      gSun.visible = true; sun.position.copy(sunAt(hours));
      tip('해를 끌어 하루 넘게 햇빛을 비춰요.');
      hint({ from: () => sun, to: () => sunAt(1), far: 0.55, label: '해를 끌어요' });
    } else if (next === 'unwrap') {
      tip('이제 알루미늄박을 끌어 벗겨요.');
      hint({ from: () => foil, to: () => FOIL_HOME, far: 0.8, label: '벗겨요' });
    } else if (next === 'alc') {
      step(2); show('alc'); leaf.position.set(0.55, 1.6, 0.3); leaf.rotation.set(0, 0, 0.35); leaf.scale.setScalar(0.62);
      tip('잎을 따서 알코올 컵에 넣어요. 뜨거운 물로 데워요.');
      hint({ from: () => leaf.localToWorld(V(0, 0.82, 0)), to: () => V(-0.55, 1.4, 0), far: 0.8, label: '끌어 넣어요' });
    } else if (next === 'rinse') {
      tip('초록색이 빠졌어요! 잎을 꺼내 헹굼 물에 넣어요.');
      hint({ from: () => leaf.localToWorld(V(0, 0.82, 0)), to: () => V(1.15, 0.7, 0.1), far: 0.8, label: '헹궈요' });
    } else if (next === 'io') {
      step(3); show('io'); flatLeaf(); dropper.position.copy(DROP_HOME); falling.visible = false;
      tip('스포이트를 잎 위로 끌고 다니며 용액을 떨어뜨려요.');
      hint({ from: () => dropper, to: () => V(-0.3, 0.7, -0.3), far: 0.75, label: '골고루 떨어뜨려요' });
    } else if (next === 'ask') {
      hint(null); dropper.visible = false; falling.visible = false;
      tip('색이 확 변했어요! 청람색이 된 곳을 콕 눌러요.');
    } else if (next === 'done') {
      tip(`빛을 받은 곳에만 녹말이 생겼어요. (내 예상: ${guess})`);
    }
  }

  const coverage = () => {
    let all = 0, hitN = 0;
    for (let y = 0.1; y < 1.55; y += 0.09) for (let x = -0.55; x <= 0.55; x += 0.09) {
      if (!inside(x, y)) continue; all++;
      if (drops.some((d) => Math.hypot(d.x - x, d.y - y) < d.r * 0.85)) hitN++;
    }
    return hitN / all;
  };
  const leafXY = (p) => ({ x: p.x / S, y: 0.82 - p.z / S });
  function drip() {
    const q = leafXY(dropper.position);
    if (!inside(q.x, q.y)) return;
    const x = dropper.position.x, z = dropper.position.z;
    falling.visible = true; falling.position.set(x, 0.62, z);
    lab.tween(0.18, (u) => falling.position.set(x, 0.62 - 0.42 * u * u, z), () => {
      falling.visible = false;
      drops.push({ x: q.x, y: q.y, r: 0.3 }); redraw();
      if (phase === 'io' && coverage() > 0.82) {
        for (let y = 0.1; y < 1.6; y += 0.22) for (let xx = -0.5; xx <= 0.5; xx += 0.22) drops.push({ x: xx, y, r: 0.26 });
        redraw(); dripping = false; go('ask');
      }
    });
    if (reduced()) falling.visible = false;
  }
  lab.frames.add((dt) => {
    if (dripping && phase === 'io') { since += dt; if (since > 0.2) { since = 0; drip(); } }
  });

  function soak() {
    busy = true; hint(null);
    const a = leaf.position.clone(), top = V(-0.55, 2.5, 0), b = V(-0.55, 0.72, 0.02);
    lab.tween(0.7, (u) => {
      if (u < 0.45) leaf.position.lerpVectors(a, top, u / 0.45); else leaf.position.lerpVectors(top, b, (u - 0.45) / 0.55);
      leaf.rotation.z = 0.35 * (1 - u); leaf.scale.setScalar(0.62);
    }, () => {
      tip('알코올은 불에 직접 데우지 않아요. 초록색이 빠지는 것을 봐요.');
      const from = new THREE.Color(0xcdeef8), to = new THREE.Color(0x8fd46a);
      lab.tween(3.2, (u) => { fade = u; redraw(); alcMat.color.copy(from).lerp(to, u); alcMat.opacity = 0.22 + 0.12 * u; leaf.rotation.z = Math.sin(u * PI * 4) * 0.06; }, () => { busy = false; go('rinse'); });
    });
  }

  function reset() {
    lab.clear(); busy = false; guess = ''; hours = 0; fade = 0; drops = []; dripping = false; rec = {};
    step(0); hint(null); commit(); redraw();
    alcMat.color.set(0xcdeef8); alcMat.opacity = 0.22; dropper.visible = true;
    phase = 'guess'; el.dataset.phase = phase; show('sun'); putLeafOn(); looseFoil();
    tip('알루미늄박으로 가린 곳에 아이오딘 용액을 떨어뜨리면 어떻게 될까요?');
  }

  // ── 손으로 끌기
  const pt = V(0, 0, 0);
  const hit = (ray, o) => ray.intersectObject(o).length > 0;
  const sunTo = (t) => { hours = clamp(Math.max(hours, t), 0, 1); sun.position.copy(sunAt(hours)); el.dataset.t = hours.toFixed(2); };
  const hand = {
    pick: (ray) => {
      if (busy) return null;
      if (phase === 'wrap' || phase === 'unwrap') return hit(ray, foilGrab) ? { k: phase } : null;
      if (phase === 'sun') return hit(ray, sunGrab) ? { k: 'sun' } : null;
      if (phase === 'alc' || phase === 'rinse') return hit(ray, leafGrab) ? { k: phase } : null;
      if (phase === 'io') return hit(ray, dropGrab) ? { k: 'io' } : null;
      if (phase === 'ask') { const h = ray.intersectObject(blade)[0]; return h ? { k: 'ask', uv: h.uv.clone() } : null; }
      return null;
    },
    down: (h, ray) => {
      if (h.k !== 'ask') hint(null);
      if ((h.k === 'wrap' || h.k === 'unwrap') && onWall(THREE, ray, 0.1, pt)) { h.off = foil.position.clone().sub(pt); if (h.k === 'unwrap') foilName.visible = true; }
      if (h.k === 'sun' && onWall(THREE, ray, -0.4, pt)) h.off = hours - (pt.x + 1.35) / 3.0;
      if ((h.k === 'alc' || h.k === 'rinse') && onWall(THREE, ray, leaf.position.z, pt)) h.off = leaf.position.clone().sub(pt);
      if (h.k === 'io' && onFloor(THREE, ray, 0.7, pt)) { h.off = dropper.position.clone().sub(pt); dripping = true; since = 0.2; }
      if (h.k === 'ask') {
        const y = h.uv.y * 1.7;
        if (y > BAND[0] && y < BAND[1]) tip('거기는 가려졌던 곳이에요. 청람색이 된 곳을 눌러요.');
        else { rec.lit = '청람색'; rec.cov = '거의 그대로'; commit(); go('done'); }
      }
    },
    move: (h, ray) => {
      if ((h.k === 'wrap' || h.k === 'unwrap') && h.off && onWall(THREE, ray, 0.1, pt)) { foil.position.copy(pt).add(h.off); foil.position.set(clamp(foil.position.x, -1.4, 1.8), clamp(foil.position.y, 0.3, 3.2), 0.12); }
      if (h.k === 'sun' && h.off !== undefined && onWall(THREE, ray, -0.4, pt)) sunTo((pt.x + 1.35) / 3.0 + h.off);
      if ((h.k === 'alc' || h.k === 'rinse') && h.off && onWall(THREE, ray, leaf.position.z, pt)) { const z = leaf.position.z; leaf.position.copy(pt).add(h.off); leaf.position.set(clamp(leaf.position.x, -1.5, 1.6), clamp(leaf.position.y, 0.2, 2.4), z); }
      if (h.k === 'io' && h.off && onFloor(THREE, ray, 0.7, pt)) { const q = pt.clone().add(h.off); dropper.position.set(clamp(q.x, -1.3, 1.5), 0.7, clamp(q.z, -1.3, 1.2)); }
    },
    up: (h) => {
      if (h.k === 'wrap') {
        if (foil.position.distanceTo(BANDAT) < 0.85) {
          busy = true; const a = foil.position.clone(), r0 = foil.rotation.z, s0 = foil.scale.x; foilName.visible = false;
          lab.tween(0.45, (u) => { foil.position.lerpVectors(a, BANDAT, u); foil.rotation.set(0, -0.25 * (1 - u), r0 + (LEAF_ON.r - r0) * u); foil.scale.setScalar(s0 + (LEAF_ON.s - s0) * u); }, () => { busy = false; go('sun'); });
        } else { looseFoil(); tip('큰 잎의 가운데까지 끌고 가요.'); hint({ from: () => foil, to: () => BANDAT, far: 0.85, label: '감싸요' }); }
      }
      if (h.k === 'sun') {
        if (hours >= 0.93) { busy = true; hours = 1; sun.position.copy(sunAt(1)); tip('하루 넘게 지났어요. 겉으로는 잎이 그대로예요.'); lab.tween(1.6, () => {}, () => { busy = false; go('unwrap'); }); if (reduced()) { busy = false; go('unwrap'); } }
        else { tip('해를 오른쪽 끝까지 끌어요.'); hint({ from: () => sun, to: () => sunAt(1), far: 0.55, label: '해를 끌어요' }); }
      }
      if (h.k === 'unwrap') {
        if (foil.position.distanceTo(BANDAT) > 0.7) {
          busy = true; const a = foil.position.clone();
          lab.tween(0.4, (u) => foil.position.lerpVectors(a, FOIL_HOME, u), () => { looseFoil(); foilName.visible = false; tip('가렸던 곳도 아직은 똑같이 초록색이에요.'); lab.tween(1.6, () => {}, () => { busy = false; go('alc'); }); if (reduced()) { busy = false; go('alc'); } });
        } else { wrapFoil(); go('unwrap'); }
      }
      if (h.k === 'alc') {
        if (Math.abs(leaf.position.x + 0.55) < 0.75) soak();
        else { leaf.position.set(0.55, 1.6, 0.3); tip('알코올 컵 위에서 놓아요.'); hint({ from: () => leaf.localToWorld(V(0, 0.82, 0)), to: () => V(-0.55, 1.4, 0), far: 0.8, label: '끌어 넣어요' }); }
      }
      if (h.k === 'rinse') {
        if (Math.abs(leaf.position.x - 1.15) < 0.75) {
          busy = true; hint(null); const a = leaf.position.clone(), b = V(1.15, 0.25, a.z);
          b.z = 0.1;
          lab.tween(1.4, (u) => { leaf.position.lerpVectors(a, b, Math.min(1, u * 2.5)); leaf.rotation.z = u > 0.4 ? Math.sin((u - 0.4) * 30) * 0.18 : 0; }, () => { busy = false; go('io'); });
        } else { leaf.position.set(-0.55, 0.72, 0.02); tip('헹굼 물 위에서 놓아요.'); hint({ from: () => leaf.localToWorld(V(0, 0.82, 0)), to: () => V(1.15, 0.7, 0.1), far: 0.8, label: '헹궈요' }); }
      }
      if (h.k === 'io') {
        dripping = false;
        if (phase === 'io') { tip(drops.length ? '아직 안 묻은 곳이 있어요. 골고루 떨어뜨려요.' : '스포이트를 잎 위로 끌고 가요.'); hint({ from: () => dropper, to: () => V(0, 0.7, -0.5), far: 0.75, label: '골고루 떨어뜨려요' }); }
      }
    },
  };
  dragger(el, lab, hand);

  const start = (v) => { guess = v; go('wrap'); };
  onChoose(lab, el, { guess: start, again: reset });
  reset();

  // ── 자동 모드: 손으로 끄는 것과 같은 함수로 옮기고 놓는다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      const reach = async (p, s) => { await until(() => phase === p && !busy, 15000); hint(null); if (s) say(s); };
      const slideTo = (o, to, ms) => { const a = o.position.clone(); return tween(ms, (u) => o.position.lerpVectors(a, to, u)); };
      click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await reach('wrap', '알루미늄박으로 큰 잎의 가운데를 감싸요.');
      await slideTo(foil, V(BANDAT.x, BANDAT.y, 0.12), 1600);
      hand.up({ k: 'wrap' });
      await reach('sun', '하루 넘게 햇빛을 비춰요.');
      const h0 = hours;
      await tween(3500, (u) => sunTo(h0 + (1 - h0) * u));
      hand.up({ k: 'sun' });
      await reach('unwrap', '알루미늄박을 벗겨요.');
      foilName.visible = true;
      await slideTo(foil, V(FOIL_HOME.x, FOIL_HOME.y, 0.12), 1400);
      hand.up({ k: 'unwrap' });
      await reach('alc', '잎을 알코올 컵에 넣고 뜨거운 물로 데워요.');
      await slideTo(leaf, V(-0.55, 2.0, leaf.position.z), 1600);
      hand.up({ k: 'alc' });
      await reach('rinse', '초록색이 빠진 잎을 헹굼 물에 헹궈요.');
      await slideTo(leaf, V(1.15, 1.3, leaf.position.z), 1600);
      hand.up({ k: 'rinse' });
      await reach('io', '아이오딘 용액을 골고루 떨어뜨려요.');
      // 잎 위를 줄지어 오가며 한 방울씩
      const spots = [0.25, 0.5, 0.75, 1.0, 1.25, 1.45].flatMap((y, i) => {
        const w = halfWidth(y) * 0.7;
        return (i % 2 ? [w, 0, -w] : [-w, 0, w]).map((x) => V(x * S, 0.7, (0.82 - y) * S));
      });
      for (const at of spots) {
        if (phase !== 'io') break;
        await slideTo(dropper, at, 300);
        drip();
        await wait(260);
      }
      await reach('ask');
      await until(() => phase !== 'ask', 3500);
      if (phase !== 'ask') return;
      say('빛을 받은 곳은 청람색이 됐어요. 가렸던 곳은 거의 그대로예요.');
      await wait(3000);
      hand.down({ k: 'ask', uv: { x: 0.5, y: 1.3 / 1.7 } });
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rec ? rows() : []; }, pause() { dripping = false; }, dispose: lab.dispose };
}
