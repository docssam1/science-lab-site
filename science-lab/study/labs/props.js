// 중·고등 3D 실험이 함께 쓰는 기구 모음. 실험 장면은 build(kit)에서 kit.ringStand(…)처럼 꺼내 쓴다.
// 규칙은 ../../STUDY-MIDDLE.md 4절. 보기 화면: ../props.html
//
// 약속
// - wire·beam을 포함해 함수는 모두 THREE.Group을 돌려준다. 원점은 바닥에 닿는 면의 가운데이고 y = 0이 책상 윗면이다.
//   매다는 기구(용수철저울·용수철·추)는 가장 아래 점이 원점이다.
// - 크기는 1단위 = 10 cm쯤이다. 인자는 모두 생략할 수 있다.
// - 움직이거나 읽는 부분은 돌려준 그룹의 메서드와 속성으로 바꾼다. 실험은 userData.set(state, t, flags) 안에서 부른다.
// - 「점」으로 적은 속성(hook·top·tip·port·out 등)은 그 그룹 안 좌표의 THREE.Vector3이다(그룹의 position을 더해 쓴다).
//
// 기구 목록: 이름({ 옵션 = 기본값 }) → 메서드·속성
// 받침
//   ringStand({ h=2.4, armY=h-0.15, armLen=0.62, color }) → setArm(y), tip(팔 끝 고리 점), rodX
// 힘
//   springScale({ max=5, unit='N', w=0.46, h=1.16, lying=false, dir=1, color, value=0 }) → setValue(v), hook, top, height
//     lying: 책상에 눕힌다(가로축 x). dir=1이면 갈고리가 +x 쪽. 원점은 전체 길이의 가운데이다.
//   hookWeight({ r=0.13, h=0.11, text='' }) → top, height
//   slottedWeight({ n=3, max=5, r=0.15 }) → setCount(n), top, height
//   coilSpring({ turns=14, r=0.085, len=0.6, wire=0.013, color }) → setLength(len), length, top. 원점은 아래 끝이다.
//   ruler({ cm=15, unit=0.1(1 cm의 길이), vertical=true, zeroTop=true, stand=false, width=0.3 }) → yOf(cm), xOf(cm), zero, length
//     vertical=false면 책상에 눕힌다.
// 유리
//   beaker({ r=0.46, h=1.05, level=0, tint, opacity=0.34, max=0(mL 숫자) }) → setLevel(y), setTint(color, opacity), level, floor, r, h
//   testTube({ h=1.1, r=0.11, level=0, tint, opacity=0.5 }) → setLevel(y), setTint, level, floor, r, h
//   testTubeRack({ n=4, h=1.05, r=0.1, tints=[…], level=0.5 }) → tubes[i](testTube)
//   flask({ kind='erlenmeyer'|'volumetric', h=1.2, level=0, tint, opacity=0.4 }) → setLevel(y), setTint, level, floor, h
//   graduatedCylinder({ h=1.5, r=0.17, max=100, level=0, tint, opacity }) → setLevel(y), setMl(ml), yOf(ml), setTint
//   dropper({ tint, level=0.5 }) → setLevel(0..1), setSqueeze(0..1), setTint(color), tip(끝, 원점)
//   pipette({ tint, level=0, h=1.6 }) → setLevel(0..1), tip(끝, 원점)
// 가열·온도
//   alcoholLamp({ flame=0 }) → setFlame(0..1, t), wick
//   hotPlate({ on=false }) → setOn(bool), topY
//   thermometer({ min=0, max=100, h=1.8, temp=20 }) → setTemp(t), yOf(t)
// 재기
//   digitalBalance({ reading='0.0 g' }) → setReading(글), panY
//   meter({ kind='A'|'V'|'G', max, value=0 }) → setValue(v), terminals[2]   (G는 가운데가 0)
//   syringe({ ml=60, volume }) → setVolume(ml), port, axisY   (주둥이가 -x)
//   pressureGauge({ max=200, unit='kPa', value=101 }) → setValue(v), port
// 전기
//   battery({ text='1.5 V' }) → plus, minus, terminals[2](plus, minus)
//   powerSupply({ reading='0.0 V' }) → setReading(글), setKnob(0..1), terminals[2]
//   bulb({ on=0 }) → setOn(0..1), terminals[2]
//   switchKnife({ closed=false }) → setClosed(bool | 0..1), terminals[2]
//   resistor({ text='10 Ω' }) → terminals[2]
//   wire(points=[Vector3…], color, r=0.017) → setPoints(points)
// 자기
//   barMagnet({ len=1 }) → north, south   (N극이 +x)
//   coil({ turns=16, r=0.26, len=0.8 }) → terminals[2], axisY   (축이 x)
//   compass({ r=0.34, angle=0 }) → setAngle(rad)   (0 = 빨간 바늘이 -z, 양수 = 시계 방향)
// 운동 (setRoll은 그룹 안에서 +x로 밀고 바퀴를 돌린다. 비탈에서는 그룹의 rotation.z = track.angle)
//   cart({ color }) → setRoll(distance), deckY
//   toyCar({ color }) → setRoll(distance)
//   track({ len=2.6, tilt=0(rad, +x로 내려감), low=0.1(낮은 끝 윗면 높이), width=0.6, wood=true }) → at(s, lift)(높은 끝에서 s), dir, normal, angle, length
//   ball({ r=0.14, kind='steel'|'rubber' }) → r
// 빛 (빛의 축은 x)
//   lens({ kind='convex'|'concave', r=0.36 }) → axisY
//   mirror({ kind='plane'|'concave'|'convex', r=0.36 }) → axisY   (거울 면이 +x)
//   lightSource({ color }) → out, axisY, beam
//   beam(from, to, color, r=0.018) → set(from, to)
//   screen({ w=0.9, h=0.8 }) → axisY, face   (면이 +x)
//   opticalBench({ len=3.6, cm }) → topY, xOf(cm)
// 생물·생활
//   petriDish({ r=0.42, tint=null }) → setTint(color | null, opacity)
//   microscope() → slideY
//   wellPlate({ rows=3, cols=4 }) → setWell(i, color | null), wellAt(i)
//   styrofoamCup({ level=0, tint }) → setLevel(y), setTint
//   iceCube({ size=0.28 }) → setMelt(0..1)
//   cottonBall({ r=0.16, color }) → setColor(color)
//   spoon({ fill=null }) → setFill(color | null)   (오목한 쪽이 -x)
import { THREE, glossMat, roundedBoxGeometry, clamp01 } from '../../scenes/_kit.js';
import { thickGlass, fresnel, lathe, round, woodTexture } from '../../scenes/glassware.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const PI = Math.PI;
const INK = '#1b2340';
const FONT = (px, w = 800) => `${w} ${px}px "Pretendard Variable", "Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`;

// ── 재질 ──
const metal = (color = 0xc3ccd8, roughness = 0.26) => new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness, envMapIntensity: 1.5 });
const chrome = () => metal(0xdfe4ec, 0.16);
const steel = () => metal(0x9aa6b6, 0.3);
const brass = () => metal(0xd8ab48, 0.24);
const copper = () => metal(0xc87a45, 0.3);
const paint = (color) => glossMat(color, { roughness: 0.34, clearcoat: 0.8 });
const rubber = (color = 0x262a33) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0 });
const matte = (color, roughness = 0.7) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });

// ── 도형 ──
function mesh(geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = !material.transparent;
  m.receiveShadow = true;
  return m;
}
const rbox = (w, h, d, r, material, x, y, z) => mesh(roundedBoxGeometry(w, h, d, r), material, x, y, z);
const cyl = (rt, rb, h, material, x, y, z, seg = 40) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material, x, y, z);
const ring = (R, r, material, x, y, z, arc = PI * 2) => mesh(new THREE.TorusGeometry(R, r, 10, 48, arc), material, x, y, z);
const flat = (m) => { m.rotation.x = PI / 2; return m; };
const latheMesh = (profile, material, seg = 56) => mesh(lathe(profile, seg), material);
function tube(points, r, material, seg = 64, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed, 'centripetal');
  return mesh(new THREE.TubeGeometry(curve, seg, r, 10, closed), material);
}
// 두 점을 잇는 막대. set(a, b)로 옮긴다.
function stick(material, r, a = V(), b = V(0, 1, 0)) {
  const m = mesh(new THREE.CylinderGeometry(r, r, 1, 16), material);
  const d = V(), up = V(0, 1, 0);
  m.set = (p, q) => {
    d.subVectors(q, p);
    const len = Math.max(0.001, d.length());
    m.position.copy(p).addScaledVector(d, 0.5);
    m.scale.y = len;
    m.quaternion.setFromUnitVectors(up, d.normalize());
  };
  m.set(a, b);
  return m;
}
// 옆면에 홈을 새긴 손잡이(축은 y)
function knob(r, h, material) {
  const g = new THREE.Group();
  g.add(cyl(r, r * 1.08, h, material, 0, h / 2, 0, 28));
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * PI * 2;
    const rib = mesh(new THREE.BoxGeometry(r * 0.12, h * 0.9, r * 0.12), material, Math.cos(a) * r * 1.02, h / 2, Math.sin(a) * r * 1.02);
    rib.rotation.y = -a;
    g.add(rib);
  }
  g.add(mesh(new THREE.BoxGeometry(r * 0.16, h * 0.14, r * 1.2), chrome(), 0, h * 1.02, 0));
  return g;
}
// 단자(나사 기둥)
function post(color) {
  const g = new THREE.Group();
  g.add(cyl(0.035, 0.04, 0.05, paint(color), 0, 0.025, 0, 24));
  g.add(cyl(0.015, 0.015, 0.05, brass(), 0, 0.07, 0, 16));
  g.add(cyl(0.026, 0.026, 0.025, paint(color), 0, 0.095, 0, 8));
  return g;
}

// ── 캔버스 그림 ──
// draw(g, w, h)를 그려 텍스처를 만든다. 글꼴이 늦게 오면 다시 그린다. tex.redraw(새 draw)로 바꾼다.
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  let fn = draw;
  const paintIt = () => { g.save(); g.clearRect(0, 0, w, h); fn(g, w, h); g.restore(); tex.needsUpdate = true; };
  paintIt();
  if (document.fonts && !document.fonts.check(FONT(40))) document.fonts.load(FONT(40), '0123N').then(paintIt).catch(() => {});
  tex.redraw = (next) => { fn = next || fn; paintIt(); };
  return tex;
}
// 눈금판용 면: 빛이 약해도 글자가 읽히게 살짝 스스로 빛난다.
function dialMat(tex, opts = {}) {
  return new THREE.MeshStandardMaterial({ map: tex, roughness: opts.roughness ?? 0.6, metalness: 0, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: opts.glow ?? 0.2, transparent: !!opts.transparent, envMapIntensity: 0.4 });
}
const plane = (w, h, material) => mesh(new THREE.PlaneGeometry(w, h), material);
// 투명 바탕에 글자·눈금만 있는 면(유리 눈금)
function decal(tex) {
  return new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
}
function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function text(g, s, x, y, px, color = INK, rot = 0, weight = 800) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.font = FONT(px, weight);
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(String(s), 0, 0);
  g.restore();
}
// 액정 화면 글
const lcd = (value) => (g, w, h) => {
  g.fillStyle = '#c8ead6';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(0,0,0,.07)';
  for (let y = 4; y < h; y += 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  let px = h * 0.68;
  g.font = FONT(px);
  const tw = g.measureText(value).width;
  if (tw > w * 0.9) px *= (w * 0.9) / tw;
  text(g, value, w / 2, h / 2 + 3, px, '#0d3b2a');
};

// ── 액체 ──
// rAt(y): 그 높이의 안쪽 반지름, floor: 안 바닥 높이, top: 가장 높은 곳. 옆면 + 수면 + 수면 선.
function liquidBody(rAt, floor, top, tint = 0x5fb0ea, opacity = 0.42) {
  const g = new THREE.Group();
  const body = fresnel(new THREE.MeshPhysicalMaterial({ color: tint, roughness: 0.05, transparent: true, opacity, clearcoat: 1, envMapIntensity: 0.9, depthWrite: false }), { edge: Math.min(0.92, opacity + 0.32), pow: 1.8 });
  const face = new THREE.MeshPhysicalMaterial({ color: tint, roughness: 0.02, transparent: true, opacity: Math.min(0.85, opacity + 0.14), clearcoat: 1, envMapIntensity: 1.4, depthWrite: false });
  const line = new THREE.MeshStandardMaterial({ color: new THREE.Color(tint).multiplyScalar(0.72), roughness: 0.2 });
  const side = new THREE.Mesh(new THREE.BufferGeometry(), body);
  const surf = new THREE.Mesh(new THREE.CircleGeometry(1, 48), face);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.022, 6, 64), line);
  side.renderOrder = 3;
  surf.renderOrder = 4;
  rim.renderOrder = 4;
  surf.rotation.x = -PI / 2;
  rim.rotation.x = -PI / 2;
  g.add(side, surf, rim);
  let level = null;
  g.set = (y) => {
    const h = Math.min(top, Math.max(floor, y));
    if (level != null && Math.abs(h - level) < 0.0015) return;
    level = h;
    const on = h > floor + 0.004;
    side.visible = surf.visible = rim.visible = on;
    if (!on) return;
    const pts = [[0.001, floor]];
    for (let i = 0; i <= 24; i++) { const yy = floor + ((h - floor) * i) / 24; pts.push([rAt(yy), yy]); }
    side.geometry.dispose();
    side.geometry = lathe(pts, 56);
    const r = rAt(h);
    surf.position.y = h;
    surf.scale.set(r, r, 1);
    rim.position.y = h;
    rim.scale.set(r * 0.99, r * 0.99, r);
  };
  g.tint = (color, op) => {
    body.color.set(color);
    face.color.set(color);
    line.color.set(color).multiplyScalar(0.72);
    if (op != null) { body.opacity = op; face.opacity = Math.min(0.85, op + 0.14); }
  };
  Object.defineProperty(g, 'level', { get: () => level });
  return g;
}
// 액체를 담는 그릇에 공통 메서드를 붙인다.
function holder(g, liquid, floor, level) {
  g.add(liquid);
  liquid.set(level || floor);
  g.floor = floor;
  g.setLevel = (y) => liquid.set(y);
  g.setTint = (color, opacity) => liquid.tint(color, opacity);
  Object.defineProperty(g, 'level', { get: () => liquid.level });
  return g;
}
const glassShell = (profile, opacity = 0.08) => {
  const m = latheMesh(profile, thickGlass(0xeaf4f8, opacity), 72);
  m.renderOrder = 6;
  return m;
};
const glassEdge = () => new THREE.MeshPhysicalMaterial({ color: 0x9fbdd6, roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.8, clearcoat: 1, envMapIntensity: 1.6 });
const glassFoot = (r, h) => {
  const m = cyl(r, r * 0.97, h, new THREE.MeshPhysicalMaterial({ color: 0xbfe0da, roughness: 0.04, transparent: true, opacity: 0.4, clearcoat: 1, depthWrite: false }), 0, h / 2, 0, 56);
  m.renderOrder = 5;
  return m;
};
// 둥근 벽에 붙는 눈금 띠(앞쪽 +z). marks: [[y, 글 또는 '', 긴 눈금인가]]
function wallScale(r, y0, y1, marks, arc = 1.25, unit = '') {
  const W = 256, H = Math.max(128, Math.round((W * (y1 - y0)) / (r * arc)));
  const tex = canvasTex(W, H, (g) => {
    g.strokeStyle = '#1d3560';
    g.lineCap = 'round';
    marks.forEach(([y, label, long]) => {
      const py = H - ((y - y0) / (y1 - y0)) * H;
      g.lineWidth = long ? 9 : 6;
      g.beginPath();
      g.moveTo(W * 0.06, py);
      g.lineTo(W * (long ? 0.46 : 0.28), py);
      g.stroke();
      if (label !== '') text(g, label, W * 0.72, py, 62, '#1d3560');
    });
    if (unit) text(g, unit, W * 0.72, 32, 48, '#1d3560');
  });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 40, 1, true, -arc / 2, arc), decal(tex));
  m.position.y = (y0 + y1) / 2;
  m.renderOrder = 7;
  return m;
}

