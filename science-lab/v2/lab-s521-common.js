// 5-2 「혼합물의 분리」「열과 우리 생활」 손으로 해 보는 실험이 같이 쓰는 도구.
// 3-2 실험 틀(lab-s321-common.js)에 그림 부품 불러오기와 물·그림자 도우미를 더한다.
import { open321 } from './lab-s321-common.js';

export { dragger, onFloor, onWall, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';
export { holdButton } from './lab-s42-common.js';
export { choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';

const CSS = new URL('./lab-s521.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s521]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS521 = '1'; document.head.append(l);
}
export const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export async function open521(el, o) {
  addCss();
  const lab = await open321(el, o);
  if (!lab) return null;
  const { THREE } = lab;
  lab.world = new THREE.Group(); lab.stage.root.add(lab.world);
  lab.basic = (color, more = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...more });
  lab.clearMat = (color, opacity, more = {}) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.08, clearcoat: 1, depthWrite: false, ...more });
  // 그림자와 화면 맞춤에서 빼기(물, 김 따위)
  lab.still = (obj, order) => { obj.userData.noFrame = true; obj.userData.noShadow = true; if (order != null) obj.renderOrder = order; return obj; };
  lab.state = (s) => { el.dataset.state = s; };
  return lab;
}
