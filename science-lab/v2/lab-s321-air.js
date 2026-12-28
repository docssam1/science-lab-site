// 3-2 1단원 「공기는 공간을 차지할까요?」 — 바닥에 휴지를 넣은 컵을 거꾸로 잡고 수조 바닥까지 눌렀다가 들어 올린다.
// 먼저 막힌 컵(휴지가 젖지 않는다), 다음은 구멍 뚫린 컵(공기가 빠져나가고 물이 들어와 젖는다). 교재 그림 hole과 같은 차례.
import { autoRun } from './auto-run.js';
import { dragger, onWall, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const R = 0.86, H = 2.15, LEVEL = 3.0, TW = 5.4, TD = 2.9, TH = 3.7, UP = 3.45, FLOOR = 0.08, HOLE = 0.17;

export async function mountStateAir(el, opts = {}) {
  const lab = await open321(el, {
    name: 'state-air', aria: '물이 든 수조와 거꾸로 든 컵. 컵 속에 휴지가 있어요. 컵을 아래로 끌어 물에 눌러요.',
    steps: ['예상하기', '눌러 보기', '알아보기'],
    choices: choice('wet', '흠뻑 젖어요') + choice('dry', '안 젖어요'),
    cells: [['tissue', '컵 속 휴지'], ['bubble', '공기 방울']],
    buttons: AGAIN,
    head: ['컵', '휴지', '공기 방울'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const [M, G, W] = await Promise.all([import('../tools/textbook-3d/parts-s32-u01.js'), import('../tools/textbook-3d/parts-gas.js'), import('../tools/textbook-3d/parts-water.js')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 7.6, 5, { z: 0.4, color: 0xe4d2ae });
  const { tr, od, hoop } = G;

  G.trough(world, 0, 0, { w: TW, d: TD, h: TH, level: 0.07 });
  const water = od(new THREE.Mesh(new THREE.BoxGeometry(TW - 0.1, 1, TD - 0.1), tr(0x3f9fdc, 0.46)), 1);
  const surface = od(new THREE.Mesh(new THREE.PlaneGeometry(TW - 0.1, TD - 0.1), tr(W.W.top, 0.55)), 2);
  surface.rotation.x = -Math.PI / 2; world.add(water, surface);
  const cupName = plate(lab, world, '막힌 컵', 2.6, 0.7, { x: 0, y: 0.34, z: TD / 2 + 0.55, rx: -0.6 });
  shadows(world);

  // 컵: 입구가 y=0, 막힌 바닥이 위(y=H)
  const cup = new THREE.Group(); world.add(cup);
  const glassMat = tr(0xcde9f6, 0.2, { side: THREE.DoubleSide }), rim = tr(0x4f88a0, 0.96);
  const shell = (hole) => {
    const g = new THREE.Group();
    const prof = [[hole ? HOLE : 0.001, H], [R * 0.8, H], [R * 0.87, H - 0.1], [R, 0]].map((q) => new THREE.Vector2(...q));
    g.add(od(new THREE.Mesh(new THREE.LatheGeometry(prof, 72), glassMat), 10));
    for (const k of [-1, 1]) od(P.tube(g, [[k * R, 0, 0], [k * R * 0.87, H - 0.1, 0], [k * R * 0.79, H, 0]], 0.03, rim), 12);
    od(hoop(g, 0, 0, 0, R, 0.055, rim), 12); od(hoop(g, 0, H, 0, R * 0.8, 0.04, rim), 12);
    if (hole) od(hoop(g, 0, H + 0.01, 0, HOLE, 0.05, P.matte(0x2c3640)), 13);
    cup.add(g); return g;
  };
  const shells = [shell(false), shell(true)];
  const paper = new THREE.Group(); cup.add(paper);
  M.tissue(paper, 0, 0, 0, 1.08);
  const paperMat = paper.children[0].children[0].material;
  paperMat.transparent = true;
  paper.children[0].children[0].renderOrder = 14;
  const air = od(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.82, R * 0.9, 1, 48), tr(0xffffff, 0.78)), 3);
  const inner = od(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.88, R * 0.95, 1, 48), tr(0x2f86c0, 0.7)), 4);
  const innerTop = od(new THREE.Mesh(new THREE.CircleGeometry(R * 0.9, 48), tr(0x8fd0ee, 0.95)), 5);
  innerTop.rotation.x = -Math.PI / 2; air.userData.noFrame = inner.userData.noFrame = innerTop.userData.noFrame = true;
  world.add(air, inner, innerTop);
  const grab = proxy(THREE, cup, R * 2.5, H + 0.5, R * 2.5, 0, H / 2, 0);
  const bubbles = Array.from({ length: 9 }, () => { const g = new THREE.Group(); g.visible = false; g.userData.noFrame = true; M.bubble(g, 0, 0, 0, 0.17); world.add(g); return g; });
  const airTag = lab.KIT.label('공기', { size: 0.42 }); airTag.visible = false; world.add(airTag);

  let guess = null, cupNo = 0, y = UP, inside = 0, soaked = false, touched = false, told = false, clock = 0, done = [], wait = false;
  const lvl = () => {
    const under = clamp(LEVEL - y, 0, H);
    return LEVEL + Math.PI * R * R * Math.max(0, under - inside) / (TW * TD);
  };
  const report = () => {
    const rows = done.map((r) => [r.cup, r.tissue, r.bubble]);
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
  };
  const paintPaper = () => { paperMat.color.setHex(soaked ? 0x6f9fc4 : 0xffffff); paper.scale.set(1, soaked ? 0.72 : 1, 1); };
  function draw() {
    cup.position.y = y;
    const L = lvl(), h = L - 0.06;
    water.scale.y = h; water.position.y = 0.06 + h / 2; surface.position.y = L + 0.006;
    paper.position.y = H - 0.46;
    const inH = Math.min(inside, H - 0.03);
    inner.visible = innerTop.visible = inH > 0.015;
    inner.scale.y = Math.max(0.001, inH); inner.position.y = y + inH / 2; innerTop.position.y = y + inH;
    const top = Math.min(L, y + H - 0.03), bottom = y + inH, a = top - bottom;
    air.visible = a > 0.02; air.scale.y = Math.max(0.001, a); air.position.y = bottom + a / 2;
  }
  const guide = () => {
    if (wait || guess === null || done.length >= 2) return hint(null);
    const from = () => cup.localToWorld(new THREE.Vector3(0, H * 0.55, 0));
    if (!touched) hint({ from, to: () => new THREE.Vector3(0, 0.6, 0), label: '아래로 끝까지 눌러요', far: 0.8 });
    else if (cupNo === 1 && !told) hint(null);
    else hint({ from, to: () => new THREE.Vector3(0, UP + H * 0.8, 0), label: '다시 들어 올려요', far: 0.8 });
  };
  function setCup(n) {
    cupNo = n; shells[0].visible = n === 0; shells[1].visible = n === 1;
    cupName.userData.say(n ? '구멍 뚫린 컵' : '막힌 컵');
    y = UP; inside = 0; soaked = false; touched = false; told = false; paintPaper(); draw();
  }
  function lifted() {
    const hole = cupNo === 1;
    done.push({ cup: hole ? '구멍 뚫린 컵' : '막힌 컵', tissue: soaked ? '젖었어요' : '안 젖었어요', bubble: hole ? '올라와요' : '안 나와요' });
    report(); read('tissue', soaked ? '젖었어요' : '안 젖었어요'); read('bubble', hole ? '올라왔어요' : '안 나왔어요');
    wait = true; hint(null);
    if (!hole) {
      tip('휴지가 젖지 않았어요! 이번에는 바닥에 구멍을 낸 컵으로 해 봐요.');
      lab.tween(2.2, () => {}, () => { wait = false; setCup(1); read('tissue', '?'); read('bubble', '?'); tip('구멍 뚫린 컵이에요. 끝까지 눌렀다가 들어 올려요.'); guide(); });
    } else {
      step(2); el.dataset.state = 'done';
      airTag.visible = false;
      tip(`막힌 컵은 공기가 자리를 차지해서 안 젖어요. 구멍이 있으면 공기가 빠져나가고 물이 들어와 젖어요. ${guess === 'skip' ? '' : guess === 'dry' ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
    }
  }
  function moveTo(ny) {
    y = clamp(ny, FLOOR, UP); draw();
    if (!touched && y <= FLOOR + 0.12) {
      touched = true; y = FLOOR; draw();
      tip(cupNo ? '바닥까지 눌렀어요. 공기 방울이 다 올라올 때까지 지켜봐요.' : '바닥까지 눌렀어요. 물이 어디까지 들어왔는지 보고, 들어 올려요.');
      if (cupNo === 0) { airTag.visible = true; airTag.position.set(R + 0.75, y + H * 0.55, 0); }
      guide();
    }
    if (y > FLOOR + 0.12) airTag.visible = false;
  }
  function reset() {
    lab.clear(); guess = null; done = []; wait = false; airTag.visible = false;
    report(); setCup(0); read('tissue', '?'); read('bubble', '?'); step(0); hint(null); el.dataset.state = 'guess';
    tip('휴지를 넣은 컵을 거꾸로 들고 물속에 똑바로 눌러요. 휴지는 어떻게 될까요?');
  }

  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (!wait && done.length < 2 && ray.intersectObject(grab).length ? {} : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 휴지가 어떻게 될지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      h.from = (onWall(THREE, ray, 0, pt)?.y ?? y) - y; hint(null);
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, 0, pt); if (!p) return;
      moveTo(p.y - h.from);
    },
    up: (h) => { if (!h.locked) release(); },
  });
  // 컵에서 손을 뗀다: 다 들어 올렸으면 휴지를 확인한다
  function release() {
      if (touched && y >= LEVEL + 0.1 && cupNo === 1 && !soaked) { touched = false; tip('방울이 다 올라오기 전에 들었어요. 바닥까지 눌러 잠깐 기다려요.'); guide(); return; }
      if (touched && y >= LEVEL + 0.1) { lab.tween(0.3, (u) => { y = y + (UP - y) * u; draw(); }, lifted); return; }
      if (!touched) tip('더 아래까지! 컵을 바닥까지 눌러요.');
      else if (y > FLOOR + 0.3) tip('컵을 물 위로 다 들어 올려요.');
      guide();
  }
  const choose = (k) => {
    if (guess) return;
    guess = k; step(1); el.dataset.state = 'test';
    tip('좋아요! 컵을 잡고 아래로 끌어 물속에 눌러요.'); guide();
  };
  onChoose(lab, el, { guess: choose, again: reset });
  lab.frames.add((dt) => {
    clock += dt;
    const under = clamp(LEVEL - y, 0, H);
    let want = cupNo ? (y + H > LEVEL ? under : H) : under * 0.14;
    if (!cupNo) inside = want;
    else {
      // 구멍 컵: 공기가 빠지는 만큼 천천히 차오르고, 들어 올리면 물이 빠져나온다
      if (want > inside) inside = reduced() ? want : Math.min(want, inside + dt * 0.7);
      else inside = want;
      if (inside > H - 0.75 && !soaked) { soaked = true; paintPaper(); }
      if (touched && soaked && !told && want - inside <= 0.04 && y < LEVEL - 1) { told = true; tip('공기가 빠져나가고 물이 들어왔어요. 이제 컵을 들어 올려요.'); guide(); }
    }
    const leaking = cupNo === 1 && under > 0.2 && want - inside > 0.04;
    const hy = y + H;
    bubbles.forEach((b, i) => {
      b.visible = leaking && hy < LEVEL;
      if (!b.visible) return;
      const f = (clock * 0.9 + i / bubbles.length) % 1;
      b.position.set(Math.sin(i * 2.3 + clock * 3) * 0.14 * (0.3 + f), hy + 0.08 + (lvl() - hy) * f, 0.05);
      b.scale.setScalar(0.6 + 0.8 * ((i * 7) % 5) / 5);
    });
    draw();
  });
  stage.setView({ theta: 0, phi: 1.34, frame: [[-2.85, 0, -1.5], [2.85, 5.75, 2.3]] });
  reset();

  const wait_ = () => wait;   // 컵을 바꾸는 중(자동 모드의 wait와 이름이 겹쳐 따로 읽는다)
  // 자동 모드: 막힌 컵, 구멍 뚫린 컵 차례로 바닥까지 눌렀다가 들어 올린다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || done.length || touched || y !== UP) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      const go = async (to, ms) => { const from = y; hint(null); await tween(ms, (u) => moveTo(from + (to - from) * u)); };
      say('휴지를 넣은 막힌 컵을 똑바로 눌러요.');
      await go(FLOOR, 2500);
      say('바닥까지 눌렀어요. 물이 컵 속 어디까지 들어왔는지 봐요.');
      hint(null); await wait(3000);
      say('컵을 똑바로 들어 올려요.');
      await go(UP, 2200); release();
      await until(() => done.length === 1, 600000);
      say('휴지가 젖지 않았어요! 이번에는 바닥에 구멍을 낸 컵으로 해 봐요.');
      await until(() => cupNo === 1 && !wait_(), 600000);
      await wait(1500);
      say('구멍 뚫린 컵을 눌러요. 공기 방울을 지켜봐요.');
      await go(FLOOR, 2500);
      hint(null);
      await until(() => told, 600000);
      say('공기가 빠져나가고 물이 들어왔어요.');
      hint(null); await wait(2500);
      await go(UP, 2200); release();
      await until(() => done.length === 2, 600000);
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what) => lab.screenOf(new THREE.Vector3(0, what === 'cup' ? y + H * 0.55 : what === 'bottom' ? FLOOR + H * 0.55 : UP + H * 0.55, 0)),
    state: () => ({ y, inside, soaked, touched }),
  };
}
