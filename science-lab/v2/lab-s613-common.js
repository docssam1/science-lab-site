// 6-1 「식물의 구조와 기능」「지구의 운동」 손으로 해 보는 실험이 같이 쓰는 도구.
// 4-2 실험 틀(lab-s42-common.js)에 장면 옮겨 가기, 화면 좌표, 막대 단추를 더한다.
import { openLab, onActs, need, board } from './lab-s42-common.js';
import { reduced } from './lab-mag-common.js';

export { onActs, need, board };

const CSS = new URL('./lab-s613.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s613]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS613 = '1'; document.head.append(l);
}

export const choice = (v, label) => `<button type="button" class="btn" data-guess="${v}">${label}</button>`;

export async function open613(el, o) {
  addCss();
  const lab = await openLab(el, o);
  if (!lab) return null;
  const { THREE, stage } = lab;
  // 장면 옮겨 가기: 지금 보는 틀에서 새 틀로 부드럽게
  let now = null, job = null;
  lab.view = (v, sec = 0.7) => {
    const from = now || v;
    now = v;
    if (job) lab.stopTween(job);
    const mix = (a, b, u) => a + (b - a) * u;
    const put = (u) => {
      const e = u * u * (3 - 2 * u);
      stage.setView({
        theta: mix(from.theta, v.theta, e), phi: mix(from.phi, v.phi, e),
        frame: [0, 1].map((i) => v.frame[i].map((x, k) => mix(from.frame[i][k], x, e))),
      });
    };
    job = lab.tween(from === v ? 0 : sec, put);
  };
  lab.stopTween = (j) => { j.fn = () => {}; j.done = null; };
  // 화면 좌표(안내와 검사에 쓴다)
  lab.screenOf = (p) => {
    const q = p.isObject3D ? p.getWorldPosition(new THREE.Vector3()) : p.clone();
    stage.camera.updateMatrixWorld(); q.project(stage.camera);
    const r = lab.canvas.getBoundingClientRect();
    return [r.left + (q.x + 1) / 2 * r.width, r.top + (1 - q.y) / 2 * r.height];
  };
  // 켜고 끄는 단추
  lab.enable = (sel, on) => el.querySelectorAll(sel).forEach((b) => { b.disabled = !on; });
  lab.showBtn = (sel, on) => el.querySelectorAll(sel).forEach((b) => { b.hidden = !on; });
  el.__lab = lab;
  return lab;
}

export { reduced };

// 예상 단추와 처음부터 단추를 듣는다
export function onChoose(lab, el, { guess, again, more = {} }) {
  onActs(lab, el, {
    guess: (b) => {
      el.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      need(el, null); guess(b.dataset.guess, b);
    },
    again: () => { el.querySelectorAll('[data-guess]').forEach((x) => x.removeAttribute('aria-pressed')); need(el, null); again(); },
    ...more,
  });
}
export const AGAIN = '<button type="button" class="btn ghost" data-act="again">처음부터</button>';

// 캔버스 그림을 재질로
export function canvasTex(THREE, w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const paint = (...a) => { g.clearRect(0, 0, w, h); draw(g, w, h, ...a); t.needsUpdate = true; };
  paint();
  return { tex: t, paint, canvas: c };
}

// 두 점을 잇는 굵은 선(원기둥). 이미 만든 것은 다시 늘인다.
export function rod(THREE, parent, a, b, r, mat) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 16), mat);
  m.scale.y = L || 0.001; m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); parent.add(m); return m;
}
