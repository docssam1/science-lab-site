// 실험노트 자료 검사: node --test science-lab/textbook/workbook.test.mjs  (지면은 tools/textbook-check/workbook.mjs)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const dir = new URL('../data/workbook/', import.meta.url);
for (const f of fs.readdirSync(dir).filter(f => /^s[0-9]+-u[0-9]+\.js$/.test(f))) {
  const id = f.slice(0, -3), { workbook: W } = await import(new URL(f, dir)), { book } = await import(new URL(`../data/textbook/${f}`, import.meta.url));
  const bookLabs = book.lessons.flatMap(l => l.concept.flatMap(c => c.blocks.filter(b => b.lab).map(b => b.lab.title)));
  test(`${id} 교재의 탐구가 차례대로 모두 있다`, () => { assert.equal(W.unit, id); assert.deepEqual(W.labs.map(l => l.lab), bookLabs); });
  test(`${id} 탐구마다 적는 칸이 갖춰져 있다`, () => {
    for (const L of W.labs) {
      assert.ok(L.short && L.tip && L.kit?.length, L.lab);
      assert.ok(L.predict?.q && L.predict?.a, L.lab);
      assert.ok(L.table?.head?.length >= 2 && L.table?.rows?.length, L.lab);
      for (const r of L.table.rows) assert.equal(r.length, L.table.head.length, `${L.lab} 표 칸 수: ${r[0]}`);
      // 첫 칸은 그대로 찍히므로 답('?…')을 두면 학생용에 보인다. 예상 답의 「예)」는 틀이 붙인다.
      for (const r of L.table.rows) assert.ok(!String(r[0]).startsWith('?'), `${L.lab} 첫 칸에 답: ${r[0]}`);
      assert.doesNotMatch(L.predict.a, /^예\)/, L.lab);
      assert.ok(L.ask?.length >= 1 && L.ask.every(([q, a]) => q && a), L.lab);
      assert.match(L.learn, /\{\{.+?\}\}/, L.lab);
    }
  });
  test(`${id} 쓰는 법 쪽과 나의 탐구`, () => {
    assert.equal(W.guide.good.length, 3); assert.ok(W.guide.safety.length >= 3);
    assert.ok(W.own.ideas.length >= 3); const E = W.own.example; assert.ok(E.motive && E.question && E.predict); assert.equal(E.vars.length, 3);
  });
  test(`${id} 만든 사람의 말이 없다`, () => assert.doesNotMatch(JSON.stringify(W), /모형 값|모형 그림|가상|나만의|실제와 다를 수|안쌤|줄기과학/));
}

// 칸 크기 규칙(실제 높이는 tools/textbook-check/workbook.mjs가 잰다)
test('쓰는 줄·표 칸은 3·4학년 11mm, 5·6학년 10mm이고 줄여도 10mm', () => {
  const js = fs.readFileSync(new URL('workbook.js', import.meta.url), 'utf8'), css = fs.readFileSync(new URL('workbook.css', import.meta.url), 'utf8');
  assert.match(js, /const LINE_MIN = 10;/);
  const rule = js.match(/const LINE = (.+);/)[1], line = unit => new Function('unit', 'LINE_MIN', `return ${rule}`)(unit, 10);
  assert.deepEqual(['s31-u01', 's42-u04', 's51-u01', 's62-u04'].map(line), [11, 11, 10, 10]);
  assert.match(css, /\.wb-lines > i, \.wb-memo > i \{[^}]*height: var\(--line\)/);
  assert.match(css, /\.wb-table tbody td \{ height: var\(--line\)/);
  assert.doesNotMatch(css, /8\.6mm/);
});
