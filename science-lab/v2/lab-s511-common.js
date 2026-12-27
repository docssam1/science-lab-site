// 5-1 「지층과 화석」「빛의 성질」 손으로 해 보는 3D 실험이 같이 쓰는 도구.
// 4-2 실험 틀(lab-s42-common.js)에 빛줄기, 빨간 점, 화면 모양(css)을 더한다.
import { openLab } from './lab-s42-common.js';

const CSS = new URL('./lab-s511.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s511]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS511 = '1'; document.head.append(l);
}

export async function openS511(el, o) {
  addCss();
  return openLab(el, o);
}

// 그림이 아닌 물체(안내선, 빛)는 화면 맞춤과 그림자에서 뺀다
export function quiet(obj) {
  obj.traverse((o) => { o.userData.noFrame = true; o.userData.noShadow = true; });
  return obj;
}

// 빛줄기. set([[x,y,z], …], 화살촉 자리 [[마디, 비율]]) 으로 언제든 다시 그린다.
export function makeRay(THREE, parent, { color = 0xe3261b, r = 0.038, glow = true, opacity = 1, order = 9, top = false } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const mat = new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: opacity < 1 || top, opacity, depthTest: !top });
  const halo = new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true, opacity: 0.2, depthWrite: false, depthTest: !top });
  const rod = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true), tip = new THREE.CylinderGeometry(0, 1, 1, 22), dot = new THREE.SphereGeometry(1, 14, 10);
  const UP = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(), b = new THREE.Vector3(), u = new THREE.Vector3();
  const pool = { rod: [], halo: [], dot: [], tip: [] };
  const take = (kind, i, geo, m) => {
    let o = pool[kind][i];
    if (!o) { o = new THREE.Mesh(geo, m); o.renderOrder = order + (kind === 'halo' ? -1 : 0); o.userData.noFrame = true; o.userData.noShadow = true; g.add(o); pool[kind][i] = o; }
    o.visible = true; return o;
  };
  const set = (pts, heads = []) => {
    for (const list of Object.values(pool)) list.forEach((o) => { o.visible = false; });
    let n = 0;
    for (let i = 0; i + 1 < pts.length; i++) {
      a.fromArray(pts[i]); b.fromArray(pts[i + 1]);
      const L = a.distanceTo(b); if (L < 1e-4) continue;
      u.copy(b).sub(a).normalize();
      for (const [kind, rad] of glow ? [['rod', r], ['halo', r * 2.6]] : [['rod', r]]) {
        const o = take(kind, n, rod, kind === 'halo' ? halo : mat);
        o.position.copy(a).lerp(b, 0.5); o.quaternion.setFromUnitVectors(UP, u); o.scale.set(rad, L, rad);
      }
      if (i) { const o = take('dot', n, dot, mat); o.position.copy(a); o.scale.setScalar(r); }
      n++;
    }
    heads.forEach(([i, f], k) => {
      if (!pts[i + 1]) return;
      a.fromArray(pts[i]); b.fromArray(pts[i + 1]); u.copy(b).sub(a);
      if (u.length() < 0.35) return;
      u.normalize();
      const o = take('tip', k, tip, mat); o.position.copy(a).lerp(b, f); o.quaternion.setFromUnitVectors(UP, u); o.scale.set(r * 3.4, r * 8.4, r * 3.4);
    });
  };
  return { group: g, set, clear: () => set([]) };
}

// 점선(견주어 보는 안내선)
export function dashed(THREE, parent, color = 0x6a7690, r = 0.022, order = 8) {
  const g = new THREE.Group(); parent.add(g);
  const mat = new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true, opacity: 0.95, depthTest: false });
  const geo = new THREE.CylinderGeometry(r, r, 1, 8);
  const UP = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(), b = new THREE.Vector3(), u = new THREE.Vector3();
  const list = [];
  const set = (from, to) => {
    for (const o of list) o.visible = false;
    if (!from) return;
    a.fromArray(from); b.fromArray(to); const L = a.distanceTo(b); u.copy(b).sub(a).normalize();
    for (let s = 0, i = 0; s < L; s += 0.24, i++) {
      const len = Math.min(0.14, L - s);
      let o = list[i];
      if (!o) { o = new THREE.Mesh(geo, mat); o.renderOrder = order; o.userData.noFrame = true; o.userData.noShadow = true; g.add(o); list[i] = o; }
      o.visible = true; o.position.copy(a).addScaledVector(u, s + len / 2); o.quaternion.setFromUnitVectors(UP, u); o.scale.set(1, len, 1);
    }
  };
  return { group: g, set, clear: () => set(null) };
}

// 빛이 닿은 곳의 밝은 점. 면의 방향은 rot로 정한다.
export function dot(THREE, parent, r = 0.12, color = 0xe3261b) {
  const g = new THREE.Group(); parent.add(g);
  for (const [k, o] of [[2.1, 0.22], [1.4, 0.45], [0.85, 1]]) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(r * k, 36), new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true, opacity: o, depthWrite: false }));
    m.position.z = 0.004 * (3 - k); m.renderOrder = 8; m.userData.noFrame = true; m.userData.noShadow = true; g.add(m);
  }
  return g;
}

export const deg = Math.PI / 180;
