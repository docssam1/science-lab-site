// 4-1 Ⅰ 자석의 이용 — 손으로 해 보는 3D 실험 네 개가 같이 쓰는 도구.
// 무대 열기, 손가락으로 물체 끌기(카메라 돌리기·화면 스크롤과 안 싸우게), 막대자석·책상 만들기.
// 모형은 교재 그림과 같은 부품(tools/textbook-3d/parts.js)을 쓴다.

const CSS = new URL('./lab-mag.css?v=2', import.meta.url).href;
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const reduced = () => !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function addCss() {
  if (document.querySelector('link[data-lab-mag]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labMag = '1'; document.head.append(l);
}

// el 안에 실험실 틀을 만들고 무대를 연다. 3D를 열 수 없으면 null.
// steps: 「지금 할 일」 차례 이름, choices: 그 차례에서 바로 누르는 큰 단추(첫 차례에만 보인다).
export async function openMagLab(el, { name, aria, top = '', steps = [], choices = '', cells = [], buttons = '', head = [] }) {
  addCss();
  let mods = null;
  try {
    mods = await Promise.all([import('../engine.js'), import('../../world-explorer/vendor/three.module.js'), import('../tools/textbook-3d/parts.js'), import('../scenes/_kit.js')]);
    if (!mods[0].Stage.canWebGL()) mods = null;
  } catch { mods = null; }
  if (!el.isConnected) return null;
  const fail = () => { el.innerHTML = '<div class="lab3d"><p class="lab3d-tip">이 기기에서는 3D 실험을 열 수 없어요. 다른 브라우저에서 열어 주세요.</p></div>'; return null; };
  if (!mods) return fail();
  const [E, THREE, P, KIT] = mods;
  el.innerHTML = `<div class="lab3d lab3d--mag lab3d--mag-${name}">${top}
    <div class="mg-task" data-step="0"><ol class="mg-steps">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      <p class="lab3d-tip" data-tip aria-live="polite"></p>${choices ? `<div class="mg-choices">${choices}</div>` : ''}</div>
    <canvas aria-label="${esc(aria)}"></canvas><span class="mg-hand" aria-hidden="true" hidden>${HAND}<b></b></span>
    <div class="lab3d-read">${cells.map(([k, label]) => `<p class="lab-read"><span>${label}</span><b data-read="${k}">?</b></p>`).join('')}</div>
    <div class="lab3d-btns">${buttons}</div></div>
    <table class="lab-table mg-table"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody></tbody></table>`;
  const canvas = el.querySelector('canvas');
  let stage;
  try { stage = new E.Stage(canvas); } catch { return fail(); }
  stage.fitMargin = 0.95;
  stage.setContactShadow({ opacity: 0 });
  const dispose = E.watchDetached(el, () => stage.dispose());
  const $ = (q) => el.querySelector(q);
  const read = (k, v) => { const b = el.querySelector(`[data-read="${k}"]`); if (b && b.textContent !== v) b.textContent = v; };
  const tip = (s) => { const t = el.querySelector('[data-tip]'); if (t && t.textContent !== s) t.textContent = s; };
  const table = (rows) => {
    const body = el.querySelector('.mg-table tbody');
    if (body) body.innerHTML = rows.length ? rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${head.length}" class="empty">아직 기록이 없어요.</td></tr>`;
  };
  table([]);
  // 지금 차례를 색으로 표시
  const step = (i) => {
    const task = el.querySelector('.mg-task'); if (task) task.dataset.step = String(i);
    el.querySelectorAll('.mg-steps li').forEach((li, k) => { if (k === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.classList.toggle('done', k < i); });
  };
  const hint = handHint(el, THREE, stage, canvas);
  step(0);
  return { THREE, P, KIT, stage, canvas, dispose, $, read, tip, table, step, hint };
}

const HAND = '<svg viewBox="0 0 24 24" width="44" height="44"><path d="M9 12V4.5a1.6 1.6 0 0 1 3.2 0V10a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v1a1.4 1.4 0 0 1 2.8 0v3.5c0 3.6-2.7 6.5-6.3 6.5h-1.5c-1.9 0-3.4-.8-4.5-2.2L4.6 15a1.6 1.6 0 0 1 2.4-2.1L9 15z" fill="#fff" stroke="#141b5d" stroke-width="1.5" stroke-linejoin="round"/></svg>';

// 손가락 그림이 잡을 물체에서 가져갈 곳까지 되풀이해 움직여 보인다. hint(null)이면 치운다.
function handHint(el, THREE, stage, canvas) {
  const a = new THREE.Vector3(), z = new THREE.Vector3();
  let now = null, raf = 0;
  const hand = () => el.querySelector('.mg-hand');
  const xy = (obj, v) => {
    if (obj.isObject3D) obj.getWorldPosition(v); else v.copy(obj);
    v.project(stage.camera);
    return [canvas.offsetLeft + ((v.x + 1) / 2) * canvas.clientWidth, canvas.offsetTop + ((1 - v.y) / 2) * canvas.clientHeight];
  };
  const tick = (ms) => {
    const h = hand(); if (!now || !h) { raf = 0; return; }
    // 전체 화면으로 캔버스가 옮겨 가면 손가락도 따라간다
    if (h.parentNode !== canvas.parentNode) canvas.parentNode.insertBefore(h, canvas.nextSibling);
    // 잡을 곳에 잠깐 머문 뒤 가져갈 쪽으로 조금만 간다 — 끝까지 가면 그쪽 물체를 잡으라는 것처럼 보인다
    const u = reduced() ? 0 : clamp(((ms % 2200) / 2200 - 0.4) / 0.5, 0, 1), e = u * u * (3 - 2 * u) * (now.far ?? 0.55);
    const from = xy(now.from(), a), to = xy(now.to(), z);
    const x = from[0] + (to[0] - from[0]) * e - 20;
    h.style.transform = `translate(${x}px, ${from[1] + (to[1] - from[1]) * e - 8}px)`;
    // 안내 글이 그림 칸 오른쪽을 넘지 않게 왼쪽으로 당긴다
    const tag = h.querySelector('b');
    tag.style.left = `${Math.min(34, canvas.offsetLeft + canvas.clientWidth - 6 - x - tag.offsetWidth)}px`;
    raf = requestAnimationFrame(tick);
  };
  stage._cleanups.push(() => { now = null; cancelAnimationFrame(raf); });
  return (next) => {
    now = next; const h = hand(); if (!h) return;
    h.hidden = !next; if (next) { h.querySelector('b').textContent = next.label; if (!raf) raf = requestAnimationFrame(tick); }
  };
}

// 손가락·마우스로 물체 끌기. pick(ray)가 무언가를 돌려주면 그 손가락은 카메라를 돌리지 않고 화면도 스크롤하지 않는다.
export function dragger(el, lab, { pick, down, move, up }) {
  const { THREE, stage, canvas } = lab, ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const setRay = (x, y) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    stage.camera.updateMatrixWorld(); ray.setFromCamera(ndc, stage.camera); return ray;
  };
  let active = null;
  // 무대(engine.js)가 캔버스에 먼저 건 「카메라 돌리기」보다 앞서 받아야 해서, 바깥(el)의 캡처 단계에서 듣는다.
  stage._on(el, 'pointerdown', (e) => {
    if (e.target !== canvas || !e.isPrimary || e.button > 0 || active) return;
    const h = pick(setRay(e.clientX, e.clientY)); if (!h) return;
    e.stopPropagation(); e.preventDefault();
    active = { h, id: e.pointerId };
    try { canvas.setPointerCapture(e.pointerId); } catch { /* 이미 끝난 손가락 */ }
    canvas.classList.add('mg-dragging');
    down?.(h, ray);
  }, true);
  stage._on(canvas, 'touchstart', (e) => {
    if (e.touches.length === 1 && pick(setRay(e.touches[0].clientX, e.touches[0].clientY))) e.preventDefault();
  }, { passive: false });
  stage._on(canvas, 'touchmove', (e) => { if (active) e.preventDefault(); }, { passive: false });
  stage._on(canvas, 'pointermove', (e) => {
    if (active) { if (e.pointerId === active.id) move(active.h, setRay(e.clientX, e.clientY)); return; }
    if (e.pointerType === 'mouse' && !e.buttons) canvas.style.cursor = pick(setRay(e.clientX, e.clientY)) ? 'grab' : '';
  });
  const end = (e) => { if (!active || e.pointerId !== active.id) return; const h = active.h; active = null; canvas.classList.remove('mg-dragging'); up?.(h); };
  stage._on(canvas, 'pointerup', end); stage._on(canvas, 'pointercancel', end); stage._on(canvas, 'lostpointercapture', end);
  return { busy: () => !!active };
}

// 광선이 높이 y인 바닥면 / 깊이 z인 세운 면과 만나는 점
export function onFloor(THREE, ray, y, out = new THREE.Vector3()) { return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -y), out); }
export function onWall(THREE, ray, z, out = new THREE.Vector3()) { return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -z), out); }

