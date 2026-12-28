// 6-1 「산과 염기」 02 — 산성 용액과 염기성 용액을 섞으면 지시약의 색이 어떻게 변할까요?
// 색을 예상하고, 스포이트를 비커에 끌어 같은 양을 넣은 뒤 유리 막대를 둥글게 저어 색을 적는다. 페놀프탈레인으로 거꾸로도 해 본다.
import { openKit, chip, ring, fall, tapper, spots, dragger, onActs, onFloor, proxy, shadows, deskMat, clamp } from './lab-s611-kit.js';
import { autoRun } from './auto-run.js';

const MODE = {
  cab: {
    steps: [['처음', '붉은색', 0xd8204f, 0.84], ['1번', '자주색', 0xc04a96, 0.84], ['2번', '보라색', 0x7a44a0, 0.84], ['3번', '푸른색', 0x3d5fbd, 0.84], ['4번', '초록색', 0x2f9a78, 0.84]],
    base: '수산화 나트륨', what: '묽은 염산 + 양배추 지시약',
  },
  pp: {
    steps: [['처음', '붉은색', 0xe0357f, 0.84], ['1번', '옅은 붉은색', 0xeda0c4, 0.7], ['2번', '색 없음', 0xd4e9ee, 0.32]],
    base: '묽은 염산', what: '수산화 나트륨 + 페놀프탈레인',
  },
};
const BX = 0.15, R = 1.3, H = 1.9, LV = 1.2;
const REST = [-2.05, 0.3, 0.1], ROD = [2.15, 0.2, 0.35];

