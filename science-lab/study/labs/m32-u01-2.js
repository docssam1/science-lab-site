// 중3 자극과 반응 · 탐구 2 — 불을 켜고 동공의 지름이 달라지는 것을 눈 아래 자로 어림하기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 3.2;
// 1 mm가 차지하는 길이, 눈의 가운데 높이
const MM = 0.1, CY = 1.55;

export function spec(Q) {
  const head = Q.table.head, names = head.slice(1), R = Q.table.rows;
  const dark = (i) => Number(R[0][i + 1]), bright = (i) => Number(R[1][i + 1]);

  const build = ({ THREE, mat, glossMat, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const tex = (w, h, draw) => {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      draw(cv.getContext('2d'), w, h);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return t;
    };
    const font = (px) => `800 ${px}px "Pretendard Variable", Pretendard, sans-serif`;

    // 뒤 벽: 어두웠다가 밝아진다
    const wallM = new THREE.MeshBasicMaterial({ color: 0x141a2e, toneMapped: false });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), wallM); wall.position.set(0, CY, -1.6); wall.userData.noFrame = true; g.add(wall);

    // 눈 둘레 살
    const W = 1.12, H = 0.78;
    const almond = (T) => { const p = new T(); p.moveTo(-W, -0.02); p.bezierCurveTo(-0.62, H * 0.98, 0.52, H * 1.05, W, 0.06); p.bezierCurveTo(0.56, -H * 0.9, -0.5, -H * 0.98, -W, -0.02); return p; };
    const face = new THREE.Shape();
    const rw = 1.9, rh = 1.38, rr = 0.7;
    face.moveTo(-rw + rr, -rh); face.lineTo(rw - rr, -rh); face.quadraticCurveTo(rw, -rh, rw, -rh + rr); face.lineTo(rw, rh - rr); face.quadraticCurveTo(rw, rh, rw - rr, rh); face.lineTo(-rw + rr, rh); face.quadraticCurveTo(-rw, rh, -rw, rh - rr); face.lineTo(-rw, -rh + rr); face.quadraticCurveTo(-rw, -rh, -rw + rr, -rh);
    face.holes.push(almond(THREE.Path));
    const skinM = new THREE.MeshStandardMaterial({ color: 0xf0bf9c, roughness: 0.62 });
    const skin = new THREE.Mesh(new THREE.ExtrudeGeometry(face, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 5, curveSegments: 48 }), skinM);
    skin.position.set(0, CY, 0.1); skin.castShadow = true; g.add(skin);

    // 눈의 흰자
    const white = tex(1024, 640, (c, w, h) => {
      const gr = c.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, w * 0.55);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.7, '#eef0f4'); gr.addColorStop(1, '#c9a9a9');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(200,80,80,0.35)'; c.lineWidth = 2.5;
      for (const [x, y, dx] of [[70, 300, 1], [90, 380, 1], [950, 290, -1], [930, 390, -1]]) { c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + dx * 50, y - 14, x + dx * 70, y + 20, x + dx * 130, y - 4); c.stroke(); c.beginPath(); c.moveTo(x + dx * 60, y - 5); c.lineTo(x + dx * 100, y - 38); c.stroke(); }
    });
    white.repeat.set(1 / (W * 2.2), 1 / (H * 2.2)); white.offset.set(0.5, 0.5);
    const scleraM = new THREE.MeshStandardMaterial({ map: white, roughness: 0.25, envMapIntensity: 0.6 });
    const sclera = new THREE.Mesh(new THREE.ShapeGeometry(almond(THREE.Shape), 48), scleraM);
    sclera.scale.set(1.04, 1.06, 1); sclera.position.set(0, CY, 0.12); g.add(sclera);

    // 홍채와 동공
    const irisTex = tex(512, 512, (c, w) => {
      const m = w / 2;
      const gr = c.createRadialGradient(m, m, 30, m, m, m);
      gr.addColorStop(0, '#b9762f'); gr.addColorStop(0.55, '#7d461a'); gr.addColorStop(0.92, '#4a2710'); gr.addColorStop(1, '#241106');
      c.fillStyle = gr; c.beginPath(); c.arc(m, m, m - 2, 0, Math.PI * 2); c.fill();
      for (let i = 0; i < 220; i++) {
        const a = (i / 220) * Math.PI * 2 + Math.sin(i * 7) * 0.02, r0 = m * (0.16 + (i % 5) * 0.03), r1 = m * (0.7 + ((i * 13) % 11) * 0.022);
        c.strokeStyle = i % 3 ? 'rgba(240,190,110,0.32)' : 'rgba(40,18,6,0.45)'; c.lineWidth = i % 4 ? 2 : 3.5;
        c.beginPath(); c.moveTo(m + Math.cos(a) * r0, m + Math.sin(a) * r0); c.lineTo(m + Math.cos(a + 0.03) * r1, m + Math.sin(a + 0.03) * r1); c.stroke();
      }
    });
    const IR = 0.6;
    const irisM = new THREE.MeshStandardMaterial({ map: irisTex, roughness: 0.35, envMapIntensity: 0.5 });
    const iris = new THREE.Mesh(new THREE.CircleGeometry(IR, 72), irisM); iris.position.set(0, CY, 0.132); g.add(iris);
    const pupil = new THREE.Mesh(new THREE.CircleGeometry(MM / 2, 72), new THREE.MeshBasicMaterial({ color: 0x050306 })); pupil.position.set(0, CY, 0.138); g.add(pupil);
    // 각막의 반짝임
    const cornea = new THREE.Mesh(new THREE.SphereGeometry(IR * 1.06, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.08, clearcoat: 1, envMapIntensity: 2.4, depthWrite: false }));
    cornea.rotation.x = Math.PI / 2; cornea.scale.y = 0.24; cornea.position.set(0, CY, 0.14); cornea.renderOrder = 3; g.add(cornea);
    const glint = new THREE.Mesh(new THREE.CircleGeometry(0.065, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, toneMapped: false })); glint.position.set(-0.22, CY + 0.2, 0.31); glint.scale.y = 0.75; g.add(glint);

    // 눈꺼풀 가장자리, 속눈썹, 눈썹
    const lidM = new THREE.MeshStandardMaterial({ color: 0xc98670, roughness: 0.55 });
    const up = new THREE.CubicBezierCurve3(V(-W, CY - 0.02, 0.36), V(-0.62, CY + H * 0.98, 0.36), V(0.52, CY + H * 1.05, 0.36), V(W, CY + 0.06, 0.36));
    const low = new THREE.CubicBezierCurve3(V(W, CY + 0.06, 0.36), V(0.56, CY - H * 0.9, 0.36), V(-0.5, CY - H * 0.98, 0.36), V(-W, CY - 0.02, 0.36));
    for (const [c, r] of [[up, 0.055], [low, 0.04]]) { const m = new THREE.Mesh(new THREE.TubeGeometry(c, 64, r, 12, false), lidM); m.castShadow = true; g.add(m); }
    const lashM = mat(0x24150f, { roughness: 0.5 });
    for (let i = 1; i < 22; i++) {
      const u = i / 22, p = up.getPoint(u);
      const lash = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.011, 6, 14, Math.PI * 0.55), lashM);
      lash.position.set(p.x, p.y + 0.01, 0.4);
      lash.rotation.set(0, -Math.PI / 2 + (u - 0.5) * 1.1, 0);
      lash.translateY(0.13);
      lash.rotateZ(-Math.PI * 0.5);
      g.add(lash);
    }
    const crease = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CubicBezierCurve3(V(-1.15, CY + 0.28, 0.345), V(-0.6, CY + 0.92, 0.35), V(0.55, CY + 0.96, 0.35), V(1.18, CY + 0.34, 0.345)), 48, 0.022, 8, false), lidM); g.add(crease);
    const browM = mat(0x4a2e20, { roughness: 0.8 });
    const brow = new THREE.CubicBezierCurve3(V(-1.3, CY + 0.93, 0.38), V(-0.55, CY + 1.38, 0.38), V(0.55, CY + 1.34, 0.38), V(1.35, CY + 0.98, 0.38));
    for (let i = 0; i < 240; i++) {
      const u = i / 240, p = brow.getPoint(u);
      // 털마다 높이를 조금씩 흩는다
      const jit = ((Math.sin(i * 127.1) * 43758.5) % 1) * 0.08;
      const h = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.13, 2, 6), browM);
      h.position.set(p.x, p.y + jit, 0.37); h.rotation.z = -1.15 - u * 0.85 + jit * 3; g.add(h);
    }

    // 눈 아래의 투명한 자: 0 눈금을 동공 왼쪽 끝에 맞춘다
    const CM = 10, RW = CM * MM + 0.3, RH = 0.42;
    const rtex = tex(1700, Math.round(1700 * RH / RW), (c, w, h) => {
      c.fillStyle = 'rgba(214,238,255,0.86)'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#123a66'; c.fillStyle = '#0d2a4a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = font(h * 0.25);
      const per = (MM / RW) * w, x0 = (0.15 / RW) * w;
      for (let mm = 0; mm <= CM; mm++) { const x = x0 + mm * per; c.lineWidth = mm % 5 === 0 ? 9 : 5; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h * (mm % 5 === 0 ? 0.5 : 0.38)); c.stroke(); c.fillText(String(mm), x, h * 0.67); }
      c.fillText('mm', w * 0.94, h * 0.9);
    });
    const ruler = new THREE.Group(); g.add(ruler);
    const plank = new THREE.Mesh(new THREE.PlaneGeometry(RW, RH), new THREE.MeshBasicMaterial({ map: rtex, transparent: true, toneMapped: false })); plank.position.x = RW / 2 - 0.15; ruler.add(plank);
    const guideM = new THREE.MeshBasicMaterial({ color: 0xffd21f, toneMapped: false });
    const guides = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.014, 1, 0.01), guideM); g.add(m); return m; });
    const RY = CY - 0.86;

    // 전등
    const dim = glossMat(0x2f3b55, { roughness: 0.35 });
    const lamp = new THREE.Group(); lamp.position.set(2.5, 0, 0.5); g.add(lamp);
    const chrome = new THREE.MeshStandardMaterial({ color: 0xdfe4ec, metalness: 0.85, roughness: 0.2 });
    const lbase = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.1, 40), dim); lbase.position.y = 0.17; lamp.add(lbase);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.1, 16), chrome); pole.position.y = 1.2; lamp.add(pole);
    const shade = new THREE.Mesh(new THREE.LatheGeometry([[0.07, 0.3], [0.16, 0.26], [0.27, 0.06], [0.42, -0.14]].map(([x, y]) => new THREE.Vector2(x, y)), 48), new THREE.MeshStandardMaterial({ color: 0x2456c4, roughness: 0.3, metalness: 0.4, side: THREE.DoubleSide }));
    shade.position.set(-0.05, 2.35, 0); shade.rotation.z = -0.5; lamp.add(shade);
    const bulbM = new THREE.MeshStandardMaterial({ color: 0x8c8a80, emissive: 0xffe084, emissiveIntensity: 0, roughness: 0.2 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 18), bulbM); bulb.position.set(-0.08, 2.24, 0.02); lamp.add(bulb);
    const halo = new THREE.Mesh(new THREE.CircleGeometry(0.7, 40), new THREE.MeshBasicMaterial({ map: tex(256, 256, (c, w) => { const gr = c.createRadialGradient(w / 2, w / 2, 10, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,236,150,0.95)'); gr.addColorStop(1, 'rgba(255,236,150,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, w); }), transparent: true, depthWrite: false, toneMapped: false }));
    halo.position.set(2.42, 2.24, 0.75); g.add(halo);

    // 누구의 눈인지 적은 이름표
    const cards = names.map((n) => {
      const t = tex(360, 130, (c, w, h) => { c.fillStyle = '#fdfdf8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2f3b55'; c.lineWidth = 9; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = font(70); c.fillText(n, w / 2, h / 2 + 3); });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.28), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); m.position.set(-2.4, 0.5, 0.5); g.add(m); return m;
    });

    const cA = new THREE.Color(), cB = new THREE.Color();
    const tone = (m, d, b, k) => m.color.copy(cA.set(d).lerp(cB.set(b), k));
    g.userData.set = (state, t, { running, ran }) => {
      const i = state.p, p = ran ? DUR : running ? t : 0;
      const light = smooth(0.7, 0.85, p), shrink = smooth(0.95, 2.0, p);
      const d = dark(i) + (bright(i) - dark(i)) * shrink;
      pupil.scale.setScalar(d);
      tone(skinM, 0x6e4b3e, 0xf0bf9c, light);
      tone(lidM, 0x5a3a34, 0xc98670, light);
      tone(scleraM, 0x7d8599, 0xffffff, light);
      tone(irisM, 0x8a8a96, 0xffffff, light);
      tone(wallM, 0x141a2e, 0xf6f1e6, light);
      bulbM.emissiveIntensity = light * 2;
      halo.material.opacity = light; halo.visible = light > 0.01;
      glint.material.opacity = 0.35 + light * 0.6;
      const left = -(d * MM) / 2;
      ruler.position.set(left, RY, 0.46);
      [left, -left].forEach((x, n) => { const m = guides[n]; const top = CY, bot = RY + 0.08; m.scale.y = top - bot; m.position.set(x, (top + bot) / 2, 0.47); });
      cards.forEach((c, k) => { c.visible = k === i; });
    };
    return g;
  };
  return {
    aria: '어두운 곳의 눈을 크게 본 3D. 불을 켜면 동공의 크기가 달라지고 눈 아래 자로 지름을 어림해요.',
    controls: [{ key: 'p', label: '관찰할 사람', options: names.map((n, i) => [i, n]) }],
    initial: { p: 0 },
    scene: { build, view: { theta: 0, phi: 1.54, frame: [[-2.85, 0.1, 0], [2.9, 3.0, 0.6]] } },
    readouts: [['d', `${R[0][0]} (mm)`], ['b', `${R[1][0]} (mm)`]],
    read: (s) => ({ d: R[0][s.p + 1], b: R[1][s.p + 1] }),
    live: (s) => ({ d: R[0][s.p + 1], b: '?' }),
    runLabel: '불 켜기',
    duration: () => DUR,
    columns: [head[0], R[0][0], R[1][0]],
    row: (s) => ({ id: s.p, order: s.p, cells: [names[s.p], R[0][s.p + 1], R[1][s.p + 1]] }),
    tips: {
      ready: (s) => `어두운 곳에 1분쯤 있던 ${names[s.p]}의 눈이에요. 불을 켜면 동공은 어떻게 될까요?`,
      running: () => '불이 켜졌어요. 가운데 검은 동공을 잘 봐요.',
      done: () => '노란 선 사이의 길이를 자에서 읽고 「표에 적기」를 눌러요.',
    },
    autoList: names.map((_, i) => ({ p: i })),
    autoEnd: '세 사람을 모두 적었어요. 어두울 때와 밝을 때를 견줘 봐요.',
    note: '눈과 자를 크게 키워서 그렸어요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
