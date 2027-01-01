// 중2 빛과 파동 · 탐구 1 — 원형 각도기 위에서 레이저를 물 표면에 비추어 반사각과 굴절각 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, swapLabel } from './util.js';

// 실행 시간, 각도기 중심 높이와 반지름
const DUR = 3, CY = 1.6, R0 = 1.36;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;

export function spec(Q) {
  const inc = Q.table.head.slice(1), refl = Q.table.rows[0].slice(1), refr = Q.table.rows[1].slice(1);
  const I = inc.map((v) => parseFloat(v)), A = refl.map((v) => parseFloat(v)), B = refr.map((v) => parseFloat(v.replace(/[^0-9.]/g, '')));

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(3.8, 1.7));
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    // 각도기 판
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024; const c = cv.getContext('2d');
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const face = () => {
      const m = 512, r = 500;
      c.clearRect(0, 0, 1024, 1024);
      c.fillStyle = '#fdfdfa'; c.beginPath(); c.arc(m, m, r, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#1b2340'; c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let d = 0; d < 360; d += 5) {
        const a = d * Math.PI / 180, big = d % 10 === 0, r1 = r - (big ? 38 : 22);
        c.lineWidth = big ? 5 : 2.5;
        c.beginPath(); c.moveTo(m + Math.sin(a) * r, m - Math.cos(a) * r); c.lineTo(m + Math.sin(a) * r1, m - Math.cos(a) * r1); c.stroke();
        // 법선(위아래)에서 잰 각
        const from = Math.min(d % 180, 180 - (d % 180));
        if (d % 10 === 0 && from !== 90) { c.font = FONT(30, 700); c.fillText(from, m + Math.sin(a) * (r - 68), m - Math.cos(a) * (r - 68)); }
      }
      c.setLineDash([22, 16]); c.lineWidth = 6;
      c.beginPath(); c.moveTo(m, 110); c.lineTo(m, 914); c.stroke(); c.setLineDash([]);
      c.font = FONT(36); c.fillText('법선', m + 58, 128);
      tex.needsUpdate = true;
    };
    face();
    document.fonts?.load('800 30px "Pretendard Variable"', '법선0').then(face).catch(() => {});
    add(new THREE.CylinderGeometry(R0 + 0.06, R0 + 0.06, 0.1, 96), glossMat(0x2456c4), 0, CY, -0.17).rotation.x = Math.PI / 2;
    add(new THREE.CircleGeometry(R0, 96), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: 0xe9e9e6 }), 0, CY, -0.115);
    // 받침
    const chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    add(new THREE.CylinderGeometry(0.07, 0.07, CY - R0 + 0.1, 20), chrome, 0, (CY - R0) / 2, -0.17);
    add(roundedBoxGeometry(1.3, 0.1, 0.55, 0.04), glossMat(0x2f3b55), 0, 0.05, -0.17);
    // 반원 물통(아래 절반)
    const half = new THREE.Shape(); half.absarc(0, 0, R0 * 0.8, Math.PI, Math.PI * 2, false); half.closePath();
    const water = new THREE.Mesh(new THREE.ExtrudeGeometry(half, { depth: 0.22, bevelEnabled: false, curveSegments: 72 }),
      new THREE.MeshStandardMaterial({ color: 0x3aa6e8, transparent: true, opacity: 0.3, roughness: 0.08, depthWrite: false }));
    water.position.set(0, CY, -0.11); g.add(water);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R0 * 0.8, 0.018, 10, 72, Math.PI), chrome);
    rim.rotation.z = Math.PI; rim.position.set(0, CY, 0.11); g.add(rim);
    const surface = add(new THREE.BoxGeometry(R0 * 1.6, 0.018, 0.22), mat(0x2f8fd8, { emissive: 0x1d6fb4, emissiveIntensity: 0.35 }), 0, CY, 0);
    surface.castShadow = false;
    // 레이저 지시기
    const laser = new THREE.Group(); laser.position.set(0, CY, 0.02); g.add(laser);
    const body = add(new THREE.CylinderGeometry(0.085, 0.085, 0.5, 28), glossMat(0x22262f), 0, 0, 0, laser);
    body.position.y = R0 + 0.3;
    add(new THREE.CylinderGeometry(0.095, 0.095, 0.08, 28), chrome, 0, R0 + 0.07, 0, laser);
    const btn = add(new THREE.SphereGeometry(0.035, 16, 12), mat(0xd8342a, { emissive: 0xd8342a, emissiveIntensity: 0.6 }), 0, R0 + 0.38, 0.09, laser);
    btn.castShadow = false;
    // 빛줄기: 밝은 심과 번짐
    const core = mat(0xff2a2a, { emissive: 0xff2a2a, emissiveIntensity: 1.4 });
    const halo = new THREE.MeshBasicMaterial({ color: 0xff4040, transparent: true, opacity: 0.28, depthWrite: false });
    const ray = () => {
      const a = rodMesh(THREE, core, 0.016), b = rodMesh(THREE, halo, 0.04); g.add(a, b);
      return (from, to, len) => {
        const on = len > 0.01; a.visible = on; b.visible = on; if (!on) return;
        const end = from.clone().lerp(to, len); a.set(from, end); b.set(from, end);
      };
    };
    const inRay = ray(), reRay = ray(), fracRay = ray();
    const O = new THREE.Vector3(0, CY, 0.02);
    // 각도 호
    const arc = (color, r) => {
      const m = new THREE.Mesh(new THREE.BufferGeometry(), mat(color, { emissive: color, emissiveIntensity: 0.4 })); g.add(m);
      let was = '';
      return (from, deg, show) => {
        m.visible = show; const key = `${from}|${deg}`; if (!show || key === was) return; was = key;
        const pts = Array.from({ length: 25 }, (_, i) => { const a = from + deg * i / 24 * Math.PI / 180; return new THREE.Vector3(Math.sin(a) * r, CY + Math.cos(a) * r, 0.14); });
        m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.014, 8);
      };
    };
    const arcI = arc(0xc2452d, 0.45), arcR = arc(0x1f8a5b, 0.55), arcF = arc(0x6a3fc0, 0.5);
    const tagI = swapLabel(THREE, label, { size: 0.16 }), tagR = swapLabel(THREE, label, { size: 0.16 }), tagF = swapLabel(THREE, label, { size: 0.16 });
    g.add(tagI, tagR, tagF);
    const at = (deg, r) => { const a = deg * Math.PI / 180; return new THREE.Vector3(Math.sin(a) * r, CY + Math.cos(a) * r, 0.2); };

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, prev = i ? I[i - 1] : 0;
      const turn = ran ? 1 : running ? smooth(0.05, 0.8, t) : 0;
      const ang = prev + (I[i] - prev) * turn;
      laser.rotation.z = ang * Math.PI / 180;
      const l1 = ran ? 1 : running ? clamp((t - 0.9) / 0.8) : 0;
      const l2 = ran ? 1 : running ? clamp((t - 1.7) / 0.8) : 0;
      const start = at(-I[i], R0 + 0.06); start.z = 0.02;
      inRay(start, O, l1);
      const rEnd = at(A[i], R0); rEnd.z = 0.02; reRay(O, rEnd, l2);
      const fEnd = at(180 - B[i], R0 * 0.98); fEnd.z = 0.02; fracRay(O, fEnd, l2);
      const show = ran || (running && t > 2.4);
      arcI(-I[i] * Math.PI / 180, I[i], show); arcR(0, A[i], show); arcF(Math.PI, -B[i], show);
      tagI.set(show ? `입사각 ${inc[i]}` : null); tagI.position.copy(at(-I[i] - 24, 1.2));
      tagR.set(show ? `반사각 ${refl[i]}` : null); tagR.position.copy(at(A[i] + 24, 1.2));
      tagF.set(show ? `굴절각 ${refr[i]}` : null); tagF.position.copy(at(180 - B[i] - 30, 1.0));
    };
    return g;
  };

  return {
    aria: '원형 각도기와 반원 물통에 레이저를 비추어 반사하는 빛과 굴절하는 빛을 보는 3D.',
    controls: [{ key: 'c', label: '입사각', options: inc.map((v, i) => [i, v]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.46, frame: [[-1.75, 0, -0.25], [1.75, 3.5, 0.25]] } },
    readouts: [['i', '입사각'], ['r', '반사각'], ['f', '굴절각']],
    read: (s) => ({ i: inc[s.c], r: refl[s.c], f: refr[s.c] }),
    runLabel: (s) => `${inc[s.c]}로 레이저 비추기`,
    duration: () => DUR,
    columns: ['입사각', Q.table.rows[0][0], Q.table.rows[1][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [inc[s.c], refl[s.c], refr[s.c]] }),
    tips: {
      ready: (s) => `입사각을 ${inc[s.c]}로 하면 반사하는 빛과 물속으로 들어가는 빛은 어느 쪽으로 갈까요?`,
      running: () => '빛이 물 표면에서 나뉘는 모습을 살펴봐요.',
      done: () => '각도기로 읽은 각을 「표에 적기」로 남겨요.',
    },
    autoList: inc.map((_, i) => ({ c: i })),
    autoEnd: '세 번을 모두 적었어요. 입사각과 반사각, 입사각과 굴절각을 각각 견줘 봐요.',
    note: '반원 물통의 둥근 쪽에서는 빛이 꺾이지 않아요. 빛줄기는 잘 보이게 굵게 그렸어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
