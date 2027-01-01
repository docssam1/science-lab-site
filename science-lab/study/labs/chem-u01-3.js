// 화학 화학의 언어 · 탐구 3 — 탄산 칼슘과 염산의 양적 관계(질량 감소로 이산화 탄소 재기).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.8;
const SUB = '₀₁₂₃₄₅₆₇₈₉';

export function spec(Q) {
  const R = Q.table.rows;
  const plain = (v) => v.replace(/_\{(\d+)\}/g, (_, d) => [...d].map((c) => SUB[Number(c)]).join(''));
  const masses = Q.table.head.slice(1);
  const lost = R[0].slice(1).map(Number);
  const lostAt = (i, t) => lost[i] * smooth(1.9, 4.9, t);

  const build = (kit) => {
    const { THREE, mat, label, labTable, digitalBalance, flask, cottonBall, roundedBoxGeometry } = kit;
    const g = new THREE.Group();
    g.add(labTable(3.6, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    const S = 1.85, PAN = 0.38 * S;
    const scale = digitalBalance({ reading: '0.00 g' }); scale.scale.setScalar(S); g.add(scale);
    const FX = -0.24, FH = 1.15;
    const fl = flask({ h: FH, level: 0.3, tint: 0xaedcf6, opacity: 0.42 }); fl.position.set(FX, PAN, -0.05); g.add(fl);
    const plug = cottonBall({ r: 0.15 }); g.add(plug);

    // 탄산 칼슘을 덜어 둔 약접시
    const paper = mat(0x5a6f9c, { roughness: 0.6 });
    const dish = new THREE.Group(); g.add(dish);
    part(roundedBoxGeometry(0.4, 0.025, 0.4, 0.01), paper, 0, 0.012, 0, dish);
    for (const x of [-0.2, 0.2]) part(roundedBoxGeometry(0.025, 0.07, 0.4, 0.01), paper, x, 0.045, 0, dish);
    for (const z of [-0.2, 0.2]) part(roundedBoxGeometry(0.4, 0.07, 0.025, 0.01), paper, 0, 0.045, z, dish);

    const N = 240, o = new THREE.Object3D();
    const chalk = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.028, 0), mat(0xffffff, { roughness: 0.7 }), N);
    chalk.frustumCulled = false; chalk.castShadow = true; g.add(chalk);
    const B = 110;
    const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(0.024, 12, 10), mat(0xffffff, { roughness: 0.1, emissive: 0x9fd0ff, emissiveIntensity: 0.6 }), B);
    bubbles.frustumCulled = false; g.add(bubbles);
    const gas = Array.from({ length: 16 }, () => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xc4d4ea, emissiveIntensity: 0.4, transparent: true, opacity: 0, depthWrite: false }));
      m.userData.noFrame = true; g.add(m); return m;
    });

    const fa = label('묽은 염산', { size: 0.17 }); fa.position.set(-1.35, 1.0, 0); g.add(fa);
    const ca = label('탄산 칼슘', { size: 0.17 }); g.add(ca);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, time = ran ? DUR : running ? t : 0;
      const amount = Number(masses[i]) / Number(masses[masses.length - 1]);
      const n = Math.round(N * amount);
      // 마개를 빼고, 접시를 들어 가루를 넣은 뒤, 접시를 내려놓고 마개를 막는다
      const open = smooth(0.1, 0.5, time) * (1 - smooth(2.0, 2.5, time));
      const lift = smooth(0.35, 1.0, time) * (1 - smooth(1.9, 2.5, time));
      const home = V(0.5, PAN, 0.1), over = V(FX + 0.28, PAN + FH + 0.3, -0.05);
      dish.position.lerpVectors(home, over, lift); dish.position.y += Math.sin(lift * Math.PI) * 0.15;
      dish.rotation.z = smooth(1.05, 1.5, time) * (1 - smooth(1.9, 2.3, time)) * 0.9;
      const mouth = V(FX, PAN + FH - 0.05, -0.05), aside = V(-1.0, PAN + FH + 0.12, 0.25);
      plug.position.lerpVectors(mouth, aside, open);
      const dissolve = smooth(1.9, 4.9, time);
      for (let j = 0; j < N; j++) {
        const a = j * 2.399, r = Math.sqrt((j * 0.7548776) % 1), up = (j * 0.5698402) % 1;
        const fall = clamp((time - 1.2 - (j / N) * 0.55) / 0.35);
        const inDish = V(Math.cos(a) * r * 0.16 * Math.sqrt(amount), 0.04 + up * 0.14 * amount * (1 - r), Math.sin(a) * r * 0.16 * Math.sqrt(amount));
        if (fall <= 0) { o.position.copy(inDish).applyEuler(dish.rotation).add(dish.position); o.scale.setScalar(j < n ? 1 : 0.0001); }
        else {
          const end = V(FX + Math.cos(a) * r * 0.34, PAN + 0.07 + up * 0.08 * (1 - r), -0.05 + Math.sin(a) * r * 0.34);
          o.position.lerpVectors(mouth, end, fall);
          o.scale.setScalar(j < n ? Math.max(0.0001, 1 - clamp((dissolve * 1.15 - (j % n) / n) * 4)) : 0.0001);
        }
        o.rotation.set(j, j * 1.7, j * 2.3); o.updateMatrix(); chalk.setMatrixAt(j, o.matrix);
      }
      chalk.instanceMatrix.needsUpdate = true;
      const fizz = smooth(1.5, 2.0, time) * (1 - smooth(4.6, 5.2, time));
      const clock = time;
      for (let j = 0; j < B; j++) {
        const a = j * 2.399, r = Math.sqrt((j * 0.7548776) % 1), u = (clock * (1.2 + (j % 5) * 0.18) + j * 0.137) % 1;
        const rad = 0.34 - u * 0.1;
        o.position.set(FX + Math.cos(a) * r * rad, PAN + 0.08 + u * 0.3, -0.05 + Math.sin(a) * r * rad);
        o.rotation.set(0, 0, 0); o.scale.setScalar(fizz > 0 && j < B * amount * fizz ? 0.6 + (j % 4) * 0.25 : 0.0001); o.updateMatrix(); bubbles.setMatrixAt(j, o.matrix);
      }
      bubbles.instanceMatrix.needsUpdate = true;
      gas.forEach((m, j) => {
        const u = (clock * 0.7 + j * 0.31) % 1;
        m.position.set(FX + Math.sin(j * 5 + u * 3) * 0.12 * u, PAN + FH + 0.1 + u * 0.55, -0.05);
        m.scale.setScalar(0.4 + u);
        m.material.opacity = running && time > 2.4 ? fizz * amount * 0.5 * (1 - u) : 0;
        m.visible = m.material.opacity > 0.02;
      });
      const handling = running && open > 0.01;
      scale.setReading(handling ? '- - -' : `${lostAt(i, time) > 0 ? '−' : ''}${lostAt(i, time).toFixed(2)} g`);
      ca.position.set(dish.position.x + 0.85, dish.position.y + 0.12, dish.position.z + 0.1);
      ca.visible = time < 1.0 || time >= 2.5;
    };
    return g;
  };

  const graph = (rows) => {
    const W = 320, H = 200, x = (m) => 44 + Number(m) * 80, y = (v) => 168 - (v / 1.5) * 140;
    const grid = [1, 2, 3].map((m) => `<text x="${x(m)}" y="184" text-anchor="middle">${m}</text>`).join('')
      + [0.5, 1.0, 1.5].map((v) => `<line x1="44" y1="${y(v)}" x2="${x(3.2)}" y2="${y(v)}" stroke="#e0e9f8"/><text x="38" y="${y(v) + 4}" text-anchor="end">${v.toFixed(1)}</text>`).join('');
    const pts = rows.map((r) => [Number(r.cells[0]), Number(r.cells[1])]);
    const line = pts.length > 1 ? `<polyline points="${[[0, 0], ...pts].map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" stroke="#2456c4" stroke-width="2.5"/>` : '';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="탄산 칼슘의 질량과 줄어든 질량 그래프" font-size="12" fill="#1b2340">${grid}
      <line x1="44" y1="168" x2="${x(3.2)}" y2="168" stroke="#1b2340" stroke-width="1.5"/><line x1="44" y1="168" x2="44" y2="18" stroke="#1b2340" stroke-width="1.5"/>
      ${line}${pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="5" fill="#2456c4"/>`).join('')}
      <text x="4" y="12">줄어든 질량(g)</text><text x="${W - 4}" y="198" text-anchor="end">탄산 칼슘(g)</text></svg>`;
  };

  return {
    aria: '저울 위 염산 플라스크에 탄산 칼슘을 넣고 기포와 줄어드는 질량을 보는 3D.',
    controls: [{ key: 'c', label: '탄산 칼슘', options: masses.map((m, i) => [i, `${m} g`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.14, frame: [[-1.65, 0, -0.75], [1.65, 2.35, 1.1]] } },
    readouts: [['a', plain(Q.table.head[0])], ['d', plain(R[0][0])], ['ca', plain(R[1][0])], ['co', plain(R[2][0])]],
    read: (s) => ({ a: masses[s.c], d: R[0][s.c + 1], ca: R[1][s.c + 1], co: R[2][s.c + 1] }),
    live: (s, t) => ({ a: masses[s.c], d: t > 1.9 ? lostAt(s.c, t).toFixed(2) : '?', ca: '?', co: '?' }),
    runLabel: (s) => `탄산 칼슘 ${masses[s.c]} g 넣기`,
    duration: () => DUR,
    columns: [plain(Q.table.head[0]), ...R.map((r) => plain(r[0]))],
    row: (s) => ({ id: s.c, order: s.c, cells: [masses[s.c], R[0][s.c + 1], R[1][s.c + 1], R[2][s.c + 1]] }),
    after: graph,
    tips: {
      ready: (s) => `탄산 칼슘 ${masses[s.c]} g을 넣으면 저울의 숫자는 어떻게 될까요?`,
      running: () => '가루를 넣고 솜마개를 막은 뒤 기포가 멈출 때까지 봐요.',
      done: () => '줄어든 질량과 몰수를 「표에 적기」로 남겨요.',
    },
    autoList: masses.map((_, i) => ({ c: i })),
    autoEnd: '세 번을 모두 적었어요. 두 몰수를 나란히 놓고 견줘 봐요.',
    note: '넣기 전에 저울을 0.00 g으로 맞췄어요. − 부호는 줄어든 질량이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
