// 자연관찰 탐험 — #/field(공원 지도) · #/field/<지점>(그 자리 관찰). 화면 하나에 다 보이고(아래로 내리지 않음), 「다음 ▶」만 눌러도 끝까지 간다.
// 원장 2026-10-27: 「너무 복잡해 아래로 스크롤 하지 않고 전체 페이지에」 「맵도 전체 페이지」 「관찰 클릭하면 왼쪽에 화면 오른쪽에 탐구 보고서(그림과 글이 채워진 —
// 다른 생각이면 다른 걸 써도 돼)」 「보고서 양식 인쇄해서 따라 그리는 것이 핵심」 「버튼이 너무 많고 뭔지 몰라 스토리 모드처럼 다음만 눌러도」 「캐릭터 조정할 수도 있어야지」.
// 지도: 땅을 누르거나 방향키로 두 아이를 걷게 한다(park.js field 모드). 관찰: 왼쪽 3D 표본이 단계마다 움직이고, 오른쪽 예시 보고서의 그 칸이 밝아지며 연필이 그림을 그린다.
import { PARK } from './data/park-map.js';
import { OBSERVE_SETS } from './data/observe-sets.js';
import { sampleFor } from './data/observe-samples.js';
import { mountPark } from './park.js?v=12';
import { fieldQuestions, fieldPhoto, spotIcon } from './field-guide.js';
import { Stage } from './engine.js';
import { sampleArticle, makeDrawer, scratch, esc, printSampleA4, secsOnly } from './observe-sample.js';
import { renderReport } from './report.js';
import * as THREE from '../world-explorer/vendor/three.module.js';
import { REPORTS } from './data/reports.js';

const SPOTS = PARK.spots.filter((x) => x.set && OBSERVE_SETS.some((s) => s.id === x.set));
const setOf = (spot) => OBSERVE_SETS.find((s) => s.id === spot.set);
const KEY = 'sciLab.field';
const load_ = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
const save_ = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* 저장 못 해도 진행 */ } };
const stamps = () => load_().stamps || [];
const markDone = (id) => { const o = load_(); o.done = [...new Set([...(o.done || []), id])]; save_(o); };
// 도장 = 그 장소를 끝까지 마침(Every Joule의 「도전을 마치면 도장」, 원장 2026-10-27 「좋아」)
const markStamp = (id) => { const o = load_(); o.stamps = [...new Set([...(o.stamps || []), id])]; save_(o); };
const nextSpot = (from) => { const d = stamps(), i = SPOTS.findIndex((x) => x.id === from); for (let k = 1; k <= SPOTS.length; k++) { const x = SPOTS[(i + k + SPOTS.length) % SPOTS.length]; if (!d.includes(x.id)) return x; } return null; };

const bar = () => `<div class="fd-bar"><span class="fd-who"><img src="./assets/docssam-A1-mouth-closed.webp" alt=""><b>독쌤</b></span><p class="fd-say" aria-live="polite"></p>
  <button type="button" class="fd-next">다음</button></div>`;

export function renderField($app, rest) {
  document.body.classList.add('field-on');
  const [id, q] = (rest || '').split('?'), at = (q || '').match(/at=([\w-]+)/)?.[1] || '';
  const spot = SPOTS.find((x) => x.id === id);
  const off = spot ? observeScreen($app, spot) : mapScreen($app, at);
  return { destroy() { off(); document.body.classList.remove('field-on'); } };
}

