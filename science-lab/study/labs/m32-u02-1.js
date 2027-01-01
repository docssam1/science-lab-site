// 중3 생식과 유전 · 탐구 1 — 한천 조각을 수산화 나트륨 수용액에 넣었다가 잘라 물든 두께 견주기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.4;
// 1 cm가 차지하는 길이
const CM = 0.46;
const BX = -1.0, TX = 0.85;

export function spec(Q) {
  const head = Q.table.head, R = Q.table.rows;
  const idx = [1, 2, 3];
  const plain = (s) => s.replace(/\[\[|\]\]/g, '');
  const side = (i) => parseFloat(head[i]);
  const thick = (i) => Number(R[0][i]);

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, beaker, ruler }) => {
    const g = new THREE.Group();
    g.add(labTable(5.4, 2.2));
    const font = (px) => `800 ${px}px "Pretendard Variable", Pretendard, sans-serif`;
    const canvasMesh = (w, h, pw, ph) => {
      const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
      const c = cv.getContext('2d');
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
      m.userData.text = (text, bg = '#fdfdf8', fg = '#1b2340') => {
        const key = text + bg; if (m.userData.key === key) return; m.userData.key = key;
        c.fillStyle = bg; c.fillRect(0, 0, pw, ph); c.strokeStyle = '#2f3b55'; c.lineWidth = 8; c.strokeRect(4, 4, pw - 8, ph - 8);
        let f = ph * 0.54; c.font = font(f); const tw = c.measureText(text).width; if (tw > pw * 0.9) { f *= (pw * 0.9) / tw; c.font = font(f); }
        c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, pw / 2, ph / 2 + 2); t.needsUpdate = true;
      };
      return m;
    };
    const card = (text, w, h, x, y, z) => { const m = canvasMesh(w, h, 400, Math.round(400 * h / w)); m.userData.text(text); m.position.set(x, y, z); m.rotation.x = -0.4; g.add(m); return m; };

    const cup = beaker({ r: 0.62, h: 1.3, level: 1.02, tint: 0xa9ddf6, opacity: 0.2 }); cup.position.set(BX - 0.2, 0, 0); g.add(cup);
    card('수산화 나트륨 수용액', 1.3, 0.22, BX - 0.2, 0.15, 0.82);
    const timer = card('', 0.6, 0.24, BX - 1.1, 0.18, 0.55);

    // 자를 때 쓰는 흰 타일
    const tile = new THREE.Mesh(roundedBoxGeometry(3.1, 0.07, 1.4, 0.03), glossMat(0xf4f6fa, { roughness: 0.3 })); tile.position.set(TX + 0.72, 0.035, 0.02); tile.receiveShadow = true; g.add(tile);
    const top = 0.07;

    // 한천 조각: 앞뒤 두 쪽
    const skinM = new THREE.MeshPhysicalMaterial({ color: 0xf2f0e4, roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.2, transparent: true, opacity: 0.96 });
    const faces = idx.map((i) => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 600;
      const c = cv.getContext('2d');
      const b = (thick(i) / side(i)) * 600;
      c.fillStyle = '#e1247f'; c.fillRect(0, 0, 600, 600);
      c.fillStyle = '#f4f1e2'; c.fillRect(b, b, 600 - b * 2, 600 - b * 2);
      c.strokeStyle = 'rgba(225,36,127,0.35)'; c.lineWidth = 10; c.strokeRect(b + 5, b + 5, 590 - b * 2, 590 - b * 2);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return new THREE.MeshBasicMaterial({ map: t, toneMapped: false });
    });
    const halves = [1, -1].map((sign) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), skinM); m.castShadow = true; g.add(m);
      return { m, sign };
    });
    const edges = halves.map((h) => { const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: 0x8d8a78, transparent: true, opacity: 0.6 })); h.m.add(e); return e; });

    // 칼
    const knife = new THREE.Group(); g.add(knife);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 0.018), new THREE.MeshStandardMaterial({ color: 0xe6ebf2, metalness: 0.9, roughness: 0.18 })); blade.castShadow = true; knife.add(blade);
    const handle = new THREE.Mesh(roundedBoxGeometry(0.55, 0.18, 0.09, 0.04), glossMat(0x2456c4)); handle.position.x = 1.0; knife.add(handle);

    // 잘라 놓은 쪽을 재는 자
    const rl = ruler({ cm: 4, unit: CM, vertical: false, width: 0.38 }); g.add(rl);
    const names = idx.map((i) => card(`한 변 ${head[i]}`, 0.72, 0.22, TX, 0.17, 0.95));

    const cA = new THREE.Color(0xf2f0e4), cB = new THREE.Color(0xe1247f);
    let lastKey = '';
    g.userData.set = (state, t, { running, ran }) => {
      const i = state.s, s = side(i) * CM, p = ran ? DUR : running ? t : 0;
      names.forEach((m, k) => { m.visible = idx[k] === i; });
      timer.userData.text(`${Math.round(smooth(1.0, 2.6, p) * 10)}분`, '#c8ead6', '#0d3b2a');
      skinM.color.copy(cA).lerp(cB, smooth(1.0, 2.4, p));
      // 조각의 길: 비커 위 → 용액 속 → 다시 위 → 타일
      const dip = smooth(0.25, 0.95, p), lift = smooth(2.7, 3.1, p), over = smooth(3.1, 3.65, p);
      const inY = 0.08 + s / 2, highY = 1.45 + s / 2;
      let x = BX - 0.2, y = highY + (inY - highY) * dip;
      y = y + (highY + 0.1 - y) * lift;
      x += (TX - x) * over;
      y += (top + s / 2 - y) * over + Math.sin(Math.PI * over) * 0.35;
      const cut = smooth(4.35, 5.2, p);
      const done = cut > 0;
      halves.forEach((h, k) => {
        const m = h.m;
        m.scale.set(s, s, s / 2);
        // 자르면 드러나는 면에만 단면 무늬를 붙인다
        const inner = h.sign > 0 ? 5 : 4;
        const face = faces[i - 1];
        const key = `${i}${k}`;
        if (m.userData.key !== key) { m.userData.key = key; m.material = [0, 1, 2, 3, 4, 5].map((n) => (n === inner ? face : skinM)); }
        if (h.sign < 0) {
          // 뒤쪽은 제자리에서 자른 면이 앞을 본다
          m.position.set(x, y, -s / 4);
          m.rotation.set(0, 0, 0);
        } else {
          // 앞쪽은 옆으로 옮겨 자른 면이 위로 가게 눕힌다
          const nx = TX + s / 2 + s / 2 + 0.2;
          m.position.set(x + (nx - x) * cut, y + (top + s / 4 - y) * cut + Math.sin(Math.PI * cut) * (s * 0.7), s / 4 + (0.0 - s / 4) * cut);
          m.rotation.set(cut * Math.PI / 2, 0, 0);
        }
        edges[k].visible = true;
      });
      const chop = smooth(3.75, 4.15, p), away = smooth(4.15, 4.4, p);
      knife.visible = p > 3.5 && p < 4.5;
      knife.position.set(TX + 0.15, top + s + 0.5 - chop * (s + 0.34) + away * (s + 0.6), 0);
      rl.visible = p > 4.8;
      rl.position.set(TX - s / 2 - rl.xOf(0), top, Math.max(0.46, s / 4 + 0.22));
    };
    return g;
  };
  return {
    aria: '페놀프탈레인을 넣어 굳힌 한천 조각을 수산화 나트륨 수용액에 10분 두었다가 가운데를 잘라 보는 3D.',
    controls: [{ key: 's', label: head[0], options: idx.map((i) => [i, head[i]]) }],
    initial: { s: 1 },
    scene: { build, view: { theta: 0.02, phi: 1.08, frame: [[-2.5, 0, -0.6], [3.15, 1.9, 1.05]] } },
    readouts: R.map((r, k) => [`r${k}`, plain(r[0])]),
    read: (s) => Object.fromEntries(R.map((r, k) => [`r${k}`, r[s.s]])),
    live: () => Object.fromEntries(R.map((_, k) => [`r${k}`, '?'])),
    runLabel: '용액에 넣었다가 잘라 보기',
    duration: () => DUR,
    columns: [head[0], ...R.map((r) => plain(r[0]))],
    row: (s) => ({ id: s.s, order: s.s, cells: [head[s.s], ...R.map((r) => r[s.s])] }),
    tips: {
      ready: (s) => `한 변이 ${head[s.s]}인 조각이에요. 10분 뒤 자르면 어디까지 붉게 물들까요?`,
      running: () => '용액에 10분 두었다가 꺼내 가운데를 잘라요.',
      done: () => '자른 면의 물든 두께를 보고 「표에 적기」를 눌러요.',
    },
    autoList: idx.map((s) => ({ s })),
    autoEnd: '세 조각을 모두 적었어요. 물든 두께와 남은 속을 견줘 봐요.',
    note: '10분을 몇 초로 줄여서 보여 줘요. 조각과 자는 같은 비율로 키웠어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
