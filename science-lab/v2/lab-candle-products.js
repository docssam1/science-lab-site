// 6-2 2단원 「초가 타면 무엇이 생길까요?」
// 염화 코발트 종이를 붙인 통으로 촛불을 덮어 물을 확인하고, 집기병에 모은 기체에 석회수를 넣고 흔들어 이산화 탄소를 확인한다.
import { open621, choice, onChoose, plate, need, AGAIN, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced, FIRE_SAFE } from './lab-s621-common.js';
import { autoRun } from './auto-run.js';

const DOME = { r: 1.02, h: 2.85 }, JAR = { r: 0.82, h: 2.45 };

export async function mountCandleProducts(el, opts = {}) {
  const lab = await open621(el, {
    name: 'candle-products', aria: '촛불과 투명한 통, 염화 코발트 종이, 집기병과 석회수. 끌어다 덮고 흔들어 생긴 물질을 알아봐요.',
    top: FIRE_SAFE,
    steps: ['예상하기', '물 확인', '기체 확인'],
    choices: choice('yes', '물과 이산화 탄소') + choice('oxygen', '산소') + choice('none', '아무것도 없어요'),
    cells: [['paper', '염화 코발트 종이'], ['lime', '석회수']],
    buttons: '<button type="button" class="btn primary" data-act="pour" hidden>유리판 덮고 석회수 붓기</button>' + AGAIN,
    head: ['확인한 것', '달라진 모습', '생긴 물질'],
  });
  if (!lab) return {};
  const [F, G] = await Promise.all([import('../tools/textbook-3d/parts-s62-u02.js'), import('../tools/textbook-3d/parts-gas.js')]);
  if (!el.isConnected) return {};
  const { THREE, P, stage, world, read, tip, table, step, hint } = lab;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const still = reduced();
  deskMat(lab, world, 8.4, 6.5, { color: 0x6f5a46 });

  // 초
  const candleG = new THREE.Group(); world.add(candleG);
  F.candle(candleG, 0, 0, 0, { h: 0.95, r: 0.22, lit: false, plate: 0.55, wick: 0.2 });
  shadows(candleG);
  const flame = F.fire(candleG, 0.02, 1.12, 0.05, 0.78, { glow: 0.55 });

  // 투명한 통
  const dome = new THREE.Group(); world.add(dome);
  F.dome(dome, 0, 0, DOME);
  proxy(THREE, dome, DOME.r * 2, DOME.h, DOME.r * 2, 0, DOME.h / 2, 0);
  const blue = new THREE.Group(), red = new THREE.Group(); dome.add(blue, red);
  F.cobalt(blue, DOME.r, 1.75, { a: -0.35 }); F.cobalt(red, DOME.r, 1.75, { a: -0.35, red: true });
  const mist = new THREE.Group(); dome.add(mist);
  const drops = [];
  for (let i = 0; i < 70; i++) {
    const a = -1.25 + (i * 0.618 % 1) * 2.5, y = 1.0 + (i * 0.377 % 1) * 1.7;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.022 + (i % 5) * 0.006, 10, 8), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0, depthWrite: false, clearcoat: 1 }));
    m.position.set(Math.sin(a) * (DOME.r - 0.02), y, Math.cos(a) * (DOME.r - 0.02)); m.userData.noShadow = true; m.userData.noFrame = true; mist.add(m); drops.push(m);
  }
  const fog = new THREE.Mesh(new THREE.CylinderGeometry(DOME.r - 0.05, DOME.r - 0.05, 1.9, 40, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
  fog.position.y = 1.75; fog.userData.noShadow = true; fog.userData.noFrame = true; mist.add(fog);

  // 떼어 놓은 염화 코발트 종이(집게에 물린 모습)
  const strip = new THREE.Group(); world.add(strip);
  P.box(strip, 0.36, 0.9, 0.04, P.matte(0x2d5fb8), 0, 0, 0, 0.02);
  P.line(strip, [-0.04, 0.45, 0.06], [-0.34, 1.05, 0.06], P.metal(0xc3cad2), 0.035);
  P.line(strip, [0.04, 0.45, 0.06], [-0.22, 1.11, 0.06], P.metal(0xc3cad2), 0.035);
  proxy(THREE, strip, 1.0, 1.6, 0.7, -0.05, 0.25, 0);
  const stripName = plate(lab, world, '코발트 종이', 1.55, 0.55, { x: -2.05, y: 0.27, z: 1.75, rx: -0.6 });

  // 집기병: 가운데를 축으로 뒤집을 수 있게
  const jar = new THREE.Group(); world.add(jar);
  const flip = new THREE.Group(); flip.position.y = JAR.h / 2; jar.add(flip);
  const inner = new THREE.Group(); inner.position.y = -JAR.h / 2; flip.add(inner);
  G.jar(inner, 0, 0, 0, JAR);
  proxy(THREE, jar, JAR.r * 2.1, JAR.h, JAR.r * 2.1, 0, JAR.h / 2, 0);
  const lime = new THREE.Mesh(new THREE.CylinderGeometry(JAR.r - 0.07, JAR.r - 0.07, 1, 48), new THREE.MeshPhysicalMaterial({ color: 0xbfe2f0, roughness: 0.2, transparent: true, opacity: 0.45, depthWrite: false }));
  lime.userData.noShadow = true; lime.renderOrder = 1; jar.add(lime);
  const lid = P.box(jar, 1.9, 0.09, 1.7, P.glass(0x9cc7d6, 0.65), 0, JAR.h + 0.07, 0, 0.02); lid.userData.noShadow = true;
  const jarName = plate(lab, world, '집기병', 1.25, 0.55, { x: -2.2, y: 0.27, z: 1.75, rx: -0.6 });

  const DOME_HOME = V(2.2, 0, -0.15), STRIP_HOME = V(-2.05, 0.65, 0.7), JAR_HOME = V(-2.2, 0, -0.1), SHAKE = V(0, 0, 1.0);
  let phase = 'guess', guess = null, held = null, off = null, rows = [], shaken = 0, lastX = 0, age = 0;
  const pourBtn = el.querySelector('[data-act="pour"]');
  const add = (r) => { rows = [...rows, r]; lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const limeLevel = (h) => { lime.visible = h > 0.01; lime.scale.y = Math.max(0.001, h); lime.position.y = 0.1 + h / 2; };
  const cloud = (u) => {
    lime.material.color.set(0xbfe2f0).lerp(new THREE.Color(0xfaf7ea), u); lime.material.opacity = 0.45 + 0.5 * u;
    lime.material.emissive.set(0xfaf7ea).multiplyScalar(0.25 * u);
  };
  const water = (u) => { drops.forEach((m, i) => { m.material.opacity = clamp(u * 2 - (i % 10) / 10, 0, 0.85); }); fog.material.opacity = 0.16 * u; };
  const move = (obj, to, sec, done) => { const from = obj.position.clone(); lab.tween(sec, (u) => { obj.position.lerpVectors(from, to, u * u * (3 - 2 * u)); }, done); };

  function set(p) { phase = p; el.dataset.state = p; guide(); }
  function guide() {
    hint(null);
    if (phase === 'stick') hint({ from: () => strip.position.clone(), to: () => dome.position.clone().add(V(0, 1.75, DOME.r)), label: '통 안쪽에 붙여요', far: 0.9 });
    else if (phase === 'cover') hint({ from: () => dome.position.clone().add(V(0, 1.6, DOME.r)), to: () => V(0, 2.2, DOME.r), label: '통을 끌어 촛불을 덮어요', far: 0.9 });
    else if (phase === 'collect') hint({ from: () => jar.position.clone().add(V(0, 1.4, JAR.r)), to: () => V(0, 1.9, JAR.r), label: '집기병으로 촛불을 덮어요', far: 0.9 });
    else if (phase === 'shake') hint({ from: () => jar.position.clone().add(V(-0.8, 1.2, JAR.r)), to: () => jar.position.clone().add(V(0.9, 1.2, JAR.r)), label: '좌우로 살살 흔들어요', far: 1 });
  }
  const burnOut = (done) => {
    lab.tween(still ? 0 : 2.6, (u) => { flame.scale.setScalar(Math.max(0.01, 1 - u * 0.75)); }, () => { flame.visible = false; done(); });
  };
  function covered() {
    dome.position.set(0, 0, 0); set('burn');
    tip('촛불을 덮었어요. 통 안쪽과 종이의 색을 지켜봐요.');
    lab.tween(still ? 0 : 3.4, water);
    lab.tween(still ? 0 : 3.6, (u) => {
      if (u > 0.55 && blue.visible) { blue.visible = false; red.visible = true; }
    });
    burnOut(() => {
      lab.tween(still ? 0 : 1.6, () => {}, () => {
        blue.visible = false; red.visible = true; water(1);
        read('paper', '붉은색'); add(['염화 코발트 종이', '푸른색 → 붉은색', '물']);
        step(2); set('next');
        tip('통 안쪽이 뿌예지고 종이가 붉게 변했어요. 물이 생긴 거예요.');
        lab.tween(still ? 0 : 1.8, () => {}, () => {
          move(dome, DOME_HOME.clone().add(V(0.3, 0, -1.4)), 0.8, () => {
            dome.visible = false; flame.visible = true; flame.scale.setScalar(1); jar.visible = true; jarName.visible = true;
            set('collect'); tip('초에 다시 불을 켰어요. 이번에는 집기병을 끌어 촛불을 덮어요.');
          });
        });
      });
    });
  }
  function collected() {
    jar.position.set(0, 0, 0); set('burn'); tip('집기병 안에 초가 탈 때 생긴 기체가 모여요.');
    burnOut(() => { set('pourready'); pourBtn.hidden = false; need(el, '[data-act="pour"]'); tip('불이 꺼졌어요. 유리판을 덮고 석회수를 부어요.'); });
  }
  function pour() {
    if (phase !== 'pourready') return;
    pourBtn.hidden = true; need(el, null); set('pouring'); lab.show();
    candleG.visible = false;
    const from = jar.position.clone();
    lab.tween(still ? 0 : 1.1, (u) => {
      const e = u * u * (3 - 2 * u);
      jar.position.lerpVectors(from, SHAKE, e); jar.position.y = Math.sin(e * Math.PI) * 0.9;
      flip.rotation.z = Math.PI * (1 - e);
    }, () => {
      flip.rotation.z = 0; lid.visible = true;
      lab.tween(still ? 0 : 0.9, (u) => limeLevel(0.75 * u), () => {
        limeLevel(0.75); read('lime', '맑아요'); set('shake'); lastX = 0;
        tip('석회수는 맑아요. 집기병을 잡고 좌우로 흔들어요.');
      });
    });
  }
  function shake(d) {
    shaken = Math.min(1, shaken + d / 7);
    cloud(shaken); el.dataset.shaken = shaken.toFixed(2);
    if (shaken >= 1 && phase === 'shake') {
      held = null; move(jar, SHAKE.clone(), 0.2);
      read('lime', '뿌예요'); add(['석회수', '뿌옇게 흐려짐', '이산화 탄소']); set('done');
      tip(`석회수가 뿌옇게 흐려졌어요. 이산화 탄소가 생긴 거예요. 초가 타면 물과 이산화 탄소가 생겨요.${guess === 'skip' ? '' : guess === 'yes' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);
    } else if (phase === 'shake' && shaken > 0.3) tip('석회수가 흐려지고 있어요. 계속 흔들어요.');
  }
  function reset() {
    lab.clear(); rows = []; guess = null; held = null; shaken = 0; lab.rows = rows; table(rows);
    candleG.position.set(0, 0, 0); candleG.visible = true; flame.visible = true; flame.scale.setScalar(1);
    dome.visible = true; dome.position.copy(DOME_HOME); blue.visible = true; red.visible = false; water(0);
    strip.visible = true; strip.position.copy(STRIP_HOME); blue.visible = false;
    jar.visible = false; jar.position.copy(JAR_HOME); flip.rotation.z = Math.PI; lid.visible = false; limeLevel(0); cloud(0);
    jarName.visible = false; stripName.visible = true; pourBtn.hidden = true; need(el, null);
    read('paper', '?'); read('lime', '?'); step(0); set('guess');
    tip('초가 타면 무엇이 생길까요?');
  }
  lab.frames.add((dt, t) => { age += dt; if (!still && flame.visible) flame.rotation.z = Math.sin(t * 7) * 0.035; });

  stage.fitMargin = 0.97;
  lab.view({ theta: 0, phi: 1.22, frame: [[-3.0, 0, -0.9], [3.2, 3.2, 2.0]] });

  function choose(v) {
    if (phase !== 'guess') return; guess = v; step(1); set('stick'); read('paper', '푸른색');
    tip('물이 생기는지부터 알아봐요. 푸른색 염화 코발트 종이를 끌어 통 안쪽에 붙여요.');
  }
  function stuck() { strip.visible = false; stripName.visible = false; blue.visible = true; set('cover'); tip('종이를 붙였어요. 이제 통을 끌어 촛불을 덮어요.'); }
  onChoose(lab, el, {
    guess: choose,
    again: reset,
    more: { pour },
  });

  const floorAt = (ray, y) => onFloor(THREE, ray, y);
  const planeAt = (ray) => { const p = new THREE.Vector3(); return ray.ray.intersectPlane(new THREE.Plane(V(0, 0, 1), -0.7), p) ? p : null; };
  dragger(el, lab, {
    pick: (ray) => {
      stage.root.updateMatrixWorld(true);
      const hit = (o) => ray.intersectObject(o, true).length > 0;
      if (phase === 'stick') return hit(strip) ? 'strip' : null;
      if (phase === 'cover') return hit(dome) ? 'dome' : null;
      if (phase === 'collect') return hit(jar) ? 'jar' : null;
      if (phase === 'shake') return hit(jar) ? 'shake' : null;
      return null;
    },
    down: (h, ray) => {
      held = h; hint(null);
      const p = h === 'strip' || h === 'shake' ? planeAt(ray) : floorAt(ray, 1.4);
      const obj = h === 'strip' ? strip : h === 'dome' ? dome : jar;
      off = p ? p.clone().sub(obj.position) : V(0, 0, 0);
      if (h === 'shake') lastX = p ? p.x : 0;
    },
    move: (h, ray) => {
      if (held !== h) return;
      if (h === 'strip') { const p = planeAt(ray); if (p) strip.position.set(clamp(p.x - off.x, -2.6, 3.0), clamp(p.y - off.y, 0.45, 2.6), 0.7); return; }
      if (h === 'shake') {
        const p = planeAt(ray); if (!p) return;
        const d = Math.min(0.8, Math.abs(p.x - lastX)); lastX = p.x;
        jar.position.x = clamp(p.x - off.x, -0.7, 0.7);
        if (d > 0.01) shake(d);
        return;
      }
      const p = floorAt(ray, 1.4); if (!p) return;
      const obj = h === 'dome' ? dome : jar;
      obj.position.set(clamp(p.x - off.x, -2.6, 2.6), 0.001, clamp(p.z - off.z, -0.8, 0.8));
    },
    up: (h) => {
      if (held !== h) return; held = null;
      if (h === 'strip') {
        if (Math.abs(strip.position.x - dome.position.x) < 1.2 && strip.position.y > 0.6) {
          stuck();
        } else { move(strip, STRIP_HOME, 0.25); tip('종이를 통이 있는 곳까지 끌어 놓아요.'); guide(); }
      } else if (h === 'dome') {
        if (Math.hypot(dome.position.x, dome.position.z) < 0.9) covered();
        else { move(dome, DOME_HOME, 0.25); tip('촛불이 통 안에 들어가게 놓아요.'); guide(); }
      } else if (h === 'jar') {
        if (Math.hypot(jar.position.x, jar.position.z) < 0.9) collected();
        else { move(jar, JAR_HOME, 0.25); tip('촛불이 집기병 안에 들어가게 놓아요.'); guide(); }
      } else { move(jar, SHAKE.clone(), 0.2); guide(); }
    },
  });

  lab.probe = {
    strip: () => strip.position.clone(), onDome: () => dome.position.clone().add(V(0, 1.7, 0.7)),
    dome: () => dome.position.clone().add(V(0, 1.4, 0)), mid: () => V(0, 1.4, 0),
    jar: () => jar.position.clone().add(V(0, 1.4, 0)), shakeL: () => jar.position.clone().add(V(-0.9, 1.0, 0.7)), shakeR: () => jar.position.clone().add(V(0.9, 1.0, 0.7)),
  };
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    const go = (obj, to, ms) => { const a = obj.position.clone(); hint(null); return ctl.tween(ms, (u) => obj.position.lerpVectors(a, to, u)); };
    ctl.click('[data-act="again"]');
    try {
      ctl.say('초가 타면 무엇이 생길까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      await ctl.wait(2000);
      await go(strip, V(dome.position.x, 1.75, 0.7), 1400);
      stuck();
      await ctl.wait(1500);
      await go(dome, V(0, 0.001, 0), 1400);
      covered();
      await ctl.until(() => phase === 'collect', 60000);
      if (phase !== 'collect') return;
      await ctl.wait(2000);
      await go(jar, V(0, 0.001, 0), 1400);
      collected();
      await ctl.until(() => phase === 'pourready', 40000);
      await ctl.wait(1500);
      if (!ctl.click(pourBtn)) return;
      await ctl.until(() => phase === 'shake', 40000);
      await ctl.wait(1500);
      for (let k = 0; k < 16 && phase === 'shake'; k++) {
        hint(null);
        const a = jar.position.x, b = k % 2 ? -0.6 : 0.6;
        let last = a;
        await ctl.tween(500, (u) => {
          if (phase !== 'shake') return;
          const x = a + (b - a) * u, d = Math.abs(x - last); last = x;
          jar.position.x = x; if (d > 0.01) shake(d);
        });
      }
    } finally {
      // 옮기다 멈춘 것은 제자리로
      if (!held) {
        if (phase === 'stick') strip.position.copy(STRIP_HOME);
        else if (phase === 'cover') dome.position.copy(DOME_HOME);
        else if (phase === 'collect') jar.position.copy(JAR_HOME);
        else if (phase === 'shake') jar.position.copy(SHAKE);
        if (phase !== 'guess') guide();
      }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows; }, pause() {}, dispose: () => lab.dispose?.() };
}
