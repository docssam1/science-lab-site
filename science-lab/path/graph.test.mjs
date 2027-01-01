// node --test science-lab/path/graph.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from './graph.js';

test('단원 정보는 원고가 먼저, 없으면 준비 중 목록', () => {
  assert.equal(g.unitInfo('s61-u02').written, true);
  assert.equal(g.unitInfo('m31-u04').title, '운동과 에너지');
  assert.equal(g.nodeInfo('h-force').written, false, '고1 갈래는 원고 대신 소개만 있다');
  assert.equal(g.unitInfo('없는것'), null);
  for (const id of Object.keys(g.PLACE)) assert.ok(g.unitInfo(id), id);
});

test('학년 열', () => {
  assert.deepEqual(['s31-u01', 's62-u03', 'm11-u03', 'm32-u02', 'h-force', 'phy-u01', 'phy-basic'].map(g.column), [3, 6, 7, 9, 10, 11, 12]);
});

test('모든 목표에서 앞 단원이 빠짐없이, 앞 단원이 늘 먼저', () => {
  for (const s of g.STRANDS) {
    const { nodes } = g.strandGraph(s.id);
    const goals = [...nodes.filter(n => !n.ghost).map(n => n.id), ...(s.id === 'soc' ? [] : ['high'])];
    for (const goal of goals) {
      const path = g.pathTo(goal, s.id);
      const at = new Map(path.map((id, i) => [id, i]));
      assert.equal(at.size, path.length, goal);
      for (const t of g.goalTargets(goal, s.id)) assert.ok(at.has(t), `${goal}: 목표 ${t}`);
      for (const id of path) for (const e of g.edgesInto(id)) {
        assert.ok(at.has(e.from), `${goal}: ${id}의 앞 ${e.from}`);
        assert.ok(at.get(e.from) < at.get(id), `${goal}: ${e.from} 먼저`);
      }
    }
  }
});

test('물리 「운동과 에너지」까지의 길', () => {
  assert.deepEqual(g.pathTo('m31-u04', 'phy'), ['s31-u01', 's61-u02', 'm12-u01', 'm31-u04']);
  assert.ok(!g.ancestors('s32-u04').has('s41-u04'), '거꾸로 보는 이어짐은 앞 단원이 아니다');
});

test('차례는 배우는 때 순서', () => {
  assert.deepEqual(g.orderNodes(['m11-u03', 's52-u02', 's31-u02']), ['s31-u02', 's52-u02', 'm11-u03']);
});

test('수학 정도', () => {
  assert.equal(g.degree('m31-u04'), 3);
  assert.equal(g.degree('s61-u02'), 2);
  assert.equal(g.degree('s52-u02'), 1);
  assert.equal(g.degree('s31-u02'), 0);
});

test('수학 상태의 경계', () => {
  const ratio = g.mathById('ratio').order; // 초6 6.3
  assert.equal(g.mathStatus('ratio', null), null);
  assert.equal(g.mathStatus('ratio', ratio), 'ready');          // 딱 거기까지 = 배움
  assert.equal(g.mathStatus('decimal-div', ratio), 'ready');
  assert.equal(g.mathStatus('percent', ratio), 'soon');         // 같은 학년의 뒤
  assert.equal(g.mathStatus('power', ratio), 'first');          // 다음 학년
  assert.equal(g.mathStatus('ratio', g.mathById('mean').order), 'first'); // 초5까지 → 초6은 먼저
  assert.equal(g.mathStatus('ratio', String(ratio)), 'ready');
  assert.equal(g.unitMath('s61-u02', ratio).status, 'ready');   // 알면 쉬운 것은 막지 않는다
  assert.equal(g.unitMath('s52-u02', 3.5).status, null);
  assert.equal(g.unitMath('m31-u04', ratio).status, 'first');
});

test('날짜는 고른 요일에만, 시작 날부터', () => {
  const d = g.lessonDates('2027-01-01', [1, 3], 9); // 2027-01-01은 금요일
  assert.equal(d.length, 9);
  assert.equal(d[0], '2027-01-04');
  for (const x of d) assert.ok([1, 3].includes(g.weekday(x)), x);
  assert.deepEqual([...d].sort(), d);
  assert.equal(new Set(d).size, 9);
  assert.deepEqual(g.lessonDates('2027-01-01', [], 3), []);
  assert.deepEqual(g.lessonDates('', [1], 3), []);
});

