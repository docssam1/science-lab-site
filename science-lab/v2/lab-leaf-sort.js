// 3-1 식물의 생활 「잎은 어떻게 생겼을까요?」 — 잎 분류하기.
// 분류 기준을 고르고, 돋보기로 살펴본 잎 다섯 장을 두 쟁반에 끌어 나눈다.
import { openMagLab, dragger, onFloor, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { addCss, plate, mover, smooth, screenXY, setPressed, need, fontReady } from './lab-s313-common.js';
import { autoRun } from './auto-run.js';

const LEAVES = [
  { id: 'persimmon', name: '감나무', tooth: false, net: true, color: 0x4f8a3a, vein: 0xbfd98a },
  { id: 'foxtail', name: '강아지풀', tooth: false, net: false, color: 0x8cb550, vein: 0xe2eea6 },
  { id: 'maple', name: '단풍나무', tooth: true, net: true, color: 0xc2532c, vein: 0xf4bd86 },
  { id: 'bamboo', name: '대나무', tooth: false, net: false, color: 0x58984f, vein: 0xcde6a0 },
  { id: 'cherry', name: '벚나무', tooth: true, net: true, color: 0x76a846, vein: 0xd8ea9e },
];
const CRITERIA = {
  tooth: { label: '가장자리가 톱니 모양인가요?', short: '톱니 모양?', yes: '톱니 모양', no: '매끈해요', look: '가장자리를', key: 'tooth' },
  net: { label: '잎맥이 그물 모양인가요?', short: '그물 잎맥?', yes: '그물 모양', no: '그물이 아니에요', look: '잎맥을', key: 'net' },
};
const HOME = [[-1.6, -0.2], [0, -0.2], [1.6, -0.2], [-0.85, 1.2], [0.85, 1.2]];
const TRAY = [-1.18, 1.18];
const TZ = 3.55;

export async function mountLeafSort(el, opts = {}) {
  addCss();
  const lab = await openMagLab(el, {
    name: 'leafsort', aria: '나뭇잎 다섯 장, 돋보기, 쟁반 두 개. 분류 기준을 고르고 잎을 끌어 두 쟁반에 나눠요.',
    steps: ['고르기', '나누기', '결과 보기'],
    choices: '<button type="button" class="btn" data-guess="tooth" aria-pressed="false">톱니 모양인가요?</button><button type="button" class="btn" data-guess="net" aria-pressed="false">잎맥이 그물 모양인가요?</button><button type="button" class="btn" data-guess="pretty" aria-pressed="false">예쁜가요?</button>',
    cells: [['leaf', '돋보기 속 잎'], ['count', '나눈 잎']],
    buttons: '<button type="button" class="btn s313-go" data-act="next" hidden>다른 기준으로 나누기</button><button type="button" class="btn" data-act="again">처음부터</button>',
    head: ['분류 기준', '그렇다', '그렇지 않다'],
  });
  if (!lab) return {};
  el.querySelector('.mg-choices').classList.add('s313-three');
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [U] = await Promise.all([import('../tools/textbook-3d/parts-s31-u03.js'), fontReady('감나무강아지풀단풍대벚그렇다지않톱니모양매끈해요물아니')]);
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  const move = mover(reduced);
  deskMat(lab, world, 5.8, 9.6, { color: 0xdcc299, z: 0.6 });

  // 잎 한 장: 눕혀서 가운데가 원점, 긴 쪽이 size가 되게
  function makeLeaf(L, size) {
    const inner = new THREE.Group();
    const net = () => U.VEINS.netFine(3, L.id === 'persimmon' ? 1.15 : 1.0);
    if (L.id === 'persimmon') U.blade(inner, U.OUT.oval(3, 1.15), net(), { color: L.color, vein: L.vein, stalk: 0.55, vr: 0.026 });
    else if (L.id === 'cherry') U.blade(inner, U.OUT.tooth(3, 1.0, 14), net(), { color: L.color, vein: L.vein, stalk: 0.55, vr: 0.026 });
    else if (L.id === 'maple') U.blade(inner, U.OUT.palm(1.7, 5, true), U.VEINS.palm(1.7, 5), { color: L.color, vein: L.vein, stalk: 0.8, vr: 0.028, cup: 0.02 });
    else if (L.id === 'foxtail') U.blade(inner, U.OUT.long(3.6, 0.44), U.VEINS.para(3.6, 0.44), { color: L.color, vein: L.vein, stalk: 0.25, vr: 0.017 });
    else U.blade(inner, U.OUT.long(3.2, 0.66), U.VEINS.para(3.2, 0.66), { color: L.color, vein: L.vein, stalk: 0.35, vr: 0.022 });
    const b = new THREE.Box3().setFromObject(inner), c = b.getCenter(new THREE.Vector3()), v = b.getSize(new THREE.Vector3());
    inner.position.set(-c.x, -c.y, 0);
    const g = new THREE.Group(); g.add(inner); g.rotation.x = -Math.PI / 2;
    g.scale.setScalar(size / Math.max(v.x, v.y));
    shadows(g);
    const out = new THREE.Group(); out.add(g);
    return out;
  }

  // 돋보기
  const loupe = new THREE.Group(); loupe.position.set(0, 0, -2.3); world.add(loupe);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.45, 72), P.matte(0xfffdf6, { roughness: 0.9 })); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.05; disc.receiveShadow = true; loupe.add(disc);
  const ring = P.torus(loupe, 1.48, 0.1, P.paint(0x2f6b4a), 0, 0.12, 0); ring.rotation.x = Math.PI / 2; ring.castShadow = true;
  const handle = P.cyl(loupe, 0.13, 0.15, 1.1, P.paint(0x2f6b4a), 1.63, 0.12, 0.7); handle.rotation.set(Math.PI / 2, 0, -1.15); handle.castShadow = true;
  const big = LEAVES.map((L) => { const g = makeLeaf(L, 2.55); g.position.y = 0.09; g.visible = false; loupe.add(g); return g; });
  const look = plate(lab, loupe, '잎을 눌러 살펴봐요', { h: 0.38 }); look.position.set(0, 0.2, 0.05); look.rotation.x = -1.1;

  const trays = TRAY.map((x, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, TZ); world.add(g);
    const side = P.matte(i ? 0x8d97ad : 0x3f7f62, { roughness: 0.7 }), inside = P.matte(0xf7efdc, { roughness: 0.9 });
    const box = (w, h, d, bx, by, bz, m) => { const o = new THREE.Mesh(KIT.roundedBoxGeometry(w, h, d, 0.03, 2), m); o.position.set(bx, by, bz); g.add(o); return o; };
    box(2.2, 0.08, 1.9, 0, 0.04, 0, inside);
    box(2.26, 0.22, 0.08, 0, 0.11, -0.95, side); box(2.26, 0.22, 0.08, 0, 0.11, 0.95, side);
    box(0.08, 0.22, 1.9, -1.09, 0.11, 0, side); box(0.08, 0.22, 1.9, 1.09, 0.11, 0, side);
    shadows(g);
    const rim = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.82), new THREE.MeshBasicMaterial({ color: 0xffc94a, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false }));
    rim.rotation.x = -Math.PI / 2; rim.position.y = 0.09; rim.visible = false; g.add(rim);
    const names = {};
    const label = (key, text) => {
      for (const n of Object.values(names)) n.visible = false;
      if (!names[key]) { const m = plate(lab, g, text, { h: 0.46, border: i ? '#5f698f' : '#2f6b4a' }); m.position.set(0, 0.3, 1.28); m.rotation.x = -1.05; names[key] = m; }
      names[key].visible = true;
    };
    label('start', i ? '그렇지 않다' : '그렇다');
    return { g, rim, label, list: [] };
  });

  const leaves = LEAVES.map((L, i) => {
    const g = makeLeaf(L, 1.38); g.position.set(HOME[i][0], 0.08, HOME[i][1]); world.add(g);
    const tag = plate(lab, world, L.name, { h: 0.38 }); tag.position.set(HOME[i][0], 0.14, HOME[i][1] + 0.8); tag.rotation.x = -1.1;
    const grab = proxy(THREE, g, 1.35, 0.4, 1.35);
    return { ...L, g, grab, tag, home: new THREE.Vector3(HOME[i][0], 0.08, HOME[i][1]), at: null };
  });

  let crit = null, rows = [], seen = null, demo = false, mixed = false;
  const shown = new WeakSet();   // 자동 모드가 보여 준 줄(아이 기록으로 저장하지 않는다)
  const show = (k) => {
    seen = k; big.forEach((g, i) => { g.visible = leaves[i] === k; }); look.visible = !k;
    read('leaf', k ? `${k.name} 잎` : '?');
  };
  const spot = (k) => {
    const t = trays[k.at], i = t.list.indexOf(k);
    return new THREE.Vector3(t.g.position.x + (i % 2 ? 0.5 : -0.5), 0.14 + i * 0.012, TZ - 0.42 + Math.floor(i / 2) * 0.82);
  };
  const count = () => read('count', `${leaves.filter((k) => k.at != null).length}/${leaves.length}`);
  const guideNext = () => {
    const k = leaves.find((x) => x.at == null);
    if (!k || leaves.some((x) => x.at != null)) return hint(null);
    hint({ from: () => k.g, to: () => trays[k[CRITERIA[crit].key] ? 0 : 1].g, label: '쟁반으로 끌어요', far: 0.7 });
  };
  function send(k, to, s1) {
    const from = k.g.position.clone(), s0 = k.g.scale.x;
    move.add(0.35, (u) => { const e = smooth(u); k.g.position.lerpVectors(from, to, e); k.g.position.y += Math.sin(Math.PI * e) * 0.35; k.g.scale.setScalar(s0 + (s1 - s0) * e); });
  }
  function put(k, i) {
    if (demo) mixed = true;
    k.at = i; trays[i].list.push(k); k.tag.visible = false;
    send(k, spot(k), 0.68); count(); hint(null);
    const C = CRITERIA[crit];
    if (leaves.every((x) => x.at != null)) {
      const names = (t) => trays[t].list.map((x) => x.name).join(', ');
      rows = [...rows.filter((r) => r[0] !== C.short), [C.short, names(0), names(1)]]; table(rows);
      if (demo || mixed) shown.add(rows.at(-1)); else opts.onRecord?.(rows.filter((r) => !shown.has(r)));
      step(3); el.dataset.state = 'done';
      tip(rows.length > 1 ? '기준이 달라지면 무리도 달라져요. 기준은 누가 봐도 같아야 해요.' : '잘 나눴어요! 누가 나눠도 결과가 같으니 알맞은 분류 기준이에요.');
      el.querySelector('[data-act="next"]').hidden = rows.length > 1;
    } else tip(`${k.name} 잎: ${i === 0 ? C.yes : C.no}. 맞았어요!`);
  }
  function clear() {
    move.clear(); trays.forEach((t) => { t.list = []; t.rim.visible = false; });
    leaves.forEach((k) => { k.at = null; k.g.position.copy(k.home); k.g.scale.setScalar(1); k.tag.visible = true; });
    crit = null; mixed = false; el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    el.querySelector('[data-act="next"]').hidden = true;
    count(); step(0); hint(null); el.dataset.state = 'guess';
  }
  function reset() {
    clear(); rows = []; table(rows); show(null); trays.forEach((t, i) => t.label('start', i ? '그렇지 않다' : '그렇다'));
    tip('잎을 두 무리로 나누려고 해요. 알맞은 분류 기준을 골라요.');
  }

  const pt = new THREE.Vector3();
  const under = (p) => trays.findIndex((t) => Math.abs(p.x - t.g.position.x) < 1.15 && Math.abs(p.z - TZ) < 1.25);
  dragger(el, lab, {
    pick: (ray) => { const hit = ray.intersectObjects(leaves.map((k) => k.grab))[0]; return hit ? { k: leaves.find((k) => k.grab === hit.object) } : null; },
    down: (h) => {
      show(h.k); hint(null);
      if (!crit) { tip(`${h.k.name} 잎이에요. 돋보기로 살펴보고, 분류 기준을 골라요.`); h.free = true; need(el, '[data-guess]'); return; }
      if (h.k.at != null) { h.free = true; return; }
      move.clear();
      leaves.forEach((k) => { if (k !== h.k) { k.g.position.copy(k.at == null ? k.home : spot(k)); k.g.scale.setScalar(k.at == null ? 1 : 0.68); } });
      tip(`돋보기로 ${h.k.name} 잎의 ${CRITERIA[crit].look} 보고 쟁반에 담아요.`);
    },
    move: (h, ray) => {
      if (h.free) return;
      const p = onFloor(THREE, ray, 0.7, pt); if (!p) return;
      if (Math.hypot(p.x - h.k.home.x, p.z - h.k.home.z) > 0.4) h.moved = true;
      if (!h.moved) return;
      h.k.g.position.set(clamp(p.x, -2.4, 2.4), 0.7, clamp(p.z, -3.0, 4.1));
      const t = under(p); trays.forEach((x, i) => { x.rim.visible = i === t; });
    },
    up: (h) => {
      if (h.free) return;
      trays.forEach((x) => { x.rim.visible = false; });
      if (!h.moved) { h.k.g.position.copy(h.k.home); return; }
      const t = under(h.k.g.position), C = CRITERIA[crit], want = h.k[C.key] ? 0 : 1;
      if (t === want) { put(h.k, t); return; }
      send(h.k, h.k.home, 1);
      if (t >= 0) tip(`돋보기로 다시 봐요. ${h.k.name} 잎의 ${C.look} 살펴봐요.`);
    },
  });
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.guess) {
      if (b.dataset.guess === 'pretty') { tip('예쁜지는 사람마다 달라요. 누가 나눠도 같은 결과가 나오는 기준을 골라요.'); return; }
      crit = b.dataset.guess; setPressed(el, '[data-guess]', b);
      trays.forEach((t, i) => t.label(`${crit}${i}`, i ? CRITERIA[crit].no : CRITERIA[crit].yes));
      step(1); el.dataset.state = 'go'; tip(`${CRITERIA[crit].label} 잎을 끌어 알맞은 쟁반에 담아요.`); guideNext();
    } else if (b.dataset.act === 'next') {
      clear(); tip('다른 분류 기준을 골라요.');
    } else if (b.dataset.act === 'again') reset();
  };
  el.addEventListener('click', onClick);
  stage._cleanups.push(() => el.removeEventListener('click', onClick));
  stage.update = (dt, t, raw) => { move.tick(Math.min(raw ?? dt, 0.1)); };
  stage.setView({ theta: 0, phi: 0.45, frame: [[-2.35, 0, -3.7], [2.35, 0.4, 4.9]] });
  count(); reset();

  // 자동 모드: 두 기준으로 나누는 모습을 보여 준다. 보여 준 것은 아이의 기록으로 저장하지 않는다.
  const auto = autoRun(el, {
    say: tip, keep: '[data-none]',
    script: async ({ say, wait, tween, until, click }) => {
      reset(); demo = true;
      try {
        for (const c of ['tooth', 'net']) {
          if (c !== 'tooth') clear();
          const C = CRITERIA[c];
          click(`[data-guess="${c}"]`); hint(null);
          say(`분류 기준: ${C.label}`);
          await wait(2000);
          for (const k of leaves) {
            show(k); say(`돋보기로 ${k.name} 잎의 ${C.look} 살펴봐요.`);
            await wait(1300);
            const i = k[C.key] ? 0 : 1, from = k.g.position.clone(), to = new THREE.Vector3(trays[i].g.position.x, 0.7, TZ);
            await tween(800, (u) => k.g.position.lerpVectors(from, to, u));
            put(k, i); say(`${k.name} 잎: ${i ? C.no : C.yes}.`);
            await until(() => !move.busy(), 30000);
            await wait(700);
          }
          say(rows.length > 1 ? '기준이 달라지면 무리도 달라져요. 기준은 누가 봐도 같아야 해요.' : '누가 나눠도 결과가 같으면 알맞은 분류 기준이에요.');
          await wait(2800);
        }
      } finally {
        demo = false;
        leaves.forEach((k) => { if (k.at == null) { k.g.position.copy(k.home); k.g.scale.setScalar(1); } });
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return rows; }, pause() {}, dispose: lab.dispose,
    at: (what, id) => screenXY(lab, what === 'leaf' ? leaves.find((k) => k.id === id).g : trays[id].g),
  };
}
