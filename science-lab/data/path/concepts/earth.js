// 지구과학 줄기의 개념 계통. 개념 제목 번호는 data/path/index.gen.js 의 lessons[].heads (0부터).
// 검사: data/path/concepts.test.mjs · 덜 쓴 곳: node tools/path/concepts.mjs earth --uncovered
const C = (id, lane, name, say) => ({ id: `earth.${id}`, lane, name, say });

// lane 0 땅 · 1 날씨와 바다 · 2 하늘과 우주 (strands.js STRANDS 의 lanes 차례)
export const CHAINS = [
  C('land', 0, '땅의 겉모습과 변화', '물과 바람이 땅의 모습을 어떻게 바꾸는지 알아봐요.'),
  C('rock', 0, '암석과 광물', '암석이 무엇으로 이루어지고 어떻게 생기는지 알아봐요.'),
  C('history', 0, '지층과 지구의 역사', '지층과 화석으로 지구의 옛일을 알아내요.'),
  C('plate', 0, '지구 속과 판의 운동', '화산과 지진이 왜 일어나는지 지구 속부터 알아봐요.'),
  C('weather', 1, '날씨의 변화', '구름과 바람이 생기는 까닭을 알아봐요.'),
  C('sea', 1, '바다와 물', '바닷물의 성질과 흐름을 알아봐요.'),
  C('climate', 1, '대기와 기후', '지구의 에너지가 기후를 만드는 길을 알아봐요.'),
  C('motion', 2, '지구와 달의 운동', '하늘의 움직임을 지구와 달의 운동으로 설명해요.'),
  C('solar', 2, '태양계', '태양과 행성들의 모습을 알아봐요.'),
  C('star', 2, '별', '별빛에서 거리와 온도와 일생을 알아내요.'),
  C('cosmos', 2, '은하와 우주', '우리은하 너머 우주의 처음과 팽창을 알아봐요.'),
];

const words = (s) => (s ? s.split(' ') : []);
// at: 'unit lesson 0,1; unit lesson 2'  t: 'unit:T01,T02; unit:T03'  l: 'unit:1; unit:2'
const pairs = (s, f) => (s ? s.split('; ').flatMap((part) => {
  const [unit, rest] = part.split(':');
  return rest.split(',').map((x) => [unit, f(x)]);
}) : []);
const N = (id, name, kind, at, o = {}) => ({
  id: `earth.${id}`, chain: `earth.${id.split('.')[0]}`, name, kind,
  at: at.split('; ').map((part) => { const [unit, lesson, heads] = part.split(' '); return [unit, lesson, heads.split(',').map(Number)]; }),
  math: { must: words(o.m), help: words(o.h) },
  topics: pairs(o.t, String), labs: pairs(o.l, Number),
});

