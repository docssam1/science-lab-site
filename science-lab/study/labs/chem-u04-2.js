// 역동적인 화학 반응 · 탐구 2 — 포도당 표준 용액을 만들고 25.0 mL를 덜어 10배로 묽히기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const H = 1.5;
const MARK_Y = H * 0.78;
// 액체 높이: 0은 바닥, 1은 눈금선
const fillY = (k) => 0.045 + (MARK_Y - 0.045) * k;
const DUR = [6, 5];
const XA = -0.15, XB = 0.95, XK = -1.2;

export function spec(Q) {
  const head = Q.table.head, R = Q.table.rows;

  const build = ({ THREE, mat, glossMat, label, labTable, beaker, flask, pipette, thickGlass, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(3.8, 2.1));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const back = part(roundedBoxGeometry(3.5, 2.5, 0.05, 0.02), mat(0xe9eef8, { roughness: 0.95 }), -0.1, 1.25, -0.8);
    back.castShadow = false;

    const makeFlask = (x) => {
      const pivot = new THREE.Group(); pivot.position.set(x, H / 2, 0); g.add(pivot);
      const f = flask({ kind: 'volumetric', h: H, tint: 0x18a999, opacity: 0.5 }); f.position.y = -H / 2; pivot.add(f);
      // 소품에 달린 마개는 채우는 동안 빼 둔다
      f.children.forEach((m) => { if (m.isMesh && Math.abs(m.position.y - H - 0.035) < 0.001) m.visible = false; });
      const cap = new THREE.Group(); g.add(cap);
      part(new THREE.CylinderGeometry(0.1, 0.07, 0.16, 28), glossMat(0x2456c4), 0, 0, 0, cap);
      const done = part(new THREE.TorusGeometry(0.1, 0.014, 10, 40), mat(0xd23b30, { emissive: 0xd23b30, emissiveIntensity: 0.5 }), x, MARK_Y, 0);
      done.rotation.x = Math.PI / 2;
      return { pivot, f, cap, done, x };
    };
    const a = makeFlask(XA), b = makeFlask(XB);

    // 비커, 포도당 가루, 유리 막대
    const cup = new THREE.Group(); g.add(cup);
    const bk = beaker({ r: 0.34, h: 0.62, level: 0, tint: 0x18a999, opacity: 0.4 }); cup.add(bk);
    const powder = part(new THREE.SphereGeometry(0.2, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xffffff, { roughness: 0.95, emissive: 0x666666 }), 0, 0.04, 0, cup);
    const rod = part(new THREE.CylinderGeometry(0.022, 0.022, 1.0, 14), thickGlass(0xd8ecfa, 0.7), 0, 0, 0);

    const funnel = new THREE.Group(); g.add(funnel);
    const cone = part(new THREE.LatheGeometry([[0.045, 0], [0.05, 0.3], [0.26, 0.55], [0.28, 0.57]].map(([r, y]) => new THREE.Vector2(r, y)), 40), thickGlass(0xdcebf8, 0.38), 0, 0, 0, funnel);
    cone.material.side = THREE.DoubleSide; cone.renderOrder = 7;
    const rim = part(new THREE.TorusGeometry(0.275, 0.012, 10, 48), mat(0x8fb4dc, { roughness: 0.2 }), 0, 0.565, 0, funnel); rim.rotation.x = Math.PI / 2;

    const bottle = new THREE.Group(); g.add(bottle);
    part(new THREE.CylinderGeometry(0.2, 0.2, 0.55, 32), thickGlass(0xbfe0f7, 0.35), 0, 0.28, 0, bottle);
    part(new THREE.CylinderGeometry(0.18, 0.18, 0.38, 32), mat(0x9fd4f5, { opacity: 0.6 }), 0, 0.21, 0, bottle);
    part(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 24), glossMat(0xd23b30), 0, 0.59, 0, bottle);
    part(new THREE.CylinderGeometry(0.02, 0.02, 0.44, 10), glossMat(0xffffff), -0.17, 0.72, 0, bottle).rotation.z = 0.95;

    const pip = pipette({ tint: 0x18a999, h: 1.6 }); g.add(pip);
    const drops = Array.from({ length: 10 }, () => part(new THREE.SphereGeometry(0.024, 10, 8), mat(0x8fd0f5, { roughness: 0.1, emissive: 0x3f90d0, emissiveIntensity: 0.4 }), 0, 0, 0));
    // from에서 to로 떨어지는 물방울 줄
    const stream = (from, to, on, time) => drops.forEach((d, i) => {
      const u = (time * 2.2 + i / drops.length) % 1;
      d.visible = on;
      if (on) d.position.set(from.x + (to.x - from.x) * u, from.y + (to.y - from.y) * u * u, from.z + (to.z - from.z) * u);
    });

    const l0 = label(head[1], { size: 0.17 }); l0.position.set(XA, 0.12, 0.72); g.add(l0);
    const l1 = label(head[2], { size: 0.17 }); l1.position.set(XB, 0.12, 0.72); g.add(l1);
    const l2 = label('눈금선', { size: 0.15 }); l2.position.set(XA + 0.55, MARK_Y + 0.08, 0.1); g.add(l2);

    const bottleAt = (x, y, z, tilt) => { bottle.position.set(x, y, z); bottle.rotation.z = tilt; };

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, time = ran ? DUR[c] : running ? t : 0;
      const park = V(XK - 0.55, 0, -0.45);
      let levelA = 0, levelB = 0;
      pip.position.set(1.7, 0.08, -0.3); pip.setLevel(0); pip.visible = c === 1;
      cup.position.set(XK, 0, 0.1); cup.rotation.z = 0;
      bottleAt(park.x, park.y, park.z, 0);
      stream(park, park, false, 0);
      funnel.visible = c === 0;
      cup.visible = c === 0; rod.visible = c === 0;
      if (c === 0) {
        const wet = smooth(0.2, 1.1, time), melt = smooth(1.1, 2.2, time);
        const go = smooth(2.3, 3.0, time), tip = smooth(3.0, 3.4, time) * (1 - smooth(3.9, 4.2, time)), pour = smooth(3.1, 3.9, time), home = smooth(4.0, 4.5, time);
        const fill = smooth(4.5, 5.3, time);
        const over = V(XA - 0.5, 1.9, 0.05);
        cup.position.lerpVectors(V(XK, 0, 0.1), over, go * (1 - home));
        cup.rotation.z = -tip * 1.35;
        bk.setLevel(0.5 * wet * (1 - pour));
        powder.visible = melt < 0.98;
        powder.scale.set(1 - melt * 0.4, Math.max(0.02, 0.55 * (1 - melt)), 1 - melt * 0.4);
        const stir = smooth(1.0, 1.25, time) * (1 - smooth(2.1, 2.3, time));
        const ang = time * 11;
        rod.position.set(XK + Math.cos(ang) * 0.14 * stir, 0.58, 0.1 + Math.sin(ang) * 0.14 * stir);
        rod.rotation.set(0, 0, stir > 0 ? -0.22 : Math.PI / 2);
        if (stir <= 0) rod.position.set(XK, 0.03, 0.62);
        const lift = smooth(4.2, 4.6, time);
        funnel.position.set(XA, H - 0.16 + lift * 0.6, 0);
        funnel.visible = lift < 0.99;
        levelA = pour > 0 ? fillY(0.5 * pour + 0.5 * fill) : 0;
        if (time > 0.2 && time < 1.1) {
          bottleAt(XK + 0.62, 0.62, 0.1, 0.65);
          stream(V(XK + 0.22, 1.22, 0.1), V(XK, 0.2, 0.1), true, time);
        } else if (time >= 3.1 && time < 3.9) {
          stream(V(XA - 0.16, 1.98, 0.05), V(XA, 1.45, 0), true, time);
        } else if (time >= 4.5 && time < 5.3) {
          bottleAt(XA + 0.65, 1.35, 0, 0.65);
          stream(V(XA + 0.22, 1.98, 0), V(XA, levelA + 0.03, 0), true, time);
        }
      } else {
        const into = smooth(0.1, 0.6, time), draw = smooth(0.7, 1.4, time), up = smooth(1.4, 1.8, time);
        const over = smooth(1.8, 2.3, time), down = smooth(2.3, 2.6, time), give = smooth(2.6, 3.2, time), away = smooth(3.25, 3.6, time);
        const fill = smooth(3.5, 4.3, time);
        if (running || ran) {
          const px = XA + (XB - XA) * over + (1.7 - XB) * away;
          const py = 1.75 - 0.9 * into + 0.9 * up - 0.75 * down + 0.75 * smooth(3.2, 3.45, time) - 1.67 * away;
          pip.position.set(px, py, -0.3 * away);
          pip.setLevel(0.75 * (draw - give));
        }
        levelA = fillY(1 - 0.12 * draw);
        levelB = give > 0 ? fillY(0.22 * give + 0.78 * fill) : 0;
        if (time >= 3.5 && time < 4.3) {
          bottleAt(XB + 0.65, 1.35, 0, 0.65);
          stream(V(XB + 0.22, 1.98, 0), V(XB, levelB + 0.03, 0), true, time);
        }
      }
      a.f.setLevel(levelA); b.f.setLevel(levelB);
      a.f.setTint(0x0f9d8a, 0.78); b.f.setTint(0x8fe0d4, 0.34);
      // 눈금선까지 채운 뒤 마개를 막고 흔들어 섞는다
      [a, b].forEach((k, i) => {
        const made = c === 1 && i === 0;
        const start = c === 0 ? 5.3 : 4.35;
        const mine = i === c;
        const seat = made ? 1 : mine ? smooth(start, start + 0.2, time) : 0;
        const rock = mine && (running && time > start + 0.2) ? Math.sin((time - start - 0.2) * 12) * 0.38 * (1 - smooth(DUR[c] - 0.15, DUR[c], time)) : 0;
        k.pivot.rotation.z = rock;
        k.cap.visible = seat > 0;
        const y = H / 2 + 0.06;
        k.cap.position.set(k.x - Math.sin(rock) * y, H / 2 + Math.cos(rock) * y + (1 - seat) * 0.4, 0);
        k.cap.rotation.z = rock;
        k.done.visible = !rock && (made || (mine && (ran || time > start - 0.05)));
      });
    };
    return g;
  };

  return {
    aria: '비커에서 포도당을 녹여 부피 플라스크에 옮기고, 25.0 mL를 덜어 다른 부피 플라스크에서 묽히는 3D.',
    controls: [{ key: 'c', label: head[0], options: [[0, head[1]], [1, head[2]]] }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.06, phi: 1.24, frame: [[-1.95, 0, -0.5], [1.7, 2.45, 0.8]] } },
    readouts: [['n', R[0][0]], ['v', R[1][0]], ['m', R[2][0]]],
    read: (s) => ({ n: R[0][s.c + 1], v: R[1][s.c + 1], m: R[2][s.c + 1] }),
    live: () => ({ n: '?', v: '?', m: '?' }),
    runLabel: (s) => (s.c ? '25.0 mL 덜어 묽히기' : '표준 용액 만들기'),
    duration: (s) => DUR[s.c],
    columns: [head[0], R[0][0], R[1][0], R[2][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [head[s.c + 1], R[0][s.c + 1], R[1][s.c + 1], R[2][s.c + 1]] }),
    tips: {
      ready: (s) => (s.c ? '처음 만든 용액 25.0 mL를 250 mL로 묽히면 몰 농도는 얼마가 될까요?' : '0.100 M 포도당 수용액 250 mL에는 포도당이 몇 mol 들어 있을까요?'),
      running: (s) => (s.c ? '피펫으로 덜어 옮긴 뒤 눈금선까지 증류수를 채워요.' : '녹인 용액과 씻은 물까지 옮기고 눈금선에 맞춰요.'),
      done: () => '몰수, 부피, 몰 농도를 「표에 적기」로 남겨요.',
    },
    autoList: [{ c: 0 }, { c: 1 }],
    autoEnd: '두 용액을 모두 적었어요. 몰수와 몰 농도가 각각 몇 분의 일이 되었는지 견줘 봐요.',
    note: '두 용액은 실제로는 무색이에요. 농도 차이가 보이도록 색을 칠했어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
