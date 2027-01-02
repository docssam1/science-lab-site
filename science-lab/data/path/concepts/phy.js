// 물리 줄기의 개념 계통. 개념 제목 번호는 data/path/index.gen.js 의 lessons[].heads (0부터).
// 검사: data/path/concepts.test.mjs · 덜 쓴 곳: node tools/path/concepts.mjs phy --uncovered

const C = (id, lane, name, say) => ({ id: `phy.${id}`, lane, name, say });

export const CHAINS = [
  C('force', 0, '힘과 여러 가지 힘', '밀고 당기는 힘을 화살표로 그려 합하고, 중력·탄성력·마찰력·부력을 알아봐요.'),
  C('balance', 0, '수평 잡기와 돌림힘', '시소의 수평에서 저울과 도구를 거쳐, 물체를 돌리는 힘까지 따져요.'),
  C('motion', 0, '물체의 운동', '움직임을 거리와 시간으로 나타내고, 빨라지는 운동을 그래프와 식으로 읽어요.'),
  C('law', 0, '힘과 운동, 에너지', '힘이 운동을 어떻게 바꾸는지, 충돌과 일에서 무엇이 보존되는지 알아봐요.'),
  C('heat', 1, '온도와 열의 이동', '온도가 다른 물체 사이에서 열이 어떻게 옮겨 가는지 알아봐요.'),
  C('matter', 1, '비열과 열팽창', '같은 열을 받아도 물질마다 다르게 데워지고 늘어나요.'),
  C('use', 1, '에너지 전환과 효율', '에너지는 꼴을 바꾸고, 일부는 열로 흩어져요.'),
  C('static', 2, '전기를 띤 물체', '마찰 전기에서 전기장과 전위차까지 이어 가요.'),
  C('circuit', 2, '전기 회로', '불 켜기에서 전압·전류·저항과 소비 전력까지 따져요.'),
  C('magnet', 2, '자석과 자기장', '자석의 힘에서 전류가 만드는 자기장까지 알아봐요.'),
  C('induce', 2, '전동기와 전자기 유도', '전류가 받는 힘으로 돌리고, 자기장이 변하면 전류를 얻어요.'),
  C('wave', 3, '소리와 파동', '떨림이 퍼져 나가는 모습을 소리에서 간섭까지 알아봐요.'),
  C('light', 3, '빛과 상', '빛이 곧게 가고 반사하고 꺾이며 상과 색을 만들어요.'),
  C('modern', 3, '빛과 물질', '빛의 알갱이 성질에서 에너지 준위와 반도체까지 살펴봐요.'),
  C('relative', 3, '특수 상대성', '빛의 속력이 누구에게나 같으면 시간과 길이가 달라져요.'),
];

const words = (s) => (s ? s.split(' ') : []);
// at: 'unit lesson 0,1; unit lesson 2'  t: 'unit:T01,T02; unit:T03'  l: 'unit:1; unit:2'
const pairs = (s, f) => (s ? s.split('; ').flatMap((part) => {
  const [unit, rest] = part.split(':');
  return rest.split(',').map((x) => [unit, f(x)]);
}) : []);

const N = (id, name, kind, at, o = {}) => ({
  id: `phy.${id}`,
  chain: `phy.${id.split('.')[0]}`,
  name,
  kind,
  at: at.split('; ').map((part) => {
    const [unit, lesson, heads] = part.split(' ');
    return [unit, lesson, heads.split(',').map(Number)];
  }),
  math: { must: words(o.m), help: words(o.h) },
  topics: pairs(o.t, String),
  labs: pairs(o.l, Number),
});

