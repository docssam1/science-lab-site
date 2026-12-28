// 6-1 「지구의 운동」 01 — 회전의자에 앉아 자전 알아보기
// 의자를 시계 반대 방향으로 끌어 돌리며, 위의 창에서 앉은 친구의 눈에 보이는 모습을 관찰한다.
import { dragger, onFloor, proxy, shadows } from './lab-mag-common.js';
import { open613, onChoose, choice, AGAIN, canvasTex } from './lab-s613-common.js';
import { autoRun } from './auto-run.js';

const PI = Math.PI, TAU = PI * 2;

export async function mountChairSpin(el, opts = {}) {
  const lab = await open613(el, {
    name: 'chair', aria: '회전의자를 돌려 앉은 친구에게 보이는 모습을 관찰하는 실험. 의자를 끌어 돌려요.',
    steps: ['예상', '돌리기', '관찰', '하늘'],
    choices: choice('같은 쪽으로 돌아요', '의자와<br>같은 쪽') + choice('반대쪽으로 돌아요', '의자와<br>반대쪽') + choice('가만히 있어요', '가만히<br>있어요'),
    cells: [['turn', '돌린 양']],
    buttons: ['왼쪽에서 오른쪽', '오른쪽에서 왼쪽'].map((t) => `<button type="button" class="btn" data-act="see" data-v="${t}" hidden>${t}</button>`).join('')
      + ['지구의 관측자', '태양과 별', '지구의 자전 방향'].map((t) => `<button type="button" class="btn" data-act="match" data-v="${t}" hidden>${t}</button>`).join('') + AGAIN,
    head: ['실험에서', '실제 하늘에서'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [B, LAND, SKY, WA] = await Promise.all([
    import('../tools/textbook-3d/parts-s61-u03.js'), import('../tools/textbook-3d/parts-land.js'),
    import('../tools/textbook-3d/parts-s61-u04.js'), import('../tools/textbook-3d/parts-water.js'),
  ]);
  const root = stage.root, V = (x, y, z) => new THREE.Vector3(x, y, z);

  // ── 바닥과 화분, 책장
  const floorTex = canvasTex(THREE, 512, 512, (g, w) => {
    g.fillStyle = '#d9b27c'; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#d2a971' : '#ddb884'; g.fillRect(i * w / 9, 0, w / 9 - 2, w); g.fillStyle = '#b98d59'; g.fillRect(i * w / 9, (i * 137) % w, w / 9, 3); }
  });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(2.75, 80), new THREE.MeshStandardMaterial({ map: floorTex.tex, roughness: 0.8 }));
  floor.rotation.x = -PI / 2; floor.position.y = -0.01; floor.userData.noShadow = true; floor.userData.noFrame = true; root.add(floor);

  const pot = new THREE.Group(); root.add(pot); pot.position.set(2.0, 0, 0.1);
  P.lathe(pot, [[0, 0], [0.28, 0], [0.4, 0.55], [0.46, 0.57], [0.46, 0.68], [0.36, 0.68], [0.36, 0.58], [0, 0.58]], P.matte(0xc0582f, { roughness: 0.85 }), 0, 0, 0);
  P.tube(pot, [[0, 0.6, 0], [0.03, 1.0, 0], [-0.02, 1.45, 0]], 0.05, P.matte(B.STEM));
  for (const [y, a, s] of [[0.95, 0, 0.55], [1.05, 140, 0.55], [1.25, 260, 0.5], [1.4, 60, 0.5], [1.5, 200, 0.45]]) B.sprig(pot, [0, y, 0], { a, s });
  shadows(pot);

  const shelf = new THREE.Group(); root.add(shelf); shelf.position.set(-0.1, 0, -2.05);
  const wood = P.matte(0x9a6a3e, { roughness: 0.7 });
  for (const x of [-0.8, 0.8]) P.box(shelf, 0.08, 1.6, 0.46, wood, x, 0.8, 0, 0.02);
  for (const y of [0.04, 0.56, 1.08, 1.58]) P.box(shelf, 1.68, 0.08, 0.46, wood, 0, y, 0, 0.02);
  P.box(shelf, 1.6, 1.55, 0.04, P.matte(0x7b5231), 0, 0.8, -0.22, 0.01);
  const BOOK = [0xd2453a, 0x2f6fb5, 0xe2a531, 0x3f8a55, 0x7a57b0, 0xd76f2c];
  for (let r = 0; r < 3; r++) { let x = -0.72; for (let i = 0; x < 0.62; i++) { const w = 0.1 + ((i * 7 + r * 3) % 4) * 0.025, h = 0.34 + ((i * 5 + r) % 3) * 0.04; P.box(shelf, w, h, 0.3, P.matte(BOOK[(i + r * 2) % 6]), x + w / 2, 0.09 + r * 0.52 + h / 2, 0.02, 0.012); x += w + 0.016; } }
  shadows(shelf);

  // ── 앉은 친구와 회전의자
  const chair = new THREE.Group(); root.add(chair);
  const seat = new THREE.Group(); seat.scale.setScalar(0.66); chair.add(seat);
  SKY.swivel(seat, 0, 0);
  LAND.child(seat, 0, 0, { shirt: 0xe8a32c, hip: [0, 1.15, -0.1], chest: [0, 1.8, -0.12], head: [0, 2.38, -0.06], knees: [[-0.2, 1.12, 0.5], [0.2, 1.12, 0.5]], feet: [[-0.22, 0.5, 0.62], [0.22, 0.5, 0.62]], hands: [[-0.3, 1.25, 0.25], [0.3, 1.25, 0.25]] });
  shadows(chair);
  const grab = proxy(THREE, root, 2.4, 2.0, 2.4, 0, 0.9, 0);
  const way = new THREE.Group(); way.userData.noFrame = true; root.add(way);
  SKY.spinArrow(way, [0, 0, 0], 1.15, 0.04, { from: -40, to: 40, tilt: 0, r: 0.045, color: 0x243184 });
  SKY.spinArrow(way, [0, 0, 0], 1.15, 0.04, { from: 140, to: 220, tilt: 0, r: 0.045, color: 0x243184 });
  way.traverse((o) => { o.userData.noFrame = true; o.userData.noShadow = true; });
  const names = [['화분', 2.0, 1.95, 0.1], ['책장', -0.1, 1.82, -2.05]].map(([t, x, y, z]) => { const n = KIT.label(t, { size: 0.3 }); n.position.set(x, y, z); root.add(n); return n; });

  // ── 앉은 친구의 눈: 둘레 벽은 눈으로 볼 때만 보인다
  const wallTex = canvasTex(THREE, 2048, 384, (g, w, h) => {
    g.fillStyle = '#f3ead6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8dcc0'; for (let i = 0; i < 32; i++) g.fillRect(i * w / 32, 0, w / 64, h);
    g.fillStyle = '#a9835a'; g.fillRect(0, h - 26, w, 26);
    const win = (x) => { g.fillStyle = '#fff'; g.fillRect(x - 8, 52, 176, 176); g.fillStyle = '#9fd0f5'; g.fillRect(x, 60, 160, 160); g.fillStyle = '#fff'; g.fillRect(x + 76, 60, 8, 160); g.fillRect(x, 136, 160, 8); };
    win(250); win(1150);
    g.fillStyle = '#b07a4a'; g.fillRect(700, 90, 150, h - 116); g.fillStyle = '#ffd36a'; g.beginPath(); g.arc(825, 235, 10, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(1640, 120, 58, 0, 7); g.fill(); g.strokeStyle = '#243184'; g.lineWidth = 9; g.stroke(); g.beginPath(); g.moveTo(1640, 120); g.lineTo(1640, 82); g.moveTo(1640, 120); g.lineTo(1668, 132); g.stroke();
  });
  wallTex.tex.wrapS = THREE.RepeatWrapping; wallTex.tex.repeat.x = -1;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 3.0, 96, 1, true), new THREE.MeshBasicMaterial({ map: wallTex.tex, side: THREE.BackSide, toneMapped: false }));
  wall.position.y = 1.5; wall.visible = false; wall.userData.noShadow = true; wall.userData.noFrame = true; root.add(wall);
  const rt = new THREE.WebGLRenderTarget(880, 440, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const eye = new THREE.PerspectiveCamera(58, 2, 0.1, 30);
  const screen = new THREE.Group(); screen.userData.noFrame = true; root.add(screen);
  const frameM = new THREE.Mesh(new THREE.PlaneGeometry(4.72, 2.42), new THREE.MeshBasicMaterial({ color: 0x243184, toneMapped: false }));
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(4.56, 2.28), new THREE.MeshBasicMaterial({ map: rt.texture, toneMapped: false }));
  pane.position.z = 0.012; screen.add(frameM, pane);
  const eyeName = KIT.label('앉은 친구가 보는 모습', { size: 0.27 }); eyeName.position.set(0, 1.5, 0.05); screen.add(eyeName);
  screen.traverse((o) => { o.userData.noFrame = true; o.userData.noShadow = true; });
  screen.position.set(0, 3.55, -2.2);
  stage.setView({ theta: 0, phi: 0.92, frame: [[-2.45, 0, -2.0], [2.45, 5.1, 1.6]] });
  const aimScreen = () => screen.quaternion.copy(stage.camera.quaternion);

  let heading = PI, dirty = 3;
  const drawEye = () => {
    const r = stage.renderer, dir = V(Math.sin(heading), 0, Math.cos(heading));
    eye.position.set(dir.x * 0.12, 1.45, dir.z * 0.12); eye.lookAt(dir.x * 2, 1.1, dir.z * 2);
    const hide = [chair, screen, way, ...names], was = hide.map((o) => o.visible);
    hide.forEach((o) => { o.visible = false; }); wall.visible = true;
    r.setRenderTarget(rt); r.render(stage.scene, eye); r.setRenderTarget(null);
    wall.visible = false; hide.forEach((o, i) => { o.visible = was[i]; });
  };
  lab.frames.add(() => { aimScreen(); if (dirty > 0) { dirty--; drawEye(); } });

  // ── 진행
  let phase = 'guess', guess = '', turned = 0, rec = [], asked = 0;
  // 자동 보기가 짝지어 보여 준 줄(shown)은 아이의 기록으로 넘기지 않는다
  const shown = new Set(); let showing = false;
  const mine = () => rows().map((r, i) => (shown.has(i) ? [r[0], '?'] : r));
  const ROWS = [['앉은 친구', '지구의 관측자'], ['화분과 책장', '태양과 별'], ['친구가 도는 방향', '지구의 자전 방향']];
  const ASK = ['「앉은 친구」는 하늘에서 무엇일까요?', '「화분과 책장」은 하늘에서 무엇일까요?', '「친구가 도는 방향」은 하늘에서 무엇일까요?'];
  const rows = () => ROWS.map((r, i) => [r[0], rec[i] ? r[1] : '?']);
  const setHeading = (v) => { heading = v; chair.rotation.y = v; dirty = Math.max(dirty, 1); el.dataset.turn = (turned / TAU).toFixed(2); };
  const readTurn = () => read('turn', turned >= TAU - 0.02 ? '한 바퀴' : turned < 0.2 ? '?' : turned < PI * 0.75 ? '반의 반 바퀴' : turned < PI * 1.4 ? '반 바퀴' : '거의 한 바퀴');
  const hintSpin = () => hint({ from: () => V(1.15, 0.6, 0.35), to: () => V(0.1, 0.6, -1.15), far: 0.7, label: '의자를 돌려요' });
  function go(next) {
    phase = next; el.dataset.phase = next;
    lab.showBtn('[data-act="see"]', next === 'see'); lab.showBtn('[data-act="match"]', next === 'match');
    way.visible = next === 'spin';
    if (next === 'spin') { step(1); tip('의자를 시계 반대 방향(파란 화살표)으로 한 바퀴 돌려요. 위의 창을 봐요!'); hintSpin(); }
    else if (next === 'see') { step(2); hint(null); tip('위의 창에서 화분과 책장은 어느 쪽으로 지나갔나요?'); }
    else if (next === 'match') { step(3); tip(ASK[asked]); }
    else if (next === 'done') tip(`지구가 서쪽에서 동쪽으로 도니까, 태양은 반대쪽으로 움직여 보여요. (내 예상: ${guess})`);
  }
  function reset() {
    lab.clear(); guess = ''; turned = 0; rec = []; asked = 0; shown.clear();
    step(0); hint(null); table(rows()); setHeading(PI); readTurn(); go('guess');
    tip('의자를 시계 반대 방향으로 돌리면, 앉은 친구에게 화분은 어떻게 보일까요?');
  }

  const turnBy = (d) => {
    turned = Math.min(TAU, turned + d); setHeading(heading + d); readTurn();
    if (phase === 'spin') {
      if (turned >= TAU - 0.02) go('see');
      else tip('잘하고 있어요. 위의 창에서 물건이 어느 쪽으로 가는지 봐요.');
    }
  };
  const pt = V(0, 0, 0);
  const angle = (ray) => (onFloor(THREE, ray, 0.6, pt) ? Math.atan2(pt.x, pt.z) : null);
  dragger(el, lab, {
    pick: (ray) => (phase === 'spin' || phase === 'see' || phase === 'done') && ray.intersectObject(grab).length ? { k: 'spin' } : null,
    down: (h, ray) => { hint(null); h.last = angle(ray); h.back = 0; },
    move: (h, ray) => {
      const a = angle(ray); if (a === null || h.last === null) { h.last = a; return; }
      let d = a - h.last; while (d > PI) d -= TAU; while (d < -PI) d += TAU; h.last = a;
      if (d < 0) { h.back -= d; if (h.back > 0.3 && phase === 'spin') tip('반대예요! 파란 화살표 방향으로 돌려요.'); return; }
      h.back = 0; turnBy(d);
    },
    up: () => { if (phase === 'spin') { tip('한 바퀴가 될 때까지 더 돌려요.'); hintSpin(); } },
  });

  const start = (v) => { guess = v; go('spin'); };
  onChoose(lab, el, {
    guess: start, again: reset,
    more: {
      see: (b) => {
        if (phase !== 'see') return;
        if (b.dataset.v !== '왼쪽에서 오른쪽') { tip('의자를 다시 천천히 돌리며 창을 봐요. 그리고 다시 골라요.'); return; }
        go('match');
        tip(`맞아요, 의자와 반대쪽이에요! ${ASK[0]}`);
      },
      match: (b) => {
        if (phase !== 'match') return;
        if (b.dataset.v !== ROWS[asked][1]) { tip(`다시 생각해요. ${ASK[asked]}`); return; }
        if (showing) shown.add(asked);
        rec[asked] = true; asked++; table(rows()); if (!showing) opts.onRecord?.(mine());
        if (asked === ROWS.length) go('done'); else tip(`좋아요! ${ASK[asked]}`);
      },
    },
  });
  reset();

  // ── 자동 모드: 의자를 손으로 돌리는 것과 같은 함수로 돌린다
  const auto = autoRun(el, {
    say: tip, keep: '[data-guess], [data-act="see"], [data-act="match"]',
    script: async ({ say, wait, tween, until, click }) => {
      click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      hint(null); say('의자를 시계 반대 방향으로 돌려요. 위의 창을 봐요.');
      await wait(1200);
      let last = 0;
      await tween(8000, (k) => { const d = TAU * k - last; last = TAU * k; if (phase === 'spin') turnBy(d); });
      await until(() => phase !== 'see', 3500);
      if (phase === 'see') {
        say('화분과 책장은 왼쪽에서 오른쪽으로 지나갔어요. 의자와 반대쪽이에요.');
        await wait(2500);
        click('[data-act="see"][data-v="왼쪽에서 오른쪽"]');
      }
      // 짝짓기: 아이가 안 고르면 보여 주기만 한다
      while (phase === 'match') {
        const i = asked;
        await until(() => asked !== i, 3500);
        if (asked !== i) continue;
        showing = true;
        try { click(`[data-act="match"][data-v="${ROWS[i][1]}"]`); } finally { showing = false; }
        if (asked === i) break;
        await wait(1500);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());
  return {
    get rows() { return rec.some((v, i) => v && !shown.has(i)) ? mine() : []; },
    pause() {},
    dispose: () => { rt.dispose(); wallTex.tex.dispose(); floorTex.tex.dispose(); lab.dispose(); },
  };
}
