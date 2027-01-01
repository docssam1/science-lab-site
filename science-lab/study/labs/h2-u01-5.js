// 통합과학2 변화와 다양성 · 탐구 5 — 부피 비를 달리해 산과 염기를 섞고 최고 온도 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh } from './util.js';

const DUR = 5.4;

export function spec(Q) {
  const names = Q.table.head.slice(1), R = Q.table.rows;
  const acid = R[0].slice(1).map(Number), base = R[1].slice(1).map(Number), peak = R[2].slice(1).map(Number);
  // 처음 온도는 교재의 결과 글에서 읽는다
  const T0 = Number((String(Q.result).match(/([\d.]+)\s*℃/) || [])[1]);
  const tempAt = (i, t) => T0 + (peak[i] - T0) * smooth(2.5, 3.9, t);

  const build = (kit) => {
    const { THREE, mat, glossMat, label, labTable, graduatedCylinder, beaker, dropper, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(4.0, 2.2));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const metal = mat(0xc9d2df, { metalness: 0.85, roughness: 0.22 }), dark = glossMat(0x232c45, { roughness: 0.35 });
    const CR = 0.52, CH = 0.9;

    // 앞을 잘라 속이 보이게 한 스타이로폼 컵
    const foam = new THREE.MeshStandardMaterial({ color: 0xf6f5f0, roughness: 0.95, side: THREE.DoubleSide });
    const gap = 1.9;
    part(new THREE.CylinderGeometry(CR + 0.07, CR - 0.04, CH, 64, 1, true, gap / 2, Math.PI * 2 - gap), foam, 0, CH / 2 + 0.02, 0);
    part(new THREE.CylinderGeometry(CR - 0.04, CR - 0.04, 0.05, 64), foam, 0, 0.025, 0);
    const lip = part(new THREE.TorusGeometry(CR + 0.07, 0.028, 10, 64), foam, 0, CH + 0.02, 0); lip.rotation.x = Math.PI / 2;
    const liquid = beaker({ r: CR - 0.05, h: CH - 0.05, tint: 0xbfe2f6, opacity: 0.34 });
    liquid.position.y = 0.02;
    // 비커 모양의 눈금은 컵에는 없으므로 액체만 보인다
    liquid.children.forEach((c, i) => { if (i < liquid.children.length - 1) c.visible = false; });
    g.add(liquid);

    // 눈금실린더 두 개: 기울여 따른다
    const cylinder = (side, tint) => {
      const pivot = new THREE.Group(); g.add(pivot);
      const c = graduatedCylinder({ h: 1.5, r: 0.17, max: 20, tint, opacity: 0.6 }); c.position.y = -1.5; pivot.add(c);
      // 기울였을 때 주둥이 쪽으로 쏠린 용액
      const flow = part(new THREE.CylinderGeometry(0.085, 0.085, 1, 20), new THREE.MeshPhysicalMaterial({ color: tint, roughness: 0.05, transparent: true, opacity: 0.7, clearcoat: 1 }), -side * 0.06, 0, 0, pivot);
      return { pivot, c, flow, side };
    };
    const left = cylinder(-1, 0x5fb4e8), right = cylinder(1, 0x8fa0f0);
    const stream = [left, right].map((s) => {
      const m = rodMesh(THREE, new THREE.MeshPhysicalMaterial({ color: 0x8fcdf2, roughness: 0.05, transparent: true, opacity: 0.85 }), 0.028);
      g.add(m); return m;
    });
    const pour = (cyl, ml, k) => {
      // k: 0 서 있음 → 1 컵 위에서 따르는 중
      const s = cyl.side;
      cyl.pivot.position.set(s * (1.35 - 1.02 * k), 1.5 + 0.12 * k, 0);
      cyl.pivot.rotation.z = s * 1.86 * k;
      return ml;
    };

    // 디지털 온도계
    const cv = document.createElement('canvas'); cv.width = 400; cv.height = 150;
    const cx = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    let shown = '';
    const lcd = (text) => {
      if (text === shown) return;
      shown = text;
      cx.fillStyle = '#c8ead6'; cx.fillRect(0, 0, 400, 150);
      cx.fillStyle = '#0d3b2a'; cx.font = '900 100px Pretendard, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, 200, 82);
      tex.needsUpdate = true;
    };
    part(new THREE.CylinderGeometry(0.03, 0.03, 1.85, 16), metal, 0, 0.93, -0.75);
    part(roundedBoxGeometry(0.6, 0.07, 0.4, 0.025), dark, 0, 0.035, -0.75);
    part(roundedBoxGeometry(1.06, 0.48, 0.16, 0.06), dark, 0, 2.08, -0.75);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.353), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    face.position.set(0, 2.08, -0.665); g.add(face);
    const probe = rodMesh(THREE, metal, 0.025); probe.set(V(-0.12, 0.14, -0.12), V(-0.26, 1.2, -0.28)); g.add(probe);
    part(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 16), glossMat(0x2456c4), -0.275, 1.27, -0.3).rotation.set(-0.15, 0, 0.13);
    const cord = new THREE.CatmullRomCurve3([V(-0.28, 1.36, -0.31), V(-0.55, 1.65, -0.55), V(-0.45, 1.9, -0.75)]);
    part(new THREE.TubeGeometry(cord, 40, 0.016, 8), dark, 0, 0, 0);

    // BTB 스포이트
    const drop = dropper({ tint: 0x2f8f5a }); g.add(drop);
    const bead = part(new THREE.SphereGeometry(0.035, 14, 10), mat(0x2f8f5a, { roughness: 0.2 }), 0, 0, 0);

    const hl = label('묽은 염산', { size: 0.17 }); hl.position.set(-1.35, 0.14, 0.65); g.add(hl);
    const nl = label('수산화 나트륨 수용액', { size: 0.17 }); nl.position.set(1.35, 0.14, 0.65); g.add(nl);
    const clear = new THREE.Color(0xbfe2f6);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, time = ran ? DUR : running ? t : 0;
      const a = smooth(0.2, 0.6, time) * (1 - smooth(1.2, 1.5, time)), b = smooth(1.3, 1.7, time) * (1 - smooth(2.3, 2.6, time));
      const pa = smooth(0.6, 1.2, time), pb = smooth(1.7, 2.3, time);
      [[left, acid[i], a, pa, stream[0]], [right, base[i], b, pb, stream[1]]].forEach(([cyl, ml, k, p, st]) => {
        pour(cyl, ml, k);
        const remain = ml * (1 - p);
        const tilted = k > 0.15;
        cyl.c.setMl(tilted ? 0 : remain);
        const len = (remain / 20) * 1.1;
        cyl.flow.visible = tilted && len > 0.02;
        cyl.flow.scale.y = Math.max(0.01, len); cyl.flow.position.y = -len / 2 - 0.02;
        st.visible = p > 0 && p < 1 && k > 0.9;
        if (st.visible) st.set(V(cyl.side * 0.33, 1.6, 0), V(cyl.side * 0.12, 0.1 + 0.5 * (acid[i] * pa + base[i] * pb) / 20, 0));
      });
      const total = acid[i] * pa + base[i] * pb;
      liquid.setLevel(0.055 + (total / 20) * 0.5);
      // BTB: 산성 노란색, 중성 초록색, 염기성 파란색
      const target = new THREE.Color(acid[i] > base[i] ? 0xf2c718 : acid[i] < base[i] ? 0x1f6fe0 : 0x22a052);
      const mix = smooth(4.35, 5.0, time);
      liquid.setTint(clear.clone().lerp(target, mix), 0.34 + mix * 0.5);
      lcd(`${tempAt(i, time).toFixed(1)} ℃`);
      const dk = smooth(3.8, 4.2, time) * (1 - smooth(5.0, 5.35, time));
      drop.position.set(1.0 - 0.8 * dk, 0.02 + 1.18 * dk, 0.5 - 0.4 * dk);
      drop.rotation.z = (1 - dk) * -0.05;
      drop.setSqueeze(dk > 0.95 ? 1 : 0);
      const fall = clamp((time - 4.2) / 0.3);
      bead.visible = time > 4.2 && time < 4.5;
      bead.position.set(0.2, 1.18 - fall * 0.75, 0.1);
    };
    return g;
  };

  const graph = (rows) => {
    const W = 320, H = 200, x = (i) => 56 + i * 58, lo = T0, hi = Math.ceil(Math.max(...peak)) + 1, y = (v) => 168 - ((v - lo) / (hi - lo)) * 140;
    const grid = names.map((n, i) => `<text x="${x(i)}" y="186" text-anchor="middle">${n}</text>`).join('')
      + [lo, lo + 2, lo + 4, lo + 6].map((v) => `<line x1="40" y1="${y(v)}" x2="${x(4) + 12}" y2="${y(v)}" stroke="#e0e9f8"/><text x="34" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
    const pts = rows.map((r) => [names.indexOf(r.cells[0]), Number(r.cells[3])]);
    const line = pts.length > 1 ? `<polyline points="${pts.map(([i, v]) => `${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="#2456c4" stroke-width="2.5"/>` : '';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="컵마다 잰 최고 온도 그래프" font-size="12" fill="#1b2340">${grid}
      <line x1="40" y1="168" x2="${x(4) + 12}" y2="168" stroke="#1b2340" stroke-width="1.5"/><line x1="40" y1="168" x2="40" y2="18" stroke="#1b2340" stroke-width="1.5"/>
      ${line}${pts.map(([i, v]) => `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="#2456c4"/>`).join('')}
      <text x="6" y="12">최고 온도(℃)</text><text x="${W - 4}" y="198" text-anchor="end">컵</text></svg>`;
  };

  return {
    aria: '묽은 염산과 수산화 나트륨 수용액을 스타이로폼 컵에 섞고 온도와 BTB 용액의 색을 보는 3D.',
    controls: [{ key: 'c', label: '컵', options: names.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.22, frame: [[-2.0, 0, -0.8], [2.0, 2.36, 0.7]] } },
    readouts: [['a', R[0][0]], ['b', R[1][0]], ['t', R[2][0]]],
    read: (s) => ({ a: R[0][s.c + 1], b: R[1][s.c + 1], t: R[2][s.c + 1] }),
    live: (s, t) => ({ a: '따르는 중', b: '따르는 중', t: tempAt(s.c, t).toFixed(1) }),
    runLabel: (s) => `${names[s.c]} 컵에 섞기`,
    duration: () => DUR,
    columns: [Q.table.head[0], R[0][0], R[1][0], R[2][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], R[0][s.c + 1], R[1][s.c + 1], R[2][s.c + 1]] }),
    after: graph,
    tips: {
      ready: (s) => `${names[s.c]} 컵은 온도가 몇 ℃까지 오를까요? 처음 온도는 두 용액이 같아요.`,
      running: () => '두 용액을 따라 섞고 온도를 읽어요. 그다음 BTB 용액을 떨어뜨려요.',
      done: () => '최고 온도를 「표에 적기」로 남기고 BTB 용액의 색도 봐요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '다섯 컵을 모두 적었어요. 그래프에서 온도가 가장 높은 컵을 찾아봐요.',
    note: '색이 없는 용액은 잘 보이게 옅게 칠했어요. 컵은 앞을 잘라 속이 보이게 했어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
