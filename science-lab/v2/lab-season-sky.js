// 6-1 「지구의 운동」 02 — 계절별 별자리 관찰하기
// 지구를 태양 둘레로 시계 반대 방향으로 끌고, 자리마다 밤 9시 남쪽 하늘에 보이는 별자리를 고른다.
import { dragger, onFloor, proxy } from './lab-mag-common.js';
import { open613, onChoose, choice, AGAIN, canvasTex } from './lab-s613-common.js';
import { autoRun } from './auto-run.js';

const PI = Math.PI, TAU = PI * 2, R = 1.18, RC = 2.55, Y = 0.55;
const SEASONS = [
  { key: 'spring', season: '봄', month: '4월', name: '사자', hide: '페가수스', lines: ['사자'], gone: '페가수스자리가' },
  { key: 'summer', season: '여름', month: '8월', name: '백조·거문고·독수리', hide: '오리온', lines: ['백조·거문고', '·독수리'], gone: '오리온자리가' },
  { key: 'autumn', season: '가을', month: '11월', name: '페가수스', hide: '사자', lines: ['페가수스'], gone: '사자자리가' },
  { key: 'winter', season: '겨울', month: '2월', name: '오리온·쌍둥이', hide: '여름 별자리', lines: ['오리온', '·쌍둥이'], gone: '여름 별자리가' },
];

