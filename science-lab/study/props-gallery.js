// 공용 기구(labs/props.js) 보기 화면. WebGL 문맥 수에 한도가 있어 한 쪽에 6개만 띄운다.
import { Stage } from '../engine.js';
import { THREE } from '../scenes/_kit.js';
import { labTable } from '../scenes/glassware.js';
import * as P from './labs/props.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const range = (label, min, max, value, set, step = (max - min) / 100) => ({ label, min, max, value, step, set });
const toggle = (label, values, set) => ({ label, values, set });

// [이름, 쓰는 법, 만들기, 조작들, 시점]
const ITEMS = [
  ['스탠드', 'ringStand({ h, armY, armLen })', () => P.ringStand(), [range('팔 높이', 0.6, 2.3, 2.25, (g, v) => g.setArm(v))]],
  ['용수철저울', 'springScale({ max, unit, lying, dir })', () => P.springScale({ value: 3 }), [range('눈금(N)', 0, 5, 3, (g, v) => g.setValue(v), 0.1)], { theta: 0.25, phi: 1.4 }],
  ['눕힌 용수철저울', 'springScale({ lying: true, dir: 1 | -1 })', () => { const g = new THREE.Group(); const a = P.springScale({ lying: true, value: 3 }), b = P.springScale({ lying: true, dir: -1, value: 4, color: 0x1f8a5b }); a.position.set(-0.82, 0, 0); b.position.set(0.82, 0, 0); g.add(a, b); g.a = a; g.b = b; return g; }, [range('눈금(N)', 0, 5, 3, (g, v) => { g.a.setValue(v); g.b.setValue(v); }, 0.1)], { theta: 0, phi: 0.55 }],
  ['고리 추 · 홈 추', 'hookWeight({ text }) · slottedWeight({ n })', () => { const g = new THREE.Group(); const a = P.hookWeight({ text: '100g' }), b = P.slottedWeight({ n: 3 }); a.position.x = -0.24; b.position.x = 0.22; g.add(a, b); g.b = b; return g; }, [range('홈 추 수', 0, 5, 3, (g, v) => g.b.setCount(v), 1)]],
  ['용수철', 'coilSpring({ turns, r, len })', () => P.coilSpring(), [range('길이', 0.35, 1.3, 0.6, (g, v) => g.setLength(v))]],
  ['자', 'ruler({ cm, unit, vertical, stand })', () => P.ruler({ cm: 14, stand: true }), [], { theta: 0.2, phi: 1.45 }],

  ['비커', 'beaker({ r, h, max })', () => P.beaker({ max: 200, level: 0.55 }), [range('물 높이', 0, 1, 0.55, (g, v) => g.setLevel(v)), toggle('색', [0x4fa8e8, 0x57b36a, 0xd8604f], (g, v) => g.setTint(v))]],
  ['시험관대', 'testTubeRack({ n }) · testTube({ h })', () => P.testTubeRack(), [range('첫 관 높이', 0, 1, 0.5, (g, v) => g.tubes[0].setLevel(v))]],
  ['삼각 플라스크', 'flask({ kind: "erlenmeyer" })', () => P.flask({ level: 0.4 }), [range('액체 높이', 0, 1.1, 0.4, (g, v) => g.setLevel(v))]],
  ['부피 플라스크', 'flask({ kind: "volumetric" })', () => P.flask({ kind: 'volumetric', level: 0.4 }), [range('액체 높이', 0, 1.1, 0.4, (g, v) => g.setLevel(v))]],
  ['눈금실린더', 'graduatedCylinder({ h, max })', () => { const g = P.graduatedCylinder(); g.setMl(40); return g; }, [range('mL', 0, 100, 40, (g, v) => g.setMl(v), 1)], { theta: 0.1, phi: 1.4 }],
  ['스포이트 · 피펫', 'dropper() · pipette()', () => { const g = new THREE.Group(); const a = P.dropper(), b = P.pipette({ level: 0.6 }); a.position.x = -0.25; b.position.x = 0.25; g.add(a, b); g.a = a; g.b = b; return g; }, [range('액체', 0, 1, 0.6, (g, v) => { g.a.setLevel(v); g.b.setLevel(v); }), range('누르기', 0, 1, 0, (g, v) => g.a.setSqueeze(v))]],

  ['알코올램프', 'alcoholLamp() · setFlame(0..1, t)', () => P.alcoholLamp({ flame: 0.8 }), [range('불꽃', 0, 1, 0.8, (g, v) => g.setFlame(v))]],
  ['가열 장치', 'hotPlate() · setOn(bool)', () => P.hotPlate({ on: true }), [toggle('전원', [true, false], (g, v) => g.setOn(v))], { theta: 0.4, phi: 0.9 }],
  ['온도계', 'thermometer({ min, max })', () => P.thermometer({ temp: 36 }), [range('℃', 0, 100, 36, (g, v) => g.setTemp(v), 1)], { theta: 0.12, phi: 1.45 }],
  ['전자저울', 'digitalBalance() · setReading(글)', () => P.digitalBalance({ reading: '12.5 g' }), [range('g', 0, 200, 12.5, (g, v) => g.setReading(`${v.toFixed(1)} g`), 0.5)], { theta: 0.25, phi: 0.95 }],
  ['전류계', 'meter({ kind: "A", max })', () => P.meter({ value: 1.2 }), [range('A', 0, 3, 1.2, (g, v) => g.setValue(v), 0.1)], { theta: 0.15, phi: 1.25 }],
  ['전압계', 'meter({ kind: "V", max })', () => P.meter({ kind: 'V', value: 6 }), [range('V', 0, 15, 6, (g, v) => g.setValue(v), 0.5)], { theta: 0.15, phi: 1.25 }],

  ['검류계', 'meter({ kind: "G", max })', () => P.meter({ kind: 'G', value: 10 }), [range('바늘', -30, 30, 10, (g, v) => g.setValue(v), 1)], { theta: 0.15, phi: 1.25 }],
  ['주사기', 'syringe({ ml }) · setVolume(ml)', () => P.syringe({ volume: 40 }), [range('mL', 0, 60, 40, (g, v) => g.setVolume(v), 1)], { theta: 0.1, phi: 1.2 }],
  ['압력계', 'pressureGauge({ max }) · setValue(v)', () => P.pressureGauge(), [range('kPa', 0, 200, 101, (g, v) => g.setValue(v), 1)], { theta: 0.15, phi: 1.4 }],
  ['건전지 · 스위치', 'battery() · switchKnife()', () => { const g = new THREE.Group(); const a = P.battery(), b = P.switchKnife(); a.position.z = -0.3; b.position.z = 0.3; g.add(a, b); g.b = b; return g; }, [toggle('스위치', [true, false], (g, v) => g.b.setClosed(v))], { theta: 0.2, phi: 0.85 }],
  ['전원 장치', 'powerSupply() · setReading · setKnob', () => P.powerSupply({ reading: '3.0 V' }), [range('손잡이', 0, 1, 0.3, (g, v) => { g.setKnob(v); g.setReading(`${(v * 10).toFixed(1)} V`); })], { theta: 0.25, phi: 1.15 }],
  ['전구', 'bulb() · setOn(0..1)', () => P.bulb({ on: 1 }), [range('밝기', 0, 1, 1, (g, v) => g.setOn(v))], { theta: 0.15, phi: 1.3 }],

  ['저항 · 전선', 'resistor({ text }) · wire(points, color)', () => { const g = new THREE.Group(); const r = P.resistor(); const w = P.wire([V(-0.33, 0.17, 0), V(-0.6, 0.05, 0.3), V(0, 0.04, 0.5), V(0.6, 0.05, 0.3), V(0.33, 0.17, 0)]); g.add(r, w); return g; }, [], { theta: 0.15, phi: 0.8 }],
  ['막대자석', 'barMagnet({ len })', () => P.barMagnet(), [], { theta: 0.25, phi: 0.9 }],
  ['코일', 'coil({ turns, r, len })', () => P.coil(), [], { theta: 0.4, phi: 1.15 }],
  ['나침반', 'compass() · setAngle(rad)', () => P.compass(), [range('각(rad)', -3.14, 3.14, 0.6, (g, v) => g.setAngle(v))], { theta: 0, phi: 0.45 }],
  ['실험 수레', 'cart() · setRoll(distance)', () => P.cart(), [range('굴리기', -0.6, 0.6, 0, (g, v) => g.setRoll(v))], { theta: 0.4, phi: 1.15 }],
  ['장난감 자동차', 'toyCar() · setRoll(distance)', () => P.toyCar(), [range('굴리기', -0.4, 0.4, 0, (g, v) => g.setRoll(v))], { theta: 0.35, phi: 1.2 }],

  ['빗면 레일 · 공', 'track({ len, tilt }) · ball({ kind })', () => { const g = new THREE.Group(); const t = P.track({ tilt: 0.25 }), a = P.ball(), b = P.ball({ kind: 'rubber' }); a.position.copy(t.at(0.4)); b.position.copy(t.at(1.5)); g.add(t, a, b); g.t = t; g.a = a; return g; }, [range('쇠공 위치', 0.2, 1.1, 0.4, (g, v) => g.a.position.copy(g.t.at(v)))], { theta: 0.25, phi: 1.15 }],
  ['볼록·오목 렌즈', 'lens({ kind })', () => { const g = new THREE.Group(); const a = P.lens(), b = P.lens({ kind: 'concave' }); a.position.z = 0.5; b.position.z = -0.5; g.add(a, b); return g; }, [], { theta: 0.95, phi: 1.3 }],
  ['거울 셋', 'mirror({ kind })', () => { const g = new THREE.Group(); ['plane', 'concave', 'convex'].forEach((kind, i) => { const m = P.mirror({ kind }); m.position.z = (1 - i) * 0.9; g.add(m); }); return g; }, [], { theta: 1.1, phi: 1.3 }],
  ['광원 · 스크린 · 광학대', 'lightSource() · beam(a, b) · screen() · opticalBench()', () => { const g = new THREE.Group(); const o = P.opticalBench({ len: 3.2 }), l = P.lightSource(), s = P.screen(); l.position.set(-1.25, o.topY, 0); s.position.set(1.2, o.topY, 0); const b = l.beam(V(-0.92, o.topY + l.axisY, 0), V(1.2, o.topY + l.axisY, 0)); g.add(o, l, s, b); g.b = b; g.y = o.topY + l.axisY; return g; }, [range('빛 길이', -0.9, 1.2, 1.2, (g, v) => g.b.set(V(-0.92, g.y, 0), V(v, g.y, 0)))], { theta: 0.35, phi: 1.2 }],
  ['페트리 접시 · 홈판', 'petriDish() · wellPlate({ rows, cols })', () => { const g = new THREE.Group(); const a = P.petriDish({ tint: 0xe8d79a }), b = P.wellPlate(); a.position.x = -0.75; b.position.x = 0.5; [0xd8604f, 0x4fa8e8, 0x57b36a, 0x8a6fd1, 0xe0a93a].forEach((c, i) => b.setWell(i, c)); g.add(a, b); g.b = b; return g; }, [toggle('6번 홈', [0xd8604f, null], (g, v) => g.b.setWell(5, v))], { theta: 0.15, phi: 0.75 }],
  ['현미경', 'microscope()', () => P.microscope(), [], { theta: 0.75, phi: 1.2 }],

  ['스타이로폼 컵', 'styrofoamCup() · setLevel(y)', () => P.styrofoamCup({ level: 0.45 }), [range('물 높이', 0, 0.62, 0.45, (g, v) => g.setLevel(v))], { theta: 0.2, phi: 0.9 }],
  ['얼음', 'iceCube() · setMelt(0..1)', () => P.iceCube(), [range('녹은 정도', 0, 1, 0, (g, v) => g.setMelt(v))], { theta: 0.5, phi: 1.05 }],
  ['솜 · 숟가락', 'cottonBall() · spoon() · setFill(color)', () => { const g = new THREE.Group(); const a = P.cottonBall(), b = P.spoon({ fill: 0xf4d35e }); a.position.z = -0.25; b.position.z = 0.25; g.add(a, b); g.b = b; return g; }, [toggle('숟가락', [null, 0xf4d35e], (g, v) => g.b.setFill(v))], { theta: 0.2, phi: 0.85 }],
];

