// 5-1 「지층과 화석」 02 — 화석으로 옛 환경 알아내기.
// 솔을 손가락으로 끌어 흙을 털면 화석이 나타난다. 어떤 화석인지 보고 옛날에 그곳이 어땠는지 고른다.
import { dragger, onFloor, proxy, shadows, deskMat, clamp, reduced } from './lab-mag-common.js';
import { onActs, need } from './lab-s42-common.js';
import { openS511, quiet } from './lab-s511-common.js';
import { autoRun } from './auto-run.js';

const ASSET = 'https://docssam1.github.io/science-lab-assets/textbook/s51-u01/';
const ENVS = ['따뜻하고 얕은 바다', '따뜻하고 습기 많은 곳', '바다나 강, 호수'];
const FOSSILS = [
  { key: 'coral', name: '산호 화석', env: 0, pic: 'env-sea', alt: '산호가 사는 바다', why: '산호는 따뜻하고 얕은 바다에 살아요.', then: '그곳은 따뜻하고 얕은 바다였어요.' },
  { key: 'fern', name: '고사리 화석', env: 1, pic: 'env-fern', alt: '고사리가 자라는 숲', why: '고사리는 따뜻하고 습기가 많은 곳에서 자라요.', then: '그곳은 따뜻하고 습기가 많았어요.' },
  { key: 'shell', name: '조개 화석', env: 2, pic: '', alt: '', why: '조개는 바다나 강, 호수에 살아요.', then: '그곳은 물에 잠겨 있었어요.' },
];
const W = 4.2, D = 3.1, TH = 0.45;

