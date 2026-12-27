// 3-2 「물체와 물질」「지구와 바다」 손으로 해 보는 실험이 같이 쓰는 도구.
// 4-2 실험 틀(lab-s42-common.js)에 글자판, 화면 좌표, 손가락 그림, 처음부터 단추를 더한다.
import { openLab, onActs, need } from './lab-s42-common.js';

const CSS = new URL('./lab-s321.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s321]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS321 = '1'; document.head.append(l);
}

export const choice = (v, label) => `<button type="button" class="btn" data-guess="${v}">${label}</button>`;
export { need };
export const AGAIN = '<button type="button" class="btn ghost" data-act="again">처음부터</button>';

export async function open321(el, o) {
  addCss();
  const lab = await openLab(el, o);
  if (!lab) return null;
  // 화면 좌표(검사용)
  lab.screenOf = (p) => {
    const v = p.isObject3D ? p.getWorldPosition(new lab.THREE.Vector3()) : p.clone();
    lab.stage.camera.updateMatrixWorld(); v.project(lab.stage.camera);
    const r = lab.canvas.getBoundingClientRect();
    return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height];
  };
  return lab;
}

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

// 판에 쓴 글자(이름표). 바닥에 눕히거나 비스듬히 세워 둔다. 글자 크기는 world 높이에 맞춘다.
export function plate(lab, parent, text, w, h, { x = 0, y = 0, z = 0, rx = -Math.PI / 2, ry = 0, bg = '#fffaf0', color = '#2a2016', line = '#c7a66e' } = {}) {
  const { THREE } = lab, c = document.createElement('canvas'), k = 160;
  c.width = Math.round(w * k); c.height = Math.round(h * k);
  const g = c.getContext('2d'), tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  let now = text;
  const draw = () => {
    const W = c.width, H = c.height, r = H * 0.24;
    g.clearRect(0, 0, W, H);
    g.beginPath(); g.roundRect(3, 3, W - 6, H - 6, r); g.fillStyle = bg; g.fill(); g.lineWidth = 5; g.strokeStyle = line; g.stroke();
    let size = H * 0.66;
    g.font = `800 ${size}px Pretendard, sans-serif`;
    const tw = g.measureText(now).width;
    if (tw > W * 0.9) { size *= W * 0.9 / tw; g.font = `800 ${size}px Pretendard, sans-serif`; }
    g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(now, W / 2, H / 2 + size * 0.05);
    tex.needsUpdate = true;
  };
  draw();
  document.fonts?.load('800 40px Pretendard', now).then(draw).catch(() => {});
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  m.position.set(x, y, z); m.rotation.order = 'YXZ'; m.rotation.set(rx, ry, 0); m.userData.noShadow = true; m.renderOrder = 3; parent.add(m);
  m.userData.say = (t) => { if (t !== now) { now = t; draw(); } };
  return m;
}
