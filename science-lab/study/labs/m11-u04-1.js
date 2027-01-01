// 중1 물질의 상태 변화 · 탐구 1 — 페트리 접시에서 암모니아가 퍼지며 페놀프탈레인 방울이 차례로 붉게 변하는 것을 시간으로 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

// 1 cm의 화면 길이, 솜 자리(0 cm), 접시 반지름
const CM = 0.66, X0 = -1.12, R = 1.5;
// 솜을 놓고 뚜껑을 덮는 데 걸리는 시간
const LEAD = 1.2;

export function spec(Q) {
  // ㉠(1 cm) · ㉡(2 cm) · ㉢(3 cm)
  const names = Q.table.head.slice(1);
  const times = Q.table.rows[0].slice(1).map(Number);
  const dur = (c) => LEAD + 0.9 + times[c] * 0.15 + 0.4;
  // 화면 시간 t를 초시계 값으로 바꿔요
  const clock = (c, t) => times[c] * clamp((t - LEAD) / (dur(c) - LEAD - 0.4));
  // 퍼진 거리(cm): 표의 시간에 방울 자리를 지나요
  const front = (s) => {
    const pts = [[0, 0], ...times.map((v, i) => [v, i + 1])];
    for (let i = 1; i < pts.length; i++) {
      const [a, da] = pts[i - 1], [b, db] = pts[i];
      if (s <= b) return da + (db - da) * clamp((s - a) / (b - a));
    }
    return pts[pts.length - 1][1];
  };

  const build = ({ THREE, mat, glossMat, label, labTable, thickGlass, lathe, round, roundedBoxGeometry, ruler, cottonBall }) => {
    const g = new THREE.Group();
    g.add(labTable(4.6, 3.6));
    const paper = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.16, R + 0.16, 0.012, 80), mat(0xfbfcfe, { roughness: 0.95 }));
    paper.position.y = 0.006; paper.receiveShadow = true; g.add(paper);
    const rule = ruler({ cm: 3, unit: CM, vertical: false, width: 0.32 });
    rule.position.set(X0 - rule.xOf(0), 0.013, 0.5); g.add(rule);
    // 접시 바닥
    const dish = new THREE.Mesh(lathe(round([[0.001, 0.056], [R, 0.05, 0.03], [R, 0.24], [R - 0.035, 0.244], [R - 0.035, 0.072, 0.02], [0.001, 0.072]]), 96), thickGlass(0xe6f4f8, 0.1));
    dish.renderOrder = 6; g.add(dish);
    const rim = (r, y, c) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.014, 8, 128), new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.85, clearcoat: 1 })); m.rotation.x = Math.PI / 2; m.position.y = y; return m; };
    g.add(rim(R - 0.017, 0.244, 0x8fb3d0), rim(R - 0.02, 0.066, 0xa9c6dc));
    // 뚜껑
    const lid = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CircleGeometry(R + 0.04, 96), thickGlass(0xeef8fb, 0.035));
    top.rotation.x = -Math.PI / 2; top.position.y = 0.16; top.renderOrder = 9;
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.04, R + 0.04, 0.17, 96, 1, true), thickGlass(0xdceef6, 0.09)); wall.position.y = 0.075; wall.renderOrder = 9;
    lid.add(top, wall, rim(R + 0.04, 0.16, 0x7ea6c6)); g.add(lid);

    // 페놀프탈레인 방울
    const drops = names.map((n, i) => {
      const x = X0 + CM * (i + 1);
      const m = new THREE.MeshPhysicalMaterial({ color: 0xe8f3fa, roughness: 0.03, transparent: true, opacity: 0.6, clearcoat: 1, envMapIntensity: 1.8 });
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.165, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), m);
      d.scale.y = 0.55; d.position.set(x, 0.073, 0); d.renderOrder = 4; g.add(d);
      const edge = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.008, 8, 48), mat(0x8aa7bd, { roughness: 0.4 }));
      edge.rotation.x = Math.PI / 2; edge.position.set(x, 0.076, 0); g.add(edge);
      const pick = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.018, 8, 56), glossMat(0xf2b400));
      pick.rotation.x = Math.PI / 2; pick.position.set(x, 0.078, 0); g.add(pick);
      const tag = label(n.split('(')[0], { size: 0.2 }); tag.position.set(x, 0.5, -0.2); g.add(tag);
      return { m, edge, pick, x };
    });

    const cotton = cottonBall({ r: 0.2 }); g.add(cotton);
    const cl = label('암모니아수를 적신 솜', { size: 0.18 }); cl.position.set(X0 - 0.16, 0.72, -0.15); g.add(cl);

    // 암모니아 입자(점)
    const N = 260;
    const parts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.019, 10, 8), mat(0x2f5fd0, { roughness: 0.35 }), N);
    parts.frustumCulled = false; parts.userData.noFrame = true; g.add(parts);
    const rnd = (i) => Math.abs(Math.sin(i * 78.233 + 1.7) * 43758.5453) % 1;
    const dummy = new THREE.Object3D();

    // 초시계
    const cv = document.createElement('canvas'); cv.width = 384; cv.height = 176;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    let shown = '';
    const draw = (s) => {
      if (s === shown) return; shown = s;
      const c = cv.getContext('2d');
      c.fillStyle = '#cfeedd'; c.fillRect(0, 0, 384, 176);
      c.fillStyle = '#0d3b2a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 108px Pretendard, sans-serif';
      c.fillText(s, 192, 92); tex.needsUpdate = true;
    };
    const watch = new THREE.Group();
    const body = new THREE.Mesh(roundedBoxGeometry(1.0, 0.54, 0.16, 0.09), glossMat(0x2b3350)); body.castShadow = true;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.375), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.z = 0.083;
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 24), glossMat(0xc2452d)); knob.position.y = 0.3;
    watch.add(body, face, knob); watch.position.set(0, 0.56, -R - 0.25); watch.rotation.x = -0.4; g.add(watch);

    g.userData.set = (state, t, { running, ran }) => {
      const now = ran ? dur(state.c) : running ? t : 0;
      const s = ran ? times[state.c] : clock(state.c, now);
      const inPlace = ran ? 1 : running ? smooth(0, 0.6, now) : 0;
      const closed = ran ? 1 : running ? smooth(0.65, LEAD, now) : 0;
      cotton.position.set(X0 - 0.14, 0.07 + (1 - inPlace) * 0.75, 0);
      lid.position.set(0, 0.17 + (1 - closed) * 0.75, -(1 - closed) * 1.05);
      lid.rotation.x = -(1 - closed) * 0.75;
      draw(`${Math.floor(s + 0.001)}초`);
      const reach = front(s);
      drops.forEach((d, i) => {
        const k = smooth(times[i] - 1.4, times[i], s) * (s > 0 ? 1 : 0);
        d.m.color.setHex(0xe8f3fa).lerp(new THREE.Color(0xd8105f), k);
        d.m.opacity = 0.6 + 0.36 * k;
        d.edge.material.color.setHex(k > 0.5 ? 0x8e0a3e : 0x8aa7bd);
        d.pick.visible = i === state.c;
      });
      const span = reach * CM + 0.14;
      let n = 0;
      if (s > 0) {
        for (let i = 0; i < N; i++) {
          const u = Math.sqrt(rnd(i)) * span, a = (rnd(i + 500) - 0.5) * Math.PI * 1.7;
          const wob = now * (2 + rnd(i + 31) * 3);
          const x = X0 - 0.1 + Math.cos(a) * u + Math.sin(wob + i) * 0.03;
          const z = Math.sin(a) * u * 0.9 + Math.cos(wob * 1.3 + i) * 0.03;
          if (x * x + z * z > (R - 0.1) ** 2 || rnd(i + 77) > clamp(s / 2)) continue;
          dummy.position.set(x, 0.1 + rnd(i + 900) * 0.11, z); dummy.updateMatrix(); parts.setMatrixAt(n++, dummy.matrix);
        }
      }
      parts.count = n; parts.instanceMatrix.needsUpdate = true;
    };
    return g;
  };
  return {
    aria: '페트리 접시의 한쪽 끝에 암모니아수를 적신 솜을 놓고, 떨어진 거리가 다른 페놀프탈레인 방울의 색을 살피는 3D.',
    controls: [{ key: 'c', label: '시간을 잴 방울', options: names.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 0.72, frame: [[-1.62, 0, -1.85], [1.62, 0.8, 1.45]] } },
    readouts: [['d', '방울'], ['s', Q.table.rows[0][0]]],
    read: (s) => ({ d: names[s.c], s: `${times[s.c]}초` }),
    live: (s, t) => ({ d: names[s.c], s: `${Math.floor(clock(s.c, t))}초` }),
    runLabel: '솜 놓고 뚜껑 덮기',
    duration: (s) => dur(s.c),
    columns: ['방울', Q.table.rows[0][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], Q.table.rows[0][s.c + 1]] }),
    tips: {
      ready: (s) => `방울 세 개는 아직 색이 없어요. ${names[s.c]} 방울은 몇 초 뒤에 붉게 변할까요?`,
      running: (s) => `초시계를 켰어요. ${names[s.c]} 방울이 붉게 변할 때까지 지켜봐요.`,
      done: () => '초시계의 시간을 「표에 적기」로 남겨요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '세 방울을 모두 적었어요. 솜에서 먼 방울일수록 시간이 어떻게 되는지 살펴봐요.',
    note: '눈에 보이지 않는 암모니아 입자를 파란 점으로 크게 나타냈고, 시간은 빠르게 보여 줘요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
