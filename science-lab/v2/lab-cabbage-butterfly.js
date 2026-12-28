// 3-1 생물의 한살이 「곤충의 한살이 관찰하기」 — 배추흰나비 키우기.
// 새 배추 잎을 끌어다 주면 날이 지나 애벌레가 자라고, 돋보기에서 모습과 몸길이를 본다.
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { addCss, canvasTex, plate, mover, smooth, screenXY, setPressed, need, fontReady } from './lab-s313-common.js';
import { autoRun } from './auto-run.js';

const MM = 0.07;
const STAGES = [
  { day: '알을 본 날', when: '알을 본 날', form: '노란 알', mm: 1, len: '약 1 mm', tip: '배추 잎에 옥수수 모양의 노란 알이 있어요. 새 잎을 끌어다 주며 지켜봐요.' },
  { day: '깬 날', when: '알에서 깬 날', form: '작은 애벌레', mm: 2, len: '약 2 mm', tip: '알에서 애벌레가 나왔어요. 처음에는 알껍데기를 먹어요.' },
  { day: '5일 뒤', when: '깬 지 5일', form: '초록색 애벌레', mm: 8, len: '약 8 mm', tip: '잎을 갉아 먹고 초록색이 됐어요. 먹이 잎이 줄면 새 잎을 줘요.' },
  { day: '10일 뒤', when: '깬 지 10일', form: '애벌레', mm: 18, len: '약 18 mm', tip: '허물을 벗으며 쑥쑥 자라요. 새 잎을 또 줘요.' },
  { day: '15일 뒤', when: '깬 지 15일', form: '다 자란 애벌레', mm: 26, len: '약 26 mm', tip: '애벌레가 다 자랐어요. 이제 어떻게 될까요? 지켜봐요.' },
  { day: '그 뒤', when: '그 뒤', form: '번데기', len: '먹지 않아요', tip: '번데기가 됐어요! 번데기는 잎을 먹지 않고 움직이지 않아요.' },
  { day: '며칠 뒤', when: '며칠 뒤', form: '배추흰나비', len: '날개가 있어요', tip: '' },
];
const LW = 4.6, LD = 3.4;
const surf = (x, z) => 0.22 + 0.16 * (x / 2.3) ** 2 + 0.2 * (z / 1.7) ** 2 + 0.02 * Math.sin(x * 4) * Math.sin(z * 5);

