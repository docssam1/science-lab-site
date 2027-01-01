// 중2 빛과 파동 · 탐구 3 — 어두운 방에서 빨강·초록·파랑 손전등을 흰 종이에 겹쳐 비추기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 3;
// 조건마다 켜는 손전등(0 빨강, 1 초록, 2 파랑)
const ON = [[0, 1], [1, 2], [2, 0], [0, 1, 2]];
const RGB = ['#ff0000', '#00ff00', '#0000ff'];
const NAME = ['빨강', '초록', '파랑'];

export function spec(Q) {
  const heads = Q.table.head.slice(1), colors = Q.table.rows[0].slice(1);

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(3.9, 2.9));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = !material.transparent; m.receiveShadow = true; to.add(m); return m; };
    // 어두운 방을 나타내는 뒷판
    const PZ = -0.9;
    add(roundedBoxGeometry(3.6, 2.9, 0.08, 0.05), mat(0x10131f, { roughness: 1 }), 0, 1.5, PZ - 0.1);
    // 흰 종이: 빛이 더해지는 모습을 직접 그린다
    const cv = document.createElement('canvas'); cv.width = 900; cv.height = 760; const c = cv.getContext('2d');
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const PW = 2.6, PH = PW * 760 / 900, PY = 1.6;
    add(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, PY, PZ - 0.02);
    add(roundedBoxGeometry(2.76, 0.08, 0.2, 0.03), glossMat(0x8c95a8), 0, PY - PH / 2 - 0.04, PZ);
    const POS = [[325, 285], [575, 285], [450, 500]], R = 220;
    const spot = (i) => V((POS[i][0] / 900 - 0.5) * PW, PY + (0.5 - POS[i][1] / 760) * PH, PZ);
    let drawn = '';
    const draw = (levels) => {
      const key = levels.map((v) => v.toFixed(2)).join();
      if (key === drawn) return; drawn = key;
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#2a2c31'; c.fillRect(0, 0, 900, 760);
      // 겹친 곳은 빛이 더해진다
      const off = document.createElement('canvas'); off.width = 900; off.height = 760; const o = off.getContext('2d');
      o.fillStyle = '#000'; o.fillRect(0, 0, 900, 760); o.globalCompositeOperation = 'lighter';
      levels.forEach((v, i) => {
        if (v <= 0) return;
        o.globalAlpha = v; o.fillStyle = RGB[i]; o.beginPath(); o.arc(POS[i][0], POS[i][1], R, 0, Math.PI * 2); o.fill();
      });
      c.globalCompositeOperation = 'lighter'; c.drawImage(off, 0, 0); c.globalCompositeOperation = 'source-over';
      tex.needsUpdate = true;
    };
    // 손전등 세 개
    const FROM = [[-1.15, 0.62, 0.75], [1.15, 0.62, 0.75], [0, 0.4, 0.95]];
    const torch = FROM.map(([x, y, z], i) => {
      const t = new THREE.Group(); t.position.set(x, y, z); g.add(t);
      const aim = spot(i).sub(V(x, y, z)).normalize();
      t.quaternion.setFromUnitVectors(V(0, 1, 0), aim);
      const color = [0xd8342a, 0x1f9a4b, 0x2456c4][i];
      add(new THREE.CylinderGeometry(0.1, 0.1, 0.46, 28), glossMat(color), 0, -0.16, 0, t);
      add(new THREE.CylinderGeometry(0.17, 0.105, 0.17, 32), glossMat(color), 0, 0.15, 0, t);
      add(new THREE.CylinderGeometry(0.108, 0.108, 0.1, 28), glossMat(0x22262f), 0, -0.2, 0, t);
      const pure = [0xff0000, 0x00ff00, 0x0000ff][i];
      const glass = add(new THREE.CircleGeometry(0.15, 32), new THREE.MeshBasicMaterial({ color: pure, side: THREE.DoubleSide, toneMapped: false }), 0, 0.237, 0, t);
      glass.rotation.x = -Math.PI / 2;
      const rest = rodMesh(THREE, mat(0xdfe4ec, { metalness: 0.9, roughness: 0.2 }), 0.03); rest.set(V(x, 0.04, z), V(x, y - 0.09, z)); g.add(rest);
      add(new THREE.CylinderGeometry(0.17, 0.2, 0.06, 28), glossMat(0x2f3b55), x, 0.03, z);
      // 빛의 길
      const from = V(x, y, z).addScaledVector(aim, 0.24), to = spot(i), len = from.distanceTo(to);
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(R / 900 * PW, 0.14, len, 40, 1, true),
        new THREE.MeshBasicMaterial({ color: pure, transparent: true, opacity: 0.1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      cone.position.copy(from).add(to).multiplyScalar(0.5);
      cone.quaternion.setFromUnitVectors(V(0, 1, 0), to.clone().sub(from).normalize()); g.add(cone);
      const l = label(NAME[i], { size: 0.16 }); l.position.set(i === 2 ? 0.45 : x * 1.04, i === 2 ? 0.16 : 0.2, z + 0.3); g.add(l);
      return { cone, glass, pure };
    });

    g.userData.set = (state, t, { running, ran }) => {
      const on = ON[state.c];
      const levels = [0, 0, 0];
      on.forEach((i, k) => { levels[i] = ran ? 1 : running ? smooth(0.15 + k * 0.7, 0.75 + k * 0.7, t) : 0; });
      draw(levels);
      torch.forEach((o, i) => {
        o.cone.visible = levels[i] > 0; o.cone.material.opacity = 0.11 * levels[i];
        o.glass.material.color.setHex(levels[i] > 0.05 ? o.pure : 0x3a3f4a);
      });
    };
    return g;
  };

  return {
    aria: '빨강, 초록, 파랑 손전등을 흰 종이에 겹쳐 비추고 겹친 곳의 색을 보는 3D.',
    controls: [{ key: 'c', label: '켤 손전등', options: heads.map((v, i) => [i, v]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.12, phi: 1.3, frame: [[-1.8, 0, -1.0], [1.8, 2.95, 1.25]] } },
    readouts: [['l', '켠 손전등'], ['k', '겹친 곳의 색']],
    read: (s) => ({ l: ON[s.c].map((i) => NAME[i]).join('·'), k: colors[s.c] }),
    runLabel: () => '손전등 켜기',
    duration: (s) => (ON[s.c].length > 2 ? DUR : 2.3),
    columns: [Q.table.head[0], Q.table.rows[0][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [heads[s.c], colors[s.c]] }),
    tips: {
      ready: (s) => `${ON[s.c].map((i) => NAME[i]).join('·')} 빛이 겹친 곳은 무슨 색일까요?`,
      running: () => '손전등이 하나씩 켜져요. 겹친 곳의 색을 살펴봐요.',
      done: (s) => (colors[s.c].length === 1 ? `표의 ${colors[s.c]}에 들어갈 색은 무엇인가요? 종이를 보고 말해 봐요.` : '겹친 곳의 색을 「표에 적기」로 남겨요.'),
    },
    autoList: heads.map((_, i) => ({ c: i })),
    autoEnd: '네 가지를 모두 적었어요. ㉠과 ㉡에 알맞은 색 이름을 말해 봐요.',
    note: '㉠과 ㉡은 종이에 나타난 색을 보고 직접 써 보는 칸이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
