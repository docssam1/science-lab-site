// 중1 태양계 · 탐구 3 — 태양 전등 둘레에 황도 별자리 카드를 세우고 지구 모형을 옮기며 낮과 한밤중의 별자리 찾기.
import { mountLabFrame } from '../lab-frame.js';
import { smooth, swapLabel, rodMesh } from './util.js';

const DUR = 3.2;
// 황도 순서(시계 반대 방향). 0번 양자리는 5월에 태양이 지나는 자리
const SIGNS = ['양', '황소', '쌍둥이', '게', '사자', '처녀', '천칭', '전갈', '궁수', '염소', '물병', '물고기'];
const RC = 2.5, RE = 1.25;
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", Pretendard, sans-serif`;
const angleOf = (i) => (i * Math.PI) / 6;

function tex(THREE, w, h, draw) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d'), t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const paint = () => { c.clearRect(0, 0, w, h); draw(c, w, h); t.needsUpdate = true; };
  paint();
  document.fonts?.load(FONT(40), '가').then(paint).catch(() => {});
  return t;
}

// 별자리 카드: 남색 바탕에 별과 선, 아래에 이름
function cardTex(THREE, i) {
  return tex(THREE, 256, 200, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1b2a6b'); g.addColorStop(1, '#0d1440');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const pts = Array.from({ length: 5 }, (_, k) => [40 + ((i * 53 + k * 71) % 176), 24 + ((i * 37 + k * 43) % 78)]).sort((a, b) => a[0] - b[0]);
    c.strokeStyle = 'rgba(150,180,255,.75)'; c.lineWidth = 3; c.beginPath();
    pts.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    c.fillStyle = '#fff6c8';
    pts.forEach(([x, y], k) => { c.beginPath(); c.arc(x, y, k % 2 ? 5 : 8, 0, Math.PI * 2); c.fill(); });
    c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = FONT(SIGNS[i].length > 2 ? 46 : 56); c.fillText(`${SIGNS[i]}자리`, w / 2, 156);
  });
}

