// 6-1 「지구의 운동」 01 — 하루 동안 태양의 위치 관찰하기
// 남쪽을 보고 선 아이 앞에서 해를 끌어 오전 8시 30분, 낮 12시 30분, 오후 4시 30분의 방향과 높이를 적는다.
import { dragger, onWall, proxy, shadows, clamp } from './lab-mag-common.js';
import { open613, onChoose, choice, AGAIN, canvasTex } from './lab-s613-common.js';
import { autoRun } from './auto-run.js';

const PI = Math.PI, A0 = 0.22, ZS = -2.2;
const STOPS = [
  { u: 0.12, time: '오전 8시 30분', name: '8시 30분', side: '동쪽', high: '낮아요' },
  { u: 0.5, time: '낮 12시 30분', name: '12시 30분', side: '남쪽', high: '가장 높아요' },
  { u: 0.88, time: '오후 4시 30분', name: '4시 30분', side: '서쪽', high: '낮아요' },
];
const clock = (u) => {
  const m = Math.round((8.5 + (u - 0.12) / 0.76 * 8) * 2) / 2, h = Math.floor(m), min = m - h ? ' 30분' : '';
  return h < 12 ? `오전 ${h}시${min}` : h === 12 ? `낮 12시${min}` : `오후 ${h - 12}시${min}`;
};