// ════════ 받침 ════════
export function ringStand({ h = 2.4, armY = h - 0.15, armLen = 0.62, color = 0x2f3b55 } = {}) {
  const g = new THREE.Group(), rodX = -0.24;
  const iron = new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, metalness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  g.add(rbox(0.86, 0.09, 0.62, 0.035, iron, 0, 0.065, 0));
  [[-0.36, -0.24], [0.36, -0.24], [-0.36, 0.24], [0.36, 0.24]].forEach(([x, z]) => g.add(cyl(0.05, 0.06, 0.025, rubber(), x, 0.012, z, 20)));
  g.add(cyl(0.075, 0.085, 0.07, steel(), rodX, 0.14, 0));
  g.add(cyl(0.035, 0.035, h - 0.1, chrome(), rodX, 0.1 + (h - 0.1) / 2, 0, 24));
  g.add(mesh(new THREE.SphereGeometry(0.038, 20, 14), chrome(), rodX, h, 0));
  const head = new THREE.Group();
  head.add(rbox(0.14, 0.15, 0.13, 0.03, iron));
  const screw = knob(0.045, 0.05, rubber());
  screw.rotation.x = PI / 2;
  screw.position.set(0, 0, 0.065);
  head.add(screw);
  g.add(head);
  const arm = stick(chrome(), 0.025);
  g.add(arm);
  const grip = new THREE.Group();
  grip.add(rbox(0.07, 0.085, 0.09, 0.02, iron));
  grip.add(cyl(0.012, 0.012, 0.06, brass(), 0, -0.06, 0, 12));
  g.add(grip);
  const hook = ring(0.028, 0.008, steel(), 0, 0, 0);
  g.add(hook);
  g.rodX = rodX;
  g.tip = V(rodX + armLen, armY, 0);
  g.setArm = (y) => {
    head.position.set(rodX, y, 0);
    arm.set(V(rodX, y, 0), V(rodX + armLen + 0.04, y, 0));
    grip.position.set(rodX + armLen, y, 0);
    hook.position.set(rodX + armLen, y - 0.1, 0);
    g.tip.set(rodX + armLen, y - 0.12, 0);
  };
  g.setArm(armY);
  return g;
}

// ════════ 힘 ════════
export function springScale({ max = 5, unit = 'N', w = 0.46, h = 1.16, lying = false, dir = 1, color = 0x2456c4, value = 0 } = {}) {
  const g = new THREE.Group(), s = new THREE.Group(), base = 0.22, depth = 0.13;
  const trim = chrome();
  s.add(rbox(w, h, depth, 0.06, paint(color), 0, base + h / 2, 0));
  s.add(rbox(w * 0.9, h * 0.94, 0.02, 0.01, trim, 0, base + h / 2, depth / 2 - 0.002));
  const fw = w * 0.82, fh = h * 0.9, fy = base + h / 2;
  const zeroY = base + h * (lying ? 0.79 : 0.83), fullY = base + h * 0.1;
  const CW = 256, CH = Math.round((CW * fh) / fw);
  const rot = lying ? (dir * PI) / 2 : 0;
  const major = max <= 10 ? max : 5;
  const tex = canvasTex(CW, CH, (c) => {
    c.fillStyle = '#fdfdf8';
    roundRect(c, 0, 0, CW, CH, 14);
    c.fill();
    const py = (y) => ((fy + fh / 2 - y) / fh) * CH;
    const per = max <= 10 ? (lying ? 5 : 10) : 4;
    c.strokeStyle = INK;
    for (let i = 0; i <= major * per; i++) {
      const y = py(zeroY - ((zeroY - fullY) * i) / (major * per));
      const big = i % per === 0, mid = i % per === per / 2;
      c.lineWidth = big ? 7 : mid ? 4.5 : 2.5;
      c.beginPath();
      c.moveTo(CW * 0.08, y);
      c.lineTo(CW * (big ? 0.46 : mid ? 0.38 : 0.28), y);
      c.stroke();
      if (big) text(c, +((max * i) / (major * per)).toFixed(2), CW * 0.72, y, lying ? 68 : 82, INK, rot);
    }
    text(c, unit, CW * 0.72, py(base + h * (lying ? 0.9 : 0.93)), lying ? 54 : 64, '#c2452d', rot);
  });
  const face = plane(fw, fh, dialMat(tex, { glow: 0.28 }));
  face.position.set(0, fy, depth / 2 + 0.01);
  s.add(face);
  const red = new THREE.MeshStandardMaterial({ color: 0xe0362a, roughness: 0.35, emissive: 0xe0362a, emissiveIntensity: 0.3 });
  const needle = new THREE.Group();
  needle.add(mesh(new THREE.BoxGeometry(w * 0.64, 0.024, 0.012), red, -w * 0.08, 0, 0));
  const head = mesh(new THREE.ConeGeometry(0.04, 0.09, 3), red, -w * 0.43, 0, 0);
  head.rotation.z = -PI / 2;
  needle.add(head);
  needle.position.z = depth / 2 + 0.026;
  s.add(needle);
  // 위: 고리와 영점 나사, 아래: 봉과 갈고리
  s.add(cyl(0.07, 0.08, 0.05, trim, 0, base + h + 0.02, 0, 28));
  const zero = knob(0.035, 0.045, brass());
  zero.position.set(w * 0.28, base + h - 0.005, 0);
  s.add(zero);
  s.add(ring(0.07, 0.018, steel(), 0, base + h + 0.105, 0));
  s.add(cyl(0.05, 0.035, 0.05, trim, 0, base - 0.02, 0, 24));
  s.add(cyl(0.017, 0.017, 0.12, steel(), 0, 0.14, 0, 14));
  s.add(tube([V(0, 0.1, 0), V(0.002, 0.075, 0), V(0.048, 0.055, 0), V(0.048, 0.022, 0), V(0.01, 0.004, 0), V(-0.032, 0.022, 0), V(-0.035, 0.048, 0)], 0.012, steel(), 40));
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sy]) => {
    const screw = cyl(0.014, 0.014, 0.012, steel(), sx * w * 0.415, fy + sy * h * 0.455, depth / 2 + 0.012, 14);
    screw.rotation.x = PI / 2;
    s.add(screw);
  });
  const top = base + h + 0.175;
  if (lying) {
    const turn = new THREE.Group();
    s.rotation.z = (dir * PI) / 2;
    s.position.x = (dir * top) / 2;
    turn.add(s);
    turn.rotation.x = -PI / 2;
    turn.position.y = depth / 2 + 0.005;
    g.add(turn);
    g.hook = V((dir * top) / 2, depth / 2 + 0.005, 0);
    g.top = V((-dir * top) / 2, depth / 2 + 0.005, 0);
  } else {
    g.add(s);
    g.hook = V(0, 0.015, 0);
    g.top = V(0, top - 0.02, 0);
  }
  g.height = top;
  g.setValue = (v) => { needle.position.y = zeroY - (zeroY - fullY) * Math.max(-0.02, Math.min(1.03, v / max)); };
  g.setValue(value);
  return g;
}

export function hookWeight({ r = 0.13, h = 0.11, text: mark = '' } = {}) {
  const g = new THREE.Group();
  g.add(latheMesh(round([[0.001, 0], [r, 0, 0.018], [r, h, 0.018], [r * 0.3, h, 0.01], [r * 0.22, h + 0.022], [0.001, h + 0.022]]), brass(), 48));
  g.add(flat(ring(r * 1.002, 0.004, metal(0x8a6a24, 0.35), 0, h * 0.24, 0)));
  g.add(ring(0.024, 0.007, steel(), 0, h + 0.043, 0));
  if (mark) {
    const tex = canvasTex(256, 96, (c) => text(c, mark, 128, 50, 70, '#4a3508'));
    const band = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.002, r + 0.002, h * 0.72, 40, 1, true, -0.8, 1.6), decal(tex));
    band.position.y = h * 0.55;
    g.add(band);
  }
  g.height = h + 0.067;
  g.top = V(0, h + 0.06, 0);
  return g;
}

export function slottedWeight({ n = 3, max = 5, r = 0.15 } = {}) {
  const g = new THREE.Group(), disc = 0.07, body = brass(), rod = steel();
  const H = 0.06 + max * disc + 0.08;
  g.add(cyl(r * 0.72, r * 0.72, 0.035, rod, 0, 0.018, 0));
  g.add(cyl(0.018, 0.018, H, rod, 0, H / 2, 0, 16));
  g.add(ring(0.034, 0.009, rod, 0, H + 0.03, 0));
  const discs = Array.from({ length: max }, (_, i) => {
    const d = new THREE.Group(), slot = 0.34;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, r, slot / 2, PI * 2 - slot / 2, false);
    shape.absarc(0, 0, 0.03, -0.8, 0.8, true);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: disc - 0.018, bevelEnabled: true, bevelThickness: 0.007, bevelSize: 0.007, bevelSegments: 2, curveSegments: 40 });
    const m = mesh(geo, body);
    m.rotation.x = -PI / 2;
    m.position.y = 0.007;
    d.add(m);
    d.position.y = 0.035 + i * disc;
    d.rotation.y = i * 2.3 - PI / 2;
    g.add(d);
    return d;
  });
  g.setCount = (k) => discs.forEach((d, i) => { d.visible = i < k; });
  g.setCount(n);
  g.height = H + 0.064;
  g.top = V(0, H + 0.055, 0);
  return g;
}

export function coilSpring({ turns = 14, r = 0.085, len = 0.6, wire: thick = 0.013, color = 0xc9d2de } = {}) {
  const g = new THREE.Group(), material = metal(color, 0.2);
  const body = mesh(new THREE.BufferGeometry(), material);
  const eye = 0.045;
  const topEye = ring(0.028, thick * 0.8, material), botEye = ring(0.028, thick * 0.8, material);
  botEye.position.y = 0.028;
  g.add(body, topEye, botEye);
  let now = -1;
  g.top = V(0, len, 0);
  g.setLength = (L) => {
    if (Math.abs(L - now) < 0.002) return;
    now = L;
    const span = Math.max(turns * thick * 2, L - eye * 2), N = turns * 20, pts = [V(0, eye - 0.012, 0), V(0, eye, 0)];
    for (let i = 0; i <= N; i++) {
      const u = i / N, a = u * turns * PI * 2, k = Math.min(1, Math.min(u, 1 - u) * turns * 1.6 + 0.12);
      pts.push(V(Math.cos(a) * r * k, eye + span * u, Math.sin(a) * r * k));
    }
    pts.push(V(0, eye + span, 0), V(0, L - eye + 0.012, 0));
    body.geometry.dispose();
    body.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N * 2, thick, 8);
    topEye.position.y = L - 0.028;
    g.top.set(0, L, 0);
  };
  Object.defineProperty(g, 'length', { get: () => now });
  g.setLength(len);
  return g;
}

