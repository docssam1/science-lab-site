// 중2 식물과 에너지 · 탐구 1 — BTB 용액 시험관 A~C에 빛을 비춰 광합성에 쓰인 물질 확인하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 4.8;
// BTB 용액 색(교재 표의 색 이름)
const COLOR = { 노란색: 0xf6cf12, 초록색: 0x36a84c, 파란색: 0x1c5fd8 };
// 시험관이 서는 자리: 뒤의 거치대 세 칸, 빛을 비추는 앞자리
const RACK = [0.72, 1.18, 1.64];
const FRONT = { x: -0.15, z: 0.4 };

export function spec(Q) {
  const heads = Q.table.head.slice(1);
  const R = Q.table.rows;
  const HAS = [false, true, true];
  const FOIL = [false, false, true];

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, testTube, petriDish, woodTexture }) => {
    const g = new THREE.Group();
    g.add(labTable(4.8, 2.4));
    const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.5 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xdfe4ec, metalness: 0.85, roughness: 0.18, envMapIntensity: 1.5 });
    const card = (text, w = 0.62, h = 0.2, px = 310) => {
      const cv = document.createElement('canvas'); cv.width = px; cv.height = Math.round(px * h / w);
      const c = cv.getContext('2d'); c.fillStyle = '#fdfdf8'; c.fillRect(0, 0, cv.width, cv.height); c.strokeStyle = '#2f3b55'; c.lineWidth = 6; c.strokeRect(3, 3, cv.width - 6, cv.height - 6);
      let f = cv.height * 0.56; c.font = `800 ${f}px "Pretendard Variable", Pretendard, sans-serif`;
      const tw = c.measureText(text).width; if (tw > cv.width * 0.9) { f *= cv.width * 0.9 / tw; c.font = `800 ${f}px "Pretendard Variable", Pretendard, sans-serif`; }
      c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cv.width / 2, cv.height / 2 + 2);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
      return m;
    };

    // 검정말: 줄기에 잎이 돌려난 모양
    const leafShape = new THREE.Shape(); leafShape.moveTo(0, 0); leafShape.quadraticCurveTo(0.07, 0.03, 0.14, 0); leafShape.quadraticCurveTo(0.07, -0.015, 0, 0);
    const elodea = () => {
      const p = new THREE.Group();
      const stemM = mat(0x2d7a32, { roughness: 0.55 });
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.88, 10), stemM); stem.position.y = 0.44; p.add(stem);
      const leafM = new THREE.MeshStandardMaterial({ color: 0x3ea23c, roughness: 0.45, side: THREE.DoubleSide, emissive: 0x1c5a1a, emissiveIntensity: 0.25 });
      for (let i = 0; i < 9; i++) {
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + i * 0.7;
          const m = new THREE.Mesh(new THREE.ShapeGeometry(leafShape, 8), leafM);
          m.position.set(0, 0.1 + i * 0.09, 0); m.rotation.set(-Math.PI / 2, 0, a); m.rotateY(-0.55); m.scale.set(0.85, 0.85, 1);
          p.add(m);
        }
      }
      return p;
    };

    // 뒤쪽 거치대
    const rack = new THREE.Group(); rack.position.set(0, 0, -0.35); g.add(rack);
    const base = new THREE.Mesh(roundedBoxGeometry(1.52, 0.1, 0.46, 0.03), wood); base.position.set(1.18, 0.05, 0); base.castShadow = true; rack.add(base);
    const upper = new THREE.Mesh(roundedBoxGeometry(1.52, 0.05, 0.14, 0.02), wood); upper.position.set(1.18, 0.72, -0.16); upper.castShadow = true; rack.add(upper);
    for (const x of [0.47, 1.89]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.66, 14), chrome); post.position.set(x, 0.4, -0.16); rack.add(post); }
    RACK.forEach((x, i) => {
      const c = card(heads[i].replace(/\(.*\)/, ''), 0.2, 0.18, 130); c.position.set(x, 0.14, 0.26); rack.add(c);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.012, 10, 40), chrome); ring.rotation.x = Math.PI / 2; ring.position.set(x, 0.1, 0); rack.add(ring);
    });

    // 시험관 셋: 고무마개, B·C에는 검정말
    const tubes = [0, 1, 2].map((i) => {
      const t = new THREE.Group(); g.add(t);
      const tube = testTube({ h: 1.5, r: 0.2, level: 1.22, tint: COLOR.노란색, opacity: 0.72 }); t.add(tube);
      const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.2, 32), glossMat(0x3a2c2a, { roughness: 0.6 })); stopper.position.y = 1.56; stopper.castShadow = true; t.add(stopper);
      if (HAS[i]) { const p = elodea(); p.position.y = 0.07; p.renderOrder = 2; t.add(p); }
      const bubbles = Array.from({ length: 22 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 10), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, transparent: true, opacity: 0.88, clearcoat: 1, envMapIntensity: 1.8 })); b.renderOrder = 8; b.visible = false; t.add(b); return b; });
      // 은박지: 구김이 있는 은색 통
      let foil = null;
      if (FOIL[i]) {
        const geo = new THREE.CylinderGeometry(0.232, 0.232, 1.28, 40, 20, true);
        const p = geo.attributes.position;
        for (let k = 0; k < p.count; k++) {
          const x = p.getX(k), y = p.getY(k), z = p.getZ(k), a = Math.atan2(z, x);
          const s = 1 + 0.035 * Math.sin(a * 11 + y * 14) * Math.sin(y * 23 + a * 3);
          p.setX(k, x * s); p.setZ(k, z * s);
        }
        const flatGeo = geo.toNonIndexed(); flatGeo.computeVertexNormals();
        foil = new THREE.Mesh(flatGeo, new THREE.MeshStandardMaterial({ color: 0xd5dae2, metalness: 0.9, roughness: 0.3, side: THREE.DoubleSide, envMapIntensity: 1.8 }));
        foil.position.y = 0.68; foil.castShadow = true; t.add(foil);
      }
      return { t, tube, bubbles, foil };
    });

    // 앞자리 받침
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.36, 0.08, 48), new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.5 }));
    stand.position.set(FRONT.x, 0.04, FRONT.z); stand.castShadow = true; g.add(stand);
    const frontCard = heads.map((h) => { const c = card(h, 0.86, 0.2, 430); c.position.set(FRONT.x, 0.11, FRONT.z + 0.5); c.rotation.x = -0.35; g.add(c); return c; });

    // 전등
    const lamp = new THREE.Group(); lamp.position.set(-1.5, 0, 0.35); g.add(lamp);
    const dark = glossMat(0x2f3b55, { roughness: 0.35 });
    const lbase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.08, 40), dark); lbase.position.y = 0.04; lbase.castShadow = true; lamp.add(lbase);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.9, 16), chrome); pole.position.y = 0.5; lamp.add(pole);
    const head = new THREE.Group(); head.position.set(0, 0.96, 0); head.rotation.z = -Math.PI / 2 + 0.06; lamp.add(head);
    const shade = new THREE.Mesh(new THREE.LatheGeometry([[0.001, -0.26], [0.1, -0.24], [0.16, -0.06], [0.3, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)), 48), new THREE.MeshStandardMaterial({ color: 0x2456c4, roughness: 0.32, metalness: 0.4, side: THREE.DoubleSide, envMapIntensity: 1.3 }));
    shade.castShadow = true; head.add(shade);
    const bulbM = new THREE.MeshStandardMaterial({ color: 0xf6f0d8, emissive: 0xffd76a, emissiveIntensity: 0, roughness: 0.25 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 18), bulbM); bulb.position.y = 0.06; head.add(bulb);
    const lampM = new THREE.MeshBasicMaterial({ color: 0xffdf6e, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.NormalBlending, toneMapped: false });
    const ray = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.28, 1.2, 40, 1, true), lampM); ray.rotation.z = -Math.PI / 2; ray.position.set(-0.75, 0.94, 0.38); ray.renderOrder = 1; g.add(ray);

    // 잎: 에탄올로 색을 뺀 뒤 아이오딘 용액
    const dish = petriDish({ r: 0.44 }); dish.position.set(0.95, 0, 0.62); dish.setTint(null); g.add(dish);
    const leafCv = document.createElement('canvas'); leafCv.width = 512; leafCv.height = 340;
    const leafTex = new THREE.CanvasTexture(leafCv); leafTex.colorSpace = THREE.SRGBColorSpace; leafTex.anisotropy = 8;
    const leafMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.5), new THREE.MeshBasicMaterial({ map: leafTex, transparent: true, toneMapped: false }));
    leafMesh.rotation.x = -Math.PI / 2; leafMesh.position.set(0.95, 0.06, 0.62); leafMesh.rotation.z = 0.25; g.add(leafMesh);
    let painted = '';
    const drawLeaf = (done) => {
      if (painted === String(done)) return;
      painted = String(done);
      const c = leafCv.getContext('2d'); c.clearRect(0, 0, 512, 340);
      const path = () => { c.beginPath(); c.moveTo(20, 170); c.bezierCurveTo(110, -20, 340, 10, 480, 170); c.bezierCurveTo(340, 330, 110, 360, 20, 170); c.closePath(); };
      path(); c.fillStyle = done ? '#3b2a7a' : '#efeccd'; c.fill();
      if (done) { c.save(); path(); c.clip(); c.fillStyle = '#c9a25c'; c.fillRect(200, 0, 105, 340); c.restore(); }
      path(); c.strokeStyle = done ? '#1d1446' : '#a8a270'; c.lineWidth = 9; c.stroke();
      c.strokeStyle = done ? 'rgba(255,255,255,0.35)' : '#b7b07c'; c.lineWidth = 7; c.beginPath(); c.moveTo(24, 170); c.lineTo(450, 170); c.stroke();
      for (const x of [120, 200, 280, 360]) { c.lineWidth = 4; c.beginPath(); c.moveTo(x, 170); c.quadraticCurveTo(x + 30, 110, x + 65, 90); c.stroke(); c.beginPath(); c.moveTo(x, 170); c.quadraticCurveTo(x + 30, 230, x + 65, 250); c.stroke(); }
      leafTex.needsUpdate = true;
    };
    const leafCard = card('색을 뺀 잎', 0.6, 0.16, 300); leafCard.position.set(0.95, 0.09, 1.18); leafCard.rotation.x = -0.6; g.add(leafCard);
    const iodineCard = card('가운데는 은박지로 가림', 0.8, 0.16, 400); iodineCard.position.copy(leafCard.position); iodineCard.rotation.copy(leafCard.rotation); g.add(iodineCard);

    const cA = new THREE.Color(), cB = new THREE.Color();
    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, p = ran ? DUR : running ? t : 0;
      const from = R[0][i + 1], to = R[1][i + 1];
      const light = smooth(0.4, 0.8, p);
      const change = smooth(1.2, 4.0, p);
      bulbM.emissiveIntensity = light * 1.8; lampM.opacity = light * 0.16; ray.visible = light > 0.01;
      tubes.forEach((T, k) => {
        const front = k === i;
        T.t.position.set(front ? FRONT.x : RACK[k], front ? 0.08 : 0.1, front ? FRONT.z : -0.35);
        let col = COLOR[from];
        if (front) {
          if (from !== to) {
            // 노란색에서 초록색을 거쳐 파란색으로
            const mid = cA.set(COLOR.초록색);
            col = change < 0.5 ? cB.set(COLOR[from]).lerp(mid, change * 2).getHex() : cB.set(mid).lerp(cA.set(COLOR[to]), (change - 0.5) * 2).getHex();
          }
        }
        T.tube.setTint(col, 0.72);
        T.bubbles.forEach((b, n) => {
          const on = front && HAS[k] && from !== to && p > 1.0 + n * 0.12 && (running || ran);
          b.visible = on;
          if (!on) return;
          const u = ((p * 0.55 + n * 0.173) % 1);
          b.position.set(Math.sin(n * 2.4) * 0.11, 0.35 + u * 0.88, 0.1 + Math.cos(n * 1.7) * 0.05);
        });
        if (T.foil) {
          const off = front ? smooth(3.9, 4.6, p) : 0;
          // 은박지를 위로 벗겨 시험관 뒤 왼쪽에 눕혀 둔다
          T.foil.position.set(-off * 0.62, 0.68 + Math.sin(Math.PI * off) * 0.75 - off * 0.44, -off * 0.55);
          T.foil.rotation.z = off * -Math.PI / 2;
        }
      });
      frontCard.forEach((c, k) => { c.visible = k === i; });
      drawLeaf(!!state.leaf);
      leafCard.visible = !state.leaf; iodineCard.visible = !!state.leaf;
    };
    return g;
  };
  return {
    aria: 'BTB 용액이 든 시험관을 전등 앞에 놓고 빛을 비추는 3D. 검정말과 은박지 조건에 따라 색이 어떻게 되는지 살펴봐요.',
    controls: [{ key: 'c', label: '빛을 비출 시험관', options: heads.map((h, i) => [i, h]) }],
    initial: { c: 0, leaf: false },
    scene: { build, view: { theta: 0.04, phi: 1.12, frame: [[-1.9, 0, -0.65], [1.95, 1.75, 1.15]] } },
    readouts: [['s', '처음 색'], ['e', '빛을 비춘 뒤 색']],
    read: (s) => ({ s: R[0][s.c + 1], e: R[1][s.c + 1] }),
    live: (s) => ({ s: R[0][s.c + 1], e: '?' }),
    runLabel: '빛 비추기',
    duration: () => DUR,
    columns: [Q.table.head[0], ...R.map((r) => r[0])],
    row: (s) => ({ id: s.c, order: s.c, cells: [heads[s.c], R[0][s.c + 1], R[1][s.c + 1]] }),
    extra: [{ label: '잎에 아이오딘 용액 떨어뜨리기', enabled: (s, f) => !f.running && !s.leaf, apply: () => ({ leaf: true }), tip: '색을 뺀 잎이 어느 부분에서 어떤 색이 되는지 살펴봐요.' }],
    reset: () => ({ leaf: false }),
    tips: {
      ready: (s) => `${heads[s.c]} 시험관에 빛을 비추면 BTB 용액 색이 어떻게 될까요?`,
      running: () => '전등을 켰어요. 시험관의 색과 검정말을 잘 봐요.',
      done: () => '처음 색과 지금 색을 「표에 적기」로 남겨요.',
    },
    autoList: heads.map((_, i) => ({ c: i })),
    autoEnd: '세 시험관을 모두 적었어요. A와 B, B와 C를 각각 견주어 봐요.',
    note: '색이 바뀌는 속도는 눈에 보이게 빠르게 한 것이에요. 기포는 실제보다 크게 그렸어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
