// 교재 문항 색인(초등·중등·고등). 원고의 ix: [유형, 묻는 힘, 난이도, 범위]와 유형표에서 문제은행용 색인을 만든다.
export const SKILLS = { concept: '개념·용어', classify: '분류', observe: '관찰·추리', cause: '까닭', design: '실험 설계·변인', table: '표 해석', graph: '그래프 해석', figure: '그림·모형', calc: '계산', apply: '생활 적용', safety: '안전' };
export const LEVELS = ['', '확인', '기본', '실력', '심화', '도전'];
export const SCOPES = ['core', 'plus', 'high'];
const form = it => it.rubric ? 'essay' : it.choices ? (it.bogi ? 'bogi' : Array.isArray(it.a) ? 'multi' : 'choice') : it.bogi ? 'bogi' : it.draw ? 'draw' : /^[-−\d.,: ]+\s*([a-zA-Z°%㎏/·^{}0-9가-힣]*)$/.test(String(it.a)) ? 'number' : 'short';
export function indexOf(unitId, book) {
  const rows = [];
  const add = (place, lesson, list) => list.forEach((it, i) => {
    const [topic, skill, level, scope = 'core'] = it.ix || [];
    const t = book.topics?.find(x => x.id === topic);
    rows.push({ id: `${unitId}-${lesson}-${place}${String(i + 1).padStart(2, '0')}`, unit: unitId, sem: book.sem, title: book.title, lesson, strand: book.strand, topic, topicName: t?.name, std: t?.std, skill, form: form(it), level, scope, hasFig: !!it.fig, hasTable: !!it.table, ...(place === 'M' && { exam: 'mock' }) });
  });
  // 초등(stage 없음): 꼭지마다 C 개념 다지기 · E 서술형 · R 융합 읽기
  if (!book.stage) {
    book.lessons.forEach(L => { const l = 'L' + Number(L.no); add('C', l, L.check.flatMap(p => p.items)); add('E', l, L.essay.flatMap(p => p.items)); add('R', l, L.steam.items); });
    return rows;
  }
  const quick = L => L.concept.flatMap(p => p.blocks.filter(b => b.quick).flatMap(b => b.quick)).map(it => ({ ...it, ix: [it.t, 'concept', 1] }));
  book.lessons.forEach(L => { const l = 'L' + Number(L.no); add('C', l, quick(L)); add('T', l, L.types.flatMap(t => t.tries)); add('Q', l, L.inquiry.flatMap(q => q.items)); add('N', l, L.drill); add('D', l, L.deep); });
  if (book.step) add('H', 'S', book.step.items);
  add('R', 'S', book.steam.items); add('E', 'S', book.exam); add('X', 'S', book.top);
  if (book.mock) add('M', 'S', book.mock.items); // 수능형
  return rows;
}