export const NODES = [
  // 땅의 겉모습과 변화
  N('land.surface', '지구의 육지와 바다', 'phenomenon', 's32-u02 01 2,4,5', { t: 's32-u02:T02' }),
  N('land.coast', '바닷가의 여러 지형', 'phenomenon', 's32-u02 02 0', { t: 's32-u02:T04' }),
  N('land.flow', '흐르는 물이 하는 일', 'phenomenon', 's41-u03 01 0,1', { t: 's41-u03:T01,T02' }),
  N('land.river', '강 상류와 하류', 'phenomenon', 's41-u03 01 2,4,5', { t: 's41-u03:T03,T04' }),
  N('land.protect', '흙이 깎이는 것 줄이기', 'use', 's41-u03 01 3,6', { t: 's41-u03:T05' }),
  N('land.weather', '풍화', 'phenomenon', 'm21-u02 03 0,1', { t: 'm21-u02:T10', l: 'm21-u02:4' }),
  N('land.soil', '토양', 'phenomenon', 'm21-u02 03 2', { t: 'm21-u02:T11' }),

  // 암석과 광물
  N('rock.igneous', '화성암', 'phenomenon', 's41-u03 02 4,5; m21-u02 02 2', { t: 's41-u03:T08; m21-u02:T06' }),
  N('rock.sediment', '퇴적암', 'phenomenon', 's51-u01 01 2,3; m21-u02 02 3', { t: 's51-u01:T05,T06; m21-u02:T07' }),
  N('rock.mineral', '광물의 특성', 'skill', 'm21-u02 02 0,1', { m: 'percent', h: 'pie', t: 'm21-u02:T03,T04', l: 'm21-u02:2' }),
  N('rock.meta', '변성암', 'phenomenon', 'm21-u02 02 4', { t: 'm21-u02:T08' }),
  N('rock.cycle', '암석의 순환', 'model', 'm21-u02 02 5; earth-u02 03 4', { t: 'm21-u02:T09; earth-u02:T13' }),
  N('rock.use', '암석과 광물의 활용', 'use', 'm21-u02 02 6', { t: 'm21-u02:T05' }),
  N('rock.composition', '화성암의 조성과 생성 환경', 'model', 'earth-u02 03 1', { t: 'earth-u02:T10' }),
  N('rock.metaprocess', '변성 작용', 'phenomenon', 'earth-u02 03 2', { t: 'earth-u02:T11' }),

  // 지층과 지구의 역사
  N('history.strata', '지층', 'phenomenon', 's51-u01 01 0,1', { t: 's51-u01:T01,T02,T03,T04' }),
  N('history.fossil', '화석', 'phenomenon', 's51-u01 02 0,1,2,3,4,5', { t: 's51-u01:T07,T11' }),
  N('history.forming', '화석이 만들어지는 과정', 'model', 's51-u01 02 6', { t: 's51-u01:T08,T09' }),
  N('history.reading', '화석으로 옛날 환경 알아내기', 'skill', 's51-u01 02 7,8; h2-u01 01 0', { t: 's51-u01:T10; h2-u01:T01' }),
  N('history.era', '지질시대의 환경과 생물', 'model', 'h2-u01 01 1,2; earth-u02 02 0,1', { t: 'h2-u01:T02; earth-u02:T05,T06' }),
  N('history.extinct', '대멸종과 생물다양성', 'phenomenon', 'h2-u01 01 3', { t: 'h2-u01:T03' }),
  N('history.relative', '지층의 순서와 대비', 'law', 'earth-u02 01 0,1,2', { t: 'earth-u02:T01,T02' }),
  N('history.decay', '반감기와 절대 연령', 'law', 'earth-u02 01 3,4', { m: 'power', h: 'percent', t: 'earth-u02:T03,T04' }),
  N('history.sedstruct', '퇴적 구조와 퇴적 환경', 'skill', 'earth-u02 02 2', { t: 'earth-u02:T07' }),
  N('history.paleoclimate', '지질시대의 기후 알아내기', 'skill', 'earth-u02 02 3', { t: 'earth-u02:T08' }),
  N('history.korea', '한반도의 암석과 화석', 'phenomenon', 'earth-u02 04 0', { t: 'earth-u02:T14' }),
  N('history.geopark', '지질공원', 'use', 'earth-u02 04 1,2,3', { t: 'earth-u02:T15,T16' }),

  // 지구 속과 판의 운동
  N('plate.volcano', '화산과 화산 분출물', 'phenomenon', 's41-u03 02 0,1,2,3', { t: 's41-u03:T06,T07' }),
  N('plate.impact', '화산과 지진의 영향', 'phenomenon', 's41-u03 02 6; h1-u03 01 5', { t: 's41-u03:T09; h1-u03:T05' }),
  N('plate.quake', '지진과 대처', 'phenomenon', 's41-u03 02 7,8', { t: 's41-u03:T10' }),
  N('plate.system', '지구계의 구성과 상호작용', 'model', 'm21-u02 01 0,1; h1-u03 01 0,1', { t: 'm21-u02:T01; h1-u03:T01' }),
  N('plate.layers', '지권의 층상 구조', 'model', 'm21-u02 01 2', { m: 'ratio', t: 'm21-u02:T02' }),
  N('plate.drift', '대륙 이동설', 'model', 'm21-u02 04 0', { t: 'm21-u02:T12' }),
  N('plate.boundary', '판의 운동과 경계', 'model', 'm21-u02 04 1; h1-u03 01 4', { t: 'm21-u02:T13; h1-u03:T04' }),
  N('plate.belt', '화산대와 지진대', 'phenomenon', 'm21-u02 04 2', { t: 'm21-u02:T14' }),
  N('plate.cycles', '에너지원과 물질의 순환', 'model', 'h1-u03 01 2,3', { m: 'ratio', t: 'h1-u03:T02,T03' }),
  N('plate.magma', '마그마가 생기는 까닭', 'model', 'earth-u02 03 0', { h: 'line-graph', t: 'earth-u02:T09' }),
  N('plate.structure', '지각 변동이 남긴 구조', 'phenomenon', 'earth-u02 03 3', { t: 'earth-u02:T12' }),

  // 날씨의 변화
  N('weather.air', '지구를 둘러싼 공기', 'phenomenon', 's32-u02 01 0,1', { t: 's32-u02:T01' }),
  N('weather.element', '날씨를 나타내는 것', 'quantity', 's52-u03 01 0,1,2', { h: 'line-graph', t: 's52-u03:T01,T02,T03' }),
  N('weather.dew', '이슬, 안개, 구름', 'phenomenon', 's52-u03 01 3,4', { t: 's52-u03:T04,T05' }),
  N('weather.pressure', '기압', 'quantity', 's52-u03 02 0; m31-u02 04 0', { t: 's52-u03:T06; m31-u02:T10' }),
  N('weather.highlow', '고기압과 저기압의 날씨', 'phenomenon', 's52-u03 02 1,4; m31-u02 04 5', { t: 's52-u03:T09' }),
  N('weather.wind', '바람', 'phenomenon', 's52-u03 02 2,3; m31-u02 04 1,2', { t: 's52-u03:T07,T08,T10; m31-u02:T11' }),
  N('weather.map', '일기도 읽기', 'skill', 's52-u03 02 5'),
  N('weather.humid', '포화 수증기량과 상대 습도', 'quantity', 'm31-u02 03 0,1,2', { m: 'percent inverse', h: 'line-graph', t: 'm31-u02:T05,T06,T07' }),
  N('weather.cloud', '구름과 강수', 'model', 'm31-u02 03 3,4', { t: 'm31-u02:T08,T09', l: 'm31-u02:4' }),
  N('weather.front', '기단과 전선', 'model', 'm31-u02 04 3,4', { t: 'm31-u02:T12' }),
  N('weather.cyclone', '온대 저기압과 전선', 'model', 'm31-u02 04 6; earth-u01 02 0', { t: 'm31-u02:T13,T14; earth-u01:T07' }),
  N('weather.observe', '일기도·위성·레이더', 'skill', 'earth-u01 02 1', { t: 'earth-u01:T08' }),
  N('weather.typhoon', '태풍', 'phenomenon', 'earth-u01 02 2,3', { t: 'earth-u01:T09' }),
  N('weather.severe', '뇌우·폭설·황사', 'phenomenon', 'earth-u01 02 4,5', { t: 'earth-u01:T10,T11' }),

  // 바다와 물
  N('sea.water', '바닷물과 육지의 물', 'phenomenon', 's32-u02 01 3; m31-u03 01 0', { t: 's32-u02:T03; m31-u03:T01' }),
  N('sea.tide', '밀물과 썰물', 'phenomenon', 's32-u02 02 1', { t: 's32-u02:T05,T06' }),
  N('sea.mudflat', '갯벌', 'use', 's32-u02 02 2,3,4,5', { t: 's32-u02:T07,T08' }),
  N('sea.resource', '수자원과 지하수', 'use', 'm31-u03 01 1,2,3', { t: 'm31-u03:T02' }),
  N('sea.temp', '해수의 수온', 'quantity', 'm31-u03 02 0,1,2; earth-u01 01 0', { m: 'line-graph', t: 'm31-u03:T03,T04,T05; earth-u01:T01', l: 'm31-u03:2' }),
  N('sea.salt', '해수의 염분', 'quantity', 'm31-u03 02 3,4,5; earth-u01 01 1', { m: 'ratio proportion', h: 'percent', t: 'm31-u03:T06,T07,T08; earth-u01:T02' }),
  N('sea.current', '해류와 표층 순환', 'model', 'm31-u03 03 0,1,2; h2-u02 02 3; earth-u01 01 3', { t: 'm31-u03:T09,T10; earth-u01:T05' }),
  N('sea.climate', '해류와 기후', 'phenomenon', 'm31-u03 03 3', { t: 'm31-u03:T11' }),
  N('sea.density', '해수의 밀도와 용존 산소', 'quantity', 'earth-u01 01 2', { m: 'line-graph', t: 'earth-u01:T03,T04' }),
  N('sea.deep', '심층 순환과 기후', 'model', 'earth-u01 01 4', { t: 'earth-u01:T06' }),

  // 대기와 기후
  N('climate.layers', '대기권의 네 층', 'model', 'm31-u02 01 0', { h: 'line-graph', t: 'm31-u02:T01' }),
  N('climate.balance', '복사 평형과 열수지', 'law', 'm31-u02 01 1; h2-u02 02 1', { t: 'm31-u02:T02; h2-u02:T06', l: 'm31-u02:1' }),
  N('climate.greenhouse', '온실 효과와 지구 온난화', 'phenomenon', 'm31-u02 01 2,3; h2-u02 02 0', { m: 'linear', t: 'm31-u02:T03; h2-u02:T05' }),
  N('climate.circulation', '대기 대순환', 'model', 'm31-u02 02 0,1,2; h2-u02 02 2', { t: 'm31-u02:T04; h2-u02:T07' }),
  N('climate.enso', '엘니뇨와 라니냐', 'phenomenon', 'h2-u02 02 4; earth-u01 03 1,2', { t: 'h2-u02:T08; earth-u01:T13' }),
  N('climate.desert', '사막화', 'phenomenon', 'h2-u02 02 5', { t: 'h2-u02:T09' }),
  N('climate.upwelling', '용승과 침강', 'phenomenon', 'earth-u01 03 0', { t: 'earth-u01:T12' }),
  N('climate.change', '기후변화의 요인과 대응', 'model', 'earth-u01 03 3,4', { h: 'line-graph', t: 'earth-u01:T14,T15' }),

  // 지구와 달의 운동
  N('motion.phase', '달의 모양 변화', 'phenomenon', 's42-u01 01 3,4,5,6', { t: 's42-u01:T03,T04,T05' }),
  N('motion.daysky', '하루 동안 태양과 별의 위치', 'phenomenon', 's61-u04 01 0,1', { h: 'angle', t: 's61-u04:T01,T02' }),
  N('motion.rotation', '지구의 자전', 'model', 's61-u04 01 2,3; m12-u03 03 0', { t: 's61-u04:T03,T04,T05' }),
  N('motion.revolution', '지구의 공전과 계절 별자리', 'model', 's61-u04 02 0,1,2,3,4; m12-u03 03 3', { t: 's61-u04:T06,T07,T08,T09,T10' }),
  N('motion.altitude', '태양의 높이와 그림자', 'quantity', 's62-u01 01 0,1,6', { m: 'angle', t: 's62-u01:T01,T02' }),
  N('motion.daytemp', '태양 고도와 기온', 'phenomenon', 's62-u01 01 2,3,4,5', { m: 'line-graph', t: 's62-u01:T03,T04' }),
  N('motion.seasonpath', '계절에 따른 남중 고도와 낮의 길이', 'phenomenon', 's62-u01 02 0,1,2,3', { m: 'line-graph', t: 's62-u01:T05,T07' }),
  N('motion.seasonwhy', '계절이 변하는 까닭', 'model', 's62-u01 02 4,5,6,7', { h: 'angle', t: 's62-u01:T06,T08,T09' }),
  N('motion.diurnal', '천체의 일주 운동', 'model', 'm12-u03 03 1,2', { h: 'angle proportion', t: 'm12-u03:T08' }),
  N('motion.annual', '태양의 연주 운동과 황도 12궁', 'model', 'm12-u03 03 4,5,6', { t: 'm12-u03:T09,T10', l: 'm12-u03:3' }),
  N('motion.moonorbit', '달의 공전과 위상', 'model', 'm12-u03 04 0,1', { h: 'angle', t: 'm12-u03:T11,T12', l: 'm12-u03:4' }),
  N('motion.eclipse', '일식과 월식', 'phenomenon', 'm12-u03 04 2,3; earth-u03 01 0,1,2,3', { t: 'm12-u03:T13,T14; earth-u03:T01' }),
  N('motion.planet', '행성의 위치 관계와 겉보기 운동', 'model', 'earth-u03 01 4,5', { m: 'trig', h: 'angle', t: 'earth-u03:T02,T03' }),

  // 태양계
  N('solar.moonface', '달의 겉모습', 'phenomenon', 's42-u01 01 0,1,2', { t: 's42-u01:T01,T02' }),
  N('solar.family', '태양계의 구성원', 'model', 's42-u01 02 0,1; m12-u03 01 0', { t: 's42-u01:T06' }),
  N('solar.planet', '행성의 특징', 'phenomenon', 's42-u01 02 2,3; m12-u03 01 1,2,3', { t: 's42-u01:T07; m12-u03:T01' }),
  N('solar.size', '행성의 크기 비교와 분류', 'quantity', 's42-u01 02 4,5; m12-u03 01 4', { m: 'ratio', t: 's42-u01:T08; m12-u03:T02' }),
  N('solar.small', '작은 천체', 'phenomenon', 'm12-u03 01 5', { t: 'm12-u03:T03' }),
  N('solar.sun', '태양의 표면과 활동', 'phenomenon', 'm12-u03 02 0,1,2', { t: 'm12-u03:T04,T05,T06' }),
  N('solar.telescope', '천체 망원경으로 관측하기', 'skill', 'm12-u03 02 3,4', { t: 'm12-u03:T07' }),
  N('solar.formation', '태양계의 형성', 'model', 'h1-u02 02 3', { t: 'h1-u02:T07' }),

  // 별
  N('star.constellation', '별과 별자리', 'skill', 's42-u01 02 6,7', { t: 's42-u01:T09,T10' }),
  N('star.parallax', '연주 시차', 'quantity', 'm22-u04 01 0,1', { m: 'inverse', h: 'angle', t: 'm22-u04:T01' }),
  N('star.magnitude', '별의 밝기와 등급', 'quantity', 'm22-u04 01 2,3,4', { m: 'integer inverse', h: 'power', t: 'm22-u04:T02,T03,T04', l: 'm22-u04:1' }),
  N('star.color', '별의 색과 표면 온도', 'phenomenon', 'm22-u04 01 5', { t: 'm22-u04:T05' }),
  N('star.spectrum', '스펙트럼과 원소의 선', 'skill', 'h1-u02 01 0,1', { t: 'h1-u02:T01,T02', l: 'h1-u02:1' }),
  N('star.life', '별의 일생과 원소', 'model', 'h1-u02 02 0,1,2', { m: 'power', t: 'h1-u02:T05,T06' }),
  N('star.spectype', '분광형과 흡수선', 'model', 'earth-u03 02 0,1', { t: 'earth-u03:T04' }),
  N('star.blackbody', '흑체 복사와 별의 반지름', 'law', 'earth-u03 02 2,3', { m: 'power expression inverse root', t: 'earth-u03:T05' }),
  N('star.luminosity', '절대 등급과 광도 계급', 'quantity', 'earth-u03 02 4', { h: 'integer power', t: 'earth-u03:T06' }),
  N('star.hr', 'H-R도와 별의 집단', 'model', 'earth-u03 03 0', { t: 'earth-u03:T07' }),
  N('star.evolution', '질량에 따른 별의 진화', 'model', 'earth-u03 03 1,3,4,5', { h: 'inverse power', t: 'earth-u03:T08' }),
  N('star.interior', '별의 에너지원과 내부 구조', 'model', 'earth-u03 03 2', { t: 'earth-u03:T09' }),

  // 은하와 우주
  N('cosmos.galaxy', '우리은하', 'model', 'm22-u04 02 0,1', { t: 'm22-u04:T06' }),
  N('cosmos.cluster', '성단과 성운', 'phenomenon', 'm22-u04 02 2,3', { t: 'm22-u04:T07,T08' }),
  N('cosmos.expansion', '우주의 팽창', 'model', 'm22-u04 03 0,1,2', { t: 'm22-u04:T09', l: 'm22-u04:3' }),
  N('cosmos.explore', '우주 탐사', 'use', 'm22-u04 03 3,4,5', { t: 'm22-u04:T10' }),
  N('cosmos.bigbang', '빅뱅과 수소·헬륨', 'model', 'h1-u02 01 2,3', { m: 'ratio', t: 'h1-u02:T03,T04' }),
  N('cosmos.elements', '지구와 생명체를 이루는 원소', 'phenomenon', 'h1-u02 02 4', { h: 'percent', t: 'h1-u02:T08' }),
  N('cosmos.galaxytype', '은하의 분류', 'model', 'earth-u03 04 0,1', { t: 'earth-u03:T10,T11' }),
  N('cosmos.active', '특이 은하', 'phenomenon', 'earth-u03 04 2,3', { t: 'earth-u03:T12' }),
  N('cosmos.redshift', '적색 편이와 허블 법칙', 'law', 'earth-u03 05 0,1', { m: 'expression inverse', t: 'earth-u03:T13' }),
  N('cosmos.inflation', '빅뱅 우주론의 증거와 급팽창', 'model', 'earth-u03 05 2,3', { t: 'earth-u03:T14' }),
  N('cosmos.darkenergy', '가속 팽창과 암흑 에너지', 'model', 'earth-u03 05 4,5', { t: 'earth-u03:T15' }),
];