export async function mountS611Neutral(el, opts = {}) {
  const guessHtml = chip('guess', 'same', '계속 붉은색<br>그대로예요', { cls: 'call' }) + chip('guess', 'change', '다른 색으로<br>변해 가요', { cls: 'call' });
  const lab = await openKit(el, {
    name: 's611-neutral', aria: '묽은 염산에 붉은 양배추 지시약을 넣은 비커, 수산화 나트륨 용액 스포이트, 유리 막대. 스포이트를 비커에 끌고 유리 막대로 저어요.',
    steps: ['색 예상하기', '같은 양 넣기', '저어 보기'],
    choices: guessHtml,
    cells: [['n', '넣은 횟수'], ['c', '지시약의 색']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['넣은 횟수', '지시약의 색'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const W = await import('../tools/textbook-3d/parts-water.js');
  const G = await import('../tools/textbook-3d/parts-gas.js');
  const S52 = await import('../tools/textbook-3d/parts-s52-u01.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.92, frame: [[-2.55, 0, -1.4], [2.55, 3.1, 1.75]] });
  deskMat(lab, root, 6.4, 4.4);

  // 큰 비커
  W.beaker(root, BX, 0.02, 0, { r: R, h: H, marks: false });
  const liqMat = new THREE.MeshPhysicalMaterial({ color: 0xd8204f, roughness: 0.14, transparent: true, opacity: 0.84, depthWrite: false, clearcoat: 1 });
  const body = P.cyl(root, R - 0.03, R - 0.03, LV - 0.08, liqMat, BX, (LV + 0.08) / 2, 0); body.renderOrder = 2;
  const surfMat = new THREE.MeshPhysicalMaterial({ color: 0xd8204f, roughness: 0.08, transparent: true, opacity: 0.9, depthWrite: false, clearcoat: 1, emissive: 0x000000 });
  const surf = P.cyl(root, R - 0.035, R - 0.035, 0.014, surfMat, BX, LV, 0); surf.renderOrder = 3;
  // 떨어진 자리의 새 색 얼룩과 저을 때 도는 결
  const blobMat = new THREE.MeshBasicMaterial({ color: 0xc04a96, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const stain = new THREE.Mesh(new THREE.CircleGeometry(1, 48), blobMat); stain.rotation.x = -Math.PI / 2; stain.position.set(BX - 0.2, LV + 0.015, 0.1); stain.renderOrder = 4; stain.userData.noShadow = true; root.add(stain);
  const sc = document.createElement('canvas'); sc.width = sc.height = 256;
  const sx = sc.getContext('2d'); sx.strokeStyle = 'rgba(255,255,255,.9)'; sx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { sx.lineWidth = 9 - k; sx.beginPath(); sx.arc(128, 128, 36 + k * 24, k * 1.7, k * 1.7 + 2.1); sx.stroke(); }
  const swTex = new THREE.CanvasTexture(sc); swTex.colorSpace = THREE.SRGBColorSpace;
  const swMat = new THREE.MeshBasicMaterial({ map: swTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(R - 0.08, 48), swMat); swirl.rotation.x = -Math.PI / 2; swirl.position.set(BX, LV + 0.025, 0); swirl.renderOrder = 5; swirl.userData.noShadow = true; root.add(swirl);
  let tag = null;
  const label = (text) => { if (tag) { tag.removeFromParent(); tag.material.dispose(); } tag = KIT.label(text, { size: 0.3 }); tag.position.set(BX, 0.14, R + 0.3); root.add(tag); };

  // 스포이트가 든 작은 비커
  const small = P.grp(root, -2.05, 0, 0.1);
  W.beaker(small, 0, 0.02, 0, { r: 0.55, h: 1.0 });
  W.pool(small, 0.51, 0.07, 0.68, { color: 0xd4e9ee, top: 0xeaf6f9, opacity: 0.4 });
  const drp = P.grp(root, ...REST);
  S52.dropper(drp, 0, 0, 0, { fill: 1.4, color: 0xbfe0ee, s: 0.76 });
  const grabD = proxy(THREE, drp, 1.0, 2.9, 1.0, 0, 1.4, 0);
  let dTag = null;
  const dLabel = (text) => { if (dTag) { dTag.removeFromParent(); dTag.material.dispose(); } dTag = KIT.label(text, { size: 0.27 }); dTag.position.set(-2.05, 0.1, 1.15); root.add(dTag); };

  // 유리 막대와 받침
  P.box(root, 0.7, 0.18, 0.7, P.matte(0xd3a368, { roughness: 0.55 }), ROD[0], 0.09, ROD[2], 0.06);
  const rod = P.grp(root, ...ROD);
  G.od(P.cyl(rod, 0.07, 0.07, 3.0, G.tr(0x9fd0e4, 0.62), 0, 1.5, 0), 6);
  for (const y of [0, 3.0]) G.od(W.ball(rod, 0, y, 0, 0.08, 0.08, 0.08, G.tr(0x8cc4da, 0.85)), 7);
  G.od(P.line(rod, [0.03, 0.1, 0.05], [0.03, 2.9, 0.05], P.paint(0xffffff), 0.012), 8);
  const grabR = proxy(THREE, rod, 0.9, 3.1, 0.9, 0, 1.55, 0);
  const aim = ring(lab, root, R + 0.1, BX, H + 0.12, 0);
  shadows(root);

  let mode = 'cab', guess = '', phase = 0, n = 0, busy = false, turned = 0, last = null, spin = 0, hover = false;
  let rows = [];
  const cur = () => MODE[mode].steps;
  const max = () => cur().length - 1;
  const paint = () => {
    aim.visible = phase === 1 && !busy; aim.material.color.set(hover ? 0x2f9a4a : 0xf0a020);
    read('n', n ? `${n}번` : '처음'); read('c', phase === 2 || busy ? '섞는 중' : cur()[n][1]);
    el.dataset.busy = busy ? '1' : ''; el.dataset.phase = String(phase); el.dataset.n = String(n);
  };
  const setColor = (hex, o) => { liqMat.color.set(hex); surfMat.color.set(hex); liqMat.opacity = o; surfMat.opacity = Math.min(0.92, o + 0.06); };
  function move(obj, where, sec, lean, done) {
    const a = obj.position.clone(), r = obj.rotation.z;
    lab.tween(sec, (u) => { const e = u * u * (3 - 2 * u); obj.position.lerpVectors(a, where, e); obj.position.y += Math.sin(Math.PI * e) * 0.5; obj.rotation.z = r + (lean - r) * e; }, done);
  }
  const rest = (a) => new THREE.Vector3(...a);
  const pourAt = () => new THREE.Vector3(BX - 0.25, H + 0.55, 0.1);
  const stirAt = () => new THREE.Vector3(BX + 0.55, 0.25, 0.2);
  function guide() {
    if (phase === 1) hint({ from: () => grabD, to: () => aim, far: 0.8, label: '비커로 끌어요' });
    else if (phase === 2) hint({ from: () => grabR, to: () => surf, far: 0.8, label: '비커에서 둥글게 저어요' });
    else hint(null);
  }
  function add() {
    if (busy || phase !== 1) return;
    busy = true; hover = false; hint(null); paint();
    move(drp, pourAt(), 0.35, -0.25, () => {
      let k = 0;
      const next = () => fall(lab, root, drp.position.clone(), new THREE.Vector3(BX - 0.2, LV, 0.1), 0xbfe0ee, () => {
        k += 1; blobMat.color.set(cur()[n + 1][2]); blobMat.opacity = 0.9; stain.scale.setScalar(0.18 + k * 0.1);
        if (k < 3) next();
        else move(drp, rest(REST), 0.4, 0, () => { busy = false; phase = 2; turned = 0; step(2); paint(); guide(); tip('유리 막대를 잡고 비커 안에서 둥글게 저어요.'); });
      }, 0.09);
      next();
    });
  }
  function mixed() {
    phase = -1; turned = 0; last = null;
    n += 1;
    const s = cur()[n];
    setColor(s[2], s[3]); blobMat.opacity = 0; swMat.opacity = 0;
    rows.push([s[0], s[1]]); table(rows); opts.onRecord?.(rows);
    busy = true; hint(null); paint();
    move(rod, rest(ROD), 0.45, 0, () => {
      busy = false;
      if (n < max()) { phase = 1; step(1); guide(); tip(`${s[0]} 넣으니 ${s[1]}! 같은 양을 한 번 더 넣어요.`); }
      else {
        phase = 3; step(3);
        if (mode === 'cab') {
          lab.choose(chip('pp', 'go', '페놀프탈레인으로<br>거꾸로 해 보기', { cls: 'call' }));
          tip(`붉은색에서 초록색까지! 산성이 점점 약해지고 염기성이 강해졌어요.${guess === 'skip' ? '' : ` (내 예상: ${guess === 'change' ? '변해 가요' : '그대로예요'})`}`);
        } else tip('염기성이 약해지다가 색이 없어졌어요. 섞으면 성질이 달라져요.');
      }
      paint();
    });
  }
  // 저은 만큼 색이 조금씩 번진다
  function stir(x, z) {
    const a = Math.atan2(z, x - BX);
    if (last !== null) {
      let d = a - last; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
      if (Math.abs(d) < 1.6) { turned += Math.abs(d); spin -= d; }
    }
    last = a;
    const u = clamp(turned / (Math.PI * 3.2), 0, 1), from = cur()[n], to = cur()[n + 1];
    const c = new THREE.Color(from[2]).lerp(new THREE.Color(to[2]), u * u);
    setColor(c.getHex(), from[3] + (to[3] - from[3]) * u);
    stain.scale.setScalar(0.48 + u * 0.75); blobMat.opacity = 0.9 * (1 - u);
    swirl.rotation.z = spin; swMat.opacity = 0.75 * Math.sin(Math.PI * Math.min(u, 0.95));
    el.dataset.turn = turned.toFixed(1);
    return u >= 1;
  }
  function start(m) {
    lab.clear(); mode = m; busy = false; n = 0; turned = 0; last = null; hover = false;
    const s = cur()[0];
    setColor(s[2], s[3]); blobMat.opacity = 0; swMat.opacity = 0;
    drp.position.copy(rest(REST)); drp.rotation.z = 0; rod.position.copy(rest(ROD)); rod.rotation.z = 0;
    label(MODE[m].what); dLabel(MODE[m].base);
    rows = [[s[0], s[1]]]; table(rows);
  }
  function reset() {
    start('cab'); phase = 0; guess = ''; step(0); lab.choose(guessHtml); hint(null); paint();
    tip('수산화 나트륨 용액을 계속 넣으면 붉은색은 어떻게 될까요?');
  }

  const onBeaker = (ray) => { const p = new THREE.Vector3(); return [LV, H, H + 0.6].some((y) => { p.set(BX, y, 0); return ray.ray.distanceToPoint(p) < 1.1; }); };
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (busy) return null;
      if (phase === 1 && ray.intersectObject(grabD, false).length) return 'drop';
      if (phase === 2 && (ray.intersectObject(grabR, false).length || (onFloor(THREE, ray, LV, pt) && Math.hypot(pt.x - BX, pt.z) < R))) return 'rod';
      return null;
    },
    down: (h) => { hint(null); last = null; if (h === 'rod') rod.rotation.z = -0.3; },
    move: (h, ray) => {
      if (h === 'drop') {
        hover = onBeaker(ray);
        if (hover) drp.position.copy(pourAt());
        else if (onFloor(THREE, ray, 0.6, pt)) drp.position.set(clamp(pt.x, -2.4, 2.4), 1.1, clamp(pt.z, -1, 1.4));
        paint(); return;
      }
      if (busy || phase !== 2 || !onFloor(THREE, ray, LV, pt)) return;
      let dx = pt.x - BX, dz = pt.z; const r = Math.hypot(dx, dz), m = R - 0.22;
      if (r > m) { dx *= m / r; dz *= m / r; }
      rod.position.set(BX + dx, 0.2, dz); rod.rotation.z = -0.3;
      if (stir(pt.x, pt.z)) mixed();
    },
    up: (h) => {
      if (h === 'drop') { if (hover) add(); else { busy = true; move(drp, rest(REST), 0.35, 0, () => { busy = false; paint(); guide(); }); } return; }
      if (phase === 2 && !busy) { rod.position.copy(stirAt()); rod.rotation.z = -0.3; guide(); tip('조금 더 저어요. 색이 고르게 될 때까지요.'); }
    },
  });
  tapper(el, lab, (ray) => (phase === 1 && !busy && (ray.intersectObject(grabD, false).length || onBeaker(ray)) ? 'add' : null), () => add());
  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 0) return;
      guess = b.dataset.v; phase = 1; step(1); lab.choose(''); paint(); guide(); lab.show();
      tip('스포이트를 끌어 큰 비커에 놓아요.');
    },
    pp: () => {
      start('pp'); phase = 1; step(1); lab.choose(''); paint(); guide(); lab.show();
      tip('붉은 염기성 용액에 묽은 염산을 넣어요. 스포이트를 끌어요.');
    },
    reset,
  });
  spots(el, lab, (name) => ({ dropper: grabD, rod: grabR, beaker: aim, surf }[name] || null));
  el.labAround = (a, r = 0.8) => { const v = new THREE.Vector3(BX + Math.cos(a) * r, LV, Math.sin(a) * r).project(stage.camera); const b = lab.canvas.getBoundingClientRect(); return { x: b.left + ((v.x + 1) / 2) * b.width, y: b.top + ((1 - v.y) / 2) * b.height }; };
  reset();
  // 자동 모드: 같은 양을 넣고 젓기를 네 번, 이어서 페놀프탈레인으로 거꾸로 두 번
  const auto = autoRun(el, {
    say: tip, keep: '[data-act="guess"]',
    script: async ({ say, wait, tween, until }) => {
      reset();
      const run = async () => {
        while (n < max()) {
          add(); hint(null);
          await until(() => phase === 2 && !busy, 30000); hint(null);
          say('유리 막대로 둥글게 저어요.');
          const from = rod.position.clone();
          await tween(500, (u) => { rod.position.lerpVectors(from, stirAt(), u); rod.position.y += Math.sin(Math.PI * u) * 0.8; rod.rotation.z = -0.3 * u; });
          last = null;
          for (let a = 0; phase === 2 && a < 40; a += 0.4) {
            const x = BX + Math.cos(a) * 0.75, z = Math.sin(a) * 0.75;
            rod.position.set(x, 0.25, z); rod.rotation.z = -0.3;
            if (stir(x, z)) mixed();
            await wait(60);
          }
          await until(() => !busy && (phase === 1 || phase === 3), 30000); hint(null);
          await wait(2000);
        }
      };
      try {
        say('붉은색이 어떻게 될지 눌러서 예상해 봐요.');
        await until(() => phase === 1, 3500);
        if (phase === 0) { guess = 'skip'; phase = 1; step(1); lab.choose(''); paint(); lab.show(); }
        hint(null);
        await run();
        await wait(3000);
        start('pp'); phase = 1; step(1); lab.choose(''); paint(); lab.show(); hint(null);
        say('이번에는 붉은 염기성 용액에 묽은 염산을 넣어요.');
        await wait(2000);
        await run();
      } finally { if (phase === 2 && !busy) { rod.position.copy(stirAt()); rod.rotation.z = -0.3; guide(); } }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