export function ruler({ cm = 15, unit = 0.1, vertical = true, zeroTop = true, stand = false, width = 0.3 } = {}) {
  const g = new THREE.Group(), pad = unit * 0.8, L = cm * unit + pad * 2;
  const PX = Math.min(256 / width, 4000 / L), CW = Math.round(width * PX), CH = Math.round(L * PX);
  const every = unit >= 0.085 ? 1 : unit >= 0.045 ? 2 : 5;
  const tex = canvasTex(vertical ? CW : CH, vertical ? CH : CW, (c, w, h) => {
    c.fillStyle = '#ffd95c';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#2b2410';
    for (let i = 0; i <= cm * 10; i++) {
      const at = (pad + (i / 10) * unit) * PX, big = i % 10 === 0, half = i % 5 === 0;
      if (!big && !half && unit * PX < 40) continue;
      const len = CW * (big ? 0.34 : half ? 0.24 : 0.14);
      c.lineWidth = big ? 6 : half ? 4 : 2;
      c.beginPath();
      if (vertical) {
        const y = zeroTop ? at : CH - at;
        c.moveTo(0, y);
        c.lineTo(len, y);
        c.stroke();
        if (big && (i / 10) % every === 0) text(c, i / 10, CW * 0.66, y, Math.min(CW * 0.36, unit * PX * every * 0.86), '#1c1707');
      } else {
        c.moveTo(at, 0);
        c.lineTo(at, len);
        c.stroke();
        if (big && (i / 10) % every === 0) text(c, i / 10, at, CW * 0.6, Math.min(CW * 0.34, unit * PX * every * 0.66), '#1c1707');
      }
    }
    text(c, 'cm', vertical ? CW * 0.66 : CH - pad * PX * 2.4, vertical ? (zeroTop ? CH - pad * PX * 0.45 : pad * PX * 0.45) : CW * 0.86, CW * 0.16, '#5c4a0c');
  });
  const W = vertical ? width : L, H = vertical ? L : width, T = 0.028;
  const lift = stand ? 0.06 : 0;
  const plank = new THREE.Group();
  plank.add(rbox(W, H, T, 0.01, matte(0xe5b93a, 0.4)));
  const face = plane(W * 0.992, H * 0.995, dialMat(tex, { glow: 0.18 }));
  face.position.z = T / 2 + 0.002;
  plank.add(face);
  if (vertical) plank.position.y = lift + H / 2;
  else { plank.rotation.x = -PI / 2; plank.position.y = T / 2 + 0.004; }
  g.add(plank);
  if (stand && vertical) {
    g.add(cyl(0.19, 0.21, 0.06, paint(0x2f3b55), 0, 0.03, -0.05));
    g.add(cyl(0.02, 0.02, lift + H * 0.5, chrome(), 0, (lift + H * 0.5) / 2, -0.05, 16));
    g.add(rbox(width * 0.5, 0.06, 0.08, 0.015, paint(0x2f3b55), 0, lift + H * 0.5, -0.04));
  }
  g.length = cm * unit;
  g.yOf = (v) => (vertical ? lift + (zeroTop ? L - pad - v * unit : pad + v * unit) : T);
  g.xOf = (v) => (vertical ? 0 : -L / 2 + pad + v * unit);
  g.zero = V(vertical ? -width / 2 : g.xOf(0), g.yOf(0), vertical ? T / 2 : 0);
  return g;
}

// ════════ 유리 기구 ════════
export function beaker({ r = 0.46, h = 1.05, level = 0, tint = 0x4fa8e8, opacity = 0.34, max = 0 } = {}) {
  const g = new THREE.Group(), wall = 0.028, floor = 0.055;
  const shell = glassShell(round([[0.001, 0.006], [r, 0, 0.07], [r, h - 0.05], [r + 0.028, h - 0.012, 0.02], [r + 0.032, h + 0.008], [r + 0.012, h + 0.012], [r - wall, h - 0.04], [r - wall, floor, 0.05], [0.001, floor]]), 0.07);
  // 따르는 주둥이: 입구 왼쪽 앞 한 곳을 밖으로 당긴다
  const spout = (a, k) => {
    const d = Math.atan2(Math.sin(a), Math.cos(a));
    return 1 + k * Math.exp(-((d / 0.24) ** 2));
  };
  const p = shell.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), rr = Math.hypot(x, z);
    if (y < h * 0.86 || rr < 0.01) continue;
    const k = spout(Math.atan2(z, x) - PI * 0.82, 0.17 * ((y - h * 0.86) / (h * 0.14)));
    p.setX(i, x * k);
    p.setZ(i, z * k);
  }
  shell.geometry.computeVertexNormals();
  g.add(shell, glassFoot(r - 0.03, floor));
  const lip = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * PI * 2, rr = (r + 0.02) * spout(a - PI * 0.82, 0.16);
    return V(Math.cos(a) * rr, h + 0.006, Math.sin(a) * rr);
  });
  const rim = tube(lip, 0.015, glassEdge(), 144, true);
  rim.renderOrder = 7;
  g.add(rim);
  g.add(flat(ring(r - 0.012, 0.01, glassEdge(), 0, 0.022, 0)));
  const top = h - (max ? 0.22 : 0.14), n = 8, marks = [];
  for (let i = 1; i <= n; i++) {
    const y = floor + ((top - floor) * i) / n;
    marks.push([y, max && i % 2 === 0 ? String(Math.round((max * i) / n)) : '', i % 2 === 0]);
  }
  g.add(wallScale(r + 0.006, floor, h - 0.04, marks, 0.95, max ? 'mL' : ''));
  g.r = r;
  g.h = h;
  return holder(g, liquidBody(() => r - wall - 0.006, floor, h - 0.05, tint, opacity), floor, level);
}

export function testTube({ h = 1.1, r = 0.11, level = 0, tint = 0x4fa8e8, opacity = 0.5 } = {}) {
  const g = new THREE.Group(), wall = 0.014;
  const curve = [[0.001, 0]];
  for (let i = 1; i <= 8; i++) { const a = (i / 8) * (PI / 2); curve.push([r * Math.sin(a), r * (1 - Math.cos(a))]); }
  g.add(glassShell([...curve, [r, h - 0.02], [r + 0.018, h], [r - wall, h], [r - wall, r], [(r - wall) * 0.7, wall * 2.5], [0.001, wall]], 0.1));
  const lip = flat(ring(r + 0.004, 0.012, glassEdge(), 0, h, 0));
  lip.renderOrder = 7;
  g.add(lip);
  const inner = r - wall - 0.004;
  const rAt = (y) => (y >= r ? inner : inner * Math.sqrt(Math.max(0.02, 1 - ((r - y) / r) ** 2)));
  g.h = h;
  g.r = r;
  return holder(g, liquidBody(rAt, wall * 2, h - 0.04, tint, opacity), wall * 2, level);
}

export function testTubeRack({ n = 4, h = 1.05, r = 0.1, tints = [0x4fa8e8, 0x57b36a, 0xe0a93a, 0xd8604f, 0x8a6fd1], level = 0.5 } = {}) {
  const g = new THREE.Group(), gap = r * 2 + 0.12, W = n * gap + 0.14;
  const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.5 });
  g.add(rbox(W, 0.09, 0.4, 0.03, wood, 0, 0.045, 0));
  const plate = new THREE.Shape([[-W / 2, -0.2], [W / 2, -0.2], [W / 2, 0.2], [-W / 2, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)));
  g.tubes = [];
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * gap;
    const hole = new THREE.Path();
    hole.absarc(x, 0, r + 0.024, 0, PI * 2, true);
    plate.holes.push(hole);
    g.add(flat(ring(r + 0.03, 0.012, chrome(), x, h * 0.6 + 0.045, 0)));
    const t = testTube({ h, r, level, tint: tints[i % tints.length] });
    t.position.set(x, 0.092, 0);
    g.add(t);
    g.tubes.push(t);
  }
  const board = mesh(new THREE.ExtrudeGeometry(plate, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 }), wood);
  board.rotation.x = -PI / 2;
  board.position.y = h * 0.6;
  g.add(board);
  [-W / 2 + 0.05, W / 2 - 0.05].forEach((x) => [-0.14, 0.14].forEach((z) => g.add(cyl(0.025, 0.025, h * 0.6, chrome(), x, h * 0.3 + 0.04, z, 14))));
  return g;
}

export function flask({ kind = 'erlenmeyer', h = 1.2, level = 0, tint = 0x4fa8e8, opacity = 0.4 } = {}) {
  const g = new THREE.Group(), wall = 0.024, floor = 0.045;
  let profile, rAt, top, neck;
  if (kind === 'volumetric') {
    const R = h * 0.28, cy = R * 0.93;
    neck = 0.085;
    const bulbR = (y) => Math.sqrt(Math.max(0, R * R - (y - cy) ** 2));
    const join = cy + Math.sqrt(R * R - (neck + 0.03) ** 2);
    profile = [[0.001, 0.004], [bulbR(0.02) - 0.02, 0]];
    for (let i = 0; i <= 20; i++) { const y = 0.03 + ((join - 0.03) * i) / 20; profile.push([bulbR(y), y]); }
    profile.push([neck, join + 0.07], [neck, h - 0.04], [neck + 0.025, h], [neck - wall, h]);
    rAt = (y) => (y < join ? Math.max(0.05, bulbR(y) - wall) : neck - wall);
    top = h - 0.08;
    g.add(flat(ring(neck + 0.002, 0.006, matte(0x1d3560), 0, h * 0.78, 0)));
    g.add(cyl(neck + 0.012, neck - wall, 0.11, paint(0x2f6f5a), 0, h + 0.035, 0, 28));
  } else {
    const R = h * 0.4;
    neck = h * 0.13;
    const shoulder = h * 0.68;
    profile = round([[0.001, 0.006], [R, 0, 0.09], [neck, shoulder, 0.12], [neck, h - 0.03], [neck + 0.028, h], [neck - wall, h]]);
    rAt = (y) => (y < shoulder ? R - (R - neck) * (y / shoulder) - wall - 0.01 : neck - wall);
    top = h - 0.06;
    const y0 = h * 0.12, y1 = h * 0.54;
    const tex = canvasTex(256, 384, (c) => {
      c.strokeStyle = '#1d3560';
      c.lineWidth = 7;
      [0.18, 0.28, 0.38, 0.48].forEach((k, i) => {
        const py = 384 - ((h * k - y0) / (y1 - y0)) * 384;
        c.beginPath();
        c.moveTo(50, py);
        c.lineTo(i % 2 ? 130 : 100, py);
        c.stroke();
        if (i % 2) text(c, (i + 1) * 50, 192, py, 56, '#1d3560');
      });
    });
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(R - (R - neck) * (y1 / shoulder) + 0.008, R - (R - neck) * (y0 / shoulder) + 0.008, y1 - y0, 40, 1, true, -0.55, 1.1), decal(tex));
    cone.position.y = (y0 + y1) / 2;
    cone.renderOrder = 7;
    g.add(cone);
    g.add(flat(ring(R - 0.035, 0.01, glassEdge(), 0, 0.022, 0)));
  }
  g.add(glassShell(profile, 0.08));
  const lip = flat(ring(neck + 0.01, 0.016, glassEdge(), 0, h, 0));
  lip.renderOrder = 7;
  g.add(lip);
  g.h = h;
  return holder(g, liquidBody(rAt, floor, top, tint, opacity), floor, level);
}

export function graduatedCylinder({ h = 1.5, r = 0.17, max = 100, level = 0, tint = 0x4fa8e8, opacity = 0.45 } = {}) {
  const g = new THREE.Group(), wall = 0.018, floor = 0.1;
  g.add(cyl(r * 1.75, r * 1.9, 0.07, paint(0x2456c4), 0, 0.035, 0, 6));
  g.add(glassShell([[0.001, 0.06], [r, 0.07], [r, h - 0.03], [r + 0.022, h], [r - wall, h], [r - wall, floor], [0.001, floor]], 0.09));
  const lip = flat(ring(r + 0.008, 0.013, glassEdge(), 0, h, 0));
  lip.renderOrder = 7;
  g.add(lip);
  g.add(flat(ring(r + 0.02, 0.022, paint(0x2456c4), 0, h * 0.965, 0)));
  const top = h * 0.84;
  g.yOf = (ml) => floor + ((top - floor) * ml) / max;
  const marks = [];
  for (let i = 1; i <= 20; i++) marks.push([g.yOf((max * i) / 20), i % 4 === 0 ? String((max * i) / 20) : '', i % 4 === 0]);
  g.add(wallScale(r + 0.004, floor, h * 0.95, marks, 2.0, 'mL'));
  g.h = h;
  holder(g, liquidBody(() => r - wall - 0.004, floor, h - 0.05, tint, opacity), floor, level);
  g.setMl = (ml) => g.setLevel(g.yOf(ml));
  return g;
}

