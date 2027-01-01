// 화학 평형 · 탐구 4 — 농도·온도·압력을 바꾸며 평형이 어느 쪽으로 이동하는지 색으로 확인하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 4.6;
const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const plain = (v) => String(v).replace(/_\{(\d+)\}/g, (_, d) => [...d].map((c) => SUB[Number(c)]).join(''))
  .replace(/\^\{(\d*)([+−-]?)\}/g, (_, d, s) => [...d].map((c) => SUP[Number(c)]).join('') + (s === '+' ? '⁺' : s ? '⁻' : ''));
// 조작마다 쓰는 장치: 0 질산 철, 1 인산 수소 이온, 2 뜨거운 물, 3 주사기
const BEFORE = [0xd8360a, 0xd8360a, 0x9c4e0a, 0xf5b800];
const AFTER = [0x520000, 0xf5c98a, 0x2e1000, 0x5aa800];
const OP0 = [0.82, 0.82, 0.55, 0.8];
const OP1 = [0.96, 0.28, 0.95, 0.82];

export function spec(Q) {
  const head = Q.table.head, R = Q.table.rows;
  const names = R.map((r) => plain(r[0]));

  const build = ({ THREE, mat, label, labTable, testTube, dropper, beaker, thickGlass, roundedBoxGeometry, woodTexture }) => {
    const g = new THREE.Group();
    g.add(labTable(3.4, 1.8));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const card = part(roundedBoxGeometry(2.9, 2.3, 0.05, 0.02), mat(0xffffff, { roughness: 0.92, emissive: 0x404040 }), 0, 1.15, -0.55, g);
    card.castShadow = false;
    const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.55 });
    const chrome = mat(0xcfd6e2, { metalness: 0.85, roughness: 0.22 });
    const dark = mat(0x2f3b55, { roughness: 0.4, metalness: 0.4 });
    const block = (x) => { part(roundedBoxGeometry(0.55, 0.2, 0.5, 0.04), wood, x, 0.1, 0, g); };
    const XA = -0.72, XB = 0.52;

    // 시험관(조작 0·1)
    const tubes = new THREE.Group(); g.add(tubes);
    const ta = testTube({ h: 1.3, r: 0.17 }), tb = testTube({ h: 1.3, r: 0.17 });
    // 시험관 속 용액은 색이 또렷하게 따로 만든다
    const juice = (tube) => {
      const m = new THREE.MeshStandardMaterial({ color: BEFORE[0], transparent: true, opacity: OP0[0], roughness: 0.15, depthWrite: false, emissive: BEFORE[0], emissiveIntensity: 0.25 });
      part(new THREE.CylinderGeometry(0.152, 0.152, 0.65, 40, 1, true), m, 0, 0.495, 0, tube).renderOrder = 3;
      part(new THREE.SphereGeometry(0.152, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m, 0, 0.17, 0, tube).renderOrder = 3;
      part(new THREE.CircleGeometry(0.152, 40), m, 0, 0.82, 0, tube).rotation.x = -Math.PI / 2;
      return (c, op) => { m.color.set(c); m.emissive.set(c); m.opacity = op; };
    };
    const ja = juice(ta), jb = juice(tb);
    ta.position.set(XA, 0.14, 0); tb.position.set(XB, 0.14, 0); tubes.add(ta, tb);
    const dr = dropper({ tint: 0xf4d86a, level: 0.8 }); dr.scale.setScalar(1.35); tubes.add(dr);
    const dr2 = dropper({ tint: 0xd8ecfa, level: 0.8 }); dr2.scale.setScalar(1.35); tubes.add(dr2);
    const drops = Array.from({ length: 5 }, () => part(new THREE.SphereGeometry(0.034, 12, 10), mat(0xf4d86a, { roughness: 0.15 }), 0, 0, 0, tubes));

    // 밀봉관(조작 2)
    const sealed = new THREE.Group(); g.add(sealed);
    const gasMats = [];
    const ampoule = () => {
      const a = new THREE.Group();
      const shell = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.78, 8, 32), thickGlass(0xeaf4f8, 0.14));
      shell.position.y = 0.58; shell.renderOrder = 6; a.add(shell);
      const gm = new THREE.MeshStandardMaterial({ color: BEFORE[2], transparent: true, opacity: OP0[2], roughness: 0.5, depthWrite: false, emissive: BEFORE[2], emissiveIntensity: 0.25 });
      const gas = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.76, 8, 32), gm);
      gas.position.y = 0.58; gas.renderOrder = 3; a.add(gas); gasMats.push(gm);
      part(new THREE.ConeGeometry(0.06, 0.16, 16), thickGlass(0xeaf4f8, 0.35), 0, 1.24, 0, a);
      return a;
    };
    const na = ampoule(), nb = ampoule(); sealed.add(na, nb);
    na.position.set(XA, 0.2, 0);
    const bath = beaker({ r: 0.46, h: 0.82, level: 0.6, tint: 0x9fd4f5, opacity: 0.25 }); bath.position.set(XB, 0, 0); sealed.add(bath);
    const steam = Array.from({ length: 12 }, () => {
      const m = part(new THREE.SphereGeometry(0.07, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xc9d6ea, emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0, sealed);
      m.userData.noFrame = true; return m;
    });
    const tongs = part(roundedBoxGeometry(0.62, 0.05, 0.08, 0.02), dark, 0, 0, 0, sealed);

    // 세운 주사기(조작 3). 아래 끝을 마개로 막았다
    const syringes = new THREE.Group(); g.add(syringes);
    const syringe = (x) => {
      const s = new THREE.Group(); s.position.x = x; syringes.add(s);
      part(roundedBoxGeometry(0.6, 0.09, 0.42, 0.03), dark, 0, 0.045, 0, s);
      part(new THREE.CylinderGeometry(0.03, 0.03, 1.45, 16), chrome, -0.3, 0.8, -0.12, s);
      part(roundedBoxGeometry(0.34, 0.08, 0.09, 0.02), dark, -0.16, 1.5, -0.12, s);
      const clampRing = part(new THREE.TorusGeometry(0.2, 0.028, 10, 40), dark, 0, 1.5, 0, s); clampRing.rotation.x = Math.PI / 2;
      part(new THREE.CylinderGeometry(0.07, 0.07, 0.07, 24), mat(0x262a33, { roughness: 0.8 }), 0, 0.125, 0, s);
      part(new THREE.CylinderGeometry(0.045, 0.06, 0.1, 24), thickGlass(0xeaf4f8, 0.35), 0, 0.2, 0, s);
      const barrel = part(new THREE.CylinderGeometry(0.18, 0.18, 1.35, 48, 1, true), thickGlass(0xe8f3f8, 0.16), 0, 0.92, 0, s); barrel.renderOrder = 6;
      const ring = part(new THREE.TorusGeometry(0.18, 0.018, 10, 40), chrome, 0, 1.6, 0, s); ring.rotation.x = Math.PI / 2;
      for (let i = 0; i < 9; i++) part(new THREE.BoxGeometry(i % 2 ? 0.06 : 0.11, 0.008, 0.005), dark, 0, 0.4 + i * 0.13, 0.181, s);
      const liquid = testTubeLiquid(s);
      const seal = part(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 40), mat(0x262a33, { roughness: 0.8 }), 0, 0, 0, s);
      const rod = part(new THREE.CylinderGeometry(0.04, 0.04, 1, 16), mat(0x2456c4, { roughness: 0.35 }), 0, 0, 0, s);
      const push = part(new THREE.CylinderGeometry(0.17, 0.17, 0.07, 40), mat(0x2456c4, { roughness: 0.35 }), 0, 0, 0, s);
      s.pull = (y) => { seal.position.y = y; rod.position.y = y + 0.45; rod.scale.y = 0.85; push.position.y = y + 0.9; };
      s.liquid = liquid;
      return s;
    };
    function testTubeLiquid(s) {
      const m = new THREE.MeshStandardMaterial({ color: BEFORE[3], transparent: true, opacity: 0.8, roughness: 0.15, depthWrite: false, emissive: BEFORE[3], emissiveIntensity: 0.2 });
      const body = part(new THREE.CylinderGeometry(0.16, 0.16, 0.56, 48), m, 0, 0.53, 0, s);
      body.renderOrder = 3; return m;
    }
    const sa = syringe(XA), sb = syringe(XB);
    const bubbles = Array.from({ length: 40 }, () => part(new THREE.SphereGeometry(0.03, 10, 8), mat(0xffffff, { roughness: 0.1, emissive: 0xcfe4ff, emissiveIntensity: 0.7 }), 0, 0, 0, syringes));

    const l0 = label('비교용', { size: 0.17 }); l0.position.set(XA, 1.9, 0); g.add(l0);
    const l1 = label('바꾸는 쪽', { size: 0.17 }); l1.position.set(XB + 0.62, 0.5, 0.35); g.add(l1);
    const adds = [label('Fe(NO₃)₃ 용액', { size: 0.17 }), label('Na₂HPO₄ 용액', { size: 0.17 }), label('뜨거운 물', { size: 0.17 }), label('탄산수 + BTB', { size: 0.17 })];
    adds.forEach((s, i) => { s.position.set(i === 2 ? XB + 0.75 : XB + 0.7, i === 2 ? 0.3 : i === 3 ? 1.85 : 2.0, 0.3); g.add(s); });

    const mix = new THREE.Color();
    const tone = (i, k) => mix.set(BEFORE[i]).lerp(new THREE.Color(AFTER[i]), k).getHex();

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, time = ran ? DUR : running ? t : 0;
      tubes.visible = c < 2; sealed.visible = c === 2; syringes.visible = c === 3;
      adds.forEach((s, i) => { s.visible = i === c; });
      if (c < 2) {
        // 스포이트를 옮겨 와 방울을 떨어뜨리면 색이 바뀐다
        const move = smooth(0.2, 1.2, time), back = smooth(3.4, 4.3, time);
        const k = smooth(1.7, 3.5, time);
        ja(BEFORE[c], OP0[c]);
        jb(tone(c, k), OP0[c] + (OP1[c] - OP0[c]) * k);
        dr.visible = c === 0; dr2.visible = c === 1;
        const d = c ? dr2 : dr;
        const home = V(1.25, 0.9, 0.2), over = V(XB, 1.6, 0);
        d.position.lerpVectors(home, over, move * (1 - back));
        d.position.y += Math.sin(move * (1 - back) * Math.PI) * 0.35;
        d.setSqueeze(time > 1.3 && time < 3.3 ? 0.5 + 0.5 * Math.sin(time * 12) : 0);
        d.setLevel(0.8 - 0.6 * smooth(1.3, 3.3, time));
        drops.forEach((m, j) => {
          const u = (time - 1.35 - j * 0.36) / 0.34;
          m.visible = u > 0 && u < 1;
          m.material.color.set(c ? 0xbfe0fa : 0xf4c430);
          m.position.set(XB, 1.58 - u * u * 0.6, 0);
        });
      } else if (c === 2) {
        const down = smooth(0.5, 1.6, time), k = smooth(1.5, 3.9, time);
        const start = V(XB, 1.15, 0), end = V(XB, 0.12, 0);
        nb.position.lerpVectors(start, end, down);
        tongs.position.set(XB + 0.34, nb.position.y + 1.08, 0);
        gasMats[0].color.set(BEFORE[2]); gasMats[0].opacity = OP0[2];
        gasMats[1].color.set(tone(2, k)); gasMats[1].emissive.set(tone(2, k)); gasMats[1].opacity = OP0[2] + (OP1[2] - OP0[2]) * k;
        bath.setTint(0x9fd4f5, 0.25);
        steam.forEach((m, j) => {
          const u = (time * 0.55 + j * 0.19) % 1, a = j * 2.4;
          m.position.set(XB + Math.cos(a) * 0.3 * (0.6 + u * 0.4), 0.72 + u * 0.75, Math.sin(a) * 0.3);
          m.scale.setScalar(0.5 + u);
          m.material.opacity = 0.35 * (1 - u);
        });
      } else {
        const pull = smooth(0.6, 2.2, time), k = smooth(1.4, 3.8, time);
        sa.pull(0.87); sb.pull(0.87 + 0.5 * pull);
        sa.liquid.color.set(BEFORE[3]); sa.liquid.emissive.set(BEFORE[3]);
        sb.liquid.color.set(tone(3, k)); sb.liquid.emissive.set(tone(3, k));
        const fizz = (running && time > 1.0) || ran ? 1 : 0;
        bubbles.forEach((m, j) => {
          const a = j * 2.399, r = Math.sqrt((j * 0.7548776) % 1) * 0.12, u = (time * (0.7 + (j % 4) * 0.12) + j * 0.137) % 1;
          m.visible = fizz > 0 && j < 40 * (ran ? 1 : smooth(1.0, 2.4, time));
          m.position.set(XB + Math.cos(a) * r, 0.28 + u * 0.52, Math.sin(a) * r);
          m.scale.setScalar(0.6 + u * 0.9);
        });
      }
    };
    return g;
  };

  return {
    aria: '농도를 바꾸는 시험관, 뜨거운 물에 담그는 밀봉관, 당기는 주사기에서 색이 바뀌는지 보는 3D.',
    controls: [{ key: 'c', label: head[0], options: names.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.1, phi: 1.3, frame: [[-1.25, 0, -0.35], [1.45, 2.3, 0.45]] } },
    readouts: [['o', head[0]], ['c', head[1]], ['d', head[2]]],
    read: (s) => ({ o: names[s.c], c: plain(R[s.c][1]), d: plain(R[s.c][2]) }),
    live: (s) => ({ o: names[s.c], c: '?', d: '?' }),
    runLabel: (s) => ['Fe(NO₃)₃ 넣기', 'Na₂HPO₄ 넣기', '뜨거운 물에 담그기', '피스톤 당기기'][s.c],
    duration: () => DUR,
    columns: [...head],
    freeCells: [0, 1, 2],
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c].map(plain) }),
    tips: {
      ready: (s) => [
        '붉은색 FeSCN²⁺ 용액에 Fe(NO₃)₃을 넣으면 색이 어떻게 될까요?',
        '붉은색 FeSCN²⁺ 용액에 Na₂HPO₄를 넣으면 색이 어떻게 될까요?',
        '갈색 NO₂ 밀봉관을 뜨거운 물에 담그면 색이 어떻게 될까요?',
        '탄산수가 든 주사기의 피스톤을 당기면 BTB의 색이 어떻게 될까요?',
      ][s.c],
      running: () => '색이 어떻게 바뀌는지 비교용과 견주며 봐요.',
      done: () => '색과 평형 이동 방향을 「표에 적기」로 남겨요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '네 가지를 모두 적었어요. 각각의 이동이 바꾼 것을 줄이는 쪽인지 따져 봐요.',
    note: '색은 잘 보이게 진하게 칠한 것이에요. 밀봉관은 선생님이 다뤄요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
