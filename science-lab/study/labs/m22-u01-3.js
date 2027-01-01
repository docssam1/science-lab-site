// 중2 식물과 에너지 · 탐구 3 — 어두운 곳에 둔 봉지의 공기를 석회수에 통과시켜 식물의 호흡 확인하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 4.4;
const BAG = { x: -1.0, y: 0.66, z: 0 };
const TX = 0.62;

export function spec(Q) {
  const R = Q.table.rows;
  // 석회수가 흐려지는지는 교재 표의 글로 정한다
  const cloudy = (i) => R[i][2].includes('흐려');
  const full = (i) => R[i][1] !== '없음';

  const build = ({ THREE, mat, glossMat, labTable, roundedBoxGeometry, testTube, woodTexture, fresnel }) => {
    const g = new THREE.Group();
    g.add(labTable(4.4, 2.2));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const chrome = new THREE.MeshStandardMaterial({ color: 0xdfe4ec, metalness: 0.85, roughness: 0.18, envMapIntensity: 1.5 });
    const canvasMesh = (w, h, pw, ph, draw) => {
      const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
      const c = cv.getContext('2d'); draw(c, pw, ph);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
    };
    const card = (text, w, h) => canvasMesh(w, h, 360, Math.round(360 * h / w), (c, pw, ph) => {
      c.fillStyle = '#fdfdf8'; c.fillRect(0, 0, pw, ph); c.strokeStyle = '#2f3b55'; c.lineWidth = 7; c.strokeRect(3, 3, pw - 6, ph - 6);
      c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${Math.round(ph * 0.55)}px "Pretendard Variable", Pretendard, sans-serif`; c.fillText(text, pw / 2, ph / 2 + 2);
    });

    // 봉지: 울퉁불퉁한 투명 비닐, 위쪽을 고무줄로 묶었다
    const bag = new THREE.Group(); bag.position.set(BAG.x, 0, BAG.z); g.add(bag);
    const geo = new THREE.SphereGeometry(0.62, 48, 36);
    const p = geo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const a = Math.atan2(v.z, v.x);
      let s = 1 + 0.05 * Math.sin(a * 7 + v.y * 9) + 0.03 * Math.sin(v.y * 19 - a * 3);
      const top = clamp((v.y - 0.25) / 0.37);
      s *= 1 - top * top * 0.72;
      const bottom = v.y < -0.4 ? 0.8 : 1;
      p.setXYZ(i, v.x * s, v.y < -0.4 ? -0.4 + (v.y + 0.4) * bottom * 0.5 : v.y, v.z * s);
    }
    geo.computeVertexNormals();
    const film = fresnel(new THREE.MeshPhysicalMaterial({ color: 0xdfeefa, roughness: 0.14, transparent: true, opacity: 0.17, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 2.2, side: THREE.DoubleSide, depthWrite: false }), { edge: 0.75, pow: 2 });
    const skin = new THREE.Mesh(geo, film); skin.renderOrder = 5;
    const inner = new THREE.Group(); inner.position.y = 0.58; bag.add(inner); inner.add(skin);
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 12, 40), glossMat(0xc2452d)); tie.rotation.x = Math.PI / 2; tie.position.y = 0.53; inner.add(tie);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.18, 24, 1, true), film); neck.position.y = 0.63; inner.add(neck);

    // 시금치
    const leafShape = new THREE.Shape(); leafShape.moveTo(0, 0); leafShape.bezierCurveTo(0.08, 0.14, 0.26, 0.17, 0.36, 0); leafShape.bezierCurveTo(0.26, -0.17, 0.08, -0.14, 0, 0);
    const spinach = new THREE.Group(); spinach.position.y = 0.18; bag.add(spinach);
    const leafA = new THREE.MeshStandardMaterial({ color: 0x246b2c, roughness: 0.6, side: THREE.DoubleSide, emissive: 0x0d2f10, emissiveIntensity: 0.35 });
    const leafB = new THREE.MeshStandardMaterial({ color: 0x389437, roughness: 0.6, side: THREE.DoubleSide, emissive: 0x11430f, emissiveIntensity: 0.35 });
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4, rr = 0.06 + (i % 5) * 0.045;
      const m = new THREE.Mesh(new THREE.ShapeGeometry(leafShape, 14), i % 3 ? leafA : leafB);
      m.position.set(Math.cos(a) * rr * 0.6, (i % 6) * 0.07, Math.sin(a) * rr * 0.7);
      m.rotation.set(-1.0 + (i % 4) * 0.35, a, 0.3 * (i % 3) - 0.2); m.scale.setScalar(0.85 + (i % 3) * 0.14);
      m.castShadow = true; spinach.add(m);
      const vein = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.34, 6), leafB); vein.rotation.z = -Math.PI / 2; vein.position.x = 0.17; vein.position.z = 0.004; m.add(vein);
    }
    const tags = R.map((r) => { const c = card(r[0], 0.34, 0.24); c.position.set(BAG.x, 0.26, BAG.z + 0.66); c.rotation.x = -0.3; g.add(c); return c; });

    // 검은 천(접어서 옆에 둔다)
    const cloth = new THREE.Group(); cloth.position.set(BAG.x - 0.25, 0, 0.78); g.add(cloth);
    const clothM = mat(0x16181f, { roughness: 1 });
    for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(roundedBoxGeometry(0.7 - i * 0.05, 0.05, 0.36, 0.025), clothM); f.position.set(i * 0.02, 0.028 + i * 0.048, 0); f.rotation.y = 0.04 * i; f.castShadow = true; cloth.add(f); }

    // 시험관 받침과 석회수
    const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.5 });
    const base = new THREE.Mesh(roundedBoxGeometry(0.76, 0.11, 0.62, 0.035), wood); base.position.set(TX, 0.055, 0); base.castShadow = true; g.add(base);
    for (const sx of [-1, 1]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.78, 14), chrome); post.position.set(TX + sx * 0.32, 0.46, -0.12); g.add(post); }
    const plate = new THREE.Mesh(roundedBoxGeometry(0.72, 0.045, 0.12, 0.02), wood); plate.position.set(TX, 0.84, -0.12); g.add(plate);
    const clipRing = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.02, 10, 40), chrome); clipRing.rotation.x = Math.PI / 2; clipRing.position.set(TX, 0.84, 0.05); g.add(clipRing);
    const tube = testTube({ h: 1.45, r: 0.23, level: 0.92, tint: 0xcfeaff, opacity: 0.26 });
    tube.position.set(TX, 0.13, 0.05); g.add(tube);
    const tag = card('석회수', 0.52, 0.18); tag.position.set(TX, 0.14, 0.34); g.add(tag);

    // 고무관과 핀치 집게
    const hoseM = new THREE.MeshPhysicalMaterial({ color: 0xc58a5a, roughness: 0.55, clearcoat: 0.4 });
    const path = new THREE.CatmullRomCurve3([V(BAG.x, 0.98, 0), V(BAG.x + 0.02, 1.45, 0), V(BAG.x + 0.1, 1.8, 0), V(-0.35, 1.98, 0.02), V(0.24, 1.9, 0.04), V(TX - 0.04, 1.6, 0.05), V(TX - 0.04, 0.62, 0.05), V(TX - 0.04, 0.34, 0.05)], false, 'centripetal');
    const hose = new THREE.Mesh(new THREE.TubeGeometry(path, 120, 0.038, 12, false), hoseM); hose.castShadow = true; g.add(hose);
    const clampAt = path.getPointAt(0.34), clamps = [];
    for (const side of [-1, 1]) {
      const bar = new THREE.Mesh(roundedBoxGeometry(0.22, 0.04, 0.07, 0.015), glossMat(0x2456c4));
      bar.userData.s = side; bar.castShadow = true; g.add(bar); clamps.push(bar);
    }
    const spine = new THREE.Mesh(roundedBoxGeometry(0.035, 0.24, 0.05, 0.012), glossMat(0x2456c4)); g.add(spine);
    // 석회수가 얼마나 흐려졌는지 잘 보이게 뒤에 짙은 판을 세운다
    const back = new THREE.Mesh(roundedBoxGeometry(0.66, 1.0, 0.04, 0.015), glossMat(0x1d2a4d, { roughness: 0.6 })); back.position.set(TX, 0.64, -0.19); back.castShadow = true; g.add(back);
    // 흰 앙금
    const cloud = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.2, 0.66, 40), new THREE.MeshStandardMaterial({ color: 0xf2efe2, roughness: 0.9, emissive: 0xf2efe2, emissiveIntensity: 0.18, transparent: true, opacity: 0, depthWrite: false }));
    cloud.position.set(TX, 0.13 + 0.54, 0.05); cloud.renderOrder = 2; g.add(cloud);
    const bubbles = Array.from({ length: 24 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xd6eeff, emissiveIntensity: 0.55, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.9 })); b.renderOrder = 9; b.visible = false; g.add(b); return b; });

    g.userData.set = (state, t, { running, ran }) => {
      const i = state.c, time = ran ? DUR : running ? t : 0;
      const open = smooth(0.1, 0.5, time), squeeze = smooth(0.4, 3.6, time), turn = smooth(1.1, 3.8, time);
      tags.forEach((c, k) => { c.visible = k === i; });
      spinach.visible = full(i);
      // 봉지를 눌러 공기를 밀어낸다
      const s = 1 - squeeze * 0.2;
      inner.scale.set(s * (1 + squeeze * 0.06), 1 - squeeze * 0.14, s);
      inner.position.y = 0.58 - squeeze * 0.06;
      clamps.forEach((c) => {
        c.position.copy(clampAt); c.position.y += c.userData.s * (0.052 + open * 0.07); c.position.z += 0.01;
      });
      spine.position.set(clampAt.x - 0.12, clampAt.y, clampAt.z + 0.01);
      spine.scale.y = 0.6 + open * 0.5;
      const milk = cloudy(i) ? turn : 0;
      cloud.material.opacity = milk * 0.9;
      const a = new THREE.Color(0xcfeaff).lerp(new THREE.Color(0xf6f3e6), milk);
      tube.setTint(a.getHex(), 0.26 + milk * 0.4);
      const pushing = running && time > 0.5 && time < 3.9;
      bubbles.forEach((b, k) => {
        const u = ((time * 0.9 + k / bubbles.length * 2.4) % 1);
        b.visible = pushing && k < 20;
        if (!b.visible) return;
        b.position.set(TX - 0.04 + Math.sin(k * 2.7) * 0.12 * u, 0.34 + u * 0.7, 0.05 + Math.cos(k * 1.9) * 0.1 * u + 0.14 * u);
      });
    };
    return g;
  };
  return {
    aria: '시금치가 든 봉지 (가)나 빈 봉지 (나)의 공기를 고무관으로 석회수에 통과시키는 3D.',
    controls: [{ key: 'c', label: '통과시킬 봉지', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.04, phi: 1.24, frame: [[-1.75, 0, -0.5], [1.15, 2.1, 0.95]] } },
    readouts: [['in', Q.table.head[1]], ['lime', Q.table.head[2]]],
    read: (s) => ({ in: R[s.c][1], lime: R[s.c][2] }),
    live: (s) => ({ in: R[s.c][1], lime: '?' }),
    runLabel: '석회수에 통과시키기',
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0]} 봉지를 어두운 곳에 3~4시간 두었다가 꺼냈어요. 공기를 석회수에 통과시키면 어떻게 될까요?`,
      running: () => '핀치 집게를 열고 봉지를 눌러 공기를 천천히 보내요.',
      done: () => '석회수가 어떻게 되었는지 「표에 적기」로 남겨요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '두 봉지를 모두 적었어요. 두 봉지에서 다른 것이 무엇인지 견줘 봐요.',
    note: '봉지는 검은 천으로 덮어 어두운 곳에 두었던 것이에요. 기포는 실제보다 크게 그렸어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
