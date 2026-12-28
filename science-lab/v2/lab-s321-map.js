// 3-2 2단원 「육지와 바다 가운데 어느 쪽이 더 넓을까요?」 — 교재와 같은 지도, 같은 칸(가로 10 × 세로 5).
// 땅이 더 넓은 칸을 눌러 노랑으로, 남은 칸은 문질러 파랑으로 칠하고 칸 수를 견준다. 칸의 땅·바다는 교재 그림과 같다.
import { autoRun } from './auto-run.js';
import { dragger, deskMat } from './lab-mag-common.js';
import { open321, choice, onChoose, need, AGAIN } from './lab-s321-common.js';

const MAP = 'https://docssam1.github.io/science-lab-assets/textbook/s32-u02/world-ea.jpg';
const LAND = [[1, 2, 3, 4, 7, 8], [0, 1, 2, 3], [1, 9], [1, 4, 9], []];
const COLS = 10, ROWS = 5, NLAND = LAND.reduce((n, r) => n + r.length, 0);
const cx = (i) => -COLS / 2 + i + 0.5, cy = (j) => ROWS / 2 - j - 0.5;

export async function mountEarthMap(el, opts = {}) {
  const lab = await open321(el, {
    name: 'earth-map', aria: '가로 10칸, 세로 5칸으로 나눈 세계 지도. 칸을 눌러 색칠해요.',
    steps: ['예상하기', '색칠하기', '세어 보기'],
    choices: choice('land', '육지가 더 넓어요') + choice('sea', '바다가 더 넓어요'),
    cells: [['land', '노랑(육지)'], ['sea', '파랑(바다)'], ['all', '칠한 칸']],
    buttons: `<button type="button" class="btn" data-act="help" hidden>한 칸 알려 줘요</button>${AGAIN}`,
    head: ['구분', '칸 수'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  let tex;
  try { tex = await new THREE.TextureLoader().setCrossOrigin('anonymous').loadAsync(MAP); } catch { tex = null; }
  if (!el.isConnected) return {};
  if (!tex) { el.innerHTML = '<div class="lab3d"><p class="lab3d-tip">지도를 불러오지 못했어요. 새로 고침해 주세요.</p></div>'; return {}; }
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 12, 3, { color: 0xe4d2ae });

  const board = new THREE.Group(); board.position.set(0, ROWS / 2 + 0.45, 0); board.rotation.x = -0.14; world.add(board);
  const wood = P.matte(0xa9743f, { roughness: 0.55 });
  P.box(board, COLS + 0.36, ROWS + 0.36, 0.18, wood, 0, 0, -0.14, 0.08);
  const map = new THREE.Mesh(new THREE.PlaneGeometry(COLS, ROWS), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  board.add(map);
  const white = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  for (let i = 0; i <= COLS; i++) P.box(board, 0.035, ROWS, 0.012, white, -COLS / 2 + i, 0, 0.008, 0.001);
  for (let j = 0; j <= ROWS; j++) P.box(board, COLS, 0.035, 0.012, white, 0, -ROWS / 2 + j, 0.008, 0.001);
  for (const k of [-1, 1]) P.box(world, 0.34, 0.5, 0.9, wood, k * 3.6, 0.22, -0.2, 0.05);

  const tileMat = {
    land: new THREE.MeshBasicMaterial({ color: 0xffc72e, transparent: true, opacity: 0.88, toneMapped: false }),
    sea: new THREE.MeshBasicMaterial({ color: 0xa5dcff, transparent: true, opacity: 0.86, toneMapped: false }),
  };
  const tiles = [];
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const t = new THREE.Mesh(lab.KIT.roundedBoxGeometry(0.9, 0.9, 0.14, 0.05, 3), tileMat.sea);
    t.position.set(cx(i), cy(j), 0.09); t.visible = false; board.add(t);
    tiles.push({ i, j, t, land: LAND[j].includes(i), done: false });
  }
  const ring = (color) => {
    const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color, toneMapped: false });
    for (const k of [-1, 1]) { P.box(g, 0.98, 0.09, 0.06, m, 0, k * 0.46, 0, 0.02); P.box(g, 0.09, 0.98, 0.06, m, k * 0.46, 0, 0, 0.02); }
    g.visible = false; g.position.z = 0.22; board.add(g); return g;
  };
  const no = ring(0xe0352b), yes = ring(0xfff200);

  let guess = null, phase = 'guess', clock = 0, noT = 0;
  const count = (land) => tiles.filter((c) => c.done && c.land === land).length;
  const helpBtn = el.querySelector('[data-act="help"]');
  const report = () => {
    const rows = [];
    if (phase === 'sea' || phase === 'done') rows.push(['육지', `${NLAND}칸`]);
    if (phase === 'done') rows.push(['바다', `${COLS * ROWS - NLAND}칸`], ['모두', `${COLS * ROWS}칸`]);
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
  };
  const cells = () => { read('land', `${count(true)}칸`); read('sea', `${count(false)}칸`); read('all', `${count(true) + count(false)}칸`); };
  const at = (i, j) => tiles[j * COLS + i];
  function paint(c) {
    c.done = true; c.t.material = tileMat[c.land ? 'land' : 'sea']; c.t.visible = true;
    lab.tween(0.22, (u) => { c.t.position.z = 0.09 + Math.sin(u * Math.PI) * 0.22; });
    yes.visible = false; cells(); hint(null);
    if (phase === 'land' && count(true) === NLAND) {
      phase = 'sea'; helpBtn.hidden = true; el.dataset.state = 'sea'; report();
      tip(`땅이 더 넓은 칸은 ${NLAND}칸이에요. 이제 남은 칸을 손가락으로 쓱쓱 문질러 파랑을 칠해요.`);
      const next = tiles.find((t) => !t.done && t.j === 2 && t.i > 3);
      hint({ from: () => at(next.i, next.j).t, to: () => at(COLS - 2, next.j).t, label: '문질러 칠해요', far: 0.8 });
    } else if (phase === 'sea' && count(false) === COLS * ROWS - NLAND) finish();
  }
  function touch(c, tapped) {
    if (!c || c.done) return;
    if (phase === 'land') {
      if (!tapped) return;
      if (c.land) { paint(c); if (phase === 'land') tip(`좋아요! 땅이 더 넓은 칸을 또 찾아 눌러요. 지금 ${count(true)}칸이에요.`); return; }
      no.position.x = cx(c.i); no.position.y = cy(c.j); no.visible = true; noT = 1.1;
      tip('이 칸은 바다가 더 넓어요. 땅이 더 넓은 칸을 눌러요.');
    } else if (phase === 'sea') paint(c);
  }
  function finish() {
    phase = 'done'; step(2); el.dataset.state = 'done'; hint(null); report();
    const sea = COLS * ROWS - NLAND;
    tip(`바다 ${sea}칸, 육지 ${NLAND}칸! 바다가 ${sea - NLAND}칸 더 많아요. 지구는 바다가 더 넓어요. ${guess === 'skip' ? '' : guess === 'sea' ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }
  function reset() {
    lab.clear(); guess = null; phase = 'guess'; noT = 0;
    tiles.forEach((c) => { c.done = false; c.t.visible = false; c.t.position.z = 0.09; });
    no.visible = yes.visible = false; helpBtn.hidden = true; report(); cells(); step(0); hint(null); el.dataset.state = 'guess';
    tip('지도를 작은 칸으로 나눴어요. 육지와 바다 가운데 어느 쪽이 더 넓을까요?');
  }

  const pt = new THREE.Vector3(), plane = new THREE.Plane(), n = new THREE.Vector3();
  const cellAt = (ray) => {
    board.updateMatrixWorld();
    plane.setFromNormalAndCoplanarPoint(n.set(0, 0, 1).applyQuaternion(board.quaternion), board.position);
    if (!ray.ray.intersectPlane(plane, pt)) return null;
    board.worldToLocal(pt);
    const i = Math.floor(pt.x + COLS / 2), j = Math.floor(ROWS / 2 - pt.y);
    return i >= 0 && i < COLS && j >= 0 && j < ROWS ? at(i, j) : null;
  };
  dragger(el, lab, {
    pick: (ray) => (phase !== 'done' && cellAt(ray) ? {} : null),
    down: (h, ray) => {
      if (!guess) { tip('먼저 어느 쪽이 더 넓을지 골라요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      h.from = phase; h.last = cellAt(ray); touch(h.last, true);
    },
    move: (h, ray) => {
      if (h.locked || h.from !== 'sea') return;
      const c = cellAt(ray);
      if (c && c !== h.last) { h.last = c; touch(c, false); }
    },
    up: () => {},
  });
  const choose = (k) => {
    if (guess) return;
    guess = k; phase = 'land'; step(1); el.dataset.state = 'land'; helpBtn.hidden = false;
    tip('한 칸씩 살펴요. 땅이 바다보다 넓은 칸을 눌러 노랑으로 칠해요.');
    hint({ from: () => at(2, 0).t, to: () => at(2, 0).t, label: '땅이 넓은 칸을 눌러요' });
  };
  onChoose(lab, el, {
    guess: choose,
    again: reset,
    more: {
      help: () => {
        const c = tiles.find((t) => t.land && !t.done);
        if (!c || phase !== 'land') return;
        lab.show(); yes.position.x = cx(c.i); yes.position.y = cy(c.j); yes.visible = true;
        tip('노란 테두리 칸을 살펴봐요. 땅이 더 넓으면 눌러요.');
      },
    },
  });
  lab.frames.add((dt) => {
    clock += dt;
    if (noT > 0) { noT -= dt; if (noT <= 0) no.visible = false; }
    if (yes.visible) yes.scale.setScalar(1 + 0.07 * Math.sin(clock * 6));
  });
  stage.fitMargin = 0.99;
  stage.setView({ theta: 0, phi: 1.5, frame: [[-5.2, 0.3, -0.4], [5.2, ROWS + 0.65, 0.4]] });
  reset();

  // 자동 모드: 땅이 더 넓은 칸을 노랑으로, 남은 칸을 파랑으로 칠하고 칸 수를 견준다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until, click }) => {
      if (guess === 'skip' || tiles.some((c) => c.done)) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      hint(null);
      say('땅이 바다보다 넓은 칸을 노랑으로 칠해요.');
      for (const c of tiles.filter((t) => t.land)) { touch(c, true); hint(null); await wait(700); }
      say(`땅이 더 넓은 칸은 ${NLAND}칸이에요. 남은 칸은 파랑으로 칠해요.`);
      await wait(2500);
      // 문지르듯 한 줄씩 왔다 갔다
      for (let j = 0; j < ROWS; j++) for (let k = 0; k < COLS; k++) {
        const c = at(j % 2 ? COLS - 1 - k : k, j);
        if (c.done) continue;
        touch(c, false); await wait(260);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i) => lab.screenOf(tiles[i].t),
    cells: () => tiles.map((c) => c.land),
  };
}
