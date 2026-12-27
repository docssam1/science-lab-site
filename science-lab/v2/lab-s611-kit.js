// 6-1 「산과 염기」「물체의 운동」 QR 실험이 같이 쓰는 도구.
// 4-2 실험 틀(lab-s42-common.js) 위에: 차례마다 바뀌는 큰 선택 단추, 목표 고리, 떨어지는 방울, 누르기(탭).
import { openLab, onActs, need, holdButton } from './lab-s42-common.js';
import { dragger, onWall, onFloor, proxy, shadows, deskMat, clamp, reduced, esc, blob, drop as dispose } from './lab-mag-common.js';

export { onActs, need, holdButton, dragger, onWall, onFloor, proxy, shadows, deskMat, clamp, reduced, esc, blob, dispose };

const CSS = new URL('./lab-s611.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s611]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS611 = '1'; document.head.append(l);
}

export async function openKit(el, o) {
  addCss();
  const lab = await openLab(el, { ...o, choices: o.choices || '<span></span>' });
  if (!lab) return null;
  const box = el.querySelector('.mg-choices');
  let shown = '';
  // 지금 차례의 선택 단추. 빈 글이면 감춘다.
  lab.choose = (html = '') => {
    box.hidden = !html;
    if (html !== shown) { box.innerHTML = html; shown = html; }
  };
  lab.choose(o.choices || '');
  return lab;
}

export const chip = (act, v, label, { on = false, off = false, cls = '' } = {}) => `<button type="button" class="btn ${cls}" data-act="${act}" data-v="${esc(v)}" aria-pressed="${on}"${off ? ' disabled' : ''}>${label}</button>`;

// 목표를 알려 주는 납작한 고리
export function ring(lab, parent, r, x, y, z, color = 0xf0a020) {
  const { THREE } = lab;
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 10, 64), new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true, opacity: 0.95, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 9; m.userData.noShadow = true; m.userData.noFrame = true; parent.add(m); return m;
}

// 방울 하나가 from에서 to까지 떨어진다
export function fall(lab, parent, from, to, color, done, s = 0.1) {
  const { THREE } = lab;
  const m = new THREE.Mesh(new THREE.SphereGeometry(s, 16, 12), new THREE.MeshPhysicalMaterial({ color, roughness: 0.1, clearcoat: 1, emissive: color, emissiveIntensity: 0.18 }));
  m.scale.set(1, 1.3, 1); m.userData.noShadow = true; m.userData.noFrame = true; m.renderOrder = 8; parent.add(m);
  const end = () => { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); done?.(); };
  lab.tween(0.34, (u) => { m.position.lerpVectors(from, to, u * u); }, end);
}

// 3D 물체를 눌렀는지(돌리기와 구별: 8px 안에서 0.5초 안에 떼기)
export function tapper(el, lab, pick, fn) {
  const { THREE, stage, canvas } = lab, ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let at = null;
  stage._on(canvas, 'pointerdown', (e) => { if (e.isPrimary && e.button <= 0) at = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId }; });
  stage._on(canvas, 'pointerup', (e) => {
    const a = at; at = null;
    if (!a || e.pointerId !== a.id || Math.hypot(e.clientX - a.x, e.clientY - a.y) > 9 || performance.now() - a.t > 600) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    stage.camera.updateMatrixWorld(); ray.setFromCamera(ndc, stage.camera);
    const h = pick(ray); if (h) fn(h);
  });
}

// 검사용: 3D 점이 화면 어디에 있는지
export function spots(el, lab, map) {
  const { THREE, stage, canvas } = lab, v = new THREE.Vector3();
  el.labSpot = (name) => {
    const p = map(name); if (!p) return null;
    if (p.isObject3D) p.getWorldPosition(v); else v.copy(p);
    stage.camera.updateMatrixWorld(); v.project(stage.camera);
    const r = canvas.getBoundingClientRect();
    return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
  };
}
