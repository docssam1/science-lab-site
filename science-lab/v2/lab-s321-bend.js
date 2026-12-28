// 3-2 1단원 「네 가지 물질은 어떻게 다를까요?」 — 모양과 크기가 같은 막대 가운데에 같은 추를 끌어다 올린다.
// 휘는 정도는 교재와 같다: 금속 거의 안 휨, 플라스틱 아주 조금, 나무 조금, 고무 많이. 추를 내리면 다시 펴진다.
import { autoRun } from './auto-run.js';
import { dragger, onWall, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const BARS = [
  ['metal', '금속', 0.025, '거의 안 휘어요'],
  ['plastic', '플라스틱', 0.13, '아주 조금 휘어요'],
  ['wood', '나무', 0.3, '조금 휘어요'],
  ['rubber', '고무', 0.72, '많이 휘어요'],
];
const Y = [5.0, 3.65, 2.3, 0.95], LEN = 3.7, T = 0.3, HOME = { x: 2.85, y: 0 }, Z = 0.05;

export async function mountMatBend(el, opts = {}) {
  const lab = await open321(el, {
    name: 'mat-bend', aria: '금속, 플라스틱, 나무, 고무 막대가 받침에 놓여 있어요. 추를 끌어 막대 가운데에 올려요.',
    steps: ['예상하기', '추 올리기', '알아보기'],
    choices: BARS.map(([k, n]) => choice(k, n)).join(''),
    cells: [['now', '추를 올린 막대'], ['bend', '휜 정도']],
    buttons: AGAIN,
    head: ['막대', '추를 올리면'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const M = await import('../tools/textbook-3d/parts-s32-u01.js');
  if (!el.isConnected) return {};
  const world = new THREE.Group(); stage.root.add(world);
  deskMat(lab, world, 8, 3.4, { color: 0xe4d2ae });

  // 받침대: 세운 판과 양끝 받침
  for (const x of [-LEN / 2 + 0.1, LEN / 2 - 0.1]) {
    M.wood(world, 0.26, Y[0] + 0.4, 0.2, x, (Y[0] + 0.4) / 2, -0.42, { c: 0xb98553 });
    Y.forEach((y) => M.wood(world, 0.3, 0.22, 0.62, x, y - T / 2 - 0.11, -0.08, { c: 0xc4935a }));
  }

  const grain = () => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d');
    g.fillStyle = '#d8a565'; g.fillRect(0, 0, 512, 64); g.strokeStyle = '#a9743f'; g.lineWidth = 2.5;
    for (let i = 0; i < 4; i++) { g.beginPath(); for (let x = 0; x <= 512; x += 8) g.lineTo(x, 9 + i * 15 + Math.sin(x / 46 + i * 2) * 3); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const mats = {
    metal: () => P.metal(0xb9c3ce, { roughness: 0.22 }),
    plastic: () => new THREE.MeshPhysicalMaterial({ color: 0x8fd0ea, roughness: 0.08, transparent: true, opacity: 0.72, clearcoat: 1 }),
    wood: () => new THREE.MeshStandardMaterial({ map: grain(), roughness: 0.62 }),
    rubber: () => P.matte(0x3b3a39, { roughness: 0.85 }),
  };
  const bars = BARS.map(([kind, name, amount, word], i) => {
    const geo = new THREE.BoxGeometry(LEN, T, T, 60, 1, 1), base = geo.attributes.position.array.slice();
    const mesh = new THREE.Mesh(geo, mats[kind]()); mesh.position.set(0, Y[i], 0); mesh.castShadow = kind !== 'plastic'; mesh.receiveShadow = true; world.add(mesh);
    let edge = null;
    if (kind === 'plastic') { edge = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: 0x3d8aab })); mesh.add(edge); }
    // 곧은 막대의 자리를 알려 주는 점선(막대 윗면, 뒤쪽)
    for (let k = -7; k <= 7; k++) { const d = P.box(world, 0.13, 0.04, 0.02, new THREE.MeshBasicMaterial({ color: 0xd2553f, toneMapped: false }), k * 0.23, Y[i] + T / 2 - 0.02, -T / 2 - 0.02, 0.005); d.userData.noShadow = true; }
    plate(lab, world, name, 1.3, 0.56, { x: -LEN / 2 - 0.82, y: Y[i], z: 0.1, rx: 0 });
    const set = (b) => {
      const a = geo.attributes.position;
      for (let v = 0; v < a.count; v++) { const u = base[v * 3] / (LEN / 2); a.setY(v, base[v * 3 + 1] - b * (1 - u * u)); }
      a.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); geo.computeBoundingBox();
      if (edge) { edge.geometry.dispose(); edge.geometry = new THREE.EdgesGeometry(geo, 30); }
      mesh.userData.bend = b;
    };
    set(0);
    return { kind, name, amount, word, i, mesh, set, job: null };
  });

  const weight = new THREE.Group(); world.add(weight);
  M.weight(weight, 0, 0, 0, 0.95); shadows(weight);
  proxy(THREE, weight, 1.3, 1.5, 1.2, 0, 0.45, 0);
  M.wood(world, 1.0, 0.12, 0.9, HOME.x, 0.06, Z, { c: 0xc89a66 });
  const tag = plate(lab, world, '추', 0.62, 0.44, { x: HOME.x, y: 1.42, z: Z, rx: 0 });
  shadows(world);

  let guess = null, on = -1, held = false, done = new Map();
  const report = () => {
    const rows = [...done.values()].map((b) => [b.name, b.word]);
    lab.rows = rows; table(rows); opts.onRecord?.(rows);
  };
  const bendTo = (b, to, spring) => {
    const from = b.mesh.userData.bend;
    b.job = lab.tween(spring ? 0.9 : 0.7, (u) => {
      const k = spring ? 1 - Math.exp(-u * 5) * Math.cos(u * Math.PI * 4) * (1 - u) : 1 - (1 - u) * (1 - u);
      b.set(u >= 1 ? to : from + (to - from) * k);
      if (on === b.i && !held) weight.position.y = Y[b.i] + T / 2 - b.mesh.userData.bend;
    });
  };
  const guide = () => {
    if (done.size >= 4) return hint(null);
    const next = bars.find((b) => !done.has(b.i));
    hint({ from: () => weight.localToWorld(new THREE.Vector3(0, 0.45, 0)), to: () => new THREE.Vector3(0, Y[next.i] + 0.3, Z), label: on < 0 ? '추를 막대 가운데로 끌어요' : '다른 막대로 옮겨요', far: 0.85 });
  };
  function place(b) {
    on = b.i; tag.visible = false;
    const top = Y[b.i] + T / 2 - b.mesh.userData.bend;
    const from = weight.position.clone();
    lab.tween(0.15, (u) => weight.position.set(from.x + (0 - from.x) * u, from.y + (top - from.y) * u, Z), () => {
      bendTo(b, b.amount);
      lab.tween(0.75, () => {}, () => {
        done.set(b.i, b); report();
        read('now', b.name); read('bend', b.word);
        if (done.size === 4) finish(); else { tip(`${b.name} 막대는 ${b.word}.`); guide(); }
      });
    });
  }
  function lift() {
    if (on < 0) return;
    const b = bars[on]; on = -1;
    bendTo(b, 0, b.kind === 'rubber');
    read('now', '?'); read('bend', '?');
  }
  function finish() {
    step(2); hint(null); el.dataset.state = 'done';
    tip(`고무 막대가 가장 많이 휘고, 금속 막대는 거의 안 휘어요. ${guess === 'skip' ? '' : guess === 'rubber' ? '예상이 맞았어요!' : '예상과 달랐네요.'}`);
  }
  function reset() {
    lab.clear(); guess = null; on = -1; held = false; done = new Map();
    bars.forEach((b) => b.set(0));
    weight.position.set(HOME.x, 0.12, Z); tag.visible = true;
    report(); read('now', '?'); read('bend', '?'); step(0); hint(null); el.dataset.state = 'guess';
    tip('모양과 크기가 같은 막대 네 개예요. 추를 올리면 가장 많이 휘는 막대는 무엇일까요?');
  }

  // 추를 집어 든다(눌려 있던 막대는 다시 펴진다)
  const take = () => { lab.clear(); bars.forEach((b) => { if (b.i !== on) b.set(0); }); held = true; tag.visible = false; hint(null); lift(); };
  const pt = new THREE.Vector3();
  dragger(el, lab, {
    pick: (ray) => (ray.intersectObject(weight, true).length ? {} : null),
    down: (h) => {
      if (!guess) { tip('먼저 가장 많이 휘는 막대를 예상해서 눌러요.'); need(el, '.mg-choices .btn'); h.locked = true; return; }
      h.from = on; take();
      tip('추를 막대 가운데에 올려놓아요.');
    },
    move: (h, ray) => {
      if (h.locked) return;
      const p = onWall(THREE, ray, Z, pt); if (!p) return;
      weight.position.set(clamp(p.x, -2.4, 3.2), clamp(p.y - 0.4, 0, Y[0] + 0.6), Z); h.moved = true;
    },
    up: (h) => {
      if (h.locked) return;
      held = false;
      const y = weight.position.y, x = weight.position.x;
      let best = null;
      bars.forEach((b) => { const d = y - (Y[b.i] + T / 2); if (Math.abs(x) < 1.6 && d > -0.6 && d < 1.0 && (!best || Math.abs(d) < best.d)) best = { b, d: Math.abs(d) }; });
      if (best) { place(best.b); return; }
      const from = weight.position.clone();
      lab.tween(0.3, (u) => weight.position.set(from.x + (HOME.x - from.x) * u, from.y + (0.12 - from.y) * u, Z), () => { tag.visible = true; guide(); });
      tip(h.from >= 0 ? `추를 내리니 ${BARS[h.from][1]} 막대가 다시 곧게 펴졌어요.` : '추를 막대 가운데에 놓아야 해요.');
    },
  });
  const choose = (k) => {
    if (guess) return;
    guess = k; step(1); el.dataset.state = 'test';
    tip('좋아요! 추를 끌어서 막대 가운데에 올려 봐요.'); guide();
  };
  onChoose(lab, el, { guess: choose, again: reset });
  stage.setView({ theta: 0, phi: 1.46, frame: [[-3.25, 0, -0.5], [3.45, 5.9, 0.6]] });
  reset();

  // 자동 모드: 같은 추를 막대 네 개에 차례로 올려 휘는 정도를 본다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, tween, until, click }) => {
      if (guess === 'skip' || done.size || on >= 0) click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) choose('skip');
      for (const b of bars) {
        take();
        say(`${b.name} 막대 가운데에 추를 올려요.`);
        const from = weight.position.clone(), to = new THREE.Vector3(0, Y[b.i] + T / 2 + 0.3, Z);
        let put = false;
        try {
          await tween(1300, (u) => weight.position.lerpVectors(from, to, u));
          held = false; put = true; place(b);
        } finally {
          if (!put && !lab.canvas.classList.contains('mg-dragging')) { held = false; weight.position.set(HOME.x, 0.12, Z); tag.visible = true; }
        }
        await until(() => done.has(b.i), 600000);
        hint(null);
        await wait(2200);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return {
    get rows() { return lab.rows || []; }, pause() {}, dispose: lab.dispose,
    at: (what, i) => lab.screenOf(what === 'weight' ? weight.localToWorld(new THREE.Vector3(0, 0.4, 0)) : new THREE.Vector3(0, Y[i] + T / 2 + 0.4, Z)),
  };
}