export async function mountCabbageButterfly(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'cabbage', aria: '배추 잎 위의 배추흰나비 알과 돋보기. 새 배추 잎을 끌어다 주며 애벌레가 자라는 모습을 지켜봐요.',
    steps: ['예상하기', '키우기', '결과 보기'],
    choices: '<button type="button" class="btn" data-guess="pupa" aria-pressed="false">번데기가 돼요</button><button type="button" class="btn" data-guess="fly" aria-pressed="false">바로 나비가 돼요</button><button type="button" class="btn" data-guess="egg" aria-pressed="false">다시 알이 돼요</button>',
    cells: [['day', '언제'], ['len', '몸길이']],
    buttons: '<button type="button" class="btn s313-go" data-act="wait" hidden>며칠 지켜보기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['언제', '모습', '몸길이'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s313-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [U] = await Promise.all([import('../tools/textbook-3d/parts-s31-u04.js'), fontReady('새잎돋보기알애벌레번데기나비약 mm0123456789')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 5.8, 9.0, { color: 0xd8bd90, z: -0.4 });

  // 배추 잎 그림(구멍은 alphaTest로 뚫린다)
  function leafTex(holes) {
    return canvasTex(THREE, 1024, 768, (c, W, H) => {
      const edge = () => { c.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * Math.PI * 2, k = 0.95 + 0.035 * Math.sin(a * 9) + 0.02 * Math.sin(a * 17 + 1); const x = W / 2 + Math.cos(a) * (W / 2) * k, y = H / 2 + Math.sin(a) * (H / 2) * k * (1 - 0.1 * Math.cos(a)); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); };
      edge();
      const g = c.createRadialGradient(W * 0.45, H * 0.5, 30, W / 2, H / 2, W * 0.55);
      g.addColorStop(0, '#b9d982'); g.addColorStop(0.65, '#86b758'); g.addColorStop(1, '#6a9c46');
      c.fillStyle = g; c.fill(); c.lineWidth = 8; c.strokeStyle = '#5d8c3d'; c.stroke();
      c.save(); edge(); c.clip(); c.lineCap = 'round';
      c.strokeStyle = 'rgba(232,244,202,.95)';
      const vein = (x0, y0, cx, cy, x1, y1, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke(); };
      vein(-20, H / 2, W * 0.5, H * 0.53, W * 0.93, H / 2, 30);
      for (let i = 0; i < 6; i++) { const x = W * (0.12 + i * 0.13); vein(x, H / 2, x + W * 0.1, H * 0.3, x + W * 0.17, H * (0.07 + 0.02 * i), 13 - i); vein(x + 30, H / 2 + 4, x + W * 0.12, H * 0.7, x + W * 0.2, H * (0.93 - 0.02 * i), 13 - i); }
      let s = 5; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 700; i++) { c.beginPath(); c.arc(rnd() * W, rnd() * H, 2 + rnd() * 5, 0, 7); c.fill(); }
      for (const [x, y, r] of holes) {
        const px = (x / LW + 0.5) * W, py = (y / LD + 0.5) * H, pr = (r / LW) * W;
        for (const [dx, dy, k] of [[0, 0, 1], [0.8, 0.2, 0.62], [-0.5, 0.65, 0.55], [-0.1, -0.85, 0.45]]) {
          c.fillStyle = '#c7b46a'; c.beginPath(); c.arc(px + dx * pr, py + dy * pr, pr * k + 7, 0, 7); c.fill();
        }
        c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000';
        for (const [dx, dy, k] of [[0, 0, 1], [0.8, 0.2, 0.62], [-0.5, 0.65, 0.55], [-0.1, -0.85, 0.45]]) { c.beginPath(); c.arc(px + dx * pr, py + dy * pr, pr * k, 0, 7); c.fill(); }
        c.globalCompositeOperation = 'source-over';
      }
      c.restore();
    });
  }
  const leafGeo = new THREE.PlaneGeometry(LW, LD, 48, 36); leafGeo.rotateX(-Math.PI / 2);
  { const p = leafGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, surf(p.getX(i), p.getZ(i))); leafGeo.computeVertexNormals(); }
  const HOLES = [[], [], [[1.25, -0.55, 0.14]], [[1.25, -0.55, 0.28], [-1.3, 0.7, 0.22]], [[1.25, -0.55, 0.4], [-1.3, 0.7, 0.36], [0.55, 0.95, 0.3]]];
  const texes = HOLES.map(leafTex);
  const leafM = new THREE.MeshStandardMaterial({ map: texes[0], alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.7 });
  const leaf = new THREE.Mesh(leafGeo, leafM); leaf.castShadow = true; leaf.receiveShadow = true; world.add(leaf);
  const stalk = P.tube(world, [[-2.75, 0.14, 0.05], [-2.3, surf(-2.3, 0) - 0.02, 0], [-1.6, surf(-1.6, 0) + 0.01, 0.02]], 0.1, P.matte(0xd9ecb4));
  stalk.castShadow = true;

  // 배추흰나비
  function pupaModel() {
    const g = new THREE.Group(), body = new THREE.Group(); body.position.y = 0.34; g.add(body);
    const skin = P.matte(0x9dbd62, { roughness: 0.45 }), dark = P.matte(0x6f8c34), pale = P.matte(0xd5e29a);
    const prof = [[0.001, -1.0], [0.07, -0.93], [0.13, -0.78], [0.2, -0.6], [0.27, -0.4], [0.32, -0.18], [0.3, -0.05], [0.37, 0.14], [0.39, 0.3], [0.33, 0.46], [0.27, 0.56], [0.2, 0.74], [0.08, 0.92], [0.001, 1.05]];
    const m = new THREE.Mesh(new THREE.LatheGeometry(prof.map((q) => new THREE.Vector2(...q)), 40), skin);
    m.rotation.z = -Math.PI / 2; body.add(m);
    for (const [x, r] of [[-0.8, 0.135], [-0.64, 0.19], [-0.47, 0.245], [-0.29, 0.3], [-0.1, 0.305]]) { const t = P.torus(body, r, 0.016, dark, x, 0, 0); t.rotation.y = Math.PI / 2; }
    for (const [x, y, s, z] of [[0.24, 0.42, 1.2, 0], [-0.04, 0.34, 0.8, 0], [0.22, 0.14, 0.7, 0.34], [0.22, 0.14, 0.7, -0.34]]) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.09 * s, 0.22 * s, 12), skin); c.position.set(x, y, z); c.rotation.set(z * 1.9, 0, -0.35); body.add(c);
    }
    P.tube(body, [[-0.75, 0.15, 0], [-0.3, 0.33, 0], [0.24, 0.42, 0], [0.6, 0.27, 0], [1.02, 0.02, 0]], 0.018, pale);
    for (const k of [-1, 1]) P.tube(body, [[0.55, 0.14, 0.23 * k], [0.2, -0.05, 0.37 * k], [-0.3, -0.16, 0.24 * k]], 0.022, pale);
    for (let i = 0; i < 40; i++) { const x = -0.6 + (i % 14) * 0.1, a = i * 2.4; P.mesh(body, new THREE.SphereGeometry(0.014, 6, 5), P.matte(0x46541f), x, Math.abs(Math.cos(a)) * 0.3, Math.sin(a) * 0.3); }
    P.tube(g, [[0.02, 0.02, -0.55], [0.06, 0.66, -0.2], [0.06, 0.74, 0.04], [0.06, 0.64, 0.26], [0.02, 0.02, 0.55]], 0.014, P.matte(0xf7f5ea));
    body.rotation.z = 0.14;
    return g;
  }
  const wingTex = (hind) => canvasTex(THREE, 512, 512, (c, W, H) => {
    c.clearRect(0, 0, W, H);
    c.beginPath();
    if (hind) { c.moveTo(6, 30); c.bezierCurveTo(230, 0, 440, 70, 420, 250); c.bezierCurveTo(400, 430, 190, 470, 90, 360); c.bezierCurveTo(30, 280, 6, 150, 6, 30); }
    else { c.moveTo(6, 480); c.bezierCurveTo(40, 290, 160, 80, 480, 24); c.bezierCurveTo(520, 190, 450, 370, 330, 450); c.bezierCurveTo(220, 500, 80, 500, 6, 480); }
    c.closePath();
    const g = c.createRadialGradient(hind ? 20 : 20, hind ? 40 : 470, 20, 200, 250, 420); g.addColorStop(0, '#d9ddc4'); g.addColorStop(0.35, '#fbfaf0'); g.addColorStop(1, hind ? '#f4eecb' : '#ffffff');
    c.fillStyle = g; c.fill(); c.lineWidth = 6; c.strokeStyle = '#8d8f86'; c.stroke();
    c.save(); c.clip();
    c.strokeStyle = 'rgba(110,112,100,.35)'; c.lineWidth = 3;
    const o = hind ? [20, 50] : [20, 470];
    for (let i = 0; i < 9; i++) { const a = hind ? 0.1 + i * 0.16 : -1.45 + i * 0.16; c.beginPath(); c.moveTo(...o); c.quadraticCurveTo(o[0] + Math.cos(a) * 240, o[1] + Math.sin(a) * 240, o[0] + Math.cos(a + 0.05) * 560, o[1] + Math.sin(a + 0.05) * 560); c.stroke(); }
    c.fillStyle = '#2c2d2a';
    if (hind) { c.beginPath(); c.arc(300, 110, 26, 0, 7); c.fill(); }
    else { c.beginPath(); c.moveTo(330, 0); c.quadraticCurveTo(400, 110, 520, 190); c.lineTo(520, 0); c.closePath(); c.fill(); c.beginPath(); c.arc(300, 240, 34, 0, 7); c.fill(); }
    c.restore();
  });
  function butterflyModel() {
    const g = new THREE.Group(), wings = [];
    const fm = new THREE.MeshStandardMaterial({ map: wingTex(false), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.75 }), hm = new THREE.MeshStandardMaterial({ map: wingTex(true), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.75 });
    for (const k of [-1, 1]) {
      const w = new THREE.Group(); g.add(w); wings.push([w, k]);
      const f = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.35), fm); f.geometry.translate(0.675, 0.675, 0); f.geometry.rotateX(-Math.PI / 2); f.position.set(0.02, 0.005, 0.12); f.geometry.scale(1, 1, 1); w.add(f);
      const h = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), hm); h.geometry.translate(0.5, -0.5, 0); h.geometry.rotateX(-Math.PI / 2); h.position.set(0.02, 0, -0.02); w.add(h);
      w.scale.x = k;
    }
    const body = P.matte(0x4a4a42, { roughness: 0.9 });
    const seg = (z, r, l) => { const m = P.mesh(g, new THREE.SphereGeometry(1, 24, 16), body, 0, 0.02, z); m.scale.set(r, r, l); return m; };
    seg(-0.45, 0.085, 0.42); seg(0.08, 0.12, 0.22); seg(0.36, 0.1, 0.1);
    for (const k of [-1, 1]) { P.tube(g, [[0.04 * k, 0.06, 0.42], [0.16 * k, 0.2, 0.72], [0.3 * k, 0.24, 0.94]], 0.012, body); P.mesh(g, new THREE.SphereGeometry(0.035, 10, 8), body, 0.3 * k, 0.24, 0.96); P.mesh(g, new THREE.SphereGeometry(0.055, 12, 10), P.paint(0x23241f), 0.075 * k, 0.05, 0.42); }
    g.userData.flap = (a) => wings.forEach(([w, k]) => { w.rotation.z = a * k; });
    return g;
  }
  function creature(i) {
    const g = new THREE.Group(), st = STAGES[i];
    if (i === 0) { const e = U.butterflyEgg(g, 0, 0, 0, 1); e.scale.setScalar(st.mm * MM / 2); }
    else if (i <= 4) {
      const L = st.mm * MM, r = L * 0.085;
      const pts = [0, 0.33, 0.66, 1].map((t) => [(t - 0.5) * L * 0.86, r, Math.sin(t * Math.PI * 1.6) * L * 0.07]);
      U.caterpillar(g, pts, r, i === 1 ? 0xd6cf72 : 0x8fb83c, i === 1 ? 0x5a5030 : 0x86a83a);
    } else if (i === 5) { const p = pupaModel(); p.scale.setScalar(0.72); g.add(p); }
    else { const b = butterflyModel(); b.position.y = 0.12; g.add(b); g.userData.flap = b.userData.flap; }
    shadows(g);
    return g;
  }
  const SPOT = [0.12, 0, 0.1];
  const onLeaf = new THREE.Group(); world.add(onLeaf);
  const ringM = new THREE.MeshBasicMaterial({ color: 0xf0901a, toneMapped: false, transparent: true, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.27, 40), ringM); ring.rotation.x = -Math.PI / 2; ring.position.set(SPOT[0], surf(SPOT[0], SPOT[2]) + 0.05, SPOT[2]); ring.userData.noShadow = true; world.add(ring);

  // 돋보기
  const loupe = new THREE.Group(); loupe.position.set(0, 0, -3.05); world.add(loupe);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(1.46, 72), new THREE.MeshBasicMaterial({ color: 0xf6f8ea, toneMapped: false })); lens.rotation.x = -Math.PI / 2; lens.position.y = 0.04; loupe.add(lens);
  const rim = P.torus(loupe, 1.49, 0.1, P.paint(0x2f6b4a), 0, 0.14, 0); rim.rotation.x = Math.PI / 2; rim.castShadow = true;
  const handle = P.cyl(loupe, 0.13, 0.15, 1.0, P.paint(0x2f6b4a), 1.62, 0.14, 0.66); handle.rotation.set(Math.PI / 2, 0, -1.18); handle.castShadow = true;
  const zoom = new THREE.Group(); zoom.position.y = 0.12; loupe.add(zoom);
  let zoomModel = null, ruler = null, flapT = -1;
  function rulerTex(mm) {
    return canvasTex(THREE, 640, 150, (c, W, H) => {
      c.fillStyle = '#f7d96a'; c.fillRect(0, 0, W, 86);
      c.strokeStyle = '#2b3340'; c.fillStyle = '#2b3340';
      const x0 = 30, x1 = W - 30, n = mm;
      for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, big = i % 5 === 0 || n <= 2; c.lineWidth = big ? 5 : 2.5; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, big ? 52 : 32); c.stroke(); }
      c.font = '800 58px Pretendard, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('0', x0 + 2, 120); c.textAlign = 'right'; c.fillText(`${mm} mm`, W - 6, 120);
    });
  }
  function disposeZoom() {
    for (const o of [zoomModel, ruler]) if (o) { o.removeFromParent(); o.traverse((m) => { m.geometry?.dispose(); for (const x of [].concat(m.material || [])) { x.map?.dispose(); x.dispose(); } }); }
    zoomModel = ruler = null;
  }
  function showZoom(i) {
    disposeZoom();
    const g = creature(i);
    const b = new THREE.Box3().setFromObject(g), v = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
    const want = i === 0 ? 1.35 : i === 6 ? 2.3 : i === 5 ? 2.15 : 1.85;
    const k = want / (i === 0 ? v.y : Math.max(v.x, v.z));
    const holder = new THREE.Group(); holder.add(g); g.position.set(-c.x, i === 0 ? -v.y / 2 : -b.min.y, -c.z);
    holder.scale.setScalar(k);
    if (i === 0) { holder.rotation.x = -1.25; holder.position.set(0, 0.35, -0.28); }
    else holder.position.set(0, 0, i <= 4 ? -0.18 : 0);
    zoomModel = holder; zoom.add(holder);
    if (i === 0) { ruler = plate(lab, zoom, '약 1 mm', { h: 0.42 }); ruler.position.set(0, 0.12, 0.92); ruler.rotation.x = -1.1; }
    if (i >= 1 && i <= 4) {
      ruler = new THREE.Mesh(new THREE.PlaneGeometry(want * 640 / 580, want * 150 / 580), new THREE.MeshBasicMaterial({ map: rulerTex(STAGES[i].mm), transparent: true, toneMapped: false, depthWrite: false }));
      ruler.rotation.x = -Math.PI / 2; ruler.position.set(0, 0.03, 0.56); ruler.renderOrder = 4; zoom.add(ruler);
    }
  }
  const lensTag = plate(lab, loupe, '돋보기', { h: 0.34 }); lensTag.position.set(-1.72, 0.3, -0.7); lensTag.rotation.x = -1.1;

  // 새 잎
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.9, 0.12, 56), P.matte(0xf1ece0, { roughness: 0.6 })); tray.position.set(1.15, 0.06, 2.75); tray.receiveShadow = true; world.add(tray);
  const fresh = new THREE.Group(); world.add(fresh);
  const fm = new THREE.Mesh(leafGeo.clone(), new THREE.MeshStandardMaterial({ map: texes[0], alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.7 })); fm.scale.set(0.36, 0.36, 0.36); fm.position.y = -0.06; fm.castShadow = true; fresh.add(fm);
  const freshGrab = proxy(THREE, fresh, 1.9, 0.7, 1.5);
  const freshTag = plate(lab, world, '새 잎 ▸ 끌기', { h: 0.38 }); freshTag.position.set(-0.75, 0.3, 2.95); freshTag.rotation.x = -1.05;
  const FHOME = new THREE.Vector3(1.15, 0.14, 2.75);

  let guess = null, at = 0, rows = [];
  const free = () => guess && at <= 3 && !move.busy();
  const leafHint = () => hint({ from: () => fresh, to: () => new THREE.Vector3(0, 0.4, 0), label: '새 잎을 끌어다 줘요', far: 0.75 });
  function record() {
    const s = STAGES[at]; rows = [...rows, [s.when, s.form, s.len]]; table(rows); opts.onRecord?.(rows);
    read('day', s.day); read('len', at <= 4 ? s.len : at === 5 ? '번데기' : '나비');
  }
  function setStage(i) {
    at = i;
    while (onLeaf.children.length) { const o = onLeaf.children[0]; o.removeFromParent(); o.traverse((m) => { m.geometry?.dispose(); for (const x of [].concat(m.material || [])) { x.map?.dispose(); x.dispose(); } }); }
    const g = creature(i); g.position.set(SPOT[0], surf(SPOT[0], SPOT[2]) + (i === 6 ? 0.04 : 0), SPOT[2]); onLeaf.add(g);
    leafM.map = texes[Math.min(i, 4)];
    ring.visible = i <= 2; ring.scale.setScalar(i === 2 ? 1.7 : 1);
    showZoom(i);
  }
  function next() {
    const n = at + 1;
    move.add(0.35, (u) => { onLeaf.scale.setScalar(1 - 0.35 * Math.sin(Math.PI * u)); zoom.scale.setScalar(1 - 0.25 * Math.sin(Math.PI * u)); if (u >= 0.5 && at !== n) { setStage(n); record(); } }, () => {
      const wait = el.querySelector('[data-act="wait"]');
      wait.hidden = !(n === 4 || n === 5); wait.textContent = n === 5 ? '며칠 더 기다리기' : '며칠 지켜보기';
      const eaten = n >= 4; fresh.visible = freshTag.visible = tray.visible = !eaten;
      if (n === 6) {
        step(3); el.dataset.state = 'done';
        tip(`${guess === 'pupa' ? '예상이 맞았어요! ' : ''}알 → 애벌레 → 번데기 → 어른벌레! 나비는 다시 알을 낳아요.`);
        flapT = 0; hint(null);
      } else { tip(STAGES[n].tip); el.dataset.state = `s${n}`; if (n <= 1) leafHint(); }
    });
  }
  function reset() {
    move.clear(); guess = null; rows = []; table(rows); flapT = -1;
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    el.querySelector('[data-act="wait"]').hidden = true;
    fresh.visible = freshTag.visible = tray.visible = true; fresh.position.copy(FHOME); onLeaf.scale.setScalar(1); zoom.scale.setScalar(1);
    setStage(0); read('day', '?'); read('len', '?'); step(0); hint(null); el.dataset.state = 'guess';
    tip('배추 잎에 배추흰나비 알이 있어요. 애벌레가 다 자라면 무엇이 될까요?');
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (fresh.visible && !move.busy() && at <= 3 && ray.intersectObject(freshGrab)[0] ? {} : null),
    down: (h) => { if (!free()) { tip('먼저 무엇이 될지 예상해서 골라요.'); need(el, '[data-guess]'); h.locked = true; return; } hint(null); },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onFloor(THREE, ray, 0.85, pt); if (!p) return;
      h.moved = true; fresh.position.set(clamp(p.x, -2.3, 2.3), 0.85, clamp(p.z, -1.6, 3.2));
    },
    up: (h) => {
      if (h.locked) return;
      const on = h.moved && Math.abs(fresh.position.x) < 2.0 && Math.abs(fresh.position.z) < 1.6;
      const from = fresh.position.clone();
      if (on) {
        move.add(0.25, (u) => { fresh.position.lerpVectors(from, new THREE.Vector3(0, 0.45, 0), smooth(u)); }, () => { fresh.position.copy(FHOME); next(); });
      } else { move.add(0.3, (u) => fresh.position.lerpVectors(from, FHOME, smooth(u)), () => leafHint()); tip('새 잎을 큰 배추 잎 위까지 끌어요.'); }
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) {
      guess = b.dataset.guess; setPressed(el, '[data-guess]', b);
      step(1); el.dataset.state = 's0'; record(); tip(STAGES[0].tip); leafHint();
    } else if (b.dataset.act === 'wait') { if (!move.busy()) next(); }
    else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  let t = 0;
  stage.update = (dt, time, raw) => {
    const d = Math.min(raw ?? dt, 0.1); t += d; move.tick(d);
    if (ring.visible) ringM.opacity = reduced() ? 0.9 : 0.55 + 0.45 * Math.sin(t * 4);
    if (flapT >= 0 && at === 6) {
      flapT += d; const a = reduced() || flapT > 3.2 ? 0.2 : 0.2 + Math.abs(Math.sin(flapT * 7)) * 0.95;
      onLeaf.children[0]?.userData.flap?.(a); zoomModel?.children[0]?.userData.flap?.(a);
      if (flapT > 3.2) flapT = -1;
    }
  };
  stage.setView({ theta: 0, phi: 0.55, frame: [[-2.55, 0, -4.55], [2.55, 0.6, 3.45]] });
  reset();

  // 자동 모드: 새 잎을 끌어다 주며 알에서 나비까지 지켜본다
  // 자동 모드에서 예상할 시간이 지난 뒤에는 고르기 단추를 눌러도 기록이 바뀌지 않게 한다
  const lock = (on) => { el.querySelector('.mg-choices').style.pointerEvents = on ? 'none' : ''; };
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      reset();
      try {
        say('애벌레가 다 자라면 무엇이 될까요? 눌러서 예상해 봐요.');
        await until(() => guess, 3500);
        if (!guess) { guess = 'skip'; step(1); el.dataset.state = 's0'; record(); tip(STAGES[0].tip); }
        lock(true); hint(null);
        await wait(3000);
        for (let n = 0; n < 4 && at < 4; n++) {
          const from = fresh.position.clone(), over = new THREE.Vector3(0, 0.85, 0), on = new THREE.Vector3(0, 0.45, 0);
          await tween(1000, (u) => fresh.position.lerpVectors(from, over, u));
          await tween(400, (u) => fresh.position.lerpVectors(over, on, u));
          fresh.position.copy(FHOME); next();
          await until(() => !move.busy(), 30000); hint(null);
          await wait(3000);
        }
        for (let n = 0; n < 2 && at < 6; n++) {
          const before = at;
          click('[data-act="wait"]');
          await until(() => at > before && !move.busy(), 30000);
          await wait(3500);
        }
      } finally { lock(false); if (!move.busy()) fresh.position.copy(FHOME); }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what) => screenXY(lab, what === 'fresh' ? fresh : new THREE.Vector3(0, 0.45, 0)),
  };
}
