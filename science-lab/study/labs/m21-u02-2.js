// 중2 지권의 변화 · 탐구 2 — 광물 표본의 조흔색·자성·염산 반응을 차례로 확인하기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, clamp, rodMesh, swapLabel } from './util.js';

const DUR = 5.8;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
// 조흔판 자리, 표본 자리, 클립이 걸리는 자리
const PLATE_X = -1.05, DISH_X = 0.35, SY = 0.31;
const rnd = (i, k) => { const s = Math.sin(i * 91.7 + k * 13.3) * 43758.5453; return s - Math.floor(s); };
const colorOf = (name) => ({ 노랑: 0xd9a520, 검정: 0x26282e, 흰색: 0xf2f0ea, 적갈색: 0x8a2f1c, 녹흑색: 0x1f3a2c }[name] ?? 0x888888);

export function spec(Q) {
  // [광물, 겉색, 조흔색, 자성, 염산]
  const R = Q.table.rows;

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, dropper }) => {
    const g = new THREE.Group();
    g.add(labTable(4.0, 2.5));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, m, x, y, z, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; to.add(o); return o; };
    const chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    // 조흔판(유약 없는 자기판)
    add(roundedBoxGeometry(1.2, 0.1, 0.95, 0.035), mat(0xdcdedb, { roughness: 0.97 }), PLATE_X, 0.05, 0.05);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 400; const c = cv.getContext('2d');
    const streakTex = new THREE.CanvasTexture(cv); streakTex.colorSpace = THREE.SRGBColorSpace;
    const streak = add(new THREE.PlaneGeometry(1.12, 0.88), new THREE.MeshBasicMaterial({ map: streakTex, transparent: true, toneMapped: false, depthWrite: false }), PLATE_X, 0.104, 0.05);
    streak.rotation.x = -Math.PI / 2; streak.castShadow = false;
    let drawn = '';
    const drawStreak = (name, k) => {
      const key = `${name}|${k.toFixed(3)}`;
      if (key === drawn) return; drawn = key;
      c.clearRect(0, 0, 512, 400);
      if (k > 0 && name !== '남지 않음') {
        const n = Math.floor(240 * k);
        const col = { 녹흑색: '#1f3f2e', 검정: '#111216', 적갈색: '#8a2a17', 흰색: '#ffffff' }[name] || '#555';
        for (let i = 0; i < n; i++) {
          const u = i / 240, x = 120 + u * 270 + (rnd(i, 1) - 0.5) * 16, y = 170 + Math.sin(u * 5) * 16 + (rnd(i, 2) - 0.5) * 58;
          c.fillStyle = col; c.globalAlpha = name === '흰색' ? 0.95 : 0.55 + rnd(i, 3) * 0.45;
          c.beginPath(); c.arc(x, y, 5 + rnd(i, 4) * 9, 0, 7); c.fill();
        }
        c.globalAlpha = 1;
      }
      streakTex.needsUpdate = true;
    };
    // 표본을 올려 둔 검은 접시(흰 광물도 잘 보이게)
    add(new THREE.CylinderGeometry(0.6, 0.62, 0.07, 64), glossMat(0x2a2f3d, { roughness: 0.6 }), DISH_X, 0.035, 0.05);
    // 표본: 광물마다 모양과 광택이 다르다
    const lump = (seed, geo, sx, sy, sz, amp) => {
      const p = geo.attributes.position, done = new Map(), v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const key = `${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}`;
        if (!done.has(key)) done.set(key, 1 + (rnd(done.size, seed) - 0.5) * amp);
        v.multiplyScalar(done.get(key));
        p.setXYZ(i, v.x * sx, v.y * sy, v.z * sz);
      }
      geo.computeVertexNormals();
      return geo;
    };
    const specimens = R.map((r, i) => {
      const color = colorOf(r[1]), white = r[1] === '흰색';
      const m = new THREE.MeshPhysicalMaterial({
        color, flatShading: true,
        metalness: r[1] === '노랑' ? 0.75 : r[1] === '검정' ? 0.55 : 0,
        roughness: r[1] === '노랑' ? 0.28 : r[1] === '검정' ? 0.34 : 0.14,
        clearcoat: white ? 1 : 0.3, emissive: white ? 0x222222 : 0x000000,
      });
      const group = new THREE.Group();
      if (i === 3) {
        // 비스듬히 기운 마름모꼴 덩이
        const geo = new THREE.BoxGeometry(0.52, 0.36, 0.46, 1, 1, 1);
        const p = geo.attributes.position;
        for (let j = 0; j < p.count; j++) p.setX(j, p.getX(j) + p.getY(j) * 0.55);
        geo.computeVertexNormals();
        add(geo, m, 0, 0.18, 0, group);
      } else if (i === 4) {
        // 육각기둥과 뾰족한 끝
        add(new THREE.CylinderGeometry(0.19, 0.2, 0.36, 6), m, 0, 0.18, 0, group);
        add(new THREE.ConeGeometry(0.19, 0.2, 6), m, 0, 0.46, 0, group);
        const small = add(new THREE.CylinderGeometry(0.1, 0.11, 0.24, 6), m, 0.22, 0.11, 0.06, group);
        small.rotation.z = -0.4;
      } else {
        add(lump(i + 2, new THREE.IcosahedronGeometry(0.3, 1), 1.15, 0.8, 0.95, i === 0 ? 0.42 : 0.34), m, 0, 0.23, 0, group);
        add(lump(i + 7, new THREE.IcosahedronGeometry(0.15, 0), 1, 0.9, 1, 0.5), m, 0.24, 0.1, 0.12, group);
      }
      g.add(group);
      return group;
    });
    // 클립: 실에 매달아 가까이 댄다
    const clipCurve = new THREE.CatmullRomCurve3([[0.05, 0.16], [0.05, -0.1], [-0.05, -0.1], [-0.05, 0.12], [0.02, 0.12], [0.02, -0.05], [-0.02, -0.05], [-0.02, 0.08]].map(([x, y]) => V(x, y, 0)), false, 'catmullrom', 0.15);
    const clip = add(new THREE.TubeGeometry(clipCurve, 90, 0.014, 8), mat(0x9fb0c8, { metalness: 0.95, roughness: 0.15 }), 0, 0, 0);
    const threadTop = V(DISH_X + 0.75, 1.27, 0.05);
    const thread = rodMesh(THREE, mat(0x4a4f5b), 0.006); g.add(thread);
    const post = rodMesh(THREE, chrome, 0.025); post.set(V(DISH_X + 1.15, 0, -0.2), V(DISH_X + 1.15, 1.3, -0.2)); g.add(post);
    const bar = rodMesh(THREE, chrome, 0.02); bar.set(V(DISH_X + 1.15, 1.27, -0.2), threadTop); g.add(bar);
    add(new THREE.CylinderGeometry(0.17, 0.2, 0.07, 32), glossMat(0x2f3b55), DISH_X + 1.15, 0.035, -0.2);
    // 묽은 염산 병과 스포이트
    const bx = DISH_X - 0.1, bz = -0.75;
    add(new THREE.CylinderGeometry(0.2, 0.2, 0.46, 32), new THREE.MeshPhysicalMaterial({ color: 0x8a5a22, transparent: true, opacity: 0.75, roughness: 0.08, clearcoat: 1 }), bx, 0.23, bz);
    add(new THREE.CylinderGeometry(0.09, 0.11, 0.1, 24), glossMat(0x2f3b55), bx, 0.5, bz);
    const lab = document.createElement('canvas'); lab.width = 256; lab.height = 128; const lc = lab.getContext('2d');
    const ltex = new THREE.CanvasTexture(lab); ltex.colorSpace = THREE.SRGBColorSpace;
    const paintLabel = () => { lc.fillStyle = '#fdfdf8'; lc.fillRect(0, 0, 256, 128); lc.fillStyle = '#1b2340'; lc.textAlign = 'center'; lc.font = FONT(46); lc.fillText('묽은 염산', 128, 80); ltex.needsUpdate = true; };
    paintLabel(); document.fonts?.load(FONT(46), '가').then(paintLabel).catch(() => {});
    add(new THREE.PlaneGeometry(0.34, 0.17), new THREE.MeshBasicMaterial({ map: ltex, toneMapped: false }), bx, 0.25, bz + 0.203);
    const drp = dropper({ tint: 0xbfe6ff, level: 0.6 }); drp.scale.setScalar(1.15); g.add(drp);
    const drop = add(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0x9fd6ff, transparent: true, opacity: 0.85, clearcoat: 1 }), 0, 0, 0);
    const wet = add(new THREE.CylinderGeometry(0.12, 0.13, 0.012, 32), new THREE.MeshPhysicalMaterial({ color: 0x9fd6ff, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false }), DISH_X, 0, 0.05);
    // 거품
    const bubbleMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, roughness: 0.05, clearcoat: 1, emissive: 0x6688aa, emissiveIntensity: 0.25 });
    const bubbles = Array.from({ length: 60 }, (_, i) => add(new THREE.SphereGeometry(0.018 + rnd(i, 5) * 0.028, 12, 10), bubbleMat, 0, 0, 0));
    const pL = label('조흔판', { size: 0.17 }); pL.position.set(PLATE_X, 0.22, 0.75); g.add(pL);
    const cL = label('클립', { size: 0.17 }); cL.position.set(DISH_X + 1.2, 1.5, -0.2); g.add(cL);
    const nL = swapLabel(THREE, label, { size: 0.2 }); g.add(nL);
    const hL = label('스포이트', { size: 0.16 }); g.add(hL);

    const TOPS = [0.53, 0.53, 0.53, 0.42, 0.64];
    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, row = R[i];
      const u = ran ? DUR : running ? t : 0;
      specimens.forEach((s, j) => { s.visible = j === i; s.scale.setScalar(1.15); });
      const sp = specimens[i];
      // 0.3~2.0초: 조흔판으로 옮겨 긁고, 2.0~2.4초에 돌아온다
      const go = smooth(0.2, 0.7, u), scrape = smooth(0.8, 1.7, u), back = smooth(1.9, 2.4, u);
      const onPlate = go * (1 - back);
      const sx = DISH_X + (PLATE_X - 0.25 + 0.5 * scrape - DISH_X) * onPlate;
      sp.position.set(sx, 0.07 + Math.sin(Math.PI * clamp(go)) * 0.25 * (u < 0.7 ? 1 : 0) + Math.sin(Math.PI * back) * 0.25 + (onPlate > 0.95 ? 0.035 : 0), 0.05);
      drawStreak(row[2], u >= 1.75 ? 1 : scrape);
      // 2.5~3.6초: 클립을 댄다. 자성이 있으면 붙어서 남는다
      const magnetic = row[3] === '있음';
      const home = V(DISH_X + 0.9, 0.75, 0.05), touch = V(DISH_X + 0.38, 0.4, 0.05);
      const approach = smooth(2.5, 3.1, u), leave = magnetic ? 0 : smooth(3.25, 3.7, u);
      const cp = home.clone().lerp(touch, approach * (1 - leave));
      if (magnetic && approach >= 0.8) cp.set(DISH_X + 0.35, 0.37, 0.14);
      clip.position.copy(cp);
      clip.rotation.z = magnetic && approach >= 0.8 ? 1.05 : 0.15 * (1 - approach);
      thread.set(threadTop, V(cp.x, cp.y + 0.14, cp.z));
      // 3.7~4.6초: 스포이트로 염산 한 방울
      const move = smooth(3.6, 4.2, u), lift = smooth(4.9, 5.4, u);
      const over = V(DISH_X, TOPS[i] + 0.38, 0.05), rest = V(bx, 0.62, bz);
      const dp = rest.clone().lerp(over, move * (1 - lift));
      drp.position.copy(dp);
      drp.setSqueeze(u > 4.25 && u < 4.55 ? 1 : 0);
      hL.position.set(dp.x - 0.38, dp.y + 0.75, dp.z);
      const fall = clamp((u - 4.3) / 0.25);
      drop.visible = u > 4.3 && u < 4.55;
      drop.position.set(DISH_X, dp.y - 0.04 - (dp.y - TOPS[i]) * fall * fall, 0.05);
      wet.visible = u >= 4.55;
      wet.position.y = TOPS[i] + 0.07 - (i === 3 ? 0.0 : 0.03);
      const fizz = row[4] === '거품' ? smooth(4.55, 5.2, u) : 0;
      const time = ran ? t : u;
      bubbles.forEach((b, j) => {
        b.visible = fizz > 0.02 && j < 60 * fizz;
        const life = (time * (0.9 + rnd(j, 8) * 0.8) + rnd(j, 6)) % 1;
        const a = rnd(j, 9) * Math.PI * 2, rr = Math.sqrt(rnd(j, 10)) * 0.2;
        b.position.set(DISH_X + Math.cos(a) * rr, TOPS[i] + 0.06 + life * 0.3 + rnd(j, 11) * 0.03, 0.05 + Math.sin(a) * rr);
        b.scale.setScalar(life > 0.85 ? 1.6 - life : 0.7 + life * 0.4);
      });
      nL.set(`광물 ${row[0]}`); nL.position.set(DISH_X - 0.05, 0.16, 0.86);
    };
    return g;
  };
  const doing = (s, t) => (t < 2.4 ? '확인 중' : s);
  return {
    aria: '광물 표본을 조흔판에 긁고, 클립을 대고, 묽은 염산을 떨어뜨리는 3D 실험.',
    controls: [{ key: 'c', label: '광물 표본', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.05, phi: 0.95, frame: [[-1.75, 0, -0.7], [1.75, 1.5, 0.85]] } },
    readouts: [['c', '겉색'], ['s', '조흔색'], ['m', '자성'], ['a', '염산']],
    read: (s) => ({ c: R[s.c][1], s: R[s.c][2], m: R[s.c][3], a: R[s.c][4] }),
    live: (s, t) => ({ c: R[s.c][1], s: doing(R[s.c][2], t), m: t < 3.7 ? '확인 중' : R[s.c][3], a: t < 5.3 ? '확인 중' : R[s.c][4] }),
    runLabel: (s) => `광물 ${R[s.c][0]} 확인하기`,
    duration: () => DUR,
    idle: (s) => R[s.c][4] === '거품',
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `광물 ${R[s.c][0]}의 가루 색, 클립이 붙는지, 염산 반응을 예상해 봐요.`,
      running: () => '조흔판에 긁고, 클립을 대고, 묽은 염산을 한 방울 떨어뜨려요.',
      done: () => '조흔판과 클립, 염산을 떨어뜨린 자리를 살피고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '다섯 광물을 모두 적었어요. 겉색이 같은 광물끼리 무엇이 다른지 견줘 봐요.',
    note: '실제 실험에서는 보안경과 장갑을 끼고, 끝나면 표본을 물로 씻어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