export async function mountFossilEnv(el, opts = {}) {
  const lab = await openS511(el, {
    name: 'fossil-env', aria: '흙에 덮인 돌판과 솔. 솔을 손가락으로 끌어 흙을 털면 화석이 나타나요.',
    steps: ['산호 화석', '고사리 화석', '조개 화석'],
    cells: [['fossil', '찾은 화석'], ['env', '옛날 그곳은']],
    buttons: '<button type="button" class="btn primary" data-act="next" hidden>다음 돌 털기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['화석', '옛날 그곳은'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  // 처음 차례에는 화석 이름을 숨긴다
  el.querySelectorAll('.mg-steps li').forEach((li, i) => { li.textContent = `돌 ${i + 1}`; });
  const F = await import('../tools/textbook-3d/parts-s51-u01.js');
  const root = stage.root, $next = el.querySelector('[data-act="next"]');
  const picker = document.createElement('div');
  picker.className = 'mg-envpick'; picker.hidden = true;
  picker.innerHTML = ENVS.map((n, i) => `<button type="button" class="btn" data-env="${i}">${n}</button>`).join('');
  el.querySelector('.lab3d-read').before(picker);
  const pic = document.createElement('img');
  pic.alt = ''; pic.decoding = 'async';
  const showPic = (on) => { pic.style.display = on ? 'block' : 'none'; };
  pic.style.cssText = 'display:none;width:min(92%,360px);height:auto;margin:4px auto 8px';
  picker.after(pic);
  stage.setView({ theta: 0, phi: 0.68, frame: [[-2.3, 0, -1.7], [2.3, 1.5, 1.75]] });
  stage.fitMargin = 1.0;
  deskMat(lab, root, 6.4, 5.4);

  // 돌판과 화석
  const made = {};
  function build(key) {
    if (made[key]) return made[key];
    const g = P.grp(root);
    let R = () => [0, 0];
    if (key === 'fern') { const ink = F.fernInk(); R = (x, z) => { const v = ink(x / 3.8 + 0.5, z / (3.8 * 0.625) + 0.5); return [0.02 * v, 0.9 * v]; }; }
    F.slab(g, { w: W, d: D, th: TH, c: { coral: 0xa79a83, fern: 0xcbb288, shell: 0x9c9a92 }[key], dark: 0x4d3823, sd: { coral: 3.3, fern: 5.1, shell: 6.3 }[key], R, n: key === 'fern' ? 560 : 260 });
    let top;
    if (key === 'coral') { F.chunk(g, 'coral', 0, TH - 0.08, 0, 0.82, { sd: 5.3, sh: [1.3, 0.72, 1], cut: 11, k: 1, seg: 280 }); top = (x, z) => { const r = Math.hypot(x / 1.12, z / 0.9); return TH + (r < 1 ? 0.92 * Math.sqrt(1 - r ** 4) : 0); }; }
    else if (key === 'shell') { const s = P.grp(g, 0, TH - 0.04, 0.1); s.rotation.y = 0.35; F.shell(s, 0.9, { c: [0x8c7862, 0xd8c7a6], n: 230 }); top = (x, z) => { const r = Math.hypot(x / 1.6, z / 1.0); return TH + (r < 1 ? 0.45 * (1 - r * r) : 0); }; }
    else top = () => TH + 0.04;
    shadows(g);
    return (made[key] = { g, top });
  }

  // 덮고 있는 흙
  const N = 1500, soil = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), P.matte(0xffffff, { roughness: 0.95, flatShading: true }), N);
  soil.userData.noFrame = true; soil.castShadow = true; soil.receiveShadow = true; soil.frustumCulled = false; root.add(soil);
  const bits = [], dummy = new THREE.Object3D(), col = new THREE.Color(), COLORS = [0x8a6a42, 0x9b7b4f, 0x7a5a38, 0xa8895c, 0x6f5233];
  const rnd = (i) => { const x = Math.sin(i * 91.7 + 1.3) * 43758.5453; return x - Math.floor(x); };
  const put = (b, i) => {
    dummy.position.set(b.x, b.y, b.z); dummy.rotation.set(b.a, b.b, 0);
    dummy.scale.set(b.s * b.k, b.s * 0.6 * b.k, b.s * b.k); dummy.updateMatrix(); soil.setMatrixAt(i, dummy.matrix);
  };
  function cover(top) {
    bits.length = 0;
    const cols = 43, rows = Math.ceil(N / cols);
    for (let i = 0; i < N; i++) {
      const u = (i % cols + 0.5 + (rnd(i) - 0.5) * 0.9) / cols, v = (Math.floor(i / cols) + 0.5 + (rnd(i + 7) - 0.5) * 0.9) / rows;
      const x = (u - 0.5) * (W - 0.45), z = (v - 0.5) * (D - 0.4);
      bits.push({ x, z, y: top(x, z) + 0.03 + 0.07 * rnd(i + 3), s: 0.085 + 0.05 * rnd(i + 5), a: rnd(i + 11) * 6, b: rnd(i + 13) * 6, k: 1, gone: false });
      put(bits[i], i); soil.setColorAt(i, col.set(COLORS[i % COLORS.length]));
    }
    soil.instanceMatrix.needsUpdate = true; soil.instanceColor.needsUpdate = true;
  }

  // 솔
  const brush = P.grp(root);
  P.box(brush, 0.72, 0.18, 0.36, P.paint(0xb97f45), 0, 0.3, 0, 0.06);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) P.cyl(brush, 0.022, 0.012, 0.3, P.matte(0xf1e2b8), -0.3 + i * 0.085, 0.08, -0.1 + j * 0.1, 8);
  const handle = P.box(brush, 0.9, 0.12, 0.17, P.paint(0x2f6b4a), 0.72, 0.36, 0, 0.05); handle.rotation.z = 0.1;
  shadows(brush); brush.traverse((o) => { o.userData.noFrame = true; });
  const PARK = new THREE.Vector3(1.25, 1.25, 1.35);
  const area = proxy(THREE, root, W + 0.6, 1.4, D + 0.6, 0, 0.8, 0);
  const brushBox = proxy(THREE, brush, 1.9, 0.8, 0.8, 0.3, 0.2, 0);

  let at = 0, phase = 'brush', rows = [], removed = 0, flying = [], wrong = 0;
  // 자동 보기가 대신 고른 화석(shown)은 아이의 기록으로 넘기지 않는다
  const shown = new Set(); let showing = false;
  const mine = () => rows.filter((r) => !shown.has(r[0]));

  function status() {
    const f = FOSSILS[at];
    read('fossil', phase === 'brush' ? '?' : f.name);
    read('env', phase === 'done' || phase === 'end' ? ENVS[f.env] : '?');
    el.dataset.state = `${at},${phase},${removed}`;
  }
  function guide() {
    hint({ from: () => brush.position.clone().add(new THREE.Vector3(0, 0.3, 0)), to: () => new THREE.Vector3(-0.8, 1.0, -0.2), far: 0.9, label: '솔을 끌어 흙을 털어요' });
  }
  function load(i) {
    at = i; phase = 'brush'; removed = 0; flying = []; wrong = 0;
    const f = build(FOSSILS[i].key);
    Object.values(made).forEach((m) => { m.g.visible = m === f; });
    cover(f.top); brush.visible = true; brush.position.copy(PARK); picker.hidden = true; showPic(false); $next.hidden = true;
    step(i); status(); guide();
    tip(i ? '다음 돌이에요. 솔로 흙을 털어 무엇이 있는지 찾아요.' : '흙 속에 옛날 생물의 흔적이 있어요. 솔로 흙을 털어요.');
  }
  function sweep(x, z) {
    let n = 0;
    for (let i = 0; i < bits.length; i++) {
      const b = bits[i];
      if (b.gone || Math.hypot(b.x - x, b.z - z) > 0.5) continue;
      b.gone = true; removed++; n++;
      const a = Math.atan2(b.z - z, b.x - x);
      flying.push({ i, t: 0, vx: Math.cos(a) * (1.2 + rnd(i)), vz: Math.sin(a) * (1.2 + rnd(i + 2)) });
    }
    if (n) status();
    if (phase === 'brush' && removed > N * 0.7) found();
  }
  function found() {
    phase = 'pick'; hint(null); brush.visible = false;
    bits.forEach((b, i) => { if (!b.gone) { b.gone = true; removed++; flying.push({ i, t: 0, vx: (b.x >= 0 ? 1 : -1) * (1.5 + rnd(i)), vz: b.z }); } });
    el.querySelectorAll('.mg-steps li')[at].textContent = FOSSILS[at].name;
    picker.hidden = false; status();
    tip(`${FOSSILS[at].name}을 찾았어요! 옛날에 이곳은 어떤 곳이었을까요?`);
    requestAnimationFrame(() => picker.scrollIntoView?.({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }));
  }
  function choose(i) {
    if (phase !== 'pick') return;
    const f = FOSSILS[at];
    if (i !== f.env) { wrong++; tip(wrong > 1 ? `${f.why} 다시 골라요.` : `${f.name.replace(' 화석', '')}가 지금 어디에 사는지 떠올려 다시 골라요.`); return; }
    phase = 'done'; picker.hidden = true; status();
    if (showing) shown.add(f.name);
    rows.push([f.name, ENVS[f.env]]); table(rows); if (!showing) opts.onRecord?.(mine());
    if (f.pic) { pic.src = `${ASSET}${f.pic}.webp`; pic.alt = f.alt; showPic(true); }
    if (at < 2) { $next.hidden = false; need(el, '[data-act="next"]'); tip(`맞아요! ${f.why} 그래서 ${f.then}`); }
    else { phase = 'end'; step(3); tip(`맞아요! ${f.then} 화석을 보면 옛날 환경을 알 수 있어요.`); status(); }
  }
  lab.frames.add((dt) => {
    if (!flying.length) return;
    for (const q of flying) {
      q.t = reduced() ? 1 : q.t + dt * 2.4; const b = bits[q.i];
      b.x += q.vx * dt; b.z += q.vz * dt; b.y += (1 - 2.2 * q.t) * dt * 2; b.k = Math.max(0, 1 - q.t); put(b, q.i);
    }
    flying = flying.filter((q) => q.t < 1); soil.instanceMatrix.needsUpdate = true;
  });
  const pt = new THREE.Vector3(), BY = TH + 0.45;
  dragger(el, lab, {
    pick: (r) => (phase === 'brush' && (r.intersectObject(area).length || r.intersectObject(brushBox).length) ? {} : null),
    down: (h, r) => { hint(null); h.move = true; const p = onFloor(THREE, r, BY, pt); if (p) { brush.position.set(p.x, BY, p.z); sweep(p.x, p.z); } },
    move: (h, r) => {
      if (phase !== 'brush') return;
      const p = onFloor(THREE, r, BY, pt); if (!p) return;
      const x = clamp(p.x, -2.2, 2.2), z = clamp(p.z, -1.7, 1.7);
      brush.position.set(x, BY, z); sweep(x, z);
    },
    up: () => { if (phase !== 'brush') return; tip(removed > N * 0.35 ? '조금만 더 털어요. 화석이 보이기 시작해요.' : '흙 위를 문지르듯 끌어요.'); },
  });
  onActs(lab, el, { next: () => { need(el, null); load(at + 1); }, reset: () => reset() });
  lab.stage._on(picker, 'click', (e) => { const b = e.target.closest('[data-env]'); if (b) choose(Number(b.dataset.env)); });
  function reset() {
    rows = []; shown.clear(); table(rows); need(el, null);
    el.querySelectorAll('.mg-steps li').forEach((li, i) => { li.textContent = `돌 ${i + 1}`; });
    load(0);
  }
  reset();

  // ── 자동 모드: 손으로 문지를 때와 같은 함수로 솔을 움직인다
  const auto = autoRun(el, {
    say: tip, keep: '[data-env], [data-act="next"]',
    script: async ({ say, wait, tween, until, click }) => {
      click('[data-act="reset"]');
      for (let i = 0; i < FOSSILS.length; i++) {
        const f = FOSSILS[i];
        if (at !== i) return;
        hint(null); say('솔로 흙을 털어요.');
        for (let k = 0; k < 3 && phase === 'brush'; k++) {
          const z = (k - 1) * 0.9, side = k % 2 ? -1 : 1;
          await tween(1300, (u) => {
            if (phase !== 'brush') return;
            const x = side * (-1.9 + 3.8 * u);
            brush.position.set(x, BY, z); sweep(x, z);
          });
        }
        await until(() => phase !== 'brush', 2000);
        await until(() => phase !== 'pick' || at !== i, 4000);
        if (at === i && phase === 'pick') {
          say(f.why);
          await wait(2500);
          showing = true;
          try { click(`[data-env="${f.env}"]`); } finally { showing = false; }
          say(i < 2 ? `${f.why} 그래서 ${f.then}` : `${f.then} 화석을 보면 옛날 환경을 알 수 있어요.`);
        }
        await wait(2500);
        if (i < 2 && at === i && phase === 'done') click('[data-act="next"]');
      }
    },
  });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return mine(); }, pause() {}, dispose: lab.dispose };
}