export function spec(Q) {
  // [달, 태양이 있는 별자리, 한밤중 남쪽 별자리]
  const R = Q.table.rows;
  const idx = (name) => SIGNS.findIndex((s) => name === `${s}자리`);
  // 지구는 태양이 있는 별자리의 반대쪽에 있다
  const earthAngle = (c) => angleOf(idx(R[c][1])) + Math.PI;
  const fromAngle = (c) => (c ? earthAngle(c - 1) : earthAngle(0) - Math.PI / 2);
  const angleAt = (c, t, ran, running) => {
    if (ran) return earthAngle(c);
    const a = fromAngle(c);
    let d = earthAngle(c) - a;
    while (d < 0) d += Math.PI * 2;
    return running ? a + d * smooth(0.2, DUR - 1.1, t) : a;
  };

  const build = ({ THREE, mat, glossMat, label, labTable, roundedBoxGeometry }) => {
    const g = new THREE.Group();
    g.add(labTable(6.2, 6.2));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const at = (a, r, y) => V(Math.cos(a) * r, y, -Math.sin(a) * r);
    // 바닥의 밤하늘 원판과 지구 길
    const disc = new THREE.Mesh(new THREE.CircleGeometry(RC + 0.42, 72), mat(0x222d5c, { roughness: 0.9 }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = 0.012; disc.receiveShadow = true; g.add(disc);
    const path = new THREE.Mesh(new THREE.TorusGeometry(RE, 0.014, 8, 128), mat(0xaebcf0, { emissive: 0x7f92dd, emissiveIntensity: 0.6 }));
    path.rotation.x = Math.PI / 2; path.position.y = 0.03; g.add(path);
    // 시계 반대 방향 표시
    for (const a of [0.6, 2.7, 4.8]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 16), mat(0xd7deff, { emissive: 0xaebcf0, emissiveIntensity: 0.5 }));
      cone.position.copy(at(a, RE, 0.05));
      cone.quaternion.setFromUnitVectors(V(0, 1, 0), V(-Math.sin(a), 0, -Math.cos(a)));
      g.add(cone);
    }
    // 별자리 카드 12장
    const cards = SIGNS.map((_, i) => {
      const card = new THREE.Group();
      card.position.copy(at(angleOf(i), RC, 0));
      const holder = new THREE.Mesh(roundedBoxGeometry(0.34, 0.07, 0.2, 0.025), glossMat(0x2f3b55)); holder.position.y = 0.05; holder.castShadow = true; card.add(holder);
      const tilt = new THREE.Group(); tilt.position.y = 0.08; tilt.rotation.x = -0.62; card.add(tilt);
      const frame = new THREE.Mesh(roundedBoxGeometry(0.94, 0.76, 0.05, 0.022), glossMat(0xeef2fb)); frame.position.y = 0.38; frame.castShadow = true; tilt.add(frame);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.68), new THREE.MeshBasicMaterial({ map: cardTex(THREE, i), toneMapped: false }));
      face.position.set(0, 0.38, 0.028); tilt.add(face);
      g.add(card);
      return { frame };
    });
    // 태양 전등
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.1, 40), glossMat(0x2f3b55)); base.position.y = 0.06; base.castShadow = true; g.add(base);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 20), mat(0xdfe4ec, { metalness: 0.9, roughness: 0.2 })); pole.position.y = 0.3; g.add(pole);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.33, 48, 32), new THREE.MeshBasicMaterial({ color: 0xffd04a, toneMapped: false })); sun.position.y = 0.72; g.add(sun);
    const glowTex = tex(THREE, 128, 128, (c) => { const gr = c.createRadialGradient(64, 64, 14, 64, 64, 64); gr.addColorStop(0, 'rgba(255,220,90,.9)'); gr.addColorStop(1, 'rgba(255,190,40,0)'); c.fillStyle = gr; c.fillRect(0, 0, 128, 128); });
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, toneMapped: false }));
    halo.position.y = 0.72; halo.scale.set(1.5, 1.5, 1); halo.userData.noFrame = true; g.add(halo);
    // 지구 모형: 태양 쪽이 낮
    const sunDir = new THREE.Vector3(1, 0, 0);
    const earthMat = new THREE.ShaderMaterial({
      uniforms: { sunDir: { value: sunDir } },
      vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vN = normal; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform vec3 sunDir; varying vec3 vN; varying vec3 vP;
        void main(){
          float land = step(0.18, sin(vP.x*23.0+vP.y*9.0)*sin(vP.y*19.0-vP.z*11.0)+0.5*sin(vP.z*31.0));
          vec3 base = mix(vec3(0.08,0.36,0.85), vec3(0.2,0.68,0.28), land);
          float d = smoothstep(-0.12, 0.18, dot(normalize(vN), sunDir));
          gl_FragColor = vec4(base * (0.08 + 0.95*d), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const earth = new THREE.Group(); g.add(earth);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 48, 32), earthMat); ball.position.y = 0.6; ball.castShadow = true; earth.add(ball);
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.36, 12), mat(0xcfd6e2, { metalness: 0.8, roughness: 0.25 })); stick.position.y = 0.22; earth.add(stick);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.06, 32), glossMat(0x8b96a8)); foot.position.y = 0.05; earth.add(foot);
    // 한밤중인 곳에 선 작은 사람
    const person = new THREE.Group();
    const skin = glossMat(0xff8a3d);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.045, 0.11, 12), skin); body.position.y = 0.055; person.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), skin); head.position.y = 0.14; person.add(head);
    g.add(person);
    const beam = (color) => {
      const m = rodMesh(THREE, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false }), 0.028);
      m.castShadow = false; g.add(m); return m;
    };
    const day = beam(0xffc233), night = beam(0x52d6ff);
    const sunL = label('태양(전등)', { size: 0.23 }); sunL.position.set(0, 1.28, 0); g.add(sunL);
    const earthL = label('지구', { size: 0.22 }); g.add(earthL);
    const dayL = swapLabel(THREE, label, { size: 0.24 }), nightL = swapLabel(THREE, label, { size: 0.24 }); g.add(dayL, nightL);

    const GOLD = new THREE.Color(0xffb300), CYAN = new THREE.Color(0x14b8e8), PLAIN = new THREE.Color(0xeef2fb);
    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, a = angleAt(c, t, ran, running);
      const p = at(a, RE, 0);
      earth.position.copy(p);
      sunDir.set(-p.x, 0, -p.z).normalize();
      person.position.set(p.x - sunDir.x * 0.24, 0.6, p.z - sunDir.z * 0.24);
      person.quaternion.setFromUnitVectors(V(0, 1, 0), V(-sunDir.x, 0, -sunDir.z));
      earthL.position.set(p.x, 1.02, p.z);
      const k = ran ? 1 : running ? smooth(DUR - 1.0, DUR - 0.15, t) : 0;
      const si = idx(R[c][1]), ni = idx(R[c][2]);
      cards.forEach((card, i) => {
        const m = card.frame.material;
        const col = k > 0.5 && i === si ? GOLD : k > 0.5 && i === ni ? CYAN : PLAIN;
        m.color.copy(col); m.emissive.copy(col === PLAIN ? new THREE.Color(0) : col); m.emissiveIntensity = 0.75;
        const s = col === PLAIN ? 1 : 1.22;
        card.frame.parent.parent.scale.setScalar(s);
      });
      const dir = V(-p.x, 0, -p.z).normalize();
      const from = V(p.x, 0.6, p.z);
      day.visible = night.visible = k > 0.01;
      if (k > 0.01) {
        const toSun = at(angleOf(si), RC - 0.3, 0.4);
        day.set(from, from.clone().lerp(toSun, k));
        const toN = at(angleOf(ni), RC - 0.3, 0.4);
        night.set(from, from.clone().lerp(toN, k));
      }
      dayL.set(k > 0.9 ? '낮: 태양 쪽' : ''); nightL.set(k > 0.9 ? '한밤중' : '');
      const dm = at(angleOf(si), RC, 1.12), nm = at(angleOf(ni), RC, 1.12);
      dayL.position.copy(dm); nightL.position.copy(nm);
    };
    return g;
  };
  return {
    aria: '태양 전등 둘레에 별자리 카드 12장을 세우고 지구 모형을 옮기는 3D. 태양 쪽과 반대쪽에 보이는 별자리를 찾아요.',
    controls: [{ key: 'c', label: '지구의 위치', options: R.map((r, i) => [i, r[0]]) }],
    initial: { c: 0 },
    scene: { build, view: { theta: 0, phi: 0.72, frame: [[-3.0, 0, -2.9], [3.0, 0.9, 2.9]] } },
    readouts: [['m', '지구의 위치'], ['s', '태양이 있는 별자리'], ['n', '한밤중 남쪽 별자리']],
    read: (s) => ({ m: R[s.c][0], s: R[s.c][1], n: R[s.c][2] }),
    live: (s) => ({ m: R[s.c][0], s: '?', n: '?' }),
    runLabel: (s) => `${R[s.c][0]} 자리로 옮기기`,
    duration: () => DUR,
    columns: Q.table.head,
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${R[s.c][0]}의 지구에서 태양 뒤에는 어떤 별자리가 있을까요? 한밤중에는요?`,
      running: () => '지구 모형을 시계 반대 방향으로 옮겨요.',
      done: () => '노란 줄과 하늘색 줄이 닿은 카드를 확인하고 「표에 적기」를 눌러요.',
    },
    autoList: R.map((_, i) => ({ c: i })),
    autoEnd: '세 위치를 모두 적었어요. 두 별자리가 카드 원에서 어떤 자리에 있는지 견줘 봐요.',
    note: '별자리까지의 거리와 태양·지구의 크기는 실제와 달라요. 노란 줄은 태양 쪽, 하늘색 줄은 그 반대쪽이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
