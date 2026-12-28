// 3-1 식물의 생활 「잎은 어떻게 생겼을까요?」 — 잎맥 본뜨기.
// 뒷면이 위인 잎에 얇은 종이를 끌어 덮고, 색연필을 눕혀 문지르면 잎맥 모양이 나타난다.
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { addCss, canvasTex, mover, smooth, screenXY, setPressed, need } from './lab-s313-common.js';
import { autoRun } from './auto-run.js';

const LEAVES = [
  { id: 'cherry', name: '벚나무 잎', kind: 'tooth', len: 3, wid: 1.0, color: 0x78a84a, vein: 0xd4e7a0, veinName: '그물 모양', edge: '톱니 모양' },
  { id: 'foxtail', name: '강아지풀 잎', kind: 'long', len: 3.4, wid: 0.52, color: 0x86b04c, vein: 0xdcec9c, veinName: '나란한 모양', edge: '매끈해요' },
];
const PW = 3.0, PL = 4.5, CW = 512, CH = Math.round(CW * PL / PW), PX = CW / PW;
const CRAYON = '#1f7a48';

export async function mountVeinRub(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'veinrub', aria: '뒷면이 위로 놓인 나뭇잎과 얇은 종이, 색연필. 종이를 끌어 잎을 덮고 색연필로 문지르면 잎맥 모양이 나타나요.',
    steps: ['예상하기', '문지르기', '결과 보기'],
    choices: '<button type="button" class="btn" data-guess="vein" aria-pressed="false">잎맥 모양</button><button type="button" class="btn" data-guess="color" aria-pressed="false">잎 색깔</button><button type="button" class="btn" data-guess="none" aria-pressed="false">아무것도 안 나타나요</button>',
    cells: [['leaf', '잎'], ['rub', '문지른 곳']],
    buttons: '<button type="button" class="btn s313-go" data-act="next" hidden>강아지풀 잎도 해 보기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['잎', '나타난 잎맥', '잎 가장자리'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s313-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const U = await import('../tools/textbook-3d/parts-s31-u03.js');
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 6.4, 7.4, { color: 0xd9bd8e });

  const outline = (L) => (L.kind === 'tooth' ? U.OUT.tooth(L.len, L.wid) : U.OUT.long(L.len, L.wid));
  const veinsOf = (L) => (L.kind === 'tooth' ? U.VEINS.netFine(L.len, L.wid) : U.VEINS.para(L.len, L.wid));
  const STALK_LEN = 0.6;
  const mid = (L) => (L.len - STALK_LEN) / 2;

  // 잎(3D). 책상에 눕힌다. 잎끝이 위쪽(-z)
  const leaves = LEAVES.map((L) => {
    const g = new THREE.Group(); world.add(g);
    U.blade(g, outline(L), veinsOf(L), { color: L.color, vein: L.vein, stalk: STALK_LEN, vr: L.kind === 'long' ? 0.016 : 0.022, cup: 0.02 });
    g.rotation.x = -Math.PI / 2; g.position.set(0, 0.07, mid(L));
    shadows(g);
    return g;
  });

  // 얇은 종이 + 문지른 자국
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; const c2 = cv.getContext('2d');
  const mask = document.createElement('canvas'); mask.width = CW; mask.height = CH; const m2 = mask.getContext('2d');
  const relief = document.createElement('canvas'); relief.width = CW; relief.height = CH; const r2 = relief.getContext('2d');
  const tmp = document.createElement('canvas'); tmp.width = CW; tmp.height = CH; const t2 = tmp.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const paper = new THREE.Group(); world.add(paper);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(PW, PL), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  sheet.rotation.x = -Math.PI / 2; sheet.userData.noShadow = true; sheet.renderOrder = 3; paper.add(sheet);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(PW + 0.06, PL + 0.06), new THREE.ShadowMaterial({ opacity: 0.001 }));
  under.rotation.x = -Math.PI / 2; under.position.y = -0.005; under.userData.noShadow = true; paper.add(under);
  const paperGrab = proxy(THREE, paper, PW, 0.3, PL);

  let leafAt = 0, samples = [], covered = 0, dirty = true;
  const toPx = (L, a, b) => [CW / 2 + a * PX, CH / 2 + (mid(L) - b) * PX];
  function buildRelief() {
    const L = LEAVES[leafAt];
    r2.clearRect(0, 0, CW, CH);
    r2.fillStyle = CRAYON; r2.globalAlpha = 0.1; r2.fillRect(0, 0, CW, CH);
    const path = () => { r2.beginPath(); outline(L).forEach(([a, b], i) => { const [x, y] = toPx(L, a, b); i ? r2.lineTo(x, y) : r2.moveTo(x, y); }); r2.closePath(); };
    path(); r2.globalAlpha = 0.34; r2.fill();
    r2.strokeStyle = CRAYON; r2.lineJoin = 'round'; r2.lineCap = 'round';
    r2.globalAlpha = 0.95; r2.lineWidth = 7; path(); r2.stroke();
    veinsOf(L).forEach((v, k) => {
      r2.lineWidth = L.kind === 'long' ? 6 : (k === 0 ? 11 : v.length === 3 && k < 11 ? 7 : 4);
      r2.beginPath(); v.forEach(([a, b], i) => { const [x, y] = toPx(L, a, b); i ? r2.lineTo(x, y) : r2.moveTo(x, y); }); r2.stroke();
    });
    if (L.kind === 'tooth') {
      let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      r2.save(); path(); r2.clip(); r2.lineWidth = 1.8; r2.globalAlpha = 0.6;
      for (let i = 0; i < 520; i++) { const x = CW / 2 + (rnd() - 0.5) * L.wid * 2 * PX, y = CH / 2 + (rnd() - 0.5) * (L.len + 0.2) * PX, a = rnd() * 6.3; r2.beginPath(); r2.moveTo(x, y); r2.lineTo(x + Math.cos(a) * 17, y + Math.sin(a) * 17); r2.lineTo(x + Math.cos(a) * 17 + Math.cos(a + 1.9) * 13, y + Math.sin(a) * 17 + Math.sin(a + 1.9) * 13); r2.stroke(); }
      r2.restore();
    }
    r2.globalAlpha = 1; r2.lineWidth = 12; const [sx, sy] = toPx(L, 0, 0), [ex, ey] = toPx(L, 0.02, -STALK_LEN); r2.beginPath(); r2.moveTo(sx, sy); r2.lineTo(ex, ey); r2.stroke();
    // 종이 결: 작은 흰 점을 빼서 색연필 질감을 만든다
    let s = 3; const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647);
    r2.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 9000; i++) { r2.globalAlpha = 0.25 + rnd() * 0.45; r2.fillRect(rnd() * CW, rnd() * CH, 1 + rnd() * 2.2, 1 + rnd() * 2.2); }
    r2.globalCompositeOperation = 'source-over'; r2.globalAlpha = 1;
    // 잎 안쪽에서 문지른 곳을 세는 점
    const pts = outline(L), inside = (x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
    samples = [];
    for (let b = 0.1; b < L.len; b += 0.17) for (let a = -L.wid; a <= L.wid; a += 0.15) if (inside(a, b)) samples.push({ p: toPx(L, a, b), on: false });
    covered = 0;
  }
  function paint() {
    c2.clearRect(0, 0, CW, CH);
    c2.fillStyle = 'rgba(255,253,246,0.9)'; c2.fillRect(0, 0, CW, CH);
    c2.strokeStyle = 'rgba(150,130,100,0.55)'; c2.lineWidth = 4; c2.strokeRect(2, 2, CW - 4, CH - 4);
    t2.globalCompositeOperation = 'source-over'; t2.clearRect(0, 0, CW, CH); t2.drawImage(relief, 0, 0);
    t2.globalCompositeOperation = 'destination-in'; t2.drawImage(mask, 0, 0);
    c2.drawImage(tmp, 0, 0);
    tex.needsUpdate = true; dirty = false;
  }
  function stamp(x, y) {
    const R = 0.34 * PX, g = m2.createRadialGradient(x, y, R * 0.35, x, y, R);
    g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    m2.fillStyle = g; m2.beginPath(); m2.arc(x, y, R, 0, 7); m2.fill();
    for (const s of samples) if (!s.on && Math.hypot(s.p[0] - x, s.p[1] - y) < R * 0.8) { s.on = true; covered++; }
    dirty = true;
  }

  // 색연필. 끝이 원점, 몸통은 +x 쪽
  const crayon = new THREE.Group(); world.add(crayon);
  const tipC = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 32), P.matte(0x1f7a48)); tipC.rotation.z = Math.PI / 2; tipC.position.x = 0.17; crayon.add(tipC);
  const rod = (r, len, x, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 32), m); o.rotation.z = Math.PI / 2; o.position.x = x; crayon.add(o); return o; };
  rod(0.16, 1.5, 1.09, P.paint(0x2c9a5c, { roughness: 0.4 })); rod(0.168, 0.8, 1.15, P.matte(0xf4efdc)); rod(0.17, 0.09, 0.7, P.matte(0x1f7a48)); rod(0.17, 0.09, 1.6, P.matte(0x1f7a48));
  rod(0.14, 0.04, 1.86, P.matte(0x1f7a48));
  shadows(crayon);
  const crayonGrab = proxy(THREE, crayon, 2.0, 0.6, 0.7, 0.95);
  const UPX = new THREE.Vector3(1, 0, 0);
  const tilt = new THREE.Quaternion().setFromUnitVectors(UPX, new THREE.Vector3(0.78, 0.36, 0.5).normalize());
  const flat = new THREE.Quaternion().setFromUnitVectors(UPX, new THREE.Vector3(1, 0, 0.04).normalize());

  const HOME = { paper: new THREE.Vector3(1.45, 0.2, -1.65), crayon: new THREE.Vector3(-0.9, 0.2, 2.72) };
  const SMALL = 0.3;

  let guess = null, placed = false, done = false, rows = [];
  const pct = () => Math.min(100, Math.round((covered / Math.max(1, samples.length)) * 100 / 0.82));
  function setLeaf(i) {
    leafAt = i; leaves.forEach((g, k) => { g.visible = k === i; });
    m2.clearRect(0, 0, CW, CH); buildRelief(); paint();
    placed = false; done = false;
    paper.position.copy(HOME.paper); paper.scale.setScalar(SMALL);
    crayon.position.copy(HOME.crayon); crayon.quaternion.copy(flat);
    read('leaf', LEAVES[i].name); read('rub', '0%');
  }
  const paperHint = () => hint({ from: () => paper, to: () => leaves[leafAt].position, label: '종이를 끌어 덮어요', far: 0.75 });
  const rubHint = () => hint({ from: () => crayon, to: () => new THREE.Vector3(0.2, 0.2, -0.2), label: '끌어서 문질러요', far: 0.85 });
  function place() {
    placed = true; hint(null);
    const from = paper.position.clone(), s0 = paper.scale.x;
    move.add(0.35, (u) => { const e = smooth(u); paper.position.lerpVectors(from, new THREE.Vector3(0, 0.19, 0), e); paper.scale.setScalar(s0 + (1 - s0) * e); }, () => { step(1); rubHint(); });
    el.dataset.state = 'paper'; tip('색연필을 눕혀 종이 위를 살살 문질러요.');
  }
  function finish() {
    done = true; hint(null);
    const L = LEAVES[leafAt];
    const full = m2.createLinearGradient(0, 0, 0, CH); full.addColorStop(0, '#000'); full.addColorStop(1, '#000');
    let n = 0;
    move.add(0.6, (u) => { if (u - n > 0.12 || u === 1) { n = u; m2.fillStyle = full; m2.globalAlpha = 0.28; m2.fillRect(0, 0, CW, CH); m2.globalAlpha = 1; dirty = true; } });
    const from = crayon.position.clone(), q0 = crayon.quaternion.clone();
    move.add(0.4, (u) => { const e = smooth(u); crayon.position.lerpVectors(from, HOME.crayon, e); crayon.quaternion.slerpQuaternions(q0, flat, e); });
    read('rub', '다 했어요');
    rows = [...rows.filter((r) => r[0] !== L.name), [L.name, L.veinName, L.edge]]; table(rows); opts.onRecord?.(rows);
    step(3);
    if (leafAt === 0) {
      tip(`${guess === 'skip' ? '' : guess === 'vein' ? '예상이 맞았어요! ' : '예상과 달랐네요. '}종이에 그물 모양 잎맥이 나타났어요. 다른 잎도 해 봐요.`);
      el.querySelector('[data-act="next"]').hidden = false; el.dataset.state = 'done1';
    } else {
      tip('강아지풀 잎맥은 나란해요. 잎마다 잎맥 모양이 달라요!'); el.dataset.state = 'done2';
    }
  }
  function reset() {
    move.clear(); guess = null; rows = []; table(rows);
    el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    el.querySelector('[data-act="next"]').hidden = true;
    setLeaf(0); step(0); hint(null); el.dataset.state = 'guess';
    tip('잎을 뒷면이 위로 놓았어요. 종이를 덮고 색연필로 문지르면 무엇이 나타날까요?');
  }

  const hitP = new THREE.Vector3();
  let last = null;
  dragger(el, lab, {
    pick: (ray) => {
      if (done || move.busy()) return null;
      if (!placed) return ray.intersectObject(paperGrab)[0] ? { kind: 'paper' } : null;
      if (ray.intersectObject(crayonGrab)[0]) return { kind: 'rub' };
      const p = onFloor(THREE, ray, 0.19, hitP);
      return p && Math.abs(p.x) < PW / 2 && Math.abs(p.z) < PL / 2 ? { kind: 'rub' } : null;
    },
    down: (h, ray) => {
      if (!guess) { tip('먼저 무엇이 나타날지 골라요.'); need(el, '[data-guess]'); h.locked = true; return; }
      hint(null); move.clear(); last = null;
      if (h.kind === 'rub') { const p = onFloor(THREE, ray, 0.19, hitP); if (p) rubAt(p); }
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onFloor(THREE, ray, h.kind === 'paper' ? 0.45 : 0.19, hitP); if (!p) return;
      if (h.kind === 'paper') { h.moved = true; paper.position.set(clamp(p.x, -2.3, 2.3), 0.45, clamp(p.z, -2.4, 2.4)); paper.scale.setScalar(clamp(1 - Math.hypot(p.x, p.z) / 3, 0.45, 0.9)); }
      else rubAt(p);
    },
    up: (h) => {
      if (h.locked) { return; }
      if (h.kind === 'paper') {
        if (h.moved && Math.hypot(paper.position.x, paper.position.z) < 1.25) place();
        else { paper.position.copy(HOME.paper); paper.scale.setScalar(SMALL); tip('종이를 잎이 있는 곳까지 끌어요.'); paperHint(); }
        return;
      }
      last = null; crayon.position.y = 0.22;
      if (!done && pct() < 100) { tip('아직 안 나타난 곳이 있어요. 더 문질러요.'); }
    },
  });
  function rubAt(p) {
    if (done) return;
    const x = clamp(p.x, -PW / 2, PW / 2), z = clamp(p.z, -PL / 2, PL / 2);
    crayon.position.set(x, 0.2, z); crayon.quaternion.copy(tilt);
    const now = [CW / 2 + x * PX, CH / 2 + z * PX];
    if (last) {
      const d = Math.hypot(now[0] - last[0], now[1] - last[1]), n = Math.ceil(d / 12);
      for (let i = 1; i <= n; i++) stamp(last[0] + ((now[0] - last[0]) * i) / n, last[1] + ((now[1] - last[1]) * i) / n);
    } else stamp(now[0], now[1]);
    last = now;
    read('rub', `${pct()}%`);
    if (pct() >= 100) { last = null; finish(); }
  }
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) {
      guess = b.dataset.guess; setPressed(el, '[data-guess]', b);
      step(1); el.dataset.state = 'cover'; tip('얇은 종이를 끌어 잎 위에 덮어요.'); paperHint();
    } else if (b.dataset.act === 'next') {
      b.hidden = true; move.clear(); setLeaf(1); step(1); el.dataset.state = 'cover'; tip('이번에는 강아지풀 잎이에요. 종이를 끌어 덮어요.'); paperHint();
    } else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => { move.tick(Math.min(raw ?? dt, 0.1)); if (dirty) paint(); };
  stage.setView({ theta: 0, phi: 0.5, frame: [[-1.95, 0, -2.3], [1.95, 0.3, 2.9]] });
  reset();

  // 자동 모드: 종이를 덮고 색연필로 문지르는 일을 대신 보여 준다
  // 자동 모드에서 예상할 시간이 지난 뒤에는 고르기 단추를 눌러도 기록이 바뀌지 않게 한다
  const lock = (on) => { el.querySelector('.mg-choices').style.pointerEvents = on ? 'none' : ''; };
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until }) => {
      reset();
      try {
        say('무엇이 나타날지 눌러서 예상해 봐요.');
        await until(() => guess, 3500);
        if (!guess) guess = 'skip';
        lock(true);
        for (let i = 0; i < LEAVES.length; i++) {
          if (i) { el.querySelector('[data-act="next"]').hidden = true; setLeaf(i); }
          step(1); hint(null); el.dataset.state = 'cover';
          say(i ? '이번에는 강아지풀 잎 위에 종이를 덮어요.' : '얇은 종이를 잎 위에 덮어요.');
          await wait(900);
          const from = paper.position.clone(), s0 = paper.scale.x, over = new THREE.Vector3(0, 0.45, 0);
          await tween(1200, (u) => { paper.position.lerpVectors(from, over, u); paper.scale.setScalar(s0 + (0.9 - s0) * u); });
          place();
          await until(() => !move.busy(), 30000); hint(null);
          // 잎끝에서 아래로 지그재그로 문지른다
          const L = LEAVES[leafAt], w = L.wid + 0.1;
          for (let pass = 0; pass < 2 && !done; pass++) {
            let k = 0;
            for (let z = mid(L) - L.len + pass * 0.2; z <= mid(L) + 0.15 && !done; z += 0.35, k++) {
              last = null;
              for (let j = 0; j <= 14 && !done; j++) { rubAt({ x: (k % 2 ? 1 - j / 7 : j / 7 - 1) * w, z }); await wait(40); }
            }
          }
          last = null;
          await until(() => !move.busy(), 30000);
          await wait(2500);
        }
      } finally {
        lock(false); last = null;
        if (!placed) { paper.position.copy(HOME.paper); paper.scale.setScalar(SMALL); }
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what) => screenXY(lab, what === 'paper' ? paper : what === 'crayon' ? crayon : new THREE.Vector3(0, 0.19, 0)),
    pt: (x, z) => screenXY(lab, new THREE.Vector3(x, 0.19, z)),
  };
}
