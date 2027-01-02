/* 과학과 사회(soc) 줄기의 개념 마디. 줄은 「생활과 안전」 하나라 주제별 사슬로 나눈다. */
export const CHAINS = [
  { id: 'soc.inquiry', lane: 0, name: '과학 탐구 방법', say: '물음을 세우고 실험으로 답을 확인해요.' },
  { id: 'soc.measure', lane: 0, name: '측정·단위와 신호', say: '재고 어림해서 수와 정보로 나타내요.' },
  { id: 'soc.disease', lane: 0, name: '감염병과 건강', say: '퍼지는 길을 알고 끊는 방법을 배워요.' },
  { id: 'soc.climate', lane: 0, name: '기후변화', say: '날씨와 기후를 가리고 변화에 대비해요.' },
  { id: 'soc.resource', lane: 0, name: '자원과 에너지', say: '한정된 자원을 아끼고 오래 써요.' },
  { id: 'soc.safety', lane: 0, name: '재해·재난과 안전', say: '원인을 알고 미리 대비하고 대처해요.' },
  { id: 'soc.tech', lane: 0, name: '미래 사회와 첨단 기술', say: '과학기술이 바꾸는 사회를 따져 봐요.' },
  { id: 'soc.career', lane: 0, name: '과학과 진로', say: '직업 속 과학을 찾고 진로를 그려요.' },
];

const N = (id, name, kind, at, extra = {}) => ({
  id, chain: id.split('.').slice(0, 2).join('.'), name, kind, at,
  math: { must: extra.must || [], help: extra.help || [] },
  topics: extra.topics || [], labs: extra.labs || [],
});
const T = (u, ...ids) => ids.map((t) => [u, t]);

