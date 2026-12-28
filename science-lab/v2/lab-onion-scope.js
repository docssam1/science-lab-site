// 6-1 「식물의 구조와 기능」 01 — 양파 겉껍질은 무엇으로 이루어져 있을까요?
// 얇은 껍질을 벗겨 받침 유리에 올리고, 염색액을 떨어뜨리고, 덮개 유리를 덮어 현미경으로 본다.
import { dragger, onFloor, onWall, proxy, shadows, deskMat, clamp } from './lab-mag-common.js';
import { open613, onChoose, choice, AGAIN, canvasTex, rod, reduced } from './lab-s613-common.js';
import { autoRun } from './auto-run.js';

const PI = Math.PI, W = 768;
const SHARP = 0.64;
const SHAPES = [['brick', '벽돌 모양'], ['ball', '공 모양'], ['thread', '실 모양']];

export async function mountOnionScope(el, opts = {}) {
  const lab = await open613(el, {
    name: 'onion', aria: '양파 껍질 현미경 표본 만들기. 화면의 물체를 손가락으로 끌어요.',
    steps: ['예상하기', '표본 만들기', '현미경 보기'],
    choices: choice('벽돌처럼 칸칸이', '벽돌처럼<br>칸칸이') + choice('동그란 공이 가득', '동그란 공이<br>가득') + choice('긴 실이 가득', '긴 실이<br>가득'),
    cells: [['shape', '칸 모양'], ['core', '칸 속 둥근 것']],
    buttons: '<button type="button" class="btn" data-act="left" hidden>◀ 손잡이 돌리기</button><button type="button" class="btn" data-act="right" hidden>손잡이 돌리기 ▶</button>'
      + SHAPES.map(([k, t]) => `<button type="button" class="btn" data-act="s-${k}" hidden>${t}</button>`).join('')
      + '<button type="button" class="btn" data-act="plain" hidden>염색 안 하면?</button>' + AGAIN,
    head: ['관찰한 것', '내가 본 것'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [L, B, WA] = await Promise.all([import('../tools/textbook-3d/parts-life.js'), import('../tools/textbook-3d/parts-s61-u03.js'), import('../tools/textbook-3d/parts-water.js')]);
  const root = stage.root;
  const desk = deskMat(lab, root, 6.2, 4.2);

  const VIEW = {
    peel: { theta: 0, phi: 0.7, frame: [[-1.95, 0, -0.95], [1.95, 1.3, 0.85]] },
    stain: { theta: 0, phi: 0.95, frame: [[-1.45, 0, -0.8], [1.45, 2.3, 0.7]] },
    cover: { theta: 0, phi: 1.12, frame: [[-1.2, 0, -0.6], [1.2, 1.35, 0.6]] },
    mount: { theta: 0.42, phi: 1.02, frame: [[-1.7, 0, -1.4], [1.5, 3.1, 1.5]] },
    look: { theta: 0, phi: PI / 2, frame: [[-1.78, 0, 0], [1.78, 4.35, 0.01]] },
  };

  // ── 양파 조각
  const gOnion = new THREE.Group(); gOnion.position.set(-1.05, 0.04, 0); root.add(gOnion);
  const R = 0.78, LEN = 0.82, T = 0.24;
  const wid = (v) => Math.sqrt(Math.max(0.08, 1 - Math.abs(v) ** 2.6));
  const at = (v, a, lift = 0) => [v * LEN, R * (1 - Math.cos(a)) * wid(v) + lift, Math.sin(a) * R * wid(v)];
  const sheet = (parent, fn, nu, nv, mat) => {
    const geo = new THREE.PlaneGeometry(1, 1, nu, nv), q = geo.attributes.position;
    for (let i = 0; i < q.count; i++) q.setXYZ(i, ...fn(q.getX(i) + 0.5, q.getY(i) + 0.5));
    geo.computeVertexNormals();
    return P.mesh(parent, geo, mat);
  };
  const M = 1.0, both = (c) => P.matte(c, { side: THREE.DoubleSide }), ang = (w) => (w * 2 - 1) * M;
  sheet(gOnion, (u, w) => at(u * 2 - 1, ang(w), T), 48, 24, both(0xfbf8e6));
  sheet(gOnion, (u, w) => at(u * 2 - 1, ang(w), 0), 48, 24, both(0xe2d198));
  for (const s of [-1, 1]) {
    sheet(gOnion, (u, w) => at(u * 2 - 1, s * M, w * T), 48, 3, both(0xd6dd9a));
    sheet(gOnion, (u, w) => at(s, ang(w), u * T), 3, 24, both(0xdbdca6));
    P.tube(gOnion, Array.from({ length: 30 }, (_, i) => at(i / 29 * 2 - 1, s * M, T)), 0.022, P.matte(0xb9c878));
  }
  for (const a of [-0.6, -0.2, 0.2, 0.6]) P.tube(gOnion, Array.from({ length: 30 }, (_, i) => at(i / 29 * 1.9 - 0.95, a, T + 0.005)), 0.007, P.matte(0xe4ddb8));
  B.onion(gOnion, -0.5, 0.5, -1.05, 0.72, { leaves: false });
  shadows(gOnion);
  const onionName = KIT.label('양파 조각', { size: 0.26 }); onionName.position.set(-1.05, 0.1, 0.92); root.add(onionName);

  // ── 받침 유리(슬라이드)와 그 위의 것들
  const slide = new THREE.Group(); root.add(slide);
  P.box(slide, 1.9, 0.07, 0.86, P.glass(0xbfe0ee, 0.55), 0, 0.035, 0, 0.02);
  for (const s of [-1, 1]) rod(THREE, slide, [-0.95, 0.072, s * 0.43], [0.95, 0.072, s * 0.43], 0.008, P.matte(0x7fa9bd));
  for (const s of [-1, 1]) rod(THREE, slide, [s * 0.95, 0.072, -0.43], [s * 0.95, 0.072, 0.43], 0.008, P.matte(0x7fa9bd));
  const skin = new THREE.Group(); slide.add(skin);
  P.box(skin, 0.74, 0.014, 0.56, L.soft(0xf6e7a2, 0.78), 0, 0.078, 0, 0.004);
  for (const z of [-0.14, 0.06, 0.2]) rod(THREE, skin, [-0.34, 0.088, z], [0.34, 0.088, z - 0.03], 0.005, P.matte(0xd9c377));
  const stain = P.cyl(slide, 0.25, 0.25, 0.022, L.soft(0xc2185b, 0.72), 0.02, 0.092, 0); stain.renderOrder = 2;
  const cover = new THREE.Group(); cover.position.set(-0.4, 0.11, 0); slide.add(cover);
  const coverGlass = P.box(cover, 0.8, 0.026, 0.64, P.glass(0xe8f7fc, 0.5), 0.4, 0, 0, 0.005); coverGlass.userData.noShadow = true;
  for (const [a, b] of [[[0, -0.32], [0.8, -0.32]], [[0.8, -0.32], [0.8, 0.32]], [[0.8, 0.32], [0, 0.32]], [[0, 0.32], [0, -0.32]]]) rod(THREE, cover, [a[0], 0.016, a[1]], [b[0], 0.016, b[1]], 0.009, P.matte(0x4f86a0));
  const coverGrab = proxy(THREE, cover, 0.6, 0.45, 0.8, 0.72, 0, 0);
  const slideGrab = proxy(THREE, slide, 2.2, 0.6, 1.2, 0, 0.2, 0);

  // ── 핀셋과 벗겨 내는 막
  const filmGeo = new THREE.PlaneGeometry(1, 1, 30, 8);
  const film = new THREE.Mesh(filmGeo, new THREE.MeshPhysicalMaterial({ color: 0xfff2a8, roughness: 0.28, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false }));
  film.userData.noShadow = true; film.userData.noFrame = true; film.renderOrder = 3; root.add(film);
  const edgeMat = P.matte(0xc3a93f);
  const edges = Array.from({ length: 33 }, () => rod(THREE, root, [0, 0, 0], [0, 0.01, 0], 0.012, edgeMat));
  edges.forEach((e) => { e.userData.noFrame = true; e.userData.noShadow = true; });
  const tweezers = new THREE.Group(); root.add(tweezers);
  for (const s of [-1, 1]) P.tube(tweezers, [[0, 0, s * 0.015], [0.34, 0.33, s * 0.11], [0.74, 0.74, s * 0.03]], 0.038, P.metal(0x9eabb3));
  P.mesh(tweezers, new THREE.SphereGeometry(0.06, 20, 12), P.metal(0x9eabb3), 0.74, 0.74, 0);
  const gripGrab = proxy(THREE, tweezers, 1.3, 1.3, 0.9, 0.3, 0.3, 0);
  tweezers.traverse((o) => { if (o.isMesh) o.userData.noFrame = true; });
  const tweezName = KIT.label('핀셋', { size: 0.24 }); tweezName.position.set(0.95, 1.05, 0); tweezers.add(tweezName);

  const HOME = new THREE.Vector3(-0.5, 0.78, 0.04);
  const ANCHOR = new THREE.Vector3(-1.55, 0.04 + T + 0.03, 0);
  const grip = HOME.clone(), tail = ANCHOR.clone();
  const edgePts = (q) => {
    const pos = filmGeo.attributes.position, a = [], b = [];
    for (let i = 0; i < pos.count; i++) {
      const u = (i % 31) / 30, v = 0.5 - Math.floor(i / 31) / 8;
      const x = tail.x + (grip.x - tail.x) * u, z = tail.z + (grip.z - tail.z) * u;
      const y = tail.y + (grip.y - tail.y) * u * u + q * Math.sin(PI * u) * 0.08;
      pos.setXYZ(i, x, y + v * v * 0.2 * (1 - u * 0.6), z + v * 0.62 * (1 - 0.4 * u));
    }
    pos.needsUpdate = true; filmGeo.computeVertexNormals(); filmGeo.computeBoundingSphere();
    for (let k = 0; k <= 10; k++) { a.push(new THREE.Vector3().fromBufferAttribute(pos, k * 3)); b.push(new THREE.Vector3().fromBufferAttribute(pos, 8 * 31 + k * 3)); }
    const lines = [a, b, Array.from({ length: 12 }, (_, i) => new THREE.Vector3().fromBufferAttribute(pos, Math.min(8, i) * 31 + 30))];
    let n = 0;
    const set = (p0, p1) => {
      const m = edges[n++]; if (!m) return;
      const d = p1.clone().sub(p0), len = d.length();
      m.position.copy(p0).addScaledVector(d, 0.5); m.scale.y = len || 0.001; m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    };
    for (let k = 0; k < 10; k++) { set(lines[0][k], lines[0][k + 1]); set(lines[1][k], lines[1][k + 1]); }
    for (let k = 0; k < 8; k++) set(lines[2][k], lines[2][k + 1]);
    for (; n < edges.length;) edges[n++].scale.y = 0.001;
  };
  const putFilm = () => { tweezers.position.copy(grip); edgePts(1); };
  const filmShow = (on) => { film.visible = on; tweezers.visible = on; edges.forEach((e) => { e.visible = on; }); };

  // ── 염색액 병과 스포이트
  const gDye = new THREE.Group(); root.add(gDye);
  const bottle = P.grp(gDye, -1.05, 0, -0.2);
  P.lathe(bottle, [[0, 0], [0.34, 0], [0.38, 0.07], [0.38, 0.7], [0.19, 0.86], [0.15, 1.0], [0.18, 1.04]], L.soft(0x9a6a2e, 0.5), 0, 0, 0);
  P.cyl(bottle, 0.34, 0.34, 0.45, L.soft(0xb01e55, 0.92), 0, 0.27, 0);
  P.box(bottle, 0.5, 0.3, 0.04, P.matte(0xf6efe0), 0, 0.44, 0.38, 0.015);
  shadows(bottle);
  const dyeName = KIT.label('붉은 염색액', { size: 0.25 }); dyeName.position.set(-1.05, 0.12, 0.45); gDye.add(dyeName);
  const dropper = new THREE.Group(); gDye.add(dropper);
  P.cyl(dropper, 0.075, 0.075, 0.82, P.glass(0xd8eef4, 0.5), 0, 0.5, 0);
  P.cyl(dropper, 0.05, 0.05, 0.42, L.soft(0xc2185b, 0.95), 0, 0.33, 0);
  P.cyl(dropper, 0.072, 0.016, 0.24, P.glass(0xd8eef4, 0.55), 0, -0.02, 0);
  P.cyl(dropper, 0.022, 0.012, 0.18, L.soft(0xc2185b, 0.95), 0, -0.04, 0);
  WA.ball(dropper, 0, 1.06, 0, 0.14, 0.23, 0.14, P.matte(0xb4432f));
  const dropGrab = proxy(THREE, dropper, 0.8, 1.7, 0.8, 0, 0.6, 0);
  const DROP_HOME = new THREE.Vector3(1.05, 0.95, 0.05);
  const drip = WA.ball(gDye, 0, 0, 0, 0.07, 0.095, 0.07, P.paint(0xc2185b)); drip.userData.noFrame = true;

  // ── 현미경
  const SC = 0.62, SX = -0.25, SZ = -0.55;
  const gScope = new THREE.Group(); root.add(gScope);
  const scopeAt = P.grp(gScope, SX, 0, SZ); scopeAt.scale.setScalar(SC);
  L.microscope(scopeAt);
  const extra = [];
  scopeAt.traverse((o) => { if (o.isMesh && Math.abs(o.position.x) < 0.01 && Math.abs(o.position.z - 0.55) < 0.01 && o.position.y > 1.55 && o.position.y < 1.65) extra.push(o); });
  extra.forEach((o) => o.removeFromParent());
  shadows(gScope);
  const STAGE = new THREE.Vector3(SX, 1.57 * SC, SZ + 0.55 * SC);
  const stageName = KIT.label('재물대', { size: 0.24 }); stageName.position.set(STAGE.x - 1.05, STAGE.y, STAGE.z + 0.25); gScope.add(stageName);

  // ── 접안렌즈로 본 모습
  const gLook = new THREE.Group(); root.add(gLook);
  const cells = [];
  {
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let row = 0; row < 9; row++) {
      const y = 4 + row * 88;
      let x = -rnd() * 180;
      while (x < W) {
        const w = 170 + rnd() * 100;
        cells.push({ x, y, w, h: 88, dx: [rnd() * 16 - 8, rnd() * 16 - 8, rnd() * 16 - 8, rnd() * 16 - 8], nx: x + w * (0.3 + rnd() * 0.4), ny: y + 88 * (0.34 + rnd() * 0.32) });
        x += w;
      }
    }
  }
  const sharp = document.createElement('canvas'); sharp.width = sharp.height = W;
  const small = document.createElement('canvas'), small2 = document.createElement('canvas');
  function drawCells(dyed, picked) {
    const g = sharp.getContext('2d');
    g.fillStyle = dyed ? '#f6e3e9' : '#f4f3ea'; g.fillRect(0, 0, W, W);
    cells.forEach((c, i) => {
      g.beginPath();
      g.moveTo(c.x + c.dx[0], c.y + c.dx[1] * 0.4);
      g.quadraticCurveTo(c.x + c.w / 2, c.y + c.dx[2] * 0.5, c.x + c.w + c.dx[2], c.y);
      g.lineTo(c.x + c.w - c.dx[3], c.y + c.h);
      g.quadraticCurveTo(c.x + c.w / 2, c.y + c.h - c.dx[1] * 0.5, c.x - c.dx[0], c.y + c.h);
      g.closePath();
      g.fillStyle = dyed ? (i % 3 === 0 ? '#f3d3de' : i % 3 === 1 ? '#f8e0e7' : '#f5dae3') : '#f4f3ea';
      g.fill();
      g.strokeStyle = dyed ? '#a23b63' : 'rgba(140,140,120,.3)'; g.lineWidth = dyed ? 7 : 4; g.stroke();
      g.strokeStyle = dyed ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.4)'; g.lineWidth = 2; g.stroke();
      g.beginPath(); g.ellipse(c.nx, c.ny, 23, 19, 0.3, 0, PI * 2);
      g.fillStyle = dyed ? '#b0174f' : 'rgba(140,140,120,.16)'; g.fill();
      if (dyed) { g.beginPath(); g.arc(c.nx + 6, c.ny - 4, 6, 0, PI * 2); g.fillStyle = '#7c0d36'; g.fill(); }
    });
    if (picked) {
      const tag = (x, y, tx, ty, text) => {
        g.strokeStyle = '#141b5d'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(tx, ty); g.stroke();
        g.font = '800 46px Pretendard, sans-serif'; const tw = g.measureText(text).width + 36;
        g.fillStyle = '#fff'; g.beginPath(); g.roundRect(tx - tw / 2, ty - 34, tw, 68, 34); g.fill(); g.lineWidth = 5; g.stroke();
        g.fillStyle = '#141b5d'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, tx, ty + 2);
      };
      g.beginPath(); g.arc(picked.nx, picked.ny, 36, 0, PI * 2); g.strokeStyle = '#141b5d'; g.lineWidth = 8; g.stroke();
      tag(picked.nx + 26, picked.ny - 26, clamp(picked.nx + 130, 160, W - 160), clamp(picked.ny - 110, 110, W - 110), '핵');
      const near = cells.filter((c) => c.y > 420 && c.y < 560 && c.x > 90 && c.x < 420)[0] || cells[20];
      tag(near.x + near.w * 0.6, near.y + near.h, clamp(near.x + near.w * 0.6, 170, W - 170), near.y + near.h + 100, '세포벽');
    }
  }
  const eye = canvasTex(THREE, W, W, (g, w, h, st) => {
    if (!st) return;
    drawCells(st.dyed, st.picked);
    const blur = Math.max(0, Math.abs(st.focus - SHARP) - 0.045);
    g.save(); g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 2, 0, PI * 2); g.clip();
    if (blur <= 0) g.drawImage(sharp, 0, 0);
    else {
      const f = 1 + blur * 34, s = Math.max(14, Math.round(W / f));
      small.width = small.height = s; small2.width = small2.height = Math.max(10, Math.round(s * 0.6));
      const a = small.getContext('2d'), b = small2.getContext('2d');
      a.imageSmoothingQuality = 'high'; b.imageSmoothingQuality = 'high'; g.imageSmoothingQuality = 'high';
      a.drawImage(sharp, 0, 0, s, s); b.drawImage(small, 0, 0, small2.width, small2.height);
      g.globalAlpha = 1; g.drawImage(small2, 0, 0, w, h); g.globalAlpha = 0.55; g.drawImage(small, 0, 0, w, h); g.globalAlpha = 1;
    }
    const v = g.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.52);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(30,20,10,.42)');
    g.fillStyle = v; g.fillRect(0, 0, w, h); g.restore();
  });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.6, 96), new THREE.MeshBasicMaterial({ map: eye.tex, toneMapped: false }));
  disc.position.set(0, 2.55, 0); disc.userData.noShadow = true; gLook.add(disc);
  const ring = P.torus(gLook, 1.66, 0.09, P.paint(0x2f3a36), 0, 2.55, 0); ring.userData.noShadow = true;
  const knob = new THREE.Group(); knob.position.set(0, 0.55, 0.14); gLook.add(knob);
  const face = P.cyl(knob, 0.38, 0.38, 0.2, P.paint(0x2f3a36), 0, 0, 0); face.rotation.x = PI / 2;
  for (let i = 0; i < 24; i++) { const a = i * PI / 12; rod(THREE, knob, [0.385 * Math.cos(a), 0.385 * Math.sin(a), -0.09], [0.385 * Math.cos(a), 0.385 * Math.sin(a), 0.09], 0.02, P.metal(0xb8c0c4)); }
  const cap = P.cyl(knob, 0.2, 0.2, 0.06, P.metal(0xc3cbc9), 0, 0, 0.12); cap.rotation.x = PI / 2;
  rod(THREE, knob, [0, 0.05, 0.17], [0, 0.32, 0.17], 0.035, P.matte(0xf5b301));
  const knobGrab = proxy(THREE, gLook, 1.5, 1.05, 0.5, 0, 0.5, 0.14);
  const knobName = KIT.label('초점 손잡이', { size: 0.26 }); knobName.position.set(-1.15, 0.42, 0.2); gLook.add(knobName);

  // ── 진행
  let phase = 'guess', guess = '', busy = false, angle = 0.95, focus = 0.12, dyed = true, picked = null, rec;
  const rows = () => [['칸 모양', rec.shape || '?'], ['칸 속 둥근 것', rec.core || '?']];
  const commit = () => { table(rows()); read('shape', rec.shape || '?'); read('core', rec.core || '?'); if (rec.shape) opts.onRecord?.(rows()); };
  const redraw = () => { eye.paint({ focus, dyed, picked }); el.dataset.focus = focus.toFixed(2); };
  const show = (name) => {
    gOnion.visible = name === 'peel'; onionName.visible = name === 'peel'; filmShow(name === 'peel');
    gDye.visible = name === 'stain'; gScope.visible = name === 'mount'; gLook.visible = name === 'look';
    slide.visible = name !== 'look'; desk.visible = name !== 'look'; knobName.visible = true;
    skin.visible = name !== 'peel';
  };
  const setCover = (a) => { angle = clamp(a, 0, 1.15); cover.rotation.z = angle; };

  function go(next) {
    phase = next; el.dataset.phase = next;
    lab.showBtn('[data-act="left"], [data-act="right"]', next === 'focus');
    lab.showBtn('[data-act^="s-"]', next === 'shape');
    lab.showBtn('[data-act="plain"]', next === 'done');
    if (next === 'peel') {
      step(1); show('peel'); lab.view(VIEW.peel);
      slide.position.set(1.1, 0, 0); slide.scale.setScalar(1); stain.visible = false; cover.visible = false;
      grip.copy(HOME); tail.copy(ANCHOR); putFilm();
      tip('핀셋 끝의 얇은 껍질을 받침 유리까지 끌어요.');
      hint({ from: () => tweezers, to: () => slide, far: 0.75, label: '끌어 옮겨요' });
    } else if (next === 'stain') {
      show('stain'); slide.position.set(0, 0, 0); lab.view(VIEW.stain);
      dropper.position.copy(DROP_HOME); drip.visible = false;
      tip('스포이트를 껍질 위로 끌어 염색액을 떨어뜨려요.');
      hint({ from: () => dropper, to: () => slide, far: 0.8, label: '끌어 와요' });
    } else if (next === 'cover') {
      show('cover'); lab.view(VIEW.cover); cover.visible = true; setCover(0.95);
      tip('덮개 유리 끝을 잡고 아래로 천천히 눕혀요.');
      hint({ from: () => coverGrab, to: () => slide, far: 0.75, label: '눕혀요' });
    } else if (next === 'mount') {
      show('mount'); lab.view(VIEW.mount); slide.position.set(1.0, 0, 0.95); slide.scale.setScalar(0.7);
      tip('받침 유리를 현미경 재물대까지 끌어요.');
      hint({ from: () => slide, to: () => stageName, far: 0.8, label: '끌어 올려요' });
    } else if (next === 'focus') {
      step(2); show('look'); focus = 0.12; redraw(); lab.view(VIEW.look, 0);
      tip('초점 손잡이를 빙글 돌려 또렷하게 만들어요.');
      hint({ from: () => knob, to: () => knobName, far: 0.35, label: '돌려요' });
    } else if (next === 'shape') {
      knobName.visible = false; hint(null); tip('또렷해요! 칸 하나는 어떤 모양이에요? 아래에서 골라요.');
    } else if (next === 'nucleus') {
      tip('칸마다 있는 붉고 둥근 것 하나를 콕 눌러요.');
    } else if (next === 'done') {
      tip(`칸 하나가 세포, 둥근 것은 핵이에요. (내 예상: ${guess})`);
    }
  }

  function dropOnSlide() {
    if (busy) return; busy = true; hint(null);
    drip.visible = true;
    const from = dropper.position.y - 0.18;
    lab.tween(0.45, (u) => drip.position.set(dropper.position.x, from + (0.11 - from) * u * u, dropper.position.z), () => {
      drip.visible = false; stain.visible = true; stain.scale.set(0.2, 1, 0.2);
      lab.tween(0.7, (u) => stain.scale.set(0.2 + 0.8 * u, 1, 0.2 + 0.8 * u), () => {
        tip('붉게 물들었어요! 이제 덮개 유리를 덮어요.');
        lab.tween(1.1, () => {}, () => { busy = false; go('cover'); });
        if (reduced()) { busy = false; go('cover'); }
      });
    });
  }
  function turnKnob(df) {
    focus = clamp(focus + df, 0, 1); knob.rotation.z = -(focus - 0.12) * PI * 2.4; redraw();
  }
  function settleFocus() {
    if (phase !== 'focus') return;
    if (Math.abs(focus - SHARP) <= 0.07) { focus = SHARP; redraw(); go('shape'); }
    else tip(focus > SHARP ? '지나쳤어요. 반대쪽으로 돌려요.' : '아직 흐려요. 손잡이를 더 돌려요.');
  }
  function reset() {
    lab.clear(); busy = false; guess = ''; rec = {}; picked = null; dyed = true; focus = 0.12;
    step(0); hint(null); commit(); show('peel');
    slide.position.set(1.1, 0, 0); slide.scale.setScalar(1); stain.visible = false; cover.visible = false;
    grip.copy(HOME); tail.copy(ANCHOR); putFilm(); knob.rotation.z = 0;
    lab.view(VIEW.peel, 0); phase = 'guess'; el.dataset.phase = phase;
    lab.showBtn('[data-act="left"], [data-act="right"], [data-act^="s-"], [data-act="plain"]', false);
    el.querySelector('[data-act="plain"]').textContent = '염색 안 하면?';
    tip('양파 껍질을 크게 보면 어떤 모양일까요?');
  }

  // ── 손으로 끌기
  const pt = new THREE.Vector3(), tmp = new THREE.Vector3();
  const hit = (ray, o) => ray.intersectObject(o).length > 0;
  const pullTo = (x, z) => {
    grip.set(clamp(x, -1.6, 1.8), 0.75, clamp(z, -0.8, 0.8));
    const far = clamp((grip.x - HOME.x) / 0.9, 0, 1);
    tail.copy(ANCHOR); tail.x += (grip.x - 0.72 - ANCHOR.x) * far; tail.y += (grip.y - 0.22 - ANCHOR.y) * far;
    putFilm();
  };
  const hand = {
    pick: (ray) => {
      if (busy) return null;
      if (phase === 'peel') return hit(ray, gripGrab) ? { k: 'peel' } : null;
      if (phase === 'stain') return hit(ray, dropGrab) ? { k: 'drop' } : null;
      if (phase === 'cover') return hit(ray, coverGrab) || hit(ray, slideGrab) ? { k: 'cover' } : null;
      if (phase === 'mount') return hit(ray, slideGrab) ? { k: 'mount' } : null;
      if (phase === 'focus') return hit(ray, knobGrab) ? { k: 'knob' } : null;
      if (phase === 'nucleus') { const h = ray.intersectObject(disc)[0]; return h ? { k: 'core', uv: h.uv.clone() } : null; }
      return null;
    },
    down: (h, ray) => {
      if (h.k !== 'core') hint(null);
      if (h.k === 'peel' && onFloor(THREE, ray, 0.75, pt)) h.off = grip.clone().sub(pt);
      if (h.k === 'drop' && onFloor(THREE, ray, 0.95, pt)) h.off = dropper.position.clone().sub(pt);
      if (h.k === 'mount' && onFloor(THREE, ray, STAGE.y, pt)) h.off = slide.position.clone().sub(pt);
      if (h.k === 'knob' && onWall(THREE, ray, 0.14, pt)) h.a = Math.atan2(pt.y - knob.position.y, pt.x - knob.position.x);
      if (h.k === 'core') {
        const x = h.uv.x * W, y = (1 - h.uv.y) * W;
        const c = cells.find((q) => Math.hypot(q.nx - x, q.ny - y) < 46);
        if (!c) { tip('붉고 둥근 곳을 다시 눌러 봐요.'); return; }
        picked = c; rec.core = dyed ? '붉은 핵' : '핵'; commit(); redraw(); go('done');
      }
    },
    move: (h, ray) => {
      if (h.k === 'peel' && h.off && onFloor(THREE, ray, 0.75, pt)) {
        tmp.copy(pt).add(h.off); pullTo(tmp.x, tmp.z);
      }
      if (h.k === 'drop' && h.off && onFloor(THREE, ray, 0.95, pt)) { tmp.copy(pt).add(h.off); dropper.position.set(clamp(tmp.x, -1.4, 1.4), 0.95, clamp(tmp.z, -0.7, 0.7)); }
      if (h.k === 'cover' && onWall(THREE, ray, 0, pt)) setCover(Math.atan2(pt.y - cover.position.y, pt.x - cover.position.x));
      if (h.k === 'mount' && h.off && onFloor(THREE, ray, STAGE.y, pt)) { tmp.copy(pt).add(h.off); slide.position.set(clamp(tmp.x, -1.6, 1.4), STAGE.y, clamp(tmp.z, -0.9, 1.3)); }
      if (h.k === 'knob' && onWall(THREE, ray, 0.14, pt)) {
        const a = Math.atan2(pt.y - knob.position.y, pt.x - knob.position.x);
        let d = a - h.a; while (d > PI) d -= PI * 2; while (d < -PI) d += PI * 2; h.a = a;
        turnKnob(-d / (PI * 2.4));
        tip(Math.abs(focus - SHARP) <= 0.07 ? '또렷해졌어요! 손을 떼요.' : focus > SHARP ? '지나쳤어요. 반대쪽으로 돌려요.' : '초점 손잡이를 더 돌려요.');
      }
    },
    up: (h) => {
      if (h.k === 'peel') {
        if (Math.abs(grip.x - slide.position.x) < 0.9 && Math.abs(grip.z) < 0.7) {
          busy = true;
          const g0 = grip.clone(), t0 = tail.clone(), g1 = new THREE.Vector3(slide.position.x + 0.38, 0.11, 0), t1 = new THREE.Vector3(slide.position.x - 0.38, 0.11, 0);
          lab.tween(0.5, (u) => { grip.lerpVectors(g0, g1, u); tail.lerpVectors(t0, t1, u); putFilm(); }, () => { busy = false; go('stain'); });
        } else {
          busy = true;
          const g0 = grip.clone(), t0 = tail.clone();
          lab.tween(0.35, (u) => { grip.lerpVectors(g0, HOME, u); tail.lerpVectors(t0, ANCHOR, u); putFilm(); }, () => { busy = false; });
          tip('받침 유리 위까지 끌고 가서 놓아요.');
          hint({ from: () => tweezers, to: () => slide, far: 0.75, label: '끌어 옮겨요' });
        }
      }
      if (h.k === 'drop') {
        if (Math.hypot(dropper.position.x, dropper.position.z) < 0.6) dropOnSlide();
        else { dropper.position.copy(DROP_HOME); tip('스포이트를 껍질 바로 위에서 놓아요.'); hint({ from: () => dropper, to: () => slide, far: 0.8, label: '끌어 와요' }); }
      }
      if (h.k === 'cover') {
        if (angle < 0.2) {
          busy = true; const a0 = angle;
          lab.tween(0.25, (u) => setCover(a0 * (1 - u)), () => { tip('잘 덮었어요. 이제 현미경으로!'); lab.tween(0.9, () => {}, () => { busy = false; go('mount'); }); if (reduced()) { busy = false; go('mount'); } });
        } else tip('받침 유리에 닿을 때까지 눕혀요.');
      }
      if (h.k === 'mount') {
        if (Math.hypot(slide.position.x - STAGE.x, slide.position.z - STAGE.z) < 0.85) {
          busy = true; const p0 = slide.position.clone(), p1 = new THREE.Vector3(STAGE.x, STAGE.y + 0.01, STAGE.z);
          lab.tween(0.35, (u) => slide.position.lerpVectors(p0, p1, u), () => { tip('재물대에 올렸어요. 접안렌즈로 들여다봐요.'); lab.tween(1.2, () => {}, () => { busy = false; go('focus'); }); if (reduced()) { busy = false; go('focus'); } });
        } else { slide.position.set(1.0, 0, 0.95); tip('재물대 위에 올려놓아요.'); hint({ from: () => slide, to: () => stageName, far: 0.8, label: '끌어 올려요' }); }
      }
      if (h.k === 'knob') settleFocus();
    },
  };
  dragger(el, lab, hand);

  const acts = {
    left: () => { if (phase === 'focus') { hint(null); turnKnob(-0.09); settleFocus(); } },
    right: () => { if (phase === 'focus') { hint(null); turnKnob(0.09); settleFocus(); } },
    plain: (b) => {
      if (phase !== 'done') return;
      dyed = !dyed; redraw(); b.textContent = dyed ? '염색 안 하면?' : '염색한 것 보기';
      tip(dyed ? '염색하면 핵이 붉게 물들어 잘 보여요.' : '염색을 안 하면 거의 투명해서 잘 안 보여요.');
    },
  };
  for (const [k, t] of SHAPES) {
    acts[`s-${k}`] = () => {
      if (phase !== 'shape') return;
      if (k !== 'brick') { tip('한 칸의 테두리를 따라 다시 살펴봐요.'); return; }
      rec.shape = t; commit(); go('nucleus');
    };
  }
  const start = (v) => { guess = v; go('peel'); };
  onChoose(lab, el, { guess: start, again: reset, more: acts });
  reset();

  // ── 자동 모드: 손으로 끄는 것과 같은 함수로 옮기고 놓는다
  const auto = autoRun(el, {
    say: tip, keep: '[data-guess], [data-act^="s-"]',
    script: async ({ say, wait, tween, until, click }) => {
      const reach = async (p, s) => { await until(() => phase === p && !busy, 15000); hint(null); if (s) say(s); };
      const slideTo = (o, to, ms) => { const a = o.position.clone(); return tween(ms, (u) => o.position.lerpVectors(a, to, u)); };
      click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await reach('peel', '핀셋으로 얇은 껍질을 벗겨 받침 유리로 옮겨요.');
      const x0 = grip.x, z0 = grip.z;
      await tween(2200, (u) => pullTo(x0 + (slide.position.x - x0) * u, z0 * (1 - u)));
      hand.up({ k: 'peel' });
      await reach('stain', '붉은 염색액을 떨어뜨려요.');
      await slideTo(dropper, new THREE.Vector3(0, 0.95, 0), 1600);
      hand.up({ k: 'drop' });
      await reach('cover', '덮개 유리를 천천히 눕혀 덮어요.');
      const a0 = angle;
      await tween(2000, (u) => setCover(a0 + (0.05 - a0) * u));
      hand.up({ k: 'cover' });
      await reach('mount', '받침 유리를 현미경 재물대에 올려요.');
      await slideTo(slide, new THREE.Vector3(STAGE.x, STAGE.y, STAGE.z), 1800);
      hand.up({ k: 'mount' });
      await reach('focus', '초점 손잡이를 돌려 또렷하게 맞춰요.');
      const f0 = focus;
      await tween(3200, (u) => turnKnob(f0 + (SHARP - f0) * u - focus));
      settleFocus();
      await reach('shape');
      await until(() => phase !== 'shape', 3500);
      if (phase === 'shape') { say('또렷해요. 칸 하나는 벽돌 모양이에요.'); await wait(2000); click('[data-act="s-brick"]'); }
      await reach('nucleus');
      await wait(2500);
      if (phase !== 'nucleus') return;
      const off = (c) => Math.hypot(c.nx - W / 2, c.ny - W / 2);
      const mid = cells.reduce((a, c) => (off(c) < off(a) ? c : a));
      hand.down({ k: 'core', uv: { x: mid.nx / W, y: 1 - mid.ny / W } });
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rec ? rows() : []; }, pause() {}, dispose: lab.dispose };
}
