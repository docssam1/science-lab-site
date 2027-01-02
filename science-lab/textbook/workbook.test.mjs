// 실험노트 자료 검사: node --test science-lab/textbook/workbook.test.mjs  (지면은 tools/textbook-check/workbook.mjs)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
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
  assert.match(css, /\.wb-lines > i \{[^}]*height: var\(--line\)/);
  assert.match(css, /\.wb-table td \{[^}]*height: var\(--line\)/);
  assert.doesNotMatch(css, /8\.6mm/);
});

// 지면: 글꼴 세 벌이 저장소에 있고, 만든 쪽에 STEP 1~4·독쌤이 제자리에 있다(검사 도구가 잰다).
test('노트 글꼴 파일과 라이선스가 있다', () => {
  for (const f of ['jua/jua-korean-400-normal.woff2', 'jua/jua-latin-400-normal.woff2', 'jua/OFL.txt', 'gf-sans/gf-sans-medium.woff2'])
    assert.ok(fs.existsSync(new URL(`../assets/fonts/${f}`, import.meta.url)), f);
});
const hasBrowser = ['playwright', '/opt/node22/lib/node_modules/playwright'].some(m => { try { createRequire(import.meta.url).resolve(m); return true; } catch { return false; } });
for (const unit of ['s41-u01', 's62-u03']) test(`${unit} 쪽을 만들면 STEP 이름표 네 개와 독쌤이 있고 넘침이 없다`, { skip: !hasBrowser, timeout: 240000 }, () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'wb-'));
  try { execFileSync(process.execPath, [fileURLToPath(new URL('../tools/textbook-check/workbook.mjs', import.meta.url)), unit, out, 'student'], { stdio: 'pipe' }); }
  catch (e) { assert.fail(String(e.stdout) + String(e.stderr)); }
  finally { fs.rmSync(out, { recursive: true, force: true }); }
});
test('수와 단위 사이는 줄이 갈리지 않는다', () => {
  const js = fs.readFileSync(new URL('workbook.js', import.meta.url), 'utf8');
  const esc = new Function(`${js.match(/const UNIT = .+;/)[0]}\n${js.match(/const esc = .+;/)[0]}\nreturn esc;`)();
  assert.equal(esc('10 cm쯤 · 100 mL씩 · 30 ℃ <b>'), '10\u00a0cm쯤 · 100\u00a0mL씩 · 30\u00a0℃ &lt;b&gt;');
  assert.equal(esc('2개 · 3 more · 1 mirror'), '2개 · 3 more · 1 mirror');
});
test('둘째 물음부터 번호가 윗줄에서 떨어진다', () => assert.match(fs.readFileSync(new URL('workbook.css', import.meta.url), 'utf8'), /\.wb-qa \+ \.wb-qa > \.wb-q \{ margin-top: 2\.7mm; \}/));
// 탐구 뒤에 덧붙는 「한 걸음 더」: 번호 ①~④, STEP 배지·「궁금한 점」·예시 답 없음
test('덧붙는 「한 걸음 더」 쪽의 짜임', () => {
  const js = fs.readFileSync(new URL('workbook.js', import.meta.url), 'utf8');
  const page = js.slice(js.indexOf('function morePage'), js.indexOf('function evenUp'));
  for (const t of ['한 걸음 더', '하나만 바꿔서 다시 해 봐요', '바꿔 보고 싶은 것', '나의 예상', '해 본 모습', '그림이나 사진으로 남겨요', '알게 된 점', '한 가지만 바꾸고, 나머지는 똑같이 해요.', "doc('B4-encourage'"]) assert.ok(page.includes(t), t);
  assert.doesNotMatch(page, /궁금한 점|step\(|ans\(/);
});
// 만들기 뒤에 덧붙는 「완성한 모습」: 머리·번호 ①~③·줄 수·독쌤 말, 예시 답·STEP 배지 없음
test('덧붙는 「완성한 모습」 쪽의 짜임', () => {
  const js = fs.readFileSync(new URL('workbook.js', import.meta.url), 'utf8');
  const page = js.slice(js.indexOf('function donePage'), js.indexOf('function tallMake'));
  for (const t of ['완성한 모습', '사진을 붙이거나 그림으로 남겨요', "num(['완성한 모습'], 1)", "write('잘된 점', 2, 2)", "write('아쉬운 점과 다음에 고칠 곳', 3, 3)", '끝까지 만들었어요! 완성한 모습을 남겨요.', "doc('B3-praise'"]) assert.ok(page.includes(t), t);
  assert.doesNotMatch(page, /궁금한 점|step\(|ans\(/);
  assert.match(js, /if \(\$root\.children\.length % 2 === 0\) donePage\(badge\('만들기'\)/);
});