export function dropper({ tint = 0x4fa8e8, level = 0.5 } = {}) {
  const g = new THREE.Group();
  g.add(glassShell([[0.012, 0], [0.018, 0.01], [0.05, 0.22], [0.05, 0.62], [0.062, 0.64], [0.036, 0.64], [0.036, 0.23], [0.008, 0.012]], 0.2));
  const liquid = liquidBody((y) => (y < 0.22 ? 0.008 + (y / 0.22) * 0.028 : 0.036), 0.015, 0.6, tint, 0.75);
  g.add(liquid);
  g.add(cyl(0.07, 0.07, 0.08, paint(0x2f3b55), 0, 0.66, 0, 28));
  const bulbShape = latheMesh(round([[0.001, 0], [0.055, 0], [0.062, 0.05], [0.082, 0.13, 0.05], [0.062, 0.24, 0.05], [0.001, 0.25]]), rubber(0xb8463a), 32);
  bulbShape.position.y = 0.7;
  g.add(bulbShape);
  g.tip = V(0, 0, 0);
  g.setLevel = (k) => liquid.set(0.015 + clamp01(k) * 0.56);
  g.setTint = (color) => liquid.tint(color);
  g.setSqueeze = (k) => { bulbShape.scale.set(1 - clamp01(k) * 0.34, 1, 1 - clamp01(k) * 0.34); };
  g.setLevel(level);
  return g;
}

export function pipette({ tint = 0x4fa8e8, level = 0, h = 1.6 } = {}) {
  const g = new THREE.Group(), belly = h * 0.45;
  g.add(glassShell(round([[0.01, 0], [0.02, 0.02], [0.028, belly - 0.24], [0.085, belly - 0.12, 0.05], [0.085, belly + 0.12, 0.05], [0.028, belly + 0.24], [0.028, h], [0.018, h], [0.008, 0.01]]), 0.2));
  const rAt = (y) => {
    const d = Math.abs(y - belly);
    if (d < 0.12) return 0.07;
    return d < 0.24 ? 0.07 - ((d - 0.12) / 0.12) * 0.052 : 0.018;
  };
  const liquid = liquidBody(rAt, 0.02, h - 0.06, tint, 0.75);
  g.add(liquid);
  g.add(flat(ring(0.031, 0.005, matte(0x1d3560), 0, h * 0.82, 0)));
  const filler = latheMesh(round([[0.001, 0], [0.04, 0], [0.04, 0.06], [0.11, 0.17, 0.06], [0.07, 0.3, 0.06], [0.001, 0.32]]), rubber(0x2f7a52), 32);
  filler.position.y = h - 0.03;
  g.add(filler);
  g.tip = V(0, 0, 0);
  g.setLevel = (k) => liquid.set(0.02 + clamp01(k) * (h * 0.82 - 0.02));
  g.setLevel(level);
  return g;
}

// ════════ 가열·온도 ════════
export function alcoholLamp({ flame = 0 } = {}) {
  const g = new THREE.Group();
  g.add(glassShell(round([[0.001, 0.008], [0.28, 0, 0.06], [0.34, 0.16, 0.1], [0.27, 0.34, 0.1], [0.1, 0.39, 0.04], [0.1, 0.45], [0.001, 0.45]]), 0.14));
  const fuel = liquidBody((y) => (y < 0.16 ? 0.25 + (y / 0.16) * 0.06 : 0.31 - ((y - 0.16) / 0.18) * 0.07), 0.025, 0.3, 0x9a5fd0, 0.45);
  fuel.set(0.2);
  g.add(fuel);
  g.add(flat(ring(0.27, 0.011, glassEdge(), 0, 0.022, 0)));
  g.add(cyl(0.12, 0.12, 0.08, brass(), 0, 0.475, 0, 32));
  g.add(cyl(0.05, 0.065, 0.06, brass(), 0, 0.54, 0, 24));
  g.add(tube([V(0, 0.08, 0.02), V(0.05, 0.22, 0), V(0, 0.44, 0), V(0, 0.615, 0)], 0.028, matte(0xf1ead8, 0.95), 24));
  const fire = new THREE.Group();
  fire.position.y = 0.6;
  const shape = [[0.001, 0], [0.05, 0.02], [0.08, 0.08], [0.078, 0.14], [0.052, 0.23], [0.024, 0.32], [0.001, 0.4]];
  // 아래는 파랗고 위로 갈수록 노랑·주황인 불꽃 색을 꼭짓점에 입힌다
  const flameShell = (stops, opacity) => {
    const geo = lathe(shape, 32), pos = geo.attributes.position, col = [], a = new THREE.Color(), b = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const u = clamp01(pos.getY(i) / 0.4) * (stops.length - 1), j = Math.min(stops.length - 2, Math.floor(u));
      a.set(stops[j]).lerp(b.set(stops[j + 1]), u - j);
      col.push(a.r, a.g, a.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity, depthWrite: false, toneMapped: false }));
  };
  const outer = flameShell([0x3d7bff, 0xffa21f, 0xff8614, 0xff6a10], 0.62);
  const core = flameShell([0x9fc4ff, 0xfff4b0, 0xffd94a, 0xffb020], 0.95);
  core.scale.set(0.6, 0.66, 0.6);
  core.position.y = 0.012;
  core.renderOrder = 8;
  outer.renderOrder = 9;
  fire.add(core, outer);
  g.add(fire);
  const cap = latheMesh(round([[0.001, 0.2], [0.075, 0.2, 0.03], [0.085, 0], [0.068, 0], [0.06, 0.17], [0.001, 0.18]]), thickGlass(0xcfe4ee, 0.35), 32);
  cap.position.set(0.52, 0, 0.18);
  g.add(cap);
  g.wick = V(0, 0.62, 0);
  g.setFlame = (k, t = 0) => {
    const v = clamp01(k);
    fire.visible = v > 0.01;
    const f = 1 + 0.06 * Math.sin(t * 17) + 0.04 * Math.sin(t * 29.7);
    fire.scale.set(0.55 + v * 0.55, (0.45 + v * 0.75) * f, 0.55 + v * 0.55);
    fire.rotation.z = 0.04 * Math.sin(t * 11.3) * v;
  };
  g.setFlame(flame);
  return g;
}

export function hotPlate({ on = false } = {}) {
  const g = new THREE.Group();
  g.add(rbox(1.04, 0.24, 0.94, 0.07, paint(0xdfe5ef), 0, 0.15, 0));
  [[-0.4, -0.36], [0.4, -0.36], [-0.4, 0.36], [0.4, 0.36]].forEach(([x, z]) => g.add(cyl(0.05, 0.06, 0.04, rubber(), x, 0.02, z, 20)));
  g.add(cyl(0.42, 0.44, 0.03, chrome(), 0, 0.28, -0.05, 64));
  const top = new THREE.MeshStandardMaterial({ color: 0x2b2f38, roughness: 0.32, metalness: 0.3, emissive: 0xff3b12, emissiveIntensity: 0 });
  g.add(cyl(0.39, 0.39, 0.03, top, 0, 0.3, -0.05, 64));
  const coils = new THREE.MeshStandardMaterial({ color: 0x4a4f5b, roughness: 0.4, metalness: 0.4, emissive: 0xff5a1e, emissiveIntensity: 0 });
  [0.1, 0.19, 0.28, 0.36].forEach((R) => g.add(flat(ring(R, 0.008, coils, 0, 0.317, -0.05))));
  const dial = knob(0.075, 0.06, paint(0x2f3b55));
  dial.rotation.x = PI / 2;
  dial.position.set(0.28, 0.15, 0.47);
  g.add(dial);
  const lamp = new THREE.MeshStandardMaterial({ color: 0x8b5a55, roughness: 0.25, emissive: 0xff2a1a, emissiveIntensity: 0 });
  g.add(mesh(new THREE.SphereGeometry(0.03, 20, 14), lamp, -0.32, 0.17, 0.47));
  g.topY = 0.322;
  g.setOn = (v) => {
    top.emissiveIntensity = v ? 0.2 : 0;
    coils.emissiveIntensity = v ? 1.5 : 0;
    lamp.emissiveIntensity = v ? 1.8 : 0;
  };
  g.setOn(on);
  return g;
}

export function thermometer({ min = 0, max = 100, h = 1.8, temp = 20 } = {}) {
  const g = new THREE.Group(), w = 0.4;
  const y0 = 0.3, y1 = h - 0.16;
  g.yOf = (t) => y0 + (y1 - y0) * clamp01((t - min) / (max - min));
  const plateH = h - 0.1, plateY = 0.14 + plateH / 2, PX = 256 / w, CH = Math.round(plateH * PX);
  const span = max - min;
  const major = span <= 60 ? 10 : span <= 150 ? 20 : 50;
  const minor = major / (major === 50 ? 5 : 10);
  const tex = canvasTex(256, CH, (c) => {
    c.fillStyle = '#fdfdf8';
    roundRect(c, 0, 0, 256, CH, 28);
    c.fill();
    c.strokeStyle = INK;
    const py = (y) => (plateY + plateH / 2 - y) * PX;
    for (let t = Math.ceil(min / minor) * minor; t <= max + 1e-6; t += minor) {
      const big = Math.abs(t / major - Math.round(t / major)) < 1e-6, y = py(g.yOf(t));
      c.lineWidth = big ? 6 : 2.5;
      c.beginPath();
      c.moveTo(146, y);
      c.lineTo(big ? 180 : 166, y);
      c.stroke();
      if (big) text(c, Math.round(t), 218, y, 44);
    }
    text(c, '℃', 58, 52, 58, '#c2452d');
  });
  g.add(rbox(w + 0.04, plateH + 0.04, 0.05, 0.02, paint(0x2f3b55), 0, plateY, -0.045));
  const face = plane(w, plateH, dialMat(tex, { glow: 0.26 }));
  face.position.set(0, plateY, -0.017);
  g.add(face);
  g.add(glassShell([[0.001, 0.1], [0.058, 0.11], [0.07, 0.17], [0.056, 0.23], [0.034, 0.27], [0.034, h - 0.07], [0.02, h - 0.04], [0.001, h - 0.035]], 0.22));
  const red = new THREE.MeshStandardMaterial({ color: 0xd8342a, roughness: 0.25, emissive: 0xd8342a, emissiveIntensity: 0.25 });
  g.add(mesh(new THREE.SphereGeometry(0.052, 24, 18), red, 0, 0.17, 0));
  const column = mesh(new THREE.CylinderGeometry(0.019, 0.019, 1, 16), red);
  g.add(column);
  g.add(cyl(0.18, 0.21, 0.08, paint(0x2f3b55), 0, 0.04, -0.03, 40));
  g.setTemp = (t) => {
    const top = g.yOf(t);
    column.scale.y = Math.max(0.01, top - 0.18);
    column.position.y = 0.18 + column.scale.y / 2;
  };
  g.setTemp(temp);
  return g;
}

// ════════ 재기 ════════
export function digitalBalance({ reading = '0.0 g' } = {}) {
  const g = new THREE.Group();
  g.add(rbox(1.16, 0.24, 1.08, 0.09, paint(0xe4e9f2), 0, 0.16, 0));
  [[-0.46, -0.42], [0.46, -0.42], [-0.46, 0.42], [0.46, 0.42]].forEach(([x, z]) => g.add(cyl(0.05, 0.065, 0.045, rubber(), x, 0.022, z, 20)));
  g.add(cyl(0.12, 0.16, 0.06, steel(), 0, 0.3, -0.1));
  g.add(latheMesh(round([[0.001, 0.33], [0.4, 0.33], [0.43, 0.355, 0.01], [0.43, 0.38], [0.405, 0.38], [0.39, 0.362], [0.001, 0.362]]), metal(0xc6ced9, 0.34), 64));
  const front = new THREE.Group();
  front.position.set(0, 0.17, 0.545);
  front.add(rbox(0.72, 0.2, 0.04, 0.03, paint(0x222b3d), -0.14, 0, 0));
  const tex = canvasTex(512, 128, lcd(reading));
  const screenFace = plane(0.62, 0.155, dialMat(tex, { glow: 0.45 }));
  screenFace.position.set(-0.14, 0, 0.024);
  front.add(screenFace);
  [0.34, 0.47].forEach((x, i) => {
    const b = cyl(0.046, 0.046, 0.04, paint(i ? 0x2456c4 : 0x8b96a8), x, 0, 0.01, 24);
    b.rotation.x = PI / 2;
    front.add(b);
  });
  g.add(front);
  g.add(cyl(0.04, 0.04, 0.02, new THREE.MeshPhysicalMaterial({ color: 0xa6e07a, roughness: 0.05, clearcoat: 1 }), 0.45, 0.285, 0.38, 24));
  let now = reading;
  g.panY = 0.38;
  g.setReading = (s) => { if (s === now) return; now = s; tex.redraw(lcd(s)); };
  return g;
}

