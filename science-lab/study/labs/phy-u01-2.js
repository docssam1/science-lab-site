// 고2 물리 힘과 에너지 · 탐구 2 — 빗면을 내려오는 수레를 촬영해 0.2초마다 위치와 평균 속도 읽기.
import { mountLabFrame } from '../lab-frame.js';

// 수레의 앞쪽이 출발하는 자리(레일 위 거리), 1 cm의 화면 길이, 레일 길이, 기울기
const START = 0.92, CM = 0.052, LEN = 3.9, TILT = 0.15;
// 실제 1초를 화면에서 몇 초로 보여 줄지
const SLOW = 2.6;

export function spec(Q) {
  const times = Q.table.head.slice(1);
  const pos = Q.table.rows[0].slice(1), vel = Q.table.rows[1].slice(1);
  const T = times.map(Number);
  const LAST = T.length - 1;
  const total = Number(pos[LAST]);
  // 등가속도: 위치는 시간의 제곱에 비례(표의 마지막 값에 맞춘다)
  const posAt = (s) => total * (s / T[LAST]) ** 2;
  const dur = (i) => 0.8 + T[i] * SLOW;
  const clockAt = (i, t) => Math.max(0, Math.min(T[i], (t - 0.6) / SLOW));

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry, track, cart }) => {
    const g = new THREE.Group();
    g.add(labTable(5.4, 2.4));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const part = (geo, material, x, y, z, to = g) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; to.add(m); return m; };
    const rail = track({ len: LEN, tilt: TILT, low: 0.12, width: 0.6, wood: false }); g.add(rail);
    // 받친 책 세 권
    const A = rail.at(0.45, -0.07);
    const colors = [0x2456c4, 0xc2452d, 0x1f8a5b];
    const bh = (A.y - 0.01) / 3;
    colors.forEach((c, i) => {
      part(roundedBoxGeometry(0.62, bh * 0.92, 0.86, 0.015), glossMat(c), A.x, bh * (i + 0.5), 0);
      part(new THREE.BoxGeometry(0.56, bh * 0.62, 0.87), mat(0xf4efe0, { roughness: 0.9 }), A.x + 0.04, bh * (i + 0.5), 0);
    });
    // 레일 옆에 붙인 자(cm)
    const cm = Math.round(total);
    const pad = 3, W = (cm + pad * 2) * CM;
    const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 128; const c = cv.getContext('2d');
    const px = (v) => ((v + pad) / (cm + pad * 2)) * 2048;
    c.fillStyle = '#ffd95c'; c.fillRect(0, 0, 2048, 128); c.strokeStyle = '#2b2410'; c.fillStyle = '#1c1707';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 58px "Pretendard Variable", "Pretendard", sans-serif';
    for (let i = 0; i <= cm; i++) {
      const big = i % 10 === 0;
      c.lineWidth = big ? 7 : i % 5 === 0 ? 4 : 2;
      c.beginPath(); c.moveTo(px(i), 0); c.lineTo(px(i), big ? 50 : i % 5 === 0 ? 36 : 22); c.stroke();
      if (big) c.fillText(String(i), px(i), 90);
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const ruler = new THREE.Mesh(new THREE.PlaneGeometry(W, W / 16), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.2 }));
    ruler.position.copy(rail.at(START + (cm / 2) * CM, -0.04)); ruler.position.z = 0.335; ruler.rotation.z = rail.angle; g.add(ruler);

    // 수레(앞 범퍼 끝이 위치 기준)
    const car = cart({ color: 0x2456c4 }); car.rotation.z = rail.angle; g.add(car);
    const FRONT = 0.5;
    // 0.2초마다 남기는 앞쪽 위치 표시
    const marks = T.map(() => {
      const m = new THREE.Group(); g.add(m);
      const red = mat(0xe0362a, { emissive: 0xe0362a, emissiveIntensity: 0.4 });
      part(new THREE.CylinderGeometry(0.011, 0.011, 0.5, 10), red, 0, 0.25, 0, m);
      part(new THREE.SphereGeometry(0.045, 18, 14), red, 0, 0.52, 0, m);
      return m;
    });

    // 분석 앱 화면(뒤에 세운 태블릿): 시각과 점 사진
    const sc = document.createElement('canvas'); sc.width = 900; sc.height = 360; const s = sc.getContext('2d');
    const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; st.anisotropy = 8;
    const board = new THREE.Group(); board.position.set(0.75, 0, -0.75); g.add(board);
    part(roundedBoxGeometry(2.44, 1.04, 0.08, 0.05), glossMat(0x222b3d), 0, 1.24, 0, board);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.92), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); screen.position.set(0, 1.24, 0.045); board.add(screen);
    part(new THREE.CylinderGeometry(0.035, 0.035, 0.74, 16), mat(0xcfd6e2, { metalness: 0.85, roughness: 0.25 }), 0, 0.38, -0.03, board);
    part(new THREE.CylinderGeometry(0.28, 0.32, 0.05, 32), glossMat(0x2f3b55), 0, 0.025, -0.03, board);
    let last = '';
    const drawScreen = (clock, count, recording) => {
      const key = `${clock.toFixed(2)}|${count}|${recording}`;
      if (key === last) return;
      last = key;
      s.fillStyle = '#0f1730'; s.fillRect(0, 0, 900, 360);
      s.fillStyle = '#ffffff'; s.textBaseline = 'middle'; s.textAlign = 'left';
      s.font = '800 110px "Pretendard Variable", "Pretendard", sans-serif';
      s.fillText(`${clock.toFixed(2)} s`, 40, 90);
      s.fillStyle = recording ? '#ff4b3a' : '#5a678c'; s.beginPath(); s.arc(820, 90, 26, 0, Math.PI * 2); s.fill();
      // 수레 앞쪽 위치의 점 사진
      const x = (v) => 40 + (v / total) * 820;
      s.strokeStyle = '#46547c'; s.lineWidth = 4; s.beginPath(); s.moveTo(40, 250); s.lineTo(860, 250); s.stroke();
      for (let i = 0; i < count; i++) {
        s.fillStyle = '#ffd95c'; s.beginPath(); s.arc(x(Number(pos[i])), 250, 17, 0, Math.PI * 2); s.fill();
      }
      s.fillStyle = '#9fb0dc'; s.font = '700 44px "Pretendard Variable", "Pretendard", sans-serif';
      s.fillText('0.2초마다 찍은 수레 앞쪽', 40, 322);
      st.needsUpdate = true;
    };

    const tags = new Map();
    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c;
      const clock = ran ? T[i] : running ? clockAt(i, t) : 0;
      const p = posAt(clock);
      const front = START + p * CM;
      car.position.copy(rail.at(front - FRONT, 0.005));
      car.setRoll(0);
      car.children[0].children.forEach((w) => { if (w.isGroup) w.rotation.z = -(p * CM) / 0.095; });
      const count = running || ran ? T.filter((v) => v <= clock + 1e-6).length : 0;
      marks.forEach((m, k) => {
        m.visible = k < count;
        m.position.copy(rail.at(START + Number(pos[k]) * CM, 0)); m.position.z = -0.27;
      });
      drawScreen(clock, count, running);
      tags.forEach((l) => { l.visible = false; });
      if (ran) {
        const text = `${pos[i]} cm`;
        if (!tags.has(text)) { const l = label(text, { size: 0.2 }); g.add(l); tags.set(text, l); }
        const l = tags.get(text); l.visible = true; l.position.copy(rail.at(front, 0.78)); l.position.z = 0.1;
      }
    };
    return g;
  };
  return {
    aria: '빗면의 레일을 내려오는 수레를 옆에서 촬영하는 3D. 시각마다 수레 앞쪽의 위치를 읽어요.',
    controls: [{ key: 'c', label: '읽을 시각', options: times.map((v, i) => [i, `${v} s`]) }],
    initial: { c: 2 },
    scene: { build, view: { theta: 0, phi: 1.22, frame: [[-2.0, 0, -0.75], [2.05, 1.8, 0.4]] } },
    readouts: [['t', '시간'], ['x', '위치'], ['v', '구간 평균 속도']],
    read: (s) => ({ t: `${times[s.c]} s`, x: `${pos[s.c]} cm`, v: s.c ? `${vel[s.c]} cm/s` : '—' }),
    live: (s, t) => ({ t: `${clockAt(s.c, t).toFixed(1)} s`, x: `${posAt(clockAt(s.c, t)).toFixed(1)} cm`, v: '재는 중' }),
    runLabel: (s) => (s.c ? `${times[s.c]}초까지 재생하기` : '처음 위치 찍기'),
    duration: (s) => Math.max(2, dur(s.c)),
    columns: ['시간(s)', Q.table.rows[0][0], Q.table.rows[1][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [times[s.c], pos[s.c], vel[s.c]] }),
    tips: {
      ready: (s) => (s.c ? `수레를 놓고 ${times[s.c]}초가 지나면 앞쪽이 몇 cm에 있을까요?` : '수레를 놓는 순간의 앞쪽 위치를 먼저 읽어요.'),
      running: () => '촬영한 영상을 천천히 돌려 봐요. 빨간 표시 사이의 간격을 살펴봐요.',
      done: () => '위치와 구간 평균 속도를 「표에 적기」로 남겨요.',
    },
    autoList: times.map((_, i) => ({ c: i })),
    autoEnd: '시각마다 모두 적었어요. 구간 평균 속도가 0.2초마다 어떻게 달라지는지 살펴봐요.',
    note: '영상은 눈에 잘 보이게 느리게 돌려요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
