// 생명과학 항상성과 몸의 조절 · 탐구 4 — 모의 혈액에 항 A·항 B·항 Rh 혈청을 떨어뜨려 응집 반응 보기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

// 혈청 → 모의 혈액 → 섞기 → 기다리기
const T_SERUM = 1.4, T_BLOOD = 2.6, T_MIX = 3.8, T_END = 5.0;
const GAP = 1.15, WR = 0.46;

export function spec(Q) {
  // head: 시료 · 항 A 혈청 · 항 B 혈청 · 항 Rh 혈청 / 값: ○ 응집함, × 응집하지 않음
  const H = Q.table.head, R = Q.table.rows;
  const serum = H.slice(1), clumps = (c, k) => R[c][k + 1] === '○';
  const X = (k) => (k - (serum.length - 1) / 2) * GAP;
  // 혈청 색: 항 A 파랑, 항 B 노랑, 항 Rh 색 없음
  const SERUM = [0x4f8ff0, 0xf2cf3a, 0xdfe9f2];
  const word = (v) => (v === '○' ? '응집함' : '응집 안 함');

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, dropper }) => {
    const g = new THREE.Group();
    g.add(labTable(4.9, 2.9));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const chrome = mat(0xdfe4ec, { metalness: 0.85, roughness: 0.18 });
    // 홈판
    const W = serum.length * GAP + 0.25;
    part(roundedBoxGeometry(W, 0.14, 1.3, 0.05), glossMat(0xf4f6fa, { roughness: 0.25 }), 0, 0.07, 0.25);
    const wells = serum.map((s, k) => {
      part(new THREE.CircleGeometry(WR, 64), mat(0xffffff, { roughness: 0.25 }), X(k), 0.142, 0.25).rotation.x = -Math.PI / 2;
      part(new THREE.TorusGeometry(WR + 0.015, 0.035, 14, 64), glossMat(0xdde3ee), X(k), 0.145, 0.25).rotation.x = Math.PI / 2;
      // 액체(납작한 둥근 방울)
      const liquid = part(new THREE.SphereGeometry(WR - 0.03, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: SERUM[k], roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.8 }), X(k), 0.144, 0.25);
      liquid.castShadow = false;
      // 응집 덩어리
      const rnd = (n) => { const v = Math.sin(n * 53.3 + k * 11.7) * 43758.5453; return v - Math.floor(v); };
      const clot = new THREE.Group(); g.add(clot);
      const cm = glossMat(0x8e0f17, { roughness: 0.4 });
      for (let i = 0; i < 46; i++) {
        const a = rnd(i) * Math.PI * 2, r = Math.sqrt(rnd(i + 100)) * (WR - 0.11), size = 0.028 + rnd(i + 200) * 0.036;
        const m = part(new THREE.DodecahedronGeometry(size, 0), cm, X(k) + Math.cos(a) * r, 0.19, 0.25 + Math.sin(a) * r, clot);
        m.scale.y = 0.6; m.rotation.set(rnd(i) * 3, rnd(i + 5) * 3, 0);
        m.userData.home = [m.position.x, m.position.z];
      }
      return { liquid, clot };
    });
    // 혈청 스포이트와 혈액 스포이트
    const drops = serum.map((s, k) => { const d = dropper({ tint: SERUM[k], level: 0.75 }); g.add(d); return d; });
    const blood = serum.map(() => { const d = dropper({ tint: 0xc4121f, level: 0.75 }); g.add(d); return d; });
    // 이쑤시개(칸마다 새것)
    const wood = mat(0xd9b577, { roughness: 0.6 });
    const picks = serum.map(() => { const m = rodMesh(THREE, wood, 0.017); g.add(m); return m; });
    // 모의 혈액 병 네 개
    const vials = R.map((r, i) => {
      const v = new THREE.Group(); v.position.set(-0.75 + i * 0.5, 0, -0.9); g.add(v);
      part(new THREE.CylinderGeometry(0.16, 0.16, 0.34, 32), new THREE.MeshStandardMaterial({ color: 0xa90f1b, roughness: 0.25 }), 0, 0.18, 0, v);
      part(new THREE.CylinderGeometry(0.175, 0.175, 0.46, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xe6f1ff, roughness: 0.04, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 }), 0, 0.23, 0, v);
      part(new THREE.CylinderGeometry(0.12, 0.12, 0.11, 28), glossMat(0x2a2f3d), 0, 0.51, 0, v);
      const tag = document.createElement('canvas'); tag.width = 128; tag.height = 80;
      const c = tag.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 80); c.fillStyle = '#1b2340'; c.font = '800 46px Pretendard, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(r[0], 64, 42);
      const tex = new THREE.CanvasTexture(tag); tex.colorSpace = THREE.SRGBColorSpace;
      part(new THREE.PlaneGeometry(0.28, 0.175), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0.24, 0.178, v);
      return v;
    });
    const mark = part(new THREE.TorusGeometry(0.23, 0.028, 12, 48), glossMat(0x2456c4), 0, 0.03, -0.9);
    mark.rotation.x = Math.PI / 2;
    serum.forEach((s, k) => { const l = label(s, { size: 0.18 }); l.position.set(X(k), 0.2, 1.2); g.add(l); });

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, now = ran ? T_END : running ? t : 0;
      vials.forEach((v, i) => { v.position.z = i === c ? -0.82 : -0.92; });
      mark.position.set(-0.75 + c * 0.5, 0.03, -0.82);
      const s = smooth(0.3, T_SERUM - 0.2, now), b = smooth(T_SERUM + 0.3, T_BLOOD - 0.1, now);
      const mix = smooth(T_BLOOD, T_MIX, now), agg = smooth(T_MIX - 0.2, T_END - 0.2, now);
      wells.forEach(({ liquid, clot }, k) => {
        const hit = clumps(c, k);
        liquid.visible = s > 0;
        const size = 0.55 * s + 0.45 * b;
        liquid.scale.set(size, 0.26 * size, size);
        const col = new THREE.Color(SERUM[k]).lerp(new THREE.Color(0xb80d1c), smooth(0, 1, b * 0.55 + mix * 0.45));
        // 응집한 칸은 덩어리가 생기면서 바탕이 옅어진다
        if (hit) col.lerp(new THREE.Color(0xf6cfc9), agg);
        liquid.material.color.copy(col);
        liquid.material.opacity = hit ? 0.9 - agg * 0.35 : 0.8 + mix * 0.17;
        clot.visible = hit && agg > 0.02;
        clot.children.forEach((m) => { const k2 = clamp(agg * 1.2); m.scale.set(k2, k2 * 0.6, k2); });
        drops[k].visible = running && now < T_SERUM;
        drops[k].position.set(X(k), 0.62 - Math.sin(Math.PI * clamp(now / T_SERUM)) * 0.2, 0.25);
        drops[k].setSqueeze(s);
        blood[k].visible = running && now >= T_SERUM && now < T_BLOOD;
        blood[k].position.set(X(k), 0.62 - Math.sin(Math.PI * clamp((now - T_SERUM) / (T_BLOOD - T_SERUM))) * 0.2, 0.25);
        blood[k].setSqueeze(b);
        const stir = running && now >= T_BLOOD && now < T_MIX;
        picks[k].visible = stir || !running;
        const a = stir ? (now - T_BLOOD) * 11 + k : 0;
        const tip = stir ? new THREE.Vector3(X(k) + Math.cos(a) * 0.2, 0.18, 0.25 + Math.sin(a) * 0.2) : new THREE.Vector3(X(k) + 0.22, 0.03, 1.5);
        const end = stir ? tip.clone().add(new THREE.Vector3(0.22, 0.72, 0.1)) : new THREE.Vector3(X(k) - 0.25, 0.03, 1.62);
        picks[k].set(tip, end);
      });
    };
    return g;
  };
  return {
    aria: '홈판의 세 칸에 항 A, 항 B, 항 Rh 혈청을 떨어뜨리고 고른 모의 혈액을 섞어 덩어리가 생기는지 보는 3D.',
    controls: [{ key: 'c', label: H[0], options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 0.72, frame: [[-1.85, 0, -1.1], [1.85, 0.6, 1.4]] } },
    readouts: [['s', H[0]], ...serum.map((s, k) => [`r${k}`, s])],
    read: (st) => Object.fromEntries([['s', R[st.c][0]], ...serum.map((s, k) => [`r${k}`, `${R[st.c][k + 1]} ${word(R[st.c][k + 1])}`])]),
    live: (st) => Object.fromEntries([['s', R[st.c][0]], ...serum.map((s, k) => [`r${k}`, '보는 중'])]),
    runLabel: (st) => `모의 혈액 ${R[st.c][0]} 섞기`,
    duration: () => T_END,
    columns: H,
    row: (st) => ({ id: st.c, order: st.c, cells: R[st.c].slice() }),
    tips: {
      ready: (st) => `모의 혈액 ${R[st.c][0]}를 세 가지 혈청과 섞어요. 어느 칸에 덩어리가 생길까요?`,
      running: () => '혈청을 떨어뜨리고, 모의 혈액을 더해 칸마다 새 이쑤시개로 섞어요.',
      done: () => '덩어리가 생긴 칸은 ○, 생기지 않은 칸은 ×예요. 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '네 시료를 모두 적었어요. 응집한 칸을 보고 혈액형을 판정해 봐요.',
    note: '1~2분의 기다림은 짧게 줄였어요. 혈청의 색은 항 A 파랑, 항 B 노랑, 항 Rh 색 없음으로 나타냈어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