export function meter({ kind = 'A', max = kind === 'V' ? 15 : kind === 'G' ? 30 : 3, value = 0 } = {}) {
  const g = new THREE.Group(), center = kind === 'G', min = center ? -max : 0;
  const color = kind === 'V' ? 0x2456c4 : kind === 'G' ? 0x2f7a52 : 0xb8463a;
  g.add(rbox(1.08, 0.2, 0.62, 0.06, paint(0x2f3b55), 0, 0.1, 0));
  const box = new THREE.Group();
  box.position.set(0, 0.2, -0.08);
  box.rotation.x = -0.18;
  g.add(box);
  box.add(rbox(1.08, 0.72, 0.26, 0.08, paint(color), 0, 0.36, 0));
  const fw = 0.94, fh = 0.6, CW = 640, CH = Math.round((CW * fh) / fw);
  const HALF = PI * 0.3, cx = CW / 2, cy = CH * 0.94, R = CH * 0.62;
  const angleOf = (v) => -HALF + ((v - min) / (max - min)) * HALF * 2;
  const steps = center ? 6 : max % 5 === 0 ? 5 : 3;
  const tex = canvasTex(CW, CH, (c) => {
    c.fillStyle = '#fdfdf8';
    roundRect(c, 0, 0, CW, CH, 24);
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 4;
    c.beginPath();
    c.arc(cx, cy, R, -PI / 2 - HALF, -PI / 2 + HALF);
    c.stroke();
    const per = 5;
    for (let i = 0; i <= steps * per; i++) {
      const v = min + ((max - min) * i) / (steps * per), a = angleOf(v), big = i % per === 0;
      const dx = Math.sin(a), dy = -Math.cos(a), len = big ? 36 : 20;
      c.lineWidth = big ? 7 : 3;
      c.beginPath();
      c.moveTo(cx + dx * R, cy + dy * R);
      c.lineTo(cx + dx * (R + len), cy + dy * (R + len));
      c.stroke();
      if (big) text(c, +Math.abs(v).toFixed(1), cx + dx * (R + 68), cy + dy * (R + 68), 44);
    }
    text(c, kind, cx, cy - R * 0.5, 96, kind === 'V' ? '#2456c4' : kind === 'G' ? '#1f8a5b' : '#c2452d');
    if (center) { text(c, '−', 44, CH - 50, 56); text(c, '+', CW - 44, CH - 50, 56); }
  });
  const face = plane(fw, fh, dialMat(tex, { glow: 0.26 }));
  face.position.set(0, 0.38, 0.132);
  box.add(face);
  const pivot = new THREE.Group();
  pivot.position.set(0, 0.38 + fh / 2 - (cy / CH) * fh, 0.148);
  box.add(pivot);
  const len = (R / CH) * fh * 1.08;
  pivot.add(mesh(new THREE.BoxGeometry(0.016, len, 0.008), matte(0x161a26, 0.4), 0, len / 2, 0));
  const hub = cyl(0.045, 0.045, 0.028, brass(), 0, 0, 0.006, 28);
  hub.rotation.x = PI / 2;
  pivot.add(hub);
  const glass = plane(fw, fh, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.04, clearcoat: 1, depthWrite: false }));
  glass.position.set(0, 0.38, 0.17);
  box.add(glass);
  g.terminals = [V(-0.34, 0.31, 0.22), V(0.34, 0.31, 0.22)];
  [[-0.34, 0x22262f], [0.34, 0xc2452d]].forEach(([x, col]) => { const p = post(col); p.position.set(x, 0.2, 0.22); g.add(p); });
  g.setValue = (v) => {
    const over = (max - min) * 0.04;
    pivot.rotation.z = -angleOf(Math.max(min - over, Math.min(max + over, v)));
  };
  g.setValue(value);
  return g;
}

export function syringe({ ml = 60, volume = ml * 0.7 } = {}) {
  const g = new THREE.Group(), r = 0.19, L = 1.3, y = 0.34, x0 = -0.8;
  const barrel = latheMesh([[r - 0.018, 0], [r, 0], [r, L], [r + 0.015, L]], thickGlass(0xe8f3f8, 0.13), 48);
  barrel.rotation.z = -PI / 2;
  barrel.position.set(x0, y, 0);
  barrel.renderOrder = 6;
  g.add(barrel);
  const clear = new THREE.MeshPhysicalMaterial({ color: 0xc3d3e0, roughness: 0.15, transparent: true, opacity: 0.65, clearcoat: 1 });
  const along = (m, x) => { m.rotation.z = -PI / 2; m.position.set(x, y, 0); g.add(m); return m; };
  along(cyl(r, 0.045, 0.1, clear, 0, 0, 0), x0 - 0.05);
  along(cyl(0.028, 0.04, 0.14, clear, 0, 0, 0), x0 - 0.17);
  const collar = ring(r, 0.015, glassEdge(), x0, y, 0);
  collar.rotation.y = PI / 2;
  g.add(collar);
  g.add(rbox(0.05, r * 2.9, r * 2.3, 0.02, clear, x0 + L + 0.01, y, 0));
  [x0 + 0.07, x0 + L - 0.07].forEach((x) => {
    g.add(rbox(0.12, y - r, 0.32, 0.025, paint(0xdfe5ef), x, (y - r) / 2, 0));
    const cradle = ring(r + 0.017, 0.017, paint(0xdfe5ef), x, y, 0, PI * 0.46);
    cradle.rotation.set(0, PI / 2, PI * 1.27);
    g.add(cradle);
  });
  const S = L * 0.9;
  const tex = canvasTex(1024, 256, (c) => {
    c.strokeStyle = INK;
    for (let i = 0; i <= 12; i++) {
      const v = (ml * i) / 12, x = 20 + (i / 12) * (1024 - 60), big = i % 2 === 0;
      c.lineWidth = big ? 8 : 5;
      c.beginPath();
      c.moveTo(x, 20);
      c.lineTo(x, big ? 112 : 76);
      c.stroke();
      if (big) text(c, Math.round(v), Math.max(34, x), 166, 66);
    }
    text(c, 'mL', 975, 228, 46);
  });
  const W = S * (1024 / (1024 - 60));
  const grad = plane(W, W / 4, decal(tex));
  grad.position.set(x0 - (20 / 1024) * W + W / 2, y - 0.02, r + 0.008);
  grad.renderOrder = 7;
  g.add(grad);
  const plunger = new THREE.Group();
  g.add(plunger);
  const seal = cyl(r - 0.022, r - 0.022, 0.09, rubber(), 0, 0, 0);
  seal.rotation.z = -PI / 2;
  seal.position.x = 0.045;
  plunger.add(seal);
  plunger.add(rbox(L, 0.075, 0.075, 0.018, paint(0x2456c4), L / 2 + 0.06, 0, 0));
  const push = cyl(0.15, 0.15, 0.06, paint(0x2456c4), 0, 0, 0);
  push.rotation.z = -PI / 2;
  push.position.x = L + 0.08;
  plunger.add(push);
  plunger.position.set(x0, y, 0);
  g.port = V(x0 - 0.24, y, 0);
  g.axisY = y;
  g.setVolume = (v) => { plunger.position.x = x0 + S * clamp01(v / ml); };
  g.setVolume(volume);
  return g;
}

export function pressureGauge({ max = 200, unit = 'kPa', value = 101 } = {}) {
  const g = new THREE.Group(), R = 0.38, cy = 0.3 + R;
  const HALF = PI * 0.75;
  g.add(cyl(0.09, 0.09, 0.08, brass(), 0, 0.04, 0, 6));
  g.add(cyl(0.05, 0.05, 0.24, brass(), 0, 0.2, 0, 24));
  const body = cyl(R + 0.05, R + 0.05, 0.16, chrome(), 0, cy, -0.02, 64);
  body.rotation.x = PI / 2;
  g.add(body);
  g.add(ring(R + 0.025, 0.03, chrome(), 0, cy, 0.065));
  const tex = canvasTex(512, 512, (c) => {
    c.fillStyle = '#fdfdf8';
    c.beginPath();
    c.arc(256, 256, 256, 0, PI * 2);
    c.fill();
    c.strokeStyle = INK;
    for (let i = 0; i <= 40; i++) {
      const a = -HALF + (i / 40) * HALF * 2, big = i % 8 === 0;
      const dx = Math.sin(a), dy = -Math.cos(a);
      c.lineWidth = big ? 8 : 3;
      c.beginPath();
      c.moveTo(256 + dx * 232, 256 + dy * 232);
      c.lineTo(256 + dx * (big ? 190 : 210), 256 + dy * (big ? 190 : 210));
      c.stroke();
      if (big) text(c, Math.round((max * i) / 40), 256 + dx * 144, 256 + dy * 144, 52);
    }
    text(c, unit, 256, 400, 52, '#2456c4');
  });
  g.add(mesh(new THREE.CircleGeometry(R, 72), dialMat(tex, { glow: 0.26 }), 0, cy, 0.064));
  const pivot = new THREE.Group();
  pivot.position.set(0, cy, 0.08);
  g.add(pivot);
  pivot.add(mesh(new THREE.BoxGeometry(0.022, R * 0.9, 0.008), matte(0xc2452d, 0.4), 0, R * 0.33, 0));
  const hub = cyl(0.045, 0.045, 0.03, brass(), 0, 0, 0.008, 28);
  hub.rotation.x = PI / 2;
  pivot.add(hub);
  g.port = V(0, 0.02, 0);
  g.setValue = (v) => { pivot.rotation.z = HALF - clamp01(v / max) * HALF * 2; };
  g.setValue(value);
  return g;
}

// ════════ 전기 ════════
export function battery({ text: mark = '1.5 V' } = {}) {
  const g = new THREE.Group(), r = 0.14, L = 0.66, y = 0.2;
  g.add(rbox(L + 0.2, 0.07, 0.34, 0.025, paint(0x2f3b55), 0, 0.035, 0));
  const tex = canvasTex(512, 256, (c) => {
    c.fillStyle = '#f2b632';
    c.fillRect(0, 0, 512, 256);
    c.fillStyle = '#1b2340';
    c.fillRect(0, 0, 150, 256);
    text(c, mark, 322, 130, 84, '#1b2340');
    text(c, '−', 75, 128, 110, '#ffffff');
    text(c, '+', 478, 128, 70);
  });
  const geo = new THREE.CylinderGeometry(r, r, L, 48, 1, true);
  const uv = geo.attributes.uv, pos = geo.attributes.position;
  for (let i = 0; i < uv.count; i++) {
    const a = Math.atan2(pos.getX(i), pos.getZ(i));
    uv.setXY(i, pos.getY(i) / L + 0.5, 0.5 - a / (PI * 1.2));
  }
  const body = mesh(geo, new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.35, clearcoat: 0.8 }), 0, y, 0);
  body.rotation.z = -PI / 2;
  g.add(body);
  [-1, 1].forEach((s) => {
    const cap = cyl(r, r, 0.03, chrome(), (s * (L + 0.03)) / 2, y, 0);
    cap.rotation.z = PI / 2;
    g.add(cap);
    g.add(rbox(0.03, 0.22, 0.16, 0.008, brass(), s * (L / 2 + 0.085), 0.16, 0));
  });
  const nub = cyl(0.045, 0.045, 0.05, chrome(), L / 2 + 0.05, y, 0, 24);
  nub.rotation.z = PI / 2;
  g.add(nub);
  g.minus = V(-L / 2 - 0.1, 0.24, 0);
  g.plus = V(L / 2 + 0.1, 0.24, 0);
  g.terminals = [g.plus, g.minus];
  return g;
}

export function powerSupply({ reading = '0.0 V' } = {}) {
  const g = new THREE.Group();
  g.add(rbox(1.3, 0.72, 0.8, 0.08, paint(0xdfe5ef), 0, 0.41, 0));
  [[-0.5, -0.28], [0.5, -0.28], [-0.5, 0.28], [0.5, 0.28]].forEach(([x, z]) => g.add(cyl(0.06, 0.07, 0.05, rubber(), x, 0.025, z, 20)));
  g.add(rbox(1.2, 0.62, 0.03, 0.02, paint(0x2f3b55), 0, 0.41, 0.398));
  for (let i = 0; i < 7; i++) g.add(mesh(new THREE.BoxGeometry(0.5, 0.012, 0.03), matte(0x8c97a8), 0, 0.772, -0.24 + i * 0.065));
  const tex = canvasTex(512, 192, lcd(reading));
  const screenFace = plane(0.62, 0.232, dialMat(tex, { glow: 0.45 }));
  screenFace.position.set(-0.23, 0.55, 0.418);
  g.add(screenFace);
  const dial = new THREE.Group();
  dial.position.set(0.33, 0.52, 0.415);
  const k = knob(0.11, 0.08, chrome());
  k.rotation.x = PI / 2;
  dial.add(k);
  g.add(dial);
  g.terminals = [V(-0.12, 0.24, 0.51), V(0.14, 0.24, 0.51)];
  [[-0.12, 0x22262f], [0.14, 0xc2452d]].forEach(([x, col]) => { const p = post(col); p.rotation.x = PI / 2; p.position.set(x, 0.24, 0.41); g.add(p); });
  g.add(rbox(0.14, 0.09, 0.05, 0.02, paint(0xc2452d), -0.45, 0.24, 0.415));
  let now = reading;
  g.setReading = (s) => { if (s === now) return; now = s; tex.redraw(lcd(s)); };
  g.setKnob = (v) => { dial.rotation.z = 2.2 - clamp01(v) * 4.4; };
  g.setKnob(0);
  return g;
}

