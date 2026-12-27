// 4-2 「여러 가지 기체」「기후변화」 손으로 해 보는 실험이 같이 쓰는 도구.
// 자석 실험 틀(lab-mag-common.js)에 시간 흐름, 누르고 있기, 화면 글자판을 더한다.
import { openMagLab, reduced } from './lab-mag-common.js';

const CSS = new URL('./lab-s42.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s42]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS42 = '1'; document.head.append(l);
}

export async function openLab(el, o) {
  const lab = await openMagLab(el, o);
  if (!lab) return null;
  addCss();
  const jobs = new Set();
  lab.frames = new Set();
  lab.tween = (sec, fn, done) => {
    if (reduced() || !sec) { fn(1); done?.(); return null; }
    const j = { t: 0, sec, fn, done }; fn(0); jobs.add(j); return j;
  };
  lab.clear = () => jobs.clear();
  lab.stage.update = (dt, t) => {
    for (const j of [...jobs]) {
      if (!jobs.has(j)) continue;
      j.t += dt; const u = Math.min(1, j.t / j.sec); j.fn(u);
      if (u >= 1) { jobs.delete(j); j.done?.(); }
    }
    for (const f of lab.frames) f(dt, t);
  };
  // 캔버스 밖 단추로 움직임을 시작할 때, 3D가 안 보이면 보이는 곳까지 올린다
  lab.show = () => {
    const r = lab.canvas.getBoundingClientRect();
    if (r.top < -60 || r.bottom > innerHeight + 60) lab.canvas.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
  };
  return lab;
}

// 「누르고 있기」 단추: 손가락·마우스·키보드 모두
export function holdButton(lab, btn, down, up) {
  if (!btn) return;
  const { stage } = lab;
  let on = false;
  const start = () => { if (on || btn.disabled) return; on = true; lab.show(); down(); };
  const stop = () => { if (!on) return; on = false; up(); };
  stage._on(btn, 'pointerdown', (e) => { if (e.button > 0) return; try { btn.setPointerCapture(e.pointerId); } catch { /* 이미 끝난 손가락 */ } start(); });
  stage._on(btn, 'pointerup', stop); stage._on(btn, 'pointercancel', stop); stage._on(btn, 'lostpointercapture', stop);
  stage._on(btn, 'keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) start(); } });
  stage._on(btn, 'keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') stop(); });
  stage._on(btn, 'blur', stop);
  stage._on(btn, 'contextmenu', (e) => e.preventDefault());
}

// 3D 안의 글자판(저울 화면, 텔레비전 화면 등). set(...)으로 다시 그린다.
export function board(lab, parent, w, h, draw, { x = 0, y = 0, z = 0, px = 256 } = {}) {
  const { THREE } = lab, c = document.createElement('canvas');
  c.width = px; c.height = Math.round(px * h / w);
  const g = c.getContext('2d'), t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }));
  m.position.set(x, y, z); m.userData.noShadow = true; m.renderOrder = 3; parent.add(m);
  let last = [];
  const paint = () => { g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height, ...last); t.needsUpdate = true; };
  const set = (...a) => { last = a; paint(); };
  set();
  document.fonts?.load('900 40px Pretendard', '0').then(paint).catch(() => {});
  return { mesh: m, set };
}

// 화면 안 단추(처음부터 등)를 한곳에서 듣는다
export function onActs(lab, el, map) {
  lab.stage._on(el, 'click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const key = b.dataset.act || (b.dataset.guess !== undefined ? 'guess' : '');
    map[key]?.(b);
  });
}
// 꼭 눌러야 할 단추에 테두리
export function need(el, sel) {
  el.querySelectorAll('.mg-need').forEach((b) => b.classList.remove('mg-need'));
  if (sel) el.querySelector(sel)?.classList.add('mg-need');
}