const PER = 6;
const pages = Math.ceil(ITEMS.length / PER);
const nav = document.querySelector('#pages'), cards = document.querySelector('#cards');
let stages = [];

function show(page) {
  stages.forEach((s) => s.dispose());
  stages = [];
  cards.textContent = '';
  nav.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === page)));
  ITEMS.slice(page * PER, (page + 1) * PER).forEach(([name, sig, make, controls, view]) => {
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = `<canvas aria-label="${name} 3D"></canvas><h2>${name}</h2><code></code><div class="ctl"></div>`;
    card.querySelector('code').textContent = sig;
    cards.appendChild(card);
    if (!Stage.canWebGL()) return;
    const stage = new Stage(card.querySelector('canvas'));
    stages.push(stage);
    const model = make();
    stage.root.add(model);
    const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
    stage.root.add(labTable(Math.max(1.4, size.x + 0.6), Math.max(1.1, size.z + 0.5)));
    stage.setView({ theta: 0.4, phi: 1.2, dist: 5, target: [0, 0.5, 0], ...view });
    const box = card.querySelector('.ctl');
    controls.forEach((c) => {
      if (c.values) {
        let i = 0;
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = `${c.label} 바꾸기`;
        b.onclick = () => { c.set(model, c.values[i % c.values.length]); i += 1; };
        box.appendChild(b);
        return;
      }
      const label = document.createElement('label');
      label.textContent = c.label;
      const input = document.createElement('input');
      Object.assign(input, { type: 'range', min: c.min, max: c.max, step: c.step, value: c.value });
      input.oninput = () => c.set(model, Number(input.value));
      label.appendChild(input);
      box.appendChild(label);
    });
  });
}

for (let i = 0; i < pages; i++) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = `${i + 1}쪽`;
  b.onclick = () => { history.replaceState(null, '', `#${i + 1}`); show(i); };
  nav.appendChild(b);
}
show(Math.min(pages - 1, Math.max(0, (Number(location.hash.slice(1)) || 1) - 1)));