export function bulb({ on = 0 } = {}) {
  const g = new THREE.Group();
  g.add(rbox(0.62, 0.09, 0.4, 0.03, paint(0x2f3b55), 0, 0.045, 0));
  g.add(cyl(0.13, 0.15, 0.09, paint(0xf2f4f8), 0, 0.135, 0));
  g.add(cyl(0.085, 0.085, 0.12, brass(), 0, 0.23, 0, 32));
  [0.19, 0.225, 0.26].forEach((y) => g.add(flat(ring(0.086, 0.009, brass(), 0, y, 0))));
  const globe = latheMesh(round([[0.075, 0.28], [0.09, 0.33], [0.185, 0.45, 0.08], [0.175, 0.62, 0.1], [0.001, 0.69]]), thickGlass(0xdcebf8, 0.14), 56);
  globe.renderOrder = 6;
  g.add(globe);
  const fill = new THREE.MeshBasicMaterial({ color: 0xffd45c, transparent: true, opacity: 0, depthWrite: false });
  const glowBody = new THREE.Mesh(new THREE.SphereGeometry(0.16, 32, 22), fill);
  glowBody.position.y = 0.5;
  g.add(glowBody);
  const glowTex = canvasTex(128, 128, (c) => {
    const gr = c.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,214,90,0.95)');
    gr.addColorStop(0.5, 'rgba(255,190,50,0.35)');
    gr.addColorStop(1, 'rgba(255,180,40,0)');
    c.fillStyle = gr;
    c.fillRect(0, 0, 128, 128);
  });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0, toneMapped: false }));
  halo.position.y = 0.5;
  halo.scale.set(1.2, 1.2, 1);
  halo.userData.noFrame = true;
  g.add(halo);
  g.add(cyl(0.006, 0.006, 0.2, steel(), -0.045, 0.38, 0, 8), cyl(0.006, 0.006, 0.2, steel(), 0.045, 0.38, 0, 8));
  const hot = new THREE.MeshStandardMaterial({ color: 0x6d5f4e, roughness: 0.4, emissive: 0xffb52e, emissiveIntensity: 0 });
  const pts = Array.from({ length: 61 }, (_, i) => V(-0.05 + (i / 60) * 0.1, 0.485 + Math.sin(i * 1.26) * 0.022, Math.cos(i * 1.26) * 0.022));
  g.add(tube(pts, 0.008, hot, 120));
  g.terminals = [V(-0.24, 0.16, 0.09), V(0.24, 0.16, 0.09)];
  [[-0.24, 0x22262f], [0.24, 0xc2452d]].forEach(([x, col]) => { const p = post(col); p.position.set(x, 0.09, 0.09); g.add(p); });
  g.setOn = (v) => {
    const k = clamp01(v);
    hot.emissiveIntensity = k * 3;
    fill.opacity = k * 0.62;
    glowBody.visible = k > 0.01;
    halo.material.opacity = k * 0.85;
    halo.visible = k > 0.01;
  };
  g.setOn(on);
  return g;
}

export function switchKnife({ closed = false } = {}) {
  const g = new THREE.Group();
  g.add(rbox(0.86, 0.1, 0.38, 0.03, paint(0x2f3b55), 0, 0.05, 0));
  const cu = copper();
  [-0.24, 0.24].forEach((x) => {
    g.add(rbox(0.12, 0.035, 0.14, 0.01, cu, x, 0.117, 0));
    [-0.032, 0.032].forEach((z) => g.add(rbox(0.07, 0.12, 0.014, 0.006, cu, x, 0.19, z)));
  });
  const arm = new THREE.Group();
  arm.position.set(-0.24, 0.2, 0);
  arm.add(rbox(0.56, 0.05, 0.036, 0.012, cu, 0.27, 0, 0));
  const handle = cyl(0.045, 0.06, 0.18, paint(0xc2452d), 0.63, 0, 0, 24);
  handle.rotation.z = -PI / 2;
  arm.add(handle);
  g.add(arm);
  const pin = cyl(0.026, 0.026, 0.1, chrome(), -0.24, 0.2, 0, 16);
  pin.rotation.x = PI / 2;
  g.add(pin);
  g.terminals = [V(-0.37, 0.2, 0), V(0.37, 0.2, 0)];
  [-0.37, 0.37].forEach((x) => { const p = post(0x8b96a8); p.position.set(x, 0.1, 0); g.add(p); });
  g.setClosed = (v) => { arm.rotation.z = (1 - clamp01(Number(v))) * 0.85; };
  g.setClosed(closed);
  return g;
}

export function resistor({ text: mark = '10 Ω' } = {}) {
  const g = new THREE.Group(), y = 0.24;
  g.add(rbox(0.86, 0.08, 0.42, 0.03, paint(0x2f3b55), 0, 0.04, 0));
  const body = latheMesh(round([[0.001, -0.2], [0.08, -0.2, 0.03], [0.08, -0.12, 0.03], [0.062, -0.08, 0.02], [0.062, 0.08, 0.02], [0.08, 0.12, 0.03], [0.08, 0.2, 0.03], [0.001, 0.2]]), paint(0xe6cfa0), 40);
  body.rotation.z = PI / 2;
  body.position.y = y;
  g.add(body);
  [[-0.06, 0x7a4a22], [-0.015, 0x22262f], [0.03, 0x22262f], [0.14, 0xc9a23a]].forEach(([x, col]) => {
    const band = cyl(Math.abs(x) > 0.1 ? 0.082 : 0.065, Math.abs(x) > 0.1 ? 0.082 : 0.065, 0.024, paint(col), x, y, 0);
    band.rotation.z = PI / 2;
    g.add(band);
  });
  [-1, 1].forEach((s) => g.add(tube([V(s * 0.2, y, 0), V(s * 0.3, y, 0), V(s * 0.33, 0.19, 0), V(s * 0.33, 0.11, 0)], 0.014, chrome(), 24)));
  g.terminals = [V(-0.33, 0.17, 0), V(0.33, 0.17, 0)];
  [-0.33, 0.33].forEach((x) => { const p = post(0x8b96a8); p.position.set(x, 0.08, 0); g.add(p); });
  const tex = canvasTex(256, 96, (c) => {
    c.fillStyle = '#fdfdf8';
    roundRect(c, 2, 2, 252, 92, 20);
    c.fill();
    text(c, mark, 128, 52, 62);
  });
  const tag = plane(0.36, 0.135, dialMat(tex, { transparent: true }));
  tag.position.set(0, 0.083, 0.13);
  tag.rotation.x = -PI / 2;
  g.add(tag);
  return g;
}

export function wire(points = [V(-0.5, 0.05, 0), V(0, 0.2, 0.2), V(0.5, 0.05, 0)], color = 0xc2452d, r = 0.017) {
  const g = new THREE.Group();
  const body = mesh(new THREE.BufferGeometry(), paint(color));
  const ends = [0, 1].map(() => mesh(new THREE.CylinderGeometry(r * 1.7, r * 1.7, r * 4, 14), chrome()));
  g.add(body, ...ends);
  const up = V(0, 1, 0), d = V();
  let last = '';
  g.setPoints = (list) => {
    const key = list.map((p) => `${p.x.toFixed(3)},${p.y.toFixed(3)},${p.z.toFixed(3)}`).join(';');
    if (key === last) return;
    last = key;
    const curve = new THREE.CatmullRomCurve3(list, false, 'centripetal');
    body.geometry.dispose();
    body.geometry = new THREE.TubeGeometry(curve, Math.max(24, list.length * 24), r, 10);
    ends.forEach((e, i) => {
      e.position.copy(curve.getPoint(i));
      e.quaternion.setFromUnitVectors(up, d.copy(curve.getTangent(i)).normalize());
    });
  };
  g.setPoints(points);
  return g;
}

// ════════ 자기 ════════
export function barMagnet({ len = 1 } = {}) {
  const g = new THREE.Group();
  const side = (s, color, letter) => {
    g.add(rbox(len / 2, 0.16, 0.26, 0.022, paint(color), (s * len) / 4, 0.08, 0));
    const tex = canvasTex(128, 128, (c) => text(c, letter, 64, 70, 108, '#ffffff'));
    const top = plane(0.18, 0.18, decal(tex));
    top.rotation.x = -PI / 2;
    top.position.set(s * len * 0.34, 0.162, 0);
    g.add(top);
    const front = plane(0.135, 0.135, decal(tex));
    front.position.set(s * len * 0.34, 0.08, 0.132);
    g.add(front);
  };
  side(-1, 0x2456c4, 'S');
  side(1, 0xd23b30, 'N');
  g.north = V(len / 2, 0.08, 0);
  g.south = V(-len / 2, 0.08, 0);
  return g;
}

export function coil({ turns = 16, r = 0.26, len = 0.8 } = {}) {
  const g = new THREE.Group(), y = r + 0.14;
  g.add(rbox(len + 0.34, 0.08, r * 2.1, 0.025, paint(0x2f3b55), 0, 0.04, 0));
  const former = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.035, r - 0.035, len + 0.06, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdfe9f2, roughness: 0.15, transparent: true, opacity: 0.35, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
  former.rotation.z = PI / 2;
  former.position.y = y;
  g.add(former);
  [-1, 1].forEach((s) => {
    const flange = ring(r, 0.028, paint(0xeef1f6), (s * (len + 0.06)) / 2, y, 0);
    flange.rotation.y = PI / 2;
    g.add(flange);
    g.add(rbox(0.07, y - r + 0.03, 0.2, 0.02, paint(0xeef1f6), (s * (len + 0.06)) / 2, (y - r + 0.03) / 2 + 0.05, 0));
  });
  const N = turns * 28;
  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const u = i / N, a = u * turns * PI * 2;
    return V(-len / 2 + len * u, y + Math.cos(a) * r, Math.sin(a) * r);
  });
  g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, Math.min(0.017, (len / turns) * 0.4), 8), copper()));
  g.terminals = [V(-len / 2 - 0.1, 0.18, r * 0.8), V(len / 2 + 0.1, 0.18, r * 0.8)];
  [-1, 1].forEach((s) => {
    g.add(tube([V((s * len) / 2, y + r, 0), V(s * (len / 2 + 0.09), y + r * 0.4, r * 0.7), V(s * (len / 2 + 0.1), 0.19, r * 0.8)], 0.012, copper(), 32));
    const p = post(s < 0 ? 0x22262f : 0xc2452d);
    p.position.set(s * (len / 2 + 0.1), 0.08, r * 0.8);
    g.add(p);
  });
  g.axisY = y;
  return g;
}

export function compass({ r = 0.34, angle = 0 } = {}) {
  const g = new THREE.Group();
  g.add(latheMesh(round([[0.001, 0], [r, 0, 0.02], [r + 0.015, 0.1, 0.02], [r - 0.03, 0.115, 0.01], [r - 0.045, 0.05], [0.001, 0.05]]), brass(), 64));
  const tex = canvasTex(512, 512, (c) => {
    c.fillStyle = '#fdfdf8';
    c.beginPath();
    c.arc(256, 256, 256, 0, PI * 2);
    c.fill();
    c.strokeStyle = INK;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * PI * 2, big = i % 18 === 0, dx = Math.sin(a), dy = -Math.cos(a);
      const inner = big ? 206 : i % 6 === 0 ? 216 : 228;
      c.lineWidth = big ? 8 : 3;
      c.beginPath();
      c.moveTo(256 + dx * 244, 256 + dy * 244);
      c.lineTo(256 + dx * inner, 256 + dy * inner);
      c.stroke();
    }
    [['북', 0, -170], ['동', 170, 0], ['남', 0, 170], ['서', -170, 0]].forEach(([s, x, y]) => text(c, s, 256 + x, 260 + y, 74, s === '북' ? '#c2452d' : INK));
  });
  const face = mesh(new THREE.CircleGeometry(r - 0.045, 64), dialMat(tex, { glow: 0.24 }), 0, 0.052, 0);
  face.rotation.x = -PI / 2;
  g.add(face);
  const needle = new THREE.Group();
  needle.position.y = 0.085;
  const half = (color, s) => {
    const m = mesh(new THREE.ConeGeometry(0.048, r * 0.46, 4), paint(color), 0, 0, (s * r * 0.46) / 2);
    m.rotation.x = (s * PI) / 2;
    m.scale.z = 0.3;
    needle.add(m);
  };
  half(0xd23b30, -1);
  half(0x8b96a8, 1);
  needle.add(cyl(0.028, 0.028, 0.028, brass(), 0, 0.012, 0, 20));
  g.add(needle);
  g.add(cyl(r - 0.035, r - 0.035, 0.012, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transparent: true, opacity: 0.08, clearcoat: 1, depthWrite: false }), 0, 0.118, 0, 64));
  g.setAngle = (a) => { needle.rotation.y = -a; };
  g.setAngle(angle);
  return g;
}

// ════════ 운동 ════════
function wheel(r, t) {
  const w = new THREE.Group();
  const tyre = cyl(r, r, t, rubber(), 0, 0, 0, 32);
  tyre.rotation.x = PI / 2;
  w.add(tyre);
  [-1, 1].forEach((s) => {
    const hub = cyl(r * 0.6, r * 0.6, 0.01, chrome(), 0, 0, (s * t) / 2, 28);
    hub.rotation.x = PI / 2;
    w.add(hub);
    for (let i = 0; i < 3; i++) {
      const spoke = mesh(new THREE.BoxGeometry(r * 0.14, r * 1.05, 0.008), steel(), 0, 0, s * (t / 2 + 0.008));
      spoke.rotation.z = (i * PI) / 3;
      w.add(spoke);
    }
    const nut = cyl(r * 0.16, r * 0.16, 0.014, brass(), 0, 0, s * (t / 2 + 0.014), 6);
    nut.rotation.x = PI / 2;
    w.add(nut);
  });
  return w;
}
function rolling(g, body, wheels, radius) {
  g.setRoll = (d) => {
    body.position.x = d;
    wheels.forEach((w) => { w.rotation.z = -d / radius; });
  };
  return g;
}
export function cart({ color = 0x2456c4 } = {}) {
  const g = new THREE.Group(), body = new THREE.Group();
  g.add(body);
  body.add(rbox(0.78, 0.13, 0.4, 0.035, paint(color), 0, 0.17, 0));
  body.add(rbox(0.66, 0.025, 0.3, 0.01, chrome(), 0, 0.243, 0));
  [-0.22, 0.22].forEach((x) => body.add(cyl(0.022, 0.022, 0.09, brass(), x, 0.29, 0, 16)));
  const bumper = cyl(0.03, 0.03, 0.08, chrome(), 0.43, 0.17, 0, 20);
  bumper.rotation.z = PI / 2;
  body.add(bumper, rbox(0.035, 0.09, 0.2, 0.012, rubber(), 0.48, 0.17, 0));
  const wheels = [];
  [-0.25, 0.25].forEach((x) => [-0.23, 0.23].forEach((z) => {
    const w = wheel(0.095, 0.055);
    w.position.set(x, 0.095, z);
    body.add(w);
    wheels.push(w);
  }));
  g.deckY = 0.256;
  return rolling(g, body, wheels, 0.095);
}