// ── 지도 ──
function mapScreen($app, at) {
  const completed = new Set(stamps().filter((id) => SPOTS.some((x) => x.id === id)));
  $app.innerHTML = `<div class="fd fd-map"><div class="fd-mapbox"></div>
    <a class="fd-home" href="#/contest/nature"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 4-6 6 6 6m-5-6h13"/></svg>대회 안내</a>
    <details class="fd-index">
      <summary class="fd-stamps"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8" fill="none" aria-hidden="true"><path d="M4 18h16v-3l-6-2V9a4 4 0 1 0-4 0v4l-6 2z" fill="#f3bf64"/><path d="M4 21h16"/></svg>관찰 도장 <b>${completed.size} / ${SPOTS.length}</b></summary>
      <div class="fd-list"><h2>관찰 장소</h2>${SPOTS.map((x) => `<button type="button" data-go="${x.id}">${spotIcon(x.id)}${esc(x.name)}${completed.has(x.id) ? '<b aria-label="관찰 완료">✓</b>' : ''}</button>`).join('')}</div>
    </details>
    <span class="fd-hint">땅을 누르거나 방향키로 걸어요 · 지도를 끌어 둘러봐요</span>${bar()}</div>`;
  const $say = $app.querySelector('.fd-say'), $next = $app.querySelector('.fd-next'), $index = $app.querySelector('.fd-index');
  let mode = '', here = '', enterT = 0;
  const show = (t, label = '다음', on = true) => { $say.textContent = t; $next.textContent = label; $next.disabled = !on; };
  // 도착 직후 다른 표나 땅을 눌렀으면 이전 장소로 자동 입장하지 않는다.
  const depart = (sid) => {
    clearTimeout(enterT);
    $index.open = false;
    const x = PARK.spots.find((p) => p.id === sid);
    if (!x) { mode = 'free'; show('가까이에서 관찰하고 싶은 곳으로 걸어가세요. 장소 이름을 누르면 두 친구가 길을 따라가요.'); return; }
    mode = 'walking';
    show(`${x.short}까지 걸어가요. ${fieldQuestions[sid] || '광장에서 대회 방법을 확인할 수 있어요.'}`, '이동 중', false);
  };
  const arrive = (sid, picked = false) => {
    clearTimeout(enterT);
    const x = SPOTS.find((s) => s.id === sid);
    if (sid === 'gate') { mode = 'gate'; here = 'gate'; show('광장에 있는 대회 본부예요. 관찰 기록지와 연필을 챙기고 대회 방법을 알아봐요.', '대회 안내'); return; }
    if (!x) { depart(''); return; }
    mode = 'arrived'; here = sid;
    show(`${x.short}에 도착했어요. ${fieldQuestions[sid]}`, '관찰 시작');
    if (picked) enterT = setTimeout(() => { location.hash = `#/field/${sid}`; }, 1100);
  };
  const park = mountPark($app.querySelector('.fd-mapbox'), { field: true, start: at, onArrive: arrive, onDepart: depart });
  for (const id of completed) $app.querySelector(`.pk-pin[data-spot="${id}"]`)?.classList.add('stamped');
  $index.addEventListener('click', (e) => {
    const button = e.target.closest('[data-go]');
    if (button) { $index.querySelector('summary').focus(); park.go(button.dataset.go); }
  });
  const closeIndex = (e) => {
    if (!$index.open) return;
    if (e.key === 'Escape') { $index.open = false; $index.querySelector('summary').focus(); }
    else if (!e.key && !$index.contains(e.target)) $index.open = false;
  };
  document.addEventListener('pointerdown', closeIndex);
  document.addEventListener('keydown', closeIndex);
  $next.onclick = () => {
    if (mode === 'intro0') {
      mode = 'intro1';
      const first = nextSpot('gate') || SPOTS[0];
      if (first.id === 'pond') show('먼저 연못으로 가 볼까요? 물 위에 뜬 잎과 물속에 잠긴 줄기를 찾아보세요.', '연못으로');
      else show(`${first.short}에서 관찰을 이어 가요. ${fieldQuestions[first.id]}`, '다음 장소');
      return;
    }
    if (mode === 'arrived') { location.hash = `#/field/${here}`; return; }
    if (mode === 'gate') { location.hash = '#/contest/nature'; return; }
    park.go((nextSpot(here || at || 'gate') || SPOTS[0]).id);
  };
  if (at) {
    const n = nextSpot(at); here = at; mode = 'back';
    if (completed.size === SPOTS.length) show('여덟 곳의 도장을 모두 모았어요! 더 살펴보고 싶은 장소를 다시 골라 보세요.', '처음 장소로');
    else show(`다음에는 ${(n || SPOTS[0]).short}에서 관찰해 볼까요? 다른 장소를 골라도 좋아요.`, '다음 장소');
  } else {
    mode = 'intro0';
    show('유빈, 유준과 함께 자연을 관찰해요. 지도에서 가 보고 싶은 장소를 골라 보세요.');
  }
  return () => {
    clearTimeout(enterT); park.destroy();
    document.removeEventListener('pointerdown', closeIndex);
    document.removeEventListener('keydown', closeIndex);
  };
}

