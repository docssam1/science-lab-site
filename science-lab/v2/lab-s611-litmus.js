// 6-1 「산과 염기」 01 — 리트머스 종이와 페놀프탈레인 용액의 색은 어떻게 변할까요?
// 용액을 고른 뒤 스포이트를 끌어 푸른 종이·붉은 종이·시험관에 한 방울씩 떨어뜨리고, 산성인지 염기성인지 고른다.
import { openKit, chip, ring, fall, tapper, spots, dragger, onActs, onFloor, proxy, shadows, deskMat, clamp } from './lab-s611-kit.js';
import { autoRun } from './auto-run.js';

const SOL = [
  { k: 'vinegar', name: '식초', chip: '식초', c: 0xe2ca72, o: 0.6, acid: true },
  { k: 'lemon', name: '레몬즙', chip: '레몬즙', c: 0xf0d248, o: 0.9, acid: true },
  { k: 'cider', name: '사이다', chip: '사이다', c: 0xd4e9ee, o: 0.36, acid: true, bub: true },
  { k: 'glass', name: '유리 세정제', chip: '유리<br>세정제', c: 0x3fa9e6, o: 0.6, acid: false },
  { k: 'soap', name: '비눗물', chip: '비눗물', c: 0xe9ebe2, o: 0.92, acid: false },
  { k: 'lime', name: '석회수', chip: '석회수', c: 0xd4e9ee, o: 0.34, acid: false },
  { k: 'hcl', name: '묽은 염산', chip: '묽은<br>염산', c: 0xd4e9ee, o: 0.34, acid: true },
  { k: 'naoh', name: '묽은 수산화 나트륨 용액', chip: '수산화<br>나트륨', c: 0xd4e9ee, o: 0.34, acid: false },
];
const BLUE = 0x5873c4, RED = 0xdb5c64, PINK = 0xe0357f;
const TG = {
  blue: { x: -1.55, z: 0.5, label: '푸른 종이' },
  red: { x: 0.05, z: 0.5, label: '붉은 종이' },
  pp: { x: 1.65, z: 0.5, label: '페놀프탈레인' },
};
const REST = [0.34, 0.75, -1.6];