export async function mountSunPath(el, opts = {}) {
  const lab = await open613(el, {
    name: 'sunpath', aria: '하루 동안 태양의 위치를 관찰하는 실험. 화면의 해를 끌어요.',
    steps: ['예상', '안전', '관찰'],
    choices: choice('동 → 남 → 서', '동 → 남 → 서') + choice('서 → 남 → 동', '서 → 남 → 동') + choice('동 → 북 → 서', '동 → 북 → 서'),
    cells: [['time', '시각'], ['high', '태양의 높이']],
    buttons: ['태양 관찰 안경', '선글라스', '맨눈'].map((t) => `<button type="button" class="btn" data-act="eye" data-eye="${t}" hidden>${t}</button>`).join('')
      + ['동쪽', '남쪽', '서쪽'].map((t) => `<button type="button" class="btn" data-act="side" data-side="${t}" hidden>${t}</button>`).join('') + AGAIN,
    head: ['시각', '태양의 방향', '태양의 높이'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [LAND, WA] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-water.js')]);
  const root = stage.root, V = (x, y, z) => new THREE.Vector3(x, y, z);
  stage.setView({ theta: 0, phi: 1.34, frame: [[-2.75, 0, ZS], [2.75, 4.45, 1.5]] });

  // ── 하늘, 땅, 남쪽 마을
  const sky = canvasTex(THREE, 8, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6fb2ee'); gr.addColorStop(0.55, '#b9ddfa'); gr.addColorStop(1, '#eef8ff');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const oldBg = stage.scene.background; stage.scene.background = sky.tex;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(9, 72), new THREE.MeshStandardMaterial({ color: 0x8dbb5c, roughness: 1 }));
  ground.rotation.x = -PI / 2; ground.position.y = -0.012; ground.userData.noFrame = true; ground.userData.noShadow = true; root.add(ground);
  const town = new THREE.Group(); town.userData.noFrame = true; root.add(town);
  LAND.tree(town, -3.3, 0, -3.4, 1.0); LAND.house(town, -1.75, 0, -3.6, 0.75, { turn: 0.25 }); LAND.tree(town, -0.8, 0, -3.8, 0.7, 1);
  LAND.tree(town, 0.85, 0, -3.7, 0.9); LAND.house(town, 1.85, 0, -3.5, 0.8, { turn: -0.3, roof: 0x3f6f9a }); LAND.tree(town, 3.25, 0, -3.2, 0.95, 1);
  town.traverse((o) => { o.userData.noFrame = true; });
  const kid = new THREE.Group(); root.add(kid); kid.scale.setScalar(0.56); kid.position.set(0, 0, 1.0);
  LAND.child(kid, 0, 0, { turn: PI, shirt: 0xd9653b });
  shadows(kid);
  for (const [t, x, y, z] of [['동쪽', -2.4, 0.22, -0.3], ['남쪽', 0, 1.6, -2.4], ['서쪽', 2.4, 0.22, -0.3]]) { const n = KIT.label(t, { size: 0.3 }); n.position.set(x, y, z); root.add(n); }

  // ── 해가 지나는 길
  const at = (u) => { const a = A0 + u * (PI - 2 * A0); return V(-2.6 * Math.cos(a), 0.3 + 3.8 * Math.sin(a), ZS); };
  const flat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
  const way = new THREE.Group(); way.userData.noFrame = true; root.add(way);
  for (let i = 0; i <= 40; i++) { const p = at(i / 40); const d = WA.ball(way, p.x, p.y, p.z, 0.025, 0.025, 0.025, flat(0xffffff)); d.userData.noShadow = true; }
  const rings = STOPS.map((s) => {
    const p = at(s.u), r = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.032, 10, 40), flat(0xffffff)); r.position.copy(p); r.userData.noShadow = true; way.add(r);
    const n = KIT.label(s.name, { size: 0.23 }); n.position.set(p.x, p.y - 0.62, p.z); way.add(n);
    const ghost = WA.ball(way, p.x, p.y, p.z, 0.25, 0.25, 0.25, flat(0xffd964, { transparent: true, opacity: 0.7, depthWrite: false })); ghost.userData.noShadow = true; ghost.visible = false;
    return { r, ghost };
  });
  const sun = new THREE.Group(); root.add(sun);
  WA.ball(sun, 0, 0, 0, 0.32, 0.32, 0.32, flat(0xffb81f));
  WA.ball(sun, 0, 0, 0, 0.5, 0.5, 0.5, flat(0xffdf6a, { transparent: true, opacity: 0.38, depthWrite: false }));
  sun.traverse((o) => { o.userData.noShadow = true; o.userData.noFrame = true; });
  const grab = proxy(THREE, sun, 1.2, 1.2, 0.8);

  // ── 진행
  let phase = 'guess', guess = '', u = STOPS[0].u, got = 0, rec = [];
  const rows = () => STOPS.map((s, i) => [s.name, rec[i] ? s.side : '?', rec[i] ? s.high : '?']);
  const high = () => (u < 0.24 || u > 0.76 ? '낮아요' : Math.abs(u - 0.5) < 0.06 ? '가장 높아요' : u < 0.5 ? '높아져요' : '낮아져요');
  const place = () => {
    const p = at(u); sun.position.copy(p);
    const d = p.clone().sub(V(0, 0.4, 1.0)).normalize(); stage.key.position.copy(d.multiplyScalar(11));
    el.dataset.u = u.toFixed(3);
  };
  const readout = () => { const on = phase !== 'guess' && phase !== 'eye'; read('time', on ? clock(u) : '?'); read('high', on ? high() : '?'); };
  const sideButtons = (on) => { lab.showBtn('[data-act="side"]', on); };
  function go(next) {
    phase = next; el.dataset.phase = next;
    lab.showBtn('[data-act="eye"]', next === 'eye'); sideButtons(next === 'ask');
    sun.visible = next !== 'guess' && next !== 'eye'; way.visible = sun.visible;
    if (next === 'eye') { step(1); tip('태양을 보기 전에! 무엇으로 봐야 할까요?'); }
    else if (next === 'drag') {
      step(2);
      const s = STOPS[got];
      if (got === 0) { go('ask'); return; }
      tip(`해를 끌어 ${s.name}까지 옮겨요.`);
      hint({ from: () => sun, to: () => at(s.u), far: 0.5, label: '해를 끌어요' });
    } else if (next === 'ask') {
      hint(null); tip(got === 0 ? '남쪽을 보고 섰어요. 8시 30분의 해는 어느 쪽에 있나요?' : `${STOPS[got].name}의 해는 어느 쪽에 있나요?`);
    } else if (next === 'done') {
      tip(`해는 동쪽 → 남쪽 → 서쪽으로 움직여 보여요. (내 예상: ${guess})`);
      hint(null);
    }
    readout();
  }
  function reset() {
    lab.clear(); guess = ''; u = STOPS[0].u; got = 0; rec = [];
    step(0); hint(null); table(rows()); rings.forEach((r) => { r.ghost.visible = false; });
    el.querySelectorAll('[data-eye], [data-side]').forEach((b) => { b.removeAttribute('aria-pressed'); });
    place(); go('guess');
    tip('남쪽을 보고 서면, 태양은 하루 동안 어떻게 움직여 보일까요?');
  }

  const pt = V(0, 0, 0);
  const sunTo = (v) => {
    const top = phase === 'done' ? 1 : STOPS[got].u;
    u = clamp(v, phase === 'done' ? 0 : STOPS[got - 1].u, top);
    place(); readout();
    if (phase === 'drag' && u >= top - 0.012) { u = top; place(); go('ask'); }
  };
  dragger(el, lab, {
    pick: (ray) => (phase === 'drag' || phase === 'done') && ray.intersectObject(grab).length ? { k: 'sun' } : null,
    down: (h, ray) => { hint(null); if (onWall(THREE, ray, ZS, pt)) h.off = u - (pt.x + 2.6) / 5.2; },
    move: (h, ray) => {
      if (h.off === undefined || !onWall(THREE, ray, ZS, pt)) return;
      sunTo((pt.x + 2.6) / 5.2 + h.off);
    },
    up: () => {
      if (phase !== 'drag') return;
      tip(`${STOPS[got].name} 자리까지 더 끌어요.`);
      hint({ from: () => sun, to: () => at(STOPS[got].u), far: 0.5, label: '해를 끌어요' });
    },
  });

  const start = (v) => { guess = v; go('eye'); };
  onChoose(lab, el, {
    guess: start, again: reset,
    more: {
      eye: (b) => {
        if (phase !== 'eye') return;
        if (b.dataset.eye !== '태양 관찰 안경') { tip(`${b.dataset.eye === '맨눈' ? '맨눈으로' : '선글라스로'} 태양을 보면 눈을 다쳐요. 다시 골라요.`); return; }
        go('drag');
      },
      side: (b) => {
        if (phase !== 'ask') return;
        const s = STOPS[got];
        if (b.dataset.side !== s.side) { tip('남쪽을 보고 서면 왼쪽이 동쪽, 오른쪽이 서쪽이에요. 다시 골라요.'); return; }
        rec[got] = true; rings[got].ghost.visible = true; got++; table(rows()); opts.onRecord?.(rows());
        go(got === STOPS.length ? 'done' : 'drag');
      },
    },
  });
  reset();

  // ── 자동 모드: 해를 손으로 끄는 것과 같은 함수로 옮긴다
  const auto = autoRun(el, {
    say: tip, keep: '[data-guess], [data-eye], [data-side]',
    script: async ({ say, wait, tween, until, click }) => {
      click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      await until(() => phase !== 'eye', 3500);
      if (phase === 'eye') { say('태양은 태양 관찰 안경으로 봐야 해요.'); await wait(2000); click('[data-eye="태양 관찰 안경"]'); }
      for (let i = 0; i < STOPS.length; i++) {
        const s = STOPS[i];
        if (phase === 'drag') {
          hint(null); say(`해를 ${s.name} 자리로 옮겨요.`);
          const u0 = u;
          await tween(3000, (k) => { if (phase === 'drag') sunTo(u0 + (s.u - u0) * k); });
        }
        await until(() => got > i || phase === 'ask', 2000);
        await until(() => got > i, 3500);
        if (got > i) continue;
        say(`${s.name}의 해는 ${s.side}에 있고, ${s.high}.`);
        await wait(2500);
        click(`[data-side="${s.side}"]`);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());
  return {
    get rows() { return rec.length ? rows() : []; },
    pause() {},
    dispose: () => { stage.scene.background = oldBg; sky.tex.dispose(); lab.dispose(); },
  };
}
