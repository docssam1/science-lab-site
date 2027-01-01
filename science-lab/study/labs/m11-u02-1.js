// 중1 생물의 구성과 다양성 · 탐구 1 — 입안 상피세포와 검정말잎 세포를 현미경으로 관찰하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 4.6;
// 받침 유리가 놓이는 책상 위 자리와 현미경 재물대 자리
const TABLE_AT = { x: -0.15, y: 0.032, z: 0.66 };
const MX = -0.85;
// 조건마다 다른 것: 염색액 색(교재의 염색액 이름 순서)
const STAIN = [0x2f6fe0, 0xd0314a];

export function spec(Q) {
  const heads = Q.table.head.slice(1);
  const R = Q.table.rows;
  const build = ({ THREE, mat, glossMat, label, roundedBoxGeometry, labTable, microscope, petriDish, dropper, reagentBottle }) => {
    const g = new THREE.Group();
    g.add(labTable(4.6, 2.5));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const scope = microscope(); scope.position.set(MX, 0, 0); g.add(scope);

    // 염색액 병 두 개(뒤쪽 소품)
    const blueBottle = reagentBottle('메틸렌 블루', '염색액', 0x1f4fa8, 0x22252b, '#2456c4');
    blueBottle.scale.setScalar(0.5); blueBottle.position.set(-0.05, 0, -0.75); g.add(blueBottle);
    const redBottle = reagentBottle('아세트산 카민', '염색액', 0x8a1f35, 0x22252b, '#c2452d');
    redBottle.scale.setScalar(0.5); redBottle.position.set(-0.5, 0, -0.82); g.add(redBottle);

    // 받침 유리, 표본, 덮개 유리
    const slide = new THREE.Group(); g.add(slide);
    const glassM = new THREE.MeshPhysicalMaterial({ color: 0xdff0fb, roughness: 0.04, transparent: true, opacity: 0.55, clearcoat: 1, envMapIntensity: 1.6 });
    const plate = new THREE.Mesh(roundedBoxGeometry(0.5, 0.018, 0.2, 0.006), glassM); slide.add(plate);
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.5, 0.018, 0.2)), new THREE.LineBasicMaterial({ color: 0x5c7fa6 })); slide.add(edge);
    const smear = new THREE.Mesh(new THREE.CircleGeometry(0.06, 40), new THREE.MeshStandardMaterial({ color: 0xe9d7d0, roughness: 0.8, transparent: true, opacity: 0.9 }));
    smear.rotation.x = -Math.PI / 2; smear.position.y = 0.012; smear.scale.set(1.2, 0.8, 1); slide.add(smear);
    const leafShape = new THREE.Shape(); leafShape.moveTo(-0.12, 0); leafShape.quadraticCurveTo(-0.02, 0.055, 0.12, 0); leafShape.quadraticCurveTo(-0.02, -0.055, -0.12, 0);
    const leaf = new THREE.Mesh(new THREE.ShapeGeometry(leafShape, 24), new THREE.MeshStandardMaterial({ color: 0x3f9a3a, roughness: 0.55, side: THREE.DoubleSide }));
    leaf.rotation.x = -Math.PI / 2; leaf.position.y = 0.012; slide.add(leaf);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(0.1, 40), new THREE.MeshPhysicalMaterial({ color: 0x2f6fe0, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.y = 0.014; slide.add(pool);
    const coverM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.35, clearcoat: 1, envMapIntensity: 2, depthWrite: false });
    const cover = new THREE.Group(); slide.add(cover);
    const coverPlate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.006, 0.16), coverM); coverPlate.position.x = 0.08; cover.add(coverPlate);
    const coverEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.16, 0.006, 0.16)), new THREE.LineBasicMaterial({ color: 0x5c7fa6 })); coverEdge.position.x = 0.08; cover.add(coverEdge);

    // 스포이트, 면봉, 핀셋, 검정말이 든 접시, 거름종이
    const drops = STAIN.map((c) => { const d = dropper({ tint: c, level: 0.7 }); g.add(d); return d; });
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.022, 20, 14), new THREE.MeshPhysicalMaterial({ color: 0x2f6fe0, roughness: 0.05, transparent: true, opacity: 0.9, clearcoat: 1 })); g.add(bead);
    const swab = new THREE.Group(); g.add(swab);
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.62, 12), glossMat(0xf3efe2, { roughness: 0.6 })); stick.rotation.z = Math.PI / 2; stick.position.set(0, 0.03, 0); swab.add(stick);
    for (const x of [-0.33, 0.33]) { const tip = new THREE.Mesh(new THREE.SphereGeometry(0.038, 20, 14), mat(0xfafafa, { roughness: 1 })); tip.scale.set(1.5, 1, 1); tip.position.set(x, 0.03, 0); tip.castShadow = true; swab.add(tip); }
    swab.position.set(0.15, 0.012, 1.0); swab.rotation.y = 0.2;
    const dish = petriDish({ r: 0.28 }); dish.position.set(0.52, 0, 0.74); dish.setTint(0x9fd3f2, 0.4); g.add(dish);
    const sprig = new THREE.Group(); sprig.position.set(0.52, 0.06, 0.74); g.add(sprig);
    const stemM = mat(0x2f7d33, { roughness: 0.6 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.38, 10), stemM); stem.rotation.z = Math.PI / 2; sprig.add(stem);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(new THREE.ShapeGeometry(leafShape, 12), mat(0x4aa843, { roughness: 0.5, side: THREE.DoubleSide }));
      m.scale.set(0.45, 0.45, 1); m.rotation.x = -Math.PI / 2; m.rotation.z = (i % 2 ? 1 : -1) * 1.0; m.position.set(-0.17 + Math.floor(i / 2) * 0.056, 0.006 * (i % 2), (i % 2 ? 1 : -1) * 0.04);
      sprig.add(m);
    }

    // 현미경 시야: 둥근 검은 테 안에 확대한 세포
    const cv = document.createElement('canvas'); cv.width = cv.height = 640;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const view = new THREE.Group(); view.position.set(0.86, 1.06, -0.05); g.add(view);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.84, 80), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); view.add(disc);
    const rimM = new THREE.MeshStandardMaterial({ color: 0x252c40, metalness: 0.65, roughness: 0.3 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.875, 0.06, 18, 100), rimM); rim.castShadow = true; view.add(rim);
    const back = new THREE.Mesh(new THREE.CircleGeometry(0.875, 80), rimM); back.position.z = -0.03; back.rotation.y = Math.PI; view.add(back);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 16), rimM); pole.position.set(0, -0.98, -0.03); view.add(pole);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.05, 40), rimM); foot.position.set(0.86, 0.025, -0.08); foot.castShadow = true; g.add(foot);

    const ttl = label('현미경으로 본 모습', { size: 0.17 }); ttl.position.set(0.86, 2.12, -0.05); g.add(ttl);

    // 씨앗 난수: 같은 표본은 늘 같은 그림
    const rand = (seed) => () => { seed = (seed * 16807 + 11) % 2147483647; return seed / 2147483647; };
    const drawCells = (ctx, which) => {
      const r = rand(which ? 4242 : 977);
      ctx.fillStyle = which ? '#f6efdf' : '#eef2fb'; ctx.fillRect(0, 0, 640, 640);
      if (which === 0) {
        const spots = [[190, 180], [420, 150], [530, 330], [310, 330], [110, 350], [230, 500], [440, 485], [80, 120], [320, 80]];
        spots.forEach(([cx, cy], i) => {
          const n = 11, pts = [];
          for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + i; const rr = 74 + r() * 34; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.92]); }
          ctx.beginPath();
          for (let k = 0; k <= n; k++) {
            const p = pts[k % n], q = pts[(k + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
            if (k === 0) ctx.moveTo(mx, my); else ctx.quadraticCurveTo(p[0], p[1], mx, my);
          }
          ctx.fillStyle = 'rgba(150,180,240,0.35)'; ctx.fill();
          ctx.strokeStyle = '#5470b8'; ctx.lineWidth = 3; ctx.stroke();
          const nx = cx + (r() - 0.5) * 26, ny = cy + (r() - 0.5) * 26;
          ctx.beginPath(); ctx.ellipse(nx, ny, 22, 19, r(), 0, Math.PI * 2); ctx.fillStyle = '#1d3ca8'; ctx.fill();
          for (let k = 0; k < 40; k++) { ctx.fillStyle = 'rgba(40,70,150,0.45)'; ctx.fillRect(cx + (r() - 0.5) * 100, cy + (r() - 0.5) * 90, 3, 3); }
        });
      } else {
        const W = 150, H = 92;
        for (let row = -1; row < 8; row++) {
          for (let col = -1; col < 5; col++) {
            const x = col * W + (row % 2 ? W * 0.45 : 0), y = row * H + 20;
            ctx.beginPath(); ctx.rect(x + 4, y + 4, W - 8, H - 8);
            ctx.fillStyle = '#dfeec4'; ctx.fill();
            ctx.strokeStyle = '#6e5a2a'; ctx.lineWidth = 11; ctx.stroke();
            ctx.strokeStyle = '#c9b878'; ctx.lineWidth = 3; ctx.stroke();
            for (let k = 0; k < 13; k++) {
              const edgeSide = k % 4, u = r();
              const ex = edgeSide < 2 ? x + 18 + u * (W - 36) : x + (edgeSide === 2 ? 19 : W - 19);
              const ey = edgeSide < 2 ? y + (edgeSide === 0 ? 18 : H - 18) : y + 20 + u * (H - 40);
              ctx.beginPath(); ctx.ellipse(ex, ey, 10, 7, r() * 3, 0, Math.PI * 2); ctx.fillStyle = '#2f9a2a'; ctx.fill(); ctx.strokeStyle = '#17591a'; ctx.lineWidth = 2; ctx.stroke();
            }
            ctx.beginPath(); ctx.ellipse(x + W * (0.3 + r() * 0.4), y + H / 2 + (r() - 0.5) * 12, 19, 15, r(), 0, Math.PI * 2); ctx.fillStyle = '#c4214f'; ctx.fill();
          }
        }
      }
    };
    const clear = document.createElement('canvas'); clear.width = clear.height = 640;
    let made = -1, shown = '';
    const paintView = (which, k) => {
      const key = `${which}|${Math.round(k * 20)}`;
      if (key === shown) return;
      shown = key;
      const ctx = cv.getContext('2d');
      ctx.filter = 'none';
      if (k <= 0.001) {
        ctx.fillStyle = '#1b2236'; ctx.fillRect(0, 0, 640, 640);
        ctx.fillStyle = '#8c9ac0'; ctx.font = '800 150px "Pretendard Variable", Pretendard, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 320, 340);
      } else {
        if (made !== which) { made = which; drawCells(clear.getContext('2d'), which); }
        ctx.fillStyle = '#fbfbf5'; ctx.fillRect(0, 0, 640, 640);
        ctx.filter = k < 0.99 ? `blur(${((1 - k) * 16).toFixed(1)}px)` : 'none';
        ctx.globalAlpha = clamp(k * 2);
        ctx.drawImage(clear, 0, 0);
        ctx.globalAlpha = 1; ctx.filter = 'none';
        const grad = ctx.createRadialGradient(320, 320, 220, 320, 320, 330);
        grad.addColorStop(0, 'rgba(10,14,28,0)'); grad.addColorStop(1, 'rgba(10,14,28,0.35)');
        ctx.fillStyle = grad; ctx.fillRect(0, 0, 640, 640);
      }
      tex.needsUpdate = true;
    };

    g.userData.set = (state, t, { running, ran }) => {
      const w = state.c;
      const p = ran ? DUR : running ? t : 0;
      const drip = smooth(0.1, 0.9, p), put = smooth(1.2, 2.2, p), move = smooth(2.4, 3.2, p), sharp = smooth(3.2, 4.5, p);
      const stageAt = V(MX, scope.slideY + 0.004, 0.12);
      const at = V(TABLE_AT.x, TABLE_AT.y, TABLE_AT.z).lerp(stageAt, move);
      at.y += Math.sin(Math.PI * move) * 0.32;
      slide.position.copy(at);
      smear.visible = w === 0; leaf.visible = w === 1;
      swab.visible = w === 0; dish.visible = w === 1; sprig.visible = w === 1;
      const col = STAIN[w];
      pool.material.color.set(col); bead.material.color.set(col);
      pool.visible = drip > 0.9; pool.scale.setScalar(0.4 + 0.6 * smooth(0.8, 1.2, p));
      // 덮개 유리: 비스듬히 천천히 내려 덮는다
      cover.visible = p > 1.1;
      cover.position.set(-0.08, 0.026 + (1 - put) * 0.14, 0);
      cover.rotation.z = (1 - put) * 0.75;
      // 스포이트: 염색액 방울을 떨어뜨리고 책상 앞쪽에 눕혀 둔다
      const away = smooth(0.9, 1.5, p);
      drops.forEach((d, i) => { d.visible = i === w; });
      const drop = drops[w];
      drop.position.set(TABLE_AT.x - 0.02 - away * 0.68, 0.33 - away * 0.26, TABLE_AT.z - 0.02 + away * 0.46);
      drop.rotation.z = -away * Math.PI / 2;
      drop.setSqueeze(running && p < 0.9 ? 0.6 * Math.sin(p / 0.9 * Math.PI) : 0);
      drop.setLevel(0.7 - 0.25 * drip);
      bead.visible = running && p > 0.25 && p < 0.85;
      bead.position.set(TABLE_AT.x - 0.02, 0.31 - smooth(0.25, 0.85, p) * 0.27, TABLE_AT.z - 0.02);
      paintView(w, running || ran ? sharp : 0);
    };
    return g;
  };
  return {
    aria: '현미경 옆에 둥근 시야가 있는 3D. 표본을 염색해 덮개 유리를 덮고 현미경에 올려 세포를 관찰해요.',
    controls: [{ key: 'c', label: '관찰할 표본', options: heads.map((h, i) => [i, h.replace(/^\(.\)\s*/, '')]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.06, phi: 1.02, frame: [[-1.35, 0, -0.5], [1.7, 2.15, 1.0]] } },
    readouts: R.map((r, i) => [`r${i}`, r[0]]),
    read: (s) => Object.fromEntries(R.map((r, i) => [`r${i}`, r[s.c + 1]])),
    runLabel: '표본 만들어 관찰하기',
    duration: () => DUR,
    columns: [Q.table.head[0], ...R.map((r) => r[0])],
    row: (s) => ({ id: s.c, order: s.c, cells: [heads[s.c], ...R.map((r) => r[s.c + 1])] }),
    tips: {
      ready: (s) => `${heads[s.c]}를 ${s.c ? '아세트산 카민' : '메틸렌 블루'} 용액으로 염색해 볼까요? 어떻게 보일지 예상해 봐요.`,
      running: () => '염색액을 떨어뜨리고 덮개 유리를 비스듬히 덮은 다음 현미경에 올려요.',
      done: () => '시야의 모양, 핵, 가장자리, 초록색 알갱이를 살펴보고 「표에 적기」를 눌러요.',
    },
    autoList: heads.map((_, i) => ({ c: i })),
    autoEnd: '두 세포를 모두 적었어요. 두 칸을 견주어 같은 것과 다른 것을 찾아봐요.',
    note: '시야는 현미경으로 본 모습을 크게 그린 것이에요. 실제 배율과 초점은 순서를 줄여 보여 줘요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
