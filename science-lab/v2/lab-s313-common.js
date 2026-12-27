// 3-1 「식물의 생활」·「생물의 한살이」 QR 실험이 같이 쓰는 도구.
// 틀·손가락 안내·끌기는 lab-mag-common.js를 그대로 쓰고, 여기에는 이름표와 잎 윤곽만 둔다.
export { canvasTex, loadImg, FONT, roundRect, fontReady, mover, smooth, screenXY } from './lab-s4212-common.js';
import { canvasTex, FONT, roundRect } from './lab-s4212-common.js';

const CSS = new URL('./lab-s313.css?v=1', import.meta.url).href;
export function addCss() {
  if (document.querySelector('link[data-lab-s313]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS313 = '1'; document.head.append(l);
}

// 책상에 놓는 이름표(알약 모양). 높이 h, 폭은 글자에 맞춘다. 원점은 가운데, 앞면은 +z.
export function plate(lab, parent, text, { h = 0.42, bg = '#fffdf8', color = '#1b2340', border = '#243184' } = {}) {
  const { THREE } = lab, H = 128;
  const probe = document.createElement('canvas').getContext('2d'); probe.font = FONT(70);
  const W = Math.ceil(probe.measureText(text).width + 90);
  const map = canvasTex(THREE, W, H, (g) => {
    g.fillStyle = bg; roundRect(g, 4, 4, W - 8, H - 8, 60); g.fill(); g.lineWidth = 8; g.strokeStyle = border; g.stroke();
    g.fillStyle = color; g.font = FONT(70); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2, H / 2 + 4);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * W / H, h), new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false, depthWrite: false }));
  m.userData.noShadow = true; m.renderOrder = 6; parent.add(m); return m;
}

// 누워 있는 이름표(책상 면, 카메라 쪽으로 살짝 세움)
export function deskPlate(lab, parent, text, x, z, opts = {}) {
  const m = plate(lab, parent, text, opts); m.position.set(x, opts.y ?? 0.16, z); m.rotation.x = -(opts.tilt ?? 1.0); return m;
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const P2 = (s) => s.split(' ').map((q) => q.split(',').map(Number));

export function setPressed(el, sel, btn) {
  el.querySelectorAll(sel).forEach((b) => { b.setAttribute('aria-pressed', String(b === btn)); b.classList.remove('mg-need'); });
}
export const need = (el, sel) => el.querySelectorAll(sel).forEach((b) => b.classList.add('mg-need'));
