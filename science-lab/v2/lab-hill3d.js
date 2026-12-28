// 체험형 3D 실험실: 흙 언덕 물길 — 아이가 경사·물의 양을 고르고, 언덕을 눌러 컵 위치를 정한 뒤
// '물 붓기'를 누르고 있는 동안 물이 흘러 흙을 깎고 옮겨 쌓는다(hill-sim.js가 실제로 계산).
// WebGL이 안 되는 기기는 2D 실험실(lab-hill.js)로 돌아간다.
import { autoRun } from './auto-run.js';
import { mountHill } from './lab-hill.js';
import { createSim, GRID, WATERS, SLOPES, toCells } from './hill-sim.js';

const TIP = '언덕 위쪽을 눌러 컵 자리를 정하고, <b>물 붓기</b>를 누르고 있어요.';

export async function mountHill3D(el, opts = {}) {
  let THREE, Stage, watchDetached, K;
  try {
    [{ Stage, watchDetached }, THREE, K] = await Promise.all([import('../engine.js'), import('../../world-explorer/vendor/three.module.js'), import('../scenes/hill-stream.js')]);
    if (!Stage.canWebGL()) throw new Error('no webgl');   // 확인용 문맥은 바로 돌려준다
  } catch (_) { return mountHill(el, opts); }
  const rows = opts.rows || [], onRecord = opts.onRecord;
  const instruction = opts.fixedSource ? '이번 대결에서는 두 팀의 <b>컵 위치를 같게</b> 놓아요. 경사와 물의 양을 고르고 <b>물 붓기</b>를 누르고 있어요.' : TIP;
  let slope = '완만', water = '적게', pouring = false;
  const grp = (name, key, keys, cur) => `<div class="modes" role="group" aria-label="${name}"><span class="lab-lbl">${name}</span>${keys.map((k) => `<button type="button" data-${key}="${k}" aria-pressed="${k === cur}">${k}</button>`).join('')}</div>`;
  el.innerHTML = `
    ${grp('경사', 's', Object.keys(SLOPES), slope)}${grp('물의 양', 'w', Object.keys(WATERS), water)}
    <div class="lab3d">
      <canvas aria-label="흙 언덕 3D 실험. 끌어서 돌려 보고, 언덕을 눌러 컵 자리를 정해요."></canvas>
      <div class="lab3d-read">
        <p class="lab-read"><span>컵에 남은 물</span><b data-r="cup">100</b><small>%</small></p>
        <p class="lab-read"><span>깎인 흙</span><b data-r="cut">0</b><small>칸</small></p>
        <p class="lab-read"><span>쌓인 흙</span><b data-r="pile">0</b><small>칸</small></p>
      </div>
      <p class="lab3d-tip" data-r="tip">${instruction}</p>
      <div class="lab3d-btns">
        <button class="btn primary pour" data-act="pour" type="button">물 붓기 (누르고 있기)</button>
        <button class="btn" data-act="reset" type="button">다시 쌓기</button>
        <button class="btn" data-act="record" type="button">표에 적기</button>
      </div>
    </div>
    <table class="lab-table"><thead><tr><th>경사</th><th>물의 양</th><th>깎인 흙(칸)</th><th>쌓인 흙(칸)</th></tr></thead><tbody></tbody></table>`;
  const $ = (s) => el.querySelector(s), canvas = $('canvas'), tbody = $('tbody');
  let stage;
  try { stage = new Stage(canvas); } catch (_) { return mountHill(el, opts); }
  stage.setView({ theta: 1.15, phi: 1.1, dist: 5.9, target: [0.7, 0.35, 0] });

  const { x0, x1, z0, z1, nx, nz } = GRID, NV = (nx + 1) * (nz + 1);
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.6, metalness: o.m ?? 0, transparent: o.op != null, opacity: o.op ?? 1 });
  // 유수대: 둥근 성형 쟁반(배수 구멍 3개) — 쟁반·흙·물·컵은 rig 안에 두고 rig째 기울인다(받침 블록이 위쪽 끝을 괸다).
  // 흙 시뮬레이션 좌표는 rig 안의 좌표 그대로다(누른 자리는 rig.worldToLocal로 바꿔 쓴다).
  const rig = new THREE.Group(); stage.root.add(rig);
  const tray = K.makeTray(); tray.position.x = K.TRAY.cx; rig.add(tray);
  let block = null;
  const TILTS = { '완만': 0.05, '가파름': 0.09 };
  function setTilt() {
    const r = K.tiltRig(TILTS[slope] ?? 0.06, 0), p = { position: new THREE.Vector3(), rotation: { z: 0 } }; r.place(p);
    rig.position.copy(p.position); rig.rotation.z = p.rotation.z;
    if (block) { stage.root.remove(block); block.geometry.dispose(); block.material.dispose(); }
    block = K.makeBlock(r.blockH); block.position.x = r.blockX; stage.root.add(block);
  }
  // 지형(흙)과 물막
  const mkGeo = () => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(NV * 3), 3)); return g; };
  const soilGeo = mkGeo(); soilGeo.setAttribute('sand', new THREE.BufferAttribute(new Float32Array(NV), 1));
  const soil = new THREE.Mesh(soilGeo, K.soilMaterial());
  soil.castShadow = soil.receiveShadow = true; rig.add(soil);
  const pebbles = K.makePebbles(K.PEBBLE_SPOTS); rig.add(pebbles);
  // 물막: 정점마다 색 + 투명도(RGBA). 마른 곳은 투명도 0으로 흙 위에 그대로 얹어 두어, 흙 속으로 숨기던 방식의 가는 조각(얼룩)이 안 생긴다.
  const filmGeo = mkGeo(); filmGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(NV * 4), 4));
  const film = new THREE.Mesh(filmGeo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  film.renderOrder = 2; rig.add(film);
  // 물방울(흘러내리는 물)과 컵
  const MAXD = 700, drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 6, 5), mat(0xcfe8ff, { r: 0.05, op: 0.85 }), MAXD);
  drops.count = 0; rig.add(drops);
  const cup = K.makeCup(1); rig.add(cup);
  const NF = 12, fall = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 8, 6), mat(0x9fd0f5, { r: 0.05, op: 0.8 }), NF); fall.count = 0; rig.add(fall);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.17, 32), new THREE.MeshBasicMaterial({ color: 0xe23b2e, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; rig.add(ring);

  const DRY = new THREE.Color(0xc9a06a), DARK = new THREE.Color(0x9a7246), WET = new THREE.Color(0x6b4c2f), SAND = new THREE.Color(0x2ec4b6);
  const CLEAR = new THREE.Color(0x4f9fdc), MUD = new THREE.Color(0x8b7255), FOAM = new THREE.Color(0xe9f5ff);
  const grain = new Float32Array(NV); for (let k = 0; k < NV; k++) { const s = Math.sin(k * 12.9898) * 43758.5453; grain[k] = s - Math.floor(s); }
  let sim, full, t = 0;
  function paint() {
    const sp = soil.geometry.attributes.position, sc = soil.geometry.attributes.color, sa = soil.geometry.attributes.sand, fp = film.geometry.attributes.position, fc = film.geometry.attributes.color, c = new THREE.Color();
    for (let k = 0; k < NV; k++) {
      const h = sim.h[k]; sp.setY(k, h);
      const sd = sim.sand[k] > 0.12 ? Math.min(0.95, sim.sand[k] * 1.1) : 0; sa.array[k] = sd;
      c.copy(DRY).lerp(DARK, grain[k] * 0.35).lerp(WET, sim.wet[k] * 0.75).lerp(SAND, sd * 0.6);
      sc.setXYZ(k, c.r, c.g, c.b);
      const f = sim.flow[k], a = Math.min(1, Math.max(0, (f - 0.02) / 0.1));
      fp.setY(k, h + 0.01 + f * 0.018);
      const i = k % (nx + 1), wave = Math.max(0, Math.sin(i * 0.9 - t * 10 + (k / (nx + 1)) * 0.7)) ** 3;
      c.copy(CLEAR).lerp(MUD, Math.min(0.85, sim.mud[k] * 0.6 + 0.25)).lerp(FOAM, wave * 0.5 * f); fc.setXYZW(k, c.r, c.g, c.b, a * a * (3 - 2 * a) * 0.86);
    }
    sp.needsUpdate = sc.needsUpdate = sa.needsUpdate = fp.needsUpdate = fc.needsUpdate = true;
    soil.geometry.computeVertexNormals(); pebbles.userData.place(sim.heightAt);
  }
  function placeCup() {
    const y = sim.heightAt(sim.src.x, sim.src.z);
    ring.position.set(sim.src.x, y + 0.02, sim.src.z);
    let under = y; for (const dx of [-0.5, -0.25, 0]) for (const dz of [-0.2, 0, 0.2]) under = Math.max(under, sim.heightAt(sim.src.x + dx, sim.src.z + dz));   // 컵이 비탈에 파묻히지 않게
    cup.position.set(sim.src.x - 0.22, Math.max(y + 0.55, under + 0.4), sim.src.z); cup.rotation.z = pouring ? -0.9 : -0.35;
  }
  function read() {
    const left = Math.max(0, 1 - sim.poured / full);
    $('[data-r=cup]').textContent = Math.ceil(left * 100); cup.setFill(left);
    $('[data-r=cut]').textContent = toCells(sim.eroded, sim.dx);
    $('[data-r=pile]').textContent = toCells(sim.deposited, sim.dx);
  }
  const tip = (html) => { $('[data-r=tip]').innerHTML = html; };
  function reset() { setTilt(); sim = createSim(slope); full = WATERS[water]; pouring = false; drops.count = 0; fall.count = 0; paint(); placeCup(); read(); tip(instruction); }
  reset();

  const M = new THREE.Matrix4(), LIP = new THREE.Vector3(), HIT = new THREE.Vector3();
  let acc = 0, dirty = 0;
  stage.update = (dt) => {
    if (opts.isActive && !opts.isActive()) return;
    t += dt;
    const active = sim.drops.length > 0, canPour = pouring && sim.poured < full;
    if (active || canPour) {
      acc += dt * 120; let n = Math.min(8, Math.floor(acc)); acc -= n;
      while (n-- > 0) { if (pouring && sim.poured < full) sim.spawn(); sim.step(); }
      if (sim.poured >= full && pouring) { pouring = false; placeCup(); }
      dirty = 0.6;
    }
    sim.decay(dt);
    if (dirty > 0) { dirty -= dt; paint(); read(); }
    // 물방울
    const ds = sim.drops, n = Math.min(MAXD, ds.length);
    for (let i = 0; i < n; i++) { const p = sim.world(ds[i]); M.makeTranslation(p.x, p.y + 0.02, p.z); drops.setMatrixAt(i, M); }
    drops.count = n; drops.instanceMatrix.needsUpdate = true;
    // 컵에서 떨어지는 물줄기
    if (pouring && sim.poured < full) {
      LIP.set(sim.src.x - 0.05, cup.position.y - 0.05, sim.src.z); const y0 = ring.position.y;
      for (let i = 0; i < NF; i++) { const q = (i / NF + t * 1.8) % 1; M.makeTranslation(LIP.x + 0.05 * q, LIP.y - (LIP.y - y0) * q, LIP.z); fall.setMatrixAt(i, M); }
      fall.count = NF; fall.instanceMatrix.needsUpdate = true;
    } else fall.count = 0;
    if (!pouring && !active && sim.poured >= full && !el.dataset.done) { el.dataset.done = '1'; tip('다 부었어요! 깎인 흙과 쌓인 흙을 <b>표에 적어</b> 보세요.'); }
    if (sim.poured < full) delete el.dataset.done;
  };

  // 언덕 누르기 → 컵 자리
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8 || performance.now() - down.t > 400) return;
    if (opts.fixedSource) { tip(instruction); return; }
    const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, stage.camera); const hit = ray.intersectObject(soil)[0]; if (!hit) return;
    rig.worldToLocal(HIT.copy(hit.point));
    if (sim.heightAt(HIT.x, HIT.z) < sim.HH * 0.35) { tip('더 높은 곳을 눌러 봐요. 물은 <b>언덕 위쪽</b>에서 부어요.'); return; }
    sim.src.x = HIT.x; sim.src.z = HIT.z; placeCup(); tip(TIP);
  });
  // 물 붓기: 누르고 있는 동안
  const $p = $('[data-act=pour]');
  const start = (e) => { e.preventDefault(); if (sim.poured >= full) { tip('컵이 비었어요. <b>다시 쌓기</b>로 새로 시작해요.'); return; } pouring = true; placeCup(); $p.classList.add('on'); };
  const stop = () => { pouring = false; placeCup(); $p.classList.remove('on'); };
  $p.addEventListener('pointerdown', start); $p.addEventListener('pointerup', stop); $p.addEventListener('pointerleave', stop); $p.addEventListener('pointercancel', stop);
  $p.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !pouring) start(e); });
  $p.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') stop(); });
  $p.addEventListener('contextmenu', (e) => e.preventDefault());
  $('[data-act=reset]').addEventListener('click', reset);
  const pick = (attr, set) => el.querySelectorAll(`[data-${attr}]`).forEach((b) => b.addEventListener('click', () => {
    set(b.dataset[attr]); el.querySelectorAll(`[data-${attr}]`).forEach((x) => x.setAttribute('aria-pressed', x === b)); reset();
  }));
  pick('s', (v) => { slope = v; }); pick('w', (v) => { water = v; });
  function renderRows() {
    tbody.innerHTML = rows.length ? rows.map((r) => `<tr><td>${r.slope}</td><td>${r.water}</td><td>${r.cut}</td><td>${r.pile}</td></tr>`).join('')
      : '<tr><td colspan="4" class="empty">아직 기록이 없어요.</td></tr>';
  }
  $('[data-act=record]').addEventListener('click', () => {
    if (sim.poured < full || sim.drops.length) { tip('컵의 물을 <b>다 부은 뒤</b>에 적어요.'); return; }
    const row = { slope, water, cut: toCells(sim.eroded, sim.dx), pile: toCells(sim.deposited, sim.dx) };
    const i = rows.findIndex((r) => r.slope === slope && r.water === water); if (i >= 0) rows[i] = row; else rows.push(row);
    renderRows(); onRecord?.(rows); tip('적었어요! 경사나 물의 양을 바꿔 한 번 더 해 봐요.');
  });
  renderRows();
  // 자동 모드: 경사·물의 양 네 가지를 차례로 다시 쌓고, 컵이 빌 때까지 「물 붓기」를 대신 누른 뒤 표에 적는다.
  // 두 팀 대결(fixedSource · lowPower + personal:false)에는 넣지 않는다.
  if (!opts.fixedSource && !(opts.lowPower && opts.personal === false)) {
    const auto = autoRun(el, {
      say: tip,
      script: async ({ say, wait, until, click }) => {
        for (const s of Object.keys(SLOPES)) for (const w of Object.keys(WATERS)) {
          stop();
          click(`[data-s="${s}"]`); click(`[data-w="${w}"]`);
          say(`경사 ${s} · 물 ${w}. 물을 부어 볼게요.`);
          await wait(1500);
          // 「잠깐 멈춤」 동안에는 beat가 멈춘다 → 물 붓기도 멈췄다가 이어 붓는다.
          let beat = performance.now();
          const hold = () => start({ preventDefault() {} });
          const watch = setInterval(() => {
            const paused = performance.now() - beat > 500;
            if (paused && pouring) stop(); else if (!paused && !pouring && sim.poured < full) hold();
          }, 100);
          try {
            hold();
            await until(() => { beat = performance.now(); return sim.poured >= full && !sim.drops.length; }, 180000);
          } finally { clearInterval(watch); stop(); }
          await wait(2500);
          click('[data-act=record]');
          await wait(1200);
        }
        say('흐르는 물은 높은 곳의 흙을 깎아 낮은 곳에 쌓아요.');
      },
    });
    stage._cleanups.push(() => auto.stop());
  }
  // 책장을 넘겨 실험실이 문서에서 빠지면(해시가 안 바뀌어도) 바로 정리한다.
  const dispose = watchDetached(el, () => stage.dispose());
  return { rows, pause: stop, dispose };
}
