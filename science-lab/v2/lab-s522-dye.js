// 5-2 2단원 「색소를 넣으면 물의 흐름이 보일까요?」 — 큰 비커 바닥 한쪽에 색소를 넣고, 색소 바로 밑에 따뜻한 물컵을 놓는다.
// 따뜻해진 물은 위로 올라가 옆으로 퍼지고, 다른 쪽 물은 아래로 내려온다(대류).
import { open521, dragger, onWall, onFloor, shadows, proxy, deskMat, clamp, reduced, choice, onChoose, plate, need, AGAIN, rnd } from './lab-s521-common.js';
import { autoRun } from './auto-run.js';

const BOTTOM = 1.62, TOP = 4.18, R = 1.7, XD = 0.82, FLOW = 9;
const CUP_HOME = [0, 2.75], DROP_HOME = [2.75, 2.2, 0.9];

export async function mountDyeFlow(el, opts = {}) {
  const lab = await open521(el, {
    name: 'dye-flow', aria: '받침대 위의 큰 비커, 색소가 든 스포이트, 따뜻한 물컵. 색소를 넣고 그 밑에 따뜻한 물컵을 놓아요.',
    steps: ['예상하기', '색소 넣기', '데우기'],
    choices: choice('up', '위로 올라가요') + choice('stay', '바닥에만 있어요') + choice('side', '옆으로만 가요'),
    cells: [['dye', '색소']],
    buttons: AGAIN,
    head: ['어디에서', '색소가 움직인 모습'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, world, read, tip, table, step, hint } = lab;
  const [S, W] = await Promise.all([import('../tools/textbook-3d/parts-s52-u01.js'), import('../tools/textbook-3d/parts-water.js')]);
  if (!el.isConnected) return {};
  deskMat(lab, world, 7.4, 5.8, { x: 0.25, z: 0.7, color: 0xe4d2ae });
  for (const x of [-1.72, 1.72]) P.box(world, 0.5, BOTTOM - 0.04, 1.6, P.matte(0xb98553), x, (BOTTOM - 0.04) / 2, 0, 0.07);

  const big = new THREE.Group(); big.position.y = BOTTOM - 0.04; world.add(big);
  W.beaker(big, 0, 0, 0, { r: R, h: 3.0 });
  const water = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(R - 0.07, R - 0.07, TOP - BOTTOM, 64), lab.clearMat(0x9fd8f2, 0.34)), 2); water.position.y = (TOP - BOTTOM) / 2 + 0.05; big.add(water);
  const face = lab.still(new THREE.Mesh(new THREE.CircleGeometry(R - 0.07, 64), lab.clearMat(0xcdeefb, 0.4)), 3); face.rotation.x = -Math.PI / 2; face.position.y = TOP - BOTTOM + 0.05; big.add(face);

  // 스포이트와 바닥의 색소
  const dropper = new THREE.Group(); world.add(dropper);
  const dg = S.dropper(dropper, 0, 0, 0, { fill: 1.5, color: 0x7b2fbe, s: 1 });
  const dropGrab = proxy(THREE, dropper, 1.2, 4, 1.2, 0, 1.7, 0);
  const dot = lab.still(new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), lab.basic(0x7b2fbe, { transparent: true, opacity: 0.85 })), 4); dot.visible = false; world.add(dot);

  // 따뜻한 물컵
  const cup = new THREE.Group(); world.add(cup);
  P.lathe(cup, [[0, 0.03], [0.52, 0.03], [0.62, 1.35]], lab.clearMat(0xbfdbe6, 0.4, { side: THREE.DoubleSide }));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 10, 56), lab.clearMat(0x7fb0c5, 0.95)); rim.rotation.x = Math.PI / 2; rim.position.y = 1.35; lab.still(rim, 6); cup.add(rim);
  const hot = lab.still(new THREE.Mesh(new THREE.CylinderGeometry(0.57, 0.5, 1.05, 40), P.paint(0xe9742a, { transparent: true, opacity: 0.9, roughness: 0.2 })), 3); hot.position.y = 0.58; cup.add(hot);
  const cupSign = plate(lab, cup, '따뜻한 물', 1.65, 0.54, { x: 0, y: 0.4, z: 0.82, rx: -0.45 });
  const steam = Array.from({ length: 5 }, () => lab.still(W.cloud(cup, 0, 1.6, 0, 0.6, 0.3, 0xb7c7d2), 9));
  const cupGrab = proxy(THREE, cup, 1.7, 2, 1.7, 0, 0.8, 0);
  shadows(world);
  dropper.traverse((o) => { o.castShadow = false; });

  // 색소가 가는 길: 데운 곳에서 위로 → 위에서 옆으로 → 반대쪽에서 아래로 → 바닥을 따라 되돌아온다
  const N = 760, cloud = KIT.puffCloud(N, { color: 0x7b2fbe, opacity: 0.95, soft: 0.25, renderOrder: 5 });
  cloud.userData.noFrame = true; world.add(cloud);
  let curve = null, side = 0;
  const makeCurve = () => {
    const a = side, pts = [[XD, BOTTOM + 0.14], [XD * 1.02, BOTTOM + 0.85], [XD * 0.92, BOTTOM + 1.75], [XD * 0.8, TOP - 0.34], [XD * 0.2, TOP - 0.16], [-XD * 0.7, TOP - 0.24], [-XD * 1.35, TOP - 0.75], [-XD * 1.45, BOTTOM + 1.2], [-XD * 1.15, BOTTOM + 0.34], [-XD * 0.2, BOTTOM + 0.16]];
    curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(a * x, y, 0)), true, 'catmullrom', 0.5);
  };
  const at = new THREE.Vector3();
  const flowDraw = (head, clock) => {
    let n = 0;
    for (let i = 0; i < N; i++) {
      const s0 = (i + 0.5) / N;
      if (s0 > head) break;
      const drift = head >= 1 ? (s0 + clock * 0.045) % 1 : s0;
      curve.getPointAt(drift, at);
      const wide = 0.05 + 0.2 * Math.sin(Math.PI * Math.min(1, drift * 1.6));
      const jx = (rnd(i) - 0.5) * wide * 2, jy = (rnd(i + 1) - 0.5) * wide * 1.4, jz = (rnd(i + 2) - 0.5) * (0.3 + wide * 2.4);
      cloud.userData.set(n++, at.x + jx, at.y + jy, jz, 0.13 + 0.14 * rnd(i + 3), 0.34 + 0.3 * rnd(i + 4));
    }
    cloud.userData.commit(n);
  };

  let guess = null, phase = 'guess', head = 0, clock = 0, rows = [];
  const report = () => { lab.rows = rows; table(rows); opts.onRecord?.(rows); };
  const MARKS = [[0.3, '데운 곳', '위로 올라가요'], [0.56, '물의 위쪽', '옆으로 퍼져요'], [0.84, '데우지 않은 쪽', '아래로 내려와요']];
  const dropHome = () => { dropper.position.set(...DROP_HOME); dropper.rotation.set(0, 0, 0.0); };
  const cupHome = () => { cup.position.set(CUP_HOME[0], 0, CUP_HOME[1]); cupSign.visible = true; };
  const guide = () => {
    need(el, null);
    if (phase === 'dye') hint({ from: () => dropper.localToWorld(new THREE.Vector3(0, 1.6, 0)), to: () => new THREE.Vector3(XD, BOTTOM + 1.6, 0), label: '바닥 한쪽에 넣어요', far: 0.85 });
    else if (phase === 'heat') hint({ from: () => cup.localToWorld(new THREE.Vector3(0, 1.0, 0)), to: () => new THREE.Vector3(side * XD, 0.9, 0), label: '색소 밑에 놓아요', far: 0.85 });
    else hint(null);
  };
  function addDye(x) {
    phase = 'busy'; hint(null); side = x < 0 ? -1 : 1;
    const from = dropper.position.clone(), over = new THREE.Vector3(side * XD, TOP + 0.5, 0), down = new THREE.Vector3(side * XD, BOTTOM + 0.3, 0);
    lab.tween(0.4, (u) => { dropper.position.lerpVectors(from, over, u); }, () => lab.tween(0.6, (u) => { dropper.position.lerpVectors(over, down, u); }, () => {
      dot.visible = true; dot.position.set(side * XD, BOTTOM + 0.12, 0);
      lab.tween(0.8, (u) => { dot.scale.set(0.34 * u + 0.02, 0.1 * u + 0.01, 0.34 * u + 0.02); }, () => {
        lab.tween(0.5, (u) => { dropper.position.lerpVectors(down, over, u); }, () => {
          const up = dropper.position.clone(), home = new THREE.Vector3(...DROP_HOME);
          lab.tween(0.5, (u) => { dropper.position.lerpVectors(up, home, u); }, () => {
            phase = 'heat'; step(2); lab.state('heat'); read('dye', '바닥에 있어요');
            tip('색소가 바닥에 가라앉아 있어요. 따뜻한 물컵을 끌어 색소 바로 밑에 놓아요.'); guide();
          });
        });
      });
    }));
  }
  function warm() {
    phase = 'busy'; hint(null); cupSign.visible = false;
    const from = cup.position.clone(), front = new THREE.Vector3(side * XD, 0, 1.7), to = new THREE.Vector3(side * XD, 0, 0);
    lab.tween(0.4, (u) => { cup.position.lerpVectors(from, front, u); }, () => lab.tween(0.5, (u) => { cup.position.lerpVectors(front, to, u); }, () => {
      phase = 'flow'; head = 0; makeCurve(); lab.state('flow'); read('dye', '움직여요'); if (reduced()) head = 0.999;
      tip('색소가 어느 쪽으로 움직이는지 눈으로 따라가요.');
    }));
  }
  function done() {
    phase = 'done'; lab.state('done'); step(3); read('dye', '빙 돌아요');
    tip(`따뜻해진 물은 위로 올라가고, 위에 있던 물은 아래로 내려와요. 이렇게 열이 이동하는 것이 대류예요. ${guess === 'up' ? '예상이 맞았어요!' : '색소는 위로 올라갔어요.'}`);
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; head = 0; side = 0; curve = null; rows = [];
    dropHome(); cupHome(); dot.visible = false; cloud.userData.commit(0); read('dye', '?'); report(); step(0); need(el, null); hint(null); lab.state('guess');
    tip('비커 바닥 한쪽에 색소를 넣고 그 밑을 따뜻하게 해요. 색소는 어떻게 움직일까요?');
  }
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => {
      if (phase === 'guess' || phase === 'dye') return ray.intersectObject(dropGrab).length ? { d: true } : null;
      if (phase === 'heat') return ray.intersectObject(cupGrab).length ? { c: true } : null;
      return null;
    },
    down: (h, ray) => {
      if (!guess) { tip('먼저 색소가 어떻게 움직일지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      const obj = h.d ? dropper : cup;
      const at = h.d ? onWall(THREE, ray, obj.position.z, pt) : onFloor(THREE, ray, 0.8, pt);
      h.z = obj.position.z;
      h.off = at ? (h.d ? [obj.position.x - at.x, obj.position.y - at.y] : [obj.position.x - at.x, obj.position.z - at.z]) : [0, 0];
      hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      if (h.d) {
        const at = onWall(THREE, ray, h.z, pt); if (!at) return;
        const x = clamp(at.x + h.off[0], -2.6, 3.1), y = clamp(at.y + h.off[1], BOTTOM + 0.2, TOP + 1.2), inside = Math.abs(x) < R - 0.2;
        dropper.position.set(x, y, inside ? 0 : h.z);
      } else {
        const at = onFloor(THREE, ray, 0.8, pt); if (!at) return;
        cup.position.set(clamp(at.x + h.off[0], -2.3, 2.3), 0, clamp(at.z + h.off[1], 0, 3.2));
      }
    },
    up: (h) => {
      if (h.locked) return;
      if (h.d) {
        const p = dropper.position;
        if (Math.abs(p.x) < R - 0.2 && p.y < TOP) { addDye(p.x); return; }
        dropHome(); tip('스포이트 끝을 비커 물속 바닥 가까이 끌어요.');
      } else {
        const p = cup.position;
        if (p.z < 1.9 && Math.abs(p.x - side * XD) < 0.75) { warm(); return; }
        const other = p.z < 1.9 && Math.abs(p.x) < 2;
        cupHome(); tip(other ? '색소가 있는 쪽 바로 밑에 놓아요.' : '물컵을 비커 밑으로 더 끌어요.');
      }
      guide();
    },
  });
  const start = (k) => {
    if (guess) return;
    guess = k; phase = 'dye'; step(1); lab.state('dye');
    tip('좋아요! 스포이트를 끌어 비커 바닥의 왼쪽이나 오른쪽에 색소를 넣어요.'); guide();
  };
  onChoose(lab, el, { guess: start, again: reset });
  lab.frames.add((dt) => {
    clock += dt;
    steam.forEach((m, k) => { const f = (clock * 0.35 + rnd(k)) % 1; m.visible = phase !== 'flow' && phase !== 'done'; m.position.set((k - 2) * 0.17, 1.35 + f * 0.8, 0); m.scale.setScalar(0.4 + f * 0.5); m.material.opacity = 0.34 * (1 - f); });
    if ((phase === 'flow' || phase === 'done') && curve) {
      head = Math.min(1.02, head + dt / FLOW);
      flowDraw(head, clock);
      dot.scale.setScalar(Math.max(0.01, 0.34 * (1 - head))); dot.scale.y *= 0.3;
      while (phase === 'flow' && rows.length < MARKS.length && head >= MARKS[rows.length][0]) { rows = [...rows, MARKS[rows.length].slice(1)]; report(); }
      if (phase === 'flow' && head >= 1) done();
    }
  });
  stage.fitMargin = 1.0;
  stage.setView({ theta: 0, phi: 1.3, frame: [[-2.45, 0, -1.2], [3.35, 5.25, 3.7]] });
  reset();

  // ── 자동 모드: 왼쪽 바닥에 색소를 넣고 그 밑에 따뜻한 물컵을 놓는다
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      if (guess || phase !== 'guess') click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await wait(800);
      if (phase === 'dye') { hint(null); say('색소를 비커 바닥 한쪽에 넣어요.'); addDye(-1); }
      await until(() => phase === 'heat', 15000);
      hint(null); await wait(1800);
      if (phase === 'heat') { say('따뜻한 물컵을 색소 바로 밑에 놓아요.'); warm(); }
      await until(() => phase === 'done', 60000);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause: () => {}, dispose: lab.dispose,
    at: (what, i) => lab.screenOf(what === 'dropper' ? dropper.localToWorld(new THREE.Vector3(0, 1.6, 0)) : what === 'in' ? new THREE.Vector3((i || 1) * XD, BOTTOM + 1.9, 0) : what === 'cup' ? cup.localToWorld(new THREE.Vector3(0, 1.0, 0)) : new THREE.Vector3((i || 1) * XD, 0.8, 0)),
  };
}
