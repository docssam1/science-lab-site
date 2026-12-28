// 3-2 1단원 「용기를 바꾸면 나무토막은 / 주스의 모양과 양은 어떻게 될까요?」
// 나무토막을 그릇 세 개에 차례로 옮겨 담고, 주스를 부었다가 처음 컵에 다시 담아 높이를 빨간 선과 견준다.
import { autoRun } from './auto-run.js';
import { dragger, onFloor, shadows, proxy, deskMat, clamp } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const R = 0.74, LINE = 1.35, VOL = Math.PI * R * R * LINE, DRAG = 2.7, CUBE = 0.68;
const BOWLS = [
  { key: 'tall', name: '긴 그릇', x: -2.35, z: -0.9, h: 3.1, r: 0.55, area: Math.PI * 0.52 * 0.52 },
  { key: 'pan', name: '넓적한 접시', x: 0.05, z: -0.9, h: 0.9, r: 1.12, area: Math.PI * 1.1 * 1.1 },
  { key: 'box', name: '네모난 그릇', x: 2.55, z: -0.9, h: 1.4, r: 0.9, area: 1.76 * 1.76 },
];
const CUP = { x: -1.3, z: 3.25 }, BLOCK = { x: 1.4, z: 3.0 };

export async function mountStateShape(el, opts = {}) {
  const lab = await open321(el, {
    name: 'state-shape', aria: '그릇 세 개와 주스가 든 컵, 나무토막. 끌어서 그릇에 옮겨 담아요.',
    steps: ['예상하기', '담아 보기', '알아보기'],
    choices: choice('low', '낮아져요') + choice('same', '처음과 같아요') + choice('high', '높아져요'),
    cells: [['thing', '지금 그릇'], ['height', '처음 컵의 주스']],
    buttons: `<button type="button" class="btn primary" data-act="back" hidden>처음 컵에 다시 담기</button>${AGAIN}`,
    head: ['그릇', '나무토막 모양', '주스 모양', '컵에 다시 담으면'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const [M, G, W] = await Promise.all([import('../tools/textbook-3d/parts-s32-u01.js'), import('../tools/textbook-3d/parts-gas.js'), import('../tools/textbook-3d/parts-water.js')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 8.6, 8.2, { z: 1.3, color: 0xe4d2ae });

  const juiceMat = () => new THREE.MeshPhysicalMaterial({ color: 0xf29a2e, roughness: 0.12, transparent: true, opacity: 0.84, clearcoat: 1, depthWrite: false });
  const topMat = () => new THREE.MeshBasicMaterial({ color: 0xffc367, toneMapped: false });
  // 바닥에서 h 높이까지 차는 주스. set(h)로 높이를 바꾼다.
  const juice = (parent, shape, size) => {
    const g = new THREE.Group(); g.position.y = 0.07; parent.add(g);
    const body = new THREE.Mesh(shape === 'box' ? new THREE.BoxGeometry(size, 1, size) : new THREE.CylinderGeometry(size, size, 1, 64), juiceMat());
    const top = new THREE.Mesh(shape === 'box' ? new THREE.PlaneGeometry(size, size) : new THREE.CircleGeometry(size, 64), topMat());
    top.rotation.x = -Math.PI / 2; body.renderOrder = 2; top.renderOrder = 3; g.add(body, top);
    const set = (h) => { g.visible = h > 0.012; body.scale.y = Math.max(0.001, h); body.position.y = h / 2; top.position.y = h + 0.002; g.userData.h = h; };
    set(0); return set;
  };

  const bowls = BOWLS.map((b) => {
    const g = b.key === 'tall' ? M.tall(world, b.x, b.z, b.r, b.h) : b.key === 'pan' ? M.pan(world, b.x, b.z, b.r, b.h) : M.sqbox(world, b.x, b.z, b.r * 2, b.h);
    const fill = juice(g, b.key === 'box' ? 'box' : 'round', b.key === 'box' ? 1.76 : b.r - 0.025);
    plate(lab, world, b.name, 2.05, 0.74, { x: b.x, y: 0.3, z: b.z + 1.3, rx: -0.85 });
    return { ...b, g, fill, level: VOL / b.area, wood: false, poured: false };
  });
  const cup = new THREE.Group(); cup.position.set(CUP.x, 0, CUP.z); world.add(cup);
  W.beaker(cup, 0, 0, 0, { r: R + 0.04, h: 2.0, spout: false, marks: false });
  const cupFill = juice(cup, 'round', R);
  const mark = P.torus(cup, R + 0.06, 0.028, new THREE.MeshBasicMaterial({ color: 0xd23b2f, toneMapped: false }), 0, 0.07 + LINE, 0);
  mark.rotation.x = Math.PI / 2; mark.renderOrder = 8;
  proxy(THREE, cup, 2, 2.6, 2, 0, 1.2, 0);
  plate(lab, world, '처음 컵', 1.7, 0.74, { x: CUP.x, y: 0.3, z: CUP.z + 1.25, rx: -0.85 });

  const block = new THREE.Group(); world.add(block);
  M.wood(block, CUBE, CUBE, CUBE, 0, 0, 0, { turn: 0.45 });
  proxy(THREE, block, 1.5, 1.6, 1.5, 0, 0.1, 0);
  plate(lab, world, '나무토막', 1.85, 0.74, { x: BLOCK.x, y: 0.3, z: BLOCK.z + 1.25, rx: -0.85 });
  shadows(world);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 1, 16), juiceMat());
  stream.visible = false; stream.userData.noFrame = true; stream.renderOrder = 4; world.add(stream);

  let guess = null, phase = 'guess', busy = false, inBowl = null;
  const blockHome = () => new THREE.Vector3(BLOCK.x, CUBE / 2 + 0.01, BLOCK.z);
  const cupHome = new THREE.Vector3(CUP.x, 0, CUP.z);
  const backBtn = el.querySelector('[data-act="back"]');
  const report = () => {
    const rows = bowls.filter((b) => b.wood || b.poured || b === inBowl).map((b) => [b.name, b.wood ? '그대로' : '?', b.poured || b === inBowl ? '그릇 모양' : '?', b.poured ? '빨간 선까지' : '?']);
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
  };
  const fly = (obj, to, sec, done) => {
    const from = obj.position.clone();
    lab.tween(sec, (u) => {
      const e = u * u * (3 - 2 * u);
      obj.position.lerpVectors(from, to, e); obj.position.y += Math.sin(Math.PI * e) * 0.5;
    }, done);
  };
  const guide = () => {
    if (phase === 'wood') {
      const b = bowls.find((x) => !x.wood);
      if (b) hint({ from: () => block, to: () => new THREE.Vector3(b.x, b.h + 0.5, b.z), label: '나무토막을 끌어 담아요', far: 0.8 });
      else hint(null);
    } else if (phase === 'juice') {
      const b = bowls.find((x) => !x.poured);
      if (b && !inBowl) hint({ from: () => cup.localToWorld(new THREE.Vector3(0, 1.0, 0)), to: () => new THREE.Vector3(b.x, b.h + 0.5, b.z), label: '컵을 끌어 부어요', far: 0.8 });
      else hint(null);
    } else hint(null);
  };

  // from 그릇을 to 그릇 위로 기울여 붓는다. 높이는 넓이에 맞춰 바뀌어 양이 그대로다.
  function pour(src, dst, done) {
    busy = true; hint(null);
    const home = src.isCup ? cupHome.clone() : new THREE.Vector3(src.x, 0, src.z), side = dst.x < src.x ? 1 : -1;
    const tilt = src.isCup ? 1.15 : 0.85;
    const lip = src.r + 0.1, top = Math.max(dst.h, 1.2) + 0.55;
    const edge = src.isCup ? 2.0 : src.h;
    const over = new THREE.Vector3(dst.x + side * (lip * Math.cos(tilt) + edge * Math.sin(tilt) - 0.12), Math.max(0.3, top - edge * Math.cos(tilt) + lip * Math.sin(tilt)), dst.z);
    fly(src.g, over, 0.7, () => {
      lab.tween(0.35, (u) => { src.g.rotation.z = side * tilt * u; }, () => {
        const mouth = new THREE.Vector3(dst.x + side * 0.12, top, dst.z);
        stream.visible = true;
        lab.tween(1.1, (u) => {
          src.fill(src.level * (1 - u)); dst.fill(dst.level * u);
          const low = 0.1 + dst.level * u, len = Math.max(0.05, mouth.y - low);
          stream.scale.y = len; stream.position.set(mouth.x, low + len / 2, mouth.z);
        }, () => {
          stream.visible = false;
          lab.tween(0.3, (u) => { src.g.rotation.z = side * tilt * (1 - u); }, () => fly(src.g, home, 0.6, () => { busy = false; done(); }));
        });
      });
    });
  }
  const cupVessel = () => ({ g: cup, fill: cupFill, level: LINE, x: CUP.x, z: CUP.z, h: 2.0, r: R, isCup: true });

  function putWood(b) {
    busy = true; hint(null);
    const to = new THREE.Vector3(b.x, 0.07 + CUBE / 2, b.z), from = block.position.clone(), mid = new THREE.Vector3(b.x, b.h + 0.6, b.z);
    lab.tween(0.3, (u) => block.position.lerpVectors(from, mid, u), () => lab.tween(0.55, (u) => block.position.lerpVectors(mid, to, u * u), () => {
      busy = false; b.wood = true; read('thing', b.name); report();
      if (bowls.every((x) => x.wood)) {
        tip(`${b.name}에서도 나무토막 모양은 그대로예요. 이제 주스를 부어 볼게요.`);
        busy = true;
        lab.tween(0.9, () => {}, () => fly(block, blockHome(), 0.7, () => { busy = false; phase = 'juice'; el.dataset.state = 'juice'; tip('주스가 든 컵을 끌어서 그릇에 부어요. 빨간 선은 처음 높이예요.'); guide(); }));
      } else { tip(`${b.name}에서도 나무토막 모양은 그대로예요. 다른 그릇에도 담아 봐요.`); guide(); }
    }));
  }
  function putJuice(b) {
    pour(cupVessel(), b, () => {
      inBowl = b; read('thing', b.name); read('height', '비었어요'); report();
      tip(`주스 모양이 ${b.name} 모양이 됐어요. 양이 줄었을까요? 처음 컵에 다시 담아 봐요.`);
      backBtn.hidden = false; need(el, '[data-act="back"]');
    });
  }
  function back() {
    const b = inBowl; if (!b || busy) return;
    backBtn.hidden = true; need(el, null); lab.show();
    tip('처음 컵에 다시 부어요. 높이를 잘 봐요.');
    pour(b, cupVessel(), () => {
      inBowl = null; b.poured = true; read('height', '빨간 선까지'); report();
      if (bowls.every((x) => x.poured)) finish();
      else { tip('주스가 빨간 선까지 그대로 찼어요. 다른 그릇에도 부어 봐요.'); guide(); }
    });
  }
  function finish() {
    phase = 'done'; step(2); el.dataset.state = 'done'; hint(null);
    tip(`고체인 나무토막은 모양이 그대로, 액체인 주스는 모양만 바뀌고 양은 그대로예요. ${guess === 'skip' ? '' : guess === 'same' ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; busy = false; inBowl = null;
    bowls.forEach((b) => { b.wood = false; b.poured = false; b.g.position.set(b.x, 0, b.z); b.g.rotation.z = 0; b.fill(0); });
    cup.position.copy(cupHome); cup.rotation.z = 0; cupFill(LINE); block.position.copy(blockHome()); stream.visible = false;
    backBtn.hidden = true; need(el, null); report(); read('thing', '?'); read('height', '빨간 선까지'); step(0); hint(null); el.dataset.state = 'guess';
    tip('주스를 다른 그릇에 옮겼다가 처음 컵에 다시 담아요. 주스의 높이는 어떻게 될까요?');
  }

  const pt = new THREE.Vector3();
  const centre = (b) => new THREE.Vector3(b.x, b.h * 0.6, b.z);
  dragger(el, lab, {
    pick: (ray) => {
      if (busy || inBowl || phase === 'done') return null;
      if (phase === 'juice') return ray.intersectObject(cup, true).length ? { o: cup, y: 0 } : null;
      return ray.intersectObject(block, true).length ? { o: block, y: CUBE / 2 } : ray.intersectObject(cup, true).length ? { o: cup, y: 0 } : null;
    },
    down: (h) => {
      if (!guess) { tip('먼저 주스 높이가 어떻게 될지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      if (phase === 'wood' && h.o === cup) { tip('나무토막을 먼저 그릇에 담아 봐요.'); h.locked = true; return; }
      h.start = h.o.position.clone(); hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onFloor(THREE, ray, DRAG, pt); if (!p) return;
      h.o.position.set(clamp(p.x, -3.2, 3.4), h.o === cup ? DRAG - 1.1 : DRAG, clamp(p.z, -2.2, 4.0)); h.moved = true;
      // 손가락(광선)에 가장 가까운 그릇
      let near = null;
      bowls.forEach((b) => { const d = ray.ray.distanceToPoint(centre(b)); if (d < 1.35 && (!near || d < near.d)) near = { b, d }; });
      h.over = near?.b || null;
    },
    up: (h) => {
      if (h.locked) return;
      const best = h.moved && h.over ? { b: h.over } : null;
      if (best && !(h.o === block ? best.b.wood : best.b.poured)) { if (h.o === block) putWood(best.b); else putJuice(best.b); return; }
      tip(best ? '그 그릇은 해 봤어요. 다른 그릇에 옮겨 봐요.' : '그릇 위까지 끌어다 놓아요.');
      busy = true; fly(h.o, h.start, 0.35, () => { busy = false; guide(); });
    },
  });
  const choose = (k) => {
    if (guess) return;
    guess = k; phase = 'wood'; step(1); el.dataset.state = 'wood';
    tip('좋아요! 먼저 나무토막을 끌어서 그릇에 담아 봐요.'); guide();
  };
  onChoose(lab, el, { guess: choose, again: reset, more: { back } });
  stage.setView({ theta: 0, phi: 0.76, frame: [[-3.4, 0, -1.9], [3.65, 3.2, 4.8]] });
  reset();

  // 자동 모드: 나무토막을 세 그릇에 담아 보고, 주스를 부었다가 처음 컵에 다시 담는다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || busy || inBowl || bowls.some((b) => b.wood || b.poured)) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      // 끌어다 놓기: 옮기는 동안에는 손으로 잡히지 않고, 그만두면 제자리로 돌아간다.
      const carry = async (obj, to, home, then) => {
        hint(null); busy = true;
        const from = obj.position.clone();
        let ok = false;
        try {
          await tween(1000, (u) => { obj.position.lerpVectors(from, to, u); obj.position.y = from.y + (to.y - from.y) * Math.min(1, u * 2); });
          ok = true; busy = false; then();
        } finally { if (!ok) { obj.position.copy(home); busy = false; } }
      };
      for (const b of bowls) {
        say(`${b.name}에 나무토막을 담아요.`);
        await carry(block, new THREE.Vector3(b.x, b.h + 0.8, b.z), blockHome(), () => putWood(b));
        await until(() => b.wood, 600000);
        say(`${b.name}에서도 나무토막 모양은 그대로예요.`);
        hint(null);
        await wait(1300);
      }
      await until(() => phase === 'juice', 600000);
      for (const b of bowls) {
        say(`주스를 ${b.name}에 부어요.`);
        await carry(cup, new THREE.Vector3(b.x, DRAG - 1.1, b.z), cupHome, () => putJuice(b));
        await until(() => inBowl === b && !busy, 600000);
        say(`주스 모양이 ${b.name} 모양이 됐어요. 양이 줄었을까요? 처음 컵에 다시 담아 볼게요.`);
        await wait(1600);
        click('[data-act="back"]');
        await until(() => b.poured && !busy, 600000);
        if (phase !== 'done') say('주스가 빨간 선까지 그대로 찼어요.');
        hint(null);
        await wait(1300);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i) => {
      if (what === 'block') return lab.screenOf(block);
      if (what === 'cup') return lab.screenOf(cup.localToWorld(new THREE.Vector3(0, 1.1, 0)));
      return lab.screenOf(centre(bowls[i]));
    },
  };
}