export const NODES = [
  /* 탐구 방법 */
  N('soc.inquiry.question', '탐구 문제와 탐구의 차례', 'skill', [['m11-u01', '01', [0, 1]]], { topics: T('m11-u01', 'T01') }),
  N('soc.inquiry.hypothesis', '가설 세우기', 'skill', [['m11-u01', '01', [2]]], { topics: T('m11-u01', 'T02') }),
  N('soc.inquiry.variable', '변인 다루기', 'skill', [['m11-u01', '01', [3]]], { topics: T('m11-u01', 'T03'), labs: [['m11-u01', 1]] }),
  N('soc.inquiry.control', '대조 실험', 'skill', [['m11-u01', '01', [4]]]),
  N('soc.inquiry.analyze', '자료 해석과 결론', 'skill', [['m11-u01', '01', [5]]], { must: ['mean', 'line-graph'], topics: T('m11-u01', 'T04') }),
  N('soc.inquiry.solve', '일상 문제를 과학으로 해결', 'use', [['m11-u01', '01', [6]]]),

  /* 측정·단위와 신호 */
  N('soc.measure.scale', '시간과 공간의 규모', 'quantity', [['h1-u01', '01', [0]]], { must: ['power'], topics: T('h1-u01', 'T01', 'T11') }),
  N('soc.measure.length', '길이를 재는 방법', 'skill', [['h1-u01', '01', [1]]], { help: ['power'], topics: T('h1-u01', 'T02') }),
  N('soc.measure.unit', '기본량과 단위', 'quantity', [['h1-u01', '02', [0]]], { help: ['ratio', 'power'], topics: T('h1-u01', 'T03', 'T04', 'T05'), labs: [['h1-u01', 2]] }),
  N('soc.measure.estimate', '측정과 어림', 'skill', [['h1-u01', '02', [1]]], { help: ['mean'], topics: T('h1-u01', 'T06', 'T07') }),
  N('soc.measure.signal', '신호와 정보', 'model', [['h1-u01', '03', [0]]], { topics: T('h1-u01', 'T08', 'T09') }),
  N('soc.measure.sensor', '센서와 정보 통신', 'use', [['h1-u01', '03', [1]]], { topics: T('h1-u01', 'T10') }),

  /* 감염병 */
  N('soc.disease.what', '감염병', 'phenomenon', [['s32-u04', '01', [0, 1]]], { topics: T('s32-u04', 'T01') }),
  N('soc.disease.route', '병원체가 옮겨 가는 길', 'phenomenon', [['s32-u04', '01', [2, 3, 5]]], { topics: T('s32-u04', 'T03', 'T04') }),
  N('soc.disease.spread', '감염병의 유행', 'phenomenon', [['s32-u04', '01', [4, 6]]], { topics: T('s32-u04', 'T02', 'T05') }),
  N('soc.disease.wash', '손 씻기', 'skill', [['s32-u04', '02', [0, 1]]], { topics: T('s32-u04', 'T06') }),
  N('soc.disease.cough', '기침 예절과 환기', 'skill', [['s32-u04', '02', [2, 3]]], { topics: T('s32-u04', 'T07') }),
  N('soc.disease.prevent', '감염병 예방 수칙', 'use', [['s32-u04', '02', [4, 5, 6]]], { topics: T('s32-u04', 'T08', 'T09', 'T10') }),
  N('soc.disease.outbreak', '감염병의 확산과 대처', 'phenomenon', [['m32-u03', '01', [1]], ['m32-u03', '02', [2]]]),
  N('soc.disease.germ', '감염병의 병원체', 'phenomenon', [['h2-u03', '01', [0]]], { topics: T('h2-u03', 'T01') }),
  N('soc.disease.test', '감염병 진단 기술', 'use', [['h2-u03', '01', [1]]], { topics: T('h2-u03', 'T02') }),
  N('soc.disease.trace', '감염병 추적과 예방', 'use', [['h2-u03', '01', [2]]], { topics: T('h2-u03', 'T03', 'T10') }),

  /* 기후변화 */
  N('soc.climate.weather', '날씨와 기후', 'quantity', [['s42-u04', '01', [0]]], { help: ['mean'], topics: T('s42-u04', 'T01') }),
  N('soc.climate.normal', '평년값', 'quantity', [['s42-u04', '01', [1]]], { help: ['mean'], topics: T('s42-u04', 'T02') }),
  N('soc.climate.change', '기후변화 현상과 영향', 'phenomenon', [['s42-u04', '01', [2, 4]]], { topics: T('s42-u04', 'T03', 'T05') }),
  N('soc.climate.sealevel', '바닷물 높이 상승', 'phenomenon', [['s42-u04', '01', [3]]], { topics: T('s42-u04', 'T04') }),
  N('soc.climate.cause', '온실가스와 사람의 활동', 'phenomenon', [['s42-u04', '02', [0]]], { topics: T('s42-u04', 'T06') }),
  N('soc.climate.reduce', '온실가스 줄이기', 'use', [['s42-u04', '02', [1, 3]]], { topics: T('s42-u04', 'T07', 'T10') }),
  N('soc.climate.adapt', '달라진 환경에 대비', 'use', [['s42-u04', '02', [4]]], { topics: T('s42-u04', 'T09') }),

  /* 자원과 에너지 */
  N('soc.resource.renew', '재생에너지', 'use', [['s42-u04', '02', [2]], ['s52-u04', '02', [0, 2]]], { topics: [...T('s42-u04', 'T08'), ...T('s52-u04', 'T06', 'T08')] }),
  N('soc.resource.what', '자원과 원료', 'phenomenon', [['s52-u04', '01', [0, 1, 2, 3]]], { topics: T('s52-u04', 'T01', 'T02') }),
  N('soc.resource.limit', '자원의 유한함', 'phenomenon', [['s52-u04', '01', [4, 5]]], { topics: T('s52-u04', 'T03') }),
  N('soc.resource.save', '줄이기·다시 쓰기·재활용', 'use', [['s52-u04', '01', [6]]], { topics: T('s52-u04', 'T04') }),
  N('soc.resource.sort', '분리배출', 'skill', [['s52-u04', '01', [7]]], { topics: T('s52-u04', 'T05') }),
  N('soc.resource.local', '지역에 알맞은 재생에너지', 'use', [['s52-u04', '02', [1]]], { topics: T('s52-u04', 'T07') }),
  N('soc.resource.efficient', '에너지 효율적으로 쓰기', 'use', [['s52-u04', '02', [3, 5]]], { topics: T('s52-u04', 'T09') }),
  N('soc.resource.insulate', '열이 새지 않는 집', 'use', [['s52-u04', '02', [4]]], { topics: T('s52-u04', 'T10') }),
  N('soc.resource.sustain', '지속가능한 삶', 'use', [['m11-u01', '02', [3, 4]]], { topics: T('m11-u01', 'T07') }),

  /* 재해·재난과 안전 */
  N('soc.safety.disaster', '재해·재난', 'phenomenon', [['m32-u03', '01', [0]]], { topics: T('m32-u03', 'T01') }),
  N('soc.safety.damage', '재난의 원인과 피해', 'phenomenon', [['m32-u03', '01', [2, 3]]], { topics: T('m32-u03', 'T02', 'T03') }),
  N('soc.safety.prepare', '사전 대비와 사후 대처', 'skill', [['m32-u03', '02', [0]]]),
  N('soc.safety.chemical', '화학 물질 유출 대처', 'use', [['m32-u03', '02', [1]]], { topics: T('m32-u03', 'T04') }),
  N('soc.safety.quake', '지진 대처와 내진 설계', 'use', [['m32-u03', '02', [3]]], { topics: T('m32-u03', 'T05') }),
  N('soc.safety.storm', '태풍·집중 호우 대처', 'use', [['m32-u03', '02', [4]]]),
  N('soc.safety.impact', '충돌 시간과 받는 힘', 'law', [['m32-u03', '02', [5]]], { help: ['line-graph', 'area'] }),
  N('soc.safety.device', '안전 장치의 원리', 'use', [['m32-u03', '02', [6]]], { topics: T('m32-u03', 'T06') }),

  /* 미래 사회와 첨단 기술 */
  N('soc.tech.forecast', '자료로 미래 내다보기', 'skill', [['s62-u04', '01', [0, 1, 2]], ['m11-u01', '02', [2]]], { help: ['percent'], topics: T('s62-u04', 'T01', 'T02') }),
  N('soc.tech.solve', '문제 해결에서 과학의 역할', 'use', [['s62-u04', '01', [3, 4]]], { topics: T('s62-u04', 'T03') }),
  N('soc.tech.side', '새 기술이 만드는 새 문제', 'phenomenon', [['s62-u04', '01', [5]]], { topics: T('s62-u04', 'T04') }),
  N('soc.tech.civil', '과학과 인류 문명', 'phenomenon', [['m11-u01', '02', [0]]], { topics: T('m11-u01', 'T05') }),
  N('soc.tech.advanced', '첨단 과학기술과 미래 사회', 'use', [['m11-u01', '02', [1]]], { topics: T('m11-u01', 'T06') }),
  N('soc.tech.bigdata', '빅데이터', 'use', [['h2-u03', '02', [0]]], { topics: T('h2-u03', 'T04') }),
  N('soc.tech.bigrisk', '빅데이터의 문제점', 'phenomenon', [['h2-u03', '02', [1]]], { help: ['percent'], topics: T('h2-u03', 'T05') }),
  N('soc.tech.robot', '인공지능 로봇과 사물인터넷', 'use', [['h2-u03', '02', [2]]], { topics: T('h2-u03', 'T06', 'T07') }),
  N('soc.tech.issue', '과학 관련 사회적 쟁점', 'skill', [['h2-u03', '03', [0]]], { topics: T('h2-u03', 'T08') }),
  N('soc.tech.ethics', '연구 윤리와 이용 윤리', 'skill', [['h2-u03', '03', [1]]], { topics: T('h2-u03', 'T09') }),

  /* 과학과 진로 */
  N('soc.career.inside', '직업 속의 과학', 'phenomenon', [['s62-u04', '02', [0]], ['m32-u04', '01', [0]]], { topics: [...T('s62-u04', 'T05'), ...T('m32-u04', 'T01')] }),
  N('soc.career.element', '직업 속 과학적 요소', 'skill', [['s62-u04', '02', [1, 2]], ['m32-u04', '01', [1]]]),
  N('soc.career.method', '과학적 방법으로 일하기', 'use', [['s62-u04', '02', [3]]], { topics: T('s62-u04', 'T06') }),
  N('soc.career.change', '과학 기술과 직업의 변화', 'phenomenon', [['s62-u04', '02', [4, 5]], ['m32-u04', '01', [2]]], { topics: [...T('s62-u04', 'T07'), ...T('m32-u04', 'T02')] }),
  N('soc.career.plan', '진로와 학습 계획', 'skill', [['s62-u04', '02', [6, 7]], ['m32-u04', '01', [3]]], { topics: [...T('s62-u04', 'T08'), ...T('m32-u04', 'T03')] }),
];

