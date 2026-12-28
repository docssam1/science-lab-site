// 5-1 4단원 「음식물이 지나가는 길」
// 몸속 그림에서 음식을 손가락으로 끌어 다음 기관에 차례로 보낸다. 기관마다 음식물이 달라지는 모습을 표에 적는다.
// 간·쓸개·이자로 끌어 가면 음식물이 지나가지 않는 곳이라고 알려 준다.
import { autoRun } from './auto-run.js';
import { dragger, proxy, clamp } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const PATH = ['mouth', 'eso', 'stomach', 'small', 'large', 'anus'];
// [이름, 이름표 자리 x·y, 끌어다 놓는 자리(몸속)]
const ORGAN = {
  mouth: ['입', [1.3, 8.95], [0, 8.73, 0.55]],
  eso: ['식도', [1.3, 7.45], [0, 7.45, 0.1]],
  stomach: ['위', [1.55, 6.3], [0.36, 6.08, 0.45]],
  panc: ['이자', [1.55, 5.72], [0.45, 5.72, 0.2]],
  small: ['작은창자', [1.6, 5.02], [0, 5.02, 0.4]],
  anus: ['항문', [1.3, 4.15], [0, 4.28, 0.25]],
  liver: ['간', [-1.55, 6.45], [-0.62, 6.22, 0.4]],
  gall: ['쓸개', [-1.55, 5.85], [-0.24, 5.9, 0.55]],
  large: ['큰창자', [-1.6, 5.02], [-0.68, 5.05, 0.3]],
};
const RESULT = { mouth: '잘게 부서져요', eso: '아래로 내려가요', stomach: '죽처럼 돼요', small: '아주 작게 분해되고 영양소가 흡수돼요', large: '물이 빠져요', anus: '대변으로 나가요' };
const START = [-1.45, 8.45, 0.9], Z = 0.75;

