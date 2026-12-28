// 5-2 날씨와 우리 생활 01 — 차가운 컵 겉면에는 무엇이 생길까요?
// 얼음 그릇을 끌어 한쪽 컵에 넣고, 5분 기다린 뒤 돋보기를 끌어 두 컵 겉면을 살펴본다.
import { openS523, onActs, need, carry, glide, proxy, shadows, deskMat, drop } from './lab-s523-common.js';
import { autoRun } from './auto-run.js';

const CUP_X = [-1.45, 1.45], R = 0.9, H = 2.3, LEVEL = 1.55;
const NAME = ['가', '나'];

export async function mountDewCup(el, opts = {}) {
  const lab = await openS523(el, {
    name: 'dewcup', aria: '물이 든 컵 두 개와 얼음 그릇. 얼음 그릇을 끌어 컵에 넣고 돋보기로 겉면을 살펴봐요.',
    steps: ['예상하기', '얼음 넣기', '기다리기', '관찰하기'],
    choices: '<button type="button" class="btn" data-guess="얼음물 컵">얼음물<br>컵</button><button type="button" class="btn" data-guess="실온 물 컵">실온 물<br>컵</button><button type="button" class="btn" data-guess="두 컵 모두">두 컵<br>모두</button>',
    cells: [['c0', '가 컵 겉면'], ['c1', '나 컵 겉면']],
    buttons: '<button type="button" class="btn primary" data-act="wait" disabled>5분 기다리기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['컵', '담은 것', '겉면'],
  });
  if (!lab) return {};
  const { THREE, P, W, stage, read, tip, table, step, hint } = lab;
  const root = stage.root;
  stage.setView({ theta: 0, phi: 1.2, frame: [[-2.6, -0.1, -0.9], [2.6, 3.55, 1.4]] });
  deskMat(lab, root, 6.6, 3.4);

  const cups = CUP_X.map((x, i) => {
    const g = new THREE.Group(); g.position.x = x; root.add(g);
    P.cyl(g, R + 0.2, R + 0.24, 0.1, P.paint(i ? 0x2f7d6e : 0x3d6ea8), 0, 0.05, 0);
    const c = P.grp(g, 0, 0.1, 0);
    W.beaker(c, 0, 0, 0, { r: R, h: H, marks: false, spout: false });
    W.pool(c, R - 0.07, 0.06, LEVEL);
    const ice = P.grp(c);
    const dewG = P.grp(c);
    W.dew(dewG, R + 0.015, 0.2, LEVEL - 0.05, 90, 0.05);
    dewG.children.forEach((d) => { d.userData.full = d.scale.clone(); });
    dewG.visible = false;
    shadows(g);
    return { x, g, ice, dew: dewG, sign: lab.sign(root, x, 3.05, 0, 0.36) };
  });

  // 얼음 그릇
  const bowl = new THREE.Group(); root.add(bowl);
  const HOME = new THREE.Vector3(0, 0.02, 0.95);
  P.lathe(bowl, [[0, 0], [0.34, 0], [0.52, 0.34], [0.55, 0.36], [0.47, 0.36], [0.31, 0.06], [0, 0.06]], P.paint(0xd9732e, { side: THREE.DoubleSide }), 0, 0, 0);
  const cubes = P.grp(bowl);
  const CUBES = [[-0.18, 0.28, 0.02], [0.18, 0.28, -0.05], [0.0, 0.52, 0.02], [0.02, 0.28, 0.2]].map((q, i) => {
    const w = P.grp(cubes, ...q); W.ice(w, 0, 0, 0, 0.36, { rot: [0.3 * i, i, 0.2] }); w.userData.home = q; return w;
  });
  shadows(bowl);
  const bowlGrab = proxy(THREE, bowl, 1.5, 1.2, 1.2, 0, 0.35, 0);
  const bowlSign = lab.sign(root, 0, 1.15, 0.95, 0.3);

  // 돋보기 — 컵 위에 놓으면 겉면이 크게 보인다
  function zoomTex(wet) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 256, 0); bg.addColorStop(0, '#7fc3e6'); bg.addColorStop(0.45, '#b9e2f4'); bg.addColorStop(1, '#6fb4da'); g.fillStyle = bg; g.fillRect(0, 0, 256, 256);
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(52, 0, 16, 256); g.fillRect(78, 0, 6, 256);
    if (wet) {
      for (let i = 0; i < 26; i++) {
        const x = 22 + lab.W.seed(i * 3 + 1) * 212, y = 22 + lab.W.seed(i * 5 + 2) * 212, r = 9 + lab.W.seed(i * 7 + 3) * 17;
        const d = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
        d.addColorStop(0, '#ffffff'); d.addColorStop(0.35, '#d9f1fb'); d.addColorStop(1, '#3f8fbe');
        g.fillStyle = d; g.beginPath(); g.ellipse(x, y, r * 0.86, r, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = 'rgba(20,60,90,.55)'; g.lineWidth = 2.5; g.stroke();
      }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const tex = [zoomTex(false), zoomTex(true)];
  const lens = new THREE.Group(); root.add(lens);
  const LHOME = new THREE.Vector3(2.35, 0.75, 1.25), LZ = 1.25;
  const glassM = new THREE.MeshBasicMaterial({ color: 0xdff3fb, transparent: true, opacity: 0.35, depthWrite: false, toneMapped: false });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.52, 64), glassM); disc.renderOrder = 8; disc.userData.noShadow = true; lens.add(disc);
  const ring = P.torus(lens, 0.56, 0.075, P.metal(0x3a4652, { roughness: 0.35 }), 0, 0, 0.01); ring.renderOrder = 9;
  const handle = P.cyl(lens, 0.1, 0.12, 0.75, P.paint(0xb4512e), 0.62, -0.62, 0); handle.rotation.z = Math.PI / 4;
  const lensGrab = proxy(THREE, lens, 1.7, 1.7, 0.8, 0.15, -0.15, 0);
  lens.traverse((o) => { o.userData.noFrame = true; });
  const lensSign = lab.sign(lens, 0, 0.85, 0, 0.28);

  let phase = 0, guess = '', iceAt = -1, seen = [false, false], busy = null, over = -1;
  const rows = () => (iceAt < 0 ? [] : [0, 1].map((i) => [`${NAME[i]} 컵`, i === iceAt ? '얼음물' : '실온의 물', seen[i] ? (i === iceAt ? '물방울이 맺혔어요' : '아무것도 없어요') : '?']));
  const showRows = () => { table(rows()); if (seen[0] || seen[1]) opts.onRecord?.(rows()); };
  const lensAt = (i) => {
    if (i === over) return;
    over = i;
    glassM.map = i < 0 ? null : tex[i === iceAt ? 1 : 0];
    glassM.color.set(i < 0 ? 0xdff3fb : 0xffffff); glassM.opacity = i < 0 ? 0.35 : 1; glassM.needsUpdate = true;
    disc.scale.setScalar(1);
  };
  const cupUnder = (p) => CUP_X.findIndex((x) => Math.abs(p.x - x) < 0.8 && p.y > 0.2 && p.y < 2.8);

  const guideIce = () => hint({ from: () => bowl.position.clone().setY(bowl.position.y + 0.4), to: () => new THREE.Vector3(CUP_X[0], 2.4, 0), far: 0.7, label: '컵에 넣어요' });
  const guideLens = () => { const i = seen[0] ? 1 : 0; hint({ from: () => lens, to: () => new THREE.Vector3(CUP_X[i], 1.0, LZ), far: 0.75, label: '돋보기를 끌어요' }); };

  function choose(v) {
    guess = v; phase = 1; step(1); bowlSign.set('얼음'); guideIce();
    tip('두 컵의 겉면은 마른 수건으로 닦았어요. 얼음 그릇을 끌어 한쪽 컵에 넣어요.');
  }
  function putIce(i) {
    iceAt = i; hint(null); phase = 2; step(2); bowlSign.set('');
    CUBES.forEach((c, k) => {
      cups[i].ice.add(c);
      const to = new THREE.Vector3([-0.32, 0.3, 0.02, -0.02][k], LEVEL - [0.02, 0.05, 0.2, -0.06][k], [0.1, -0.15, 0.28, -0.3][k]);
      c.position.set(to.x, 2.9, to.z); c.scale.setScalar(1.15); glide(lab, c, to, 0.5);
    });
    bowl.visible = false;
    cups.forEach((c, k) => c.sign.set(k === i ? `${NAME[k]} 얼음물` : `${NAME[k]} 실온 물`));
    table(rows()); el.querySelector('[data-act="wait"]').disabled = false; need(el, '[data-act="wait"]');
    tip(`${NAME[i]} 컵은 얼음물, 다른 컵은 실온의 물이에요. 「5분 기다리기」를 눌러요.`);
  }
  function grow(u) {
    const d = cups[iceAt].dew; d.visible = u > 0.05;
    d.children.forEach((c, k) => { const v = Math.max(0.001, Math.min(1, u * 1.8 - (k % 9) * 0.09)); c.scale.copy(c.userData.full).multiplyScalar(v); });
  }
  function wait() {
    if (phase !== 2 || busy) return;
    lab.show(); need(el, null); el.querySelector('[data-act="wait"]').disabled = true; tip('시간이 흘러요…');
    const done = () => {
      busy = null; phase = 3; step(3); clockSign.set('5분 뒤'); lens.visible = true; lensSign.set('돋보기'); guideLens();
      tip('돋보기를 끌어 두 컵의 겉면을 하나씩 살펴봐요.');
    };
    busy = lab.tween(3.2, (u) => { grow(u); clockSign.set(`${Math.round(u * 5)}분`); }, done);
  }
  const clockSign = lab.sign(root, 0, 3.3, 0, 0.3);

  function look(i) {
    if (i < 0 || seen[i]) return;
    seen[i] = true; read(`c${i}`, i === iceAt ? '물방울' : '없음'); showRows();
    if (seen[0] && seen[1]) {
      phase = 4; step(4); hint(null);
      tip(`얼음물 컵에만 물방울! 공기 중의 수증기가 차가운 겉면에 닿아 응결했어요. (내 예상: ${guess === 'skip' ? '—' : guess})`);
    } else {
      tip(i === iceAt ? '겉면에 물방울이 송골송골! 다른 컵도 살펴봐요.' : '겉면에 아무것도 없어요. 다른 컵도 살펴봐요.');
      guideLens();
    }
  }

  const items = [
    { kind: 'ice', obj: bowl, grab: bowlGrab },
    { kind: 'lens', obj: lens, grab: lensGrab },
  ];
  carry(el, lab, {
    items: [items[0]], plane: 'wall', z: 0.95,
    can: () => phase === 1,
    down: () => { hint(null); bowlSign.set(''); },
    move: (it, p) => { p.x = Math.max(-2.3, Math.min(2.3, p.x)); p.y = Math.max(0.02, Math.min(3, p.y)); },
    up: (it, p) => {
      const i = CUP_X.findIndex((x) => Math.abs(p.x - x) < 0.95);
      if (i >= 0 && p.y > 0.3) putIce(i);
      else { glide(lab, bowl, HOME, 0.4); bowlSign.set('얼음'); guideIce(); tip('컵 위까지 끌어다 놓아요.'); }
    },
  });
  carry(el, lab, {
    items: [items[1]], plane: 'wall', z: LZ,
    can: () => phase >= 3,
    down: () => { hint(null); lensSign.set(''); },
    move: (it, p) => { p.x = Math.max(-2.3, Math.min(2.3, p.x)); p.y = Math.max(0.7, Math.min(2.6, p.y)); lensAt(cupUnder(p)); },
    up: (it, p) => {
      const i = cupUnder(p);
      if (i >= 0) look(i); else { lensAt(-1); glide(lab, lens, LHOME, 0.4); if (phase === 3) guideLens(); }
    },
  });

  function reset() {
    lab.clear(); busy = null; phase = 0; guess = ''; iceAt = -1; seen = [false, false];
    bowl.visible = true; bowl.position.copy(HOME); bowlSign.set('');
    CUBES.forEach((c) => { cubes.add(c); c.scale.setScalar(1); c.position.set(...c.userData.home); });
    cups.forEach((c, k) => { c.dew.visible = false; c.sign.set(`${NAME[k]} 컵`); read(`c${k}`, '?'); });
    lens.visible = false; lens.position.copy(LHOME); lensAt(-1); lensSign.set(''); clockSign.set('');
    step(0); table([]); hint(null); need(el, null);
    el.querySelector('[data-act="wait"]').disabled = true;
    tip('5분 뒤, 겉면에 물방울이 생기는 컵은 어느 것일까요?');
  }
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), wait, reset });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    const move = (obj, to, ms, each) => { const a = obj.position.clone(); return ctl.tween(ms, (u) => { obj.position.lerpVectors(a, to, u); each?.(); }); };
    reset();
    try {
      ctl.say('어느 컵에 물방울이 생길까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      ctl.say('얼음 그릇을 가 컵에 넣어요.');
      await ctl.wait(800);
      hint(null); bowlSign.set('');
      await move(bowl, new THREE.Vector3(CUP_X[0], 2.4, 0.95), 1200);
      putIce(0);
      await ctl.wait(2000);
      ctl.click('[data-act="wait"]');
      await ctl.until(() => phase >= 3, 30000);
      await ctl.wait(1200);
      for (const i of [0, 1]) {
        hint(null); lensSign.set('');
        await move(lens, new THREE.Vector3(CUP_X[i], 1.0, LZ), 1200, () => lensAt(cupUnder(lens.position)));
        lensAt(i); look(i); hint(null);
        await ctl.wait(2500);
      }
    } finally {
      if (phase === 1) { bowl.position.copy(HOME); bowlSign.set('얼음'); guideIce(); }
      else if (phase === 3) guideLens();
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return rows(); }, pause() {}, dispose: () => { tex.forEach((t) => t.dispose()); lab.dispose(); } };
}
