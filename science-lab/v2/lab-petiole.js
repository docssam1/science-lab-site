// 3-1 식물의 생활 「부레옥잠의 잎자루 속에는 무엇이 있을까요?」
// 칼을 끌어 잎자루를 가로·세로로 잘라 살펴보고, 수조에서 부레옥잠을 손가락으로 눌러 본다.
import { openMagLab, dragger, onFloor, onWall, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { addCss, canvasTex, plate, mover, smooth, screenXY, setPressed, need, fontReady } from './lab-s313-common.js';
import { autoRun } from './auto-run.js';

const LEN = 2.3;
const PROFILE = [[0, 0.13], [0.1, 0.17], [0.22, 0.32], [0.36, 0.47], [0.48, 0.49], [0.62, 0.38], [0.76, 0.2], [0.88, 0.13], [1, 0.11]];
const CUT = 0.46;
function radius(t) {
  for (let i = 1; i < PROFILE.length; i++) if (t <= PROFILE[i][0]) {
    const [a, ra] = PROFILE[i - 1], [b, rb] = PROFILE[i], u = (t - a) / (b - a), e = u * u * (3 - 2 * u);
    return ra + (rb - ra) * (0.35 * u + 0.65 * e);
  }
  return PROFILE[PROFILE.length - 1][1];
}
const RMAX = 0.49;

// 잘린 면: 초록 테두리 안에 공기가 든 작은 칸
function cells(c, W, H, sx, sy, seed) {
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  c.fillStyle = '#eef3d8'; c.fillRect(0, 0, W, H);
  for (let row = 0, y = -sy / 2; y < H + sy; row++, y += sy * 0.86) {
    for (let x = (row % 2) * sx / 2 - sx; x < W + sx; x += sx) {
      const cx = x + (rnd() - 0.5) * sx * 0.16, cy = y + (rnd() - 0.5) * sy * 0.16;
      c.beginPath();
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + Math.PI / 6, q = 0.5 + (rnd() - 0.5) * 0.07; const px = cx + Math.cos(a) * sx * q, py = cy + Math.sin(a) * sy * q; k ? c.lineTo(px, py) : c.moveTo(px, py); }
      c.closePath();
      const g = c.createRadialGradient(cx - sx * 0.1, cy - sy * 0.12, 2, cx, cy, Math.max(sx, sy) * 0.55);
      g.addColorStop(0, '#c9d9a2'); g.addColorStop(1, '#7c9758'); c.fillStyle = g; c.fill();
      c.strokeStyle = '#f2f7df'; c.lineWidth = Math.min(sx, sy) * 0.13; c.stroke();
      c.strokeStyle = '#a9c57a'; c.lineWidth = Math.min(sx, sy) * 0.05; c.stroke();
    }
  }
}