export function toyCar({ color = 0xd8402f } = {}) {
  const g = new THREE.Group(), body = new THREE.Group();
  g.add(body);
  const shape = new THREE.Shape();
  shape.moveTo(-0.27, 0.085);
  shape.lineTo(0.25, 0.085);
  shape.quadraticCurveTo(0.29, 0.09, 0.285, 0.15);
  shape.quadraticCurveTo(0.27, 0.19, 0.14, 0.2);
  shape.lineTo(0.06, 0.285);
  shape.quadraticCurveTo(0.03, 0.305, -0.04, 0.305);
  shape.lineTo(-0.13, 0.3);
  shape.quadraticCurveTo(-0.18, 0.29, -0.21, 0.215);
  shape.quadraticCurveTo(-0.28, 0.205, -0.285, 0.16);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.022, bevelSegments: 4, curveSegments: 20 });
  geo.translate(0, 0, -0.09);
  body.add(mesh(geo, glossMat(color, { roughness: 0.22, clearcoat: 1 })));
  const win = new THREE.MeshPhysicalMaterial({ color: 0x9fd0ee, roughness: 0.05, metalness: 0.35, clearcoat: 1, side: THREE.DoubleSide });
  const pane = (pts) => {
    const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    [-1, 1].forEach((k) => body.add(mesh(new THREE.ShapeGeometry(s), win, 0, 0, k * 0.128)));
  };
  pane([[0.005, 0.205], [0.11, 0.205], [0.048, 0.272], [0.005, 0.278]]);
  pane([[-0.16, 0.205], [-0.025, 0.205], [-0.025, 0.28], [-0.125, 0.274]]);
  [-0.07, 0.07].forEach((z) => {
    body.add(mesh(new THREE.SphereGeometry(0.022, 16, 12), new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xffe27a, emissiveIntensity: 0.6, roughness: 0.2 }), 0.295, 0.14, z));
    body.add(rbox(0.012, 0.03, 0.04, 0.005, paint(0x8a1d16), -0.303, 0.16, z));
  });
  body.add(rbox(0.04, 0.035, 0.24, 0.012, chrome(), 0.29, 0.095, 0));
  const wheels = [];
  [-0.17, 0.17].forEach((x) => [-0.15, 0.15].forEach((z) => {
    const w = wheel(0.075, 0.06);
    w.position.set(x, 0.075, z);
    body.add(w);
    wheels.push(w);
  }));
  return rolling(g, body, wheels, 0.075);
}

export function track({ len = 2.6, tilt = 0, low = 0.1, width = 0.6, wood = true } = {}) {
  const g = new THREE.Group(), T = 0.07;
  const dx = Math.cos(tilt) * len, dy = Math.sin(tilt) * len;
  const A = V(-dx / 2, low + dy, 0), B = V(dx / 2, low, 0);
  const dir = B.clone().sub(A).normalize(), normal = V(Math.sin(tilt), Math.cos(tilt), 0);
  const plankMat = wood ? new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.5 }) : metal(0xc9d1dd, 0.35);
  const mid = A.clone().add(B).multiplyScalar(0.5).addScaledVector(normal, -T / 2);
  const plank = rbox(len, T, width, 0.02, plankMat, mid.x, mid.y, 0);
  plank.rotation.z = -tilt;
  g.add(plank);
  [-1, 1].forEach((s) => {
    const rail = rbox(len, 0.035, 0.03, 0.01, chrome(), mid.x, mid.y, (s * (width - 0.03)) / 2);
    rail.position.addScaledVector(normal, T / 2 + 0.012);
    rail.rotation.z = -tilt;
    g.add(rail);
  });
  const leg = (u) => {
    const p = A.clone().lerp(B, u).addScaledVector(normal, -T);
    const h = p.y;
    if (h < 0.015) return;
    g.add(rbox(0.13, h, width * 0.86, 0.02, wood ? matte(0xa97f4d, 0.65) : paint(0x2f3b55), p.x, h / 2, 0));
    g.add(rbox(0.22, 0.035, width * 0.96, 0.012, paint(0x2f3b55), p.x, 0.018, 0));
  };
  if (tilt > 0.02) { leg(0.06); leg(0.62); } else { leg(0.08); leg(0.92); }
  g.add(rbox(0.05, 0.09, width * 0.9, 0.015, paint(0x2f3b55), B.x + 0.02, B.y + 0.02, 0));
  g.dir = dir;
  g.normal = normal;
  g.angle = -tilt;
  g.length = len;
  g.at = (s, lift = 0) => A.clone().addScaledVector(dir, s).addScaledVector(normal, lift);
  return g;
}

export function ball({ r = 0.14, kind = 'steel' } = {}) {
  const g = new THREE.Group();
  const skin = kind === 'rubber' ? new THREE.MeshPhysicalMaterial({ color: 0xd8402f, roughness: 0.55, clearcoat: 0.25 }) : metal(0xd3d9e3, 0.12);
  g.add(mesh(new THREE.SphereGeometry(r, 48, 32), skin, 0, r, 0));
  if (kind === 'rubber') {
    const seam = ring(r * 1.002, r * 0.028, matte(0xf7e6c4), 0, r, 0);
    seam.rotation.x = 1.15;
    g.add(seam);
  }
  g.r = r;
  return g;
}

// ════════ 빛 ════════
const holderPost = (g, y, r) => {
  g.add(cyl(0.19, 0.22, 0.07, paint(0x2f3b55), 0, 0.035, 0, 40));
  g.add(cyl(0.03, 0.03, y - r - 0.05, chrome(), 0, 0.06 + (y - r - 0.05) / 2, 0, 16));
};
const axisRing = (r, y) => {
  const m = ring(r + 0.035, 0.04, paint(0x2f3b55), 0, y, 0);
  m.rotation.y = PI / 2;
  return m;
};
export function lens({ kind = 'convex', r = 0.36 } = {}) {
  const g = new THREE.Group(), y = r + 0.32;
  const half = Array.from({ length: 21 }, (_, i) => {
    const k = i / 20;
    return [Math.max(0.001, k * r), kind === 'concave' ? 0.025 + 0.085 * k * k : 0.012 + 0.1 * (1 - k * k)];
  });
  const profile = [...half.map(([x, t]) => [x, -t]), ...half.slice().reverse()];
  const glass = latheMesh(profile, fresnel(new THREE.MeshPhysicalMaterial({ color: 0x86c6ea, roughness: 0.02, transparent: true, opacity: 0.24, clearcoat: 1, envMapIntensity: 2, side: THREE.DoubleSide, depthWrite: false }), { edge: 0.75 }), 72);
  glass.rotation.z = -PI / 2;
  glass.position.y = y;
  glass.renderOrder = 6;
  g.add(glass, axisRing(r, y));
  holderPost(g, y, r);
  g.axisY = y;
  return g;
}

export function mirror({ kind = 'plane', r = 0.36 } = {}) {
  const g = new THREE.Group(), y = r + 0.32, sag = kind === 'concave' ? 0.11 : kind === 'convex' ? -0.11 : 0;
  const pts = Array.from({ length: 21 }, (_, i) => { const k = i / 20; return [Math.max(0.001, k * r), sag * (k * k - (sag > 0 ? 0 : 1))]; });
  const silver = new THREE.MeshStandardMaterial({ color: 0xdfe8f2, metalness: 1, roughness: 0.05, envMapIntensity: 1.7, side: THREE.DoubleSide });
  const front = latheMesh(pts, silver, 72);
  front.rotation.z = -PI / 2;
  front.position.set(0.014, y, 0);
  const backMat = paint(0x57657f);
  backMat.side = THREE.DoubleSide;
  const back = latheMesh(pts, backMat, 72);
  back.rotation.z = -PI / 2;
  back.position.set(-0.014, y, 0);
  const shine = canvasTex(256, 256, (c) => {
    const gr = c.createLinearGradient(0, 0, 256, 256);
    [[0.18, 0], [0.3, 0.85], [0.4, 0], [0.48, 0.5], [0.52, 0]].forEach(([at, a]) => gr.addColorStop(at, `rgba(255,255,255,${a})`));
    c.fillStyle = gr;
    c.beginPath();
    c.arc(128, 128, 128, 0, PI * 2);
    c.fill();
  });
  const sheen = mesh(new THREE.CircleGeometry(r * 0.97, 64), decal(shine), 0.014 + Math.max(0.003, sag + 0.004), y, 0);
  sheen.rotation.y = PI / 2;
  sheen.castShadow = false;
  sheen.renderOrder = 6;
  g.add(front, back, sheen, axisRing(r, y));
  holderPost(g, y, r);
  g.axisY = y;
  return g;
}

export function beam(from = V(0, 0.5, 0), to = V(1, 0.5, 0), color = 0xffb81f, r = 0.018) {
  const g = new THREE.Group();
  const core = stick(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, toneMapped: false }), r * 0.6);
  const glow = stick(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28, depthWrite: false, toneMapped: false }), r * 2);
  core.castShadow = false;
  glow.castShadow = false;
  g.add(core, glow);
  g.set = (a, b) => { core.set(a, b); glow.set(a, b); g.visible = a.distanceTo(b) > 0.005; };
  g.set(from, to);
  return g;
}

export function lightSource({ color = 0xffe08a } = {}) {
  const g = new THREE.Group(), y = 0.68;
  g.add(cyl(0.2, 0.23, 0.07, paint(0x2f3b55), 0, 0.035, 0, 40));
  g.add(cyl(0.035, 0.035, y - 0.22, chrome(), 0, 0.06 + (y - 0.22) / 2, 0, 16));
  g.add(rbox(0.46, 0.34, 0.34, 0.07, paint(0x3a4868), -0.05, y, 0));
  for (let i = 0; i < 5; i++) g.add(mesh(new THREE.BoxGeometry(0.028, 0.012, 0.24), matte(0x101522), -0.2 + i * 0.065, y + 0.173, 0));
  const barrel = cyl(0.12, 0.13, 0.16, chrome(), 0.24, y, 0);
  barrel.rotation.z = -PI / 2;
  g.add(barrel);
  const front = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.1, roughness: 0.15 });
  const glass = cyl(0.095, 0.095, 0.012, front, 0.323, y, 0);
  glass.rotation.z = -PI / 2;
  g.add(glass);
  g.out = V(0.33, y, 0);
  g.axisY = y;
  g.beam = beam;
  return g;
}

export function screen({ w = 0.9, h = 0.8 } = {}) {
  const g = new THREE.Group(), y = 0.28 + h / 2;
  g.add(rbox(0.34, 0.07, w * 0.7, 0.025, paint(0x2f3b55), 0, 0.035, 0));
  g.add(cyl(0.03, 0.03, y - h / 2, chrome(), 0, (y - h / 2) / 2 + 0.04, 0, 16));
  g.add(rbox(0.045, h + 0.07, w + 0.07, 0.015, paint(0x2f3b55), -0.012, y, 0));
  const face = rbox(0.022, h, w, 0.006, matte(0xfbfbf6, 0.95), 0.014, y, 0);
  g.add(face);
  g.face = face;
  g.axisY = y;
  return g;
}

export function opticalBench({ len = 3.6, cm = Math.round(len * 10) } = {}) {
  const g = new THREE.Group(), top = 0.13;
  g.add(rbox(len, 0.08, 0.22, 0.015, metal(0xcdd4df, 0.34), 0, top - 0.04, 0));
  g.add(mesh(new THREE.BoxGeometry(len - 0.04, 0.006, 0.07), matte(0x57657f), 0, top + 0.001, 0));
  [-len / 2 + 0.12, len / 2 - 0.12].forEach((x) => {
    // 받침은 뒤로 물려 앞쪽 눈금 띠를 가리지 않게 한다.
    g.add(rbox(0.14, 0.05, 0.46, 0.018, paint(0x2f3b55), x, 0.025, -0.09));
    const foot = knob(0.05, 0.05, paint(0x22262f));
    foot.position.set(x, 0, -0.32);
    g.add(foot);
  });
  // 눈금 띠의 그림 비율을 실제 띠와 맞춰 숫자가 옆으로 늘어나지 않게 한다.
  const SH = 0.15, CH = 80, CW = Math.min(4096, Math.round((CH * (len - 0.02)) / SH)), pad = (CW * 30) / 2048;
  const tex = canvasTex(CW, CH, (c) => {
    c.fillStyle = '#fff3c4';
    c.fillRect(0, 0, CW, CH);
    c.strokeStyle = INK;
    const per = (CW - pad * 2) / cm;
    for (let i = 0; i <= cm; i++) {
      const x = pad + i * per, big = i % 10 === 0;
      c.lineWidth = big ? 4 : 2;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, big ? 26 : i % 5 === 0 ? 20 : 12);
      c.stroke();
      if (big) text(c, i, Math.max(32, Math.min(CW - 32, x)), 54, 56);
    }
  });
  const strip = plane(len - 0.02, SH, dialMat(tex));
  strip.position.set(0, 0.08, 0.16);
  strip.rotation.x = -0.6;
  g.add(strip);
  const L = len - 0.02;
  g.topY = top;
  g.xOf = (v) => -L / 2 + (pad / CW) * L + ((v / cm) * (CW - pad * 2) * L) / CW;
  return g;
}