// ── 관찰: 왼쪽 3D · 오른쪽 예시 보고서 · 아래 「다음」 ──
// 원장 2026-10-27: 「같이 그려볼까요? → 다음 또는 다 그렸어요」 「생각해 볼까요 → 다음 누르면 내용」 「화면도 같이 움직여야지」.
// 단계 셋: look(3D가 한 동작, 카메라가 그 각도로 미끄러져 감) · think(묻고 → 「다음」에 보고서 그 칸이 드러남) · draw(같이 그려요 — 손이 예시 그림을 그리는 동안 아이는 인쇄한 양식에).
// 보고서 칸은 그 단계에 오기 전까지 흐리게 가려 둔다(생각하기 전에 답이 보이지 않게).
function observeScreen($app, spot) {
  const S = setOf(spot), M = S.mod, X = sampleFor(S.id), R = REPORTS[S.id] || {}, P = S.unit.reportPatch || {};
  $app.innerHTML = `<div class="fd fd-obs">
    <header class="fd-top"><a class="fd-back" href="#/field?at=${spot.id}">← 지도</a><i>${spotIcon(spot.id)}</i><b>${esc(spot.name)}</b>${spot.name.includes(' · ') ? '' : `<small>${esc(S.title)}</small>`}<span class="sp"></span>
      <button type="button" class="fd-print main" data-print="form">보고서 양식 인쇄</button><button type="button" class="fd-print" data-print="ex">예시 인쇄</button></header>
    <div class="fd-split">
      <section class="fd-left">
        <canvas aria-label="표본 3D 모형 — 끌어서 돌려 보기"></canvas>
        <button type="button" class="fd-photo" aria-pressed="false" aria-label="참고 사진 두 배 확대" title="보고 싶은 부분을 눌러 확대하고 다시 누르면 줄어들어요" hidden><img alt="" draggable="false">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/><path d="M10 7v6"/></svg></button>
        <div class="fd-modes" role="group" aria-label="표본 보기">
          <button type="button" data-photo>참고 사진</button><button type="button" data-model>3D 모형</button>
        </div>
        <div class="fd-sheet" hidden></div><p class="fd-cap"></p></section>
      <section class="fd-right"><p class="fd-note"><span><b>예시 보고서</b> 직접 본 모습과 다르면 관찰한 대로 써요.</span><a class="fd-write-report" href="#/observe/${S.id}">내 보고서 쓰기 →</a></p>
        ${X ? sampleArticle(S) : '<p class="fd-none">이 장소의 예시 보고서는 준비 중이에요.</p>'}</section>
    </div>
    <div class="fd-bar"><span class="fd-who"><img src="./assets/docssam-A1-mouth-closed.webp" alt=""><b>독쌤</b></span><p class="fd-say" aria-live="polite"></p>
      <span class="fd-n"></span><button type="button" class="fd-prev" aria-label="이전">◀</button><span class="fd-choices" hidden></span><button type="button" class="fd-drew" hidden>✏ 다 그렸어요</button><button type="button" class="fd-next">다음 ▶</button></div></div>`;
  const $c = $app.querySelector('.fd-left canvas'), $cap = $app.querySelector('.fd-cap'), $right = $app.querySelector('.fd-right'), $say = $app.querySelector('.fd-say'), $n = $app.querySelector('.fd-n');
  const $next = $app.querySelector('.fd-next'), $drew = $app.querySelector('.fd-drew'), $prev = $app.querySelector('.fd-prev'), $choices = $app.querySelector('.fd-choices');
  if (spot.secs) secsOnly($right, spot.secs, spot.obs);
  let stage = null;
  if (Stage.canWebGL()) {
    try { stage = new Stage($c); } catch {
      // WebGL 1만 지원하는 경우 생성 도중 등록된 무대를 남기지 않고 사진으로 진행한다.
      for (const item of Stage.live) if (item.canvas === $c) Stage.live.delete(item);
    }
  }
  if (typeof window !== 'undefined') window.__fdStage = stage;   // 검사 스크립트용
  const snd = scratch(), D = makeDrawer($right, snd); D.reset();
  // ── 같이 그리기는 왼쪽에서(원장 2026-10-27 「스케치하는 그림은 보이지도 않고 따로 놀아」): 표본이 종이로 눕는 그 자리에 종이 한 장이 올라오고,
  // 연필 쥔 손이 크게 그린다. 다 그리면 오른쪽 보고서 칸에도 그 그림이 채워진다(오른쪽에서 따로 그리지 않는다).
  const $sheet = $app.querySelector('.fd-sheet'); let ovD = null;
  const figOf = (key) => (key.startsWith('x') ? X?.extra?.[+key.slice(1)]?.draw : X?.obs?.[+key]?.draw);
  const sheetOff = () => { ovD?.stop(); ovD = null; $sheet.hidden = true; $sheet.innerHTML = ''; };
  const sheetOn = (key, title) => {
    const f = figOf(key); if (!f) return Promise.resolve(false);
    $sheet.innerHTML = `<h4>✏ ${esc(title)}</h4><div class="pz-wrap" data-draw="ov">${f()}</div>`; $sheet.hidden = false;
    ovD = makeDrawer($sheet); ovD.reset(); return ovD.draw('ov');
  };
  let cur = null, curSpec = -1, timers = [];
  const load = (i) => {
    if (i === curSpec) return;
    curSpec = i;
    if (!stage) return;
    cur?.dispose?.(); cur = M.mountSpecimen(stage, M.SPECIMENS[i]);
    hidLabels = []; settle();
  };
  // ── 카메라가 함께 움직인다(원장 「화면도 같이 움직여야지」): 단계마다 그 각도(aim)로 1초쯤 걸려 미끄러져 가고, 가만히 있을 때는 좌우로 천천히 흔들려 입체가 보인다.
  // 각도를 바꿀 때마다 엔진의 home도 같이 옮겨 자동 맞춤(거리·가운데)이 계속 맞게 한다. 손으로 돌리면(「처음 시점」 단추가 뜸) 그동안은 손대지 않는다.
  let aim = null, swayT0 = 0, hold = 0, camRaf = 0, last = performance.now();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const settle = () => { if (!stage) return; const o = stage.orbit; aim = { th: o.theta, ph: o.phi }; swayT0 = performance.now(); };
  const glide = (id) => {
    if (!cur || !stage) return;
    const o = stage.orbit, th = o.theta, ph = o.phi, distance = o.dist, target = o.target.clone();
    cur.setView(id); settle();
    if (reduced) return;
    // setView의 초기 거리로 튀지 않고 현재 각도와 구도에서 이어 간다.
    o.theta = th; o.phi = ph; o.dist = distance; o.target.copy(target);
    if (o.home) Object.assign(o.home, { theta: th, phi: ph, dist: distance, target });
  };
  const director = (now) => {
    camRaf = requestAnimationFrame(director); const dt = Math.min(0.5, (now - last) / 1000); last = now;
    if (!stage || $c.hidden || !cur || !aim || stage._vbShown || stage._goHome || now < hold) return;
    const o = stage.orbit, h = o.home, k = reduced ? 1 : 1 - Math.exp(-dt * 2.6), sw = reduced ? 0 : 0.12 * Math.sin(((now - swayT0) / 1000) * 0.42);
    let d = (aim.th + sw - o.theta) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
    o.theta += d * k; o.phi += (aim.ph - o.phi) * k; if (h) { h.theta = o.theta; h.phi = o.phi; }
  };
  if (stage && !reduced) camRaf = requestAnimationFrame(director);
  // ── 종이 그림이 3D로 일어선다(Every Joule 「Watch the drawing lift off the page」): 표본이 처음 나올 때 그 표본의 연필 스케치가 그려진 종이 위에서
  // 납작했던 장면이 솟아오르고, 「같이 그려 볼까요?」에서는 다시 종이 위로 눕는다(그리는 것은 위에서 본 모습이므로). 종이는 장면 밖(scene)에 두어 표본을 바꿔도 남는다.
  const paperMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 4.8), paperMat); paper.rotation.x = -Math.PI / 2; paper.position.y = 0.14; paper.renderOrder = 5; paper.userData.noFrame = true; paper.visible = false;
  stage?.scene.add(paper);
  const texCache = new Map();
  const sketchTex = (i) => {
    if (texCache.has(i)) return texCache.get(i);
    const href = $right.querySelector(`.rp-obs-row[data-obs="${i}"] svg image`)?.getAttribute('href');
    const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d');
    c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, 1024, 1024); c.strokeStyle = 'rgba(120,150,190,.25)'; c.lineWidth = 2; for (let y = 60; y < 1024; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(1024, y); c.stroke(); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    if (href) { const im = new Image(); im.onload = () => { const f = Math.min(860 / im.width, 860 / im.height), w = im.width * f, h = im.height * f; c.drawImage(im, (1024 - w) / 2, (1024 - h) / 2, w, h); tex.needsUpdate = true; }; im.src = href; }
    texCache.set(i, tex); return tex;
  };
  let tween = 0, hidLabels = [];
  // 떠 있는 이름표(라벨)는 납작해지면 검은 줄처럼 보인다 — 납작한 동안 숨겼다가 펴지면 되돌린다
  const labels = (hide) => { if (!stage) return; if (hide) { stage.root.traverse((o) => { if (o.userData?.isLabel && o.visible) { o.visible = false; hidLabels.push(o); } }); } else { hidLabels.forEach((o) => { o.visible = true; }); hidLabels = []; } };
  const animate = (dur, fn, end) => { cancelAnimationFrame(tween); const t0 = performance.now(); const f = (now) => { const t = reduced ? 1 : Math.min(1, (now - t0) / dur); fn(t); if (t < 1) tween = requestAnimationFrame(f); else end?.(); }; tween = requestAnimationFrame(f); };
  const ease = (t) => t * t * (3 - 2 * t);
  // 펴진 상태로(종이 숨김, 자동 맞춤 다시 켬)
  let showLabels = false;
  const upright = () => { cancelAnimationFrame(tween); if (!stage) return; stage.root.scale.y = 1; paper.visible = false; paperMat.opacity = 0; labels(!showLabels); if (!stage.autoFit) { stage.autoFit = true; stage._needFit = true; } };
  const popUp = (i) => {
    if (!stage) return; paperMat.map = sketchTex(i); paperMat.needsUpdate = true; paper.visible = true; stage.autoFit = false; labels(true);
    stage.root.scale.y = 0.02; paperMat.opacity = 1;
    animate(950, (t) => { stage.root.scale.y = 0.02 + 0.98 * ease(t); paperMat.opacity = 1 - ease(t); }, () => upright());
  };
  const layDown = (i) => {
    if (!stage) return; paperMat.map = sketchTex(i); paperMat.needsUpdate = true; paper.visible = true; stage.autoFit = false; labels(true);
    animate(1100, (t) => { const e = t * t * (3 - 2 * t); stage.root.scale.y = 1 - 0.97 * e; paperMat.opacity = Math.max(0, (t - 0.45) / 0.55); });
  };
  $c.addEventListener('pointerdown', () => { hold = performance.now() + 5000; });
  // 잎차례·곤충 등은 같은 세트의 동작을 공유한다. 수생식물은 표본별 설명에서 읽는다.
  // 단계 목록을 만들려고 모든 3D 표본을 한 번씩 만들었다가 버리지 않는다.
  const firstSpec = spot.obs?.[0] ?? 0;
  load(firstSpec);
  const acts = () => (cur ? cur.actions() : []);
  const hand = () => acts().filter((a) => !a.env && a.id !== 'find').map((a) => a.id);
  const env = () => acts().filter((a) => a.env && a.id !== 'find').map((a) => a.id);
  const specs = M.DESCRIPTIONS || M.SPECIMENS.map((f) => f());
  const ask = (key, fb) => R.asks?.[key]?.[0] || P[key]?.ask || fb;

  // 단계: { kind: look|think|draw|end, sec(오른쪽 칸), obs(관찰 줄), spec, act, view, both(장소 A→B), draw(그림 키), q(생각할 거리), say }
  const steps = [{ kind: 'look', sec: 'target', reveal: 'target', spec: firstSpec, view: 'angle',
    say: `${fieldQuestions[spot.id]} 장소와 시각, 날씨도 함께 기록해요.` }];
  const sharedHand = hand();
  specs.forEach((sp, i) => {
    const hs = stage ? (sp.hand || sharedHand) : [], no = sp.no || i + 1;
    // 보기(동작 없이 돌려 보기) → 생각하기(묻고, 「다음」에 3D가 직접 해 보이며 글이 드러남) → 두 번째 동작(있으면) → 같이 그리기
    steps.push({ kind: 'look', sec: 'obs', obs: i, spec: i, view: 'angle', say: `${no} ${sp.hint || ''}. ${stage ? '모형을 돌려 보며 사진에서 잘 보이지 않던 부분을 찾아보세요.' : '사진에서 눈에 띄는 부분을 찾아보세요.'}` });
    steps.push({ kind: 'think', sec: 'obs', obs: i, spec: i, act: hs[0], view: 'angle', reveal: `obs${i}`, q: sp.think?.[0] || `${no}은 어떻게 생겼나요?` });
    if (hs[1]) steps.push({ kind: 'look', sec: 'obs', obs: i, spec: i, act: hs[1], view: 'side', say: '' });
    steps.push({ kind: 'draw', sec: 'obs', obs: i, spec: i, view: 'top', draw: String(i), say: `같이 그려 볼까요? 인쇄한 양식의 ${no} 칸에 함께 그려요 — 전체 모습을 크게, 이름표와 자도 붙여요.` });
  });
  const envIds = env(), hasFind = acts().some((a) => a.id === 'find'), two = !!cur?.places;
  // 잴 것마다 「어디가 더 ~할까요?」 — 정답은 표본 모듈의 장소 값(모형 값)으로 정한다. 값이 없으면 묻지 않는다
  const PRED = { soil: ['어느 곳이 더 축축할까요?', 'wet'], temp: ['어느 곳이 더 따뜻할까요?', 'temp'], stick: ['같은 힘으로 누르면 어디에 꼬챙이가 더 깊이 들어갈까요?', 'poke'], grain: ['어느 곳 모래알이 더 굵을까요?', 'grain'], profile: ['어느 곳 낙엽층이 더 두꺼울까요?', 'litter'], sun: ['어느 곳이 더 밝을까요?', 'bright'], find: ['어느 곳에서 더 많이 찾을까요?', 'count'] };
  const predictOf = (a) => { const p = PRED[a], [A, B] = cur?.places || []; if (!p || !A || !B) return null; const v = (x) => (p[1] === 'count' ? (x.count || []).reduce((m, n) => m + n, 0) : x[p[1]]); const va = v(A), vb = v(B); if (typeof va !== 'number' || typeof vb !== 'number') return null; return { q: p[0], ans: Math.abs(va - vb) <= Math.max(Math.abs(va), Math.abs(vb)) * 0.08 ? 'same' : va > vb ? 'A' : 'B' }; };
  (X?.extra || []).forEach((e, i) => { steps.push({ kind: 'think', sec: `x${i}`, reveal: `x${i}`, q: `${e.title} — 무엇이 보일까요?` }); if (e.draw) steps.push({ kind: 'draw', sec: `x${i}`, draw: `x${i}`, say: '같이 그려 볼까요? 양식의 빈 곳에 함께 그려요.' }); });
  if (X?.env && envIds.length) { envIds.forEach((a) => steps.push({ kind: 'look', sec: 'env', act: a, both: two, view: 'angle', say: '', predict: two ? predictOf(a) : null })); steps.push({ kind: 'think', sec: 'env', reveal: 'env', q: ask('env', '두 장소는 무엇이 달랐나요? 왜 그럴까요?') }); }
  if (X) { if (hasFind) steps.push({ kind: 'look', sec: 'table', act: 'find', both: two, predict: two ? predictOf('find') : null, say: '같은 넓이의 틀 안에서 찾은 것을 종류별로 세어요. 두 장소를 같은 방법으로 세야 비교가 돼요.' }); steps.push({ kind: 'think', sec: 'table', reveal: 'table', q: ask('result', '찾은 것을 표에 어떻게 정리할까요?') }); }
  if (X?.tree) steps.push({ kind: 'think', sec: 'tree', reveal: 'tree', q: ask('classify', '어떤 기준으로 둘씩 나눌 수 있을까요? 누가 봐도 같게 나뉘는 기준부터.') });
  if (X) steps.push({ kind: 'think', sec: 'venn', reveal: 'venn', q: '두 가지를 골라 볼까요? 같은 점과 다른 점은 무엇일까요?' });
  if (X?.adapt) steps.push({ kind: 'think', sec: 'adapt', reveal: 'adapt', q: ask('adapt', '생김새는 사는 곳에서 어떤 점이 좋을까요?') });
  if (X) steps.push({ kind: 'think', sec: 'next', reveal: 'next', q: ask('next', '더 알아보고 싶은 것은 무엇인가요? 무엇을 바꾸고, 무엇을 재고, 무엇을 같게 할까요?') });
  // 한 세트를 두 지점으로 나눈 곳(해변): 그 지점의 칸만 단계로 남긴다
  if (spot.secs) { const keep = new Set(['target', ...spot.secs]), only = spot.obs ? new Set(spot.obs) : null; for (let j = steps.length - 1; j >= 0; j--) if (!keep.has(steps[j].sec) || (only && steps[j].sec === 'obs' && !only.has(steps[j].obs))) steps.splice(j, 1); }
  steps.push({ kind: 'end', say: `도장 쾅! ${spot.name} 관찰을 마쳤어요. 이제 「🖨 보고서 양식 인쇄」로 뽑아서, 오른쪽 예시를 보며 직접 그리고 써 봐요. 생각이 다르면 다르게 써도 돼요.` });

  // 가릴 칸: think 단계가 드러내는 것(reveal) — 관찰 줄은 글만, 나머지는 칸 몸통
  const maskEl = (key) => (key.startsWith('obs') ? $right.querySelector(`.rp-obs-row[data-obs="${key.slice(3)}"] .rp-obs-text`) : $right.querySelector(`[data-sec="${key}"] .rp-body`));
  const keys = [...new Set(steps.map((x) => x.reveal).filter(Boolean))];
  let k = -1, open = false;
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const render = () => {
    const st = steps[k], shown = new Set(steps.slice(0, k).map((x) => x.reveal).filter(Boolean));
    if (st.kind !== 'think' || open) if (st.reveal) shown.add(st.reveal);
    keys.forEach((key) => maskEl(key)?.classList.toggle('fd-hide', !shown.has(key)));
    let say = st.say || '';
    if (st.kind === 'think') say = open ? `${st.note ? `${st.note} ` : ''}예시와 비교해 보세요. 직접 확인한 것과 짐작한 것을 나누어 써요.` : `${st.q}`;
    $say.textContent = say.trim(); $say.scrollTop = 0;
    $next.textContent = st.kind === 'end' ? '🖨 보고서 양식 인쇄' : st.kind === 'think' && !open ? '예시 보기' : '다음';
    $next.classList.toggle('print', st.kind === 'end'); $drew.hidden = st.kind !== 'draw'; $prev.disabled = k === 0;
    const asking = !!st.predict && !st.chosen; $choices.hidden = !asking;
    if (asking) { $say.textContent = `예상해 볼까요? ${st.predict.q}`; $choices.innerHTML = [['A', cur?.places?.[0]?.name || '장소 A'], ['B', cur?.places?.[1]?.name || '장소 B'], ['same', '비슷해요']].map(([v, l]) => `<button type="button" data-pick="${v}">${esc(l)}</button>`).join(''); $next.textContent = '건너뛰기'; }
  };
  // 사진의 크기는 실제 길이가 아니다. 수조·채집 틀 등 측정 장면은 모형에서 진행한다.
  const $photo = $app.querySelector('.fd-photo'), $image = $photo.querySelector('img');
  const $modes = $app.querySelector('.fd-modes'), $ref = $modes.querySelector('[data-photo]'), $model = $modes.querySelector('[data-model]');
  const sand = spot.id === 'sand';
  let modelCaption = '', photoCaption = '';
  const showPhoto = (on) => {
    $photo.setAttribute('aria-pressed', 'false');
    $photo.hidden = !on; $c.hidden = on || !stage;
    $ref.setAttribute('aria-pressed', String(on));
    $model.setAttribute('aria-pressed', String(!on));
    $cap.textContent = on ? photoCaption : modelCaption;
  };
  $photo.onclick = (e) => {
    const r = $image.getBoundingClientRect();
    const ratio = (x, length) => e.detail && length ? Math.min(100, Math.max(0, x * 100 / length)) : 50;
    if ($photo.getAttribute('aria-pressed') === 'true') {
      $photo.setAttribute('aria-pressed', 'false');
    } else {
      $photo.style.setProperty('--x', ratio(e.clientX - r.left, r.width) + '%');
      $photo.style.setProperty('--y', ratio(e.clientY - r.top, r.height) + '%');
      $photo.setAttribute('aria-pressed', 'true');
    }
  };
  $ref.onclick = () => showPhoto(true);
  $model.onclick = () => showPhoto(false);
  $image.onerror = () => {
    $modes.hidden = true; $ref.disabled = true;
    if (stage) showPhoto(false);
    else { $image.alt = '참고 사진을 불러오지 못했어요.'; $cap.textContent = photoCaption; }
  };
  const setMedia = (st, sp) => {
    const src = fieldPhoto(spot.id, sp);
    photoCaption = sand ? '모래 알갱이의 모양과 색을 비교해 보세요.' : `${sp.no} ${sp.hint}`;
    $image.alt = `관찰 참고 사진 · ${photoCaption}`;
    if ($image.getAttribute('src') !== src) {
      $ref.disabled = false;
      $image.src = src;
    }
    $modes.hidden = !stage || $ref.disabled || !!st.draw || (st.sec !== 'target' && st.sec !== 'obs' && !(sand && st.sec === 'x1'));
    showPhoto(!stage || (!$ref.disabled && (st.sec === 'target' || (sand && st.sec === 'x1' && !st.draw))));
  };
  const go = (to) => {
    clear(); D.stop(); k = Math.max(0, Math.min(steps.length - 1, to)); open = false; const st = steps[k];
    // 왼쪽: 표본 바꾸기 · 카메라 미끄러지기 · 한 동작
    if (st.spec != null) load(st.spec);
    if (cur?.places && cur.place?.() !== cur.places[0].id && (st.sec === 'env' || st.sec === 'table')) cur.setPlace(cur.places[0].id);
    if (st.view && st.act !== 'find') glide(st.view);
    // 종이에서 일어서기(표본이 처음 나올 때) · 종이로 눕기(같이 그리기) · 그 밖에는 펴진 채. 떠 있는 이름표는 두 장소 비교·표 단계에서만
    showLabels = st.sec === 'env' || st.sec === 'table';
    if (!reduced && st.kind === 'look' && st.sec === 'obs' && !st.act && st.obs != null) popUp(st.obs); else if (!reduced && st.kind === 'draw' && st.obs != null) layDown(st.obs); else upright();
    // 생각하기 단계의 동작은 「다음(내용 보기)」을 누를 때, 예상 단계는 고른 뒤에 한다 — 먼저 해 버리면 답을 보여 주는 셈
    st.chosen = null;
    const note = cur && st.act && st.kind !== 'think' && !st.predict ? cur.run(st.act) : '';
    // 틀 찾기는 엔진이 위에서 내려다보는 각도로 바꿨다가 끝나면 되돌린다 — 그동안 카메라를 놓아 둔다
    if (st.act === 'find') aim = null;
    if (cur && st.act && st.both && !st.predict) timers.push(setTimeout(() => { cur.setPlace(cur.places[1].id); cur.run(st.act); }, 6500));
    st.note = '';
    if (st.sec === 'env' && st.kind === 'look') st.say = `${note || ''}${st.both ? ' 장소 A를 잰 뒤 장소 B도 같은 방법으로 재요.' : ''}`;
    else if (st.kind === 'look' && st.sec === 'obs' && st.act) st.say = note || '앞에서 관찰한 모습과 무엇이 달라졌나요?';
    const sp = specs[curSpec];
    const pl = cur?.places?.find((p) => p.id === cur.place?.());
    modelCaption = st.sec === 'env' || st.sec === 'table' || sand ? (cur?.places ? cur.places.map((p) => `${p.name} · ${p.where || ''}`).join('  →  ') : '') : sp ? `${pl ? `${pl.name}${pl.where ? ` · ${pl.where}` : ''} — ` : ''}${sp.no || ''} ${sp.hint || ''}` : '';
    setMedia(st, sp);
    $n.textContent = `${k + 1} / ${steps.length}`;
    // 오른쪽: 그 칸만 밝게, 지난 그림은 다 그린 채, 이번 그림은 손이 그린다
    $right.querySelectorAll('.fd-now').forEach((e) => e.classList.remove('fd-now'));
    const $sec = st.obs != null ? $right.querySelector(`.rp-obs-row[data-obs="${st.obs}"]`) : st.sec ? $right.querySelector(`[data-sec="${st.sec}"]`) : null;
    $right.classList.toggle('focus', !!$sec);
    if ($sec) {
      $sec.classList.add('fd-now');
      if (k === 0) $right.scrollTop = 0;
      else {
        const focus = st.kind === 'think' && st.obs != null ? $sec.querySelector('.rp-obs-text') : $sec;
        focus.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: focus.offsetHeight > $right.clientHeight ? 'start' : 'center' });
      }
    }
    const drawn = new Set(steps.slice(0, k).map((x) => x.draw).filter(Boolean));
    D.plans.forEach((p) => { if (drawn.has(p.key)) D.show(p.key); else D.hide(p.key); });
    // 연필 소리는 내지 않는다(원장 2026-10-27 「그리는 소리 거슬려」)
    sheetOff();
    if (st.kind === 'end') { D.finishAll(); markStamp(spot.id); showStamp(); }
    else if (st.draw) {
      // 표본이 눕는 동안(0.7초) 기다렸다가 종이를 올리고 그린다 → 다 그리면 오른쪽 칸에도 채운다
      const key = st.draw, my = k, sp2 = st.obs != null ? specs[st.obs] : null;
      timers.push(setTimeout(() => { if (k !== my) return; sheetOn(key, sp2 ? `${sp2.no || ''} 관찰한 모습 그리기` : '같이 그려요').then((ok) => { if (ok && k === my) D.show(key); }); }, !reduced && st.obs != null ? 700 : 0));
    }
    render();
  };
  // 도장: 보고서 위에 쾅(한 번 찍힌 자리는 다시 찍지 않는다)
  const showStamp = () => { if ($right.querySelector('.fd-stamp')) return; const $s = document.createElement('div'); $s.className = 'fd-stamp'; $s.innerHTML = `<b>참 잘했어요</b><i>${spot.icon}</i><small>${esc(spot.short || spot.name)}</small>`; $right.appendChild($s); };
  const printIt = (what) => {
    clear(); D.finishAll(); $right.querySelectorAll('.fd-hide').forEach((e) => e.classList.remove('fd-hide'));
    if (what === 'ex') { printSampleA4(S, { secs: spot.secs, obs: spot.obs }); return; }
    const $p = document.createElement('div'); $p.className = 'fd-print-sheet'; document.body.appendChild($p);
    let rep = null;
    rep = renderReport(S.unit, $p, { embedded: true });
    document.body.classList.add('fd-printing');
    setTimeout(() => { print(); setTimeout(() => { document.body.classList.remove('fd-printing'); rep?.destroy?.(); $p.remove(); render(); }, 400); }, 120);
  };
  const forward = () => { const st = steps[k]; if (st.kind === 'end') return printIt('form'); if (st.kind === 'think' && !open) { open = true; if (cur && st.act) { showPhoto(false); st.note = cur.run(st.act) || ''; } render(); return; } go(k + 1); };
  $next.onclick = forward;
  const LABEL = { A: '장소 A', B: '장소 B', same: '비슷해요' };
  $choices.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pick]'), st = steps[k]; if (!b || !st?.predict || st.chosen) return;
    st.chosen = b.dataset.pick; render();
    const note = cur.run(st.act) || '';
    $say.textContent = `「${LABEL[st.chosen]}」(이)라고 예상했어요. ${note} 장소 A를 잰 뒤 장소 B도 같은 방법으로 재요.`;
    timers.push(setTimeout(() => { cur.setPlace(cur.places[1].id); cur.run(st.act); }, 6500));
    timers.push(setTimeout(() => { const hit = st.chosen === st.predict.ans; $say.textContent = hit ? `예상이 맞았어요! ✓ 결과는 「${LABEL[st.predict.ans]}」. 보고서에 잰 방법과 결과를 함께 적어요.` : `예상과 달랐어요. 결과는 「${LABEL[st.predict.ans]}」 — 왜 그럴까요? 다르게 나온 까닭을 생각해 보는 것도 좋은 관찰이에요.`; }, 12500));
  });
  // 덮개(가린 칸)를 눌러도 들춰진다 — 지금 단계가 그 칸을 묻는 중일 때만
  $right.addEventListener('click', (e) => { const h = e.target.closest('.fd-hide'), st = steps[k]; if (!h || st?.kind !== 'think' || open || maskEl(st.reveal) !== h) return; forward(); });
  $drew.onclick = () => { ovD?.finishAll(); D.finishAll(); $say.textContent = '잘했어요! 예시와 견주어 보고, 빠뜨린 이름표나 자가 있으면 더해요.'; $drew.hidden = true; timers.push(setTimeout(() => go(k + 1), 1600)); };
  $prev.onclick = () => go(k - 1);
  $app.querySelectorAll('[data-print]').forEach((b) => { b.onclick = () => printIt(b.dataset.print); });
  const onKey = (e) => { if (e.target.closest?.('input, textarea') || (e.key === ' ' && e.target.closest?.('button, a'))) return; if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); forward(); } if (e.key === 'ArrowLeft') go(k - 1); };
  addEventListener('keydown', onKey);
  markDone(spot.id);
  if (typeof window !== 'undefined') window.__field = { steps: steps.length, go: (i) => go(i), next: forward, k: () => k, kinds: steps.map((x) => x.kind) };
  go(0);
  return () => { $image.onerror = null; window.__field = null; window.__fdStage = null; clear(); sheetOff(); D.stop(); snd.off(); cancelAnimationFrame(camRaf); cancelAnimationFrame(tween); paper.geometry.dispose(); paperMat.dispose(); texCache.forEach((t) => t.dispose()); removeEventListener('keydown', onKey); cur?.dispose?.(); stage?.dispose(); };
}