export async function mountPetiole(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'petiole', aria: '부레옥잠 잎자루 두 개와 플라스틱 칼. 칼을 끌어 잎자루를 잘라 속을 보고, 물속에서 부레옥잠을 눌러 봐요.',
    steps: ['예상하기', '잘라 보기', '눌러 보기'],
    choices: '<button type="button" class="btn" data-guess="air" aria-pressed="false">공기 칸</button><button type="button" class="btn" data-guess="water" aria-pressed="false">물만 가득</button><button type="button" class="btn" data-guess="solid" aria-pressed="false">빈틈없는 속살</button>',
    cells: [['did', '한 일'], ['saw', '본 것']],
    buttons: '<button type="button" class="btn s313-go" data-act="tank" hidden>물속에서 눌러 보기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['한 일', '본 것'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s313-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [U] = await Promise.all([import('../tools/textbook-3d/parts-s31-u03.js'), fontReady('가로세로로자르기돋보기본속물위')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const board = new THREE.Group(), tank = new THREE.Group(); world.add(board, tank);
  const move = mover(reduced);
  deskMat(lab, board, 5.4, 7.0, { color: 0xdcc299, z: -0.2 });

  // 도마
  const slab = new THREE.Mesh(KIT.roundedBoxGeometry(4.6, 0.16, 3.3, 0.07, 3), P.matte(0xf2f4f6, { roughness: 0.55 }));
  slab.position.set(0, 0.07, 0.55); slab.receiveShadow = true; board.add(slab);

  const skin = P.paint(0x86b84a, { roughness: 0.4 }), leafM = P.matte(0x4f9440, { roughness: 0.45, side: THREE.DoubleSide });
  const crossTex = canvasTex(THREE, 512, 512, (c, W, H) => {
    cells(c, W, H, 78, 78, 5);
    c.strokeStyle = '#6fa33f'; c.lineWidth = 46; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 20, 0, 7); c.stroke();
  });
  const longTex = canvasTex(THREE, 1024, 440, (c, W, H) => {
    cells(c, W, H, 92, 66, 9);
    c.strokeStyle = '#6fa33f'; c.lineWidth = 34; c.beginPath();
    for (let i = 0; i <= 60; i++) { const t = i / 60, x = t * W, y = H / 2 - (radius(t) / RMAX) * (H / 2); i ? c.lineTo(x, y) : c.moveTo(x, y); }
    for (let i = 60; i >= 0; i--) { const t = i / 60, x = t * W, y = H / 2 + (radius(t) / RMAX) * (H / 2); c.lineTo(x, y); }
    c.closePath(); c.stroke();
  });
  const face = (map) => new THREE.MeshStandardMaterial({ map, roughness: 0.7, side: THREE.DoubleSide });

  // 잎자루의 한 조각(t0~t1). x축을 따라 눕힌다
  function piece(parent, t0, t1, { phiStart = 0, phiLength = Math.PI * 2 } = {}) {
    const pts = [];
    for (let i = 0; i <= 36; i++) { const t = t0 + ((t1 - t0) * i) / 36; pts.push(new THREE.Vector2(radius(t), (t - 0.5) * LEN)); }
    if (t0 === 0) pts.unshift(new THREE.Vector2(0.001, -LEN / 2));
    if (t1 === 1) pts.push(new THREE.Vector2(0.001, LEN / 2));
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 56, phiStart, phiLength), skin);
    m.material.side = THREE.DoubleSide; m.rotation.z = -Math.PI / 2; parent.add(m); return m;
  }
  function leafAtTip(parent, x) {
    const g = new THREE.Group(); g.position.set(x, 0, 0); parent.add(g);
    const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(0.05, 0.55, 0.75, 0.55, 0.85, 0.06); s.quadraticCurveTo(0.87, 0, 0.85, -0.06); s.bezierCurveTo(0.75, -0.55, 0.05, -0.55, 0, 0);
    const geo = new THREE.ShapeGeometry(s, 40), pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, (pos.getY(i) ** 2) * 0.35);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, leafM); m.rotation.x = -Math.PI / 2; g.add(m);
    for (const k of [-0.22, -0.1, 0, 0.1, 0.22]) P.tube(g, [[0.04, 0.02, 0], [0.42, 0.03 + k * k * 0.35, -k], [0.78, 0.02 + k * k * 0.12, -k * 0.45]], 0.009, P.matte(0xa8d07a));
    return g;
  }
  function disc(parent, x, r, dir) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 56), face(crossTex)); m.position.set(x, 0, 0); m.rotation.y = dir * Math.PI / 2; parent.add(m); return m;
  }

  // 가로로 자를 잎자루
  const cross = new THREE.Group(); cross.position.set(-0.3, 0.63, -0.25); board.add(cross);
  const cutX = (CUT - 0.5) * LEN, rc = radius(CUT);
  const cA = new THREE.Group(), cB = new THREE.Group(); cA.position.x = cB.position.x = cutX; cross.add(cA, cB);
  const inA = new THREE.Group(), inB = new THREE.Group(); inA.position.x = inB.position.x = -cutX; cA.add(inA); cB.add(inB);
  piece(inA, 0, CUT); disc(inA, cutX, rc, 1);
  piece(inB, CUT, 1); disc(inB, cutX, rc, -1); leafAtTip(inB, LEN / 2 - 0.03);
  // 세로로 자를 잎자루
  const long = new THREE.Group(); long.position.set(-0.3, 0.63, 1.35); board.add(long);
  const lF = new THREE.Group(), lB = new THREE.Group(); long.add(lF, lB);
  piece(lF, 0, 1, { phiStart: -Math.PI / 2, phiLength: Math.PI });
  piece(lB, 0, 1, { phiStart: Math.PI / 2, phiLength: Math.PI }); leafAtTip(long, LEN / 2 - 0.03);
  const longGeo = (() => {
    const sh = new THREE.Shape();
    for (let i = 0; i <= 60; i++) { const t = i / 60, x = (t - 0.5) * LEN, y = radius(t); i ? sh.lineTo(x, y) : sh.moveTo(x, y); }
    for (let i = 60; i >= 0; i--) { const t = i / 60; sh.lineTo((t - 0.5) * LEN, -radius(t)); }
    const g = new THREE.ShapeGeometry(sh), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / LEN + 0.5, pos.getY(i) / (2 * RMAX) + 0.5);
    return g;
  })();
  lF.add(new THREE.Mesh(longGeo, face(longTex))); lB.add(new THREE.Mesh(longGeo, face(longTex)));
  shadows(board);
  const tags = [['가로로 자르기', -0.25], ['세로로 자르기', 1.35]].map(([t, z]) => { const m = plate(lab, board, t, { h: 0.33 }); m.position.set(1.6, 0.42, z + 0.56); m.rotation.x = -0.95; return m; });

  // 돋보기: 잘린 면을 크게
  const loupe = new THREE.Group(); loupe.position.set(0, 0.05, -2.3); board.add(loupe);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(1.02, 72), new THREE.MeshBasicMaterial({ color: 0xfffdf6, toneMapped: false })); lens.rotation.x = -Math.PI / 2; lens.position.y = 0.02; loupe.add(lens);
  const zoom = new THREE.Mesh(new THREE.CircleGeometry(0.98, 72), new THREE.MeshBasicMaterial({ map: crossTex, toneMapped: false })); zoom.rotation.x = -Math.PI / 2; zoom.position.y = 0.03; loupe.add(zoom);
  const ring = P.torus(loupe, 1.04, 0.09, P.paint(0x2f6b4a), 0, 0.1, 0); ring.rotation.x = Math.PI / 2; ring.castShadow = true;
  const handle = P.cyl(loupe, 0.12, 0.14, 0.95, P.paint(0x2f6b4a), 1.2, 0.1, 0.45); handle.rotation.set(Math.PI / 2, 0, -1.2); handle.castShadow = true;
  const zoomTag = plate(lab, loupe, '돋보기로 본 속', { h: 0.33 }); zoomTag.position.set(-1.62, 0.25, 0.1); zoomTag.rotation.x = -1.1;
  const zoomLong = longTex.clone(); zoomLong.needsUpdate = true; zoomLong.repeat.set(0.4, 0.93); zoomLong.offset.set(0.18, 0.035);

  // 플라스틱 칼. 원점 = 날 가운데, 날은 x축
  const knife = new THREE.Group(); board.add(knife);
  const bladeShape = new THREE.Shape(); bladeShape.moveTo(-0.75, -0.02); bladeShape.quadraticCurveTo(-0.7, 0.24, -0.3, 0.26); bladeShape.lineTo(0.55, 0.26); bladeShape.lineTo(0.55, -0.04); bladeShape.lineTo(-0.75, -0.02);
  const bladeM = new THREE.Mesh(new THREE.ExtrudeGeometry(bladeShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }), P.paint(0xf7b23a, { roughness: 0.3 }));
  bladeM.position.z = -0.02; knife.add(bladeM);
  const grip = new THREE.Mesh(KIT.roundedBoxGeometry(0.82, 0.22, 0.16, 0.08, 3), P.paint(0xe0781f, { roughness: 0.4 })); grip.position.set(0.95, 0.12, 0); knife.add(grip);
  shadows(knife);
  const knifeGrab = proxy(THREE, knife, 2.3, 0.8, 0.9, 0.3, 0.12, 0);
  const KHOME = new THREE.Vector3(-0.55, 0.3, 2.78);

  // 수조
  const W = 4.0, H = 2.9, D = 1.9, LEVEL = 2.25;
  const glassBox = new THREE.Mesh(KIT.roundedBoxGeometry(W, H, D, 0.1, 3), P.glass(0xcfe9f4, 0.16)); glassBox.position.y = H / 2; glassBox.renderOrder = 5; glassBox.userData.noShadow = true; tank.add(glassBox);
  const water = new THREE.Mesh(new THREE.BoxGeometry(W - 0.14, LEVEL, D - 0.14), new THREE.MeshPhysicalMaterial({ color: 0x7cc4ea, roughness: 0.1, transparent: true, opacity: 0.3, depthWrite: false }));
  water.position.y = LEVEL / 2 + 0.03; water.renderOrder = 4; water.userData.noShadow = true; tank.add(water);
  const surf = new THREE.Mesh(new THREE.BoxGeometry(W - 0.14, 0.03, D - 0.14), new THREE.MeshBasicMaterial({ color: 0xd6efff, transparent: true, opacity: 0.55, depthWrite: false })); surf.position.y = LEVEL + 0.03; surf.renderOrder = 6; surf.userData.noShadow = true; tank.add(surf);
  const rimM = P.paint(0x8fb3c6, { roughness: 0.3 });
  for (const [w, d, x, z] of [[W, 0.07, 0, D / 2 - 0.02], [W, 0.07, 0, -D / 2 + 0.02], [0.07, D, W / 2 - 0.02, 0], [0.07, D, -W / 2 + 0.02, 0]]) { const m = new THREE.Mesh(KIT.roundedBoxGeometry(w, 0.07, d, 0.025, 2), rimM); m.position.set(x, H, z); tank.add(m); }
  const plant = new THREE.Group(); tank.add(plant);
  U.hyacinth(plant, 0, 0, 0, 1.15, { roots: true });
  shadows(plant);
  const plantGrab = proxy(THREE, plant, 2.3, 1.7, 1.6, 0, 0.55, 0);
  const bubbleM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.85, clearcoat: 1 }), bubbleG = new THREE.SphereGeometry(1, 16, 12);
  const bubbles = Array.from({ length: 36 }, () => { const b = new THREE.Mesh(bubbleG, bubbleM); b.visible = false; b.userData.noShadow = true; b.userData.noFrame = true; b.renderOrder = 3; tank.add(b); return b; });

  let guess = null, rows = [], cut = { cross: false, long: false }, mode = 'board', held = false, pushed = false, floated = false, spawn = 0, vy = 0, autoHeld = false;
  const add = (did, saw) => { rows = [...rows.filter((r) => r[0] !== did), [did, saw]]; table(rows); opts.onRecord?.(rows); read('did', did); read('saw', saw); };
  const knifeHint = () => hint({ from: () => knife, to: () => (cut.cross ? long : cross), label: '칼을 끌어 잘라요', far: 0.75 });
  function view() {
    if (mode === 'board') stage.setView({ theta: 0, phi: 0.62, frame: [[-1.95, 0, -3.3], [2.2, 0.9, 3.05]] });
    else stage.setView({ theta: 0, phi: 1.3, frame: [[-2.15, 0, -0.95], [2.15, 3.9, 0.95]] });
  }
  function slice(kind) {
    const target = kind === 'cross' ? cross : long;
    hint(null); cut[kind] = true; tags[kind === 'cross' ? 0 : 1].visible = false;
    const from = knife.position.clone(), r0 = knife.rotation.y, r1 = kind === 'cross' ? Math.PI / 2 : 0;
    const over = kind === 'cross' ? new THREE.Vector3(target.position.x + cutX, 1.55, target.position.z) : new THREE.Vector3(target.position.x, 1.55, target.position.z);
    move.add(0.3, (u) => { const e = smooth(u); knife.position.lerpVectors(from, over, e); knife.rotation.y = r0 + (r1 - r0) * e; }, () => {
      move.add(0.35, (u) => { knife.position.y = 1.55 - 1.25 * smooth(u); }, () => {
        move.add(0.3, (u) => { const a = knife.position.clone(); knife.position.lerpVectors(a, KHOME, smooth(u)); knife.rotation.y = r1 * (1 - smooth(u)); }, () => { knife.position.copy(KHOME); knife.rotation.y = 0; if (!cut.cross || !cut.long) knifeHint(); });
        move.add(0.55, (u) => {
          const e = smooth(u);
          if (kind === 'cross') {
            cA.position.set(cutX - 0.3 * e, 0, 0.05 * e); cA.rotation.set(0, -0.8 * e, 0.5 * e);
            cB.position.set(cutX + 0.3 * e, 0, 0.05 * e); cB.rotation.set(0, 0.8 * e, -0.5 * e);
          } else {
            lF.position.z = 0.56 * e; lF.rotation.x = 1.42 * e;
            lB.position.z = -0.5 * e; lB.rotation.x = -1.42 * e;
          }
        }, () => {
          loupe.visible = true; zoom.material.map = kind === 'cross' ? crossTex : zoomLong; zoom.material.needsUpdate = true;
          add(kind === 'cross' ? '가로로 자르기' : '세로로 자르기', '작은 칸이 많아요');
          const both = cut.cross && cut.long;
          if (both) {
            step(1); el.querySelector('[data-act="tank"]').hidden = false; el.dataset.state = 'cut2';
            tip(`${guess === 'air' ? '예상이 맞았어요! ' : ''}어느 쪽으로 잘라도 작은 칸이 가득해요. 칸 속에는 공기가 있을까요? 물속에서 눌러 봐요.`);
          } else { el.dataset.state = 'cut1'; tip(`${kind === 'cross' ? '가로' : '세로'}로 자른 면에 작은 칸이 많아요. 이번에는 ${kind === 'cross' ? '세로' : '가로'}로 잘라요.`); }
        });
      });
    });
  }
  function toTank() {
    mode = 'tank'; move.clear(); board.visible = false; tank.visible = true; plant.position.set(0, LEVEL, 0); view();
    el.querySelector('[data-act="tank"]').hidden = true;
    step(2); el.dataset.state = 'tank'; read('did', '?'); read('saw', '?');
    tip('물에 띄운 부레옥잠을 손가락으로 눌러 아래로 끌어요.');
    hint({ from: () => new THREE.Vector3(0, LEVEL + 0.75, 0), to: () => new THREE.Vector3(0, 0.9, 0), label: '아래로 눌러요', far: 0.8 });
  }
  function reset() {
    move.clear(); guess = null; rows = []; table(rows); cut = { cross: false, long: false }; mode = 'board'; held = pushed = floated = false;
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    el.querySelector('[data-act="tank"]').hidden = true;
    board.visible = true; tank.visible = false; loupe.visible = false;
    for (const g of [cA, cB]) { g.position.set(cutX, 0, 0); g.rotation.set(0, 0, 0); }
    for (const g of [lF, lB]) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); }
    knife.position.copy(KHOME); knife.rotation.set(0, 0, 0); tags.forEach((m) => { m.visible = true; });
    bubbles.forEach((b) => { b.visible = false; });
    read('did', '?'); read('saw', '?'); step(0); hint(null); el.dataset.state = 'guess'; view();
    tip('부레옥잠의 볼록한 잎자루예요. 속에는 무엇이 있을까요?');
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (move.busy()) return null;
      if (mode === 'board') return !(cut.cross && cut.long) && ray.intersectObject(knifeGrab)[0] ? { kind: 'knife' } : null;
      return ray.intersectObject(plantGrab)[0] ? { kind: 'plant' } : null;
    },
    down: (h, ray) => {
      if (!guess) { tip('먼저 잎자루 속을 예상해서 골라요.'); need(el, '[data-guess]'); h.locked = true; return; }
      hint(null);
      if (h.kind === 'plant') { held = true; const p = onWall(THREE, ray, 0, pt); h.off = p ? plant.position.y - p.y : 0; }
    },
    move: (h, ray) => {
      if (h.locked) return;
      if (h.kind === 'knife') {
        const p = onFloor(THREE, ray, 1.0, pt); if (!p) return;
        h.moved = true; knife.position.set(clamp(p.x, -2.2, 2.0), 1.0, clamp(p.z, -1.4, 3.0));
        h.over = !cut.cross && Math.abs(knife.position.x - cross.position.x) < 1.5 && Math.abs(knife.position.z - cross.position.z) < 0.7 ? 'cross'
          : !cut.long && Math.abs(knife.position.x - long.position.x) < 1.5 && Math.abs(knife.position.z - long.position.z) < 0.7 ? 'long' : null;
        knife.rotation.y = h.over === 'cross' ? Math.PI / 2 : 0;
      } else {
        const p = onWall(THREE, ray, 0, pt); if (!p) return;
        plant.position.y = clamp(p.y + h.off, 0.95, LEVEL);
      }
    },
    up: (h) => {
      held = false;
      if (h.locked) return;
      if (h.kind === 'knife') {
        if (h.over) { slice(h.over); return; }
        knife.position.copy(KHOME); knife.rotation.y = 0; if (h.moved) tip('칼을 잎자루 위까지 끌어요.'); knifeHint();
      } else if (!pushed && plant.position.y > LEVEL - 0.15) { tip('더 아래까지 눌러 물속에 잠기게 해요.'); }
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) {
      guess = b.dataset.guess; setPressed(el, '[data-guess]', b);
      step(1); el.dataset.state = 'cut0'; tip('플라스틱 칼을 끌어 잎자루 위에 놓으면 잘려요.'); knifeHint();
    } else if (b.dataset.act === 'tank') toTank();
    else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  let t = 0;
  stage.update = (dt, time, raw) => {
    const d = Math.min(raw ?? dt, 0.1); t += d; move.tick(d);
    if (mode !== 'tank') return;
    const deep = LEVEL - plant.position.y;
    if ((held || autoHeld) && deep > 0.55) {
      if (!pushed) { pushed = true; add('물속에서 누르기', '공기 방울이 나와요'); tip('잎자루에서 공기 방울이 나와요! 손을 떼 봐요.'); el.dataset.state = 'pushed'; }
      spawn += d * 16;
    }
    while (spawn >= 1) {
      spawn -= 1; const b = bubbles.find((x) => !x.visible); if (!b) break;
      const a = Math.random() * 6.3, r = 0.3 + Math.random() * 0.6;
      b.position.set(Math.cos(a) * r, plant.position.y + 0.15 + Math.random() * 0.4, Math.sin(a) * r * 0.6); b.scale.setScalar(0.04 + Math.random() * 0.06); b.visible = true;
    }
    for (const b of bubbles) if (b.visible) { b.position.y += d * (0.85 + b.scale.x * 6); b.position.x += Math.sin(t * 9 + b.position.y * 8) * d * 0.12; if (b.position.y > LEVEL) b.visible = false; }
    if (!held && !autoHeld && !move.busy()) {
      vy += ((LEVEL - plant.position.y) * 38 - vy * 4.2) * d; plant.position.y += vy * d;
      if (pushed && !floated && Math.abs(LEVEL - plant.position.y) < 0.06 && Math.abs(vy) < 0.25) {
        floated = true; add('손 떼기', '다시 물 위로 떠요'); step(3); el.dataset.state = 'done';
        tip('잎자루 속에 공기가 든 칸이 많아서 부레옥잠은 물에 잘 떠요!');
      }
    } else vy = 0;
    if (reduced() && !held && !autoHeld) { plant.position.y = LEVEL; vy = 0; }
  };
  reset();

  // 자동 모드: 가로·세로로 자르고 물속에서 눌렀다 놓는다
  // 자동 모드에서 예상할 시간이 지난 뒤에는 고르기 단추를 눌러도 기록이 바뀌지 않게 한다
  const lock = (on) => { el.querySelector('.mg-choices').style.pointerEvents = on ? 'none' : ''; };
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      try {
        say('잎자루 속에는 무엇이 있을지 눌러서 예상해 봐요.');
        await until(() => guess, 3500);
        if (!guess) guess = 'skip';
        lock(true); step(1); el.dataset.state = 'cut0'; hint(null);
        for (const kind of ['cross', 'long']) {
          const target = kind === 'cross' ? cross : long;
          say(`플라스틱 칼로 잎자루를 ${kind === 'cross' ? '가로' : '세로'}로 잘라요.`);
          await wait(800);
          const from = knife.position.clone(), r1 = kind === 'cross' ? Math.PI / 2 : 0;
          const to = new THREE.Vector3(target.position.x + (kind === 'cross' ? cutX : 0), 1.0, target.position.z);
          await tween(1300, (u) => { knife.position.lerpVectors(from, to, u); knife.rotation.y = r1 * u; });
          slice(kind);
          await until(() => !move.busy(), 30000); hint(null);
          await wait(3000);
        }
        toTank(); hint(null);
        await wait(1800);
        say('물에 띄운 부레옥잠을 손가락으로 눌러 아래로 내려요.');
        autoHeld = true;
        await tween(1600, (u) => { plant.position.y = LEVEL - (LEVEL - 1.0) * u; });
        await until(() => pushed, 30000);
        say('잎자루에서 공기 방울이 나와요!');
        await wait(3000);
        autoHeld = false;
        await until(() => floated, 30000);
        await wait(2000);
      } finally { autoHeld = false; lock(false); }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what) => screenXY(lab, what === 'knife' ? knife : what === 'cross' ? cross : what === 'long' ? long : what === 'plant' ? new THREE.Vector3(0, plant.position.y + 0.5, 0) : new THREE.Vector3(0, 0.5, 0)),
  };
}