export async function mountSeasonSky(el, opts = {}) {
  const lab = await open613(el, {
    name: 'season', aria: '지구를 태양 둘레로 움직이며 계절별 별자리를 관찰하는 실험. 지구를 끌어요.',
    steps: ['예상', '관찰', '정리'],
    choices: choice('볼 수 있어요', '볼 수 있어요') + choice('볼 수 없어요', '볼 수 없어요'),
    cells: [['date', '지금']],
    buttons: SEASONS.map((s) => `<button type="button" class="btn" data-act="pick" data-v="${s.name}" hidden>${s.name}</button>`).join('') + AGAIN,
    head: ['때', '잘 보여요', '태양에 가려져요'],
  });
  if (!lab) return {};
  const { THREE, stage, read, tip, table, step, hint } = lab;
  const [G, SKY, STARS] = await Promise.all([
    import('../tools/textbook-3d/parts-s62-u01.js'), import('../tools/textbook-3d/parts-s61-u04.js'), import('../data/textbook/s61-u04.stars.js'),
  ]);
  const root = stage.root, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const at = (a, r = R, y = Y) => V(r * Math.cos(a), y, -r * Math.sin(a));

  // ── 밤 9시 남쪽 하늘 창
  const NS = 'http://www.w3.org/2000/svg';
  const sky = document.createElementNS(NS, 'svg');
  sky.setAttribute('viewBox', '0 0 360 150'); sky.setAttribute('role', 'img'); sky.setAttribute('aria-label', '밤 9시 남쪽 하늘');
  sky.style.cssText = 'display:block;width:100%;height:auto;max-height:200px;background:#141b3d;border-radius:12px 12px 0 0';
  lab.canvas.before(sky);
  const text = (x, y, t, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Pretendard, sans-serif" ${o}>${t}</text>`;
  const drawSky = (k) => {
    let body = '';
    for (let i = 0; i < 70; i++) body += `<circle cx="${(i * 97.3) % 360}" cy="${(i * 53.7) % 118 + 4}" r="0.9" fill="#8e9bc4"/>`;
    if (k === null) body += text(180, 88, '?', 'font-size="44" font-weight="800" fill="#ffd36a"');
    else {
      const ids = STARS.SEASON[SEASONS[k].key], pos = STARS.fitSky(ids, 44, 30, 272, 76);
      for (const i of ids) {
        for (const l of STARS.CON[i].lines) body += `<polyline points="${l.split(' ').map((n) => pos[i][n].join(',')).join(' ')}" fill="none" stroke="#9fb0d8" stroke-width="1.6"/>`;
        for (const [n, q] of Object.entries(STARS.CON[i].stars)) body += `<circle cx="${pos[i][n][0]}" cy="${pos[i][n][1]}" r="${(5.6 - q[2]) * 0.75}" fill="#fff8e0"/>`;
      }
    }
    body += '<path d="M0 126 Q90 112 180 122 T360 120 V150 H0 Z" fill="#0b1024"/>';
    body += text(30, 142, '동', 'font-size="13" font-weight="700" fill="#c9d4f5"') + text(180, 142, '남', 'font-size="13" font-weight="700" fill="#c9d4f5"') + text(330, 142, '서', 'font-size="13" font-weight="700" fill="#c9d4f5"');
    body += `<text x="10" y="20" font-family="Pretendard, sans-serif" font-size="14" font-weight="800" fill="#ffd36a">밤 9시 남쪽 하늘</text>`;
    sky.innerHTML = body;
  };

  // ── 태양(전등), 공전 궤도, 지구, 별자리 판
  stage.setView({ theta: 0, phi: 0.5, frame: [[-3.36, 0, -3.05], [3.36, 0.9, 3.0]] });
  const space = new THREE.Mesh(new THREE.CircleGeometry(3.4, 96), new THREE.MeshBasicMaterial({ color: 0x222b55, toneMapped: false }));
  space.rotation.x = -PI / 2; space.position.y = -0.012; space.userData.noFrame = true; root.add(space);
  SKY.lamp(root, 0, 0, Y, 0.3);
  const flat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
  const textures = [];
  // 글자와 별자리를 판에 그려 넣는다(떠 있는 이름표가 서로 겹치지 않게)
  const plate = (w, h, draw) => {
    const t = canvasTex(THREE, Math.round(w * 320), Math.round(h * 320), draw); textures.push(t.tex);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t.tex, transparent: true, toneMapped: false, depthWrite: false }));
    m.userData.noShadow = true; m.renderOrder = 4; root.add(m); return m;
  };
  const word = (g, t, x, y, px, color) => { g.font = `900 ${px}px Pretendard, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(t, x, y); };
  const sunName = plate(1.0, 0.46, (g, w, h) => word(g, '태양', w / 2, h / 2, h * 0.82, '#4a2f00'));
  sunName.position.set(0, Y + 0.42, 0); sunName.material.depthTest = false;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.014, 8, 160), flat(0xaab6e0)); ring.rotation.x = -PI / 2; ring.position.y = 0.02; ring.userData.noShadow = true; root.add(ring);
  SKY.spinArrow(root, [0, 0, 0], R, 0.04, { from: 24, to: 52, tilt: 0, r: 0.04, color: 0xffd36a });
  const faces = SEASONS.map((s, i) => {
    const a = i * PI / 2;
    const spot = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.026, 8, 48), flat(0xffffff)); spot.rotation.x = -PI / 2; spot.position.copy(at(a, R, 0.03)); spot.userData.noShadow = true; root.add(spot);
    const month = plate(0.76, 0.5, (g, w, h) => word(g, s.month, w / 2, h / 2, h * 0.64, '#ffffff'));
    month.rotation.x = -PI / 2; month.position.copy(at(a, R, 0.02));
    const card = plate(1.55, 1.24, (g, w, h) => {
      g.fillStyle = '#c99a5e'; g.fillRect(0, 0, w, h); g.fillStyle = '#10173a'; g.fillRect(9, 9, w - 18, h - 18);
      const ids = STARS.SEASON[s.key], two = s.lines.length > 1, pos = STARS.fitSky(ids, 34, 26, w - 68, h * (two ? 0.4 : 0.54));
      for (const k of ids) {
        g.strokeStyle = '#9fb0d8'; g.lineWidth = 4;
        for (const l of STARS.CON[k].lines) { g.beginPath(); l.split(' ').forEach((n, j) => g[j ? 'lineTo' : 'moveTo'](...pos[k][n])); g.stroke(); }
        for (const [n, q] of Object.entries(STARS.CON[k].stars)) { g.fillStyle = '#fff8e0'; g.beginPath(); g.arc(...pos[k][n], (5.6 - q[2]) * 2, 0, 7); g.fill(); }
      }
      s.lines.forEach((t, j) => word(g, t, w / 2, h - 56 - (s.lines.length - 1 - j) * 82, s.lines.length > 1 ? 80 : 96, '#ffffff'));
    });
    card.position.copy(at(a, i % 2 ? RC - 0.12 : RC, 0.5));
    return card;
  });
  const faceCamera = () => { const q = stage.camera.quaternion; faces.forEach((m) => m.quaternion.copy(q)); sunName.quaternion.copy(q); };
  lab.frames.add(faceCamera);
  const earth = G.globe(root, [R, Y, 0], 0.3, [0, Y, 0], { korea: false }).g;
  let shade = null; earth.traverse((o) => { if (o.material?.uniforms?.sun) shade = o.material.uniforms.sun.value; });
  const grab = proxy(THREE, earth, 1.3, 1.3, 1.3);
  const look = new THREE.Group(); root.add(look); const gone = new THREE.Group(); root.add(gone);
  const clearGroup = (g) => { while (g.children.length) { const c = g.children[0]; c.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); g.remove(c); } };

  // ── 진행
  let phase = 'guess', guess = '', angle = 0, got = 0, rec = [];
  const rows = () => SEASONS.map((s, i) => [`${s.season} ${s.month}`, rec[i] ? s.name : '?', rec[i] ? s.hide : '?']);
  const place = () => {
    const p = at(angle); earth.position.copy(p);
    shade?.copy(V(0, Y, 0).sub(p).normalize());
    clearGroup(look);
    G.arrow(look, at(angle, R + 0.34).toArray(), at(angle, angle % PI < 0.8 || angle % PI > 2.34 ? RC - 0.77 : RC - 0.5).toArray(), 0.055, 0xffd36a);
    el.dataset.angle = (angle / PI * 180).toFixed(0);
  };
  const hidden = (k) => {
    clearGroup(gone); if (k === null) return;
    const a = k * PI / 2 + PI;
    for (let r = 0.5; r < RC - 0.8; r += 0.24) G.ray(gone, at(a, r).toArray(), at(a, r + 0.11).toArray(), 0.022, 0xff7a68);
  };
  const near = () => Math.round(angle / (PI / 2)) % 4;
  const readout = () => { const k = near(), on = Math.abs(angle - Math.round(angle / (PI / 2)) * PI / 2) < 0.12; read('date', on ? `${SEASONS[k].season} ${SEASONS[k].month}` : '옮기는 중'); };
  const buttons = (on) => lab.showBtn('[data-act="pick"]', on);
  function go(next) {
    phase = next; el.dataset.phase = next;
    buttons(next === 'ask');
    look.visible = next === 'ask' || next === 'show';
    const s = SEASONS[got % 4];
    if (next === 'ask') { step(1); hint(null); drawSky(null); hidden(null); tip(`${s.month} 밤이에요. 지구에서 노란 화살표가 가리키는 별자리를 골라요.`); }
    else if (next === 'move') {
      const from = SEASONS[got - 1];
      tip(`${from.season}에는 ${from.gone} 태양 쪽이라 안 보여요. 지구를 ${s.month} 자리로 끌어요.`);
      hint({ from: () => earth, to: () => at(got * PI / 2), far: 0.55, label: '지구를 끌어요' });
    } else if (next === 'done') {
      step(2); hint(null);
      tip(`지구가 태양 둘레를 돌아서 계절마다 별자리가 달라져요. 8월에는 오리온자리를 볼 수 없어요. (내 예상: ${guess})`);
    }
  }
  function reset() {
    lab.clear(); guess = ''; angle = 0; got = 0; rec = [];
    step(0); hint(null); table(rows()); place(); readout(); drawSky(null); hidden(null); go('guess');
    tip('겨울에 잘 보이는 오리온자리를 여름(8월) 밤 9시에도 볼 수 있을까요?');
  }

  const orbitTo = (v) => {
    angle = Math.min(got * PI / 2, Math.max((got - 1) * PI / 2, v)); place(); readout();
    drawSky(null); hidden(null);
    if (angle >= got * PI / 2 - 0.06) { angle = got * PI / 2; place(); readout(); go('ask'); }
  };
  const pt = V(0, 0, 0);
  const aim = (ray) => (onFloor(THREE, ray, Y, pt) ? Math.atan2(-pt.z, pt.x) : null);
  dragger(el, lab, {
    pick: (ray) => (phase === 'move' || phase === 'done') && ray.intersectObject(grab).length ? { k: 'earth' } : null,
    down: (h, ray) => { hint(null); h.last = aim(ray); h.back = 0; },
    move: (h, ray) => {
      const a = aim(ray); if (a === null || h.last === null) { h.last = a; return; }
      let d = a - h.last; while (d > PI) d -= TAU; while (d < -PI) d += TAU; h.last = a;
      if (phase === 'done') { angle = (angle + d + TAU) % TAU; place(); readout(); const k = near(); drawSky(k); hidden(k); return; }
      if (d < 0) { h.back -= d; if (h.back > 0.25) tip('반대예요! 노란 화살표 방향(시계 반대 방향)으로 돌려요.'); }
      orbitTo(angle + d);
    },
    up: () => {
      if (phase !== 'move') return;
      tip(`${SEASONS[got].month} 자리까지 더 끌어요.`);
      hint({ from: () => earth, to: () => at(got * PI / 2), far: 0.55, label: '지구를 끌어요' });
    },
  });

  const start = (v) => { guess = v; go('ask'); };
  onChoose(lab, el, {
    guess: start, again: reset,
    more: {
      pick: (b) => {
        if (phase !== 'ask') return;
        if (b.dataset.v !== SEASONS[got].name) { tip('지구의 밤인 쪽, 노란 화살표 끝의 판을 다시 봐요.'); return; }
        rec[got] = true; drawSky(got); hidden(got); table(rows()); opts.onRecord?.(rows()); got++;
        buttons(false);
        if (got === 4) go('done'); else go('move');
      },
    },
  });
  reset();

  // ── 자동 모드: 지구를 손으로 끄는 것과 같은 함수로 옮긴다
  const auto = autoRun(el, {
    say: tip, keep: '[data-guess], [data-act="pick"]',
    script: async ({ say, wait, tween, until, click }) => {
      click('[data-act="again"]');
      await until(() => guess, 3500);
      if (!guess) start('—');
      for (let i = 0; i < SEASONS.length; i++) {
        const s = SEASONS[i];
        if (phase === 'move') {
          await wait(2500);
          if (phase === 'move') {
            hint(null); say(`지구를 ${s.month} 자리로 옮겨요.`);
            const a0 = angle;
            await tween(2500, (k) => { if (phase === 'move') orbitTo(a0 + (i * PI / 2 - a0) * k); });
          }
        }
        await until(() => got > i, 3500);
        if (got > i) continue;
        say(`${s.month} 밤에는 노란 화살표 끝에 ${s.name}자리가 있어요.`);
        await wait(2000);
        click(`[data-v="${s.name}"]`);
      }
    },
  });
  stage._cleanups.push(() => auto.stop());
  return {
    get rows() { return rec.length ? rows() : []; },
    pause() {},
    dispose: () => { sky.remove(); textures.forEach((t) => t.dispose()); lab.dispose(); },
  };
}
