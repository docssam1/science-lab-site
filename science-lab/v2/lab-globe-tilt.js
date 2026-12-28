// 6-2 1단원 「지구본의 자전축을 기울이면 무엇이 달라질까요?」
// 전등(태양) 둘레로 지구본을 끌어 한 바퀴 돌리며 (가)~(라) 자리의 남중 고도를 잰다. 자전축을 세우고 한 번, 기울이고 한 번.
import { open621, choice, onChoose, need, AGAIN, dragger, onFloor, proxy, deskMat, drawn } from './lab-s621-common.js';
import { autoRun } from './auto-run.js';

const RX = 2.7, RZ = 2.2, Y = 1.2, GR = 0.86, D = Math.PI / 180, TILT = 23.5;
const SPOTS = [
  { key: '(가)', a: Math.PI }, { key: '(나)', a: Math.PI / 2 }, { key: '(다)', a: 0 }, { key: '(라)', a: -Math.PI / 2 },
];
// 교재 표
const ALT = { up: [52, 52, 52, 52], tilt: [76, 52, 29, 52] };
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export async function mountGlobeTilt(el, opts = {}) {
  const lab = await open621(el, {
    name: 'globe-tilt', aria: '전등과 지구본. 지구본을 끌어 전등 둘레를 한 바퀴 돌리며 우리나라의 남중 고도를 재요.',
    steps: ['예상하기', '세워서 돌리기', '기울여 돌리기'],
    choices: choice('vary', '달라져요') + choice('same', '늘 같아요'),
    cells: [['spot', '지구본 자리'], ['axis', '자전축'], ['alt', '남중 고도']],
    buttons: '<button type="button" class="btn primary" data-act="tilt" hidden>자전축 기울이기</button>' + AGAIN,
    head: ['자리', '세웠을 때', '기울였을 때'],
  });
  if (!lab) return {};
  const S = await import('../tools/textbook-3d/parts-s62-u01.js').catch(() => null);
  if (!el.isConnected) return {};
  if (!S) { el.innerHTML = '<div class="lab3d"><p class="lab3d-tip">지구본 그림을 불러오지 못했어요. 화면을 새로 고쳐 주세요.</p></div>'; return {}; }
  const { THREE, P, stage, world, read, tip, table, step, hint, extra } = lab;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const flat = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: o < 1, opacity: o, depthWrite: o === 1 });
  deskMat(lab, world, 9, 8, { color: 0x5b4a3a });

  // 가운데 전등
  P.cyl(world, 0.45, 0.55, 0.14, P.matte(0x6e5236), 0, 0.07, 0, 48);
  P.cyl(world, 0.07, 0.07, Y - 0.1, P.metal(0xaab2bd), 0, (Y - 0.1) / 2 + 0.08, 0, 20);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 20), flat(0xffd34d)); bulb.position.y = Y; world.add(bulb);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 20), flat(0xffe287, 0.28)); halo.position.y = Y; world.add(halo);
  // 길과 자리
  const ring = [];
  for (let k = 0; k <= 96; k++) { const a = k / 96 * Math.PI * 2; ring.push([Math.cos(a) * RX, 0.015, Math.sin(a) * RZ]); }
  P.tube(world, ring, 0.018, flat(0xf3e2bd), { n: 200 });
  const pads = SPOTS.map((s) => {
    const x = Math.cos(s.a) * RX, z = Math.sin(s.a) * RZ;
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.42, 40), flat(0xf3e2bd, 0.55)); pad.rotation.x = -Math.PI / 2; pad.position.set(x, 0.02, z); world.add(pad);
    const l = drawn(lab, world, 1.12, 0.63, 200, (g, w, h) => {
      g.fillStyle = '#fffaf0'; g.beginPath(); g.roundRect(3, 3, w - 6, h - 6, 22); g.fill();
      g.fillStyle = '#2a2016'; g.font = '900 74px Pretendard, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s.key, w / 2, h / 2 + 5);
    });
    l.position.set(x * (s.a === 0 || s.a === Math.PI ? 1.06 : 1), 0.12, z + (z > 0.1 ? 0.85 : z < -0.1 ? -0.85 : 1.15)); l.rotation.x = -0.75;
    return pad;
  });

  // 지구본
  const earth = S.globe(world, [-RX, Y, 0], GR, [0, Y, 0], {}).g;
  const tiltG = earth.children[0], spin = tiltG.children[0];
  const ball = spin.children.find((m) => m.geometry?.type === 'SphereGeometry' && m.material.uniforms);
  const stem = P.cyl(earth, 0.045, 0.045, Y - 0.1, P.metal(0xaab2bd), 0, -(Y - 0.1) / 2 - 0.1, 0, 16); stem.userData.noShadow = true;
  P.cyl(earth, 0.3, 0.36, 0.1, P.matte(0x8a5a35), 0, -Y + 0.07, 0, 32);
  proxy(THREE, earth, 1.8, 2.2, 1.8, 0, -0.1, 0);
  // 자전축이 한눈에 보이게 굵은 막대를 덧댄다
  const axis = P.line(tiltG, [0, -GR * 1.3, 0], [0, GR * 1.62, 0], flat(0x2b2118), 0.045); axis.userData.noShadow = true;
  P.mesh(tiltG, new THREE.SphereGeometry(0.11, 24, 16), flat(0xe0402c), 0, GR * 1.62, 0).userData.noShadow = true;
  const korea = S.onGlobe(37.5, 127.5);

  let ang = Math.PI, tilted = false, phase = 'guess', guess = null, got = [new Set(), new Set()], held = false, off = 0, turned = 0;

  function place() {
    earth.position.set(Math.cos(ang) * RX, Y, Math.sin(ang) * RZ);
    tiltG.rotation.z = tilted ? -TILT * D : 0;
    const sun = V(0, Y, 0).sub(earth.position).normalize();
    ball.material.uniforms.sun.value.copy(sun);
    // 우리나라가 늘 태양 쪽(남중)에 오게 돌린다
    const s = sun.clone().applyAxisAngle(V(0, 0, 1), tilted ? TILT * D : 0);
    spin.rotation.y = Math.atan2(s.x, s.z) - Math.atan2(korea.x, korea.z);
  }
  const rows = () => SPOTS.map((s, i) => [s.key, got[0].has(i) ? `${ALT.up[i]}°` : '?', got[1].has(i) ? `${ALT.tilt[i]}°` : '?']);
  function gauge(alt) {
    const cx = 60, cy = 92, r = 74, x = cx + Math.cos((alt ?? 0) * D) * r, y = cy - Math.sin((alt ?? 0) * D) * r;
    const ax = cx + Math.cos((alt ?? 0) * D) * 30, ay = cy - Math.sin((alt ?? 0) * D) * 30;
    extra.innerHTML = `<svg viewBox="0 0 320 112" role="img" aria-label="${alt === null ? '아직 재지 않았어요' : `남중 고도 ${alt}도`}" style="max-width:320px">
      <line x1="12" y1="${cy}" x2="208" y2="${cy}" stroke="#8a6b45" stroke-width="4" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="#c8452f"/>
      ${alt === null ? '' : `<line x1="${x}" y1="${y}" x2="${cx}" y2="${cy}" stroke="#f0a400" stroke-width="4"/><path d="M${cx + 30} ${cy} A30 30 0 0 0 ${ax} ${ay}" fill="none" stroke="#243184" stroke-width="3"/><circle cx="${x}" cy="${y}" r="11" fill="#ffb81c"/>`}
      <text x="214" y="50" font-size="13" font-weight="700" fill="#4b5683">우리나라에서 본</text><text x="214" y="68" font-size="13" font-weight="700" fill="#4b5683">한낮의 태양</text>
      <text x="214" y="94" font-size="24" font-weight="900" fill="#141b5d">${alt === null ? '?' : `${alt}°`}</text></svg>`;
    extra.hidden = false;
  }
  function set(p) { phase = p; el.dataset.state = p; guide(); }
  function guide() {
    hint(null);
    if (phase !== 'up' && phase !== 'tilted') return;
    const g = got[tilted ? 1 : 0]; if (g.size === 4) return;
    const next = [1, 2, 3, 0].find((i) => !g.has(i)) ?? 0, a = SPOTS[next].a;
    hint({ from: () => earth.position, to: () => V(Math.cos(a) * RX, Y, Math.sin(a) * RZ), label: '지구본을 끌어 돌려요', far: 0.8 });
  }
  const spotNow = () => SPOTS.findIndex((s) => Math.abs(wrap(ang - s.a)) < 0.2);
  function show() {
    const i = spotNow(), known = i >= 0 && got[tilted ? 1 : 0].has(i);
    read('spot', i < 0 ? '?' : SPOTS[i].key); read('axis', tilted ? '기울임' : '똑바로');
    const alt = known ? ALT[tilted ? 'tilt' : 'up'][i] : null;
    read('alt', alt === null ? '?' : `${alt}°`); gauge(alt);
  }
  function record(i) {
    const g = got[tilted ? 1 : 0]; if (g.has(i)) return;
    g.add(i); pads[i].material.color.set(0x55c39a); pads[i].material.opacity = 0.9;
    lab.rows = rows(); table(lab.rows); opts.onRecord?.(lab.rows);
    if (g.size < 4) tip(`${SPOTS[i].key} 자리의 남중 고도는 ${ALT[tilted ? 'tilt' : 'up'][i]}°예요. 계속 돌려요.`);
  }
  function lap() {
    const g = got[tilted ? 1 : 0]; if (g.size < 4) return;
    held = false; hint(null);
    if (!tilted) {
      set('between'); el.querySelector('[data-act="tilt"]').hidden = false; need(el, '[data-act="tilt"]');
      tip('자전축을 세우면 네 자리 모두 52°로 같아요. 이제 자전축을 기울여요.');
    } else {
      set('done');
      tip(`기울이면 (가)는 76°, (다)는 29°로 달라져요. (가)는 여름, (다)는 겨울이에요.${guess === 'skip' ? '' : guess === 'vary' ? ' 예상이 맞았어요!' : ' 예상과 달랐네요.'}`);
    }
  }
  function reset() {
    lab.clear(); ang = Math.PI; tilted = false; got = [new Set(), new Set()]; guess = null; held = false;
    pads.forEach((p) => { p.material.color.set(0xf3e2bd); p.material.opacity = 0.55; });
    el.querySelector('[data-act="tilt"]').hidden = true; need(el, null);
    lab.rows = []; table([]); place(); show(); step(0); set('guess');
    tip('자전축을 기울인 지구본이 전등 둘레를 돌면, 자리마다 남중 고도는 어떻게 될까요?');
  }
  stage.fitMargin = 0.96;
  lab.view({ theta: 0, phi: 0.78, frame: [[-3.5, 0, -2.9], [3.5, 2.55, 3.55]] });

  function choose(v) {
    if (phase !== 'guess') return; guess = v; step(1); set('up'); record(0); show();
    tip('자전축을 똑바로 세웠어요. 지구본을 끌어 전등 둘레를 한 바퀴 돌려요.');
  }
  onChoose(lab, el, {
    guess: choose,
    again: reset,
    more: {
      tilt: () => {
        if (phase !== 'between') return;
        el.querySelector('[data-act="tilt"]').hidden = true; need(el, null); set('wait'); lab.show();
        const from = ang, d = wrap(Math.PI - ang);
        lab.tween(0.9, (u) => { const e = u * u * (3 - 2 * u); ang = from + d * e; tilted = true; place(); tiltG.rotation.z = -TILT * D * e; }, () => {
          ang = Math.PI; place(); step(2); set('tilted'); record(0); show();
          tip('자전축이 23.5° 기울었어요. 기울인 채로 다시 한 바퀴 돌려요.');
        });
      },
    },
  });

  const angleAt = (ray) => { const p = onFloor(THREE, ray, Y); return p ? Math.atan2(p.z / RZ, p.x / RX) : null; };
  dragger(el, lab, {
    pick: (ray) => {
      if (phase !== 'up' && phase !== 'tilted') return null;
      stage.root.updateMatrixWorld(true);
      return ray.intersectObject(earth, true).length ? 'earth' : null;
    },
    down: (h, ray) => { held = true; const a = angleAt(ray); off = a === null ? 0 : wrap(a - ang); hint(null); },
    move: (h, ray) => {
      if (!held) return;
      const a = angleAt(ray); if (a === null) return;
      const d = Math.max(-0.5, Math.min(0.5, wrap(a - off - ang)));
      // 지나가는 자리를 빠뜨리지 않고 적는다
      for (let k = 1; k <= 4; k++) {
        const b = ang + d * k / 4;
        SPOTS.forEach((s, i) => { if (Math.abs(wrap(b - s.a)) < 0.16) record(i); });
      }
      ang = wrap(ang + d); place(); show(); lap();
    },
    up: () => {
      held = false;
      const s = SPOTS.find((x) => Math.abs(wrap(ang - x.a)) < 0.25);
      if (s) { ang = s.a; place(); record(SPOTS.indexOf(s)); show(); lap(); }
      guide();
    },
  });

  lab.probe = { earth: () => earth.position.clone(), orbit: (a) => V(Math.cos(a) * RX, Y, Math.sin(a) * RZ) };
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    ctl.click('[data-act="again"]');
    try {
      ctl.say('남중 고도는 자리마다 어떻게 될까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      for (const turn of [0, 1]) {
        if (turn === 1) {
          await ctl.wait(2500);
          ctl.click('[data-act="tilt"]');
          await ctl.until(() => phase === 'tilted', 30000);
          if (phase !== 'tilted') return;
        }
        for (const i of [1, 2, 3]) {   // (가)에서 시작해 (나)·(다)·(라)로
          await ctl.wait(2000);
          hint(null);
          const from = ang, d = wrap(SPOTS[i].a - from);
          await ctl.tween(1500, (u) => { ang = wrap(from + d * u); place(); show(); });
          ang = SPOTS[i].a; place(); record(i); show(); lap();
        }
      }
    } finally {
      if (!held) guide();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return lab.rows || []; }, pause() {}, dispose: () => lab.dispose?.() };
}
