// 중등 교재 자료 검사: node --test science-lab/textbook/middle.test.mjs   (한 단원만: UNIT=m12-u01 node --test …)
import { local } from '../tools/assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { indexOf, SKILLS, SCOPES } from './ix.mjs';
const dir = new URL('../data/textbook/', import.meta.url);
const units = fs.readdirSync(dir).filter(f => /^((m\d|h)\d|phy|chem|bio|earth)-u\d\d\.js$/.test(f)).map(f => f.slice(0, -3)).filter(id => !process.env.UNIT || process.env.UNIT.split(',').includes(id));
for (const id of units) {
  if (!fs.existsSync(new URL(id + '.figures.js', dir))) { test(`${id} 그림 파일이 있다`, () => assert.fail(id + '.figures.js 없음')); continue; }
  const { book } = await import(new URL(id + '.js', dir));
  const { FIG } = await import(new URL(id + '.figures.js', dir));
  // 수능형 문항(<단원>.mock.js)이 있으면 함께 검사한다. 난이도 비율 검사에서는 뺀다.
  const mock = fs.existsSync(new URL(id + '.mock.js', dir)) ? await import(new URL(id + '.mock.js', dir)) : null;
  if (mock) { book.mock = mock.MOCK; Object.assign(FIG, mock.FIG); }
  const rows = indexOf(id, book), text = JSON.stringify(book);
  if (mock) test(`${id} 수능형: 표시 말 · 보기 5개 · 정답 하나 · 해설 · 정답 자리`, () => {
    const M = book.mock, n = [0, 0, 0, 0, 0];
    assert.ok(['수능형'].includes(M.label)); assert.ok(M.note && M.toc && M.items.length >= 6);
    for (const it of M.items) { assert.equal(it.choices?.length, 5, it.q); assert.equal(new Set(it.choices).size, 5, it.q); assert.ok(Number.isInteger(it.a) && it.a >= 0 && it.a < 5, it.q); assert.ok(it.why, it.q); assert.ok(it.fig || it.table || it.bogi, '자료나 보기가 있어야 한다 ' + it.q); n[it.a]++; }
    assert.ok(Math.max(...n) <= Math.ceil(M.items.length * 0.3), '정답 자리 ' + n);
  });
  const items = [...book.lessons.flatMap(L => [...L.types.flatMap(t => t.tries), ...L.inquiry.flatMap(q => q.items), ...L.drill, ...L.deep]), ...(book.step?.items || []), ...book.steam.items, ...book.exam, ...book.top, ...(book.mock?.items || [])];
  test(`${id} 모든 문항에 정답·해설(또는 채점 요소)이 있다`, () => {
    for (const it of items) { assert.ok((it.a !== undefined && it.a !== '') || it.parts?.every(p => p[2]), it.q); assert.ok(it.rubric?.length || it.why, it.q); }
    for (const L of book.lessons) for (const b of L.concept.flatMap(p => p.blocks)) if (b.quick) for (const it of b.quick) { assert.ok(it.a !== undefined && it.a !== '', it.q); const n = (it.q.match(/\(\?\)/g) || []).length; if (n) assert.equal([].concat(it.a).length, n, it.q); }
  });
  test(`${id} 색인: 유형표에 있는 유형 · 묻는 힘 · 난이도 1~5 · 범위`, () => {
    assert.ok(book.topics.length >= (book.short ? 3 : 10), '유형 수 ' + book.topics.length);
    for (const t of book.topics) assert.ok(book.standards.some(s => s.code === t.std), t.id + ' 성취기준');
    for (const r of rows) { assert.ok(r.topicName, r.id + ' 유형 ' + r.topic); assert.ok(SKILLS[r.skill], r.id + ' ' + r.skill); assert.ok(r.level >= 1 && r.level <= 5, r.id); assert.ok(SCOPES.includes(r.scope), r.id); }
    for (const t of book.topics) { const l = rows.filter(r => r.topic === t.id && !/-C\d/.test(r.id)); assert.ok(l.length >= 2, `${t.id} ${t.name} 문항 ${l.length}`); assert.ok(new Set(l.map(r => r.level)).size >= 2, `${t.id} 난이도가 한 가지뿐`); }
    assert.ok(rows.filter(r => /-L\d+-|-E\d|-X\d/.test(r.id)).every(r => r.scope !== 'high'), '고등 연결 문항은 「고등으로 한 걸음」에만 둔다');
  });
  test(`${id} 난이도 비율이 설계 범위 안에 있다`, () => {
    if (book.short) return; // 짧은 단원(사회 영역)은 비율을 보지 않는다
    const n = rows.filter(r => r.scope !== 'high' && !/-C\d/.test(r.id) && r.exam !== 'mock'), p = k => 100 * n.filter(r => k.includes(r.level)).length / n.length;
    assert.ok(p([1, 2]) >= 35 && p([1, 2]) <= 55, '확인·기본 ' + p([1, 2]).toFixed()); assert.ok(p([3]) >= 25 && p([3]) <= 42, '실력 ' + p([3]).toFixed()); assert.ok(p([4]) >= 10 && p([4]) <= 24, '심화 ' + p([4]).toFixed()); assert.ok(p([5]) >= 2 && p([5]) <= 8, '도전 ' + p([5]).toFixed());
  });
  test(`${id} 객관식은 보기 5개, 정답 자리가 몰리지 않는다`, () => {
    const c = items.filter(i => i.choices), n = [0, 0, 0, 0, 0];
    for (const it of c) { assert.equal(it.choices.length, 5, it.q); assert.equal(new Set(it.choices).size, 5, it.q); [].concat(it.a).forEach(a => { assert.ok(a >= 0 && a < 5, it.q); n[a]++; }); if (it.bogi) for (const ch of it.choices.join('').match(/[ㄱ-ㅁ]/g) || []) assert.ok('ㄱㄴㄷㄹㅁ'.indexOf(ch) < it.bogi.length, it.q); }
    for (const it of c) { const k = it.choices.map(x => String(x).replace(/[\s,]/g, '')); if (k.every(x => /^[ㄱ-ㅎ]+$/.test(x))) assert.deepEqual(k, [...k].sort((x, y) => x.length - y.length || (x < y ? -1 : 1)), '〈보기〉 답 순서(짧은 것부터 가나다) ' + it.q); }
    assert.ok(Math.min(...n) >= c.length * 0.1 && Math.max(...n) <= c.length * 0.32, '정답 자리 ' + n);
  });
  test(`${id} 그림이 모두 있고 쓰면 안 되는 말이 없다`, () => {
    for (const f of [...text.matchAll(/"(?:fig|resultFig|figBelow)":"(\w+)"/g)].map(m => m[1])) { assert.ok(FIG[f], f); assert.match(FIG[f](), /^<svg[\s\S]+<\/svg>$/); assert.doesNotMatch(FIG[f](), /NaN|undefined/, f); }
    const all = text + Object.values(FIG).map(f => f()).join('');
    assert.doesNotMatch(all, /안쌤|줄기과학|오투|하이탑|한끝|우공비/); assert.doesNotMatch(all, /모형 값|모형 그림|가상|나만의|실제와 다를 수/);
    assert.ok(fs.existsSync(local(book.photo.src, new URL('../v2/', import.meta.url))), '여는 그림');
  });
}
