// 5-2 1단원 「크기가 비슷한 소금과 모래는 어떻게 나눌까요?」 — 물을 붓고 유리 막대로 저어 소금만 녹인 뒤,
// 거름종이를 낀 깔때기에 걸러 모래와 소금물로 나눈다.
import { open521, dragger, onFloor, onWall, shadows, proxy, deskMat, clamp, choice, onChoose, plate, need, AGAIN, rnd } from './lab-s521-common.js';
import { autoRun } from './auto-run.js';

const MX = -1.7, FX = 1.4, FY = 2.55, CUP = [-0.2, 3.0], ROD = [0.4, 3.05], ROD_REST = [ROD[0], ROD[1]], STIR = 9, R = 0.95;
const WATER = 0x8fd0ee;

export async function mountSaltFilter(el, opts = {}) {
  const lab = await open521(el, {
    name: 'salt-filter', aria: '소금과 모래가 든 비커, 물컵, 유리 막대, 거름종이를 낀 깔때기. 물을 붓고 저은 뒤 걸러요.',
    steps: ['예상하기', '녹이기', '거르기'],
    choices: choice('salt', '소금') + choice('sand', '모래') + choice('both', '소금과 모래'),
    cells: [['paper', '거름종이 위'], ['below', '아래 비커']],
    buttons: AGAIN,
    head: ['언제', '본 것'],
  });
  if (!lab) return {};
  const { THREE, P, stage, world, read, tip, table, step, hint } = lab;
  const [S, K, W] = await Promise.all([import('../tools/textbook-3d/parts-s52-u01.js'), import('../tools/textbook-3d/parts-gas.js'), import('../tools/textbook-3d/parts-water.js')]);
  if (!el.isConnected) return {};
  deskMat(lab, world, 6.8, 6.4, { z: 0.9, color: 0xe9ddc2 });
  const cyl = (parent, r, color, opacity, order) => { const m = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 48), lab.clearMat(color, opacity)), order); parent.add(m); return m; };
  const fill = (m, y0, h) => { m.visible = h > 0.008; m.scale.y = Math.max(h, 0.001); m.position.y = y0 + h / 2; };

  // 받는 비커와 깔때기
  const stand = K.stand(world, FX, -1.75, { h: 4.6, ringY: FY + 0.66, rx: 1.75, rr: 0.66 });
  stand.rotation.y = -Math.PI / 2; stand.children[0].material = P.paint(0xaab4ae);
  const low = new THREE.Group(); low.position.x = FX; world.add(low);
  W.beaker(low, 0, 0, 0, { r: R, h: 2.0, spout: false });
  const lowWater = cyl(low, R - 0.06, WATER, 0.62, 2);
  plate(lab, low, '아래 비커', 1.8, 0.52, { x: 0, y: 0.3, z: 1.28, rx: -0.35 });
  const funnel = K.funnel(world, FX, FY, 0);
  S.paper(funnel, { top: 1.14 });
  const funnelWater = lab.still(new THREE.Mesh(new THREE.ConeGeometry(1, 1, 48, 1, true), lab.clearMat(0xb6cdb8, 0.72, { side: THREE.DoubleSide })), 4); funnelWater.rotation.x = Math.PI; funnel.add(funnelWater);
  const kept = new THREE.Group(); funnel.add(kept);
  // 모래 알갱이(바닥 색과 잘 구별되는 갈색)
  const SAND = [0xb9854a, 0xa8753c, 0xc99a5c, 0x94662f, 0xd3a96a], grain = new THREE.IcosahedronGeometry(1, 1), grainMat = P.matte(0xffffff);
  const sands = (parent, n, at, r) => {
    const m = new THREE.InstancedMesh(grain, grainMat, n), o = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < n; i++) { const k = r * (0.75 + 0.5 * rnd(i + n)); o.position.set(...at(i)); o.scale.set(k * 1.1, k * 0.85, k); o.rotation.set(rnd(i), rnd(i + 1) * 6, rnd(i + 2)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(SAND[Math.floor(rnd(i * 3 + 1) * SAND.length)])); }
    m.userData.noFrame = true; m.frustumCulled = false; parent.add(m); return m;
  };
  sands(kept, 420, (i) => { const a = i * 2.39996, f = Math.sqrt((i + 0.5) / 420), rr = f * 0.66; return [rr * Math.cos(a), 0.2 + rr * 0.95 + 0.14 * rnd(i), rr * Math.sin(a)]; }, 0.06);
  const dripper = lab.still(W.drop(world, FX, 1.6, 0, 0.07), 6);

  // 섞인 것이 든 비커
  const mix = new THREE.Group(); world.add(mix);
  W.beaker(mix, 0, 0, 0, { r: R, h: 1.9 });
  const mixWater = cyl(mix, R - 0.06, WATER, 0.55, 2);
  const sand = new THREE.Group(); mix.add(sand);
  P.lathe(sand, [[0, 0], [0.82, 0], [0.68, 0.2], [0.36, 0.46], [0, 0.56]], P.matte(0xa8753c), 0, 0.06, 0, 40);
  sands(sand, 900, (i) => { const a = i * 2.39996, f = Math.sqrt((i + 0.5) / 900), rr = f * 0.84; return [rr * Math.cos(a), 0.11 + 0.58 * (1 - (rr / 0.88) ** 1.6), rr * Math.sin(a)]; }, 0.055);
  const SALT = 190, salt = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), P.paint(0xffffff, { roughness: 0.3 }), SALT);
  salt.userData.noFrame = true; salt.frustumCulled = false; sand.add(salt);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const saltDraw = (left) => {
    for (let i = 0; i < SALT; i++) {
      const a = i * 2.39996 + 1, f = Math.sqrt((i + 0.5) / SALT), rr = f * 0.74, s = 0.1 * (0.8 + 0.5 * rnd(i)) * left;
      pos.set(rr * Math.cos(a), 0.19 + 0.58 * (1 - (rr / 0.88) ** 1.6) + 0.04 * rnd(i + 2), rr * Math.sin(a)); e.set(rnd(i), rnd(i + 1) * 3, rnd(i + 3));
      salt.setMatrixAt(i, m4.compose(pos, q.setFromEuler(e), sc.set(s, s, s)));
    }
    salt.instanceMatrix.needsUpdate = true; salt.visible = left > 0.02;
  };
  const mixSign = plate(lab, mix, '소금 + 모래', 1.9, 0.52, { x: 0, y: 0.3, z: 1.28, rx: -0.35 });
  const mixGrab = proxy(THREE, mix, 2.3, 2.6, 2.3, 0, 1.1, 0);
  // 기울인 비커 속 물(윗면은 수평)
  const tilted = lab.still(new THREE.Mesh(new THREE.BufferGeometry(), lab.clearMat(0xa9c6b0, 0.7, { side: THREE.DoubleSide })), 2); world.add(tilted); tilted.visible = false;
  const tiltDraw = (bx, by, ang, level) => {
    const g = new THREE.CylinderGeometry(R - 0.07, R - 0.07, 1.8, 40, 36); g.translate(0, 0.95, 0); g.rotateZ(ang); g.translate(bx, by, 0);
    const a = g.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > level) a.setY(i, level);
    tilted.geometry.dispose(); tilted.geometry = g;
  };
  const stream = lab.still(new THREE.Mesh(new THREE.BufferGeometry(), lab.clearMat(0xa9c6b0, 0.85)), 5); world.add(stream); stream.visible = false;

  // 물컵과 유리 막대
  const cup = new THREE.Group(); world.add(cup);
  W.beaker(cup, 0, 0, 0, { r: 0.62, h: 1.35, marks: false });
  const cupWater = cyl(cup, 0.56, WATER, 0.62, 2);
  plate(lab, cup, '물', 0.8, 0.52, { x: 0, y: 0.38, z: 0.82, rx: -0.3 });
  const cupGrab = proxy(THREE, cup, 1.7, 1.9, 1.7, 0, 0.8, 0);
  const rod = new THREE.Group(); world.add(rod);
  const rodBody = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 2.6, 20), lab.clearMat(0x7fb6cf, 0.8)); rodBody.position.y = 1.3; rod.add(rodBody);
  for (const y of [0.0, 2.6]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.078, 16, 12), lab.clearMat(0x7fb6cf, 0.85)); b.position.y = y; rod.add(b); }
  lab.still(rodBody);
  const rodGrab = proxy(THREE, rod, 0.8, 3.0, 0.8, 0, 1.3, 0);
  const pourLine = lab.still(new THREE.Mesh(new THREE.BufferGeometry(), lab.clearMat(WATER, 0.85)), 5); world.add(pourLine); pourLine.visible = false;
  const tube = (mesh, a, b, c, r) => { mesh.geometry.dispose(); mesh.geometry = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, b, c), 24, r, 10, false); mesh.visible = true; };
  shadows(low); shadows(sand); shadows(kept);

  let guess = null, phase = 'guess', stirred = 0, wet = 0, rows = [], spin = 0;
  const report = () => { lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const rodRest = () => { rod.position.set(ROD_REST[0], 0.1, ROD_REST[1]); rod.rotation.set(0, 0, -Math.PI / 2 + 0.03); };
  const rodIn = (x, z) => { rod.position.set(MX + x, 0.2, z); rod.rotation.set(z * 0.55, 0, -x * 0.55 - 0.08); };
  const guide = () => {
    need(el, null);
    if (phase === 'water') hint({ from: () => cup.localToWorld(new THREE.Vector3(0, 1.35, 0)), to: () => new THREE.Vector3(MX, 2.2, 0), label: '비커에 부어요', far: 0.85 });
    else if (phase === 'stir' && !stirred) hint({ from: () => rod.localToWorld(new THREE.Vector3(0, 1.8, 0)).add(new THREE.Vector3(0, 0.75, 0)), to: () => new THREE.Vector3(MX, 2.0, 0), label: '막대를 끌어 저어요', far: 0.85 });
    else if (phase === 'pour') hint({ from: () => mix.localToWorld(new THREE.Vector3(0, 1.2, 0.4)), to: () => new THREE.Vector3(FX, FY + 1.6, 0), label: '깔때기에 부어요', far: 0.85 });
    else hint(null);
  };
  function pourWater() {
    phase = 'busy'; hint(null);
    const from = cup.position.clone(), to = new THREE.Vector3(MX - 1.3, 2.6, 0);
    lab.tween(0.5, (u) => { cup.position.lerpVectors(from, to, u); cup.rotation.z = -1.25 * u; }, () => {
      const lip = cup.localToWorld(new THREE.Vector3(0.66, 1.36, 0));
      tube(pourLine, lip, new THREE.Vector3(lip.x + 0.35, lip.y, 0), new THREE.Vector3(lip.x + 0.55, 0.5, 0), 0.07);
      lab.tween(1.3, (u) => { fill(mixWater, 0.05, 1.25 * u); fill(cupWater, 0.05, 0.95 * (1 - u)); }, () => {
        pourLine.visible = false;
        const back = cup.position.clone(), home = new THREE.Vector3(CUP[0], 0, CUP[1]);
        lab.tween(0.5, (u) => { cup.position.lerpVectors(back, home, u); cup.rotation.z = -1.25 * (1 - u); }, () => {
          phase = 'stir'; lab.state('stir'); tip('이제 유리 막대를 비커에 넣고 빙글빙글 저어요. 하얀 소금이 어떻게 되는지 봐요.'); guide();
        });
      });
    });
  }
  function dissolved() {
    phase = 'busy'; hint(null); saltDraw(0); mixSign.userData.say('소금물 + 모래');
    rows = [['물을 붓고 저으면', '소금은 녹고 모래는 그대로예요']]; report();
    tip('소금은 물에 녹아 안 보이고, 모래는 녹지 않고 남았어요.');
    const from = rod.position.clone(), rz = rod.rotation.z, rx = rod.rotation.x;
    lab.tween(0.5, (u) => { rod.position.lerpVectors(from, new THREE.Vector3(MX, 2.3, 0), u); }, () => {
      const a = rod.position.clone();
      lab.tween(0.7, (u) => { rod.position.lerpVectors(a, new THREE.Vector3(ROD_REST[0], 0.1, ROD_REST[1]), u); rod.position.y += Math.sin(Math.PI * u) * 1.2; rod.rotation.set(rx * (1 - u), 0, rz + (-Math.PI / 2 + 0.03 - rz) * u); }, () => {
        phase = 'pour'; step(2); lab.state('pour'); tip('비커를 끌어 거름종이를 낀 깔때기에 부어요.'); guide();
      });
    });
  }
  function pourMix() {
    phase = 'busy'; hint(null); mixSign.visible = false;
    const from = mix.position.clone(), to = new THREE.Vector3(-0.9, 4.35, 0), A = 1.33;
    mixWater.visible = false; tilted.visible = true;
    lab.tween(0.9, (u) => {
      mix.position.lerpVectors(from, to, u); mix.rotation.z = -A * u;
      const lip = mix.localToWorld(new THREE.Vector3(R, 1.9, 0));
      tiltDraw(mix.position.x, mix.position.y, -A * u, Math.min(lip.y - 0.08, mix.position.y + 1.25 - 0.5 * u));
      sand.position.set(0.3 * u, 0.55 * u, 0);
    }, () => {
      const lip = mix.localToWorld(new THREE.Vector3(R, 1.9, 0));
      tip('모래는 거름종이에 남고, 소금물은 아래로 빠져요. 지켜봐요.');
      lab.tween(5, (u) => {
        const pouring = u < 0.62;
        if (pouring) { tube(stream, lip, new THREE.Vector3(lip.x + 0.3, lip.y - 0.05, 0), new THREE.Vector3(FX - 0.12, FY + 0.55, 0), 0.07); tiltDraw(mix.position.x, mix.position.y, -A, lip.y - 0.1 - 1.1 * (u / 0.62)); }
        else { stream.visible = false; tilted.visible = false; }
        const gone = clamp(u / 0.62, 0, 1);
        sand.scale.setScalar(Math.max(0.01, 1 - gone)); sand.visible = gone < 0.98;
        kept.scale.set(clamp(gone * 1.4, 0.01, 1), clamp(gone, 0.01, 1), clamp(gone * 1.4, 0.01, 1)); kept.visible = gone > 0.05;
        const inF = Math.max(0, Math.min(1, u / 0.25) - Math.max(0, (u - 0.62) / 0.34));
        const h = 0.95 * inF; funnelWater.visible = h > 0.05; funnelWater.scale.set(0.1 + h * 0.8, h, 0.1 + h * 0.8); funnelWater.position.y = 0.1 + h / 2;
        wet = clamp((u - 0.08) / 0.88, 0, 1); fill(lowWater, 0.05, 1.15 * wet);
        dripper.visible = u > 0.08 && u < 0.97;
      }, () => {
        dripper.visible = false; funnelWater.visible = false; stream.visible = false; tilted.visible = false;
        const a = mix.position.clone(), home = new THREE.Vector3(MX, 0, 0);
        lab.tween(0.8, (u) => { mix.position.lerpVectors(a, home, u); mix.rotation.z = -A * (1 - u); }, () => {
          mixSign.visible = true; mixSign.userData.say('빈 비커');
          phase = 'done'; lab.state('done'); step(3); read('paper', '모래'); read('below', '소금물');
          rows = [...rows, ['거름종이에 거르면', '모래는 남고 소금물이 빠져나가요']]; report();
          tip(`녹지 않은 모래는 거름종이에 남고, 물에 녹은 소금은 물과 함께 빠져나가요. ${guess === 'sand' ? '예상이 맞았어요!' : '거름종이 위에 남는 것은 모래예요.'}`);
        });
      });
    });
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; stirred = 0; wet = 0; spin = 0; rows = [];
    mix.position.set(MX, 0, 0); mix.rotation.set(0, 0, 0); sand.position.set(0, 0, 0); sand.scale.setScalar(1); sand.visible = true; sand.rotation.y = 0;
    saltDraw(1); mixSign.visible = true; mixSign.userData.say('소금 + 모래');
    cup.position.set(CUP[0], 0, CUP[1]); cup.rotation.set(0, 0, 0); fill(cupWater, 0.05, 0.95); fill(mixWater, 0.05, 0); fill(lowWater, 0.05, 0);
    kept.visible = false; funnelWater.visible = false; stream.visible = false; tilted.visible = false; pourLine.visible = false; dripper.visible = false;
    rodRest(); read('paper', '?'); read('below', '?'); report(); step(0); need(el, null); hint(null); lab.state('guess');
    tip('소금과 모래가 섞여 있어요. 물에 넣고 저은 뒤 거르면, 거름종이 위에 남는 것은 무엇일까요?');
  }
  // 막대를 (x, z)로 옮긴다. 움직인 만큼 소금이 녹는다(h.last: 바로 전 자리)
  const stir = (h, x, z) => {
    rodIn(x, z);
    if (h.last) {
      const moved = Math.hypot(x - h.last[0], z - h.last[1]);
      stirred += moved; spin += moved * 1.6; sand.rotation.y = spin;
      saltDraw(clamp(1 - stirred / STIR, 0, 1));
      if (stirred >= STIR) { h.locked = true; dissolved(); }
    }
    h.last = [x, z];
  };
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (phase === 'guess' || phase === 'water') return ray.intersectObject(cupGrab).length ? { kind: 'cup' } : null;
      if (phase === 'stir') return ray.intersectObject(rodGrab).length || ray.intersectObject(mixGrab).length ? { kind: 'rod' } : null;
      if (phase === 'pour') return ray.intersectObject(mixGrab).length ? { kind: 'mix' } : null;
      return null;
    },
    down: (h, ray) => {
      if (!guess) { tip('먼저 거름종이에 무엇이 남을지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      hint(null);
      const obj = h.kind === 'cup' ? cup : mix;
      if (h.kind !== 'rod') { h.z = obj.position.z; const at = onWall(THREE, ray, h.z, pt); h.off = at ? [obj.position.x - at.x, obj.position.y - at.y] : [0, 0]; h.obj = obj; }
      else h.last = null;
    },
    move: (h, ray) => {
      if (h.locked) return;
      if (h.kind === 'rod') {
        if (phase !== 'stir') return;
        const at = onFloor(THREE, ray, 2.0, pt); if (!at) return;
        let x = at.x - MX, z = at.z; const d = Math.hypot(x, z), max = 0.55;
        if (d > 2.2) return;
        if (d > max) { x *= max / d; z *= max / d; }
        stir(h, x, z);
        return;
      }
      const at = onWall(THREE, ray, h.z, pt); if (!at) return;
      const y = clamp(at.y + h.off[1], 0, 4.4);
      h.obj.position.set(clamp(at.x + h.off[0], -3, 2.6), y, h.kind === 'cup' ? Math.max(0, CUP[1] - y * 1.6) : 0);
    },
    up: (h) => {
      if (h.locked) return;
      if (h.kind === 'cup') {
        if (Math.abs(cup.position.x - MX) < 1.45 && cup.position.y > 0.5) { if (phase === 'water') { pourWater(); return; } }
        cup.position.set(CUP[0], 0, CUP[1]); tip('물컵을 소금과 모래가 든 비커 위까지 끌어 올려요.');
      } else if (h.kind === 'mix') {
        if (mix.position.x > -0.55 && mix.position.y > 1.1) { pourMix(); return; }
        mix.position.set(MX, 0, 0); tip('비커를 깔때기 위까지 끌어 올려요.');
      } else if (phase === 'stir' && stirred < STIR) tip('소금이 아직 남았어요. 막대를 더 저어요.');
      guide();
    },
  });
  const start = (k) => {
    if (guess) return;
    guess = k; phase = 'water'; step(1); lab.state('water');
    tip('좋아요! 먼저 물컵을 끌어 비커에 물을 부어요.'); guide();
  };
  onChoose(lab, el, { guess: start, again: reset });
  lab.frames.add((dt, t) => { if (dripper.visible) dripper.position.y = FY - 0.9 - ((t * 2.2) % 1) * 0.6; });
  stage.fitMargin = 1.0;
  stage.setView({ theta: 0, phi: 0.95, frame: [[-2.75, 0, -1.85], [2.75, 4.95, 4.15]] });
  reset();

  // ── 자동 모드: 물을 붓고, 막대를 돌려 젓고, 깔때기에 붓는다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      if (guess || phase !== 'guess') click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await wait(1200);
      hint(null); say('비커에 물을 부어요.'); pourWater();
      await until(() => phase === 'stir', 10000);
      hint(null); say('유리 막대로 빙글빙글 저어요.');
      const h = { last: null };
      for (let k = 0; k < 300 && phase === 'stir'; k++) {
        stir(h, 0.42 * Math.cos(k * 0.4), 0.42 * Math.sin(k * 0.4));
        await wait(40);
      }
      await until(() => phase === 'pour', 10000);
      hint(null); await wait(2000);
      say('거름종이를 낀 깔때기에 부어요.'); pourMix();
      await until(() => phase === 'done', 30000);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: () => {}, dispose: lab.dispose,
    at: (what) => lab.screenOf(what === 'cup' ? cup.localToWorld(new THREE.Vector3(0, 0.8, 0)) : what === 'mixTop' ? new THREE.Vector3(MX, 2.2, 0) : what === 'rod' ? rod.localToWorld(new THREE.Vector3(0, 1.8, 0)) : what === 'mix' ? mix.localToWorld(new THREE.Vector3(0, 1.1, 0)) : what === 'funnel' ? new THREE.Vector3(FX, FY + 1.7, 0) : new THREE.Vector3(MX + (what.dx || 0), 2.0, what.dz || 0)),
    screen: (x, y, z) => lab.screenOf(new THREE.Vector3(x, y, z)),
  };
}
