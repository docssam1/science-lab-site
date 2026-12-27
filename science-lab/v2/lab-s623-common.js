// 6-2 「전기의 이용」 손으로 해 보는 실험이 같이 쓰는 도구: 틀 열기, 끌 수 있는 악어 집게, 다시 그리는 전선.
// 전지·전구·스위치 모형은 교재 그림과 같은 부품(tools/textbook-3d/parts-s62-u03.js)을 쓴다.
import { openLab } from './lab-s42-common.js';

const CSS = new URL('./lab-s623.css?v=1', import.meta.url).href;
export function addCss() {
  if (document.querySelector('link[data-lab-s623]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS623 = '1'; document.head.append(l);
}

export async function openElec(el, o) {
  const lab = await openLab(el, o);
  if (!lab) return null;
  addCss();
  lab.U = await import('../tools/textbook-3d/parts-s62-u03.js');
  // 「(+)극」이 괄호 뒤에서 줄이 갈리지 않게 붙인다
  const say = lab.tip; lab.tip = (s) => say(s.replace(/\)극/g, ')\u2060극'));
  return lab;
}

// 끝을 옮길 수 있는 악어 집게. tip이 무는 점, dir은 몸통에서 무는 끝을 향하는 방향.
export function clipEnd(lab, parent, color) {
  const { THREE, U } = lab, g = new THREE.Group(); parent.add(g);
  U.croc(g, [0, 0, 0], [1, 0, 0], color);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const X = new THREE.Vector3(1, 0, 0), d = new THREE.Vector3(1, 0, 0);
  return {
    g, dir: d,
    set(tip, dir) { g.position.copy(tip); d.copy(dir).normalize(); g.quaternion.setFromUnitVectors(X, d); },
    tail(out = new THREE.Vector3()) { return out.copy(g.position).addScaledVector(d, -0.58); },
  };
}

// 두 점을 지나며 다시 그릴 수 있는 전선
export function wireLine(lab, parent, color, r = 0.052) {
  const { THREE, P } = lab, mat = P.matte(color, { roughness: 0.45 });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  mesh.castShadow = true; mesh.userData.noFrame = true; parent.add(mesh);
  return {
    mesh,
    set(pts) {
      const c = new THREE.CatmullRomCurve3(pts.map((q) => (q.isVector3 ? q.clone() : new THREE.Vector3(...q))), false, 'centripetal');
      mesh.geometry.dispose(); mesh.geometry = new THREE.TubeGeometry(c, 90, r, 10, false);
    },
  };
}
// 집게 두 개를 잇는 전선의 지나는 점. 가운데는 책상 쪽으로 늘어진다.
export function sagPath(THREE, a, b, { floor = 0.07, sag = 0.5, via = [] } = {}) {
  const pa = a.tail(), pb = b.tail();
  const back = (end, p) => { const q = p.clone().addScaledVector(end.dir, -0.28); q.y = Math.max(floor, q.y); return q; };
  const qa = back(a, pa), qb = back(b, pb);
  const mid = via.length ? via.map((v) => new THREE.Vector3(...v)) : [new THREE.Vector3((qa.x + qb.x) / 2, Math.max(floor, Math.min(qa.y, qb.y) - sag), (qa.z + qb.z) / 2 + 0.16)];
  return [pa, qa, ...mid, qb, pb];
}

// 누르기와 끌기 구별: 잡은 뒤 거의 움직이지 않고 곧 떼면 누르기
export function tapWatch() {
  let at = 0, from = null, moved = false;
  return {
    down(point) { at = performance.now(); from = point ? point.clone() : null; moved = false; },
    move(point) { if (from && point && point.distanceTo(from) > 0.22) moved = true; },
    get tap() { return !moved && performance.now() - at < 600; },
    get moved() { return moved; },
  };
}
