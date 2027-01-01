// 중1 기체의 성질 · 탐구 1 — 벽돌이 놓인 면과 개수를 바꾸며 스펀지가 눌린 깊이 재기(압력).
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth, rodMesh, swapLabel } from './util.js';

// 실행 시간, 1 cm의 화면 길이(깊이), 스펀지 크기
const DUR = 2.4, CM = 0.2, SW = 2.8, SH = 0.66, SD = 1.5;
// 놓는 면마다 벽돌 모양(가로, 높이, 앞뒤). 벽돌은 20 cm × 10 cm × 5 cm
const SHAPE = [[2, 0.5, 1], [2, 1, 0.5], [1, 2, 0.5], [2, 0.5, 1]];

export function spec(Q) {
  const R = Q.table.rows;
  const count = R.map((r) => parseInt(r[1], 10)), depth = R.map((r) => Number(r[3]));
  const sink = (c, t) => depth[c] * smooth(1.0, DUR - 0.3, t);

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, ruler }) => {
    const g = new THREE.Group();
    g.add(labTable(3.9, 2.4));
    // 스펀지: 작은 구멍이 난 노란 면
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const c = cv.getContext('2d');
    c.fillStyle = '#f7cf45'; c.fillRect(0, 0, 512, 256);
    // 같은 씨앗의 난수로 찍어 늘 같은 무늬가 나온다
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 900; i++) {
      const x = rnd() * 512, y = rnd() * 256, r = 1.5 + rnd() * 5;
      c.fillStyle = i % 3 ? 'rgba(176,130,18,0.5)' : 'rgba(255,240,170,0.8)';
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const geo = new THREE.BoxGeometry(SW, SH, SD, 112, 8, 60);
    const base = Float32Array.from(geo.attributes.position.array);
    const sponge = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 }));
    sponge.position.y = SH / 2; sponge.castShadow = true; sponge.receiveShadow = true; g.add(sponge);
    let shaped = '';
    // 벽돌 밑면 아래의 윗면 꼭짓점을 내린다. 벽돌 앞면은 스펀지 앞면에 맞춰 두어 눌린 모양이 옆에서 보인다
    const press = (w, d, dy) => {
      const key = `${w}|${d}|${dy.toFixed(3)}`;
      if (key === shaped) return; shaped = key;
      const p = geo.attributes.position, z0 = SD / 2 - d;
      for (let i = 0; i < p.count; i++) {
        const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
        const ox = Math.max(0, Math.abs(x) - w / 2), oz = Math.max(0, z0 - z);
        const f = 1 - smooth(0, 0.2, Math.hypot(ox, oz));
        p.setY(i, y - dy * f * ((y + SH / 2) / SH));
      }
      p.needsUpdate = true; geo.computeVertexNormals();
    };
    // 벽돌
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 256; const b = bc.getContext('2d');
    b.fillStyle = '#c0543a'; b.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) {
      b.fillStyle = i % 2 ? 'rgba(120,40,24,0.35)' : 'rgba(255,190,160,0.28)';
      b.fillRect(rnd() * 256, rnd() * 256, 2 + rnd() * 2, 2 + rnd() * 3);
    }
    const bt = new THREE.CanvasTexture(bc); bt.colorSpace = THREE.SRGBColorSpace;
    const brickMat = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.85 });
    const bricks = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), brickMat); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; });
    const made = SHAPE.map(([w, h, d]) => roundedBoxGeometry(w, h, d, 0.035));
    const edge = mat(0x7d2f1e, { roughness: 0.8 });
    // 눌리기 전 높이를 알려 주는 선
    const mark = rodMesh(THREE, mat(0xd8342a, { emissive: 0xd8342a, emissiveIntensity: 0.3 }), 0.01); g.add(mark);
    const dash = [];
    for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.016, 0.016), mark.material); m.position.set(-SW / 2 + 0.06 + i * (SW - 0.12) / 23, SH + 0.004, SD / 2 + 0.012); g.add(m); dash.push(m); }
    mark.visible = false;
    // 자: 0 cm가 눌리기 전 스펀지 윗면
    const rule = ruler({ cm: 2, unit: CM, width: 0.3 });
    rule.position.y = SH - rule.yOf(0); g.add(rule);
    const tag = swapLabel(THREE, label, { size: 0.19 }); g.add(tag);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, [w, h, d] = SHAPE[i], n = count[i];
      const down = ran ? 1 : running ? smooth(0.15, 1.0, t) : 0;
      const dy = (ran ? depth[i] : running ? sink(i, t) : 0) * CM;
      press(w, d, dy);
      const z = SD / 2 - d / 2;
      bricks.forEach((m, k) => {
        m.visible = k < n; m.geometry = made[i];
        m.position.set(0, SH - dy + h / 2 + k * h + (1 - down) * (0.4 + k * 0.1), z);
      });
      rule.position.set(w / 2 + 0.22, SH - rule.yOf(0), SD / 2 + 0.05);
      tag.set(ran ? `눌린 깊이 ${R[i][3]} cm` : null);
      tag.position.set(w / 2 + 0.85, SH + 0.24, SD / 2);
    };
    return g;
  };

  return {
    aria: '벽돌을 놓는 면과 개수를 바꾸어 스펀지에 올리고 눌린 깊이를 자로 재는 3D.',
    controls: [{ key: 'c', label: '놓는 방법', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.14, phi: 1.3, frame: [[-1.5, 0, -0.75], [1.95, 2.7, 0.8]] } },
    readouts: [['n', '벽돌 수'], ['a', '바닥 넓이'], ['d', '눌린 깊이']],
    read: (s) => ({ n: R[s.c][1], a: `${R[s.c][2]} m²`, d: `${R[s.c][3]} cm` }),
    live: (s, t) => ({ n: R[s.c][1], a: `${R[s.c][2]} m²`, d: `${sink(s.c, t).toFixed(1)} cm` }),
    runLabel: (s) => (count[s.c] > 1 ? '벽돌 2개 올리기' : '벽돌 올리기'),
    duration: () => DUR,
    columns: ['놓는 방법', '벽돌 수', '바닥 넓이(m²)', '눌린 깊이(cm)'],
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0]}이 아래로 가게 ${R[s.c][1]}를 올리면 스펀지가 얼마나 눌릴까요?`,
      running: () => '벽돌을 스펀지에 올려요. 눌리는 모습을 살펴봐요.',
      done: () => '자로 잰 눌린 깊이를 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '네 가지를 모두 적었어요. 벽돌 수가 같은 것끼리, 바닥 넓이가 같은 것끼리 견줘 봐요.',
    note: '눌린 깊이는 잘 보이게 조금 크게 나타냈어요. 빨간 점선은 눌리기 전 스펀지 높이예요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
