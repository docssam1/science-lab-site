// 6-1 「식물의 구조와 기능」 02 — 잎이 있는 가지와 없는 가지, 봉지 안은 어떻게 다를까요?
// 한쪽 가지의 잎을 쓸어 떼고, 두 가지에 봉지를 씌워 햇빛을 비춘 뒤 봉지 안의 물방울과 남은 물을 비교한다.
import { dragger, onWall, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { open613, onChoose, choice, AGAIN, rod } from './lab-s613-common.js';
import { autoRun } from './auto-run.js';

const PI = Math.PI, BX = [-1.12, 1.12], LEFT = [78, 98];

export async function mountLeafBag(el, opts = {}) {
  const lab = await open613(el, {
    name: 'leafbag', aria: '잎이 있는 가지와 없는 가지에 봉지를 씌우는 증산 실험. 화면의 물체를 끌어요.',
    steps: ['예상', '잎 떼기', '봉지', '햇빛'],
    choices: choice('잎이 있는 가지', '잎이 있는<br>가지') + choice('잎이 없는 가지', '잎이 없는<br>가지') + choice('두 가지 똑같이', '두 가지<br>똑같이'),
    cells: [['a', '잎 있는 가지의 물'], ['b', '잎 없는 가지의 물']],
    buttons: '<button type="button" class="btn" data-act="read" hidden>표에 적기</button>' + AGAIN,
    head: ['가지', '처음 물', '남은 물', '봉지 안'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [B, WA, L] = await Promise.all([import('../tools/textbook-3d/parts-s61-u03.js'), import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-life.js')]);
  const root = stage.root, V = (x, y, z) => new THREE.Vector3(x, y, z);
  deskMat(lab, root, 6.4, 4.2);
  stage.setView({ theta: 0, phi: 1.22, frame: [[-2.15, -0.2, -0.6], [2.15, 3.95, 1.3]] });

  const flat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
  const h100 = 1.05, lvOf = (ml) => ml / 100 * h100;

  // ── 비커, 물, 가지
  const branches = BX.map((x, side) => {
    const g = new THREE.Group(); g.position.x = x; root.add(g);
    WA.beaker(g, 0, 0, 0, { r: 0.56, h: 1.4, spout: false, marks: false });
    const water = P.cyl(g, 0.51, 0.51, 1, L.soft(0x7fc9ee, 0.55), 0, 0.5, 0); water.renderOrder = 2;
    const top = P.cyl(g, 0.51, 0.51, 0.015, L.soft(0x8fd4f5, 0.95), 0, 1, 0); top.renderOrder = 3;
    for (let ml = 70; ml <= 100; ml += 10) rod(THREE, g, [Math.sin(0.55) * 0.575, lvOf(ml) + 0.05, Math.cos(0.55) * 0.575], [Math.sin(1.0) * 0.575, lvOf(ml) + 0.05, Math.cos(1.0) * 0.575], 0.014, P.matte(0x3c5a6e));
    const bark = P.matte(0x8a6a44);
    P.tube(g, [[0, 0.1, 0], [0.02, 1.0, 0], [-0.03, 1.9, 0], [0.01, 2.75, 0]], 0.075, bark);
    const leaves = [];
    for (let i = 0; i < 10; i++) {
      const k = i % 2 ? 1 : -1, y = 1.55 + i * 0.13, z = (i % 3 - 1) * 0.12;
      const end = [k * (0.26 + 0.03 * (i % 3)), y + 0.14, z];
      P.tube(g, [[0, y, 0], [k * 0.12, y + 0.1, z * 0.5], end], 0.022, bark);
      const leaf = new THREE.Group(); leaf.position.set(...end); g.add(leaf);
      B.blade(leaf, 0, 0, 0, i === 9 ? 0.3 : 0.34, ['#4f9636', '#5da23e', '#458a30'][i % 3], { rot: [-0.15, k * 0.25, -k * (i === 9 ? 0.2 : 0.95 + (i % 3) * 0.16)], stalk: false, wid: 1.15 });
      shadows(leaf); leaf.userData = { home: end.slice(), on: true };
      leaves.push(leaf);
    }
    shadows(g);
    return { g, water, top, leaves, side };
  });
  const names = ['잎 있는 가지', '잎 없는 가지'].map((t, i) => { const n = KIT.label(t, { size: 0.25 }); n.position.set(BX[i], -0.12, 1.3); root.add(n); return n; });
  const mlName = branches.map((b) => { const n = KIT.label('100 mL', { size: 0.23 }); n.position.set(BX[b.side], 0.22, 0.72); root.add(n); return n; });

  // ── 비닐봉지
  const bagMat = () => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { op: { value: 0 } },
    vertexShader: 'varying vec3 n; varying vec3 v; void main() { vec4 m = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = -m.xyz; gl_Position = projectionMatrix * m; }',
    fragmentShader: 'uniform float op; varying vec3 n; varying vec3 v; void main() { vec3 N = normalize(n); float f = 1.0 - abs(dot(N, normalize(v))); float g = pow(max(0.0, abs(dot(N, normalize(vec3(-0.5, 0.6, 0.65))))), 14.0); vec3 c = mix(vec3(0.82, 0.91, 0.95), vec3(0.42, 0.62, 0.72), pow(f, 2.0)); c = mix(c, vec3(1.0), g); gl_FragColor = vec4(c, 0.1 + op + 0.62 * pow(f, 2.2) + 0.45 * g); }',
  });
  const bagGeo = (() => {
    const pts = [[0.1, -1.0], [0.2, -0.92], [0.55, -0.68], [0.82, -0.25], [0.86, 0.2], [0.74, 0.62], [0.45, 0.9], [0.01, 0.98]].map(([r, y]) => new THREE.Vector2(r, y));
    const geo = new THREE.LatheGeometry(pts, 28), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i), f = 1 + 0.045 * Math.sin(a * 5 + y * 6) + 0.03 * Math.sin(a * 9 - y * 11);
      p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f);
    }
    geo.computeVertexNormals(); return geo;
  })();
  const BAG_Y = 2.3, PARK = [V(-0.55, 3.55, 0.2), V(0.55, 3.55, 0.2)];
  const bags = [0, 1].map(() => {
    const g = new THREE.Group(); root.add(g);
    const mat = bagMat(), m = new THREE.Mesh(bagGeo, mat); m.userData.noShadow = true; m.renderOrder = 6; g.add(m);
    const tie = P.torus(g, 0.12, 0.035, P.paint(0xd2352b), 0, -0.99, 0); tie.rotation.x = PI / 2;
    const grab = proxy(THREE, g, 1.7, 1.9, 1.2);
    g.userData = { mat, tie, grab, on: -1 };
    return g;
  });
  // 봉지 안쪽에 맺히는 물방울
  const dropMat = new THREE.MeshPhysicalMaterial({ color: 0x3f9fd6, roughness: 0.08, clearcoat: 1, emissive: 0x0b3550 });
  const dropGeo = new THREE.SphereGeometry(1, 14, 10);
  const PROFILE = [[0.55, -0.68], [0.82, -0.25], [0.86, 0.2], [0.74, 0.62], [0.45, 0.9]];
  const radiusAt = (y) => { for (let i = 1; i < PROFILE.length; i++) if (y <= PROFILE[i][1]) { const [r0, y0] = PROFILE[i - 1], [r1, y1] = PROFILE[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return 0.45; };
  const drops = [170, 4].map((n, side) => {
    const im = new THREE.InstancedMesh(dropGeo, dropMat, n), o = new THREE.Object3D();
    let seed = 11 + side * 50;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < n; i++) {
      const a = (rnd() - 0.5) * PI * 1.5, y = -0.62 + rnd() * 1.45, r = radiusAt(y) * 1.03, s = 0.018 + rnd() * rnd() * 0.042;
      o.position.set(Math.sin(a) * r, y, Math.cos(a) * r); o.scale.set(s, s * 1.25, s * 0.7); o.lookAt(0, y, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    }
    im.count = 0; im.renderOrder = 8; im.userData.noShadow = true; im.userData.noFrame = true; im.frustumCulled = false; root.add(im); im.position.set(BX[side], BAG_Y, 0);
    return im;
  });

  // ── 해
  const gSun = new THREE.Group(); root.add(gSun);
  const sun = new THREE.Group(); gSun.add(sun);
  WA.ball(sun, 0, 0, 0, 0.23, 0.23, 0.23, flat(0xffc12e));
  WA.ball(sun, 0, 0, 0, 0.34, 0.34, 0.34, flat(0xffd964, { transparent: true, opacity: 0.32, depthWrite: false }));
  const sunGrab = proxy(THREE, sun, 1.0, 1.0, 0.8);
  const sunAt = (t) => V(-1.6 + 3.2 * t, 3.55 + Math.sin(PI * t) * 0.3, -0.5);
  for (let i = 0; i < 24; i++) { const p = sunAt(i / 23); WA.ball(gSun, p.x, p.y, p.z, 0.022, 0.022, 0.022, flat(0xd9a520)); }
  const sunName = KIT.label('몇 시간 뒤', { size: 0.23 }); sunName.position.set(0, 4.2, -0.5); gSun.add(sunName);
  gSun.traverse((o) => { o.userData.noShadow = true; o.userData.noFrame = true; });

  // ── 진행
  let phase = 'guess', guess = '', busy = false, hours = 0, rec = null;
  const rows = () => [['잎 있는 가지', '100 mL', rec ? '78 mL' : '?', rec ? '물방울이 많아요' : '?'], ['잎 없는 가지', '100 mL', rec ? '98 mL' : '?', rec ? '거의 없어요' : '?']];
  const commit = () => { table(rows()); if (rec) opts.onRecord?.(rows()); };
  const water = () => {
    branches.forEach((b, i) => {
      const ml = 100 - (100 - LEFT[i]) * hours, lv = lvOf(ml);
      b.water.scale.y = lv; b.water.position.y = 0.05 + lv / 2; b.top.position.y = 0.05 + lv;
      const t = `${Math.round(ml)} mL`; KIT.relabel(mlName[i], t, { size: 0.23 }); read(i ? 'b' : 'a', t);
    });
    drops[0].count = Math.round(170 * clamp((hours - 0.1) / 0.9, 0, 1));
    drops[1].count = Math.round(4 * clamp((hours - 0.5) / 0.5, 0, 1));
    bags[0].userData.mat.uniforms.op.value = 0.06 * hours;
    el.dataset.t = hours.toFixed(2);
  };
  const park = (i) => { const g = bags[i]; g.position.copy(PARK[i]); g.scale.setScalar(0.47); g.userData.tie.visible = false; g.userData.on = -1; };
  const showSun = (on) => { gSun.visible = on; };
  const bare = () => branches[1].leaves.every((l) => !l.userData.on);
  const bagHint = () => {
    const i = bags.findIndex((b) => b.userData.on < 0); if (i < 0) return;
    const side = bags.some((b) => b.userData.on === 0) ? 1 : 0;
    hint({ from: () => bags[i], to: () => V(BX[side], BAG_Y, 0), far: 0.8, label: '씌워요' });
  };
  function go(next) {
    phase = next; el.dataset.phase = next;
    lab.showBtn('[data-act="read"]', next === 'read');
    if (next === 'pluck') {
      step(1); tip('오른쪽 가지를 손가락으로 쓸어 잎을 모두 떼요.');
      hint({ from: () => V(BX[1], 3.0, 0.2), to: () => V(BX[1], 1.5, 0.2), far: 0.95, label: '쓸어내려요' });
    } else if (next === 'bag') {
      step(2); bags.forEach((b) => { b.visible = true; }); tip('위의 비닐봉지를 끌어 두 가지에 씌워요.'); bagHint();
    } else if (next === 'sun') {
      step(3); showSun(true); sun.position.copy(sunAt(0)); tip('해를 끌어 몇 시간 동안 햇빛을 비춰요.');
      hint({ from: () => sun, to: () => sunAt(1), far: 0.55, label: '해를 끌어요' });
    } else if (next === 'read') {
      hint(null); tip('두 봉지와 남은 물을 비교하고 「표에 적기」를 눌러요.');
    } else if (next === 'done') {
      tip(`잎에서 물이 빠져나가 봉지에 맺혔어요. 이것이 증산 작용이에요. (내 예상: ${guess})`);
    }
  }
  function pluck(leaf, dir) {
    leaf.userData.on = false;
    const p0 = leaf.position.clone(), n = branches[1].leaves.filter((l) => !l.userData.on).length;
    const p1 = V(((n * 37) % 10) * 0.075 - 0.34 - BX[1], -0.02 + n * 0.006, 0.15 + ((n * 23) % 7) * 0.13);
    p1.x += dir * 0.05;
    lab.tween(0.7, (u) => {
      leaf.position.lerpVectors(p0, p1, u); leaf.position.y = p0.y + (p1.y + 0.05 - p0.y) * u * u + Math.sin(u * PI) * 0.15;
      leaf.rotation.set(-u * PI / 2, 0, Math.sin(u * 6) * 0.6 * (1 - u) + u * ((n * 1.7) % 3 - 1.5));
    });
    if (bare()) { tip('잎을 모두 뗐어요!'); busy = true; lab.tween(0.9, () => {}, () => { busy = false; go('bag'); }); if (reduced()) { busy = false; go('bag'); } }
  }
  function reset() {
    lab.clear(); busy = false; guess = ''; hours = 0; rec = null;
    step(0); hint(null); commit();
    for (const b of branches) for (const l of b.leaves) { l.position.set(...l.userData.home); l.rotation.set(0, 0, 0); l.userData.on = true; }
    bags.forEach((b, i) => { park(i); b.visible = false; });
    showSun(false); water(); phase = 'guess'; el.dataset.phase = phase; lab.showBtn('[data-act="read"]', false);
    tip('봉지를 씌우고 햇빛을 비추면, 어느 가지의 봉지에 물방울이 많이 생길까요?');
  }

  // ── 손으로 끌기
  const pt = V(0, 0, 0);
  const hit = (ray, o) => ray.intersectObject(o).length > 0;
  const zone = proxy(THREE, branches[1].g, 1.9, 2.4, 1.0, 0, 2.3, 0);
  const sweep = (ray) => {
    let dir = 1;
    for (const l of branches[1].leaves) {
      if (!l.userData.on) continue;
      const c = l.localToWorld(V(0, 0, 0)), mid = l.children[0] ? l.children[0].localToWorld(V(0, 0.8, 0)) : c;
      if (ray.ray.distanceSqToSegment(c, mid) < 0.07) { dir = mid.x > BX[1] ? 1 : -1; pluck(l, dir); }
    }
  };
  const sunTo = (t) => {
    hours = clamp(Math.max(hours, t), 0, 1); sun.position.copy(sunAt(hours)); water();
    tip(hours < 0.98 ? '봉지 안을 잘 지켜봐요.' : '몇 시간이 지났어요!');
  };
  const hand = {
    pick: (ray) => {
      if (busy) return null;
      if (phase === 'pluck') return hit(ray, zone) ? { k: 'pluck' } : null;
      if (phase === 'bag') { const i = bags.findIndex((b) => b.userData.on < 0 && hit(ray, b.userData.grab)); return i < 0 ? null : { k: 'bag', i }; }
      if (phase === 'sun') return hit(ray, sunGrab) ? { k: 'sun' } : null;
      return null;
    },
    down: (h, ray) => {
      hint(null);
      if (h.k === 'pluck') sweep(ray);
      if (h.k === 'bag') { const g = bags[h.i]; if (onWall(THREE, ray, 0, pt)) g.position.copy(pt); g.scale.setScalar(0.75); }
      if (h.k === 'sun' && onWall(THREE, ray, -0.5, pt)) h.off = hours - (pt.x + 1.6) / 3.2;
    },
    move: (h, ray) => {
      if (h.k === 'pluck' && phase === 'pluck' && !busy) sweep(ray);
      if (h.k === 'bag' && onWall(THREE, ray, 0, pt)) bags[h.i].position.set(clamp(pt.x, -1.9, 1.9), clamp(pt.y, 0.3, 3.1), 0);
      if (h.k === 'sun' && h.off !== undefined && onWall(THREE, ray, -0.5, pt)) sunTo((pt.x + 1.6) / 3.2 + h.off);
    },
    up: (h) => {
      if (h.k === 'pluck' && phase === 'pluck' && !bare()) {
        tip('남은 잎도 마저 쓸어 떼요.');
        const l = branches[1].leaves.find((q) => q.userData.on);
        hint({ from: () => l, to: () => V(BX[1], 1.3, 0.3), far: 0.8, label: '쓸어내려요' });
      }
      if (h.k === 'bag') {
        const g = bags[h.i], side = [0, 1].find((s) => !bags.some((b) => b.userData.on === s) && Math.abs(g.position.x - BX[s]) < 0.7 && g.position.y > 1.2);
        if (side === undefined) { park(h.i); tip('잎이 달린 곳 위에서 봉지를 놓아요.'); bagHint(); return; }
        busy = true; g.userData.on = side;
        const a = g.position.clone(), s0 = g.scale.x, b = V(BX[side], BAG_Y, 0);
        lab.tween(0.5, (u) => { g.position.lerpVectors(a, b, u); g.scale.setScalar(s0 + (1 - s0) * u); }, () => {
          g.userData.tie.visible = true; busy = false;
          if (bags.every((x) => x.userData.on >= 0)) go('sun');
          else { tip('좋아요! 다른 가지에도 씌워요.'); bagHint(); }
        });
      }
      if (h.k === 'sun') {
        if (hours >= 0.93) { hours = 1; sun.position.copy(sunAt(1)); water(); go('read'); }
        else { tip('해를 오른쪽 끝까지 끌어요.'); hint({ from: () => sun, to: () => sunAt(1), far: 0.55, label: '해를 끌어요' }); }
      }
    },
  };
  dragger(el, lab, hand);

  const start = (v) => { guess = v; go('pluck'); };
  onChoose(lab, el, {
    guess: start, again: reset,
    more: { read: () => { if (phase !== 'read') return; rec = true; commit(); go('done'); } },
  });
  reset();

  // ── 자동 모드: 손으로 하는 것과 같은 함수로 잎을 떼고, 봉지를 옮기고, 해를 민다
  const auto = autoRun(el, {
    say: tip, keep: '[data-guess], [data-act="read"]',
    script: async ({ say, wait, tween, until, click }) => {
      const reach = async (p, s) => { await until(() => phase === p && !busy, 10000); hint(null); if (s) say(s); };
      click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await reach('pluck', '한쪽 가지의 잎을 모두 떼요.');
      for (const l of [...branches[1].leaves].reverse()) {
        if (!l.userData.on) continue;
        pluck(l, l.userData.home[0] > 0 ? 1 : -1);
        await wait(300);
      }
      await reach('bag', '두 가지에 비닐봉지를 씌워요.');
      for (const i of [0, 1]) {
        const g = bags[i];
        if (g.userData.on >= 0) continue;
        const side = bags.some((b) => b.userData.on === 0) ? 1 : 0;
        const a = g.position.clone(), to = V(BX[side], BAG_Y, 0);
        g.scale.setScalar(0.75);
        await tween(1400, (u) => g.position.lerpVectors(a, to, u));
        hand.up({ k: 'bag', i });
        await until(() => g.userData.tie.visible && !busy, 5000);
      }
      await reach('sun', '몇 시간 동안 햇빛을 비춰요.');
      const h0 = hours;
      await tween(6000, (u) => sunTo(h0 + (1 - h0) * u));
      hand.up({ k: 'sun' });
      await reach('read', '두 봉지와 남은 물을 비교해 봐요.');
      await until(() => phase !== 'read', 3500);
      if (phase === 'read') click('[data-act="read"]');
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rec ? rows() : []; }, pause() {}, dispose: lab.dispose };
}
