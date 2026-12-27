// 6-2 「계절의 변화」「물질의 연소」 손으로 해 보는 실험이 같이 쓰는 도구.
// 3-2 실험 틀(lab-s321-common.js)에 안전 안내, 그림 판, 카메라 옮기기를 더한다.
import { open321, choice, onChoose, plate, need, AGAIN } from './lab-s321-common.js';
import { board } from './lab-s42-common.js';
import { dragger, onFloor, onWall, shadows, proxy, deskMat, clamp, reduced } from './lab-mag-common.js';

export { choice, onChoose, plate, need, AGAIN, board, dragger, onFloor, onWall, shadows, proxy, deskMat, clamp, reduced };

const CSS = new URL('./lab-s621.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s621]')) return Promise.resolve();
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS621 = '1';
  const ready = new Promise((ok) => { l.onload = ok; l.onerror = ok; });
  document.head.append(l);
  return ready;
}

export const FIRE_SAFE = '<p class="s621-safe">진짜 불은 선생님이나 어른이 켜요.</p>';

export async function open621(el, o) {
  const css = addCss();
  const lab = await open321(el, o);
  if (!lab) return null;
  await css;
  const { THREE, stage } = lab;
  lab.world = new THREE.Group(); stage.root.add(lab.world);
  // 캔버스 아래 덧붙이는 자리(그래프, 그림)
  const extra = document.createElement('div'); extra.className = 's621-extra'; extra.hidden = true;
  el.querySelector('.lab3d-btns').before(extra); lab.extra = extra;
  // 카메라를 부드럽게 옮긴다
  let job = 0;
  lab.look = (view, sec = 0.9) => {
    const me = ++job, a = stage.orbit, t0 = a.theta, p0 = a.phi;
    let dt = view.theta - t0; dt = Math.atan2(Math.sin(dt), Math.cos(dt));
    const f0 = lab.frame || view.frame, f1 = view.frame;
    lab.tween(sec, (u) => {
      if (me !== job) return;
      const e = u * u * (3 - 2 * u);
      const frame = [0, 1].map((i) => [0, 1, 2].map((k) => f0[i][k] + (f1[i][k] - f0[i][k]) * e));
      lab.frame = frame;
      stage.setView({ theta: t0 + dt * e, phi: p0 + (view.phi - p0) * e, frame });
    });
  };
  lab.view = (view) => { job++; lab.frame = view.frame; stage.setView(view); };
  // 검사용: 실험마다 잡는 곳의 3D 좌표를 lab.probe에 담는다
  lab.probe = {};
  el.__lab = lab;
  return lab;
}

// 캔버스에 그린 그림을 판에 붙인다
export function drawn(lab, parent, w, h, pw, draw, { transparent = true } = {}) {
  const { THREE } = lab, c = document.createElement('canvas');
  c.width = pw; c.height = Math.round(pw * h / w);
  const g = c.getContext('2d'), t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent, toneMapped: false, side: THREE.DoubleSide }));
  m.userData.noShadow = true; parent.add(m);
  const paint = () => { g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true; };
  paint();
  document.fonts?.load('800 40px Pretendard', '0').then(paint).catch(() => {});
  return m;
}
