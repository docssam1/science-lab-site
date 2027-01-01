// 중2 별과 우주 · 탐구 1 — 작은 전구에서 조도 센서까지의 거리를 바꾸며 빛의 세기 재기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 3.2;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
const CM = 0.085, X0 = -2.0, H = 0.72;

export function spec(Q) {
  const dist = Q.table.head.slice(1).map(Number), lux = Q.table.rows[0].slice(1);
  const nums = lux.map(Number), top = nums[0];
  const xAt = (d) => X0 + d * CM;
  const fromCm = (c) => (c ? dist[c - 1] : dist[0] + 6);

  const build = ({ THREE, mat, glossMat, label, labTable, ruler, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(6.4, 2.6));
    const add = (geo, m, x, y, z, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; to.add(o); return o; };
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const iron = glossMat(0x2f3b55), chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    // 어두운 방: 검은 천 바닥과 뒤판
    const cloth = mat(0x161b30, { roughness: 0.98 });
    add(new THREE.BoxGeometry(5.9, 0.02, 2.1), cloth, 0.2, 0.012, -0.1);
    add(new THREE.BoxGeometry(5.9, 1.9, 0.08), cloth, 0.2, 0.95, -1.12);
    // 전구(LED)
    add(new THREE.CylinderGeometry(0.22, 0.26, 0.09, 40), iron, X0, 0.065, 0);
    add(new THREE.CylinderGeometry(0.035, 0.035, H - 0.18, 20), chrome, X0, (H - 0.1) / 2, 0);
    add(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 24), glossMat(0xeef2f8), X0, H - 0.13, 0);
    const led = new THREE.MeshBasicMaterial({ color: 0xfff6d0, toneMapped: false });
    add(new THREE.SphereGeometry(0.075, 24, 18), led, X0, H, 0);
    const glowCv = document.createElement('canvas'); glowCv.width = glowCv.height = 128; const gc = glowCv.getContext('2d');
    const gr = gc.createRadialGradient(64, 64, 3, 64, 64, 64); gr.addColorStop(0, 'rgba(255,248,210,1)'); gr.addColorStop(0.25, 'rgba(255,226,120,0.75)'); gr.addColorStop(1, 'rgba(255,200,60,0)'); gc.fillStyle = gr; gc.fillRect(0, 0, 128, 128);
    const gtex = new THREE.CanvasTexture(glowCv); gtex.colorSpace = THREE.SRGBColorSpace;
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: gtex, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
    halo.position.set(X0, H, 0.02); halo.scale.set(0.9, 0.9, 1); halo.userData.noFrame = true; g.add(halo);
    // 자
    const L = (dist[dist.length - 1] + 5);
    const r = ruler({ cm: L, unit: CM, vertical: false, width: 0.44 });
    r.rotation.x = -0.22; r.position.set(X0 + (L * CM) / 2, 0.04, 0.55); g.add(r);
    // 조도 센서(거리 따라 이동)
    const sensor = new THREE.Group(); g.add(sensor);
    add(new THREE.CylinderGeometry(0.2, 0.23, 0.08, 36), iron, 0.09, 0.06, 0, sensor);
    add(new THREE.CylinderGeometry(0.03, 0.03, H - 0.2, 16), chrome, 0.09, (H - 0.1) / 2, 0, sensor);
    add(roundedBoxGeometry(0.18, 0.46, 0.46, 0.04), glossMat(0x2456c4), 0.09, H, 0, sensor);
    const face = new THREE.MeshPhysicalMaterial({ color: 0xf5f8ff, roughness: 0.15, clearcoat: 1, emissive: 0xffe58a, emissiveIntensity: 0 });
    const eye = add(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 32), face, -0.015, H, 0, sensor); eye.rotation.z = Math.PI / 2;
    add(new THREE.TorusGeometry(0.115, 0.014, 10, 40), chrome, -0.02, H, 0, sensor).rotation.y = Math.PI / 2;
    const mark = add(new THREE.BoxGeometry(0.025, 0.012, 0.5), glossMat(0xc2452d), 0.0, 0.035, 0.55, sensor);
    mark.castShadow = false;
    // 빛줄기: 멀어질수록 넓게 퍼진다
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffdf78, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide });
    const cone = add(new THREE.ConeGeometry(1, 1, 48, 1, true), beamMat, X0, H, 0);
    cone.rotation.z = Math.PI / 2; cone.castShadow = false; cone.userData.noFrame = true;
    // 태블릿
    const TXp = 2.6;
    add(roundedBoxGeometry(1.25, 0.98, 0.1, 0.06), iron, TXp, 0.98, -0.55);
    add(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 12), chrome, TXp, 0.28, -0.6);
    add(new THREE.CylinderGeometry(0.22, 0.26, 0.07, 32), iron, TXp, 0.05, -0.6);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 400;
    const c = cv.getContext('2d'), dtex = new THREE.CanvasTexture(cv); dtex.colorSpace = THREE.SRGBColorSpace; dtex.anisotropy = 8;
    add(new THREE.PlaneGeometry(1.14, 0.88), new THREE.MeshBasicMaterial({ map: dtex, toneMapped: false }), TXp, 0.98, -0.495);
    let last = '';
    const show = (d, v) => {
      const key = `${d}|${v}`; if (key === last) return; last = key;
      c.fillStyle = '#f6f9ff'; c.fillRect(0, 0, 512, 400);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#56658c'; c.font = FONT(46); c.fillText('조도 센서', 256, 50);
      c.fillStyle = '#141b5d'; c.font = FONT(140); c.fillText(v, 256, 180);
      c.font = FONT(56); c.fillText('lx', 256, 282);
      c.fillStyle = '#56658c'; c.font = FONT(44); c.fillText(`거리 ${d} cm`, 256, 358);
      dtex.needsUpdate = true;
    };
    document.fonts?.load(FONT(40), '거0').then(() => { last = ''; }).catch(() => {});
    const wire = new THREE.Mesh(new THREE.BufferGeometry(), mat(0x3a4256)); g.add(wire);
    let wkey = '';
    const a = label('작은 전구', { size: 0.18 }); a.position.set(X0, H + 0.62, 0); g.add(a);
    const s = label('조도 센서', { size: 0.17 }); g.add(s);
    const rl = label('자', { size: 0.17 }); rl.position.set(X0 + (L * CM) + 0.2, 0.12, 0.72); g.add(rl);
    const tb = label('태블릿', { size: 0.17 }); tb.position.set(TXp, 1.72, -0.55); g.add(tb);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c;
      const k = ran ? 1 : running ? smooth(0.3, DUR - 0.8, t) : 0;
      const a0 = fromCm(i);
      const d = a0 + (dist[i] - a0) * k;
      const x = xAt(d);
      sensor.position.x = x;
      s.position.set(x - 0.45, H + 0.52, 0);
      // 원뿔 꼭짓점을 전구에 둔다
      const len = d * CM, rad = len * 0.34;
      cone.scale.set(rad, len, rad);
      cone.position.set(X0 + len / 2, H, 0);
      const level = 1 / (1 + ((d - dist[0]) / dist[0]) * 1.6);
      face.emissiveIntensity = Math.max(0.08, level) * 1.5;
      const key = x.toFixed(2);
      if (key !== wkey) {
        wkey = key;
        const curve = new THREE.CatmullRomCurve3([V(x + 0.19, H - 0.1, 0), V(x + 0.4, 0.14, -0.3), V((x + TXp) / 2, 0.06, -0.75), V(TXp - 0.2, 0.55, -0.62)]);
        wire.geometry.dispose();
        wire.geometry = new THREE.TubeGeometry(curve, 50, 0.012, 6);
      }
      const dShow = ran ? dist[i] : '…';
      const v = ran ? lux[i] : running ? '…' : i ? lux[i - 1] : '?';
      show(ran || running ? dShow : i ? dist[i - 1] : '?', v);
    };
    return g;
  };

  const graph = (rows) => {
    const dMax = dist[dist.length - 1], vMax = Math.ceil(Math.max(...nums) / 200) * 200;
    const x = (d) => 48 + (d / dMax) * 246, y = (v) => 172 - (v / vMax) * 144;
    const ys = []; for (let v = 0; v <= vMax; v += 200) ys.push(v);
    const grid = ys.map((v) => `<line x1="48" y1="${y(v)}" x2="${x(dMax)}" y2="${y(v)}" stroke="#e0e9f8"/><text x="42" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')
      + dist.map((d) => `<text x="${x(d)}" y="188" text-anchor="middle">${d}</text>`).join('');
    const pts = rows.map((r) => [Number(r.cells[0]), Number(r.cells[1])]).sort((a, b) => a[0] - b[0]);
    const line = pts.length > 1 ? `<polyline points="${pts.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" stroke="#2456c4" stroke-width="2.5"/>` : '';
    return `<svg viewBox="0 0 320 208" role="img" aria-label="거리에 따른 빛의 세기 그래프" font-size="12" fill="#1b2340">${grid}<line x1="48" y1="${y(0)}" x2="${x(dMax) + 8}" y2="${y(0)}" stroke="#1b2340"/><line x1="48" y1="${y(0)}" x2="48" y2="16" stroke="#1b2340"/>${line}${pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="4.5" fill="#2456c4"/>`).join('')}<text x="316" y="204" text-anchor="end">거리(cm)</text><text x="4" y="12">빛의 세기(lx)</text></svg>`;
  };

  return {
    aria: '어두운 방에서 작은 전구와 조도 센서의 거리를 바꾸며 태블릿으로 빛의 세기를 재는 3D 실험.',
    controls: [{ key: 'c', label: '센서까지의 거리', options: dist.map((d, i) => [i, `${d} cm`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.14, frame: [[-2.4, 0, -0.9], [3.2, 1.65, 0.75]] } },
    readouts: [['d', '거리'], ['v', '빛의 세기']],
    read: (s) => ({ d: `${dist[s.c]} cm`, v: `${lux[s.c]} lx` }),
    live: (s) => ({ d: `${dist[s.c]} cm`, v: '재는 중' }),
    runLabel: (s) => `${dist[s.c]} cm에서 재기`,
    duration: () => DUR,
    columns: [Q.table.head[0], Q.table.rows[0][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [String(dist[s.c]), lux[s.c]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `거리를 ${dist[s.c]} cm로 멀리 하면 빛의 세기는 어떻게 될까요?` : `${dist[0]} cm에서 빛의 세기를 먼저 재요.`),
      running: () => '센서를 자를 따라 옮겨요. 빛이 퍼지는 모양도 살펴봐요.',
      done: () => '태블릿의 값을 읽고 「표에 적기」를 눌러요.',
    },
    autoList: dist.map((_, i) => ({ c: i })),
    autoEnd: '네 곳을 모두 적었어요. 거리가 2배, 4배일 때 빛의 세기를 10 cm 값과 견줘 봐요.',
    note: '어두운 방을 검은 천으로 나타냈고 빛줄기는 잘 보이게 그렸어요. 밝은 전구를 눈으로 똑바로 보지 않아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