// ════════ 생물·생활 ════════
export function petriDish({ r = 0.42, tint = null } = {}) {
  const g = new THREE.Group();
  g.add(glassShell([[0.001, 0.004], [r, 0], [r, 0.12], [r - 0.018, 0.122], [r - 0.018, 0.018], [0.001, 0.018]], 0.14));
  g.add(flat(ring(r - 0.008, 0.01, glassEdge(), 0, 0.122, 0)));
  g.add(flat(ring(r - 0.01, 0.01, glassEdge(), 0, 0.014, 0)));
  const agar = cyl(r - 0.03, r - 0.03, 0.045, new THREE.MeshPhysicalMaterial({ color: 0xe8d79a, roughness: 0.25, transparent: true, opacity: 0.75, clearcoat: 1 }), 0, 0.042, 0, 64);
  g.add(agar);
  g.setTint = (color, opacity = 0.75) => {
    agar.visible = color != null;
    if (color != null) { agar.material.color.set(color); agar.material.opacity = opacity; }
  };
  g.setTint(tint);
  return g;
}

export function microscope() {
  const g = new THREE.Group();
  const white = paint(0xe4e9f2), dark = paint(0x2f3b55);
  g.add(rbox(0.72, 0.12, 0.86, 0.055, white, 0, 0.065, 0.02));
  g.add(rbox(0.74, 0.02, 0.88, 0.008, dark, 0, 0.012, 0.02));
  g.add(cyl(0.12, 0.14, 0.06, dark, 0, 0.155, 0.12));
  const lamp = new THREE.MeshStandardMaterial({ color: 0xfff6cf, emissive: 0xffe9a0, emissiveIntensity: 0.9, roughness: 0.2 });
  g.add(cyl(0.085, 0.085, 0.02, lamp, 0, 0.19, 0.12));
  g.add(tube([V(0, 0.1, -0.3), V(0, 0.55, -0.4), V(0, 1.05, -0.34), V(0, 1.24, -0.06)], 0.095, white, 48));
  g.add(rbox(0.62, 0.05, 0.52, 0.015, dark, 0, 0.62, 0.1));
  g.add(rbox(0.2, 0.09, 0.2, 0.03, white, 0, 0.58, -0.28));
  g.add(cyl(0.065, 0.065, 0.012, lamp, 0, 0.647, 0.12));
  g.add(rbox(0.42, 0.012, 0.15, 0.003, thickGlass(0xbfe2f4, 0.45), 0, 0.656, 0.12));
  g.add(cyl(0.035, 0.035, 0.005, matte(0xc06a9a), 0, 0.665, 0.12, 24));
  [-0.17, 0.17].forEach((x) => g.add(rbox(0.045, 0.014, 0.2, 0.005, chrome(), x, 0.67, 0.07)));
  const head = new THREE.Group();
  head.position.set(0, 1.18, 0.12);
  g.add(head);
  head.add(cyl(0.14, 0.14, 0.1, white, 0, 0, 0));
  head.add(cyl(0.11, 0.09, 0.05, chrome(), 0, -0.075, 0));
  [[0, 0.26, 0xc2452d], [2.1, 0.2, 0xe0a93a], [4.2, 0.17, 0x2456c4]].forEach(([a, h, col], i) => {
    const o = new THREE.Group();
    o.add(cyl(0.038, 0.038, h * 0.65, chrome(), 0, -h * 0.33, 0, 24));
    o.add(cyl(0.038, 0.018, h * 0.35, steel(), 0, -h * 0.82, 0, 24));
    o.add(flat(ring(0.039, 0.006, paint(col), 0, -h * 0.5, 0)));
    if (i === 0) o.position.set(0, -0.08, 0);
    else { o.position.set(Math.sin(a) * 0.09, -0.07, -Math.abs(Math.cos(a)) * 0.07); o.rotation.z = -Math.sin(a) * 0.55; }
    head.add(o);
  });
  const barrel = new THREE.Group();
  barrel.position.set(0, 1.22, 0.12);
  barrel.rotation.x = 0.34;
  barrel.add(cyl(0.085, 0.095, 0.36, white, 0, 0.18, 0));
  barrel.add(cyl(0.062, 0.062, 0.14, chrome(), 0, 0.43, 0));
  barrel.add(cyl(0.08, 0.07, 0.11, dark, 0, 0.55, 0));
  barrel.add(cyl(0.05, 0.05, 0.005, new THREE.MeshPhysicalMaterial({ color: 0x35507e, roughness: 0.02, metalness: 0.4, clearcoat: 1 }), 0, 0.607, 0));
  g.add(barrel);
  [-1, 1].forEach((s) => {
    const big = knob(0.13, 0.07, dark);
    big.rotation.z = (-s * PI) / 2;
    big.position.set(s * 0.085, 0.46, -0.36);
    const small = knob(0.07, 0.05, chrome());
    small.rotation.z = (-s * PI) / 2;
    small.position.set(s * 0.15, 0.46, -0.36);
    g.add(big, small);
  });
  g.slideY = 0.67;
  return g;
}

export function wellPlate({ rows = 3, cols = 4 } = {}) {
  const g = new THREE.Group(), gap = 0.25, W = cols * gap + 0.2, D = rows * gap + 0.2;
  g.add(rbox(W, 0.1, D, 0.035, paint(0xe6ebf4), 0, 0.05, 0));
  const wells = [];
  for (let i = 0; i < rows * cols; i++) {
    const x = ((i % cols) - (cols - 1) / 2) * gap, z = (Math.floor(i / cols) - (rows - 1) / 2) * gap;
    g.add(cyl(0.092, 0.092, 0.012, matte(0xbcc8da, 0.3), x, 0.104, z, 32));
    g.add(flat(ring(0.095, 0.014, paint(0xffffff), x, 0.115, z)));
    const drop = mesh(new THREE.SphereGeometry(0.085, 28, 14, 0, PI * 2, 0, PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x4fa8e8, roughness: 0.04, transparent: true, opacity: 0.9, clearcoat: 1 }), x, 0.108, z);
    drop.scale.y = 0.42;
    drop.visible = false;
    g.add(drop);
    wells.push(drop);
  }
  const tex = canvasTex(Math.round(W * 256), Math.round(D * 256), (c, w, h) => {
    const px = (v) => v * 256;
    for (let i = 0; i < cols; i++) text(c, i + 1, w / 2 + px((i - (cols - 1) / 2) * gap), 15, 28, '#46536f');
    for (let i = 0; i < rows; i++) text(c, 'ABCDEFGH'[i], 14, h / 2 + px((i - (rows - 1) / 2) * gap), 28, '#46536f');
  });
  const marks = plane(W, D, decal(tex));
  marks.rotation.x = -PI / 2;
  marks.position.y = 0.102;
  g.add(marks);
  g.setWell = (i, color) => {
    const w = wells[i];
    if (!w) return;
    w.visible = color != null;
    if (color != null) w.material.color.set(color);
  };
  g.wellAt = (i) => wells[i]?.position.clone();
  return g;
}

export function styrofoamCup({ level = 0, tint = 0x4fa8e8 } = {}) {
  const g = new THREE.Group(), h = 0.68, r0 = 0.23, r1 = 0.33;
  const speck = canvasTex(256, 256, (c) => {
    c.fillStyle = '#f7f7f2';
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      c.fillStyle = i % 2 ? 'rgba(130,130,120,0.2)' : 'rgba(255,255,255,0.9)';
      c.beginPath();
      c.arc((i * 97.3) % 256, (i * 53.9 + (i % 7) * 31) % 256, 2 + (i % 3), 0, PI * 2);
      c.fill();
    }
  });
  const foam = new THREE.MeshStandardMaterial({ map: speck, roughness: 0.98, envMapIntensity: 0.25 });
  const cup = latheMesh(round([[0.001, 0.01], [r0, 0, 0.03], [r1, h], [r1 - 0.035, h + 0.004], [r0 - 0.035, 0.05, 0.02], [0.001, 0.05]]), foam, 56);
  cup.receiveShadow = false;
  g.add(cup);
  g.add(flat(ring(r1 - 0.012, 0.028, foam, 0, h, 0)));
  [0.48, 0.52].forEach((y) => g.add(flat(ring(r0 + (r1 - r0) * (y / h) + 0.002, 0.006, foam, 0, y, 0))));
  return holder(g, liquidBody((y) => r0 + (r1 - r0) * (y / h) - 0.04, 0.05, h - 0.06, tint, 0.6), 0.05, level);
}

export function iceCube({ size = 0.28 } = {}) {
  const g = new THREE.Group();
  const ice = fresnel(new THREE.MeshPhysicalMaterial({ color: 0xbfe2fb, roughness: 0.08, transparent: true, opacity: 0.55, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.8, depthWrite: false }), { edge: 0.92, pow: 1.5 });
  const geo = roundedBoxGeometry(size, size, size, size * 0.2, 4);
  const p = geo.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.035 * Math.sin(v.x * 37 + v.y * 23) * Math.sin(v.z * 31 + 1);
    p.setXYZ(i, v.x * k, v.y * k, v.z * k);
  }
  geo.computeVertexNormals();
  const cube = mesh(geo, ice, 0, size / 2, 0);
  const core = rbox(size * 0.4, size * 0.4, size * 0.4, size * 0.12, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, transparent: true, opacity: 0.4 }), 0, size / 2, 0);
  core.rotation.set(0.4, 0.6, 0.2);
  const puddle = cyl(size * 0.9, size * 0.95, 0.008, new THREE.MeshPhysicalMaterial({ color: 0x8fcaf0, roughness: 0.02, transparent: true, opacity: 0.6, clearcoat: 1 }), 0, 0.005, 0, 48);
  g.add(cube, core, puddle);
  g.setMelt = (m) => {
    const k = clamp01(m), s = Math.max(0.01, 1 - k * 0.85);
    cube.scale.set(s, s * (1 - k * 0.3), s);
    cube.position.y = (size / 2) * cube.scale.y;
    core.scale.setScalar(s);
    core.position.y = cube.position.y;
    cube.visible = core.visible = k < 0.99;
    puddle.visible = k > 0.02;
    puddle.scale.set(0.4 + k * 1.1, 1, 0.4 + k * 1.1);
  };
  g.setMelt(0);
  return g;
}

export function cottonBall({ r = 0.16, color = 0xf7f7f3 } = {}) {
  const g = new THREE.Group(), fluff = new THREE.MeshStandardMaterial({ color, roughness: 1, envMapIntensity: 0.5 });
  const puff = (x, y, z, s) => {
    const geo = new THREE.IcosahedronGeometry(s, 5), p = geo.attributes.position, v = V();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const k = 1 + 0.1 * Math.sin(v.x * 71 + x * 9) * Math.sin(v.y * 63 + y * 7) * Math.sin(v.z * 67 + z * 5);
      p.setXYZ(i, v.x * k, v.y * k, v.z * k);
    }
    geo.computeVertexNormals();
    g.add(mesh(geo, fluff, x, y, z));
  };
  puff(0, r * 0.82, 0, r * 0.82);
  [[-0.62, 0.62, 0.1], [0.6, 0.64, -0.12], [0.08, 1.16, 0.15], [-0.2, 0.75, -0.55], [0.2, 0.68, 0.55]].forEach(([x, y, z]) => puff(x * r, y * r, z * r, r * 0.55));
  g.setColor = (c) => fluff.color.set(c);
  return g;
}

export function spoon({ fill = null } = {}) {
  const g = new THREE.Group(), steelMat = chrome();
  steelMat.side = THREE.DoubleSide;
  const bowl = mesh(new THREE.SphereGeometry(0.15, 40, 20, 0, PI * 2, PI / 2, PI / 2), steelMat, -0.34, 0.085, 0);
  bowl.scale.set(1.3, 0.55, 1);
  g.add(bowl);
  const lip = flat(ring(0.15, 0.009, steelMat, -0.34, 0.085, 0));
  lip.scale.set(1.3, 1, 1);
  g.add(lip);
  g.add(tube([V(-0.15, 0.085, 0), V(-0.02, 0.055, 0), V(0.2, 0.08, 0), V(0.42, 0.04, 0)], 0.022, steelMat, 40));
  const end = mesh(new THREE.SphereGeometry(0.05, 24, 16), steelMat, 0.44, 0.04, 0);
  end.scale.set(1.9, 0.5, 1.1);
  g.add(end);
  const heap = mesh(new THREE.SphereGeometry(0.13, 32, 16, 0, PI * 2, 0, PI / 2), matte(0xffffff, 0.9), -0.34, 0.075, 0);
  heap.scale.set(1.3, 0.85, 1);
  g.add(heap);
  g.setFill = (c) => {
    heap.visible = c != null;
    if (c != null) heap.material.color.set(c);
  };
  g.setFill(fill);
  return g;
}