export const NODES = [
  // ── 힘과 여러 가지 힘
  N('force.push', '밀기와 당기기', 'phenomenon', 's31-u01 01 0,1,2', { t: 's31-u01:T01,T02,T11' }),
  N('force.meaning', '과학에서 말하는 힘', 'quantity', 'm12-u01 01 0,1', { t: 'm12-u01:T01' }),
  N('force.arrow', '힘의 표시', 'skill', 'm12-u01 01 2,3', { m: 'proportion', t: 'm12-u01:T02' }),
  N('force.sum', '힘의 합력', 'law', 'm12-u01 01 4', { h: 'integer', t: 'm12-u01:T03' }),
  N('force.equil', '힘의 평형', 'law', 'm12-u01 01 5; m12-u01 04 2', { t: 'm12-u01:T04,T15', l: 'm12-u01:1' }),
  N('force.gravity', '중력', 'law', 'm12-u01 02 0', { t: 'm12-u01:T05' }),
  N('force.mass', '질량과 무게', 'quantity', 'm12-u01 02 1', { m: 'proportion', t: 'm12-u01:T06' }),
  N('force.elastic', '탄성력', 'law', 'm12-u01 02 2', { m: 'proportion', h: 'inverse', t: 'm12-u01:T07,T08', l: 'm12-u01:2' }),
  N('force.friction', '마찰력', 'law', 'm12-u01 03 0,1', { t: 'm12-u01:T09,T10' }),
  N('force.buoyancy', '부력', 'law', 'm12-u01 03 2,3', { t: 'm12-u01:T11,T12', l: 'm12-u01:3' }),
  N('force.design', '힘을 이용한 기구', 'use', 'm12-u01 04 3', { t: 'm12-u01:T16', l: 'm12-u01:4' }),
  N('force.net', '힘의 합과 평형', 'law', 'phy-u01 01 0', { m: 'root', t: 'phy-u01:T01' }),

  // ── 수평 잡기와 돌림힘
  N('balance.level', '수평 잡기', 'phenomenon', 's31-u01 01 4,5,6', { t: 's31-u01:T03,T04,T05' }),
  N('balance.weigh', '저울로 무게 재기', 'skill', 's31-u01 01 3; s31-u01 02 0,1,2,3', { m: 'weight', t: 's31-u01:T06,T07,T08' }),
  N('balance.lever', '지레', 'use', 's31-u01 02 4,5', { t: 's31-u01:T09' }),
  N('balance.slope', '빗면', 'use', 's31-u01 02 6,7', { t: 's31-u01:T10' }),
  N('balance.torque', '돌림힘', 'quantity', 'phy-u01 01 1', { m: 'expression', t: 'phy-u01:T02', l: 'phy-u01:1' }),
  N('balance.two', '두 가지 평형 조건', 'law', 'phy-u01 01 2', { m: 'linear expression', t: 'phy-u01:T03' }),
  N('balance.center', '무게중심과 안정성', 'model', 'phy-u01 01 3', { t: 'phy-u01:T04' }),

  // ── 물체의 운동
  N('motion.move', '운동', 'phenomenon', 's61-u02 01 0,1', { t: 's61-u02:T01' }),
  N('motion.place', '위치와 운동 나타내기', 'skill', 's61-u02 01 2,3,4', { t: 's61-u02:T02' }),
  N('motion.fast', '빠르기 비교', 'phenomenon', 's61-u02 01 5,6,7,8', { t: 's61-u02:T03,T04,T10' }),
  N('motion.speed', '속력', 'quantity', 's61-u02 02 0,1,2', { m: 'ratio', t: 's61-u02:T05,T06' }),
  N('motion.graph', '시간-이동 거리 그래프', 'skill', 's61-u02 02 3,4', { h: 'line-graph', t: 's61-u02:T07' }),
  N('motion.safety', '속력과 교통안전', 'use', 's61-u02 02 5,6,7', { t: 's61-u02:T08,T09' }),
  N('motion.uniform', '등속 운동', 'model', 'm31-u04 01 0,1', { m: 'inverse expression linear', t: 'm31-u04:T01,T02' }),
  N('motion.change', '속력이 변하는 운동', 'model', 'm31-u04 01 2', { m: 'linear', t: 'm31-u04:T03,T04', l: 'm31-u04:1' }),
  N('motion.fall', '자유 낙하 운동', 'law', 'm31-u04 02 0,1,2; h1-u03 02 0', { m: 'expression linear', t: 'm31-u04:T05,T06; h1-u03:T06', l: 'm31-u04:2' }),
  N('motion.vt', '속력-시간 그래프', 'skill', 'h1-u03 02 1', { m: 'linear', h: 'root' }),
  N('motion.throw', '수평으로 던진 물체의 운동', 'model', 'h1-u03 02 2', { m: 'quadratic', t: 'h1-u03:T07', l: 'h1-u03:2' }),
  N('motion.orbit', '중력과 원운동', 'model', 'h1-u03 02 3,4', { t: 'h1-u03:T08' }),
  N('motion.accel', '등가속도 운동', 'law', 'phy-u01 02 2,3', { m: 'expression linear', h: 'quadratic', t: 'phy-u01:T06,T07', l: 'phy-u01:2' }),
  N('motion.stop', '교통안전과 정지 거리', 'use', 'phy-u01 02 4', { m: 'expression', t: 'phy-u01:T08' }),

  // ── 힘과 운동, 에너지
  N('law.net', '알짜힘과 운동 상태', 'law', 'm12-u01 04 0,1', { t: 'm12-u01:T13,T14' }),
  N('law.inertia', '관성', 'law', 'h1-u03 03 0', { t: 'h1-u03:T09' }),
  N('law.fma', '뉴턴 운동 법칙', 'law', 'phy-u01 02 0,1', { m: 'expression linear', t: 'phy-u01:T05' }),
  N('law.momentum', '운동량', 'quantity', 'h1-u03 03 1', { m: 'expression' }),
  N('law.impulse', '충격량', 'law', 'h1-u03 03 2', { m: 'expression linear', t: 'h1-u03:T10,T11' }),
  N('law.cushion', '충격을 줄이는 장치', 'use', 'h1-u03 03 3,4', { t: 'h1-u03:T12', l: 'h1-u03:3' }),
  N('law.action', '작용과 반작용', 'law', 'phy-u01 03 0', { t: 'phy-u01:T09' }),
  N('law.conserve', '운동량 보존', 'law', 'phy-u01 03 1,2,3', { m: 'expression linear', t: 'phy-u01:T10,T11', l: 'phy-u01:3' }),
  N('law.work', '일', 'quantity', 'm31-u04 03 0; phy-u01 04 0', { m: 'expression', t: 'm31-u04:T07; phy-u01:T12' }),
  N('law.potential', '위치 에너지', 'quantity', 'm31-u04 03 1; phy-u01 04 1', { m: 'expression', t: 'm31-u04:T08' }),
  N('law.kinetic', '운동 에너지', 'quantity', 'm31-u04 03 2', { m: 'expression', h: 'power', t: 'm31-u04:T09,T10', l: 'm31-u04:3' }),
  N('law.mech', '역학적 에너지 보존', 'law', 'm31-u04 04 0,1,2; phy-u01 04 2', { m: 'expression', h: 'root', t: 'm31-u04:T11,T12,T13; phy-u01:T13', l: 'm31-u04:4' }),

  // ── 온도와 열의 이동
  N('heat.temp', '온도와 온도계', 'quantity', 's52-u02 01 0,1,2,3', { t: 's52-u02:T01,T02,T03' }),
  N('heat.flow', '열의 이동 방향', 'law', 's52-u02 01 4,5', { h: 'line-graph', t: 's52-u02:T04,T05' }),
  N('heat.particle', '온도와 입자의 움직임', 'model', 'm11-u03 01 0,1', { t: 'm11-u03:T01' }),
  N('heat.equil', '열평형', 'law', 'm11-u03 01 2,3,4,5', { m: 'line-graph', t: 'm11-u03:T02,T03', l: 'm11-u03:1' }),
  N('heat.conduct', '전도', 'phenomenon', 's52-u02 02 0,1; m11-u03 02 0,1', { t: 's52-u02:T06; m11-u03:T04', l: 'm11-u03:2' }),
  N('heat.convect', '대류', 'phenomenon', 's52-u02 02 2,3; m11-u03 02 2,3', { t: 's52-u02:T07; m11-u03:T05' }),
  N('heat.radiate', '복사', 'phenomenon', 's52-u02 02 4,5; m11-u03 02 4,5', { t: 's52-u02:T08; m11-u03:T06' }),
  N('heat.insulate', '단열', 'use', 's52-u02 02 6,7; m11-u03 02 6,7,8', { t: 's52-u02:T09; m11-u03:T07' }),

  // ── 비열과 열팽창
  N('matter.heatcap', '비열', 'quantity', 'm11-u03 03 0', { m: 'ratio decimal-div', h: 'expression', t: 'm11-u03:T08,T09', l: 'm11-u03:3' }),
  N('matter.climate', '비열이 큰 물', 'use', 'm11-u03 03 1,2', { t: 'm11-u03:T10' }),
  N('matter.expand', '열팽창', 'phenomenon', 'm11-u03 03 3,4,5', { t: 'm11-u03:T11' }),
  N('matter.bimetal', '열팽창의 이용', 'use', 'm11-u03 03 6', { t: 'm11-u03:T12' }),

  // ── 에너지 전환과 효율
  N('use.sun', '태양의 핵융합', 'phenomenon', 'h2-u02 03 0', { t: 'h2-u02:T10' }),
  N('use.flow', '에너지 전환과 보존', 'law', 'h2-u02 03 1; h2-u02 04 0', { t: 'h2-u02:T11,T16' }),
  N('use.loss', '역학적 에너지와 열', 'law', 'phy-u01 04 3', { m: 'expression', t: 'phy-u01:T14', l: 'phy-u01:4' }),
  N('use.efficiency', '에너지 효율', 'quantity', 'h2-u02 04 1,2', { m: 'percent expression', t: 'h2-u02:T14' }),
  N('use.renew', '신재생 에너지', 'use', 'h2-u02 04 3,4', { t: 'h2-u02:T15' }),
  N('use.engine', '열효율과 영구 기관', 'law', 'phy-u01 04 4', { m: 'expression', t: 'phy-u01:T15' }),

  // ── 전기를 띤 물체
  N('static.rub', '마찰 전기', 'phenomenon', 'm22-u03 01 0,1', { t: 'm22-u03:T01' }),
  N('static.force', '전기력', 'law', 'm22-u03 01 2,3; phy-u02 01 0', { t: 'm22-u03:T02; phy-u02:T01' }),
  N('static.induce', '정전기 유도', 'phenomenon', 'm22-u03 01 4', { t: 'm22-u03:T03' }),
  N('static.scope', '검전기', 'skill', 'm22-u03 01 5', { t: 'm22-u03:T04', l: 'm22-u03:1' }),
  N('static.field', '전기장', 'model', 'phy-u02 01 1', { t: 'phy-u02:T02', l: 'phy-u02:1' }),
  N('static.potential', '전위와 전위차', 'quantity', 'phy-u02 01 2,3', { m: 'expression', h: 'root', t: 'phy-u02:T03,T04' }),
  N('static.capacitor', '축전기', 'use', 'phy-u02 02 4', { t: 'phy-u02:T08,T09' }),

  // ── 전기 회로
  N('circuit.light', '전기 회로', 'model', 's62-u03 01 0,1', { t: 's62-u03:T01' }),
  N('circuit.conductor', '도체와 부도체', 'phenomenon', 's62-u03 01 2,3', { t: 's62-u03:T02' }),
  N('circuit.series1', '전지의 직렬연결', 'phenomenon', 's62-u03 01 4,5,6,7', { t: 's62-u03:T03,T09' }),
  N('circuit.current', '전류', 'quantity', 'm22-u03 02 0,1', { t: 'm22-u03:T05' }),
  N('circuit.voltage', '전압', 'quantity', 'm22-u03 02 2,3', { t: 'm22-u03:T06' }),
  N('circuit.ohm', '저항과 옴의 법칙', 'law', 'm22-u03 02 4; phy-u02 02 0', { m: 'inverse expression', h: 'decimal-div', t: 'm22-u03:T07,T08,T09', l: 'm22-u03:2' }),
  N('circuit.series', '저항의 직렬·병렬연결', 'law', 'm22-u03 03 0,1; phy-u02 02 1', { m: 'expression inverse', t: 'm22-u03:T10; phy-u02:T05', l: 'm22-u03:3; phy-u02:2' }),
  N('circuit.power', '전기 에너지와 소비 전력', 'quantity', 'm22-u03 03 3,4', { m: 'expression', t: 'm22-u03:T11' }),
  N('circuit.watt', '소비 전력', 'quantity', 'phy-u02 02 2', { m: 'expression power', t: 'phy-u02:T06' }),
  N('circuit.safe', '전기의 효율적이고 안전한 사용', 'use', 's62-u03 02 6,7', { t: 's62-u03:T07,T08' }),
  N('circuit.home', '가정 배선과 전기 안전', 'use', 'm22-u03 03 2; phy-u02 02 3', { t: 'phy-u02:T07' }),

  // ── 자석과 자기장
  N('magnet.stick', '자석에 붙는 물체', 'phenomenon', 's41-u01 01 0,1,2', { t: 's41-u01:T01,T02' }),
  N('magnet.pole', '자석의 극', 'phenomenon', 's41-u01 01 3,4,5,6', { t: 's41-u01:T03,T04' }),
  N('magnet.between', '자석 사이의 힘', 'law', 's41-u01 02 0,1,2', { t: 's41-u01:T05,T06,T07' }),
  N('magnet.life', '생활 속 자석', 'use', 's41-u01 02 3,4', { t: 's41-u01:T08,T09' }),
  N('magnet.electro', '전자석', 'use', 's62-u03 02 0,1,2,3,4,5', { t: 's62-u03:T04,T05,T06' }),
  N('magnet.field', '자기장', 'model', 'm22-u03 04 0', {}),
  N('magnet.current', '전류가 만드는 자기장', 'law', 'm22-u03 04 1,2,3; phy-u02 03 2', { t: 'm22-u03:T12; phy-u02:T12', l: 'm22-u03:4' }),
  N('magnet.material', '물질의 자성', 'phenomenon', 'phy-u02 03 0,1', { t: 'phy-u02:T10,T11' }),

  // ── 전동기와 전자기 유도
  N('induce.force', '자기장 속 전류가 받는 힘', 'law', 'm22-u03 04 4', { t: 'm22-u03:T13' }),
  N('induce.motor', '전동기와 스피커', 'use', 'm22-u03 04 5; phy-u02 03 3,4', { t: 'm22-u03:T14; phy-u02:T13', l: 'phy-u02:3' }),
  N('induce.law', '전자기 유도', 'law', 'h2-u02 03 2; phy-u02 04 0', { t: 'h2-u02:T12; phy-u02:T14', l: 'h2-u02:4' }),
  N('induce.direction', '유도 전류의 방향과 에너지', 'law', 'phy-u02 04 1', { t: 'phy-u02:T15' }),
  N('induce.plant', '발전기와 발전소', 'use', 'h2-u02 03 3,4', { t: 'h2-u02:T13' }),
  N('induce.use', '전자기 유도를 쓰는 기술', 'use', 'phy-u02 04 2,3,4', { t: 'phy-u02:T16', l: 'phy-u02:4' }),

  // ── 소리와 파동
  N('wave.vibrate', '소리와 떨림', 'phenomenon', 's32-u03 01 0,1,2', { t: 's32-u03:T01,T02' }),
  N('wave.loudpitch', '소리의 세기와 높낮이', 'phenomenon', 's32-u03 01 3,4,5', { t: 's32-u03:T03,T04' }),
  N('wave.medium', '소리의 전달', 'phenomenon', 's32-u03 02 0,1,2,3,4,5', { t: 's32-u03:T05,T06,T07' }),
  N('wave.noise', '소음 줄이기', 'use', 's32-u03 02 6,7', { t: 's32-u03:T08' }),
  N('wave.move', '파동의 발생과 전달', 'model', 'm21-u03 04 0', { t: 'm21-u03:T11' }),
  N('wave.shape', '파동의 모양', 'quantity', 'm21-u03 04 1', { t: 'm21-u03:T12' }),
  N('wave.sound', '소리의 세 가지 특징', 'model', 'm21-u03 04 2', { t: 'm21-u03:T13,T14', l: 'm21-u03:4' }),
  N('wave.overlap', '파동의 중첩과 간섭', 'law', 'phy-u03 01 0', { m: 'expression', t: 'phy-u03:T01' }),
  N('wave.slit', '이중 슬릿 실험', 'phenomenon', 'phy-u03 01 1', { m: 'expression', t: 'phy-u03:T02', l: 'phy-u03:1' }),
  N('wave.film', '얇은 막 간섭과 이용', 'use', 'phy-u03 01 2,3', { t: 'phy-u03:T03' }),

  // ── 빛과 상
  N('light.source', '광원과 물체를 보는 길', 'phenomenon', 's51-u02 01 0,1,2; m21-u03 01 0', { t: 's51-u02:T01; m21-u03:T01' }),
  N('light.straight', '빛의 직진', 'law', 's51-u02 01 3,4', { t: 's51-u02:T02' }),
  N('light.reflect', '빛의 반사', 'phenomenon', 's51-u02 01 5', { h: 'angle', t: 's51-u02:T03' }),
  N('light.law', '반사 법칙', 'law', 'm21-u03 01 1', { m: 'angle', h: 'geometry', t: 'm21-u03:T02' }),
  N('light.mirror', '거울에 비친 모습', 'phenomenon', 's51-u02 01 6,7; m21-u03 02 0', { h: 'angle', t: 's51-u02:T04,T05; m21-u03:T04' }),
  N('light.refract', '빛의 굴절', 'law', 's51-u02 02 0,1,2,3; m21-u03 01 2', { h: 'angle', t: 's51-u02:T06,T07; m21-u03:T03', l: 'm21-u03:1' }),
  N('light.lens', '볼록 렌즈와 오목 렌즈', 'phenomenon', 's51-u02 02 4,5,6,7', { t: 's51-u02:T08,T09' }),
  N('light.curved', '거울과 렌즈의 상', 'model', 'm21-u03 02 1,2', { t: 'm21-u03:T05,T06,T07', l: 'm21-u03:2' }),
  N('light.image', '볼록 렌즈와 광선 추적', 'model', 'phy-u03 02 0,1,2', { m: 'ratio', h: 'geometry', t: 'phy-u03:T04,T05', l: 'phy-u03:2' }),
  N('light.photo', '사진 공정', 'use', 'phy-u03 02 3', { t: 'phy-u03:T06' }),
  N('light.mix', '빛의 삼원색', 'phenomenon', 'm21-u03 03 0', { t: 'm21-u03:T08' }),
  N('light.color', '물체의 색', 'phenomenon', 'm21-u03 03 1', { t: 'm21-u03:T09', l: 'm21-u03:3' }),
  N('light.pixel', '영상 장치의 색', 'use', 'm21-u03 03 2', { t: 'm21-u03:T10' }),

  // ── 빛과 물질, 상대성
  N('modern.photon', '광전 효과', 'phenomenon', 'phy-u03 03 0', { t: 'phy-u03:T07' }),
  N('modern.dual', '광자와 빛의 이중성', 'model', 'phy-u03 03 1', { m: 'expression', h: 'power' }),
  N('modern.record', '영상 정보 저장', 'use', 'phy-u03 03 2', { t: 'phy-u03:T08' }),
  N('modern.matter', '물질파와 전자 현미경', 'model', 'phy-u03 03 3', { m: 'expression', h: 'power', t: 'phy-u03:T09' }),
  N('modern.level', '선스펙트럼과 에너지 준위', 'model', 'phy-u03 03 4,5', { m: 'expression', t: 'phy-u03:T10,T11', l: 'phy-u03:3' }),
  N('modern.band', '에너지띠', 'model', 'phy-u03 04 0,1', { t: 'phy-u03:T12' }),
  N('modern.pn', 'p-n 접합과 다이오드', 'use', 'phy-u03 04 2,3', { t: 'phy-u03:T13,T14', l: 'phy-u03:4' }),
  N('relative.speed', '빛의 속력 불변', 'law', 'phy-u03 05 0', { t: 'phy-u03:T15' }),
  N('relative.time', '시간 팽창', 'law', 'phy-u03 05 1', { h: 'ratio', t: 'phy-u03:T16' }),
  N('relative.length', '길이 수축', 'law', 'phy-u03 05 2'),
  N('relative.proof', '특수 상대성의 증거와 영향', 'use', 'phy-u03 05 3'),
];