const E = (a, b, kind, why) => [`earth.${a}`, `earth.${b}`, kind, why];

export const EDGES = [
  // 땅의 겉모습과 변화
  E('land.surface', 'land.coast', 'deepen', '육지와 바다가 만나는 바닷가의 지형을 살핀다'),
  E('land.surface', 'land.flow', 'deepen', '육지의 여러 모습이 바뀌는 까닭을 다룬다'),
  E('land.flow', 'land.river', 'need', '상류와 하류의 차이를 침식과 퇴적으로 설명한다'),
  E('land.flow', 'land.protect', 'need', '흙이 깎이는 것을 알아야 줄이는 방법을 찾는다'),
  E('land.flow', 'land.weather', 'deepen', '물이 깎는 일에 이어 암석이 부서지는 풍화를 배운다'),
  E('land.weather', 'land.soil', 'need', '풍화로 잘게 부서진 것이 토양이 된다'),

  // 암석과 광물
  E('rock.igneous', 'rock.sediment', 'deepen', '식어서 굳는 암석에 이어 쌓여서 굳는 암석을 배운다'),
  E('rock.igneous', 'rock.mineral', 'deepen', '암석 속 알갱이를 광물로 나누어 본다'),
  E('rock.mineral', 'rock.use', 'need', '광물의 특성이 쓰임새를 정한다'),
  E('rock.sediment', 'rock.meta', 'deepen', '이미 생긴 암석이 열과 압력으로 변한다'),
  E('rock.igneous', 'rock.cycle', 'need', '화성암을 알아야 암석의 순환을 잇는다'),
  E('rock.sediment', 'rock.cycle', 'need', '퇴적암을 알아야 암석의 순환을 잇는다'),
  E('rock.meta', 'rock.cycle', 'need', '변성암을 알아야 암석의 순환을 잇는다'),
  E('rock.igneous', 'rock.composition', 'deepen', '화성암을 화학 조성과 식는 곳으로 나눈다'),
  E('rock.meta', 'rock.metaprocess', 'deepen', '변성암이 생기는 조건과 종류를 나눈다'),
  E('land.flow', 'rock.sediment', 'use', '물이 나른 알갱이가 쌓여 퇴적암이 된다'),
  E('land.weather', 'rock.cycle', 'use', '풍화가 암석을 퇴적물로 바꾼다'),
  E('plate.volcano', 'rock.igneous', 'use', '용암이 식어 화성암이 된다'),
  E('plate.magma', 'rock.composition', 'use', '생긴 마그마의 성분에 따라 화성암이 달라진다'),

  // 지층과 지구의 역사
  E('history.strata', 'history.fossil', 'deepen', '지층의 퇴적암 속에서 화석을 찾는다'),
  E('history.fossil', 'history.forming', 'need', '화석이 무엇인지 알아야 생기는 과정을 따진다'),
  E('history.fossil', 'history.reading', 'need', '화석의 생물을 알아야 옛 환경을 짐작한다'),
  E('history.reading', 'history.era', 'need', '화석의 변화로 지질시대를 나눈다'),
  E('history.era', 'history.extinct', 'need', '대멸종을 지질시대의 경계에서 읽는다'),
  E('history.strata', 'history.relative', 'deepen', '쌓인 순서를 지사학 법칙으로 넓힌다'),
  E('history.relative', 'history.decay', 'deepen', '앞뒤 순서에 이어 몇 년 전인지 잰다'),
  E('history.strata', 'history.sedstruct', 'deepen', '지층의 무늬로 쌓일 때의 환경을 읽는다'),
  E('history.reading', 'history.paleoclimate', 'deepen', '화석과 여러 흔적으로 옛 기후를 알아낸다'),
  E('history.era', 'history.korea', 'need', '한반도의 암석을 지질시대에 놓아 본다'),
  E('history.korea', 'history.geopark', 'deepen', '우리나라 지질을 지질공원에서 살핀다'),
  E('rock.sediment', 'history.strata', 'use', '지층을 이루는 암석이 퇴적암이다'),

  // 지구 속과 판의 운동
  E('plate.volcano', 'plate.impact', 'need', '분출물을 알아야 피해와 이용을 말한다'),
  E('plate.volcano', 'plate.belt', 'deepen', '화산이 많은 곳이 띠 모양임을 안다'),
  E('plate.quake', 'plate.belt', 'deepen', '지진이 많은 곳이 띠 모양임을 안다'),
  E('plate.system', 'plate.layers', 'deepen', '지구계 가운데 지권의 속을 살핀다'),
  E('plate.system', 'plate.cycles', 'need', '권역을 알아야 사이의 이동을 따진다'),
  E('plate.layers', 'plate.boundary', 'need', '판은 지각과 맨틀 윗부분으로 설명한다'),
  E('plate.drift', 'plate.boundary', 'need', '대륙이 움직였다는 생각이 판의 운동이 된다'),
  E('plate.boundary', 'plate.belt', 'need', '화산대와 지진대를 판의 경계로 설명한다'),
  E('plate.boundary', 'plate.magma', 'need', '경계마다 마그마가 생기는 까닭이 다르다'),
  E('plate.boundary', 'plate.structure', 'deepen', '판이 미는 힘이 습곡과 단층을 남긴다'),

  // 날씨의 변화
  E('weather.air', 'weather.element', 'deepen', '공기에서 일어나는 날씨를 재어 나타낸다'),
  E('weather.element', 'weather.dew', 'deepen', '습도에 이어 수증기가 물방울이 되는 일을 본다'),
  E('weather.air', 'weather.pressure', 'deepen', '공기의 무게가 누르는 힘을 따진다'),
  E('weather.pressure', 'weather.highlow', 'need', '기압을 알아야 고기압과 저기압을 가른다'),
  E('weather.highlow', 'weather.wind', 'need', '바람은 고기압에서 저기압으로 분다'),
  E('weather.highlow', 'weather.map', 'need', '일기도의 고·저기압을 읽어야 한다'),
  E('weather.dew', 'weather.humid', 'deepen', '물방울이 생기는 조건을 수치로 따진다'),
  E('weather.humid', 'weather.cloud', 'need', '이슬점을 알아야 구름이 생기는 까닭을 안다'),
  E('weather.highlow', 'weather.front', 'deepen', '성질이 다른 공기 덩어리가 만나는 곳을 본다'),
  E('weather.front', 'weather.cyclone', 'need', '온대 저기압은 전선을 함께 거느린다'),
  E('weather.map', 'weather.observe', 'deepen', '일기도에 위성과 레이더 영상을 더해 읽는다'),
  E('weather.cyclone', 'weather.typhoon', 'deepen', '열대에서 생기는 저기압인 태풍을 견준다'),
  E('weather.cloud', 'weather.severe', 'deepen', '구름이 크게 자라면 뇌우와 우박이 된다'),

  // 바다와 물
  E('sea.water', 'sea.tide', 'deepen', '바닷물의 높이가 바뀌는 것을 살핀다'),
  E('sea.tide', 'sea.mudflat', 'need', '갯벌은 썰물 때 드러나는 땅이다'),
  E('sea.water', 'sea.resource', 'deepen', '지구의 물 가운데 쓸 수 있는 물을 따진다'),
  E('sea.water', 'sea.temp', 'deepen', '바닷물의 성질을 수온으로 나타낸다'),
  E('sea.water', 'sea.salt', 'deepen', '짠 바닷물을 염분 값으로 나타낸다'),
  E('sea.water', 'sea.current', 'deepen', '바닷물이 일정한 방향으로 흐르는 것을 본다'),
  E('sea.current', 'sea.climate', 'need', '난류와 한류를 알아야 기후 차이를 설명한다'),
  E('sea.temp', 'sea.density', 'need', '수온이 해수의 밀도를 정한다'),
  E('sea.salt', 'sea.density', 'need', '염분이 해수의 밀도를 정한다'),
  E('sea.density', 'sea.deep', 'need', '밀도 차이로 심층 순환이 일어난다'),
  E('sea.current', 'sea.deep', 'deepen', '표층 순환이 깊은 곳의 흐름과 이어진다'),
  E('climate.circulation', 'sea.current', 'use', '대기 대순환의 바람이 표층 해류를 만든다'),

  // 대기와 기후
  E('climate.layers', 'climate.balance', 'deepen', '대기의 구조에 이어 에너지 출입을 따진다'),
  E('climate.balance', 'climate.greenhouse', 'need', '복사 평형을 알아야 온실 효과를 설명한다'),
  E('climate.balance', 'climate.circulation', 'need', '위도별 에너지 차이가 대순환을 일으킨다'),
  E('climate.circulation', 'climate.upwelling', 'need', '바람이 표층 바닷물을 밀어 용승이 생긴다'),
  E('climate.circulation', 'climate.enso', 'need', '무역풍의 세기 변화로 엘니뇨를 설명한다'),
  E('climate.circulation', 'climate.desert', 'need', '하강 기류가 있는 곳에 사막이 생긴다'),
  E('climate.greenhouse', 'climate.change', 'need', '온실 기체가 인위적 요인의 중심이다'),
  E('climate.upwelling', 'climate.enso', 'use', '엘니뇨 때 동태평양의 용승이 약해진다'),
  E('weather.air', 'climate.layers', 'use', '지구를 둘러싼 대기를 높이로 나눈다'),

  // 지구와 달의 운동
  E('motion.daysky', 'motion.rotation', 'need', '하루의 겉보기 움직임을 자전으로 설명한다'),
  E('motion.rotation', 'motion.revolution', 'deepen', '하루의 운동에 이어 일 년의 운동을 다룬다'),
  E('motion.daysky', 'motion.altitude', 'deepen', '태양의 위치를 고도라는 각으로 잰다'),
  E('motion.altitude', 'motion.daytemp', 'need', '태양 고도를 알아야 기온과 견준다'),
  E('motion.altitude', 'motion.seasonpath', 'need', '남중 고도를 계절마다 견준다'),
  E('motion.seasonpath', 'motion.seasonwhy', 'need', '남중 고도 변화의 원인을 찾는다'),
  E('motion.revolution', 'motion.seasonwhy', 'need', '기울어진 채 공전해서 계절이 바뀐다'),
  E('motion.rotation', 'motion.diurnal', 'deepen', '별의 하루 움직임을 방향과 각으로 따진다'),
  E('motion.revolution', 'motion.annual', 'deepen', '공전 때문에 태양이 별자리 사이를 옮겨 간다'),
  E('motion.phase', 'motion.moonorbit', 'deepen', '관찰한 달의 모양을 공전 위치로 설명한다'),
  E('motion.diurnal', 'motion.moonorbit', 'need', '달이 뜨고 지는 시각은 자전으로 따진다'),
  E('motion.moonorbit', 'motion.eclipse', 'need', '해·지구·달의 자리를 알아야 식을 안다'),
  E('motion.annual', 'motion.planet', 'deepen', '태양의 겉보기 운동에서 행성으로 넓힌다'),

  // 태양계
  E('solar.moonface', 'solar.planet', 'deepen', '달의 표면을 본 눈으로 행성의 겉모습을 본다'),
  E('solar.family', 'solar.planet', 'deepen', '구성원 가운데 행성을 하나씩 살핀다'),
  E('solar.planet', 'solar.size', 'deepen', '행성을 크기와 특징으로 묶는다'),
  E('solar.planet', 'solar.small', 'deepen', '행성보다 작은 천체를 가른다'),
  E('solar.family', 'solar.sun', 'deepen', '태양계의 중심인 태양을 자세히 본다'),
  E('solar.sun', 'solar.telescope', 'deepen', '태양의 모습을 망원경으로 안전하게 본다'),
  E('solar.size', 'solar.formation', 'need', '두 무리의 차이를 생긴 과정으로 설명한다'),
  E('motion.moonorbit', 'solar.telescope', 'use', '망원경으로 볼 달의 모양을 위상으로 안다'),

  // 별
  E('star.constellation', 'star.parallax', 'deepen', '별까지의 거리를 재는 방법을 배운다'),
  E('star.parallax', 'star.magnitude', 'need', '거리를 알아야 절대 등급을 정한다'),
  E('star.constellation', 'star.color', 'deepen', '별빛의 색을 온도와 잇는다'),
  E('star.color', 'star.spectype', 'deepen', '색으로 본 온도를 분광형으로 나눈다'),
  E('star.spectrum', 'star.spectype', 'need', '흡수선을 알아야 분광형을 가른다'),
  E('star.spectype', 'star.blackbody', 'deepen', '별의 온도와 복사를 식으로 따진다'),
  E('star.magnitude', 'star.luminosity', 'deepen', '절대 등급에 광도 계급을 더한다'),
  E('star.blackbody', 'star.luminosity', 'need', '광도와 온도로 반지름을 가늠한다'),
  E('star.luminosity', 'star.hr', 'need', 'H-R도의 세로축이 광도와 절대 등급이다'),
  E('star.life', 'star.hr', 'deepen', '별의 일생을 H-R도 위에 놓는다'),
  E('star.hr', 'star.evolution', 'need', '진화 경로를 H-R도에서 읽는다'),
  E('star.life', 'star.interior', 'deepen', '핵융합이 일어나는 층과 에너지 전달을 본다'),
  E('cosmos.bigbang', 'star.life', 'use', '빅뱅의 수소와 헬륨에서 별이 태어난다'),
  E('star.life', 'solar.formation', 'use', '초신성이 남긴 원소가 태양계의 재료가 된다'),

  // 은하와 우주
  E('cosmos.galaxy', 'cosmos.cluster', 'deepen', '우리은하 안의 별 무리와 구름을 본다'),
  E('cosmos.galaxy', 'cosmos.expansion', 'deepen', '우리은하 밖 은하들의 움직임을 본다'),
  E('cosmos.galaxy', 'cosmos.explore', 'deepen', '우주를 알아 가는 탐사 방법으로 넓힌다'),
  E('cosmos.expansion', 'cosmos.bigbang', 'deepen', '팽창을 거꾸로 돌려 우주의 처음을 본다'),
  E('cosmos.bigbang', 'cosmos.elements', 'deepen', '가벼운 원소에 이어 무거운 원소를 따진다'),
  E('cosmos.galaxy', 'cosmos.galaxytype', 'deepen', '여러 은하를 모양으로 나눈다'),
  E('cosmos.galaxytype', 'cosmos.active', 'need', '보통 은하를 알아야 특이한 점을 가른다'),
  E('cosmos.expansion', 'cosmos.redshift', 'deepen', '은하가 멀어지는 속도를 식으로 나타낸다'),
  E('cosmos.bigbang', 'cosmos.inflation', 'deepen', '빅뱅 우주론의 증거와 남은 문제를 다룬다'),
  E('cosmos.redshift', 'cosmos.inflation', 'need', '우주 팽창이 빅뱅 우주론의 바탕이다'),
  E('cosmos.redshift', 'cosmos.darkenergy', 'need', '거리와 속도 관계에서 가속 팽창을 안다'),
  E('star.life', 'cosmos.elements', 'use', '별과 초신성에서 무거운 원소가 생긴다'),
  E('star.spectrum', 'cosmos.redshift', 'use', '스펙트럼선이 밀린 정도로 속도를 잰다'),
  E('star.magnitude', 'cosmos.darkenergy', 'use', '초신성의 겉보기 밝기로 거리를 알아낸다'),
];
