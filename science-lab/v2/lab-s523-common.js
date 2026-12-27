// 5-2 「날씨와 우리 생활」「자원과 에너지」 손으로 해 보는 실험이 같이 쓰는 도구.
// 4-2 실험 틀(lab-s42-common.js) 위에 물체 끌어 옮기기, 바뀌는 이름표를 더한다.
import { openLab, onActs, need, holdButton } from './lab-s42-common.js';
import { dragger, onFloor, onWall, proxy, shadows, deskMat, drop, clamp, reduced } from './lab-mag-common.js';

export { onActs, need, holdButton, dragger, onFloor, onWall, proxy, shadows, deskMat, drop, clamp, reduced };

const CSS = new URL('./lab-s523.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s523]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS523 = '1'; document.head.append(l);
}

export async function openS523(el, o) {
  const lab = await openLab(el, o);
  if (!lab) return null;
  addCss();
  lab.W = await import('../tools/textbook-3d/parts-water.js');
  // 글자가 바뀌는 이름표. set('')이면 숨긴다.
  lab.sign = (parent, x, y, z, size = 0.34) => {
    let s = null, now = '';
    const pos = new lab.THREE.Vector3(x, y, z);
    return {
      pos,
      set(text, o2 = {}) {
        if (text === now) return;
        now = text;
        if (s) { s.removeFromParent(); s.material.dispose(); s = null; }
        if (!text) return;
        s = lab.KIT.label(text, { size, ...o2 }); s.position.copy(pos); parent.add(s);
      },
    };
  };
  return lab;
}

// 물체를 손가락으로 끌어 옮기기. items: [{ obj, grab, ... }] — obj는 무대 바로 아래에 둔 것.
// plane 'floor': 높이 lift의 바닥면에서 옮긴다. 'wall': 깊이 z의 세운 면에서 옮긴다.
export function carry(el, lab, { items, plane = 'floor', lift = 1, z = 0, can = () => true, down, move, up }) {
  const { THREE } = lab, pt = new THREE.Vector3(), off = new THREE.Vector3();
  const hit = (ray) => (plane === 'floor' ? onFloor(THREE, ray, lift, pt) : onWall(THREE, ray, z, pt));
  return dragger(el, lab, {
    pick: (ray) => {
      let best = null, bd = Infinity;
      for (const it of items) {
        if (!can(it)) continue;
        const h = ray.intersectObject(it.grab)[0];
        if (h && h.distance < bd) { bd = h.distance; best = it; }
      }
      return best ? { it: best } : null;
    },
    down: (h, ray) => {
      const p = hit(ray);
      if (p) off.copy(h.it.obj.position).sub(p); else off.set(0, 0, 0);
      if (plane === 'floor') { off.y = 0; h.it.obj.position.y = lift; } else off.z = 0;
      down?.(h.it);
    },
    move: (h, ray) => {
      const p = hit(ray); if (!p) return;
      const o = h.it.obj.position;
      if (plane === 'floor') o.set(p.x + off.x, lift, p.z + off.z); else o.set(p.x + off.x, p.y + off.y, z);
      move?.(h.it, o);
    },
    up: (h) => up?.(h.it, h.it.obj.position),
  });
}

// 물체를 부드럽게 옮긴다. arc만큼 위로 볼록한 길로 간다.
export function glide(lab, obj, to, sec = 0.5, done, arc = 0) {
  const a = obj.position.clone();
  return lab.tween(sec, (u) => {
    const e = u * u * (3 - 2 * u);
    obj.position.set(a.x + (to.x - a.x) * e, a.y + (to.y - a.y) * e + Math.sin(Math.PI * e) * arc, a.z + (to.z - a.z) * e);
  }, done);
}