export function shadows(obj) {
  obj.traverse((o) => { if (o.isMesh && !o.userData.noShadow) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } });
  return obj;
}
// 눈에 안 보이는 잡기 상자 — 작은 물체도 손가락으로 잘 잡히게
export function proxy(THREE, parent, w, h, d, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial());
  m.position.set(x, y, z); m.visible = false; m.userData.noShadow = true; m.userData.noFrame = true; parent.add(m); return m;
}
// 책상 위 깔개. 화면 맞춤에는 넣지 않는다.
export function deskMat(lab, parent, w, d, { x = 0, z = 0, color = 0xd9c4a0 } = {}) {
  const { THREE, P, KIT } = lab;
  const m = new THREE.Mesh(KIT.roundedBoxGeometry(w, 0.12, d, 0.05, 3), P.matte(color, { roughness: 0.85 }));
  m.position.set(x, -0.075, z); m.receiveShadow = true; m.userData.noFrame = true; parent.add(m); return m;
}
// 막대자석(가운데가 원점, 길이 방향 = 자기 x축). flip이 아니면 -x 끝이 N극(빨강).
// 윗면 글자는 따로 만들어, 자석을 돌려도 글자가 바로 서게(spin) 할 수 있다.
export function makeMagnet(lab, parent, { len = 2.4, hgt = 0.5, dep = 0.62, flip = false, front = false } = {}) {
  const { THREE, P } = lab, group = new THREE.Group(); group.userData.mag = true; parent.add(group);
  P.bar(group, 0, 0, 0, { len, hgt, dep, flip, face: front ? 'front' : 'none' });
  const e = len / 2 - Math.min(0.42, len * 0.2);
  const letters = [-1, 1].map((k) => P.letter(group, (k < 0) !== flip ? 'N' : 'S', k * e, hgt / 2 + 0.006, 0, dep * 0.86, { flat: true }));
  shadows(group);
  return { group, letters, len, hgt, dep, flip, spin: (a) => letters.forEach((m) => { m.rotation.z = a; }) };
}
// 들린 물체 바로 아래 책상에 지는 부드러운 그늘 — 떠 있다는 것이 보이게
export function blob(lab, parent, w, d) {
  const { THREE } = lab, c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(70,48,24,.55)'); r.addColorStop(0.55, 'rgba(70,48,24,.26)'); r.addColorStop(1, 'rgba(70,48,24,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.004; m.userData.noFrame = true; m.userData.noShadow = true; parent.add(m); return m;
}
// 무대에서 떼어 낸 물체의 형상·재질·그림을 내린다
export function drop(obj) {
  if (!obj) return;
  obj.removeFromParent();
  obj.traverse((o) => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); } });
}
