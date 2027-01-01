// 중2 물질의 특성 · 탐구 1 — 물과 소금물을 함께 가열하며 온도를 재고 가열 곡선을 그리기.
import { mountLabFrame } from '../lab-frame.js';
import { FIGC } from '../../data/textbook/m21-u01.fig-c.js';
import { clamp, smooth, swapLabel } from './util.js';

export function spec(Q) {
  const times = Q.table.head.slice(1);
  const W = Q.table.rows[0].slice(1), S = Q.table.rows[1].slice(1);
  const name = Q.table.rows.map((r) => r[0].split('(°C)')[0].trim());
  const unit = '°C';
  const dur = (i) => (i ? 1.4 + i * 0.6 : 1.2);
  // 표의 두 값 사이를 잇는다(k는 표의 칸 번호, 소수 가능)
  const at = (arr, k) => { const a = Math.floor(k), b = Math.min(arr.length - 1, a + 1); return Number(arr[a]) + (Number(arr[b]) - Number(arr[a])) * (k - a); };
  const pos = (state, t, running, ran) => (ran ? state.i : running ? state.i * clamp((t - 0.6) / Math.max(0.01, dur(state.i) - 0.8)) : 0);

  const build = ({ THREE, mat, label, labTable, beaker, hotPlate, thermometer, puffCloud, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(4.9, 2.2));
    const bubbleMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.6, clearcoat: 1, envMapIntensity: 2.4, emissive: 0x88aacc, emissiveIntensity: 0.25, depthWrite: false });
    const station = [[-1.52, W, 0x3f9ff0], [-0.42, S, 0x52c6c0]].map(([x, data, tint], n) => {
      const u = new THREE.Group(); u.position.set(x, 0, 0); g.add(u);
      const plate = hotPlate(); u.add(plate);
      const pot = beaker({ r: 0.46, h: 0.86, level: 0.52, tint, opacity: 0.4 }); pot.position.set(0, plate.topY, -0.05); u.add(pot);
      const th = thermometer({ min: 0, max: 120, h: 1.85, temp: Number(data[0]) }); th.position.set(0.12, plate.topY - 0.02, -0.08); u.add(th);
      // 끓임쪽
      for (let i = 0; i < 6; i++) {
        const chip = new THREE.Mesh(new THREE.DodecahedronGeometry(0.035), mat(0xf4efe4, { roughness: 0.9 }));
        chip.position.set(Math.cos(i * 2.4) * 0.22 - 0.06, plate.topY + 0.09, -0.05 + Math.sin(i * 2.4) * 0.2); chip.rotation.set(i, i * 2, 0); u.add(chip);
      }
      const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), bubbleMat, 70);
      bubbles.frustumCulled = false; bubbles.renderOrder = 5; bubbles.userData.noFrame = true; u.add(bubbles);
      const steam = puffCloud(36, { color: 0xffffff, opacity: 0.8, soft: 0.8 }); g.add(steam);
      const tag = swapLabel(THREE, label, { size: 0.2 }); tag.position.set(x, 2.38, 0); g.add(tag);
      return { x, data, plate, th, bubbles, steam, tag, n, surface: plate.topY + 0.52 };
    });

    // 가열 곡선 판
    const cv = document.createElement('canvas'); cv.width = 900; cv.height = 740;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const board = new THREE.Group(); board.position.set(1.33, 0, 0); board.rotation.y = -0.1; g.add(board);
    const frame = new THREE.Mesh(roundedBoxGeometry(2.14, 1.78, 0.07, 0.03), mat(0x2f3b55, { roughness: 0.4 })); frame.position.y = 1.01; frame.castShadow = true;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.06, 1.694), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.set(0, 1.01, 0.037);
    const leg = new THREE.Mesh(roundedBoxGeometry(0.8, 0.12, 0.34, 0.03), mat(0x2f3b55, { roughness: 0.4 })); leg.position.y = 0.06;
    board.add(frame, face, leg);
    let shown = '';
    const X = (k) => 130 + (k / (times.length - 1)) * 720, Y = (v) => 640 - (v / 120) * 540;
    const draw = (k, sel) => {
      const key = `${k.toFixed(2)}|${sel}`; if (key === shown) return; shown = key;
      const c = cv.getContext('2d');
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 900, 740);
      c.strokeStyle = '#dbe3f0'; c.lineWidth = 2; c.fillStyle = '#1b2340'; c.font = '800 46px Pretendard, sans-serif';
      for (let v = 0; v <= 120; v += 20) { c.beginPath(); c.moveTo(130, Y(v)); c.lineTo(860, Y(v)); c.stroke(); c.textAlign = 'right'; c.fillText(String(v), 112, Y(v) + 16); }
      c.textAlign = 'center';
      times.forEach((m, i) => { c.beginPath(); c.moveTo(X(i), 100); c.lineTo(X(i), 640); c.stroke(); c.fillText(m, X(i), 690); });
      c.fillText('가열 시간(분)', 500, 735);
      c.textAlign = 'left'; c.fillText('온도(°C)', 14, 56);
      [[W, '#1f6fd0'], [S, '#e0721c']].forEach(([data, color], n) => {
        c.strokeStyle = c.fillStyle = color; c.lineWidth = 12; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(X(0), Y(Number(data[0])));
        for (let i = 1; i <= Math.floor(k); i++) c.lineTo(X(i), Y(Number(data[i])));
        c.lineTo(X(k), Y(at(data, k))); c.stroke();
        for (let i = 0; i <= Math.floor(k + 0.001); i++) {
          c.beginPath();
          if (n) c.rect(X(i) - 10, Y(Number(data[i])) - 10, 20, 20); else c.arc(X(i), Y(Number(data[i])), 12, 0, Math.PI * 2);
          c.fill();
        }
        c.beginPath(); if (n) c.rect(330 + n * 240 - 10, 30, 20, 20); else c.arc(330, 40, 12, 0, Math.PI * 2); c.fill();
        c.fillText(name[n], 350 + n * 240, 56);
      });
      c.setLineDash([10, 10]); c.strokeStyle = '#243184'; c.lineWidth = 3; c.beginPath(); c.moveTo(X(sel), 100); c.lineTo(X(sel), 640); c.stroke(); c.setLineDash([]);
      tex.needsUpdate = true;
    };
    const dummy = new THREE.Object3D();
    const rnd = (i) => Math.abs(Math.sin(i * 91.7 + 2.3) * 43758.5453) % 1;

    g.userData.set = (state, t, { running, ran }) => {
      const k = pos(state, t, running, ran);
      const now = ran ? dur(state.i) + 0.4 : running ? t : 0;
      const heating = running && state.i > 0 && t > 0.2;
      draw(k, state.i);
      station.forEach((s) => {
        const temp = at(s.data, k);
        s.plate.setOn(heating || (ran && state.i > 0));
        s.th.setTemp(temp);
        s.tag.set(`${name[s.n]} ${Math.round(temp)} ${unit}`);
        const boil = temp >= 99.5 ? 1 : 0.22 * smooth(70, 99, temp);
        const count = Math.round(70 * boil);
        for (let i = 0; i < count; i++) {
          const u = (rnd(i) + now * (1.1 + rnd(i + 5))) % 1;
          const a = rnd(i + 11) * Math.PI * 2, r = Math.sqrt(rnd(i + 23)) * 0.34;
          dummy.position.set(Math.cos(a) * r, s.plate.topY + 0.08 + u * 0.44, -0.05 + Math.sin(a) * r);
          dummy.scale.setScalar((boil === 1 ? 0.02 + rnd(i + 31) * 0.03 : 0.012 + rnd(i + 31) * 0.012) * (0.6 + 0.6 * u));
          dummy.updateMatrix(); s.bubbles.setMatrixAt(i, dummy.matrix);
        }
        s.bubbles.count = count; s.bubbles.instanceMatrix.needsUpdate = true;
        let m = 0;
        const hot = smooth(60, 100, temp);
        for (let i = 0; i < 36 && hot > 0.02; i++) {
          const u = (i * 0.618 + now * 0.5) % 1;
          s.steam.userData.set(m++, s.x + Math.sin(i * 5.1) * 0.24 * (0.5 + u), s.surface + 0.42 + u * 0.75, -0.05 + Math.cos(i * 2.9) * 0.2, 0.12 + u * 0.2, 0.75 * hot * (1 - u));
        }
        s.steam.userData.commit(m);
      });
    };
    return g;
  };
  return {
    aria: '가열 장치 두 개에 물 비커와 소금물 비커를 올리고 온도계로 온도를 재며 옆의 판에 가열 곡선을 그리는 3D.',
    controls: [{ key: 'i', label: '가열 시간', options: times.map((m, i) => [i, `${m}분`]) }],
    initial: { i: 0 },
    scene: { build, view: { theta: 0, phi: 1.25, frame: [[-2.1, 0, -0.45], [2.4, 2.5, 0.5]] } },
    readouts: [['w', Q.table.rows[0][0]], ['s', Q.table.rows[1][0]]],
    read: (s) => ({ w: W[s.i], s: S[s.i] }),
    live: (s, t) => ({ w: String(Math.round(at(W, pos(s, t, true, false)))), s: String(Math.round(at(S, pos(s, t, true, false)))) }),
    runLabel: (s) => (s.i ? `${times[s.i]}분 동안 가열하기` : '처음 온도 재기'),
    duration: (s) => dur(s.i),
    columns: [Q.table.head[0], Q.table.rows[0][0], Q.table.rows[1][0]],
    row: (s) => ({ id: s.i, order: s.i, cells: [times[s.i], W[s.i], S[s.i]] }),
    after: (rows) => (rows.length < times.length ? '<p class="lab-empty">시간을 모두 적으면 식힐 때의 온도 변화 그래프가 나와요.</p>'
      : `<figure style="margin:8px 0 0;max-width:420px">${FIGC[Q.resultFig]().replace('<svg ', '<svg style="width:100%;height:auto" ')}<figcaption>${Q.resultCap}</figcaption></figure>`),
    tips: {
      ready: (s) => (s.i ? `두 비커를 함께 ${times[s.i]}분 동안 가열해요. 두 온도는 같을까요, 다를까요?` : '가열하기 전이에요. 먼저 처음 온도를 재요.'),
      running: () => '온도계와 거품, 옆 판의 그래프를 살펴봐요.',
      done: () => '두 온도를 견주고 「표에 적기」를 눌러요.',
    },
    autoList: times.map((_, i) => ({ i })),
    autoEnd: '모두 적었어요. 끓기 시작한 뒤 두 곡선의 모양이 어떻게 다른지 견줘 봐요.',
    note: '가열 시간은 몇 초로 줄여 보여 줘요. 식히는 실험의 결과는 표를 다 채우면 그래프로 볼 수 있어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
