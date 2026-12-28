// 6-1 「산과 염기」 01 — 붉은 양배추 지시약은 어떤 색으로 변할까요?
// 색을 예상하고, 스포이트를 끌어 여덟 칸에 지시약을 다섯 방울씩 넣은 뒤, 붉은색 계열로 변한 칸을 골라 산성·염기성을 나눈다.
import { openKit, chip, ring, fall, tapper, spots, dragger, onActs, onFloor, proxy, shadows, deskMat, clamp } from './lab-s611-kit.js';
import { autoRun } from './auto-run.js';

const JUICE = 0x7a3a8c;
// 칸 차례: 왼쪽 위부터 오른쪽으로
const SOL = [
  { name: '식초', c: 0xe2ca72, o: 0.6, after: 0xd0306a, word: '붉은색', acid: true },
  { name: '비눗물', c: 0xf0f2ea, o: 0.95, after: 0x3d5fbd, word: '푸른색', acid: false },
  { name: '사이다', c: 0xd4e9ee, o: 0.35, after: 0xc04a96, word: '자홍색', acid: true },
  { name: '석회수', c: 0xd4e9ee, o: 0.35, after: 0x2f9a78, word: '초록색', acid: false },
  { name: '유리 세정제', c: 0x3fa9e6, o: 0.65, after: 0x2f9a78, word: '초록색', acid: false },
  { name: '레몬즙', c: 0xf0d248, o: 0.9, after: 0xd8204f, word: '붉은색', acid: true },
  { name: '수산화 나트륨', c: 0xd4e9ee, o: 0.35, after: 0xcdbb1e, word: '노란색', acid: false },
  { name: '묽은 염산', c: 0xd4e9ee, o: 0.35, after: 0xd8204f, word: '붉은색', acid: true },
];
const at = (i) => [i % 2 ? 0.62 : -0.62, -1.75 + Math.floor(i / 2) * 1.24];
const REST = [0.3, 0.45, -3.15];

