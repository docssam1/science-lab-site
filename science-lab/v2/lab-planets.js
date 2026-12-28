// 4-2 Ⅰ 밤하늘 관찰 「행성의 특징이 드러나게 모형을 만들어 볼까요?」
// 특징이 살아 있는 행성 공을 태양에서 가까운 차례대로 끌어다 놓고, 다 놓으면 실제 크기 비율로 바꾸어 견준다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, proxy, clamp, reduced } from './lab-mag-common.js';
import { addCss, canvasTex, loadTex, TEX, FONT, fontReady, nightSky, globe, mover, smooth, screenXY } from './lab-s4212-common.js';

// r: 차례 놓기 때 크기, size: 지구 지름을 1로 한 크기
const PLANETS = [
  { id: 'mercury', name: '수성', r: 0.25, size: 0.4, feat: '충돌 구덩이가 많아요' },
  { id: 'venus', name: '금성', r: 0.34, size: 0.9, feat: '두꺼운 구름, 노란빛' },
  { id: 'earth', name: '지구', r: 0.36, size: 1, feat: '파란 바다와 흰 구름' },
  { id: 'mars', name: '화성', r: 0.29, size: 0.5, feat: '붉은 흙, 흰 얼음' },
  { id: 'jupiter', name: '목성', r: 0.52, size: 11.2, feat: '줄무늬와 큰 붉은 점' },
  { id: 'saturn', name: '토성', r: 0.34, size: 9.4, feat: '넓은 고리' },
  { id: 'uranus', name: '천왕성', r: 0.4, size: 4.0, feat: '청록색, 흐린 고리' },
  { id: 'neptune', name: '해왕성', r: 0.39, size: 3.9, feat: '짙은 파란색' },
];
// 쟁반에 섞어 놓는 차례
const SHUFFLE = [4, 0, 6, 1, 3, 7, 2, 5];
// 크기 비교에서 지구 반지름
const UNIT = 0.084;