export async function mountS611Litmus(el, opts = {}) {
  const chips = SOL.map((s, i) => chip('sol', i, s.chip, { cls: 'q' })).join('');
  const lab = await openKit(el, {
    name: 's611-litmus', aria: '용액이 든 비커와 스포이트, 푸른색과 붉은색 리트머스 종이, 페놀프탈레인 용액을 넣을 시험관. 스포이트를 끌어 떨어뜨려요.',
    steps: ['용액 고르기', '한 방울씩', '성질 정하기'],
    choices: chips,
    cells: [['blue', '푸른 종이'], ['red', '붉은 종이'], ['pp', '페놀프탈레인']],
    buttons: '<button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['용액', '푸른 종이', '붉은 종이', '페놀프탈레인', '성질'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [W, G] = await Promise.all([import('../tools/textbook-3d/parts-water.js'), import('../tools/textbook-3d/parts-gas.js')]);
  const S52 = await import('../tools/textbook-3d/parts-s52-u01.js');
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.86, frame: [[-2.3, 0, -2.2], [2.3, 3.2, 2.2]] });
  deskMat(lab, root, 6.2, 5.6, { z: -0.3 });
  P.box(root, 5.0, 0.1, 2.5, P.paint(0xf7f5ee, { roughness: 0.3 }), 0.05, 0.02, 0.55, 0.04).receiveShadow = true;

  // 리트머스 종이 두 장: 아래쪽 끝이 젖는 자리
  const paper = (key, color) => {
    const t = TG[key];
    const body = new THREE.MeshStandardMaterial({ color, roughness: 0.9 }), wet = new THREE.MeshStandardMaterial({ color, roughness: 0.4 });
    P.box(root, 0.7, 0.05, 1.3, body, t.x, 0.095, t.z - 0.45, 0.01);
    P.box(root, 0.71, 0.056, 0.9, wet, t.x, 0.097, t.z + 0.65, 0.01);
    const spot = new THREE.Mesh(new THREE.CircleGeometry(0.27, 32), new THREE.MeshPhysicalMaterial({ color, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.55, depthWrite: false }));
    spot.rotation.x = -Math.PI / 2; spot.position.set(t.x, 0.13, t.z + 0.55); spot.visible = false; spot.userData.noShadow = true; root.add(spot);
    return { body, wet, spot, color };
  };
  const strips = { blue: paper('blue', BLUE), red: paper('red', RED) };

  // 시험관과 나무 받침
  const ppx = TG.pp.x, ppz = TG.pp.z;
  P.box(root, 1.15, 0.36, 1.05, P.matte(0xd3a368, { roughness: 0.55 }), ppx, 0.25, ppz, 0.08);
  P.cyl(root, 0.46, 0.46, 0.04, P.matte(0x9a6f3e), ppx, 0.44, ppz);
  const liquid = new THREE.MeshPhysicalMaterial({ color: 0xd4e9ee, roughness: 0.12, transparent: true, opacity: 0.4, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide });
  const lq = P.lathe(root, [[0.001, 0.05], [0.22, 0.1], [0.34, 0.24], [0.36, 0.44], [0.36, 1.15], [0.001, 1.15]], liquid, ppx, 0.3, ppz); lq.renderOrder = 2;
  const lqTop = P.cyl(root, 0.36, 0.36, 0.012, liquid, ppx, 1.45, ppz); lqTop.renderOrder = 3;
  const tubeG = P.grp(root, ppx, 0.3, ppz);
  G.vessel(tubeG, [[0.02, 0.0], [0.24, 0.06], [0.37, 0.22], [0.4, 0.45], [0.4, 2.1], [0.46, 2.17]], { o: 0.18, lip: 0.035, t: 0.018 });

  // 용액 비커
  const bk = P.grp(root, 0, 0, -1.6);
  W.beaker(bk, 0, 0.02, 0, { r: 0.82, h: 1.45 });
  const solMat = new THREE.MeshPhysicalMaterial({ color: 0xd4e9ee, roughness: 0.14, transparent: true, opacity: 0.4, depthWrite: false, clearcoat: 1 });
  const solBody = P.cyl(bk, 0.79, 0.79, 0.9, solMat, 0, 0.51, 0); solBody.renderOrder = 2;
  const solTop = P.cyl(bk, 0.79, 0.79, 0.014, solMat, 0, 0.965, 0); solTop.renderOrder = 3;
  const bubbles = P.grp(bk);
  for (let i = 0; i < 34; i++) { const a = i * 2.39996, r = 0.66 * Math.sqrt((i + 0.5) / 34), m = new THREE.Mesh(new THREE.SphereGeometry(0.03 + (i % 3) * 0.01, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); m.position.set(r * Math.cos(a), 0.14 + ((i * 7) % 34) / 34 * 0.78, r * Math.sin(a)); m.userData.noShadow = true; bubbles.add(m); }
  const foam = P.grp(bk);
  for (let i = 0; i < 46; i++) { const a = i * 2.39996, r = 0.7 * Math.sqrt((i + 0.5) / 46); W.ball(foam, r * Math.cos(a), 0.98 + (i % 4) * 0.02, r * Math.sin(a), 0.11, 0.09, 0.11, P.paint(0xffffff, { roughness: 0.25 })); }
  let nameTag = null;
  function nameBeaker(text) {
    if (nameTag) { nameTag.removeFromParent(); nameTag.material.dispose(); }
    nameTag = KIT.label(text, { size: 0.33 }); nameTag.position.set(-1.45, 2.0, -1.6); root.add(nameTag);
  }
  for (const [k, t] of Object.entries(TG)) { const l = KIT.label(t.label, { size: 0.265 }); l.position.set(t.x, 0.12, 2.15); root.add(l); l.userData.k = k; }

  // 스포이트
  const drp = P.grp(root, ...REST);
  const drpIn = P.grp(drp);
  let fillMesh = null;
  S52.dropper(drpIn, 0, 0, 0, { fill: 0, s: 0.85 });
  const dropFill = new THREE.MeshPhysicalMaterial({ color: 0xd4e9ee, roughness: 0.12, transparent: true, opacity: 0.85, depthWrite: false });
  fillMesh = P.cyl(drp, 0.083, 0.042, 0.74, dropFill, 0, 0.4, 0); fillMesh.renderOrder = 4;
  const grab = proxy(THREE, drp, 1.1, 3.2, 1.1, 0, 1.5, 0);
  const rings = Object.fromEntries(Object.entries(TG).map(([k, t]) => [k, ring(lab, root, k === 'pp' ? 0.58 : 0.46, t.x, k === 'pp' ? 2.5 : 0.16, k === 'pp' ? t.z : t.z + 0.55)]));
  shadows(root);

  const rows = new Map();
  let sol = -1, got = {}, busy = false, hover = '', wrong = 0;
  const word = (k, acid) => (k === 'blue' ? (acid ? '붉게' : '그대로') : k === 'red' ? (acid ? '그대로' : '푸르게') : (acid ? '그대로' : '붉게'));
  const data = () => [...rows.values()];
  const draw = () => { table(data()); };
  const showRings = () => { el.dataset.busy = busy ? '1' : ''; for (const [k, m] of Object.entries(rings)) { m.visible = sol >= 0 && !got[k] && !busy; m.material.color.set(hover === k ? 0x2f9a4a : 0xf0a020); m.scale.setScalar(hover === k ? 1.18 : 1); } };
  const reads = () => { for (const k of ['blue', 'red', 'pp']) read(k, got[k] && sol >= 0 ? word(k, SOL[sol].acid) : '?'); };
  const chipState = () => {
    el.querySelectorAll('[data-act="sol"]').forEach((b) => { const i = +b.dataset.v; b.setAttribute('aria-pressed', String(i === sol)); b.classList.toggle('done', rows.has(SOL[i].k) && rows.get(SOL[i].k)[4] !== '?'); });
  };

  function guide() {
    const next = ['blue', 'red', 'pp'].find((k) => !got[k]);
    if (sol < 0) { hint(null); return; }
    if (next) hint({ from: () => grab, to: () => rings[next], far: 0.75, label: `${TG[next].label}로 끌어요` });
    else hint(null);
  }
  function paintSample(s) {
    for (const k of ['blue', 'red']) { const p = strips[k]; p.wet.color.set(p.color); p.spot.visible = false; }
    liquid.color.set(s.c); liquid.opacity = s.o;
    solMat.color.set(s.c); solMat.opacity = s.o; dropFill.color.set(s.c); dropFill.opacity = Math.max(0.5, s.o);
    bubbles.visible = !!s.bub; foam.visible = s.k === 'soap';
    nameBeaker(s.name);
    el.dataset.pp = '';
  }
  function pick(i) {
    if (busy) return;
    sol = i; got = {}; wrong = 0;
    const s = SOL[i];
    paintSample(s);
    drp.position.set(...REST); drp.rotation.z = -0.2;
    step(1); lab.choose(chips); chipState(); reads(); showRings(); guide(); lab.show();
    tip(`스포이트를 끌어 푸른 종이에 ${s.name} 한 방울을 떨어뜨려요.`);
  }
  const from = new THREE.Vector3(), to = new THREE.Vector3();
  const above = (k) => new THREE.Vector3(TG[k].x, k === 'pp' ? 2.65 : 0.75, k === 'pp' ? TG[k].z : TG[k].z + 0.55);
  function move(where, sec, done) {
    const a = drp.position.clone(), r = drp.rotation.z;
    lab.tween(sec, (u) => { const e = u * u * (3 - 2 * u); drp.position.lerpVectors(a, where, e); drp.position.y += Math.sin(Math.PI * e) * 0.5; drp.rotation.z = r * (1 - e); }, done);
  }
  function home() { move(new THREE.Vector3(...REST), 0.45, () => { drp.rotation.z = -0.2; busy = false; showRings(); guide(); }); }
  function dropOn(k) {
    if (busy || sol < 0) return;
    if (got[k]) { tip(`${TG[k].label}에는 벌써 떨어뜨렸어요. 다른 곳에 해 봐요.`); home(); return; }
    busy = true; hover = ''; hint(null); showRings();
    const s = SOL[sol];
    move(above(k), 0.35, () => {
      from.copy(drp.position);
      to.set(TG[k].x, k === 'pp' ? 1.46 : 0.14, k === 'pp' ? TG[k].z : TG[k].z + 0.55);
      fall(lab, root, from.clone(), to.clone(), s.k === 'soap' ? 0xf4f6ee : s.c, () => land(k, s));
    });
  }
  function land(k, s) {
    const c0 = new THREE.Color(), c1 = new THREE.Color();
    if (k === 'pp') {
      c0.copy(liquid.color); c1.set(s.acid ? s.c : PINK);
      const o0 = liquid.opacity, o1 = s.acid ? s.o : 0.9;
      lab.tween(0.9, (u) => { liquid.color.lerpColors(c0, c1, u); liquid.opacity = o0 + (o1 - o0) * u; }, () => finish(k, s));
    } else {
      const p = strips[k], turns = k === 'blue' ? s.acid : !s.acid;
      c0.set(p.color); c1.set(turns ? (k === 'blue' ? RED : BLUE) : p.color);
      if (!turns) c1.multiplyScalar(0.78);
      p.spot.visible = true; p.spot.material.color.set(s.c); p.spot.material.opacity = 0.45;
      lab.tween(0.9, (u) => { p.wet.color.lerpColors(c0, c1, u); p.spot.material.opacity = 0.45 * (1 - u * 0.75); }, () => finish(k, s));
    }
  }
  function finish(k, s) {
    got[k] = true; reads();
    const r = rows.get(s.k) || [s.name, '?', '?', '?', '?'];
    r[{ blue: 1, red: 2, pp: 3 }[k]] = word(k, s.acid); rows.set(s.k, r); draw(); opts.onRecord?.(data());
    el.dataset.got = Object.keys(got).join(',');
    const w = word(k, s.acid);
    const said = k === 'pp' ? (w === '붉게' ? '페놀프탈레인 용액이 붉게 변했어요!' : '페놀프탈레인 용액은 색이 그대로예요.') : (w === '그대로' ? `${TG[k].label}는 색이 그대로예요.` : `${TG[k].label}가 ${w} 변했어요!`);
    const left = ['blue', 'red', 'pp'].filter((x) => !got[x]);
    if (left.length) { tip(`${said} 이번에는 ${TG[left[0]].label}에 떨어뜨려요.`); home(); }
    else {
      move(new THREE.Vector3(...REST), 0.45, () => { drp.rotation.z = -0.2; busy = false; showRings(); });
      step(2); lab.choose(chip('judge', 'acid', '산성 용액', { cls: 'call' }) + chip('judge', 'base', '염기성 용액', { cls: 'call' }));
      tip(`${said} 그럼 ${s.name}${josa(s.name)} 어떤 용액일까요?`);
    }
  }
  const josa = (w) => ((w.charCodeAt(w.length - 1) - 0xac00) % 28 ? '은' : '는');
  function judge(v) {
    if (sol < 0 || busy) return;
    const s = SOL[sol];
    if ((v === 'acid') !== s.acid) {
      wrong += 1;
      tip(wrong > 1 ? '푸른 종이가 붉게 변하면 산성, 붉은 종이가 푸르게 변하면 염기성이에요.' : '다시 살펴봐요. 어느 리트머스 종이의 색이 변했나요?');
      return;
    }
    const r = rows.get(s.k); r[4] = s.acid ? '산성' : '염기성'; draw(); opts.onRecord?.(data());
    const done = data().filter((x) => x[4] !== '?');
    const both = done.some((x) => x[4] === '산성') && done.some((x) => x[4] === '염기성');
    step(0); lab.choose(chips);
    const name = `${s.name}${josa(s.name)} ${s.acid ? '산성' : '염기성'} 용액이에요.`;
    tip(done.length === 8 ? '여덟 가지를 모두 나눴어요! 산성 4개, 염기성 4개예요.' : both ? `${name} 산성은 푸른 종이를 붉게, 염기성은 붉은 종이를 푸르게 해요.` : `맞아요! ${name} 다른 용액도 골라 봐요.`);
    sol = -1; got = {}; chipState(); showRings(); hint(null);
  }
  function reset() {
    lab.clear(); rows.clear(); sol = -1; got = {}; busy = false; hover = ''; wrong = 0;
    paintSample({ c: 0xd4e9ee, o: 0.34, name: '용액', k: '' }); drp.position.set(...REST); drp.rotation.z = -0.2;
    step(0); lab.choose(chips); chipState(); reads(); showRings(); table([]); hint(null);
    el.dataset.got = '';
    tip('알아볼 용액 하나를 아래에서 골라요.');
  }

  const near = (ray) => {
    let best = '', d = 0.85;
    for (const [k, t] of Object.entries(TG)) {
      const pts = k === 'pp' ? [1.0, 2.0, 2.5].map((y) => new THREE.Vector3(t.x, y, t.z)) : [-0.3, 0.2, 0.6].map((dz) => new THREE.Vector3(t.x, 0.1, t.z + dz));
      for (const p of pts) { const q = ray.ray.distanceToPoint(p); if (q < d) { d = q; best = k; } }
    }
    return best;
  };
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (sol >= 0 && !busy && ['blue', 'red', 'pp'].some((k) => !got[k]) && ray.intersectObject(grab, false).length ? 'dropper' : null),
    down: () => { hint(null); drp.rotation.z = 0; },
    move: (_, ray) => {
      hover = near(ray);
      if (hover) drp.position.copy(above(hover));
      else if (onFloor(THREE, ray, 0.2, pt)) drp.position.set(clamp(pt.x, -2.3, 2.3), 0.8, clamp(pt.z, -2.0, 1.5));
      showRings();
    },
    up: () => { if (hover) dropOn(hover); else home(); },
  });
  tapper(el, lab, (ray) => (sol >= 0 && !busy ? near(ray) || null : null), (k) => dropOn(k));
  onActs(lab, el, {
    sol: (b) => pick(+b.dataset.v),
    judge: (b) => judge(b.dataset.v),
    reset,
  });
  spots(el, lab, (n) => (n === 'dropper' ? grab : TG[n] ? rings[n] : null));
  reset();
  // 자동 모드: 여덟 용액을 차례로 떨어뜨려 색을 적는다. 산성·염기성은 아이가 고를 때만 적힌다.
  const auto = autoRun(el, {
    say: tip, keep: '[data-act="judge"]',
    script: async ({ say, wait, until }) => {
      reset();
      for (let i = 0; i < SOL.length; i++) {
        pick(i); hint(null);
        await wait(500);
        for (const k of ['blue', 'red', 'pp']) {
          dropOn(k);
          await until(() => got[k] && !busy, 30000); hint(null);
          await wait(200);
        }
        say(`${SOL[i].name}${josa(SOL[i].name)} 산성일까요, 염기성일까요? 알면 눌러 봐요.`);
        await until(() => sol < 0, 3000);
        if (sol < 0) await wait(2000);   // 아이가 골랐으면 실험이 알려 주는 말을 읽을 시간
      }
      await wait(1000);
      say('푸른 종이가 붉게 변하면 산성, 붉은 종이가 푸르게 변하면 염기성이에요.');
    },
  });
  stage._cleanups.push(() => auto.stop());

  return { get rows() { return data(); }, pause() {}, dispose: lab.dispose };
}
