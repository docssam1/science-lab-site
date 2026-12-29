// 5-2 자원과 에너지 02 — 효율적으로 에너지를 이용하는 집 모형의 효과 탐구하기
// 창에 필름을 (가) 한 겹, (나) 두 겹 끌어 붙이고 얼음 팩으로 식힌 뒤 꺼내고 5분마다 온도를 잰다. (온도는 교재 표의 값)
import { openS523, onActs, need, carry, glide, proxy, shadows, deskMat } from './lab-s523-common.js';
import { autoRun } from './auto-run.js';

const X = [-1.45, 1.45], NAME = ['(가)', '(나)'], LAYERS = [1, 2];
const TEMP = [[12, 15, 17], [12, 13, 14]];

export async function mountIceHouse(el, opts = {}) {
  const lab = await openS523(el, {
    name: 'icehouse', aria: '같은 상자 집 두 채와 필름, 얼음 팩. 필름을 창에 끌어 붙이고 얼음 팩을 넣어요.',
    steps: ['예상하기', '필름', '얼음 팩', '온도'],
    choices: '<button type="button" class="btn" data-guess="(가)">(가)<br>한 겹 집</button><button type="button" class="btn" data-guess="(나)">(나)<br>두 겹 집</button><button type="button" class="btn" data-guess="똑같아요">둘이<br>똑같아요</button>',
    cells: [['a', '(가) 온도'], ['b', '(나) 온도']],
    buttons: '<button type="button" class="btn primary" data-act="wait" disabled>5분 기다리기</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['시간', '(가) 창 한 겹', '(나) 창 두 겹'],
  });
  if (!lab) return {};
  const { THREE, P, stage, read, tip, table, step, hint } = lab;
  const U = await import('../tools/textbook-3d/parts-s52-u04.js');
  const root = stage.root;
  stage.setView({ theta: -0.2, phi: 1.05, frame: [[-2.7, 0, -0.7], [2.85, 2.5, 1.9]] });
  deskMat(lab, root, 7.4, 4.8, { z: 0.55 });

  const houses = X.map((x, i) => {
    const open = U.boxHouse(root, x, 0, { open: true, s: 1.12 }), closed = U.boxHouse(root, x, 0, { s: 1.12 });
    shadows(open); shadows(closed); closed.visible = false;
    return { x, open, closed, films: 0, pack: null, sheets: P.grp(root, x, 0, 0), sign: lab.sign(root, x, 2.25, 0, 0.34) };
  });

  // 필름 한 장: 얇고 비치는 판에 파란 테두리
  function sheet(parent) {
    const g = P.grp(parent);
    const pane = P.box(g, 1.62, 0.74, 0.012, new THREE.MeshPhysicalMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.3, roughness: 0.04, clearcoat: 1, depthWrite: false }), 0, 0, 0, 0.004);
    pane.userData.noShadow = true; pane.renderOrder = 5;
    const edge = P.paint(0x2f86d6);
    for (const s of [-1, 1]) { P.line(g, [-0.81, s * 0.37, 0.01], [0.81, s * 0.37, 0.01], edge, 0.022); P.line(g, [s * 0.81, -0.37, 0.01], [s * 0.81, 0.37, 0.01], edge, 0.022); }
    P.line(g, [-0.62, 0.02, 0.012], [-0.4, 0.26, 0.012], new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.014);
    return g;
  }
  const film = new THREE.Group(); root.add(film);
  const FHOME = new THREE.Vector3(0, 0.5, 1.75);
  sheet(film).scale.setScalar(1.1);
  const filmGrab = proxy(THREE, film, 1.8, 1.0, 0.5, 0, 0, 0);
  const filmSign = lab.sign(film, 0, 0.62, 0, 0.3);

  const packs = [-0.75, 0.75].map((x) => {
    const obj = new THREE.Group(); root.add(obj);
    U.icepack(obj, 0, 0, 0, 1.25); shadows(obj);
    const grab = proxy(THREE, obj, 1.1, 0.8, 0.9, 0, 0.2, 0);
    return { obj, grab, home: new THREE.Vector3(x, 0.02, 1.75), used: false, sign: lab.sign(obj, 0, 0.68, 0, 0.26) };
  });

  // 온도계
  const thermos = X.map((x) => {
    const g = P.grp(root, x + 1.24, 0, 1.05);
    P.box(g, 0.36, 1.75, 0.09, P.paint(0xfdf6dc), 0, 0.9, 0, 0.04);
    lab.W.ball(g, 0, 0.22, 0.08, 0.11, 0.12, 0.09, P.paint(0xd23b2f));
    const col = P.cyl(g, 0.045, 0.045, 1, P.paint(0xd23b2f), 0, 0.5, 0.07, 12);
    for (let v = 0; v <= 20; v += 2) P.box(g, v % 10 ? 0.06 : 0.11, 0.016, 0.01, P.matte(0x2a3646), 0.11, 0.28 + v * 0.072, 0.05, 0.002);
    shadows(g); g.visible = false;
    return { g, set: (v) => { const h = v * 0.072; col.scale.y = h; col.position.y = 0.26 + h / 2; } };
  });
  const clockSign = lab.sign(root, 0, 2.55, 0.2, 0.32);

  let phase = 0, guess = '', t = 0, busy = null;
  const rows = () => [0, 1, 2].map((i) => [`${i * 5}분`, t >= i ? `${TEMP[0][i]} ℃` : '?', t >= i ? `${TEMP[1][i]} ℃` : '?']);
  const filmTarget = () => (houses[0].films < 1 ? 0 : 1);
  const guideFilm = () => hint({ from: () => film, to: () => new THREE.Vector3(X[filmTarget()], 0.82, 0.84), far: 0.7, label: `${NAME[filmTarget()]} 창에 붙여요` });
  const guidePack = () => { const p = packs.find((q) => !q.used), i = houses[0].pack ? 1 : 0; if (p) hint({ from: () => p.obj.position.clone().setY(0.4), to: () => new THREE.Vector3(X[i], 1.9, 0), far: 0.7, label: '집 안에 넣어요' }); };

  function choose(v) {
    guess = v; phase = 1; step(1); film.visible = true; filmSign.set('필름'); guideFilm();
    tip('(가)는 창에 필름을 한 겹, (나)는 두 겹 붙여요. 필름을 끌어 창에 대요.');
  }
  function putFilm(i) {
    const h = houses[i];
    const s = sheet(h.sheets); s.scale.setScalar(1.1); s.position.set(film.position.x - h.x, film.position.y, film.position.z);
    glide(lab, s, new THREE.Vector3(0, 0.81, h.films ? 1.16 : 0.84), 0.35);
    h.films++;
    if (h.films === 2) for (const a of [-0.89, 0.89]) for (const b of [0.41, 1.21]) P.line(h.sheets, [a, b, 0.82], [a, b, 1.16], P.matte(0xb4512e), 0.03);
    h.sign.set(`${NAME[i]} ${h.films === 2 ? '두' : '한'} 겹`);
    film.position.copy(FHOME);
    if (houses[0].films >= LAYERS[0] && houses[1].films >= LAYERS[1]) {
      film.visible = false; filmSign.set(''); phase = 2; step(2);
      packs.forEach((p) => { p.obj.visible = true; p.obj.position.copy(p.home); }); packs[1].sign.set('얼음 팩'); guidePack();
      tip('(나)는 두 겹 사이를 띄웠어요. 이제 천에 싼 얼음 팩을 두 집에 하나씩 넣어요.');
    } else {
      filmSign.set('필름'); guideFilm();
      tip(i === 0 ? '좋아요. 이제 (나)의 창에 붙여요.' : houses[1].films === 1 ? '(나)는 한 겹 더! 사이를 띄워 붙여요.' : '이제 (가)의 창에 한 겹 붙여요.');
    }
  }
  function dropFilm(p) {
    const i = X.findIndex((x) => Math.abs(p.x - x) < 1.3);
    if (i < 0 || p.y > 2.6) { glide(lab, film, FHOME, 0.35); filmSign.set('필름'); guideFilm(); tip('집의 창까지 끌어다 대요.'); return; }
    if (houses[i].films >= LAYERS[i]) { glide(lab, film, FHOME, 0.35); filmSign.set('필름'); guideFilm(); tip(`${NAME[i]}는 ${i ? '두' : '한'} 겹이면 돼요. 다른 집에 붙여요.`); return; }
    putFilm(i);
  }
  function dropPack(pk, p) {
    const i = X.findIndex((x) => Math.abs(p.x - x) < 1.05);
    if (i < 0 || p.z > 1.25 || houses[i].pack) {
      glide(lab, pk.obj, pk.home, 0.35); guidePack();
      tip(i >= 0 && houses[i].pack ? `${NAME[i]}에는 벌써 넣었어요. 다른 집에 넣어요.` : '집 지붕이 열린 곳 위까지 끌어가요.'); return;
    }
    pk.used = true; houses[i].pack = pk; hint(null);
    glide(lab, pk.obj, new THREE.Vector3(X[i], 1.9, 0), 0.2, () => glide(lab, pk.obj, new THREE.Vector3(X[i], 0.1, 0), 0.4, () => {
      if (houses.every((h) => h.pack)) cool(); else guidePack();
    }));
  }
  // 두 집을 12 ℃로 식힌 뒤 얼음 팩을 꺼낸다. 그래야 그 뒤에 바깥의 열이 들어와 온도가 오른다.
  function cool() {
    hint(null); tip('얼음 팩으로 두 집 안을 12 ℃까지 식혀요. 그다음 얼음 팩을 꺼내요.');
    lab.tween(2.4, () => {}, () => packs.forEach((p, k) => glide(lab, p.obj, new THREE.Vector3(p.obj.position.x, 1.9, 0), 0.5, () => glide(lab, p.obj, p.home, 0.45, k ? close : undefined))));
  }
  function close() {
    phase = 3; step(3); hint(null);
    houses.forEach((h, i) => { h.open.visible = false; h.closed.visible = true; h.sign.set(`${NAME[i]} ${i ? '두' : '한'} 겹`); });
    thermos.forEach((q, i) => { q.g.visible = true; q.set(TEMP[i][0]); });
    read('a', '12 ℃'); read('b', '12 ℃'); clockSign.set('0분'); table(rows()); opts.onRecord?.(rows());
    el.querySelector('[data-act="wait"]').disabled = false; need(el, '[data-act="wait"]');
    tip('얼음 팩을 꺼내고 지붕을 덮었어요. 처음 온도는 둘 다 12 ℃예요. 「5분 기다리기」를 눌러요.');
  }
  function wait() {
    if (phase !== 3 || busy || t >= 2) return;
    lab.show(); need(el, null); const b = el.querySelector('[data-act="wait"]'); b.disabled = true; tip('시간이 흘러요…');
    const from = t;
    busy = lab.tween(2.2, (u) => {
      clockSign.set(`${from * 5 + Math.round(u * 5)}분`);
      thermos.forEach((q, i) => q.set(TEMP[i][from] + (TEMP[i][from + 1] - TEMP[i][from]) * u));
    }, () => {
      busy = null; t = from + 1; clockSign.set(`${t * 5}분`);
      read('a', `${TEMP[0][t]} ℃`); read('b', `${TEMP[1][t]} ℃`); table(rows()); opts.onRecord?.(rows());
      if (t < 2) { b.disabled = false; need(el, '[data-act="wait"]'); tip('5분 뒤의 온도를 적었어요. 한 번 더 기다려요.'); }
      else { phase = 4; step(4); tip(`(나)는 온도가 덜 올랐어요! 창 사이의 공기층이 바깥의 열이 들어오는 것을 늦췄어요. (내 예상: ${guess === 'skip' ? '—' : guess})`); }
    });
  }
  carry(el, lab, {
    items: [{ obj: film, grab: filmGrab }], plane: 'wall', z: FHOME.z,
    can: () => phase === 1,
    down: () => { hint(null); filmSign.set(''); },
    move: (it, p) => { p.x = Math.max(-2.7, Math.min(2.7, p.x)); p.y = Math.max(0.35, Math.min(2.4, p.y)); },
    up: (it, p) => dropFilm(p),
  });
  carry(el, lab, {
    items: packs, plane: 'floor', lift: 1.9,
    can: (p) => phase === 2 && !p.used,
    down: (p) => { hint(null); p.sign.set(''); },
    move: (it, p) => { p.x = Math.max(-2.7, Math.min(2.7, p.x)); p.z = Math.max(-0.6, Math.min(2.2, p.z)); },
    up: (pk, p) => dropPack(pk, p),
  });
  function reset() {
    lab.clear(); busy = null; phase = 0; guess = ''; t = 0;
    film.visible = false; film.position.copy(FHOME); filmSign.set('');
    packs.forEach((p) => { p.used = false; p.obj.visible = false; p.obj.position.copy(p.home); p.sign.set(''); });
    houses.forEach((h, i) => { h.films = 0; h.pack = null; h.open.visible = true; h.closed.visible = false; [...h.sheets.children].forEach((c) => c.removeFromParent()); h.sign.set(`${NAME[i]} 집`); });
    thermos.forEach((q) => { q.g.visible = false; });
    read('a', '?'); read('b', '?'); clockSign.set(''); step(0); table([]); hint(null); need(el, null);
    el.querySelector('[data-act="wait"]').disabled = true;
    tip('창에 필름을 (가)는 한 겹, (나)는 두 겹 붙인 집에 얼음 팩을 넣으면, 어느 집 온도가 덜 오를까요?');
  }
  onActs(lab, el, { guess: (b) => choose(b.dataset.guess), wait, reset });
  reset();

  const auto = autoRun(el, { say: tip, script: async (ctl) => {
    const move = (obj, to, ms) => { const a = obj.position.clone(); return ctl.tween(ms, (u) => obj.position.lerpVectors(a, to, u)); };
    reset();
    try {
      ctl.say('어느 집의 온도가 덜 오를까요? 골라 봐요.');
      await ctl.until(() => guess, 3500);
      if (!guess) choose('skip');
      for (const i of [0, 1, 1]) {   // (가) 한 겹, (나) 두 겹
        await ctl.wait(1500);
        hint(null); filmSign.set('');
        await move(film, new THREE.Vector3(X[i], 0.82, FHOME.z), 1100);
        dropFilm(film.position);
      }
      for (const i of [0, 1]) {
        await ctl.wait(1800);
        const pk = packs[i];
        hint(null); pk.sign.set('');
        await move(pk.obj, new THREE.Vector3(X[i], 1.9, 0), 1200);
        dropPack(pk, pk.obj.position);
      }
      await ctl.until(() => phase >= 3, 30000);
      for (let k = 0; k < 2; k++) {
        await ctl.wait(2500);
        const was = t;
        ctl.click('[data-act="wait"]');
        await ctl.until(() => t > was, 30000);
      }
    } finally {
      // 옮기다 멈춘 것은 제자리로
      if (phase === 1) { film.position.copy(FHOME); filmSign.set('필름'); guideFilm(); }
      else if (phase === 2) { packs.forEach((p) => { if (!p.used) p.obj.position.copy(p.home); }); guidePack(); }
    }
  } });
  stage._cleanups.push(() => auto.stop());
  return { get rows() { return t || phase >= 3 ? rows() : []; }, pause() {}, dispose: lab.dispose };
}