// [앞, 뒤, 갈래, 까닭] — 아래는 'phy.' 를 뗀 id 로 쓴다.
const E = [
  // 힘
  ['force.push', 'force.meaning', 'deepen', '밀기와 당기기를 모양·운동을 바꾸는 힘으로 넓힌다'],
  ['force.meaning', 'force.arrow', 'need', '힘의 크기와 방향을 알아야 화살표로 그린다'],
  ['force.arrow', 'force.sum', 'need', '화살표의 길이와 방향으로 두 힘을 합한다'],
  ['force.sum', 'force.equil', 'need', '합력이 0인 것이 힘의 평형이다'],
  ['force.meaning', 'force.gravity', 'deepen', '떨어져서 작용하는 힘의 하나가 중력이다'],
  ['force.gravity', 'force.mass', 'need', '무게는 물체에 작용하는 중력의 크기이다'],
  ['force.mass', 'force.elastic', 'need', '늘어난 길이가 매단 무게에 비례한다'],
  ['force.equil', 'force.friction', 'need', '멈춰 있으면 마찰력은 당긴 힘과 평형이다'],
  ['force.mass', 'force.buoyancy', 'need', '공기와 물속의 무게 차이가 부력이다'],
  ['force.equil', 'force.design', 'use', '힘의 크기와 방향을 따져 기구를 만든다'],
  ['force.elastic', 'force.design', 'deepen', '용수철의 탄성력을 기구에 이용한다'],

  ['force.sum', 'force.net', 'deepen', '수직인 두 힘까지 더해 알짜힘을 구한다'],
  ['force.equil', 'force.net', 'deepen', '평형을 알짜힘 0으로 다시 따진다'],

  // 수평과 돌림힘
  ['balance.level', 'balance.weigh', 'need', '수평이 되는 것으로 두 무게를 견준다'],
  ['balance.level', 'balance.lever', 'need', '받침점에서의 거리를 알아야 지레를 안다'],
  ['balance.lever', 'balance.slope', 'deepen', '적은 힘으로 일하게 돕는 또 다른 도구이다'],
  ['balance.level', 'balance.torque', 'deepen', '거리와 무게의 관계를 돌림힘으로 나타낸다'],
  ['balance.torque', 'balance.two', 'need', '돌림힘의 합이 0이어야 돌지 않는다'],
  ['balance.two', 'balance.center', 'need', '무게가 모이는 점으로 넘어지는지 따진다'],
  ['force.net', 'balance.two', 'need', '알짜힘이 0인 것이 첫째 평형 조건이다'],
  ['force.push', 'balance.level', 'use', '무게가 다른 물체로 수평을 맞춘다'],

  // 운동
  ['motion.move', 'motion.place', 'need', '위치가 변해야 운동이라 한다'],
  ['motion.place', 'motion.fast', 'need', '시간과 거리로 빠르기를 견준다'],
  ['motion.fast', 'motion.speed', 'need', '거리÷시간으로 빠르기를 한 값으로 나타낸다'],
  ['motion.speed', 'motion.graph', 'need', '그래프의 가파른 정도가 속력을 보인다'],
  ['motion.speed', 'motion.safety', 'need', '속력이 크면 충돌 피해가 커진다'],
  ['motion.graph', 'motion.uniform', 'deepen', '기울기와 넓이로 등속 운동을 읽는다'],
  ['motion.uniform', 'motion.change', 'need', '일정한 속력을 알아야 속력 변화를 따진다'],
  ['motion.change', 'motion.fall', 'need', '자유 낙하는 속력이 고르게 늘어나는 운동이다'],
  ['motion.fall', 'motion.vt', 'deepen', '낙하를 속력-시간 그래프로 다시 읽는다'],
  ['motion.fall', 'motion.throw', 'need', '연직 방향 운동이 자유 낙하와 같다'],
  ['motion.throw', 'motion.orbit', 'need', '아주 빠르게 수평으로 던지면 지구를 돈다'],
  ['motion.vt', 'motion.accel', 'need', '기울기와 넓이에서 등가속도 식을 얻는다'],
  ['motion.accel', 'motion.stop', 'need', '등가속도 식으로 정지 거리를 셈한다'],
  ['force.gravity', 'motion.fall', 'need', '중력이 계속 작용해 속력이 빨라진다'],

  // 힘과 운동, 에너지
  ['law.net', 'law.inertia', 'deepen', '알짜힘이 0이면 속도가 그대로이다'],
  ['law.inertia', 'law.momentum', 'deepen', '움직임을 바꾸기 어려운 정도를 양으로 쓴다'],
  ['law.momentum', 'law.impulse', 'need', '충격량은 운동량의 변화량과 같다'],
  ['law.impulse', 'law.cushion', 'need', '충돌 시간을 늘리면 평균 힘이 준다'],
  ['law.net', 'law.fma', 'deepen', '힘과 운동 변화의 관계를 F=ma로 쓴다'],
  ['law.fma', 'law.action', 'deepen', '힘은 두 물체 사이에 짝으로 작용한다'],
  ['law.action', 'law.conserve', 'need', '짝힘의 충격량이 서로 지워져 합이 남는다'],
  ['law.impulse', 'law.conserve', 'need', '충격량으로 운동량의 변화를 따진다'],
  ['law.net', 'law.work', 'deepen', '힘이 한 일을 옮긴 거리까지 따져 셈한다'],
  ['law.work', 'law.potential', 'need', '중력에 대해 한 일이 위치 에너지가 된다'],
  ['law.work', 'law.kinetic', 'need', '해 준 일만큼 운동 에너지가 변한다'],
  ['law.potential', 'law.mech', 'need', '위치와 운동 에너지의 합이 일정하다'],
  ['law.kinetic', 'law.mech', 'need', '위치와 운동 에너지의 합이 일정하다'],
  ['force.equil', 'law.net', 'need', '힘이 평형이 아니면 운동 상태가 변한다'],
  ['motion.change', 'law.fma', 'use', '속력이 변하는 까닭을 힘으로 설명한다'],
  ['motion.accel', 'law.fma', 'use', '가속도를 힘과 질량으로 구한다'],
  ['motion.fall', 'law.potential', 'use', '떨어지는 추가 일을 한다'],

  // 열
  ['heat.temp', 'heat.flow', 'need', '온도를 재야 열이 옮겨 가는 방향을 안다'],
  ['heat.temp', 'heat.particle', 'deepen', '온도를 입자가 움직이는 정도로 설명한다'],
  ['heat.flow', 'heat.equil', 'deepen', '온도가 같아질 때까지를 열평형으로 부른다'],
  ['heat.particle', 'heat.equil', 'need', '입자의 움직임으로 열의 이동을 설명한다'],
  ['heat.flow', 'heat.conduct', 'need', '열은 온도가 높은 곳에서 낮은 곳으로 간다'],
  ['heat.conduct', 'heat.convect', 'deepen', '액체와 기체는 물질이 움직여 열을 옮긴다'],
  ['heat.convect', 'heat.radiate', 'deepen', '물질 없이도 열이 옮겨 간다'],
  ['heat.conduct', 'heat.insulate', 'need', '전도를 알아야 열을 막는 방법을 안다'],
  ['heat.convect', 'heat.insulate', 'need', '대류를 막아야 단열이 된다'],
  ['heat.radiate', 'heat.insulate', 'need', '은빛 벽처럼 복사를 줄여야 단열이 된다'],
  ['heat.equil', 'matter.heatcap', 'need', '주고받은 열로 온도 변화를 셈한다'],
  ['matter.heatcap', 'matter.climate', 'need', '비열이 크면 온도가 천천히 변한다'],
  ['matter.heatcap', 'matter.expand', 'deepen', '열을 받은 물질은 부피도 변한다'],
  ['heat.particle', 'matter.expand', 'need', '입자 사이가 멀어져 부피가 는다'],
  ['matter.expand', 'matter.bimetal', 'need', '늘어나는 정도의 차이를 장치에 쓴다'],

  // 에너지
  ['use.sun', 'use.flow', 'need', '태양 에너지가 꼴을 바꾸며 순환한다'],
  ['use.flow', 'use.loss', 'deepen', '줄어든 역학적 에너지는 열이 되어 남는다'],
  ['use.loss', 'use.engine', 'need', '열로 흩어진 에너지는 다 되돌리지 못한다'],
  ['use.flow', 'use.efficiency', 'need', '총량은 같고 쓸 수 있는 몫을 따진다'],
  ['use.efficiency', 'use.renew', 'deepen', '버려지는 몫과 자원까지 넓혀 본다'],
  ['law.mech', 'use.flow', 'use', '역학적 에너지 보존을 에너지 전체로 넓힌다'],
  ['law.mech', 'use.loss', 'need', '마찰이 있으면 역학적 에너지가 줄어든다'],
  ['heat.flow', 'use.loss', 'use', '마찰로 생긴 열이 주위로 퍼진다'],

  // 정전기
  ['static.rub', 'static.force', 'need', '물체가 전기를 띠어야 전기력이 생긴다'],
  ['static.force', 'static.induce', 'need', '전자가 밀리고 끌려 한쪽에 모인다'],
  ['static.induce', 'static.scope', 'need', '검전기는 정전기 유도로 대전을 알아낸다'],
  ['static.force', 'static.field', 'deepen', '힘이 전해지는 공간을 전기장으로 나타낸다'],
  ['static.field', 'static.potential', 'need', '전기장에서 전하를 옮기는 일이 전위차이다'],
  ['static.potential', 'static.capacitor', 'need', '전위차를 걸면 두 판에 전하가 모인다'],
  ['law.work', 'static.potential', 'use', '전하를 옮기는 일로 전위차를 셈한다'],

  // 회로
  ['circuit.light', 'circuit.conductor', 'need', '회로에 끼워 전기가 통하는지 안다'],
  ['circuit.light', 'circuit.series1', 'need', '회로를 알아야 전지를 이어 견준다'],
  ['circuit.light', 'circuit.current', 'deepen', '회로에 흐르는 것을 전자의 이동으로 본다'],
  ['circuit.current', 'circuit.voltage', 'need', '전압은 전류를 흐르게 하는 능력이다'],
  ['circuit.voltage', 'circuit.ohm', 'need', '전류는 전압에 비례하고 저항에 반비례한다'],
  ['circuit.conductor', 'circuit.ohm', 'deepen', '통하는 정도를 저항의 값으로 나타낸다'],
  ['circuit.ohm', 'circuit.series', 'need', '옴의 법칙으로 연결마다 전류를 구한다'],
  ['circuit.series1', 'circuit.series', 'deepen', '전지 연결에서 저항 연결로 넓힌다'],
  ['circuit.series', 'circuit.power', 'deepen', '저항을 이은 회로에서 쓰는 전기를 셈한다'],
  ['circuit.light', 'circuit.safe', 'deepen', '회로에 전류가 흐를 때 지킬 일을 안다'],
  ['circuit.safe', 'circuit.home', 'deepen', '안전하게 쓰는 일을 배선의 구조로 따진다'],
  ['circuit.series', 'circuit.home', 'need', '가정의 전기 기구는 병렬로 이어진다'],
  ['circuit.power', 'circuit.watt', 'deepen', '전압·전류·저항으로 전력을 셈한다'],
  ['circuit.series', 'circuit.watt', 'need', '각 저항의 전압과 전류로 전력을 구한다'],
  ['circuit.watt', 'circuit.home', 'use', '소비 전력이 크면 전류가 많이 흐른다'],
  ['static.rub', 'circuit.current', 'use', '옮겨 가는 전자가 전류를 만든다'],
  ['static.potential', 'circuit.ohm', 'use', '전위차가 걸려 전하가 흐른다'],
  ['circuit.voltage', 'static.capacitor', 'use', '전지의 전압으로 축전기를 충전한다'],

  // 자석
  ['magnet.stick', 'magnet.pole', 'need', '철을 끌어당기는 힘이 센 곳이 극이다'],
  ['magnet.pole', 'magnet.between', 'need', '극을 알아야 밀고 당김을 가린다'],
  ['magnet.between', 'magnet.life', 'need', '밀고 당김을 알아야 물건의 원리를 안다'],
  ['magnet.pole', 'magnet.electro', 'need', '전자석에도 극이 있어 나침반으로 찾는다'],
  ['magnet.between', 'magnet.field', 'deepen', '자석의 힘이 미치는 공간을 자기장이라 한다'],
  ['magnet.field', 'magnet.current', 'need', '전류 둘레에도 자기장이 생긴다'],
  ['magnet.electro', 'magnet.current', 'deepen', '전자석을 전류의 자기장으로 설명한다'],
  ['magnet.current', 'magnet.material', 'deepen', '원자 속 전류로 물질의 자성을 설명한다'],
  ['circuit.light', 'magnet.electro', 'need', '회로에 전류가 흘러야 전자석이 된다'],
  ['circuit.current', 'magnet.current', 'need', '전류의 방향으로 자기장의 방향을 정한다'],

  // 전동기와 유도
  ['induce.force', 'induce.motor', 'need', '코일 양쪽이 반대 힘을 받아 돈다'],
  ['induce.force', 'induce.law', 'deepen', '반대로 자석과 코일을 움직여 전류를 얻는다'],
  ['induce.law', 'induce.direction', 'need', '유도 전류는 자기장의 변화를 막는 쪽이다'],
  ['induce.law', 'induce.plant', 'need', '발전기는 코일 속 자기장을 계속 바꾼다'],
  ['induce.law', 'induce.use', 'need', '무선 충전은 변하는 자기장을 쓴다'],
  ['magnet.current', 'induce.force', 'need', '두 자기장이 만나 도선이 힘을 받는다'],
  ['magnet.field', 'induce.law', 'need', '코일을 지나는 자기장이 변해야 한다'],
  ['use.flow', 'induce.plant', 'use', '운동 에너지를 전기 에너지로 바꾼다'],

  // 소리와 파동
  ['wave.vibrate', 'wave.loudpitch', 'need', '떨림의 크기와 빠르기로 소리가 다르다'],
  ['wave.vibrate', 'wave.medium', 'need', '떨림이 물질을 타고 전해진다'],
  ['wave.medium', 'wave.noise', 'need', '소리가 전해지는 길을 알아야 막는다'],
  ['wave.medium', 'wave.move', 'deepen', '소리의 전달을 파동으로 설명한다'],
  ['wave.move', 'wave.shape', 'need', '퍼지는 모양에서 진폭과 파장을 읽는다'],
  ['wave.shape', 'wave.sound', 'need', '진폭·진동수·파형이 소리를 정한다'],
  ['wave.loudpitch', 'wave.sound', 'deepen', '세기와 높낮이를 진폭과 진동수로 나타낸다'],
  ['wave.shape', 'wave.overlap', 'need', '마루와 골이 겹쳐 커지거나 작아진다'],
  ['wave.overlap', 'wave.slit', 'need', '두 틈을 지난 빛의 간섭으로 줄무늬가 생긴다'],
  ['wave.overlap', 'wave.film', 'need', '두 반사광이 겹쳐 색이 달라진다'],

  // 빛
  ['light.source', 'light.straight', 'need', '빛이 눈에 오는 길을 곧게 그린다'],
  ['light.straight', 'light.reflect', 'need', '곧게 가던 빛이 거울에서 방향을 바꾼다'],
  ['light.reflect', 'light.law', 'deepen', '반사하는 길을 입사각과 반사각으로 따진다'],
  ['light.law', 'light.curved', 'need', '거울의 반사 법칙으로 상이 생기는 길을 그린다'],
  ['light.law', 'light.mirror', 'use', '반사 법칙으로 평면거울의 상 자리를 그린다'],
  ['light.reflect', 'light.mirror', 'need', '반사한 빛이 눈에 들어와 상이 보인다'],
  ['light.straight', 'light.refract', 'need', '곧게 가던 빛이 경계에서 꺾인다'],
  ['light.refract', 'light.lens', 'need', '렌즈를 지나는 빛은 굴절한다'],
  ['light.lens', 'light.curved', 'deepen', '거리에 따라 달라지는 상을 견준다'],
  ['light.mirror', 'light.curved', 'deepen', '평면거울에서 볼록·오목 거울로 넓힌다'],
  ['light.curved', 'light.image', 'deepen', '광선을 그려 상의 자리와 크기를 구한다'],
  ['light.image', 'light.photo', 'deepen', '렌즈로 줄인 상을 맺어 회로를 새긴다'],
  ['light.source', 'light.mix', 'deepen', '눈에 들어오는 빛의 색을 섞어 본다'],
  ['light.mix', 'light.color', 'need', '반사하는 색빛이 물체의 색이다'],
  ['light.mix', 'light.pixel', 'need', '화소의 삼원색 밝기로 색을 만든다'],

  // 빛과 물질, 상대성
  ['modern.photon', 'modern.dual', 'need', '광전 효과는 빛이 알갱이라야 설명된다'],
  ['modern.dual', 'modern.record', 'need', '광자가 만든 전자를 모아 영상을 저장한다'],
  ['modern.dual', 'modern.matter', 'need', '빛처럼 전자도 파동의 성질을 가진다'],
  ['modern.dual', 'modern.level', 'need', '준위의 차만큼 광자가 나온다'],
  ['modern.level', 'modern.band', 'need', '원자가 많이 모이면 준위가 띠를 이룬다'],
  ['modern.band', 'modern.pn', 'need', '띠의 전자와 양공으로 접합을 설명한다'],
  ['relative.speed', 'relative.time', 'need', '광속이 같아서 시간이 다르게 흐른다'],
  ['relative.time', 'relative.length', 'need', '한쪽의 시간 팽창이 다른 쪽에는 길이 수축이다'],
  ['relative.length', 'relative.proof', 'deepen', '시간과 길이의 변화를 관측으로 확인한다'],
  ['motion.uniform', 'relative.speed', 'use', '등속으로 움직이는 관찰자끼리 견준다'],
  ['wave.slit', 'modern.dual', 'use', '간섭의 파동성과 나란히 이중성을 말한다'],
  ['circuit.conductor', 'modern.band', 'deepen', '도체와 부도체를 에너지띠로 설명한다'],
];

export const EDGES = E.map(([a, b, kind, why]) => [`phy.${a}`, `phy.${b}`, kind, why]);