export const EDGES = [
  ['soc.inquiry.question', 'soc.inquiry.hypothesis', 'need', '가설은 탐구 문제의 답을 미리 생각한 것이다'],
  ['soc.inquiry.hypothesis', 'soc.inquiry.variable', 'need', '가설에서 바꿀 것과 잴 것이 정해진다'],
  ['soc.inquiry.variable', 'soc.inquiry.control', 'need', '한 조건만 다르게 해야 두 집단을 견줄 수 있다'],
  ['soc.inquiry.control', 'soc.inquiry.analyze', 'deepen', '견준 결과로 가설이 맞는지 판단한다'],
  ['soc.inquiry.analyze', 'soc.inquiry.solve', 'deepen', '생활 문제도 원인을 따지고 시험해 확인한다'],

  ['soc.measure.scale', 'soc.measure.length', 'deepen', '아주 멀거나 작은 길이는 빛·전자로 잰다'],
  ['soc.measure.length', 'soc.measure.unit', 'deepen', '길이와 시간은 바탕으로 정한 기본량이다'],
  ['soc.measure.unit', 'soc.measure.estimate', 'need', '측정은 양을 수와 단위로 나타내는 일이다'],
  ['soc.measure.estimate', 'soc.measure.signal', 'deepen', '변화를 재고 분석하면 정보가 된다'],
  ['soc.measure.signal', 'soc.measure.sensor', 'need', '센서는 변화를 받아 전기 신호로 바꾼다'],

  ['soc.disease.what', 'soc.disease.route', 'need', '감염병은 병원체가 옮아가서 퍼진다'],
  ['soc.disease.route', 'soc.disease.spread', 'deepen', '옮겨 가는 길을 따라 여러 사람에게 퍼진다'],
  ['soc.disease.route', 'soc.disease.wash', 'need', '손에 묻어 옮는 길을 씻어서 끊는다'],
  ['soc.disease.route', 'soc.disease.cough', 'need', '침방울과 공기로 옮는 길을 줄인다'],
  ['soc.disease.wash', 'soc.disease.prevent', 'deepen', '손 씻기를 우리 반 예방 수칙으로 정한다'],
  ['soc.disease.cough', 'soc.disease.prevent', 'deepen', '기침 예절과 환기를 예방 수칙에 넣는다'],
  ['soc.disease.spread', 'soc.disease.outbreak', 'deepen', '감염병이 크게 퍼지면 사회 재난이 된다'],
  ['soc.disease.route', 'soc.disease.germ', 'deepen', '병원체를 세균과 바이러스로 나누어 본다'],
  ['soc.disease.germ', 'soc.disease.test', 'need', '진단은 병원체의 핵산이나 단백질을 찾는다'],
  ['soc.disease.test', 'soc.disease.trace', 'deepen', '진단 결과로 환자를 찾아 접촉자를 추적한다'],

  ['soc.climate.weather', 'soc.climate.normal', 'need', '평년값은 지난 30년 동안의 평균이다'],
  ['soc.climate.normal', 'soc.climate.change', 'need', '평년과 견주어야 기후가 달라졌는지 안다'],
  ['soc.climate.change', 'soc.climate.sealevel', 'deepen', '기온이 오르면 바닷물의 높이가 올라간다'],
  ['soc.climate.change', 'soc.climate.cause', 'deepen', '늘어난 온실가스가 평균 기온을 올린다'],
  ['soc.climate.cause', 'soc.climate.reduce', 'need', '원인인 온실가스를 덜 내보내야 한다'],
  ['soc.climate.change', 'soc.climate.adapt', 'deepen', '달라진 날씨의 피해에 미리 대비한다'],

  ['soc.resource.what', 'soc.resource.limit', 'need', '자원 가운데에는 쓰면 줄어드는 것이 있다'],
  ['soc.resource.limit', 'soc.resource.save', 'need', '끝이 있는 자원이라 아껴 오래 쓴다'],
  ['soc.resource.save', 'soc.resource.sort', 'deepen', '바르게 나누어 버려야 재활용할 수 있다'],
  ['soc.resource.save', 'soc.resource.efficient', 'deepen', '자원처럼 에너지도 아끼고 효율 있게 쓴다'],
  ['soc.resource.efficient', 'soc.resource.insulate', 'deepen', '열이 덜 새면 냉난방 에너지를 아낀다'],
  ['soc.resource.renew', 'soc.resource.local', 'need', '종류를 알아야 곳에 맞는 것을 고른다'],
  ['soc.resource.renew', 'soc.resource.sustain', 'deepen', '재생 에너지는 지속가능한 삶의 방안이다'],
  ['soc.resource.save', 'soc.resource.sustain', 'deepen', '자원을 아끼는 일이 지속가능한 삶이 된다'],

  ['soc.safety.disaster', 'soc.safety.damage', 'need', '재난의 갈래를 알고 원인과 피해를 살핀다'],
  ['soc.safety.damage', 'soc.safety.prepare', 'deepen', '분석한 결과로 위험한 곳을 미리 점검한다'],
  ['soc.safety.prepare', 'soc.safety.chemical', 'deepen', '화학 물질 유출에 맞게 대처한다'],
  ['soc.safety.prepare', 'soc.safety.quake', 'deepen', '지진에 맞게 대비하고 대처한다'],
  ['soc.safety.prepare', 'soc.safety.storm', 'deepen', '태풍과 호우에 맞게 대비하고 대처한다'],
  ['soc.safety.prepare', 'soc.safety.impact', 'deepen', '충돌 피해는 멈추는 시간을 늘려 줄인다'],
  ['soc.safety.impact', 'soc.safety.device', 'need', '안전 장치는 멈추는 시간을 늘려 힘을 줄인다'],

  ['soc.tech.forecast', 'soc.tech.solve', 'deepen', '내다본 문제를 과학으로 해결할 길을 찾는다'],
  ['soc.tech.solve', 'soc.tech.side', 'deepen', '해결에 쓴 기술이 새 문제를 만들기도 한다'],
  ['soc.tech.forecast', 'soc.tech.advanced', 'deepen', '첨단 기술이 미래 사회를 어떻게 바꿀지 본다'],
  ['soc.tech.civil', 'soc.tech.advanced', 'deepen', '문명을 바꾼 과학이 첨단 기술로 이어진다'],
  ['soc.tech.advanced', 'soc.tech.robot', 'deepen', '인공지능과 사물인터넷을 자세히 살핀다'],
  ['soc.tech.bigdata', 'soc.tech.bigrisk', 'need', '자료를 모아 쓰는 법을 알아야 문제가 보인다'],
  ['soc.tech.side', 'soc.tech.issue', 'deepen', '새 기술이 낳은 문제는 사회적 쟁점이 된다'],
  ['soc.tech.bigrisk', 'soc.tech.ethics', 'deepen', '개인 정보 같은 문제는 이용 윤리가 필요하다'],
  ['soc.tech.issue', 'soc.tech.ethics', 'deepen', '쟁점을 따질 때 윤리도 함께 지켜야 한다'],

  ['soc.career.inside', 'soc.career.element', 'need', '직업 속 과학을 찾아야 요소를 가려낸다'],
  ['soc.career.element', 'soc.career.method', 'deepen', '일할 때도 실험과 자료를 이용한다'],
  ['soc.career.inside', 'soc.career.change', 'deepen', '과학 기술에 따라 직업 속 일이 달라진다'],
  ['soc.career.element', 'soc.career.plan', 'deepen', '필요한 과학 요소로 나의 진로를 잇는다'],
  ['soc.career.change', 'soc.career.plan', 'deepen', '직업의 변화를 생각해 진로를 계획한다'],

  /* 사슬 사이에서 가져다 쓰는 것 */
  ['soc.inquiry.variable', 'soc.career.method', 'use', '일에서도 한 조건만 다르게 해 견준다'],
  ['soc.climate.cause', 'soc.resource.renew', 'use', '햇빛·바람 전기는 온실가스를 줄인다'],
  ['soc.disease.route', 'soc.disease.outbreak', 'use', '퍼지는 길을 끊어 확산을 막는다'],
  ['soc.tech.bigdata', 'soc.disease.trace', 'use', '많은 자료로 감염병의 퍼짐을 내다본다'],
  ['soc.inquiry.analyze', 'soc.safety.damage', 'use', '자료를 해석해 피해의 경향을 찾는다'],
];
