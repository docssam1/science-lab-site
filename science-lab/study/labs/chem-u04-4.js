// 역동적인 화학 반응 · 탐구 4 — 묽힌 식초를 0.100 M NaOH 표준 용액으로 적정하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 6;
// 뷰렛 눈금(mL)의 높이
const yOf = (ml) => 3.0 - ml * 0.058;
const PINK = 0xf2639f;

export function spec(Q) {
  const head = Q.table.head, R = Q.table.rows;
  const times = head.slice(1);
  const value = (r, c) => R[r][c + 1];

  const build = ({ THREE, mat, glossMat, label, labTable, flask, thickGlass, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(3.3, 1.9));
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const X = -0.35;
    const back = part(roundedBoxGeometry(1.5, 2.9, 0.05, 0.02), mat(0xffffff, { roughness: 0.95, emissive: 0x333333 }), X, 1.75, -0.6);
    back.castShadow = false;
    const dark = glossMat(0x2f3b55), chrome = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });

    // 스탠드와 뷰렛 집게
    part(roundedBoxGeometry(0.9, 0.08, 0.6, 0.03), dark, X - 0.75, 0.04, -0.2);
    part(new THREE.CylinderGeometry(0.035, 0.035, 3.1, 20), chrome, X - 0.75, 1.6, -0.25);
    for (const y of [1.7, 2.75]) {
      part(roundedBoxGeometry(0.72, 0.08, 0.08, 0.02), dark, X - 0.41, y, -0.2);
      const ring = part(new THREE.TorusGeometry(0.105, 0.028, 10, 40), dark, X, y, 0);
      ring.rotation.x = Math.PI / 2;
    }
    part(roundedBoxGeometry(0.08, 0.08, 0.2, 0.02), dark, X - 0.1, 1.7, -0.12);
    part(roundedBoxGeometry(0.08, 0.08, 0.2, 0.02), dark, X - 0.1, 2.75, -0.12);

    // 뷰렛: 유리관, 눈금, 꼭지, 끝
    const tube = part(new THREE.CylinderGeometry(0.085, 0.085, 1.82, 40, 1, true), thickGlass(0xe8f3f8, 0.22), X, 2.31, 0);
    tube.renderOrder = 6;
    part(new THREE.TorusGeometry(0.088, 0.012, 8, 40), chrome, X, 3.22, 0).rotation.x = Math.PI / 2;
    for (let i = 0; i <= 50; i++) part(new THREE.BoxGeometry(i % 10 === 0 ? 0.1 : i % 2 ? 0.035 : 0.06, 0.005, 0.004), dark, X, yOf(i / 2), 0.087).castShadow = false;
    const naoh = new THREE.MeshStandardMaterial({ color: 0x8cc8f2, transparent: true, opacity: 0.75, roughness: 0.1, depthWrite: false, emissive: 0x2a6fa8, emissiveIntensity: 0.25 });
    const column = part(new THREE.CylinderGeometry(0.07, 0.07, 1, 32), naoh, X, 2, 0);
    column.renderOrder = 3;
    const meniscus = part(new THREE.TorusGeometry(0.07, 0.012, 8, 32), mat(0x2456c4), X, 2, 0);
    meniscus.rotation.x = Math.PI / 2;
    part(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 24), thickGlass(0xdcebf8, 0.5), X, 1.33, 0);
    const cock = new THREE.Group(); cock.position.set(X, 1.33, 0.1); g.add(cock);
    part(new THREE.CylinderGeometry(0.05, 0.05, 0.09, 24), glossMat(0x2456c4), 0, 0, 0, cock).rotation.x = Math.PI / 2;
    part(roundedBoxGeometry(0.3, 0.07, 0.05, 0.02), glossMat(0x2456c4), 0, 0, 0.06, cock);
    part(new THREE.CylinderGeometry(0.035, 0.018, 0.2, 20), thickGlass(0xdcebf8, 0.6), X, 1.14, 0);

    // 흰 종이와 삼각 플라스크
    part(roundedBoxGeometry(1.15, 0.012, 0.95, 0.004), mat(0xffffff, { roughness: 0.95, emissive: 0x555555 }), X, 0.008, 0.05);
    const fl = flask({ kind: 'erlenmeyer', h: 1.0, level: 0.24, tint: 0xd8ecf8, opacity: 0.3 }); fl.position.set(X, 0.014, 0); g.add(fl);
    const drops = Array.from({ length: 4 }, () => part(new THREE.SphereGeometry(0.028, 12, 10), mat(0x8cc8f2, { roughness: 0.1, emissive: 0x3f8fd0, emissiveIntensity: 0.4 }), X, 1, 0));
    const blot = part(new THREE.SphereGeometry(0.1, 20, 14), new THREE.MeshStandardMaterial({ color: PINK, emissive: PINK, emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false }), X, 0.2, 0);
    blot.scale.y = 0.45; blot.renderOrder = 5;

    // 눈금을 크게 보여 주는 판
    const cv = document.createElement('canvas'); cv.width = 400; cv.height = 520;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    let shown = null;
    const draw = (ml) => {
      const key = ml.toFixed(3);
      if (key === shown) return;
      shown = key;
      const c = cv.getContext('2d'), py = (v) => 260 + (v - ml) * 400;
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 400, 520);
      // 액체는 눈금 아래쪽에 있고, 액면은 가운데가 오목하다
      c.fillStyle = '#bfe0fa';
      c.beginPath(); c.moveTo(40, 232); c.quadraticCurveTo(200, 316, 360, 232); c.lineTo(360, 520); c.lineTo(40, 520); c.closePath(); c.fill();
      c.strokeStyle = '#1668c8'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(40, 232); c.quadraticCurveTo(200, 316, 360, 232); c.stroke();
      c.strokeStyle = '#8fa6c4'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(40, 0); c.lineTo(40, 520); c.moveTo(360, 0); c.lineTo(360, 520); c.stroke();
      c.fillStyle = '#141b5d'; c.font = '800 46px "Pretendard Variable", Pretendard, sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'left';
      for (let i = Math.floor((ml - 0.8) * 10); i <= Math.ceil((ml + 0.8) * 10); i++) {
        if (i < 0) continue;
        const y = py(i / 10), major = i % 5 === 0;
        c.fillRect(40, y - (major ? 3 : 1.5), major ? 140 : 80, major ? 6 : 3);
        if (major) c.fillText((i / 10).toFixed(1), 196, y);
      }
      // 눈높이: 액면의 가장 낮은 곳
      c.strokeStyle = '#d23b30'; c.lineWidth = 4; c.setLineDash([14, 10]);
      c.beginPath(); c.moveTo(0, 274); c.lineTo(188, 274); c.moveTo(306, 274); c.lineTo(400, 274); c.stroke(); c.setLineDash([]);
      tex.needsUpdate = true;
    };
    // 점선(액면 가장 낮은 곳)이 읽는 값에 오도록 14px만큼 당겨 그린다
    const show = (ml) => draw(ml - 14 / 400);
    const card = new THREE.Group(); card.position.set(0.85, 2.0, 0.1); g.add(card);
    part(roundedBoxGeometry(1.02, 1.3, 0.06, 0.05), glossMat(0x2f3b55), 0, 0, -0.04, card);
    part(new THREE.PlaneGeometry(0.92, 1.196), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, 0.001, card);
    part(new THREE.CylinderGeometry(0.03, 0.03, 1.36, 16), chrome, 0.85, 0.7, 0.0);
    part(roundedBoxGeometry(0.5, 0.07, 0.36, 0.02), dark, 0.85, 0.035, 0.0);

    const l0 = label('NaOH 0.100 M', { size: 0.16 }); l0.position.set(X + 0.02, 3.42, 0); g.add(l0);
    const l1 = label('묽힌 식초 + 페놀프탈레인', { size: 0.16 }); l1.position.set(X, 0.12, 0.72); g.add(l1);
    const l2 = label('눈금 확대', { size: 0.16 }); l2.position.set(0.85, 2.82, 0.1); g.add(l2);

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, time = ran ? DUR : running ? t : 0;
      const from = Number(value(0, c)), to = Number(value(1, c));
      // 처음에는 빠르게, 끝점 가까이에서는 한 방울씩 넣는다
      const k = 0.88 * smooth(0.5, 3.4, time) + 0.12 * clamp((time - 3.4) / 1.8);
      const ml = from + (to - from) * k;
      const top = yOf(ml), bottom = 1.42;
      column.position.y = (top + bottom) / 2; column.scale.y = top - bottom;
      meniscus.position.y = top;
      show(ml);
      const open = running && time > 0.4 && time < 5.2;
      cock.rotation.z = open || (running && time <= 0.4) ? Math.PI / 2 * smooth(0.15, 0.4, time) : 0;
      const slow = time > 3.4;
      drops.forEach((d, i) => {
        const u = (time * (slow ? 1.6 : 3.4) + i / 4) % 1;
        d.visible = open && (!slow || i === 0);
        d.position.set(X, 1.03 - u * u * 0.78, 0);
      });
      const swirl = running && time > 0.5 && time < 5.6 ? 1 : 0;
      fl.position.set(X + Math.cos(time * 9) * 0.035 * swirl, 0.014, Math.sin(time * 9) * 0.035 * swirl);
      const level = 0.24 + 0.1 * k;
      fl.setLevel(level);
      const end = smooth(4.9, 5.3, time);
      fl.setTint(new THREE.Color(0xd8ecf8).lerp(new THREE.Color(PINK), end).getHex(), 0.3 + 0.3 * end);
      // 끝점 전에는 붉은색이 잠깐 생겼다가 흔들면 사라진다
      const flash = running && time > 2.2 && time < 4.9 ? Math.max(0, Math.sin((time - 2.2) * 5.5)) : 0;
      blot.position.set(fl.position.x, level - 0.03, fl.position.z);
      blot.material.opacity = flash * (0.35 + 0.4 * smooth(2.2, 4.9, time));
      blot.scale.setScalar(0.8 + 1.6 * flash * smooth(2.5, 4.9, time)); blot.scale.y *= 0.35;
    };
    return g;
  };

  return {
    aria: '뷰렛의 NaOH 표준 용액을 삼각 플라스크의 묽힌 식초에 넣으며 눈금과 색을 보는 3D.',
    controls: [{ key: 'c', label: head[0], options: times.map((n, i) => [i, `${n}회`]) }],
    initial: { c: 0 },
    shape: 'tall',
    scene: { build, view: { theta: 0.05, phi: 1.28, frame: [[-1.55, 0, -0.35], [1.4, 3.5, 0.6]] } },
    readouts: [['a', R[0][0]], ['b', R[1][0]], ['v', R[2][0]]],
    read: (s) => ({ a: value(0, s.c), b: value(1, s.c), v: value(2, s.c) }),
    live: (s) => ({ a: value(0, s.c), b: '?', v: '?' }),
    runLabel: () => '꼭지 열고 적정하기',
    duration: () => DUR,
    columns: [head[0], R[0][0], R[1][0], R[2][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [times[s.c], value(0, s.c), value(1, s.c), value(2, s.c)] }),
    tips: {
      ready: (s) => (s.c ? '같은 적정을 한 번 더 해요. 넣는 부피가 앞에서와 얼마나 비슷할까요?' : '점선에 맞춰 처음 눈금을 읽어 보세요. NaOH 수용액을 몇 mL 넣어야 색이 남을까요?'),
      running: () => '흔들면서 넣어요. 옅은 붉은색이 남는 순간을 봐요.',
      done: () => '나중 눈금에서 처음 눈금을 빼 보고 「표에 적기」로 남겨요.',
    },
    autoList: times.map((_, c) => ({ c })),
    autoEnd: '세 번을 모두 적었어요. 넣은 부피의 평균을 구해 식초의 몰 농도를 계산해 봐요.',
    note: '식초를 10배 묽힌 뒤 20.0 mL를 옮긴 상태에서 시작해요. 적정은 빠르게 줄여 보여 줘요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
