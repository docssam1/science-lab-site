// 실험 장면에서 같이 쓰는 작은 도구.
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };

// 점은 THREE.Vector3나 [x, y, z] 배열 둘 다 받는다.
const vec = (THREE, p) => (Array.isArray(p) ? new THREE.Vector3(...p) : p);

// 두 점을 잇는 가는 막대(실·막대). set(a, b)로 옮긴다.
export function rodMesh(THREE, material, r = 0.012) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 10), material);
  const dir = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  m.set = (p, q) => {
    const a = vec(THREE, p), b = vec(THREE, q);
    dir.subVectors(b, a); const len = Math.max(0.001, dir.length());
    m.position.copy(a).addScaledVector(dir, 0.5); m.scale.y = len; m.quaternion.setFromUnitVectors(up, dir.normalize());
  };
  return m;
}

// 힘·속도 화살표. set(시작점, 방향, 길이). 길이가 0이면 숨는다.
export function arrowMesh(THREE, color, r = 0.028) {
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: color, emissiveIntensity: 0.18 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12), mat), head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, r * 6, 20), mat);
  g.add(shaft, head);
  const up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
  g.set = (p, q, len) => {
    g.visible = len > 0.01; if (!g.visible) return;
    const from = vec(THREE, p), dir = vec(THREE, q);
    const hl = Math.min(r * 6, len * 0.6), sl = len - hl;
    d.copy(dir).normalize(); g.position.copy(from); g.quaternion.setFromUnitVectors(up, d);
    shaft.scale.y = Math.max(0.001, sl); shaft.position.y = sl / 2; head.scale.y = hl / (r * 6); head.position.y = sl + hl / 2;
  };
  return g;
}

// 글이 상태마다 바뀌는 이름표: 글마다 하나씩 만들어 두고 보이기만 바꾼다.
export function swapLabel(THREE, label, opts) {
  const g = new THREE.Group(), made = new Map();
  g.set = (text) => {
    if (text && !made.has(text)) { const s = label(text, opts); made.set(text, s); g.add(s); }
    made.forEach((s, k) => { s.visible = k === text; });
  };
  return g;
}
