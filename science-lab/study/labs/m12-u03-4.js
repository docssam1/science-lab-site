// 중1 태양계 · 탐구 4 — 전등(태양) 앞에서 막대에 꽂은 공(달)을 돌리며 보이는 밝은 모양 관찰하기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, rodMesh, swapLabel } from './util.js';

const DUR = 3.0, RM = 1.3, HEAD = 1.05, BALL = 1.66;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;

export function spec(Q) {
  const names = Q.table.head.slice(1), looks = Q.table.rows[0].slice(1);
  // 전등 쪽(왼쪽)에서 시계 반대 방향으로 돈 각도
  const turn = (c) => (c * Math.PI) / 2;
  const angleAt = (c, t, ran, running) => {
    if (ran) return turn(c);
    const a = turn(c) - (c ? Math.PI / 2 : Math.PI / 4);
    return running ? a + (turn(c) - a) * smooth(0.2, DUR - 0.7, t) : a;
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(5.6, 3.6));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, m, x, y, z, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; to.add(o); return o; };
    // 위에서 본 각도 a: 0은 전등 쪽(-x), 시계 반대 방향으로 증가
    const dirOf = (a) => V(-Math.cos(a), 0, Math.sin(a));
    // 어두운 방 바닥 원판
    const floor = add(new THREE.CircleGeometry(RM + 0.5, 64), mat(0x2a3357, { roughness: 0.95 }), 0, 0.012, 0);
    floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
    const path = add(new THREE.TorusGeometry(RM, 0.012, 8, 128), mat(0xaebcf0, { emissive: 0x7f92dd, emissiveIntensity: 0.6 }), 0, 0.03, 0);
    path.rotation.x = Math.PI / 2; path.castShadow = false;
    // 네 자리 표시 원판
    names.forEach((n, i) => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d');
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const paint = () => { c.clearRect(0, 0, 128, 128); c.fillStyle = '#eef2ff'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.fillStyle = '#141b5d'; c.font = FONT(54); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, 64, 68); tex.needsUpdate = true; };
      paint(); document.fonts?.load(FONT(54), '가').then(paint).catch(() => {});
      const d = dirOf(turn(i));
      const m = add(new THREE.PlaneGeometry(0.36, 0.36), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }), d.x * (RM + 0.25), 0.04, d.z * (RM + 0.25));
      m.rotation.x = -Math.PI / 2;
    });
    // 전등
    const lx = -2.4;
    const iron = glossMat(0x2f3b55);
    add(new THREE.CylinderGeometry(0.28, 0.34, 0.1, 40), iron, lx, 0.06, 0);
    add(new THREE.CylinderGeometry(0.035, 0.035, BALL - 0.1, 20), mat(0xdfe4ec, { metalness: 0.9, roughness: 0.2 }), lx, BALL / 2, 0);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.18, 0.36, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xc2452d, roughness: 0.35, clearcoat: 0.8, side: THREE.DoubleSide }));
    shade.position.set(lx + 0.02, BALL, 0); shade.rotation.z = -Math.PI / 2; shade.castShadow = true; g.add(shade);
    add(new THREE.SphereGeometry(0.19, 32, 24), new THREE.MeshBasicMaterial({ color: 0xfff1b0, toneMapped: false }), lx + 0.06, BALL, 0);
    // 빛줄기
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffd76a, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.25, 2.4, 40, 1, true), beamMat);
    beam.rotation.z = -Math.PI / 2; beam.position.set(lx + 1.35, BALL, 0); beam.userData.noFrame = true; beam.renderOrder = 2; g.add(beam);
    // 나: 머리(지구)와 어깨, 손
    const me = new THREE.Group(); g.add(me);
    const shirt = glossMat(0x2456c4, { roughness: 0.55 }), skin = glossMat(0xf3c49b, { roughness: 0.6, clearcoat: 0.2 });
    add(new THREE.CylinderGeometry(0.2, 0.3, 0.6, 32), shirt, 0, 0.34, 0, me);
    add(new THREE.SphereGeometry(0.21, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), shirt, 0, 0.63, 0, me);
    add(new THREE.CylinderGeometry(0.08, 0.09, 0.14, 20), skin, 0, 0.87, 0, me);
    add(new THREE.SphereGeometry(0.22, 40, 28), skin, 0, HEAD, 0, me);
    add(new THREE.SphereGeometry(0.235, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.43), glossMat(0x3b2a1e, { roughness: 0.6 }), -0.01, HEAD + 0.01, 0, me).rotation.z = 0.35;
    const eye = mat(0x1b2340);
    for (const z of [-0.075, 0.075]) add(new THREE.SphereGeometry(0.026, 14, 10), eye, 0.207, HEAD + 0.02, z, me);
    add(new THREE.SphereGeometry(0.035, 14, 10), skin, 0.22, HEAD - 0.045, 0, me);
    const arm = rodMesh(THREE, shirt, 0.055), hand = rodMesh(THREE, skin, 0.045), stick = rodMesh(THREE, mat(0xc9a064, { roughness: 0.6 }), 0.022);
    g.add(arm, hand, stick);
    // 달 공: 전등 쪽 반만 밝게 칠하는 셰이더
    const lampDir = new THREE.Vector3(-1, 0, 0);
    const moonMat = new THREE.ShaderMaterial({
      uniforms: { lampDir: { value: lampDir } },
      vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vN = normal; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform vec3 lampDir; varying vec3 vN; varying vec3 vP;
        void main(){
          float grain = 0.04*sin(vP.x*61.0)*sin(vP.y*53.0)*sin(vP.z*47.0);
          float d = smoothstep(-0.04, 0.1, dot(normalize(vN), lampDir));
          vec3 c = mix(vec3(0.045,0.055,0.095), vec3(1.0,0.96,0.86)+grain, d);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    });
    const moon = add(new THREE.SphereGeometry(0.34, 48, 32), moonMat, 0, BALL, 0);
    // 내가 본 모습 원판
    const board = new THREE.Group(); board.position.set(2.0, 0, -0.9); board.rotation.y = -0.22; g.add(board);
    add(new THREE.CylinderGeometry(0.24, 0.3, 0.08, 32), iron, 0, 0.05, 0, board);
    add(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 16), mat(0xdfe4ec, { metalness: 0.9, roughness: 0.2 }), 0, 0.5, -0.05, board);
    const rim = add(new THREE.CylinderGeometry(0.86, 0.86, 0.08, 64), glossMat(0xdfe5ef), 0, 1.7, -0.05, board); rim.rotation.x = Math.PI / 2;
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; const cx = cv.getContext('2d');
    const vtex = new THREE.CanvasTexture(cv); vtex.colorSpace = THREE.SRGBColorSpace; vtex.anisotropy = 8;
    let key = '';
    const drawView = (a, show) => {
      const k = show ? a.toFixed(3) : 'q';
      if (k === key) return; key = k;
      cx.clearRect(0, 0, 512, 512);
      cx.fillStyle = '#0b1030'; cx.beginPath(); cx.arc(256, 256, 252, 0, 7); cx.fill();
      cx.fillStyle = '#fff';
      for (let i = 0; i < 38; i++) { const x = 40 + (i * 173) % 430, y = 30 + (i * 97) % 450; cx.globalAlpha = 0.5; cx.fillRect(x, y, 3, 3); }
      cx.globalAlpha = 1;
      const R = 165;
      if (!show) { cx.font = FONT(200); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#b8c8ee'; cx.fillText('?', 256, 268); vtex.needsUpdate = true; return; }
      cx.fillStyle = '#242c4c'; cx.beginPath(); cx.arc(256, 256, R, 0, 7); cx.fill();
      const u = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const wax = u <= Math.PI, co = Math.cos(u);
      // 밝은 부분: 한쪽 반원 + 명암 경계 타원
      cx.fillStyle = '#fff3cf'; cx.beginPath();
      for (let i = 0; i <= 60; i++) { const th = -Math.PI / 2 + (Math.PI * i) / 60; const x = 256 + (wax ? 1 : -1) * R * Math.cos(th), y = 256 + R * Math.sin(th); if (i) cx.lineTo(x, y); else cx.moveTo(x, y); }
      for (let i = 60; i >= 0; i--) { const th = -Math.PI / 2 + (Math.PI * i) / 60; const x = 256 + (wax ? 1 : -1) * R * co * Math.cos(th), y = 256 + R * Math.sin(th); cx.lineTo(x, y); }
      cx.closePath(); cx.fill();
      cx.strokeStyle = '#5b6a9c'; cx.lineWidth = 3; cx.beginPath(); cx.arc(256, 256, R, 0, 7); cx.stroke();
      vtex.needsUpdate = true;
    };
    drawView(0, false);
    document.fonts?.load(FONT(200), '?').then(() => { const k = key; key = ''; if (k === 'q') drawView(0, false); }).catch(() => {});
    const view = add(new THREE.CircleGeometry(0.8, 64), new THREE.MeshBasicMaterial({ map: vtex, toneMapped: false }), 0, 1.7, 0.001, board);
    view.castShadow = false;
    const lampL = label('전등(태양)', { size: 0.21 }); lampL.position.set(lx, BALL + 0.55, 0); g.add(lampL);
    const viewL = label('내가 본 모습', { size: 0.2 }); viewL.position.set(2.0, 2.75, -0.9); g.add(viewL);
    const meL = label('나(지구)', { size: 0.18 }); meL.position.set(-0.62, 0.22, 0.75); g.add(meL);
    const ballL = swapLabel(THREE, label, { size: 0.19 }); g.add(ballL);

    g.userData.set = (state, t, { running, ran }) => {
      const a = angleAt(state.c, t, ran, running), d = dirOf(a);
      const p = V(d.x * RM, BALL, d.z * RM);
      moon.position.copy(p);
      lampDir.set(lx - p.x, 0, -p.z).normalize();
      me.rotation.y = Math.atan2(-d.z, d.x);
      const shoulder = V(d.x * 0.2 - d.z * 0.2, 0.68, d.z * 0.2 + d.x * 0.2);
      const grip = V(d.x * (RM - 0.2), 0.98, d.z * (RM - 0.2));
      const elbow = shoulder.clone().lerp(grip, 0.55); elbow.y = 0.72;
      arm.set(shoulder, elbow); hand.set(elbow, grip);
      stick.set(V(grip.x - d.x * 0.03, grip.y - 0.12, grip.z - d.z * 0.03), V(p.x, BALL - 0.3, p.z));
      drawView(a, ran || (running && t > 0.2));
      ballL.set('달(공)'); ballL.position.set(p.x, BALL + 0.56, p.z);
    };
    return g;
  };
  return {
    aria: '전등을 태양, 머리를 지구, 막대에 꽂은 공을 달로 하여 공을 돌리며 보이는 밝은 모양을 살피는 3D.',
    controls: [{ key: 'c', label: '공의 자리', options: names.map((n, i) => [i, n]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0.02, phi: 0.9, frame: [[-2.65, 0.1, -1.2], [2.85, 2.7, 1.35]] } },
    readouts: [['p', '공의 자리'], ['s', Q.table.rows[0][0]]],
    read: (s) => ({ p: names[s.c], s: looks[s.c] }),
    live: (s) => ({ p: names[s.c], s: '?' }),
    runLabel: (s) => `${names[s.c]} 자리로 돌기`,
    duration: () => DUR,
    columns: [Q.table.head[0], Q.table.rows[0][0]],
    row: (s) => ({ id: s.c, order: s.c, cells: [names[s.c], looks[s.c]] }),
    tips: {
      ready: (s) => `${names[s.c]} 자리에 공을 두면 공의 밝은 부분이 어떻게 보일까요?`,
      running: () => '전등은 그대로 두고, 몸을 시계 반대 방향으로 돌려 공을 옮겨요.',
      done: () => '「내가 본 모습」 원판을 보고 「표에 적기」를 눌러요.',
    },
    autoList: names.map((_, i) => ({ c: i })),
    autoEnd: '네 자리를 모두 적었어요. 공의 밝은 쪽이 어디를 향하는지, 보이는 모양은 어떻게 달라지는지 견줘 봐요.',
    note: '원판은 내 눈에 보이는 공의 모습이에요. 실제 실험에서는 전등을 눈으로 똑바로 바라보지 않아요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