test('설계: 차시 날 수, 징검다리, 끝낸 단원, 원고 없는 단원', () => {
  const base = { goal: 'h-force', strand: 'phy', days: [1, 3, 5], start: '2027-01-04', done: [] };
  const p = g.buildPlan(base);
  const row = id => p.rows.find(r => r.id === id);
  assert.equal(row('s61-u02').n, row('s61-u02').info.lessons.length * 2 + 1);
  assert.equal(row('m12-u01').n, row('m12-u01').info.lessons.length * 3 + 1);
  assert.equal(row('m31-u04').n, row('m31-u04').info.lessons.length * 3 + 1);
  assert.equal(row('h-force').n, 0);
  assert.deepEqual(row('h-force').dates, []);
  assert.equal(p.summary.math.length, 0);
  assert.ok(!p.units.includes('h-force'));
  assert.equal(p.summary.end, p.rows.flatMap(r => r.dates).at(-1));

  const q = g.buildPlan({ ...base, math: g.mathById('mean').order, done: ['s31-u01'] });
  assert.equal(q.rows.find(r => r.id === 's31-u01').n, 0);
  assert.ok(!q.units.includes('s31-u01'));
  assert.equal(q.summary.math.filter(x => x === 'ratio').length, 1, '징검다리는 한 번만');
  const i = q.rows.findIndex(r => r.type === 'math' && r.id === 'ratio');
  const j = q.rows.findIndex(r => r.id === 's61-u02');
  assert.ok(i < j, '징검다리는 단원 앞');
  assert.equal(q.rows[i].n, 1);
});

test('대회 목표는 영역의 단원을 모두 담는다', () => {
  const path = new Set(g.pathTo('chem-deep', 'chem'));
  for (const id of g.contestUnits('chem-deep')) assert.ok(path.has(id), id);
  assert.ok(path.has('m31-u01'));
});

const mech = (from, to) => ({ strand: 'phy', lane: 0, from, to });
const titles = c => g.courseUnits(c).map(id => g.nodeInfo(id).title);

test('설계서 8-1의 세 보기', () => {
  assert.deepEqual(titles(mech(6, 9)), ['물체의 운동', '힘의 작용', '운동과 에너지']);
  assert.deepEqual(titles(mech(7, 11)), ['힘의 작용', '운동과 에너지', '역학 시스템', '힘과 에너지']);
  assert.deepEqual(titles({ strand: 'chem', lane: null, from: 5, to: 8 }),
    ['용해와 용액', '혼합물의 분리', '산과 염기', '물질의 연소', '물질의 상태 변화', '기체의 성질', '물질의 특성', '물질의 구성']);
});

test('고를 수 있는 「무엇을」: 과목 전체와 파트, 과학과 사회는 통째로만', () => {
  const parts = g.courseParts();
  assert.equal(parts.filter(p => p.lane == null).length, 5);
  assert.equal(parts.filter(p => p.strand === 'soc').length, 1);
  assert.equal(parts.length, 5 + g.STRANDS.filter(s => s.id !== 'soc').reduce((n, s) => n + s.lanes.length, 0));
  assert.equal(parts.find(p => p.strand === 'phy' && p.lane === 0).label, '힘과 운동(역학)');
});

test('과정 이름', () => {
  assert.equal(g.courseName(mech(6, 9)), '물리 역학 · 초6~중3');
  assert.equal(g.courseName({ strand: 'chem', lane: null, from: 5, to: 8 }), '화학 전체 · 초5~중2');
  assert.equal(g.courseName({ strand: 'soc', lane: null, from: 7, to: 7 }), '과학과 사회 · 중1');
});

test('과목 전체는 학년 차례를 지키고 앞 단원이 먼저', () => {
  for (const s of g.STRANDS) {
    const ids = g.courseUnits({ strand: s.id, lane: null, from: 3, to: 11 });
    assert.equal(new Set(ids).size, ids.length);
    const cols = ids.map(g.column);
    assert.deepEqual(cols, [...cols].sort((a, b) => a - b), s.id);
    const at = new Map(ids.map((id, i) => [id, i]));
    for (const id of ids) for (const e of g.edgesInto(id)) if (at.has(e.from)) assert.ok(at.get(e.from) < at.get(id), `${e.from} → ${id}`);
  }
});

