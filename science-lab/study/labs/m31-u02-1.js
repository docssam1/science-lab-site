// 중3 날씨와 기후변화 · 탐구 1 — 검은 알루미늄 컵을 전구로 비추며 온도가 일정해질 때까지 재기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth } from './util.js';

const DUR = 3.4;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
const LX = -1.25, CX = 0.75;

export function spec(Q) {
  const times = Q.table.head.slice(1), temps = Q.table.rows[0].slice(1);
  const nums = temps.map(Number);
  const lo = Math.floor(Math.min(...nums) / 10) * 10, hi = Math.ceil(Math.max(...nums) / 10) * 10 + 0;

  const build = ({ THREE, mat, glossMat, label, labTable, ruler, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(5.4, 2.8));
    const add = (geo, m, x, y, z, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; to.add(o); return o; };
    const chrome = mat(0xdfe4ec, { metalness: 0.9, roughness: 0.18 }), iron = glossMat(0x2f3b55);
    const H = 0.62;
    // 백열전등: 받침 + 기둥 + 갓 + 유리 전구
    add(new THREE.CylinderGeometry(0.3, 0.36, 0.09, 48), iron, LX - 0.22, 0.045, 0);
    add(new THREE.CylinderGeometry(0.035, 0.035, H - 0.1, 20), chrome, LX - 0.22, H / 2, 0);
    const shade = add(new THREE.CylinderGeometry(0.13, 0.27, 0.3, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: 0x2f3b55, metalness: 0.4, roughness: 0.3, clearcoat: 1, side: THREE.DoubleSide }), LX - 0.17, H, 0);
    shade.rotation.z = Math.PI / 2;
    add(new THREE.SphereGeometry(0.16, 32, 24), chrome, LX - 0.27, H, 0).scale.x = 0.7;
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xfff6d8, transparent: true, opacity: 0.55, roughness: 0.05, clearcoat: 1, emissive: 0xffc23c, emissiveIntensity: 0 });
    add(new THREE.SphereGeometry(0.19, 32, 24), glass, LX + 0.04, H, 0);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffc94a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.2, CX - LX - 0.5, 40, 1, true), beamMat);
    beam.rotation.z = -Math.PI / 2; beam.position.set((LX + CX) / 2, H, 0); beam.userData.noFrame = true; g.add(beam);
    // 검은 알루미늄 컵과 뚜껑
    add(new THREE.CylinderGeometry(0.42, 0.42, 0.07, 48), glossMat(0xc9a064, { roughness: 0.5 }), CX, 0.035, 0);
    const black = new THREE.MeshPhysicalMaterial({ color: 0x15171c, metalness: 0.75, roughness: 0.42, clearcoat: 0.25 });
    add(new THREE.CylinderGeometry(0.34, 0.3, 0.76, 64), black, CX, 0.45, 0);
    add(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 64), mat(0x8a929f, { metalness: 0.85, roughness: 0.3 }), CX, 0.87, 0);
    add(new THREE.TorusGeometry(0.345, 0.012, 8, 64), chrome, CX, 0.825, 0).rotation.x = Math.PI / 2;
    // 뚜껑에 꽂은 온도계
    const Y0 = 1.08, Y1 = 2.15;
    const yOf = (v) => Y0 + ((v - lo) / (hi - lo)) * (Y1 - Y0);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 24), iron, CX, 0.94, 0);
    const tube = new THREE.MeshPhysicalMaterial({ color: 0xdbeeff, transparent: true, opacity: 0.35, roughness: 0.04, clearcoat: 1, depthWrite: false });
    add(new THREE.CylinderGeometry(0.052, 0.052, 1.4, 24), tube, CX, 1.6, 0).renderOrder = 4;
    add(new THREE.SphereGeometry(0.052, 20, 14), tube, CX, 2.3, 0);
    const red = new THREE.MeshStandardMaterial({ color: 0xd8342a, emissive: 0xd8342a, emissiveIntensity: 0.3, roughness: 0.25 });
    const column = add(new THREE.CylinderGeometry(0.022, 0.022, 1, 16), red, CX, 1.1, 0);
    const cvS = document.createElement('canvas'); cvS.width = 160; cvS.height = 512;
    const sc = cvS.getContext('2d'), stex = new THREE.CanvasTexture(cvS); stex.colorSpace = THREE.SRGBColorSpace; stex.anisotropy = 8;
    const sTop = Y1 + 0.1, sBot = Y0 - 0.1;
    const paintScale = () => {
      sc.fillStyle = '#fdfdf8'; sc.fillRect(0, 0, 160, 512);
      sc.strokeStyle = sc.fillStyle = '#1b2340'; sc.textAlign = 'left'; sc.textBaseline = 'middle'; sc.font = FONT(40);
      for (let v = lo; v <= hi; v += 2) {
        const py = ((sTop - yOf(v)) / (sTop - sBot)) * 512, big = (v - lo) % 10 === 0;
        sc.lineWidth = big ? 6 : 3; sc.beginPath(); sc.moveTo(0, py); sc.lineTo(big ? 50 : 30, py); sc.stroke();
        if (big) sc.fillText(String(v), 60, py + 2);
      }
      stex.needsUpdate = true;
    };
    paintScale(); document.fonts?.load(FONT(40), '0').then(paintScale).catch(() => {});
    add(new THREE.PlaneGeometry(0.32, sTop - sBot), new THREE.MeshBasicMaterial({ map: stex, toneMapped: false }), CX + 0.23, (sTop + sBot) / 2, -0.04);
    // 거리 20 cm를 재는 자(전구에서 컵까지)
    const r = ruler({ cm: 20, unit: (CX - LX) / 20, vertical: false, width: 0.38 });
    r.rotation.x = -0.28; r.position.set((LX + CX) / 2, 0.02, 0.72); g.add(r);
    // 초시계와 온도 표시판
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 384;
    const c = cv.getContext('2d'), dtex = new THREE.CanvasTexture(cv); dtex.colorSpace = THREE.SRGBColorSpace; dtex.anisotropy = 8;
    const BX = 1.95;
    add(roundedBoxGeometry(1.1, 0.88, 0.14, 0.06), iron, BX, 0.62, -0.1);
    add(new THREE.CylinderGeometry(0.2, 0.25, 0.18, 32), iron, BX, 0.09, -0.1);
    add(new THREE.PlaneGeometry(0.98, 0.74), new THREE.MeshBasicMaterial({ map: dtex, toneMapped: false }), BX, 0.62, -0.028);
    let last = '';
    const show = (time, temp) => {
      const key = `${time}|${temp}`; if (key === last) return; last = key;
      c.fillStyle = '#0f1738'; c.fillRect(0, 0, 512, 384);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#9fb4ee'; c.font = FONT(44); c.fillText('초시계', 256, 52);
      c.fillStyle = '#ffffff'; c.font = FONT(86); c.fillText(time, 256, 122);
      c.fillStyle = '#9fb4ee'; c.font = FONT(44); c.fillText('컵 속 온도', 256, 226);
      c.fillStyle = '#ffd35a'; c.font = FONT(96); c.fillText(temp, 256, 312);
      dtex.needsUpdate = true;
    };
    document.fonts?.load(FONT(86), '가0').then(() => { last = ''; }).catch(() => {});
    const a = label('전등', { size: 0.19 }); a.position.set(LX - 0.3, H + 0.55, 0); g.add(a);
    const b = label('검은 알루미늄 컵', { size: 0.17 }); b.position.set(CX - 0.85, 1.25, 0); g.add(b);
    const d = label('20 cm', { size: 0.17 }); d.position.set((LX + CX) / 2, 0.56, 0.72); g.add(d);

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, prev = Math.max(0, i - 1);
      const k = ran ? 1 : running ? smooth(0.3, DUR - 0.4, t) : 0;
      const from = nums[prev], temp = from + (nums[i] - from) * k;
      const top = yOf(temp);
      column.scale.y = top - 0.9; column.position.y = (top + 0.9) / 2;
      const on = i > 0 && (ran || running);
      glass.emissiveIntensity = on ? 1.6 : 0;
      glass.opacity = on ? 0.95 : 0.4;
      beamMat.opacity = on ? 0.16 : 0;
      const done = ran;
      const time = done ? times[i] : running ? '…' : i ? times[prev] : '0';
      const val = done ? temps[i] : running ? '…' : i ? temps[prev] : '?';
      show(`${time}${time === '…' ? '' : '분'}`, `${val}${val === '…' || val === '?' ? '' : ' ℃'}`);
    };
    return g;
  };

  const graph = (rows) => {
    const T = times.map(Number), tMax = T[T.length - 1];
    const x = (m) => 44 + (m / tMax) * 250, y = (v) => 170 - ((v - lo) / (hi - lo)) * 140;
    const ys = []; for (let v = lo; v <= hi; v += 5) ys.push(v);
    const grid = ys.map((v) => `<line x1="${x(0)}" y1="${y(v)}" x2="${x(tMax)}" y2="${y(v)}" stroke="#e0e9f8"/><text x="36" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')
      + T.map((m) => `<text x="${x(m)}" y="186" text-anchor="middle">${m}</text>`).join('');
    const pts = rows.map((r) => [Number(r.cells[0]), Number(r.cells[1])]).sort((a, b) => a[0] - b[0]);
    const line = pts.length > 1 ? `<polyline points="${pts.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" stroke="#c2452d" stroke-width="2.5"/>` : '';
    return `<svg viewBox="0 0 320 206" role="img" aria-label="시간에 따른 컵 속 온도 그래프" font-size="12" fill="#1b2340">${grid}<line x1="${x(0)}" y1="${y(lo)}" x2="${x(tMax) + 8}" y2="${y(lo)}" stroke="#1b2340"/><line x1="${x(0)}" y1="${y(lo)}" x2="${x(0)}" y2="16" stroke="#1b2340"/>${line}${pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="4.5" fill="#c2452d"/>`).join('')}<text x="316" y="202" text-anchor="end">시간(분)</text><text x="6" y="12">온도(℃)</text></svg>`;
  };

  return {
    aria: '백열전등에서 20 cm 떨어진 검은 알루미늄 컵의 온도를 2분마다 재는 3D 실험.',
    controls: [{ key: 'c', label: '잴 시각', options: times.map((m, i) => [i, `${m}분`]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.08, frame: [[-1.85, 0, -0.5], [2.5, 2.35, 0.95]] } },
    readouts: [['m', '시간'], ['v', '컵 속 온도']],
    read: (s) => ({ m: `${times[s.c]}분`, v: `${temps[s.c]} ℃` }),
    live: (s) => ({ m: `${times[s.c]}분`, v: '재는 중' }),
    runLabel: (s) => (s.c ? `${times[s.c]}분까지 비추기` : '처음 온도 재기'),
    duration: () => DUR,
    columns: [Q.table.head[0], Q.table.rows[0][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [times[s.c], temps[s.c]] }),
    after: graph,
    tips: {
      ready: (s) => (s.c ? `전등을 계속 비추면 ${times[s.c]}분에는 온도가 어떻게 될까요?` : '전등을 켜기 전의 온도를 먼저 재요.'),
      running: (s) => (s.c ? '전등의 빛을 받는 동안 온도계를 지켜봐요.' : '온도계의 눈금을 읽어요.'),
      done: () => '시간과 온도를 「표에 적기」로 남겨요.',
    },
    autoList: times.map((_, i) => ({ c: i })),
    autoEnd: '일곱 번을 모두 적었어요. 그래프에서 온도가 어떻게 달라지다가 어떻게 되는지 살펴봐요.',
    note: '2분 간격의 시간을 짧게 줄여서 보여 줘요. 전등과 컵은 뜨거우니 실제 실험에서는 만지지 않아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