export async function mountFoodPath(el, opts = {}) {
  const lab = await open321(el, {
    name: 'food-path', aria: '입, 식도, 위, 작은창자, 큰창자, 항문이 보이는 몸속 그림. 음식을 끌어 다음 기관에 보내요.',
    steps: ['예상하기', '음식 보내기', '알아보기'],
    choices: choice('yes', '지나가요') + choice('no', '지나가지 않아요'),
    cells: [['now', '음식물이 있는 곳']],
    buttons: AGAIN,
    head: ['지나는 곳', '음식물'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const B = await import('../tools/textbook-3d/parts-s51-u04.js');
  if (!el.isConnected) return {};
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const world = new THREE.Group(); stage.root.add(world);
  B.mouthCav(world); B.esophagus(world); B.stomach(world); B.duodenum(world); B.smallInt(world); B.largeInt(world);
  B.liver(world); B.gall(world); B.pancreas(world);
  B.body(world, { base: 0.07, rim: 0.55, arms: false, lo: [-1.6, 3.9, -0.8], hi: [1.6, 10.05, 0.8] });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.035, 8, 40), new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false, depthTest: false, transparent: true }));
  ring.renderOrder = 28; ring.visible = false; world.add(ring);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x6a739c, transparent: true, depthTest: false });
  const names = {};
  for (const [k, [name, [x, y], at]] of Object.entries(ORGAN)) {
    const w = 0.3 + name.length * 0.27;
    const m = plate(lab, world, name, w, 0.42, { x, y, z: Z + 0.1, rx: 0 });
    m.material.depthTest = false; m.renderOrder = 25; names[k] = m;
    const from = V(x - Math.sign(x) * w / 2, y, Z + 0.1);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([from, V(...at)]), lineMat);
    line.renderOrder = 22; world.add(line);
  }
  // 음식: 처음 한 입, 잘게 부서진 알갱이, 죽, 대변 모양
  const food = new THREE.Group(); world.add(food);
  const over = (m, o = 30) => { m.material.depthTest = false; m.material.transparent = true; m.renderOrder = o; m.userData.noShadow = true; return m; };
  const mk = (geo, color) => over(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.55 })));
  const whole = new THREE.Group(), crumbs = new THREE.Group(), paste = new THREE.Group(), waste = new THREE.Group();
  food.add(whole, crumbs, paste, waste);
  const lump = mk(new THREE.IcosahedronGeometry(0.22, 1), 0xf2e3bd); whole.add(lump);
  [[0.12, 0.1, 0x5b9a3d], [-0.1, 0.06, 0xd9622f], [0.03, -0.11, 0x5b9a3d], [-0.06, 0.15, 0xd9622f]].forEach(([x, y, c]) => { const m = mk(new THREE.IcosahedronGeometry(0.075, 0), c); m.position.set(x, y, 0.18); m.renderOrder = 31; whole.add(m); });
  for (let i = 0; i < 13; i++) { const a = i * 2.39996, r = 0.05 + 0.15 * Math.sqrt(i / 13); const m = mk(new THREE.IcosahedronGeometry(0.06, 0), [0xf2e3bd, 0xf2e3bd, 0x5b9a3d, 0xd9622f][i % 4]); m.position.set(r * Math.cos(a), r * Math.sin(a), 0); crumbs.add(m); }
  const soup = mk(new THREE.SphereGeometry(0.21, 28, 18), 0xd9b56a); soup.scale.set(1.15, 0.85, 0.7); paste.add(soup);
  for (const [x, y] of [[0.14, 0.05], [-0.12, -0.06], [0.02, 0.1]]) { const m = mk(new THREE.SphereGeometry(0.045, 10, 8), 0xc99a4c); m.position.set(x, y, 0.16); m.renderOrder = 31; paste.add(m); }
  for (const [x, y, r] of [[-0.11, -0.03, 0.12], [0.04, 0.03, 0.13], [0.16, -0.02, 0.09]]) { const m = mk(new THREE.SphereGeometry(r, 18, 14), 0x7a4a22); m.position.set(x, y, 0); waste.add(m); }
  proxy(THREE, food, 0.85, 0.85, 0.6);
  const foodName = plate(lab, world, '음식', 0.85, 0.42, { x: START[0], y: START[1] + 0.52, z: Z + 0.1, rx: 0 });
  // 흘러나오는 알갱이(영양소·물·소화액)
  const bits = Array.from({ length: 44 }, () => { const m = over(new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshBasicMaterial({ toneMapped: false })), 29); m.visible = false; world.add(m); return { m, from: V(0, 0, 0), to: V(0, 0, 0), t: 1, used: false }; });
  const spit = (from, to, color) => { const b = bits.find((x) => !x.used); if (!b) return; b.used = true; b.t = 0; b.from.copy(from); b.to.copy(to); b.m.material.color.setHex(color); b.m.visible = true; };
  lab.frames.add((dt) => {
    for (const b of bits) {
      if (!b.used) continue;
      b.t = Math.min(1, b.t + dt / 0.9); b.m.position.lerpVectors(b.from, b.to, b.t); b.m.material.opacity = 1 - b.t * b.t;
      if (b.t >= 1) { b.used = false; b.m.visible = false; }
    }
  });
  stage.setView({ theta: 0, phi: 1.55, frame: [[-2.25, 3.9, 0], [2.3, 9.75, 0.9]] });

  let phase = 'guess', guess = null, at = 0, busy = false, held = false, wrong = 0, rows = [], plane = null;
  const look = (k) => { whole.visible = k === 'whole'; crumbs.visible = k === 'crumbs'; paste.visible = k === 'paste'; waste.visible = k === 'waste'; el.dataset.food = k; };
  const push = (k) => { rows.push([ORGAN[k][0], RESULT[k]]); lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const setPhase = (p) => { phase = p; el.dataset.state = p; guide(); };
  function guide() {
    hint(null); ring.visible = false;
    if (phase !== 'go' || busy) return;
    const k = PATH[at];
    if (at === 0 || wrong >= 2) {
      ring.visible = true; ring.position.set(ORGAN[k][2][0], ORGAN[k][2][1], Z);
      hint({ from: () => food.position, to: () => V(...ORGAN[k][2]), label: at === 0 ? '음식을 입으로 끌어요' : '여기로 끌어요', far: 0.8 });
    }
  }
  const route = (k) => {
    const p = food.position.clone();
    const pts = {
      mouth: [p, V(-0.6, 8.75, Z), V(0, 8.73, Z)],
      eso: [p, V(0, 8.45, Z), V(0, 7.6, Z), V(0.05, 6.75, Z), V(0.16, 6.42, Z)],
      stomach: [p, V(0.34, 6.28, Z), V(0.48, 6.12, Z), V(0.4, 5.92, Z), V(0.18, 5.84, Z), V(-0.04, 5.83, Z)],
      small: [p, V(-0.29, 5.68, Z), V(-0.27, 5.5, Z), V(0.14, 5.45, Z), V(0.34, 5.34, Z), V(-0.4, 5.2, Z), V(0.4, 5.08, Z), V(-0.4, 4.96, Z), V(0.4, 4.84, Z), V(-0.45, 4.74, Z)],
      large: [p, V(-0.66, 4.72, Z), V(-0.68, 5.3, Z), V(-0.62, 5.58, Z), V(0, 5.48, Z), V(0.62, 5.6, Z), V(0.7, 5.15, Z), V(0.56, 4.72, Z), V(0.18, 4.56, Z)],
      anus: [p, V(0.02, 4.45, Z), V(0, 4.28, Z), V(0, 3.98, Z)],
    }[k];
    return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  };
  const SECS = { mouth: 0.8, eso: 1.8, stomach: 2.6, small: 4.2, large: 3.6, anus: 1.6 };
  function travel(k) {
    busy = true; hint(null); ring.visible = false; wrong = 0;
    const curve = route(k); let dripped = 0;
    read('now', ORGAN[k][0]);
    tip({ mouth: '이로 씹고 침과 섞어요.', eso: '식도를 따라 아래로 내려가요.', stomach: '위가 움직이며 음식물을 소화액과 섞어요.', small: '작은창자를 지나며 영양소가 흡수돼요.', large: '큰창자를 지나며 물이 빠져요.', anus: '남은 찌꺼기가 몸 밖으로 나가요.' }[k]);
    if (k === 'small') {
      // 쓸개의 쓸개즙과 이자액이 작은창자 처음 부분으로 흘러나온다
      for (let i = 0; i < 5; i++) lab.tween(0.1 + i * 0.22, () => {}, () => { spit(V(-0.24, 5.9, Z), V(-0.26, 5.6, Z), 0x3f9a3a); spit(V(0.3, 5.7, Z), V(-0.2, 5.55, Z), 0xf0b82a); });
    }
    lab.tween(SECS[k], (u) => {
      const s = k === 'mouth' || k === 'eso' ? u : u * u * (3 - 2 * u);
      food.position.copy(curve.getPoint(s));
      if (k === 'mouth' && u > 0.55) { look('crumbs'); crumbs.rotation.z = Math.sin(u * 40) * 0.5; crumbs.scale.setScalar(1 + Math.abs(Math.sin(u * 22)) * 0.2); }
      if (k === 'stomach') { if (u > 0.4) look('paste'); paste.rotation.z = Math.sin(u * 22) * 0.4; const q = 1 + Math.sin(u * 26) * 0.14; paste.scale.set(q, 2 - q, 1); }
      if (k === 'small') paste.scale.setScalar(1 - u * 0.35);
      if ((k === 'small' || k === 'large') && u * 20 > dripped) {
        dripped += 1;
        const side = dripped % 2 ? 1 : -1, from = food.position.clone();
        spit(from, from.clone().add(V(side * 0.55, 0.22, 0)), k === 'small' ? 0xf4c531 : 0x2f8fe0);
      }
      if (k === 'large' && u > 0.55) look('waste');
    }, () => {
      food.scale.setScalar(1); crumbs.rotation.z = 0; crumbs.scale.setScalar(1); paste.rotation.z = 0;
      push(k); at += 1; busy = false;
      if (at >= PATH.length) return finish();
      tip(`${ORGAN[k][0]}에서는 ${RESULT[k]}. 이제 다음 기관으로 끌어요.`);
      guide(); return undefined;
    });
  }
  function finish() {
    step(2); setPhase('done'); el.dataset.state = 'done'; read('now', '몸 밖');
    tip(`간, 쓸개, 이자는 음식물이 지나가지 않고 소화를 도와요. ${guess === 'skip' ? '' : guess === 'no' ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }

  const hit = () => {
    const s = lab.screenOf(food.position.clone()); let best = null;
    for (const [k, [, [x, y], a]] of Object.entries(ORGAN)) {
      for (const [p, max] of [[V(...a), 40], [V(x, y, Z + 0.1), 46]]) {
        const q = lab.screenOf(p), d = Math.hypot(q[0] - s[0], q[1] - s[1]);
        if (d < max && (!best || d < best.d)) best = { k, d };
      }
    }
    return best?.k || null;
  };
  const rest = V(0, 0, 0), tmp = V(0, 0, 0);
  dragger(el, lab, {
    pick: (ray) => {
      if (phase !== 'go' || busy) return null;
      stage.root.updateMatrixWorld(true);
      return ray.intersectObject(food.children.find((m) => m.isMesh && !m.visible), false)[0] ? 'food' : null;
    },
    down: () => {
      held = true; hint(null); rest.copy(food.position);
      plane = new THREE.Plane(V(0, 0, 1), -rest.z);
    },
    move: (h, ray) => {
      if (!held) return;
      const p = ray.ray.intersectPlane(plane, tmp); if (p) food.position.set(clamp(p.x, -2, 2), clamp(p.y, 3.9, 9.5), rest.z);
    },
    up: () => {
      if (!held) return;
      held = false;
      const k = hit(), want = PATH[at];
      if (k === want) { travel(k); return; }
      const from = food.position.clone();
      // 지금 있는 기관 위에서 그냥 놓은 것은 틀린 것으로 치지 않는다
      const here = at > 0 && k === PATH[at - 1];
      if (k && !here) wrong += 1;
      lab.tween(0.35, (u) => food.position.lerpVectors(from, rest, u), () => guide());
      if (!k || here) tip(at === 0 ? '음식을 입까지 끌어요.' : '음식을 다음 기관 이름 위에 놓아요.');
      else if (k === 'liver' || k === 'gall' || k === 'panc') tip(`음식물은 ${ORGAN[k][0]}${k === 'liver' ? '을' : '를'} 지나가지 않아요. 다른 곳을 골라요.`);
      else tip(`${ORGAN[k][0]}${k === 'mouth' || k === 'anus' ? '은' : '는'} 지금 갈 차례가 아니에요. 다른 곳을 골라요.`);
    },
  });

  const choose = (k) => {
    if (phase !== 'guess' && !(phase === 'go' && at === 0 && !busy)) return;
    guess = k; step(1); setPhase('go'); tip('음식을 손가락으로 끌어 입에 넣어요.');
  };
  onChoose(lab, el, { guess: choose, again: () => reset() });
  function reset() {
    lab.clear(); guess = null; at = 0; busy = false; held = false; wrong = 0; rows = []; lab.rows = rows;
    bits.forEach((b) => { b.used = false; b.m.visible = false; });
    food.position.set(...START); food.scale.setScalar(1); paste.scale.setScalar(1); look('whole'); foodName.visible = true;
    el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed'));
    need(el, null); step(0); setPhase('guess'); table(rows); read('now', '아직 몸 밖');
    tip('음식물은 간을 지나갈까요? 먼저 골라요.');
  }
  lab.frames.add(() => { foodName.visible = at === 0 && !busy && !held; });
  reset();

  // 자동 모드: 음식을 입부터 항문까지 차례로 보낸다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || busy || at > 0) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      while (at < PATH.length) {
        const i = at, k = PATH[i];
        hint(null); ring.visible = false; busy = true;
        say(`음식을 ${ORGAN[k][0]}${k === 'mouth' || k === 'stomach' ? '으로' : '로'} 보내요.`);
        const from = food.position.clone(), to = V(ORGAN[k][2][0], ORGAN[k][2][1], from.z);
        let ok = false;
        try {
          await tween(900, (u) => food.position.lerpVectors(from, to, u));
          ok = true; travel(k);
        } finally { if (!ok) { busy = false; food.position.copy(from); } }
        await until(() => at > i && !busy, 600000);
        hint(null); ring.visible = false;
        if (at < PATH.length) { say(`${ORGAN[k][0]}에서는 ${RESULT[k]}.`); await wait(2200); }
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    rows,
    at: (what) => lab.screenOf(what === 'food' ? food.position.clone() : V(...ORGAN[what][2])),
    pause() {},
    dispose: lab.dispose,
  };
}