export async function mountS611Redcab(el, opts = {}) {
  const GUESS = [['diff', '용액마다 색이<br>달라져요'], ['same', '모두 보라색<br>그대로예요']];
  const guessHtml = GUESS.map(([v, t]) => chip('guess', v, t, { cls: 'call' })).join('');
  const lab = await openKit(el, {
    name: 's611-redcab', aria: '여덟 가지 용액이 든 홈판과 붉은 양배추 지시약 스포이트. 스포이트를 칸으로 끌어 지시약을 넣어요.',
    steps: ['색 예상하기', '지시약 넣기', '성질 나누기'],
    choices: guessHtml,
    cells: [['n', '지시약 넣은 칸']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['용액', '지시약의 색', '성질'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const W = await import('../tools/textbook-3d/parts-water.js');
  const S52 = await import('../tools/textbook-3d/parts-s52-u01.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.52, frame: [[-2.55, 0, -3.3], [2.55, 2.3, 2.6]] });
  deskMat(lab, root, 6.4, 8.4, { z: -0.4 });
  P.box(root, 5.15, 0.34, 5.25, P.paint(0xf7f5ee, { roughness: 0.22 }), 0, 0.17, 0.12, 0.14);

  const cells = SOL.map((s, i) => {
    const [x, z] = at(i);
    P.cyl(root, 0.52, 0.52, 0.02, P.matte(0xddd9cd), x, 0.346, z);
    const mat = new THREE.MeshPhysicalMaterial({ color: s.c, roughness: 0.1, clearcoat: 1, transparent: true, opacity: s.o, depthWrite: false });
    const liq = P.cyl(root, 0.47, 0.47, 0.03, mat, x, 0.37, z); liq.renderOrder = 2;
    const rim = P.torus(root, 0.52, 0.04, P.paint(0xffffff), x, 0.375, z); rim.rotation.x = Math.PI / 2;
    const lab1 = KIT.label(s.name, { size: 0.27 }); lab1.position.set(x < 0 ? x - 1.22 : x + 1.22, 0.45, z); root.add(lab1);
    const mark = ring(lab, root, 0.6, x, 0.45, z, 0x243184);
    const foam = P.grp(root);
    if (s.name === '비눗물') for (let k = 0; k < 9; k++) W.ball(foam, x - 0.34 + (k % 4) * 0.08, 0.39, z - 0.2 + (k % 3) * 0.1, 0.055, 0.04, 0.055, P.paint(0xffffff, { roughness: 0.2 }));
    return { ...s, i, x, z, mat, mark, foam, done: false, picked: false };
  });

  // 지시약 컵과 스포이트
  W.beaker(root, 0, 0, -3.2, { r: 0.62, h: 0.95 });
  W.pool(P.grp(root, 0, 0, -3.2), 0.58, 0.05, 0.62, { color: JUICE, top: 0x9a5aa8, opacity: 0.85 });
  const tag = KIT.label('양배추 지시약', { size: 0.28 }); tag.position.set(-1.9, 0.6, -3.25); root.add(tag);
  const drp = P.grp(root, ...REST);
  S52.dropper(drp, 0, 0, 0, { fill: 1.5, color: JUICE, s: 0.62 });
  const grab = proxy(THREE, drp, 1.1, 2.4, 1.1, 0, 1.1, 0);
  shadows(root);

  let phase = 0, guess = '', busy = false, hover = -1, ordered = [];
  const count = () => cells.filter((c) => c.done).length;
  const data = () => ordered.map((c) => [c.name === '수산화 나트륨' ? '묽은 수산화 나트륨' : c.name, c.word, phase >= 3 ? (c.acid ? '산성' : '염기성') : '?']);
  const paint = () => {
    for (const c of cells) {
      const h = phase === 1 && hover === c.i && !busy;
      c.mark.visible = h || (phase >= 2 && c.picked);
      c.mark.material.color.set(h ? 0x2f9a4a : 0x243184);
    }
    read('n', `${count()} / 8`); el.dataset.n = String(count()); el.dataset.busy = busy ? '1' : '';
  };
  function move(where, sec, done, lean) {
    const a = drp.position.clone(), r = drp.rotation.z;
    lab.tween(sec, (u) => { const e = u * u * (3 - 2 * u); drp.position.lerpVectors(a, where, e); drp.position.y += Math.sin(Math.PI * e) * 0.45; drp.rotation.z = r + (lean - r) * e; }, done);
  }
  const rest = () => new THREE.Vector3(...REST);
  function home() { move(rest(), 0.4, () => { busy = false; paint(); guide(); }, -0.2); }
  function guide() {
    const next = cells.find((c) => !c.done);
    if (phase === 1 && next) hint({ from: () => grab, to: () => next.mark, far: 0.8, label: '칸으로 끌어요' });
    else hint(null);
  }
  const over = (c) => new THREE.Vector3(c.x, 1.2, c.z);
  function give(i) {
    const c = cells[i];
    if (busy || phase !== 1) return;
    if (c.done) { tip(`${c.name} 칸에는 벌써 넣었어요. 다른 칸에 넣어요.`); home(); return; }
    busy = true; hover = -1; hint(null); paint();
    move(over(c), 0.3, () => {
      const c0 = c.mat.color.clone(), mid = new THREE.Color(c.after), o0 = c.mat.opacity;
      let n = 0;
      const one = () => {
        n += 1; tip(`${c.name}에 지시약 ${n}방울…`);
        fall(lab, root, drp.position.clone(), new THREE.Vector3(c.x, 0.4, c.z), JUICE, () => {
          c.mat.color.lerpColors(c0, mid, n / 5); c.mat.opacity = o0 + (0.92 - o0) * (n / 5);
          if (n < 5) { one(); return; }
          c.done = true; c.foam.visible = false; ordered.push(c);
          table(data()); opts.onRecord?.(data());
          if (count() === 8) {
            phase = 2; step(2); lab.choose(chip('check', 'ok', '다 골랐어요, 확인', { cls: 'call' }));
            tip(`${c.name}${josa(c.name)} ${c.word}! 이제 붉은색 계열로 변한 칸을 모두 눌러요.`);
          } else tip(`${c.name} 칸은 ${c.word}으로 변했어요. 다른 칸에도 넣어요.`);
          home();
        }, 0.085);
      };
      one();
    }, 0);
  }
  const josa = (w) => ((w.charCodeAt(w.length - 1) - 0xac00) % 28 ? '은' : '는');
  function pickCell(i) {
    if (phase !== 2) return;
    cells[i].picked = !cells[i].picked; paint();
    const n = cells.filter((c) => c.picked).length;
    tip(n ? `${n}칸을 골랐어요. 다 골랐으면 확인을 눌러요.` : '붉은색 계열로 변한 칸을 모두 눌러요.');
  }
  function check() {
    if (phase !== 2) return;
    const red = cells.filter((c) => c.acid), sel = cells.filter((c) => c.picked);
    if (sel.length !== red.length || sel.some((c) => !c.acid)) {
      tip(sel.some((c) => !c.acid) ? '푸른색·초록색·노란색은 붉은색 계열이 아니에요. 다시 골라요.' : '붉은색 계열 칸이 더 있어요. 자홍색도 살펴봐요.');
      return;
    }
    phase = 3; table(data()); opts.onRecord?.(data()); lab.choose(''); paint();
    tip(`붉은색 계열은 산성, 푸른색·초록색·노란색 계열은 염기성이에요.${guess === 'skip' ? '' : ` (내 예상: ${guess === 'diff' ? '색이 달라져요' : '보라색 그대로'})`}`);
  }
  function reset() {
    lab.clear(); phase = 0; guess = ''; busy = false; hover = -1; ordered = [];
    for (const c of cells) { c.done = false; c.picked = false; c.mat.color.set(c.c); c.mat.opacity = c.o; c.foam.visible = true; }
    drp.position.copy(rest()); drp.rotation.z = -0.2;
    step(0); lab.choose(guessHtml); table([]); hint(null); paint();
    tip('보라색 지시약을 넣으면 여덟 용액의 색은 어떻게 될까요?');
  }
  const near = (ray) => {
    let best = -1, d = 0.75;
    const p = new THREE.Vector3();
    for (const c of cells) { p.set(c.x, 0.4, c.z); const q = ray.ray.distanceToPoint(p); if (q < d) { d = q; best = c.i; } }
    return best;
  };
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (phase === 1 && !busy && ray.intersectObject(grab, false).length ? 'dropper' : null),
    down: () => { hint(null); drp.rotation.z = 0; },
    move: (_, ray) => {
      hover = near(ray);
      if (hover >= 0) drp.position.copy(over(cells[hover]));
      else if (onFloor(THREE, ray, 0.4, pt)) drp.position.set(clamp(pt.x, -2.2, 2.2), 1.2, clamp(pt.z, -3.4, 2.4));
      paint();
    },
    up: () => { if (hover >= 0) give(hover); else home(); },
  });
  tapper(el, lab, (ray) => { if (busy || (phase !== 1 && phase !== 2)) return null; const i = near(ray); return i < 0 ? null : { i }; }, ({ i }) => (phase === 1 ? give(i) : pickCell(i)));
  onActs(lab, el, {
    guess: (b) => {
      if (phase !== 0) return;
      guess = b.dataset.v; phase = 1; step(1); lab.choose(''); guide(); lab.show();
      tip('스포이트를 끌어 한 칸에 놓아요. 지시약이 다섯 방울 떨어져요.');
    },
    reset,
    check,
  });
  spots(el, lab, (n) => (n === 'dropper' ? grab : cells[+n]?.mark || null));
  reset();
  // 자동 모드: 여덟 칸에 지시약을 넣는다. 붉은색 계열 고르기는 아이가 한다.
  const auto = autoRun(el, {
    say: tip, keep: '[data-act="guess"]',
    script: async ({ say, wait, until }) => {
      reset();
      say('색이 어떻게 될지 눌러서 예상해 봐요.');
      await until(() => phase === 1, 3500);
      if (phase === 0) { guess = 'skip'; phase = 1; step(1); lab.choose(''); paint(); lab.show(); }
      hint(null);
      for (let i = 0; i < cells.length; i++) {
        give(i);
        await until(() => cells[i].done && !busy, 30000); hint(null);
        await wait(1200);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return { get rows() { return data(); }, pause() {}, dispose: lab.dispose };
}