test('미리 알고 오기는 같은 파트의 앞 학년', () => {
  assert.deepEqual(g.courseBefore(mech(6, 9)), ['s31-u01']);
  assert.deepEqual(g.courseBefore(mech(3, 9)), []);
});

test('과정을 바꾸면 더해지는 것, 빠지는 것, 새 수학', () => {
  const d = g.courseDiff(mech(6, 9), mech(6, 11), []);
  assert.deepEqual(d.added, ['h-force', 'phy-u01']);
  assert.deepEqual(d.removed, []);
  assert.deepEqual(d.kept, ['s61-u02', 'm12-u01', 'm31-u04']);
  assert.deepEqual(d.math, ['root', 'quadratic']);
  const e = g.courseDiff(mech(6, 11), mech(7, 9), []);
  assert.deepEqual(e.removed, ['s61-u02', 'h-force', 'phy-u01']);
  assert.deepEqual(e.added, []);
  assert.deepEqual(g.courseDiff(mech(6, 9), mech(6, 11), ['phy-u01']).added, ['h-force'], '끝낸 단원은 더 하게 되는 단원이 아니다');
});

test('과정 설계: 고1 갈래는 그 차시만, 끝낸 단원과 뺀 단원은 날짜 없이', () => {
  const course = { ...mech(6, 11), skip: ['phy-u01'] };
  const p = g.buildPlan({ course, math: g.defaultMath(6), days: [1, 3], start: '2027-01-04', done: ['s61-u02'] });
  assert.deepEqual(p.rows.filter(r => r.type === 'unit').map(r => r.id), ['s61-u02', 'm12-u01', 'm31-u04', 'h-force', 'phy-u01']);
  const h = p.rows.find(r => r.id === 'h-force');
  assert.deepEqual(h.info.lessons.map(l => l.no), ['02', '03']);
  assert.equal(h.n, 2 * 3 + 1);
  assert.deepEqual(p.units, ['m12-u01', 'm31-u04', 'h-force']);
  assert.ok(p.rows.find(r => r.id === 'phy-u01').skipped);
  assert.ok(p.summary.math.includes('proportion'));
});

test('마디를 책의 단원과 차시로', () => {
  assert.deepEqual(g.bookUnits(['m31-u04', 'h-force', 'h-life']), [{ id: 'm31-u04', lessons: null }, { id: 'h1-u03', lessons: ['02', '03', '04'] }]);
});

test('수학 기본값과 두 학년 넘게 모자람', () => {
  assert.equal(g.defaultMath(3), 0);
  assert.equal(g.defaultMath(6), g.mathById('mean').order);
  assert.equal(g.defaultMath(11), g.mathById('trig').order);
  assert.ok(g.mathGap('phy-u01', g.defaultMath(6)), '중3 제곱근은 초5에서 멀다');
  assert.ok(!g.mathGap('m31-u04', g.defaultMath(7)));
  assert.ok(!g.mathGap('phy-u01', null));
});

test('예전에 저장한 설계를 과정으로 옮긴다', () => {
  const old = { math: 7.3, strand: 'phy', done: ['s31-u01'], plan: { goal: 'm31-u04', strand: 'phy', units: ['s61-u02'], math: [], grade: 6, days: [1, 3], start: '2027-01-04' } };
  const patch = g.migrateState(old);
  const c = g.currentCourse({ ...old, ...patch });
  assert.equal(g.courseName(c), '물리 역학 · 초6~중3');
  assert.deepEqual(c.days, [1, 3]);
  assert.equal(c.start, '2027-01-04');
  assert.equal(g.migrateState({ ...old, ...patch }), null, '한 번만');
  assert.deepEqual(g.migrateState({ plan: { goal: 'phy-basic', strand: 'phy' } }), { contest: 'phy-basic', courses: [] });
  assert.equal(g.migrateState({ plan: { goal: '없는것' } }), null);
  assert.equal(g.currentCourse({ courses: [{ what: ['x'] }, null] }), null);
});

test('책의 단원과 차시를 마디로', () => {
  assert.deepEqual(g.nodesOfBook([{ id: 'm31-u04', lessons: null }, { id: 'h1-u03', lessons: ['02', '03'] }]), ['m31-u04', 'h-force']);
  assert.ok(g.nodesOfBook([{ id: 'h1-u03', lessons: null }]).length > 1);
});
