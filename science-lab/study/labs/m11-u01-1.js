// 중1 과학과 인류 · 탐구 1 — 컵을 세 재료로 감싸고 20분 뒤 녹은 물을 따라 내어 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { FIGQ } from '../../data/textbook/m11-u01.fig-q.js';
import { smooth } from './util.js';

const DUR = 5.6;
const NAMES = ['감싸지 않음', '알루미늄 포일', '신문지', '공기 방울 비닐'];
const RANK = ['네 컵 중 가장 많아요', '두 번째로 많아요', '세 번째로 많아요', '네 컵 중 가장 적어요'];
const XS = [-1.56, -0.52, 0.52, 1.56];
// 컵 크기
const CH = 0.74, R0 = 0.28, R1 = 0.36;

export function spec(Q) {
  // 결과 그래프의 막대 높이(그림의 크기에만 써요). 숫자는 읽지 않아요.
  const figure = FIGQ[Q.resultFig]();
  const bars = [...figure.matchAll(/<rect [^>]*height="([\d.]+)"/g)].map((m) => Number(m[1]));
  const top = Math.max(...bars);
  const rel = bars.map((h) => h / top);
  const rank = bars.map((h) => bars.filter((x) => x > h).length);
  const minutes = parseInt(Q.resultCap, 10);

  const build = ({ THREE, mat, label, labTable, thickGlass, lathe, round, iceCube, testTube, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(5.2, 2.6));
    const canvas = (w, h, draw) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
    };
    const rnd = (i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const foilTex = canvas(512, 256, (c, w, h) => {
      c.fillStyle = '#c9d0da'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) {
        const x = rnd(i) * w, y = rnd(i + 99) * h, s = 14 + rnd(i + 7) * 46;
        c.fillStyle = rnd(i + 3) > 0.5 ? 'rgba(255,255,255,0.55)' : 'rgba(110,122,142,0.35)';
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + s, y + s * (rnd(i + 11) - 0.5)); c.lineTo(x + s * (rnd(i + 13) - 0.3), y + s * 0.8); c.fill();
      }
    });
    const newsTex = canvas(768, 384, (c, w, h) => {
      c.fillStyle = '#e9e4d6'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#2d2d33';
      for (const x of [12, 268, 524]) {
        c.font = '900 40px sans-serif'; c.fillText('과학 신문', x, 52);
        for (let y = 80; y < h - 10; y += 20) { let px = x; while (px < x + 220) { const l = 12 + rnd(px + y) * 38; c.fillRect(px, y, Math.min(l, x + 226 - px), 7); px += l + 8; } }
      }
    });
    const wrapMat = [null,
      new THREE.MeshStandardMaterial({ map: foilTex, bumpMap: foilTex, bumpScale: 2, metalness: 0.75, roughness: 0.28, side: THREE.DoubleSide, envMapIntensity: 1.4 }),
      new THREE.MeshStandardMaterial({ map: newsTex, roughness: 0.92, side: THREE.DoubleSide }),
      new THREE.MeshPhysicalMaterial({ color: 0xcfeaf6, roughness: 0.08, transparent: true, opacity: 0.5, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })];
    const bubbleMat = new THREE.MeshPhysicalMaterial({ color: 0xe6f7ff, roughness: 0.02, transparent: true, opacity: 0.6, clearcoat: 1, envMapIntensity: 2, depthWrite: false });
    const water = new THREE.MeshPhysicalMaterial({ color: 0x2f8fe6, roughness: 0.05, transparent: true, opacity: 0.72, clearcoat: 1, depthWrite: false });
    const rAt = (y) => R0 + (R1 - R0) * (y / CH);

    // 타이머
    const sw = document.createElement('canvas'); sw.width = 384; sw.height = 160;
    const swTex = new THREE.CanvasTexture(sw); swTex.colorSpace = THREE.SRGBColorSpace;
    let swNow = '';
    const swDraw = (s) => {
      if (s === swNow) return; swNow = s;
      const c = sw.getContext('2d');
      c.fillStyle = '#cfeedd'; c.fillRect(0, 0, 384, 160);
      c.fillStyle = '#0d3b2a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 92px Pretendard, sans-serif';
      c.fillText(s, 192, 84); swTex.needsUpdate = true;
    };
    const timer = new THREE.Group();
    const body = new THREE.Mesh(roundedBoxGeometry(0.86, 0.46, 0.14, 0.07), new THREE.MeshPhysicalMaterial({ color: 0x2b3350, roughness: 0.35, clearcoat: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.29), new THREE.MeshBasicMaterial({ map: swTex, toneMapped: false }));
    face.position.z = 0.073; body.castShadow = true; timer.add(body, face); timer.position.set(0, 0.24, 1.32); timer.rotation.x = -0.45; g.add(timer);

    const cups = XS.map((x, i) => {
      const unit = new THREE.Group(); unit.position.set(x, 0, 0); g.add(unit);
      const mark = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.012, 56), mat(0xffd54a, { roughness: 0.6 }));
      mark.position.y = 0.007; mark.receiveShadow = true; unit.add(mark);
      // 컵은 앞쪽 가장자리를 축으로 기울어요
      const pivot = new THREE.Group(); pivot.position.set(0, CH, R1); unit.add(pivot);
      const cup = new THREE.Group(); cup.position.set(0, -CH, -R1); pivot.add(cup);
      const shell = new THREE.Mesh(lathe(round([[0.001, 0.02], [R0, 0.012, 0.03], [R1, CH], [R1 - 0.022, CH + 0.004], [R0 - 0.02, 0.045, 0.02], [0.001, 0.045]]), 56), thickGlass(0xe4f1f8, 0.16));
      shell.renderOrder = 6; cup.add(shell);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(R1, 0.014, 8, 56), mat(0xeef4fa, { roughness: 0.25 }));
      lip.rotation.x = Math.PI / 2; lip.position.y = CH; cup.add(lip);
      const ice = iceCube({ size: 0.38 }); ice.position.y = 0.05; ice.rotation.y = 0.4; cup.add(ice);
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40), water); pool.renderOrder = 3; cup.add(pool);
      if (i) {
        // 앞쪽은 얼음이 보이게 창을 낸 감싸개
        const gapA = 1.9, arc = Math.PI * 2 - gapA, thick = i === 3 ? 0.05 : 0.018;
        const band = new THREE.Mesh(new THREE.CylinderGeometry(R1 + thick, R0 + thick, CH - 0.06, 56, 1, true, gapA / 2, arc), wrapMat[i]);
        band.position.y = (CH - 0.06) / 2 + 0.01; band.renderOrder = 7; band.castShadow = i !== 3; cup.add(band);
        const strip = new THREE.Mesh(new THREE.CylinderGeometry(R0 + thick + 0.028, R0 + thick, 0.2, 56, 1, true), wrapMat[i]);
        strip.position.y = 0.11; strip.renderOrder = 7; cup.add(strip);
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(R1 + 0.045, R1 + 0.045, i === 3 ? 0.07 : 0.035, 56), wrapMat[i]);
        lid.position.y = CH + 0.035; lid.renderOrder = 7; cup.add(lid);
        if (i === 3) {
          for (let row = 0; row < 7; row++) for (let k = 0; k < 22; k++) {
            const a = gapA / 2 + (k + (row % 2) * 0.5) / 22 * arc, y = 0.08 + row * 0.095, r = rAt(y) + thick;
            const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 8), bubbleMat);
            b.position.set(Math.sin(a) * r, y, Math.cos(a) * r); b.renderOrder = 8; cup.add(b);
          }
          for (let r = 0; r < 3; r++) for (let k = 0; k < 6 + r * 6; k++) {
            const a = k / (6 + r * 6) * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 8), bubbleMat);
            b.position.set(Math.cos(a) * r * 0.14, CH + 0.075, Math.sin(a) * r * 0.14); b.scale.y = 0.6; b.renderOrder = 8; cup.add(b);
          }
        }
      }
      // 따라 낸 물을 받는 시험관과 받침
      const stand = new THREE.Mesh(roundedBoxGeometry(0.34, 0.09, 0.3, 0.035), mat(0x2f3b55, { roughness: 0.4 }));
      stand.position.set(0, 0.045, 0.94); stand.castShadow = true; unit.add(stand);
      const tube = testTube({ h: 0.76, r: 0.14, level: 0, tint: 0x2f8fe6, opacity: 0.8 }); tube.position.set(0, 0.09, 0.94); unit.add(tube);
      const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 10), water); unit.add(stream);
      const tag = label(NAMES[i], { size: 0.17 }); tag.position.set(x, i % 2 ? 1.36 : 1.14, -0.1); g.add(tag);
      return { pivot, cup, ice, pool, tube, stream, mark, lip };
    });

    g.userData.set = (state, t, { running, ran }) => {
      const now = ran ? DUR : running ? t : 0;
      const melt = smooth(0.3, 3.2, now);
      const tip = smooth(3.4, 4.0, now) * (1 - smooth(5.0, 5.5, now));
      const pour = smooth(3.9, 5.0, now);
      swDraw(`${Math.round(minutes * melt)}분`);
      cups.forEach((c, i) => {
        const amount = rel[i] * melt;
        c.ice.setMelt(amount * 0.9);
        const inCup = 0.23 * amount * (1 - pour);
        c.pool.visible = inCup > 0.004;
        c.pool.scale.set(rAt(0.05 + inCup / 2) - 0.03, Math.max(0.001, inCup), rAt(0.05 + inCup / 2) - 0.03);
        c.pool.position.y = 0.046 + inCup / 2;
        c.tube.setLevel(c.tube.floor + 0.62 * rel[i] * pour);
        // 컵을 앞으로 기울여 시험관에 따라요
        c.pivot.rotation.x = tip * 1.35;
        c.pivot.position.set(0, CH + tip * 0.46, R1 + tip * 0.42);
        const flowing = running && pour > 0.01 && pour < 0.99;
        c.stream.visible = flowing;
        if (flowing) {
          const yTop = CH + 0.46, yBot = 0.12 + 0.62 * rel[i] * pour;
          c.stream.scale.y = yTop - yBot; c.stream.position.set(0, (yTop + yBot) / 2, 0.94);
        }
        c.mark.visible = i === state.c;
      });
    };
    return g;
  };
  return {
    aria: '감싼 재료만 다른 얼음 컵 네 개가 놓인 3D. 시간이 지난 뒤 녹은 물을 따라 내어 높이를 견줘요.',
    controls: [{ key: 'c', label: '적어 볼 컵', options: NAMES.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 0.86, frame: [[-2.0, 0, -0.45], [2.0, 1.35, 1.4]] } },
    readouts: [['w', '감싼 재료'], ['h', '따라 낸 물']],
    read: (s) => ({ w: NAMES[s.c], h: RANK[rank[s.c]] }),
    live: (s, t) => ({ w: NAMES[s.c], h: t < 3.4 ? '녹는 중' : '따라 내는 중' }),
    runLabel: `${minutes}분 두었다가 녹은 물 따라 내기`,
    duration: () => DUR,
    columns: ['감싼 재료', '따라 낸 물'],
    freeCells: [0, 1],
    row: (s) => ({ id: s.c, order: s.c, cells: [NAMES[s.c], RANK[rank[s.c]]] }),
    after: (rows) => (rows.length < NAMES.length ? '<p class="lab-empty">네 컵을 모두 적으면 교재의 결과 그래프가 나와요.</p>'
      : `<figure style="margin:8px 0 0;max-width:420px">${figure.replace('<svg ', '<svg style="width:100%;height:auto" ')}<figcaption>${Q.resultCap}</figcaption></figure>`),
    tips: {
      ready: (s) => `얼음 네 개를 같은 때에 컵에 넣었어요. 「${NAMES[s.c]}」 컵의 녹은 물은 많을까요, 적을까요?`,
      running: () => '시간이 지나요. 얼음 크기를 보고, 따라 낸 물의 높이를 견줘요.',
      done: () => '노란 받침 위 컵의 결과를 「표에 적기」로 남겨요.',
    },
    autoList: NAMES.map((_, i) => ({ c: i })),
    autoEnd: '네 컵을 모두 적었어요. 물이 가장 적게 나온 컵은 무엇으로 감쌌는지 살펴봐요.',
    note: `${minutes}분을 몇 초로 빠르게 보여 줘요. 감싸개 앞쪽은 얼음이 보이게 창을 냈어요.`,
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