export async function mountPlanets(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'planets', aria: '태양과 빈자리 여덟 개, 섞여 있는 행성 여덟 개. 행성을 끌어 태양에서 가까운 차례대로 놓아요.',
    steps: ['예상하기', '차례 놓기', '크기 보기'],
    choices: '<button type="button" class="btn" data-guess="지구" aria-pressed="false">지구</button><button type="button" class="btn" data-guess="토성" aria-pressed="false">토성</button><button type="button" class="btn" data-guess="목성" aria-pressed="false">목성</button>',
    cells: [['count', '놓은 행성'], ['now', '지금 든 행성'], ['big', '가장 큰 행성']],
    buttons: '<button type="button" class="btn primary" data-act="size" disabled>크기 비교하기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['태양에서', '행성', '특징'],
  });
  if (!lab) return {};
  const { THREE, KIT, stage, read, tip, table, step, hint } = lab;
  const names = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'sun'];
  const [texes] = await Promise.all([Promise.all(names.map((n) => loadTex(THREE, `${TEX}${n}.webp`))), fontReady('12345678')]);
  if (!el.isConnected) return {};
  const tex = Object.fromEntries(names.map((n, i) => [n, texes[i]]));
  nightSky(lab, { stars: 160 });
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);

  // 태양
  const sun = new THREE.Group(); world.add(sun);
  sun.add(globe(THREE, 0.62, tex.sun, { kind: 2 }));
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(THREE, 256, 256, (g) => { const r = g.createRadialGradient(128, 128, 50, 128, 128, 128); r.addColorStop(0, 'rgba(255,190,60,.8)'); r.addColorStop(1, 'rgba(255,170,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false, toneMapped: false }));
  glow.scale.set(2.2, 2.2, 1); glow.userData.noFrame = true; glow.position.z = -0.3; sun.add(glow);
  const sunTag = KIT.label('태양', { size: 0.34 }); sunTag.position.set(0, -0.92, 0.1); sun.add(sunTag);

  // 행성 공
  const ringTex = canvasTex(THREE, 512, 8, (g) => {
    for (let x = 0; x < 512; x++) { const u = x / 512, a = u < 0.3 ? 0.45 : u < 0.68 ? 0.98 : u < 0.74 ? 0.05 : 0.82, k = 0.5 + 0.5 * Math.sin(u * 83) * Math.sin(u * 37 + 1); g.fillStyle = `rgba(${218 + 30 * k},${190 + 36 * k},${140 + 44 * k},${a})`; g.fillRect(x, 0, 1, 8); }
  });
  function ringMesh(inner, outer, map, color, opacity) {
    const geo = new THREE.RingGeometry(inner, outer, 96, 1), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - inner) / (outer - inner), 0.5);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, color, side: THREE.DoubleSide, transparent: true, opacity, depthWrite: false, toneMapped: false }));
    m.userData.noShadow = true; return m;
  }
  const earthMat = new THREE.ShaderMaterial({
    uniforms: { map: { value: await loadTex(THREE, `${TEX}earth.webp`) }, R: { value: PLANETS[2].r } },
    vertexShader: 'varying vec3 q; void main(){ q = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform sampler2D map; uniform float R; varying vec3 q; void main(){ vec3 c = texture2D(map, q.xy / R * 0.495 + 0.5).rgb; gl_FragColor = vec4(pow(c, vec3(0.92)) * 1.05, 1.0); }',
  });
  const balls = PLANETS.map((d, i) => {
    const g = new THREE.Group(); world.add(g);
    const body = new THREE.Group(); g.add(body);
    if (d.id === 'earth') { const m = new THREE.Mesh(new THREE.SphereGeometry(d.r, 64, 48), earthMat); m.userData.noShadow = true; body.add(m); }
    else body.add(globe(THREE, d.r, tex[d.id], { kind: d.id === 'mercury' || d.id === 'mars' ? 0 : 1, sun: [-0.45, 0.42, 0.8], dark: 0.12, gain: 1.04 }));
    if (d.id === 'saturn') { const q = ringMesh(d.r * 1.25, d.r * 2.1, ringTex, 0xffffff, 1); q.rotation.set(-1.18, 0.22, 0); body.add(q); }
    if (d.id === 'uranus') { const q = ringMesh(d.r * 1.45, d.r * 1.52, null, 0xbfe0e4, 0.6); q.rotation.set(-0.25, 1.22, 0); body.add(q); }
    const grab = proxy(THREE, g, 1.05, 1.05, 0.9);
    const tag = KIT.label(d.name, { size: 0.3 }); g.add(tag);
    return { ...d, n: i + 1, g, body, grab, tag, placed: false, home: new THREE.Vector3() };
  });

  // 빈자리(숫자 1~8)와 길
  const slots = PLANETS.map((d, i) => {
    const g = new THREE.Group(); world.add(g);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.47, 48), new THREE.MeshBasicMaterial({ map: canvasTex(THREE, 128, 128, (c) => {
      c.fillStyle = 'rgba(130,160,235,.16)'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill();
      c.setLineDash([10, 8]); c.lineWidth = 3; c.strokeStyle = 'rgba(205,218,255,.85)'; c.stroke();
      c.fillStyle = '#e8eeff'; c.font = FONT(56); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), 64, 68);
    }), transparent: true, depthWrite: false, toneMapped: false }));
    face.position.z = -0.45; face.userData.noShadow = true; g.add(face);
    const next = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.035, 12, 64), new THREE.MeshBasicMaterial({ color: 0xffc94a, toneMapped: false }));
    next.position.z = -0.44; next.visible = false; next.userData.noFrame = true; g.add(next);
    return { g, next, n: i + 1 };
  });
  const dotMat = new THREE.MeshBasicMaterial({ color: 0x9fb2e6, toneMapped: false });
  const dots = Array.from({ length: 70 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), dotMat); m.userData.noFrame = true; world.add(m); return m; });

  let tall = null, guess = null, sizes = false, rows = [], count = 0, held = null;
  const press = () => el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.guess === guess)));
  const sizeBtn = el.querySelector('[data-act="size"]');

  // 견주기 자리
  const SIZE_AT = [[-1.75, 5.35], [-0.6, 5.35], [0.6, 5.35], [1.75, 5.35], [-0.9, 3.45], [-0.62, 1.15], [1.45, 3.45], [1.7, 1.15]];
  function layout() {
    const c = lab.canvas, next = c.clientWidth < c.clientHeight * 0.95;
    if (next === tall) return;
    tall = next; move.clear();
    const dx = tall ? 0 : 0.55;
    const xs = [-1.86, -0.63, 0.63, 1.86];
    slots.forEach((s, i) => s.g.position.set(xs[i % 4] + dx, i < 4 ? 4.75 : 3.3, 0));
    SHUFFLE.forEach((p, k) => balls[p].home.set(xs[k % 4] + dx, k < 4 ? 1.75 : 0.15, 0));
    if (tall) { sun.position.set(-1.8, 6.1, 0); sunTag.position.set(1.0, 0, 0.1); }
    else { sun.position.set(-2.55, 4.75, 0); sunTag.position.set(0, -0.92, 0.1); }
    // 태양 → 1~4 → 5~8 로 이어지는 점 길
    const path = [sun.position, ...slots.slice(0, 4).map((s) => s.g.position), new THREE.Vector3(2.35 + dx, 3.95, 0), new THREE.Vector3(-2.35 + dx, 3.95, 0), ...slots.slice(4).map((s) => s.g.position)];
    const curve = new THREE.CurvePath(); for (let i = 1; i < path.length; i++) curve.add(new THREE.LineCurve3(path[i - 1].clone(), path[i].clone()));
    dots.forEach((m, i) => { curve.getPointAt((i + 0.5) / dots.length, m.position); m.position.z = -0.55; });
    stage.setView({ theta: 0, phi: Math.PI / 2, target: new THREE.Vector3(0, 3, 0), frame: tall ? [[-2.4, -0.7, 0], [2.4, 6.7, 0]] : [[-3.35, -0.7, 0], [2.95, 5.6, 0]] });
    place();
  }
  const slotAt = (i) => slots[i].g.position;
  const shift = () => (tall ? 0 : 0.2);
  function place() {
    sun.visible = !sizes; dots.forEach((m) => { m.visible = !sizes; }); slots.forEach((s) => { s.g.visible = !sizes; });
    for (const b of balls) {
      if (sizes) {
        const [x, y] = SIZE_AT[b.n - 1], r = b.size * UNIT;
        b.g.position.set(x + shift(), y, 0); b.body.scale.setScalar(r / b.r); b.tag.position.set(0, -Math.max(r, 0.08) - 0.32, 0.2);
      } else {
        b.g.position.copy(b.placed ? slotAt(b.n - 1) : b.home); b.body.scale.setScalar(1); b.tag.position.set(0, -0.6, 0.45);
      }
    }
  }
  const nextSlot = () => balls.find((b) => !b.placed);
  function mark() { const n = sizes || !guess ? null : nextSlot()?.n; slots.forEach((s) => { s.next.visible = s.n === n; }); read('count', `${count}/8`); }
  function guide() {
    step(1); el.dataset.state = 'go'; mark();
    tip('태양에서 가까운 차례는 수·금·지·화·목·토·천·해! 1번 자리부터 행성을 끌어다 놓아요.');
    hint({ from: () => balls[0].g, to: () => slots[0].g, label: '행성을 끌어요', far: 0.6 });
  }
  function reset() {
    move.clear(); sizes = false; count = 0; guess = null; press(); rows = []; table(rows); held = null;
    for (const b of balls) b.placed = false;
    sizeBtn.disabled = true; sizeBtn.classList.remove('mg-need'); sizeBtn.textContent = '크기 비교하기';
    place(); mark(); hint(null); step(0); el.dataset.state = 'guess'; read('now', '?'); read('big', '?');
    tip('여덟 행성 가운데 가장 큰 행성은 무엇일까요?');
  }
  function put(b) {
    b.placed = true; count++;
    const from = b.g.position.clone(), to = slotAt(b.n - 1);
    move.add(0.28, (u) => b.g.position.lerpVectors(from, to, smooth(u)));
    rows.push([`${b.n}번째`, b.name, b.feat]); rows.sort((a, c) => parseInt(a[0], 10) - parseInt(c[0], 10)); table(rows); opts.onRecord?.(rows);
    hint(null); mark();
    if (count === 8) {
      step(2); sizeBtn.disabled = false; sizeBtn.classList.add('mg-need'); el.dataset.state = 'ordered';
      tip('여덟 행성을 차례대로 놓았어요! 「크기 비교하기」를 눌러요.');
    } else tip(`${b.n}번째는 ${b.name}! ${b.feat}. 다음 자리도 놓아요.`);
  }
  function compare() {
    const before = balls.map((b) => [b.g.position.clone(), b.body.scale.x]);
    sizes = !sizes; place(); mark(); hint(null);
    const after = balls.map((b) => [b.g.position.clone(), b.body.scale.x]);
    balls.forEach((b, i) => move.add(0.9, (u) => { const k = smooth(u); b.g.position.lerpVectors(before[i][0], after[i][0], k); b.body.scale.setScalar(before[i][1] + (after[i][1] - before[i][1]) * k); }));
    if (sizes) {
      sizeBtn.textContent = '차례 놓은 모습 보기'; sizeBtn.classList.remove('mg-need'); read('big', '목성'); step(3); el.dataset.state = 'size';
      tip(`목성이 가장 커요. 지름이 지구의 약 11배예요.${guess === 'skip' ? '' : guess === '목성' ? ' 내 예상이 맞았어요!' : ` 내 예상은 ${guess}${(guess.charCodeAt(guess.length - 1) - 0xac00) % 28 ? '이었' : '였'}어요.`}`);   // 'skip': 자동 모드에서 예상을 안 누름
    } else { sizeBtn.textContent = '크기 비교하기'; el.dataset.state = 'ordered'; tip('태양에서 가까운 차례: 수·금·지·화·목·토·천·해'); }
  }

  const lift = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      const hits = ray.intersectObjects(balls.map((b) => b.grab));
      if (!hits.length) return null;
      // 겹치면 광선이 가운데에 더 가까이 지나가는 행성
      const c = new THREE.Vector3();
      const b = hits.map((h) => balls.find((x) => x.grab === h.object)).sort((p, q) => ray.ray.distanceToPoint(p.g.getWorldPosition(c)) - ray.ray.distanceToPoint(q.g.getWorldPosition(c)))[0];
      return { b };
    },
    down: (h) => {
      const b = h.b;
      read('now', b.name);
      if (!guess) { tip('먼저 가장 큰 행성을 예상해서 골라요.'); el.querySelectorAll('[data-guess]').forEach((x) => x.classList.add('mg-need')); h.locked = true; return; }
      if (b.placed || sizes) { tip(`${b.name}: ${b.feat}`); h.locked = true; return; }
      move.clear(); place(); held = b; hint(null); tip(`${b.name}: ${b.feat}`);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, 0.7, lift); if (!p) return;
      h.b.g.position.set(clamp(p.x, -3.3, 3.3), clamp(p.y, -0.2, 6), 0.7); h.moved = true;
    },
    up: (h) => {
      if (h.locked) return;
      const b = h.b; held = null;
      const at = b.g.position;
      const near = slots.map((s) => [Math.hypot(at.x - s.g.position.x, at.y - s.g.position.y), s]).sort((a, c) => a[0] - c[0])[0];
      if (h.moved && near[0] < 0.75 && near[1].n === b.n) { put(b); return; }
      const from = at.clone();
      move.add(0.3, (u) => b.g.position.lerpVectors(from, b.home, smooth(u)));
      if (h.moved && near[0] < 0.75) tip(`${near[1].n}번 자리는 ${b.name}의 자리가 아니에요. 수·금·지·화·목·토·천·해를 세어 봐요.`);
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) { guess = b.dataset.guess; press(); el.querySelectorAll('.mg-need').forEach((x) => x.classList.remove('mg-need')); guide(); }
    else if (b.dataset.act === 'size') compare();
    else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => { if (!held && !move.busy()) layout(); move.tick(Math.min(raw ?? dt, 0.1)); };
  layout(); reset();
  // 자동 모드: 처음으로 되돌린 뒤 태양에서 가까운 행성부터 자리에 놓고 「크기 비교하기」를 누른다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      reset();
      say('여덟 행성 가운데 가장 큰 행성은 무엇일까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; press(); guide(); }
      for (const b of balls) {
        hint(null); move.clear(); place();
        const mine = held = { b };   // 옮기는 동안 화면 배치를 고정한다
        try {
          read('now', b.name); say(`${b.name}: ${b.feat}`);
          const from = b.g.position.clone(), over = slotAt(b.n - 1).clone(); over.z = 0.7;
          await tween(1100, (u) => b.g.position.lerpVectors(from, over, u));
          held = null; put(b);
        } finally {
          if (held === mine) { held = null; if (!b.placed) b.g.position.copy(b.home); }
        }
        await wait(1300);
      }
      click(sizeBtn);
      await wait(2500);
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, i) => screenXY(lab, what === 'ball' ? balls[i].g : slots[i].g),
  };
}
