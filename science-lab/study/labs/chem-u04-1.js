// 역동적인 화학 반응 · 탐구 1 — 강산·강염기를 10배씩 묽히며 pH 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const X = [-1.14, -0.38, 0.38, 1.14];
const TINTS = [0xe4466e, 0x2f7de0];
const OPAC = [0.86, 0.62, 0.4, 0.24];
const FILL = 0.5;

export function spec(Q) {
  const head = Q.table.head, R = Q.table.rows, conc = head.slice(1);
  const kinds = ['염산', 'NaOH 수용액'];
  const DUR = (s) => (s.c ? 5 : 3);
  // 실행 시간 안에서 pH 미터가 값을 보여 주는 때
  const readAt = (s) => DUR(s) - 0.8;

  const build = ({ THREE, mat, label, labTable, beaker, pipette, wire, roundedBoxGeometry, glossMat, thickGlass }) => {
    const g = new THREE.Group();
    g.add(labTable(3.9, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const cups = X.map((x) => { const b = beaker({ r: 0.3, h: 0.72, level: FILL, opacity: 0.4 }); b.position.set(x, 0, 0.12); g.add(b); return b; });
    conc.forEach((c, i) => { const s = label(`${c} M`, { size: 0.16 }); s.position.set(X[i], 0.1, 0.72); g.add(s); });

    // pH 미터: 받침 위의 화면 상자와 선으로 이어진 전극
    const meter = new THREE.Group(); meter.position.set(0, 0, -0.78); g.add(meter);
    part(roundedBoxGeometry(0.16, 1.2, 0.16, 0.04), glossMat(0x2f3b55), 0, 0.6, 0, meter);
    part(roundedBoxGeometry(1.2, 0.62, 0.22, 0.08), glossMat(0xe4e9f2), 0, 1.5, 0, meter);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 224;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    let shown = null;
    const draw = (text) => {
      if (text === shown) return;
      shown = text;
      const c = cv.getContext('2d');
      c.fillStyle = '#c8ead6'; c.fillRect(0, 0, 512, 224);
      c.fillStyle = '#0d3b2a'; c.textBaseline = 'middle';
      c.font = '800 66px "Pretendard Variable", Pretendard, sans-serif'; c.textAlign = 'left'; c.fillText('pH', 28, 112);
      c.font = '800 130px "Pretendard Variable", Pretendard, sans-serif'; c.textAlign = 'center'; c.fillText(text, 300, 118);
      tex.needsUpdate = true;
    };
    draw('--.-');
    part(new THREE.PlaneGeometry(1.0, 0.44), new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.35, roughness: 0.6 }), 0, 1.5, 0.115, meter);

    const probe = new THREE.Group(); g.add(probe);
    part(new THREE.CylinderGeometry(0.052, 0.052, 0.56, 24), thickGlass(0xdcebf8, 0.5), 0, 0.34, 0, probe).renderOrder = 6;
    part(new THREE.SphereGeometry(0.07, 24, 18), thickGlass(0xd6f0e6, 0.6), 0, 0.07, 0, probe).renderOrder = 6;
    part(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 10), mat(0x8b96a8, { metalness: 0.8 }), 0, 0.3, 0, probe);
    part(new THREE.CylinderGeometry(0.085, 0.085, 0.24, 28), glossMat(0x262a33), 0, 0.72, 0, probe);
    const cable = wire([V(0, 1, 0), V(0.5, 1.2, 0), V(0.6, 1, -0.6)], 0x262a33, 0.014); g.add(cable);
    // 전극을 씻어 세워 두는 작은 컵
    const rest = beaker({ r: 0.2, h: 0.4, level: 0.22, tint: 0xbfe2fb, opacity: 0.3 }); rest.position.set(-1.75, 0, -0.32); g.add(rest);

    const pip = pipette({ h: 1.0 }); g.add(pip);
    const bottle = new THREE.Group(); g.add(bottle);
    part(new THREE.CylinderGeometry(0.19, 0.19, 0.5, 32), thickGlass(0xbfe0f7, 0.35), 0, 0.25, 0, bottle);
    part(new THREE.CylinderGeometry(0.17, 0.17, 0.34, 32), mat(0x9fd4f5, { opacity: 0.55 }), 0, 0.19, 0, bottle);
    part(new THREE.CylinderGeometry(0.09, 0.09, 0.09, 24), glossMat(0xd23b30), 0, 0.54, 0, bottle);
    part(new THREE.CylinderGeometry(0.018, 0.018, 0.36, 10), glossMat(0xffffff), -0.13, 0.66, 0, bottle).rotation.z = 0.85;
    const drops = Array.from({ length: 5 }, () => part(new THREE.SphereGeometry(0.026, 10, 8), mat(0x9fd4f5, { roughness: 0.1, emissive: 0x4f9fe0, emissiveIntensity: 0.4 }), 0, 0, 0));

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, r = state.r, total = DUR(state), time = ran ? total : running ? t : 0, tint = TINTS[r];
      // 앞 농도의 비커는 이미 만들어져 있고, 고른 비커는 실행하면서 만든다
      const take = c ? smooth(0.55, 1.1, time) : 0, give = c ? smooth(1.9, 2.5, time) : 0, water = c ? smooth(2.6, 3.4, time) : 0;
      cups.forEach((b, i) => {
        b.setTint(tint, OPAC[i]);
        let lv = i < c ? FILL : i === c ? (c ? 0.055 + 0.09 * give + (FILL - 0.145) * water : FILL) : 0.055;
        if (c && i === c - 1) lv = FILL - 0.08 * take;
        b.setLevel(lv);
      });
      pip.visible = c > 0 && time > 0.05 && time < 2.9;
      if (c) {
        const down = smooth(0.1, 0.55, time) * (1 - smooth(1.1, 1.5, time));
        const cross = smooth(1.2, 1.9, time);
        const y = 0.85 - 0.62 * down - 0.35 * smooth(1.75, 2.0, time) * (1 - smooth(2.55, 2.85, time));
        pip.position.set(X[c - 1] + (X[c] - X[c - 1]) * cross, y, 0.12);
        pip.setLevel(clamp(take - give) * 0.8);
      }
      bottle.position.set(X[c] + 0.52, c && time > 2.5 && time < 3.6 ? 0.62 : 0, c && time > 2.5 && time < 3.6 ? 0.12 : -0.5);
      bottle.rotation.z = c && time > 2.55 && time < 3.55 ? 0.35 : 0;
      bottle.visible = c > 0;
      drops.forEach((d, j) => {
        const u = (time * 2.4 + j * 0.2) % 1;
        d.visible = c > 0 && time > 2.6 && time < 3.4;
        d.position.set(X[c] + 0.2 - u * 0.16, 1.18 - u * u * 0.8, 0.12);
      });
      const start = c ? 3.1 : 0.25;
      const move = smooth(start, start + 1.0, time);
      const from = V(-1.75, 0.1, -0.32), to = V(X[c], 0.1, 0.12);
      probe.position.lerpVectors(from, to, move);
      probe.position.y += Math.sin(move * Math.PI) * 0.9;
      const top = V(probe.position.x, probe.position.y + 0.84, probe.position.z);
      cable.setPoints([top, V(top.x, top.y + 0.12, top.z - 0.15), V(top.x * 0.5 - 0.4, 1.0, -0.65), V(-0.4, 1.3, -0.92)]);
      draw(ran || time >= readAt(state) ? R[r][c + 1] : time > start + 0.9 ? '· · ·' : '--.-');
    };
    return g;
  };

  const graph = (rows) => {
    const W = 320, H = 200, x = (i) => 60 + i * 74, y = (v) => 168 - (Number(v) / 14) * 140;
    const grid = conc.map((m, i) => `<text x="${x(i)}" y="184" text-anchor="middle">${m}</text>`).join('')
      + [2, 4, 7, 10, 12, 14].map((v) => `<line x1="40" y1="${y(v)}" x2="300" y2="${y(v)}" stroke="#e0e9f8"/><text x="34" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
    const line = (r, color) => {
      const pts = rows.filter((q) => q.cells[0] === R[r][0]).map((q) => [conc.indexOf(q.cells[1]), q.cells[2]]);
      return (pts.length > 1 ? `<polyline points="${pts.map(([i, v]) => `${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2.5"/>` : '')
        + pts.map(([i, v]) => `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${color}"/>`).join('');
    };
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="몰 농도에 따른 pH 그래프" font-size="12" fill="#1b2340">${grid}
      <line x1="40" y1="168" x2="300" y2="168" stroke="#1b2340" stroke-width="1.5"/><line x1="40" y1="168" x2="40" y2="20" stroke="#1b2340" stroke-width="1.5"/>
      ${line(0, '#d23b60')}${line(1, '#2456c4')}<text x="4" y="12">pH</text><text x="${W - 4}" y="198" text-anchor="end">몰 농도(M)</text>
      <text x="170" y="12" fill="#d23b60">● 염산</text><text x="230" y="12" fill="#2456c4">● NaOH</text></svg>`;
  };

  return {
    aria: '비커에 염산이나 수산화 나트륨 수용액을 10배씩 묽혀 pH 미터로 재는 3D.',
    controls: [
      { key: 'r', label: '용액', options: kinds.map((k, i) => [i, k]) },
      { key: 'c', label: head[0], options: conc.map((m, i) => [i, `${m}`]) },
    ],
    initial: { r: 0, c: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.2, frame: [[-2.0, 0, -0.9], [1.9, 1.95, 0.85]] } },
    readouts: [['s', '용액'], ['m', head[0]], ['p', 'pH']],
    read: (s) => ({ s: kinds[s.r], m: conc[s.c], p: R[s.r][s.c + 1] }),
    live: (s, t) => ({ s: kinds[s.r], m: conc[s.c], p: t >= readAt(s) ? R[s.r][s.c + 1] : '?' }),
    runLabel: (s) => (s.c ? `10배 묽혀 pH 재기` : 'pH 재기'),
    duration: DUR,
    columns: ['용액', head[0], 'pH'],
    row: (s) => ({ id: `${s.r}-${s.c}`, order: s.r * 10 + s.c, cells: [R[s.r][0], conc[s.c], R[s.r][s.c + 1]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `${conc[s.c - 1]} M 용액 10 mL를 100 mL로 묽혀요. pH는 어떻게 달라질까요?` : `${conc[0]} M ${kinds[s.r]}의 pH를 pH 미터로 재 볼까요?`),
      running: (s) => (s.c ? '10 mL를 덜어 증류수를 채운 뒤 전극을 담가요.' : '전극을 용액에 담가요.'),
      done: () => 'pH 값을 「표에 적기」로 남겨요.',
    },
    autoList: kinds.flatMap((_, r) => conc.map((_, c) => ({ r, c }))),
    autoEnd: '여덟 번을 모두 적었어요. 10배 묽힐 때마다 pH가 얼마나 달라졌는지 그래프를 견줘 봐요.',
    note: '색의 진하기는 농도를 나타내려고 칠한 것이에요. 실제 두 용액은 무색이에요. 100 mL 부피 플라스크 과정은 비커로 간단히 나타냈어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
