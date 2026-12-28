// 4-2 Ⅰ 밤하늘 관찰 「구슬이 클수록 구덩이는 어떻게 될까요?」
// 밀가루 위에 코코아 가루를 뿌린 상자에, 크기가 다른 구슬을 손가락으로 끌어 같은 높이(파란 선)까지 올려 놓아 떨어뜨린다.
// 생긴 구덩이를 자로 재어 표에 적는다.
import { autoRun } from './auto-run.js';
import { openMagLab, dragger, onWall, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { addCss, canvasTex, mover, smooth, screenXY, FONT } from './lab-s4212-common.js';

const BASE = 0.5, H = 2.35, W = 5.3, D = 2.3;
// 1cm
const CM = 0.32;
const BALLS = [
  { cm: 1, r: 0.16, x: -1.98, color: 0x2f7fd6, wide: 2, deep: '얕아요' },
  { cm: 2, r: 0.32, x: -0.74, color: 0x2f9e6e, wide: 4, deep: '조금 깊어요' },
  { cm: 3, r: 0.48, x: 1.34, color: 0xd9534f, wide: 6, deep: '가장 깊어요' },
];
const RACK_Z = 1.82, RACK_Y = 0.34;

const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export async function mountCrater(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'crater', aria: '코코아 가루를 뿌린 밀가루 상자와 크기가 다른 구슬 세 개. 구슬을 끌어 파란 선까지 올려서 놓아요.',
    steps: ['예상하기', '구슬 놓기', '자로 재기'],
    choices: '<button type="button" class="btn" data-guess="bigger" aria-pressed="false">더 크고 깊어져요</button><button type="button" class="btn" data-guess="same" aria-pressed="false">똑같아요</button><button type="button" class="btn" data-guess="smaller" aria-pressed="false">더 작아져요</button>',
    cells: [['h', '놓는 높이'], ['ball', '구슬 지름'], ['wide', '구덩이 지름']],
    buttons: '<button type="button" class="btn primary" data-act="measure" disabled>자로 재기</button><button type="button" class="btn" data-act="flat">다시 평평하게</button>',
    head: ['구슬 지름', '구덩이 지름', '구덩이 깊이'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s42-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 7.4, 4.3, { z: 0.35, color: 0xcfb58c });

  // 상자
  const wood = P.matte(0xb9874f, { roughness: 0.7 });
  const wall = (w, h, d, x, z) => { const m = new THREE.Mesh(KIT.roundedBoxGeometry(w, h, d, 0.04, 3), wood); m.position.set(x, h / 2, z); world.add(m); return shadows(m); };
  wall(W + 0.3, 0.72, 0.15, 0, -D / 2 - 0.075); wall(W + 0.3, 0.72, 0.15, 0, D / 2 + 0.075);
  wall(0.15, 0.72, D, -W / 2 - 0.075, 0); wall(0.15, 0.72, D, W / 2 + 0.075, 0);

  // 가루 겉면: 위는 코코아, 파이면 하얀 밀가루가 드러난다
  const NX = 210, NZ = 92;
  const geo = new THREE.PlaneGeometry(W, D, NX, NZ); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, cols = new Float32Array(pos.count * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const grain = canvasTex(THREE, 512, 256, (g, w, h) => {
    const im = g.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = 90 + 110 * hash(i, j) + 55 * noise(i / 5, j / 5), k = (j * w + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = v; im.data[k + 3] = 255; }
    g.putImageData(im, 0, 0);
  });
  grain.colorSpace = THREE.NoColorSpace;
  const powder = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.97, bumpMap: grain, bumpScale: 1.4 }));
  powder.receiveShadow = true; world.add(powder);
  const cocoa = new THREE.Color(0x71462a), cocoaD = new THREE.Color(0x5c3821), flour = new THREE.Color(0xf3ead6), col = new THREE.Color();
  let craters = [];
  function sculpt() {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      let y = BASE + 0.035 * (noise(x * 3.1, z * 3.1) - 0.5) + 0.012 * (noise(x * 14, z * 14) - 0.5);
      col.copy(cocoa).lerp(cocoaD, noise(x * 5, z * 5));
      let white = 0;
      for (const c of craters) {
        const dx = x - c.x, dz = z, d = Math.hypot(dx, dz) / c.R, a = Math.atan2(dz, dx), depth = 0.46 * c.R;
        if (d < 1) y -= c.k * depth * (1 - d * d);
        y += c.k * depth * 0.42 * Math.exp(-(((d - 1.08) / 0.17) ** 2));
        const n = noise(a * 9 + c.x * 7, 3.3) * 0.7 + 0.3 * noise(a * 23 + 11, c.x);
        const ray = d < 1.2 ? 1 : clamp((1.25 + 2.1 * n * n * n - d) / 0.5, 0, 1) * (n > 0.36 ? 1 : 0);
        const fleck = noise(x * 16, z * 16);
        white = Math.max(white, c.k * ray * (d < 1.2 ? 0.72 + 0.28 * fleck : 0.35 + 0.65 * fleck));
      }
      col.lerp(flour, clamp(white, 0, 1));
      pos.setY(i, y); cols[i * 3] = col.r; cols[i * 3 + 1] = col.g; cols[i * 3 + 2] = col.b;
    }
    pos.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.computeVertexNormals();
  }
  sculpt();

  // 튀는 가루
  const N = 150, dust = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 8, 6), new THREE.MeshStandardMaterial({ color: 0xf6efdd, roughness: 1 }), N);
  dust.userData.noFrame = true; dust.userData.noShadow = true; dust.visible = false; dust.frustumCulled = false; world.add(dust);
  const bits = Array.from({ length: N }, () => ({ a: 0, v: 0, up: 0, s: 1 })), dm = new THREE.Matrix4(), dq = new THREE.Quaternion(), dp = new THREE.Vector3(), ds = new THREE.Vector3();
  function burst(x, R) {
    if (reduced()) return;
    dust.visible = true;
    for (const b of bits) { b.a = Math.random() * Math.PI * 2; b.v = (0.5 + Math.random()) * (0.7 + R); b.up = 1.2 + Math.random() * (1.2 + 1.6 * R); b.s = 0.5 + Math.random() * 1.2; }
    move.add(0.8, (u) => {
      const t = u * 0.8;
      bits.forEach((b, i) => {
        const r = R * 0.45 + b.v * t, y = BASE + 0.05 + b.up * t - 4.2 * t * t;
        dp.set(clamp(x + Math.cos(b.a) * r, -W / 2, W / 2), Math.max(BASE, y), clamp(Math.sin(b.a) * r, -D / 2, D / 2));
        ds.setScalar(y < BASE ? Math.max(0, b.s * (1 - (u - 0.6) * 2.5)) : b.s);
        dust.setMatrixAt(i, dm.compose(dp, dq, ds));
      });
      dust.instanceMatrix.needsUpdate = true;
    }, () => { dust.visible = false; });
  }

  // 구슬과 받침
  const rack = new THREE.Mesh(KIT.roundedBoxGeometry(4.6, RACK_Y - 0.04, 0.62, 0.06, 3), P.matte(0xead9b8));
  rack.position.set(-0.28, (RACK_Y - 0.04) / 2, RACK_Z); world.add(shadows(rack));
  const balls = BALLS.map((b, i) => {
    const g = new THREE.Group(); world.add(g);
    const skin = canvasTex(THREE, 256, 128, (c, w, h) => {
      c.fillStyle = `#${b.color.toString(16).padStart(6, '0')}`; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 5; k++) { c.strokeStyle = k % 2 ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.35)'; c.lineWidth = 5 + k * 2; c.beginPath(); for (let x = 0; x <= w; x += 8) c.lineTo(x, h * (0.2 + 0.15 * k) + Math.sin((x / w) * Math.PI * 4 + k * 1.7) * 14); c.stroke(); }
    });
    const m = new THREE.Mesh(new THREE.SphereGeometry(b.r, 48, 32), new THREE.MeshPhysicalMaterial({ map: skin, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }));
    m.rotation.set(0.4, 0.7, 0.3); m.castShadow = true; g.add(m);
    proxy(THREE, g, Math.max(0.8, b.r * 2.4), Math.max(0.8, b.r * 2.4), Math.max(0.8, b.r * 2.4));
    const home = new THREE.Vector3(b.x, RACK_Y + b.r - 0.05, RACK_Z);
    g.position.copy(home);
    const tag = KIT.label(`${b.cm} cm`, { size: 0.3 }); tag.position.set(b.x, 0.08, RACK_Z + 0.58); world.add(tag);
    return { ...b, i, g, home, state: 'rack' };
  });

  // 놓는 높이: 기둥과 파란 선
  const post = P.cyl(world, 0.07, 0.07, H + 0.3, P.paint(0x8c96a8), -W / 2 - 0.34, (H + 0.3) / 2, 0, 24); shadows(post);
  P.cyl(world, 0.22, 0.26, 0.1, P.paint(0x6c7688), -W / 2 - 0.34, 0.05, 0, 32);
  const lineMat = new THREE.MeshBasicMaterial({ color: 0x2b6be4, toneMapped: false });
  for (let x = -W / 2 - 0.3; x < W / 2 - 0.1; x += 0.24) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 10), lineMat); s.rotation.z = Math.PI / 2; s.position.set(x, H, 0); world.add(s); }
  const lineTag = KIT.label('파란 선에서 놓아요', { size: 0.3, color: '#1f55b8' }); lineTag.position.set(0.35, H + 0.34, 0); world.add(lineTag);

  // 자
  const ruler = new THREE.Group(); ruler.visible = false; world.add(ruler);
  const rulerTex = canvasTex(THREE, 1024, 128, (g, w, h) => {
    g.fillStyle = '#ffd44d'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b2340';
    const step = w / 7, x0 = step * 0.3;
    for (let i = 0; i <= 12; i++) { const x = x0 + (i * step) / 2; g.fillRect(x - 3, 0, 6, i % 2 ? 26 : 46); if (i % 2 === 0) { g.font = FONT(52); g.textAlign = 'center'; g.fillText(String(i / 2), x, 108); } }
  });
  const rulerBar = new THREE.Mesh(new THREE.BoxGeometry(CM * 7, 0.05, 0.36), [null, null, null, null, null, null].map((_, i) => (i === 2 ? new THREE.MeshBasicMaterial({ map: rulerTex, toneMapped: false }) : P.matte(0xd9ad2e))));
  rulerBar.position.x = CM * 3.5 - CM * 0.3; ruler.add(rulerBar);
  const ends = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.34, 0.035), new THREE.MeshBasicMaterial({ color: 0xc2452d, toneMapped: false })); ruler.add(m); return m; });
  let wideTag = null;

  let guess = null, pending = null, rows = [], done = new Map();
  const press = () => el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.guess === guess)));
  const measureBtn = el.querySelector('[data-act="measure"]');
  function hideRuler() { ruler.visible = false; if (wideTag) { wideTag.removeFromParent(); wideTag = null; } }
  function nextHint() {
    const b = balls.find((x) => x.state === 'rack' && !done.has(x.cm)) || balls.find((x) => x.state === 'rack');
    if (b) hint({ from: () => b.g, to: () => new THREE.Vector3(b.x, H, 0), label: '구슬을 끌어 올려요', far: 0.9 }); else hint(null);
  }
  function flat() {
    move.clear(); dust.visible = false; craters = []; sculpt(); hideRuler(); pending = null; measureBtn.disabled = true; measureBtn.classList.remove('mg-need');
    for (const b of balls) { b.state = 'rack'; b.g.position.copy(b.home); }
    read('ball', '?'); read('wide', '?');
  }
  function start() {
    step(1); el.dataset.state = 'go'; tip('구슬 하나를 손가락으로 잡고 파란 선까지 끌어 올려서 놓아요.'); nextHint();
  }
  function finish() {
    const hit = guess === 'bigger';
    tip(`구슬이 클수록 구덩이가 크고 깊어요.${guess === 'skip' ? '' : hit ? ' 내 예상이 맞았어요!' : ' 예상과 달랐네요!'}`); el.dataset.state = 'all'; hint(null); step(3);   // 'skip': 자동 모드에서 예상을 안 누름
  }
  function measure() {
    const b = pending; if (!b) return;
    pending = null; measureBtn.disabled = true; measureBtn.classList.remove('mg-need'); hint(null); hideRuler();
    const R = (b.wide * CM) / 2, y = BASE + 0.46 * R * 0.42 + 0.06;
    ruler.visible = true; ruler.position.set(b.x - R, y, 0.02);
    ends[0].position.set(0, 0.12, -0.2); ends[1].position.set(2 * R, 0.12, -0.2);
    move.add(0.5, (u) => { ruler.position.y = y + (1 - smooth(u)) * 0.8; }, () => {
      wideTag = KIT.label(`${b.wide} cm`, { size: 0.36, color: '#a02f1c' }); wideTag.position.set(b.x, y + 0.62, 0); world.add(wideTag);
      read('wide', `${b.wide} cm`);
      done.set(b.cm, [`${b.cm} cm`, `${b.wide} cm`, b.deep]);
      rows = [...done.keys()].sort().map((k) => done.get(k)); table(rows); opts.onRecord?.(rows);
      el.dataset.state = 'measured';
      if (done.size === 3) finish();
      else { step(1); tip(`지름 ${b.cm} cm 구슬의 구덩이는 ${b.wide} cm예요. 다른 크기 구슬도 떨어뜨려 비교해요.`); if (balls.some((x) => x.state === 'rack' && !done.has(x.cm))) nextHint(); }
    });
  }
  function fall(b) {
    b.state = 'falling'; hint(null); hideRuler(); el.dataset.state = 'falling';
    const R = (b.wide * CM) / 2, from = b.g.position.clone(), bottom = BASE - 0.46 * R + b.r * 0.72;
    tip('떨어져요!');
    move.add(0.25, (u) => { const k = smooth(u); b.g.position.set(from.x + (b.x - from.x) * k, from.y + (H - from.y) * k, 0); }, () => {
      move.add(0.55, (u) => { b.g.position.y = H - (H - BASE - b.r * 0.6) * u * u; }, () => {
        const c = { x: b.x, R, k: 0 }; craters.push(c); burst(b.x, R);
        move.add(0.22, (u) => { c.k = smooth(u); sculpt(); b.g.position.y = BASE + b.r * 0.6 + (bottom - BASE - b.r * 0.6) * u; }, () => {
          move.add(0.45, () => {}, () => {
            // 잴 수 있게 구슬은 집어낸다
            const y0 = b.g.position.y;
            move.add(0.45, (u) => { const k = smooth(u); b.g.position.set(b.x + (b.home.x - b.x) * k, y0 + (b.home.y - y0) * k + Math.sin(Math.PI * k) * 1.1, b.home.z * k); }, () => {
              b.state = 'used'; pending = b; measureBtn.disabled = false; measureBtn.classList.add('mg-need'); step(2); read('wide', '?');
              tip('하얀 가루가 사방으로 튀고 구덩이가 생겼어요. 「자로 재기」를 눌러요.'); el.dataset.state = 'landed';
            });
          });
        });
      });
    });
  }

  const at = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => { const b = balls.find((x) => x.state !== 'falling' && ray.intersectObject(x.g, true).length); return b ? { b } : null; },
    down: (h) => {
      if (!guess) { tip('먼저 예상을 하나 골라요.'); el.querySelectorAll('[data-guess]').forEach((b) => b.classList.add('mg-need')); h.locked = true; return; }
      if (balls.some((x) => x.state === 'falling')) { h.locked = true; return; }
      if (pending) { tip('먼저 「자로 재기」를 눌러 구덩이를 재요.'); h.locked = true; return; }
      if (h.b.state === 'used') { tip('「다시 평평하게」를 누르면 이 구슬을 다시 떨어뜨릴 수 있어요.'); h.locked = true; return; }
      hint(null); hideRuler(); h.b.state = 'held'; read('ball', `${h.b.cm} cm`); read('wide', '?');
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, 0, at); if (!p) return;
      h.b.g.position.set(clamp(p.x, -W / 2 + h.b.r, W / 2 - h.b.r), clamp(p.y, BASE + h.b.r, H + 0.45), 0);
      const ok = h.b.g.position.y >= H - 0.3;
      lineMat.color.setHex(ok ? 0xf0a020 : 0x2b6be4);
      tip(ok ? '좋아요! 여기서 손을 떼요.' : '파란 선까지 더 올려요.');
    },
    up: (h) => {
      if (h.locked || h.b.state !== 'held') return;
      lineMat.color.setHex(0x2b6be4);
      if (h.b.g.position.y >= H - 0.3) fall(h.b);
      else {
        const from = h.b.g.position.clone(); h.b.state = 'back';
        move.add(0.35, (u) => h.b.g.position.lerpVectors(from, h.b.home, smooth(u)), () => { h.b.state = 'rack'; nextHint(); });
        tip('높이가 같아야 비교할 수 있어요. 파란 선까지 올려서 놓아요.'); read('ball', '?');
      }
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) { guess = b.dataset.guess; press(); el.querySelectorAll('.mg-need').forEach((x) => x.classList.remove('mg-need')); start(); }
    else if (b.dataset.act === 'measure') measure();
    else if (b.dataset.act === 'flat') { flat(); if (guess) { start(); if (done.size === 3) finish(); } }
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => move.tick(Math.min(raw ?? dt, 0.1));
  stage.setView({ theta: 0, phi: 0.74, frame: [[-3.05, 0, -1.3], [2.8, H + 0.45, 2.45]] });
  read('h', '파란 선'); el.dataset.state = 'guess';
  tip('구슬이 클수록 떨어진 자리의 구덩이는 어떻게 될까요?');
  // 자동 모드: 처음으로 되돌린 뒤 작은 구슬부터 파란 선까지 올려 놓고, 구덩이를 재어 적는다.
  const runner = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      flat(); lineMat.color.setHex(0x2b6be4); done.clear(); rows = []; table(rows);
      guess = null; press(); step(0); hint(null); el.dataset.state = 'guess';
      say('구슬이 클수록 구덩이는 어떻게 될까요? 눌러서 예상해요.');
      await until(() => guess, 3500);
      if (!guess) { guess = 'skip'; press(); start(); }
      for (const b of balls) {
        hint(null); hideRuler();
        b.state = 'auto';
        try {
          read('ball', `${b.cm} cm`); read('wide', '?');
          say(`지름 ${b.cm} cm 구슬을 파란 선까지 올려요.`);
          const from = b.g.position.clone(), top = new THREE.Vector3(b.x, H, 0);
          await tween(1600, (u) => b.g.position.lerpVectors(from, top, u));
          lineMat.color.setHex(0xf0a020);
          await wait(500);
          lineMat.color.setHex(0x2b6be4); fall(b);
        } finally {
          if (b.state === 'auto') { b.state = 'rack'; b.g.position.copy(b.home); lineMat.color.setHex(0x2b6be4); }
        }
        await until(() => pending === b, 6e5);
        await wait(1400);
        click(measureBtn);
        await until(() => done.has(b.cm), 6e5);
        await wait(2200);
      }
    },
  });
  stage._cleanups.push(() => runner.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, i = 0) => screenXY(lab, what === 'ball' ? balls[i].g : new THREE.Vector3(balls[i].x, H, 0)),
  };
}
