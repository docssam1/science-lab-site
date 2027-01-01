// 중3 수권과 해수의 순환 · 탐구 2 — 전등과 선풍기를 쓰며 수조 속 깊이별 수온 재기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh } from './util.js';

const DUR = 4.4;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
const CM = 0.14, TOP = 1.55, TX = -0.35, TW = 2.3, TD = 1.1;

export function spec(Q) {
  const depths = Q.table.head.slice(1).map(Number);
  const R = Q.table.rows;
  const temps = R.map((r) => r.slice(1).map(Number));
  const all = temps.flat(), lo = Math.min(...all), hi = Math.max(...all);
  const colorAt = (THREE, v) => new THREE.Color().setHSL(0.6 * (1 - (v - lo) / (hi - lo)), 0.9, 0.55);
  // 각 단계에서 시작하는 수온(앞 단계의 값)
  const fromOf = (c) => temps[Math.max(0, c - 1)];
  const valuesAt = (c, k) => temps[c].map((v, i) => fromOf(c)[i] + (v - fromOf(c)[i]) * k);

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(5.6, 2.8));
    const add = (geo, m, x, y, z, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; to.add(o); return o; };
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const iron = glossMat(0x2f3b55), chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 });
    const depthMax = 10 * CM, floorY = TOP - depthMax;
    // 수조: 바닥과 유리 모서리
    add(new THREE.BoxGeometry(TW + 0.06, floorY - 0.02, TD + 0.06), iron, TX, (floorY - 0.02) / 2, 0);
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.1, roughness: 0.02, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
    const wallH = depthMax + 0.22;
    add(new THREE.BoxGeometry(TW + 0.05, wallH, TD + 0.05), glass, TX, floorY + wallH / 2, 0).renderOrder = 6;
    const edge = new THREE.MeshPhysicalMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.8, clearcoat: 1, roughness: 0.05 });
    for (const x of [-1, 1]) for (const z of [-1, 1]) add(new THREE.BoxGeometry(0.035, wallH, 0.035), edge, TX + (x * TW) / 2, floorY + wallH / 2, (z * TD) / 2);
    for (const z of [-1, 1]) add(new THREE.BoxGeometry(TW, 0.03, 0.03), edge, TX, floorY + wallH, (z * TD) / 2);
    for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.03, 0.03, TD), edge, TX + (x * TW) / 2, floorY + wallH, 0);
    // 물: 깊이에 따라 온도 색을 입힌 앞면
    const cv = document.createElement('canvas'); cv.width = 8; cv.height = 256;
    const wc = cv.getContext('2d'), wtex = new THREE.CanvasTexture(cv); wtex.colorSpace = THREE.SRGBColorSpace;
    const water = add(new THREE.BoxGeometry(TW - 0.04, depthMax, TD - 0.04), new THREE.MeshBasicMaterial({ map: wtex, transparent: true, opacity: 0.42, depthWrite: false, toneMapped: false }), TX, floorY + depthMax / 2, 0);
    water.castShadow = false; water.renderOrder = 3;
    let wkey = '';
    const paintWater = (vals) => {
      const key = vals.map((v) => v.toFixed(2)).join(',');
      if (key === wkey) return; wkey = key;
      const grad = wc.createLinearGradient(0, 0, 0, 256);
      depths.forEach((d, i) => grad.addColorStop(d / 10, `#${colorAt(THREE, vals[i]).getHexString()}`));
      wc.fillStyle = grad; wc.fillRect(0, 0, 8, 256); wtex.needsUpdate = true;
    };
    // 물 표면
    const surfGeo = new THREE.PlaneGeometry(TW - 0.04, TD - 0.04, 60, 24);
    surfGeo.rotateX(-Math.PI / 2);
    const surf = add(surfGeo, new THREE.MeshPhysicalMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.5, roughness: 0.06, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), TX, TOP, 0);
    surf.castShadow = false; surf.renderOrder = 5;
    // 깊이 눈금(왼쪽)
    depths.forEach((d) => {
      add(new THREE.BoxGeometry(0.16, 0.012, 0.012), iron, TX - TW / 2 + 0.08, TOP - d * CM, TD / 2 + 0.04);
    });
    const dv = document.createElement('canvas'); dv.width = 128; dv.height = 512;
    const dc = dv.getContext('2d'), dtex = new THREE.CanvasTexture(dv); dtex.colorSpace = THREE.SRGBColorSpace;
    const paintDepth = () => {
      dc.fillStyle = '#ffffff'; dc.fillRect(0, 0, 128, 512);
      dc.fillStyle = '#1b2340'; dc.font = FONT(40); dc.textAlign = 'center'; dc.textBaseline = 'middle';
      depths.forEach((d) => dc.fillText(`${d} cm`, 64, (d / 10) * 512));
      dtex.needsUpdate = true;
    };
    paintDepth(); document.fonts?.load(FONT(40), '0').then(paintDepth).catch(() => {});
    add(new THREE.PlaneGeometry(0.34, depthMax), new THREE.MeshBasicMaterial({ map: dtex, toneMapped: false }), TX - TW / 2 - 0.2, floorY + depthMax / 2, TD / 2);
    // 온도 센서 다섯 개
    const red = new THREE.MeshPhysicalMaterial({ color: 0xc2452d, roughness: 0.3, clearcoat: 1 });
    const board = V(2.0, 0.42, 0.05);
    depths.forEach((d, i) => {
      const x = TX - TW / 2 + 0.42 + i * 0.4, tip = TOP - d * CM, z = TD / 2 - 0.16;
      const rod = rodMesh(THREE, chrome, 0.016); g.add(rod); rod.set(V(x, tip, z), V(x, TOP + 0.34, z));
      add(new THREE.SphereGeometry(0.035, 20, 14), red, x, tip, z);
      add(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 16), iron, x, TOP + 0.4, z);
      const wire = new THREE.CatmullRomCurve3([V(x, TOP + 0.47, z), V(x + 0.1, TOP + 0.62, z - 0.2), V(x * 0.4 + 0.9, TOP + 0.45, -0.62), V(board.x - 0.15 + i * 0.05, 1.12, -0.3)]);
      add(new THREE.TubeGeometry(wire, 60, 0.008, 6), mat(0x3a4256), 0, 0, 0);
    });
    // 디지털 기록 장치
    const BW = 1.15, BH = 1.15;
    add(roundedBoxGeometry(BW + 0.1, BH + 0.1, 0.14, 0.05), iron, 2.0, 0.68, -0.35);
    const rv = document.createElement('canvas'); rv.width = 512; rv.height = 512;
    const rc = rv.getContext('2d'), rtex = new THREE.CanvasTexture(rv); rtex.colorSpace = THREE.SRGBColorSpace; rtex.anisotropy = 8;
    add(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({ map: rtex, toneMapped: false }), 2.0, 0.68, -0.278);
    let rkey = '';
    const paintBoard = (list) => {
      const key = list.join('|'); if (key === rkey) return; rkey = key;
      rc.fillStyle = '#0f1738'; rc.fillRect(0, 0, 512, 512);
      rc.textBaseline = 'middle'; rc.fillStyle = '#9fb4ee'; rc.font = FONT(42); rc.textAlign = 'center'; rc.fillText('깊이    수온(℃)', 256, 46);
      list.forEach((v, i) => {
        const y = 124 + i * 84;
        rc.textAlign = 'right'; rc.fillStyle = '#dfe7ff'; rc.font = FONT(52); rc.fillText(`${depths[i]} cm`, 200, y);
        rc.fillStyle = '#ffd35a'; rc.font = FONT(68); rc.fillText(v, 450, y);
      });
      rtex.needsUpdate = true;
    };
    document.fonts?.load(FONT(40), '깊0').then(() => { rkey = ''; }).catch(() => {});
    // 적외선 전등(위에서 비춤)
    const lx = TX - 0.5, ly = TOP + 1.05, lz = -0.15;
    const post = rodMesh(THREE, chrome, 0.035); g.add(post); post.set(V(TX - TW / 2 - 0.55, 0, -0.7), V(TX - TW / 2 - 0.55, ly + 0.25, -0.7));
    const armL = rodMesh(THREE, chrome, 0.025); g.add(armL); armL.set(V(TX - TW / 2 - 0.55, ly + 0.25, -0.7), V(lx, ly + 0.25, lz));
    add(new THREE.CylinderGeometry(0.25, 0.3, 0.08, 40), iron, TX - TW / 2 - 0.55, 0.04, -0.7);
    add(new THREE.CylinderGeometry(0.14, 0.34, 0.3, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: 0x2f3b55, metalness: 0.4, roughness: 0.3, clearcoat: 1, side: THREE.DoubleSide }), lx, ly + 0.1, lz);
    const bulbMat = new THREE.MeshPhysicalMaterial({ color: 0xffd9c0, roughness: 0.1, clearcoat: 1, emissive: 0xff6a30, emissiveIntensity: 0 });
    add(new THREE.SphereGeometry(0.15, 32, 20), bulbMat, lx, ly - 0.02, lz);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xff8a40, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    const beam = add(new THREE.CylinderGeometry(0.22, 0.8, ly - TOP - 0.1, 40, 1, true), beamMat, lx, (ly + TOP) / 2 - 0.05, lz);
    beam.castShadow = false; beam.userData.noFrame = true;
    // 휴대용 선풍기(오른쪽에서 수면으로)
    const fan = new THREE.Group(); g.add(fan);
    const pink = glossMat(0x2456c4);
    add(new THREE.CylinderGeometry(0.06, 0.075, 0.5, 20), pink, 0, -0.42, 0, fan);
    add(new THREE.TorusGeometry(0.24, 0.02, 12, 64), pink, 0, 0, 0, fan).rotation.y = Math.PI / 2;
    const blades = new THREE.Group(); fan.add(blades);
    for (let i = 0; i < 4; i++) { const b = add(new THREE.SphereGeometry(0.1, 24, 16), glossMat(0xdfe8ff), 0, Math.cos(i * Math.PI / 2) * 0.11, Math.sin(i * Math.PI / 2) * 0.11, blades); b.scale.set(0.18, 1.1, 0.65); b.rotation.x = i * Math.PI / 2; }
    add(new THREE.SphereGeometry(0.05, 20, 14), pink, 0, 0, 0, blades);
    const windMat = new THREE.MeshBasicMaterial({ color: 0x5aa7ff, transparent: true, opacity: 0.8, depthWrite: false });
    const winds = Array.from({ length: 7 }, (_, i) => { const w = add(new THREE.BoxGeometry(0.22, 0.014, 0.014), windMat, 0, 0, 0); w.castShadow = false; w.userData.noFrame = true; return w; });
    const a = label('적외선 전등', { size: 0.18 }); a.position.set(lx - 0.8, ly + 0.12, lz); g.add(a);
    const f = label('선풍기', { size: 0.17 }); f.position.set(TX + TW / 2 + 0.25, TOP + 0.9, 0); g.add(f);
    const s = label('온도 센서', { size: 0.17 }); s.position.set(TX + 0.75, TOP + 0.75, TD / 2); g.add(s);
    const r = label('기록 장치', { size: 0.17 }); r.position.set(2.0, 1.48, -0.3); g.add(r);

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c;
      const k = ran ? 1 : running ? smooth(0.5, DUR - 0.5, t) : 0;
      const vals = valuesAt(c, k);
      paintWater(vals);
      const shown = ran ? R[c].slice(1) : running ? vals.map((v) => v.toFixed(1)) : c ? R[c - 1].slice(1) : depths.map(() => '?');
      paintBoard(shown);
      const lamp = c > 0 && (ran || running);
      bulbMat.emissiveIntensity = lamp ? 1.4 : 0;
      beamMat.opacity = lamp ? 0.14 : 0;
      const wind = c === 2 && (ran || running);
      const time = ran ? DUR + t : running ? t : 0;
      const near = c === 2 ? 1 : 0;
      fan.position.set(TX + TW / 2 + 0.2, TOP + 0.4 - (1 - near) * 0.02, 0.05);
      fan.rotation.set(0, -0.75, 0.24);
      blades.rotation.x = wind ? time * 22 : 0;
      winds.forEach((w, i) => {
        w.visible = wind;
        const life = (time * 1.3 + i / winds.length) % 1;
        w.position.set(TX + TW / 2 - 0.1 - life * 1.3, TOP + 0.34 - life * 0.25, -0.3 + ((i * 3) % 7) * 0.11);
        w.rotation.z = 0.2;
      });
      const p = surfGeo.attributes.position;
      const amp = wind ? 0.026 : 0.004;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i);
        p.setY(i, amp * Math.sin(x * 11 + time * 7 + z * 5) + amp * 0.5 * Math.sin(z * 17 - time * 5));
      }
      p.needsUpdate = true; surfGeo.computeVertexNormals();
    };
    return g;
  };

  const COL = ['#6b7a99', '#c2452d', '#2456c4'];
  const graph = (rows) => {
    const v0 = Math.floor(lo) - 1, v1 = Math.ceil(hi) + 1;
    const x = (v) => 44 + ((v - v0) / (v1 - v0)) * 250, y = (d) => 30 + (d / 10) * 150;
    const grid = depths.map((d) => `<line x1="44" y1="${y(d)}" x2="294" y2="${y(d)}" stroke="#e0e9f8"/><text x="38" y="${y(d) + 4}" text-anchor="end">${d}</text>`).join('')
      + Array.from({ length: Math.floor((v1 - v0) / 2) + 1 }, (_, i) => v0 + i * 2).map((v) => `<text x="${x(v)}" y="196" text-anchor="middle">${v}</text>`).join('');
    const lines = rows.map((r) => {
      const i = R.findIndex((q) => q[0] === r.cells[0]);
      const pts = depths.map((d, j) => `${x(Number(r.cells[j + 1]))},${y(d)}`);
      return `<polyline points="${pts.join(' ')}" fill="none" stroke="${COL[i]}" stroke-width="2.5"${i === 0 ? ' stroke-dasharray="5 4"' : ''}/>${pts.map((p) => `<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="3.5" fill="${COL[i]}"/>`).join('')}`;
    }).join('');
    const legend = rows.map((r, n) => { const i = R.findIndex((q) => q[0] === r.cells[0]); return `<rect x="${12 + n * 103}" y="208" width="12" height="4" fill="${COL[i]}"/><text x="${28 + n * 103}" y="214" font-size="10.5">${r.cells[0].replace('(℃)', '')}</text>`; }).join('');
    return `<svg viewBox="0 0 320 222" role="img" aria-label="깊이에 따른 수온 그래프" font-size="12" fill="#1b2340">${grid}<line x1="44" y1="30" x2="300" y2="30" stroke="#1b2340"/><line x1="44" y1="30" x2="44" y2="186" stroke="#1b2340"/>${lines}<text x="316" y="20" text-anchor="end">수온(℃)</text><text x="4" y="20">깊이(cm)</text>${legend}</svg>`;
  };

  return {
    aria: '수조의 깊이 다섯 곳에 온도 센서를 두고 전등과 선풍기를 쓰며 수온을 재는 3D 실험.',
    controls: [{ key: 'c', label: '실험 단계', options: R.map((r, i) => [i, r[0].replace('(℃)', '')]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.03, phi: 1.25, frame: [[-2.35, 0, -0.6], [2.65, 2.85, 0.6]] } },
    readouts: depths.map((d, i) => [`d${i}`, `${d} cm(℃)`]),
    read: (s) => Object.fromEntries(R[s.c].slice(1).map((v, i) => [`d${i}`, v])),
    live: (s, t) => Object.fromEntries(valuesAt(s.c, smooth(0.5, DUR - 0.5, t)).map((v, i) => [`d${i}`, s.c ? '재는 중' : v.toFixed(1)])),
    runLabel: (s) => ['처음 수온 재기', '전등 켜고 15분 비추기', '바람 3분 보내기'][s.c],
    duration: () => DUR,
    idle: () => true,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    after: graph,
    tips: {
      ready: (s) => ['깊이마다 처음 수온은 같을까요?', '위에서 전등을 비추면 깊이마다 수온이 어떻게 달라질까요?', '전등을 켠 채 수면에 바람을 보내면 위쪽 수온은 어떻게 될까요?'][s.c],
      running: (s) => ['센서의 값을 읽어요.', '전등의 빛이 수면 위에서 들어가요.', '선풍기 바람이 수면을 흔들어요.'][s.c],
      done: () => '깊이별 수온을 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 단계를 모두 적었어요. 그래프에서 깊이에 따른 수온이 단계마다 어떻게 다른지 살펴봐요.',
    note: '15분과 3분은 짧게 줄여 보여 줘요. 물의 색은 온도가 높을수록 빨갛게 나타냈어요. 실제 실험에서는 전등 갓이 뜨겁고 젖은 손으로 전선을 만지지 않아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
