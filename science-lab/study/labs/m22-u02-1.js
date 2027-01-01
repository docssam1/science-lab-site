// 중2 동물과 에너지 · 탐구 1 — 식품에 검출 시약 네 가지를 넣어 색 변화로 영양소 알아내기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.6;
const TX = [-0.93, -0.31, 0.31, 0.93];
// 식품의 처음 색
const FOOD = { 미음: [0xf1eee0, 0.75], 양파즙: [0xe9dfa0, 0.5], '달걀흰자 푼 물': [0xf0eed2, 0.4], '식용유 섞은 물': [0xe6e9c6, 0.34] };
// 시약 색, 변화가 없을 때의 색, 변했을 때의 색 (아이오딘 · 베네딕트 · 뷰렛 · 수단 Ⅲ)
const REAGENT = [0xa8641a, 0x2d8de0, 0x8fc6f0, 0xd8242c];
const KEEP = [0xc78a22, 0x2d8de0, 0x9ccdf2, 0xf2d6c8];
const CHANGE = [0x1d1a70, 0xd9541a, 0x7b34ad, 0xf2d6c8];

export function spec(Q) {
  const names = Q.table.head.slice(1), R = Q.table.rows;
  const pos = (i, k) => R[i][k + 1] === '+';

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, testTube, beaker, hotPlate, dropper, woodTexture }) => {
    const g = new THREE.Group();
    g.add(labTable(5.1, 2.0));
    const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.5 });
    const card = (text, w, h) => {
      const cv = document.createElement('canvas'); cv.width = 380; cv.height = Math.round(380 * h / w);
      const c = cv.getContext('2d');
      c.fillStyle = '#fdfdf8'; c.fillRect(0, 0, cv.width, cv.height); c.strokeStyle = '#2f3b55'; c.lineWidth = 8; c.strokeRect(4, 4, cv.width - 8, cv.height - 8);
      const font = (px) => `800 ${px}px "Pretendard Variable", Pretendard, sans-serif`;
      let f = cv.height * 0.56; c.font = font(f);
      const tw = c.measureText(text).width; if (tw > cv.width * 0.9) { f *= (cv.width * 0.9) / tw; c.font = font(f); }
      c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cv.width / 2, cv.height / 2 + 2);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
    };

    // 시험관대: 받침, 윗판, 흰 뒤판
    const base = new THREE.Mesh(roundedBoxGeometry(2.55, 0.12, 0.56, 0.035), wood); base.position.set(0, 0.06, 0); base.castShadow = true; g.add(base);
    const back = new THREE.Mesh(roundedBoxGeometry(2.55, 1.05, 0.06, 0.02), glossMat(0xf7f8fb, { roughness: 0.6 })); back.position.set(0, 0.62, -0.25); back.castShadow = true; g.add(back);
    for (const x of TX) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.016, 10, 40), wood); ring.rotation.x = Math.PI / 2; ring.position.set(x, 0.13, 0); g.add(ring); }
    const tubes = names.map((name, k) => {
      const t = new THREE.Group(); g.add(t);
      const tube = testTube({ h: 1.3, r: 0.18, level: 0.55, tint: 0xf1eee0, opacity: 0.6 }); t.add(tube);
      const oil = new THREE.Mesh(new THREE.CylinderGeometry(0.153, 0.153, 0.16, 32), new THREE.MeshPhysicalMaterial({ color: 0xe8451e, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.94 }));
      oil.renderOrder = 3; oil.visible = false; t.add(oil);
      const specks = Array.from({ length: 16 }, (_, n) => { const s = new THREE.Mesh(new THREE.SphereGeometry(n % 3 ? 0.014 : 0.022, 8, 6), glossMat(0xb3121f)); s.renderOrder = 4; s.visible = false; t.add(s); return s; });
      const c = card(name, 0.57, 0.2); c.position.set(TX[k], 0.075, 0.3); g.add(c);
      return { t, tube, oil, specks };
    });
    // 스포이트: 시약마다 하나
    const drops = names.map((_, k) => {
      const d = dropper({ tint: REAGENT[k], level: 0.7 }); d.scale.setScalar(0.95); d.position.set(TX[k], 1.55, 0); g.add(d);
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.038, 14, 10), glossMat(REAGENT[k])); drop.scale.y = 1.35; drop.visible = false; g.add(drop);
      return { d, drop };
    });

    // 식품이 담긴 비커
    const cup = beaker({ r: 0.34, h: 0.78, level: 0.45, tint: 0xf1eee0, opacity: 0.6 }); cup.position.set(-1.92, 0, 0.05); g.add(cup);
    const foodCards = R.map((r) => { const c = card(r[0], 0.86, 0.2); c.position.set(-1.92, 0.11, 0.58); c.rotation.x = -0.35; g.add(c); return c; });

    // 물중탕: 가열 장치와 비커
    const plate = hotPlate({ on: false }); plate.position.set(2.08, 0, 0); plate.scale.setScalar(0.88); g.add(plate);
    const bathY = 0.322 * 0.88;
    const bath = beaker({ r: 0.44, h: 0.82, level: 0.62, tint: 0x9fd0ee, opacity: 0.34 }); bath.position.set(2.08, bathY, 0); g.add(bath);
    const bathCard = card('물중탕', 0.6, 0.18); bathCard.position.set(2.08, 0.15, 0.58); bathCard.rotation.x = -0.3; g.add(bathCard);
    const boils = Array.from({ length: 14 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xcfe8ff, emissiveIntensity: 0.4, transparent: true, opacity: 0.85 })); b.visible = false; g.add(b); return b; });

    const a = new THREE.Color(), b = new THREE.Color();
    g.userData.set = (state, t, { running, ran }) => {
      const i = state.f, p = ran ? DUR : running ? t : 0;
      const [fc, fo] = FOOD[R[i][0]];
      foodCards.forEach((c, k) => { c.visible = k === i; });
      cup.setTint(fc, fo);
      // 베네딕트 시험관은 물중탕에 갔다가 돌아온다
      const go = smooth(1.7, 2.5, p), ret = smooth(4.4, 5.3, p);
      const inBath = go * (1 - ret);
      plate.setOn(p > 1.7 && p < 4.5);
      tubes.forEach((T, k) => {
        const add = smooth(0.4, 1.5, p);
        const react = k === 1 ? smooth(2.8, 4.2, p) : smooth(1.6, 3.4, p);
        const result = pos(i, k) ? CHANGE[k] : KEEP[k];
        const mix = a.set(fc).lerp(b.set(REAGENT[k]), add * (k === 3 ? 0.14 : 0.75));
        mix.lerp(b.set(result), react * (k === 3 ? 0.4 : 1));
        const full = k === 3 ? 0.55 : pos(i, k) ? 0.95 : 0.8;
        T.tube.setTint(mix.getHex(), fo + (Math.max(fo, full) - fo) * Math.max(add * 0.7, react));
        const level = 0.55 + add * 0.2;
        T.tube.setLevel(level);
        // 수단 Ⅲ: 기름이 있으면 위층이 주황빛 붉은색, 없으면 붉은 알갱이만 가라앉는다
        T.oil.visible = k === 3 && pos(i, k) && react > 0.01;
        T.oil.scale.y = Math.max(0.01, react); T.oil.position.y = level - 0.08 * react - 0.004;
        T.specks.forEach((s, n) => {
          s.visible = k === 3 && add > 0.5 && !(pos(i, k) && react > 0.5);
          const y = level - 0.04 - (pos(i, k) ? 0 : react * (level - 0.18)) * (0.6 + (n % 5) * 0.08) - (n % 4) * 0.035;
          s.position.set(Math.sin(n * 2.3) * 0.11, Math.max(0.12, y), Math.cos(n * 3.1) * 0.1);
        });
        let x = TX[k], y = 0.08, z = 0;
        if (k === 1) {
          const lift = Math.sin(Math.PI * go) * 0.9 + Math.sin(Math.PI * ret) * 0.9;
          x = TX[k] + (2.08 - TX[k]) * inBath; y = 0.08 + lift * 0.7 + inBath * (bathY + 0.06 - 0.08);
          // 다른 시험관 앞으로 돌아서 간다
          z = (Math.sin(Math.PI * go) + Math.sin(Math.PI * ret)) * 0.55;
        }
        T.t.position.set(x, y, z);
      });
      drops.forEach((D, k) => {
        const down = smooth(0.1, 0.45, p) * (1 - smooth(1.4, 1.75, p));
        D.d.position.y = 1.62 - down * 0.2;
        D.d.setLevel(0.7 - smooth(0.4, 1.4, p) * 0.5);
        D.d.setSqueeze(running && p > 0.45 && p < 1.35 ? (Math.sin(p * 16) + 1) / 2 : 0);
        const u = (p - 0.45) * 2.6;
        D.drop.visible = running && p > 0.45 && p < 1.45;
        D.drop.position.set(TX[k], 1.38 - (u % 1) * 0.65, 0);
      });
      boils.forEach((s, n) => {
        s.visible = running && p > 2.3 && p < 4.4;
        if (!s.visible) return;
        const u = (p * 1.4 + n * 0.137) % 1;
        s.position.set(2.08 + Math.sin(n * 2.2) * 0.3, bathY + 0.06 + u * 0.52, Math.cos(n * 1.7) * 0.28);
      });
    };
    return g;
  };
  return {
    aria: '식품을 나눠 담은 시험관 네 개에 검출 시약을 넣는 3D. 베네딕트 용액을 넣은 시험관은 물중탕으로 가열해요.',
    controls: [{ key: 'f', label: '식품', options: R.map((r, i) => [i, r[0]]) }],
    initial: { f: 0 },
    scene: { build, view: { theta: 0.03, phi: 1.2, frame: [[-2.35, 0, -0.4], [2.55, 2.15, 0.7]] } },
    readouts: names.map((n, k) => [`r${k}`, n]),
    read: (s) => Object.fromEntries(names.map((_, k) => [`r${k}`, R[s.f][k + 1]])),
    live: () => Object.fromEntries(names.map((_, k) => [`r${k}`, '?'])),
    runLabel: '시약 넣고 가열하기',
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.f, order: s.f, cells: R[s.f] }),
    after: (rows) => (rows.length ? '<p class="st-lab-note">+는 색이 변한 것, −는 변하지 않은 것이에요.</p>' : ''),
    tips: {
      ready: (s) => `${R[s.f][0]}을 시험관 네 개에 담을 거예요. 어느 시험관의 색이 변할까요?`,
      running: () => '시약을 한 가지씩 넣어요. 베네딕트 용액 시험관은 물중탕으로 가열해요.',
      done: () => '네 시험관의 색을 견주고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ f: i })),
    autoEnd: '네 식품을 모두 적었어요. 식품마다 어느 시약에서 색이 변했는지 견줘 봐요.',
    note: '색이 바뀌는 시간은 짧게 줄여서 보여 줘요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
