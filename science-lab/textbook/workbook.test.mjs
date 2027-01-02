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

// ── 중·고등: 자료 파일 없이 교재의 탐구(inquiry)로 짠다(workbook-middle.js)
const middle = fs.readdirSync(new URL('../data/textbook/', import.meta.url)).filter(f => /^(m\d+|h\d|phy|chem|bio|earth)-u\d+\.js$/.test(f)).map(f => f.slice(0, -3)).sort();
const source = new Map(await Promise.all(middle.map(async id => [id, (await import(new URL(`../data/textbook/${id}.js`, import.meta.url))).book])));
const { splitKit, subject, givenCell, TIPS, TIP_SET } = await import('./workbook-middle.js');
const { NOTES, COVERS } = await import('../data/workbook/middle-notes.js');

// ── 빈칸 문장: 초등은 labs[].ask의 셋째 원소, 중학교는 data/workbook/cloze/<단원>.js
const clozeDir = new URL('cloze/', dir);
const clozeOf = new Map(await Promise.all(fs.readdirSync(clozeDir).map(async f => [f.slice(0, -3), (await import(new URL(f, clozeDir))).cloze])));
const holes = s => [...s.matchAll(/\{\{(.+?)\}\}/g)].map(m => m[1]);
// 교재 표기를 벗긴 글(띄어쓰기 뺌)
const bare = s => String(s).replace(/\*\*|==/g, '').replace(/\[\[(.+?)\/(.+?)\]\]/g, '$1$2').replace(/[_^]\{(.+?)\}/g, '$1').replace(/\s/g, '');
function checkCloze(id, sentences, student, teacher) {
  assert.equal(student.length, sentences.length, `${id} 학생용 빈칸 문장 수`);
  assert.equal(teacher.length, sentences.length, `${id} 교사용 빈칸 문장 수`);
  sentences.forEach((s, i) => {
    assert.deepEqual(student[i].blanks, holes(s).map(() => ''), `${id} 학생용 빈칸: ${s}`);
    assert.equal(student[i].text, bare(s.replace(/\{\{.+?\}\}/g, '')), `${id} 학생용에 답: ${s}`);
    assert.deepEqual(teacher[i].blanks, holes(s).map(bare), `${id} 교사용 답: ${s}`);
    assert.equal(teacher[i].text, bare(s.replace(/\{\{(.+?)\}\}/g, '$1')), `${id} 교사용 문장: ${s}`);
  });
}
const elementary = fs.readdirSync(dir).filter(f => /^s[0-9]+-u[0-9]+\.js$/.test(f)).map(f => f.slice(0, -3)).sort();
const elAsks = new Map(await Promise.all(elementary.map(async id => [id, (await import(new URL(`${id}.js`, dir))).workbook.labs.flatMap(L => L.ask)])));

test('초등 빈칸 문장: 빈칸 1~3개, 마침표, 물음표 없음', () => {
  let n = 0;
  for (const [id, asks] of elAsks) for (const [q, , z] of asks) {
    if (z == null) continue;
    n++;
    const b = holes(z), where = `${id} ${q}`;
    assert.ok(b.length >= 1 && b.length <= 3, `${where} 빈칸 ${b.length}개`);
    for (const x of b) assert.ok([...x].length <= 8, `${where} 빈칸이 김 ${x}`);
    assert.ok(/[.!]$/.test(z.trim()) && !z.includes('?') && !/\}\}\s*\{\{/.test(z), `${where} ${z}`);
  }
  assert.equal(n, 259);
});
test('중·고등 빈칸 문장: 교재와 길이가 같고, read는 빈칸을 벗기면 교재 문장(고등은 결론을 줄에 쓴다)', async () => {
  const ids = [...clozeOf.keys()].sort();
  assert.equal(ids.length, 42);
  for (const id of ids) {
    const { book } = await import(new URL(`../data/textbook/${id}.js`, import.meta.url));
    const list = book.lessons.flatMap(l => l.inquiry || []), cloze = clozeOf.get(id);
    assert.deepEqual(Object.keys(cloze).map(Number), list.map((_, i) => i + 1), `${id} 탐구 차례`);
    list.forEach((Q, i) => {
      const z = cloze[i + 1], where = `${id}-${i + 1}`, read = [].concat(Q.read || []);
      const check = (s, max) => {
        const b = holes(s);
        assert.ok(b.length >= 1 && b.length <= max, `${where} 빈칸 ${b.length}개: ${s}`);
        for (const x of b) assert.ok([...x].length <= 10 && !/[_^{}]/.test(x), `${where} 빈칸 ${x}`);
        assert.doesNotMatch(s, /\}\}\s*\{\{/, where);
      };
      assert.equal(z.read.length, read.length, `${where} read 길이`);
      assert.equal(z.items.length, Q.items.length, `${where} items 길이`);
      z.read.forEach((s, k) => { if (s == null) return; assert.equal(s.replace(/\{\{(.+?)\}\}/g, '$1'), read[k], `${where} read ${k + 1}`); check(s, 4); });
      z.items.forEach(s => { if (s != null) check(s, 4); });
      if (/^m/.test(id)) check(z.concl, 2); else assert.equal(z.concl, undefined, `${where} 고등은 결론을 줄에 쓴다`);
    });
  }
});
test('실험노트의 표 칸은 가로·세로 가운데', () => {
  const css = fs.readFileSync(new URL('workbook.css', import.meta.url), 'utf8');
  assert.match(css, /\.wb-page table th, \.wb-page table td \{ text-align: center; vertical-align: middle; \}/);
  assert.doesNotMatch(css, /(td|th)[^{}]*\{[^}]*text-align: left/);
});

test('중·고등 42단원 탐구 166개', () => {
  assert.equal(middle.length, 42);
  assert.equal(middle.reduce((s, id) => s + source.get(id).lessons.reduce((n, l) => n + (l.inquiry?.length || 0), 0), 0), 166);
});
test('중·고등 실험노트의 준비물·주어진 칸·과목 이름', () => {
  assert.deepEqual(splitKit('용수철저울 2개, 자(30 cm, 1 m), 실'), ['용수철저울 2개', '자(30 cm, 1 m)', '실']);
  assert.deepEqual(splitKit(['A, B 용액', '비커']), ['A, B 용액', '비커']);
  assert.ok(givenCell(undefined, 0, 0) && !givenCell(undefined, 0, 1) && givenCell('all', 2, 3));
  assert.ok(givenCell({ cols: [2] }, 5, 2) && !givenCell({ cols: [2] }, 5, 1) && givenCell({ rows: [1] }, 1, 3) && !givenCell({ rows: [1] }, 0, 3));
  assert.equal(subject('m12-u01', { sem: '1-2' }), '중학교 과학 1-2');
  assert.equal(subject('h1-u03', { sem: '통합과학1' }), '통합과학1');
});
test('중·고등 갈래 표(NOTES)가 탐구 166개를 빠짐없이 갖는다', () => {
  assert.deepEqual(Object.keys(NOTES).sort(), middle);
  for (const id of middle) {
    const list = source.get(id).lessons.flatMap(l => l.inquiry || []);
    assert.deepEqual(Object.keys(NOTES[id]).map(Number), list.map((_, i) => i + 1), `${id} 탐구 차례`);
    list.forEach((Q, i) => {
      const e = NOTES[id][i + 1], where = `${id}-${i + 1}`;
      assert.ok(['exp', 'obs', 'data', 'talk'].includes(e.kind), where);
      assert.deepEqual(Object.keys(e).filter(k => !['kind', 'given', 'graph', 'show', 'table'].includes(k)), [], where);
      if (e.graph !== undefined) assert.equal(e.graph, true, where);
      if (e.show !== undefined) { assert.equal(e.show, true, where); assert.ok(Q.resultFig, `${where} 결과 그림이 없는데 show`); }
      if (e.table !== undefined) {
        assert.ok(!Q.table, `${where} 교재에 표가 있는데 table`);
        assert.equal(e.given, 'all', `${where} table은 given: 'all'`);
        assert.ok(e.table.head.length >= 2 && e.table.rows.length, `${where} table`);
        for (const r of e.table.rows) assert.equal(r.length, e.table.head.length, `${where} 표 칸 수: ${r[0]}`);
      }
      if (e.given === undefined) return;
      const data = Q.table || e.table;
      assert.ok(data, `${where} 표가 없는데 given`);
      if (e.given === 'all') return;
      const keys = Object.keys(e.given);
      assert.ok(keys.length === 1 && ['cols', 'rows'].includes(keys[0]), where);
      const max = keys[0] === 'cols' ? data.head.length : data.rows.length;
      for (const n of e.given[keys[0]]) assert.ok(Number.isInteger(n) && n >= (keys[0] === 'cols' ? 1 : 0) && n < max, `${where} 범위 ${n}`);
    });
  }
  for (const [kind, set] of Object.entries(TIP_SET)) for (const n of set) {
    assert.ok(TIPS[n], kind);
    if (kind !== 'exp') assert.ok(!/조건|같은 실험을 세 번/.test(TIPS[n]), `${kind} ${TIPS[n]}`);
  }
});
test('중·고등 표지: 단원마다 독쌤 말, 그림은 교재 자산과 교재의 글', async () => {
  const { local, ASSET_URL } = await import('../tools/assets.mjs');
  assert.deepEqual(Object.keys(COVERS).sort(), middle);
  assert.equal(new Set(Object.values(COVERS).map(c => c.say)).size, 42);
  for (const id of middle) {
    const c = COVERS[id];
    assert.ok(c.say, id);
    if (!c.img) continue;
    const file = local(`${ASSET_URL}textbook/${id}/${c.img}.webp`);
    assert.ok(fs.existsSync(file), `${id} ${file}`);
    assert.ok(c.alt, `${id} alt`);
    const data = fs.readFileSync(new URL(`../data/textbook/${id}.js`, import.meta.url), 'utf8');
    assert.ok(data.includes(c.alt), `${id} alt가 교재 글이 아님: ${c.alt}`);
  }
});
test('중·고등은 쓰는 줄·표 칸이 9mm', () => {
  const js = fs.readFileSync(new URL('workbook.js', import.meta.url), 'utf8');
  assert.match(js, /const line = MID \? 9 : LINE, lineMin = MID \? 9 : LINE_MIN;/);
});

test('중·고등 42단원: 탐구가 모두 있고, 답은 교사용에만, 3D QR은 실험이 있는 탐구에만', { skip: !hasBrowser, timeout: 900000 }, async () => {
  const { serveAssets } = await import('../tools/assets.mjs');
  const { PLAN } = await import('../study/labs/plan.js');
  const require = createRequire(import.meta.url);
  let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
  const http = await import('node:http');
  const site = fileURLToPath(new URL('../../', import.meta.url));
  const type = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
  const server = http.createServer((q, r) => { const f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(site) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  await new Promise(ok => server.on('listening', ok));
  const browser = await pw.chromium.launch();
  const plain = s => String(s).replace(/\*\*|==/g, '').replace(/\[\[(.+?)\/(.+?)\]\]/g, '$1$2').replace(/[_^]\{(.+?)\}/g, '$1').replace(/\{\{(.+?)\}\}/g, '$1').replace(/\s/g, '');
  try {
    for (const id of middle) {
      const list = source.get(id).lessons.flatMap(l => l.inquiry || []), got = {};
      for (const mode of ['student', 'teacher']) {
        const page = await browser.newPage(); await serveAssets(page);
        await page.goto(`http://localhost:${server.address().port}/science-lab/textbook/workbook.html?unit=${id}&mode=${mode}`);
        await page.waitForFunction(() => window.__tb?.ready, null, { timeout: 60000 });
        await page.waitForFunction(() => [...document.querySelectorAll('.wb-cover img')].every(i => i.complete), null, { timeout: 60000 });
        got[mode] = await page.evaluate(() => {
          const t = document.getElementById('tb'), labs = new Map();
          for (const pg of t.querySelectorAll('.wbm-inq')) {
            const no = pg.querySelector('.tb-crumb .wb-badge b').textContent, L = labs.get(no) || { qr: false, cells: [] };
            L.qr ||= !!pg.querySelector('.wb-qr');
            L.cells.push(...[...pg.querySelectorAll('.wbm-table td')].map(e => ({ text: e.textContent, given: e.classList.contains('wbm-g') })));
            L.graph = (L.graph || 0) + pg.querySelectorAll('.wbm-graph').length;
            L.src = (L.src || 0) + pg.querySelectorAll('.wbm-src figure > svg').length;
            L.vars = (L.vars || 0) + pg.querySelectorAll('.wbm-vars').length;
            L.check = pg.querySelector('.wb-check b')?.textContent || L.check;
            labs.set(no, L);
          }
          const cover = t.querySelector('.wb-cover');
          const cz = [...t.querySelectorAll('.wb-cz')].map(e => ({ text: e.textContent.replace(/\s/g, ''), blanks: [...e.querySelectorAll('.wb-blank')].map(b => b.textContent.replace(/\s/g, '')) }));
          return { cz, pages: t.querySelectorAll('.tb-page').length, say: cover.querySelector('.wb-talk p').textContent, lead: [...cover.querySelectorAll('.wb-lead span')].map(e => e.textContent), photo: [...cover.querySelectorAll('.wb-photo img')].map(e => [e.getAttribute('src').split('/').slice(-2).join('/'), e.naturalWidth > 0]), labs: [...labs.values()], rows: t.querySelectorAll('.wb-toc li').length, text: t.textContent.replace(/\s/g, ''), answers: t.querySelectorAll('.wbm-a,.wbm-ex:not(.wbm-src),.wb-a,.wbm-rub,.wbm-cz-red').length };
        });
        await page.close();
      }
      const { student, teacher } = got;
      assert.equal(student.labs.length, list.length, `${id} 탐구 수`);
      assert.equal(student.rows, list.length + 1, `${id} 차례 줄 수`);
      assert.deepEqual(student.labs.map((L, i) => (L.qr ? i + 1 : 0)).filter(Boolean), PLAN[id] || [], `${id} QR`);
      assert.equal(student.answers, 0, `${id} 학생용에 답 칸`);
      assert.equal(student.pages, teacher.pages, `${id} 쪽 수`);
      // 빈칸 문장: 학생용은 빈칸이 비고, 교사용은 빈칸에 답. 고등은 결과 해석과 짧은 물음만 빈칸(결론은 줄).
      const cloze = clozeOf.get(id);
      const sentences = cloze ? list.flatMap((_, i) => { const z = cloze[i + 1]; return [...z.read, ...z.items, z.concl].filter(Boolean); }) : [];
      checkCloze(id, sentences, student.cz, teacher.cz);
      assert.equal(student.say, COVERS[id].say);
      assert.deepEqual(student.lead, ['Predict.', 'Test.', 'Explain.']);
      assert.deepEqual(student.photo, [[`${id}/${COVERS[id].img || 'open'}.webp`, true]], `${id} 표지 그림`);
      // 교재가 학생에게 보이는 글(물음·과정 등)에 같은 말이 있으면 견주지 않는다.
      const shown = plain(JSON.stringify(list.map(q => [q.title, q.goal, q.kit, q.safe, q.steps, q.cap, NOTES[id][list.indexOf(q) + 1].table, q.table?.head, q.table?.rows.map(r => r[0]), q.table?.rows.map((r, ri) => r.filter((_, ci) => givenCell(NOTES[id][list.indexOf(q) + 1].given, ri, ci))), q.items.map(i => [i.q, i.choices, i.table, i.parts?.map(p => p[0])])])));
      list.forEach((Q, i) => {
        const note = NOTES[id][i + 1], S = student.labs[i], rows = (Q.table || note.table)?.rows || [];
        const cells = rows.flatMap(r => r.slice(1));
        assert.deepEqual([S.src, teacher.labs[i].src], [note.show ? 1 : 0, 0], `${id} 학생용 자료 그림 ${Q.title}`);
        assert.deepEqual(teacher.labs[i].cells.map(c => plain(c.text)), cells.map(plain), `${id} 교사용 표 ${Q.title}`);
        const given = rows.flatMap((r, ri) => r.slice(1).map((c, ci) => (givenCell(note.given, ri, ci + 1) ? plain(c) : null)));
        assert.deepEqual(S.cells.map(c => (c.given ? plain(c.text) : null)), given, `${id} 학생용에 찍은 칸 ${Q.title}`);
        assert.ok(S.cells.every(c => c.given || c.text === ''), `${id} 학생용 빈칸에 값 ${Q.title}`);
        assert.equal(S.graph, note.graph ? 1 : 0, `${id} 그래프 칸 ${Q.title}`);
        assert.equal(S.vars, note.kind === 'exp' ? 1 : 0, `${id} 변인 정리 ${Q.title}`);
        assert.equal(S.check, note.kind === 'exp' ? '내 가설과 결과는' : '내 처음 생각과 결과는', `${id} ${Q.title}`);
        // 빈칸 문장인 물음은 교사용에도 답·까닭을 따로 찍지 않는다(빈칸 안의 답만).
        const filled = cloze?.[i + 1].items || [];
        const secret = [...[].concat(Q.read || []), ...[].concat(Q.result || []), ...Q.items.filter((_, j) => !filled[j]).flatMap(it => [it.why, it.choices ? null : it.a, ...(it.parts || []).map(p => p[2])])].filter(s => typeof s === 'string' && s);
        for (const s of secret) {
          assert.ok(teacher.text.includes(plain(s)), `${id} 교사용에 없음: ${s}`);
          if (plain(s).length >= 12 && !shown.includes(plain(s))) assert.ok(!student.text.includes(plain(s)), `${id} 학생용에 답: ${s}`);
        }
      });
    }
  } finally { await browser.close(); server.close(); }
});


test('초등 32단원: 빈칸 문장은 학생용에 빈칸, 교사용에 답', { skip: !hasBrowser, timeout: 900000 }, async () => {
  const { serveAssets } = await import('../tools/assets.mjs');
  const require = createRequire(import.meta.url);
  let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
  const http = await import('node:http');
  const site = fileURLToPath(new URL('../../', import.meta.url));
  const type = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
  const server = http.createServer((q, r) => { const f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(site) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  await new Promise(ok => server.on('listening', ok));
  const browser = await pw.chromium.launch();
  try {
    assert.equal(elementary.length, 32);
    for (const id of elementary) {
      const got = {};
      for (const mode of ['student', 'teacher']) {
        const page = await browser.newPage(); await serveAssets(page);
        await page.goto(`http://localhost:${server.address().port}/science-lab/textbook/workbook.html?unit=${id}&mode=${mode}`);
        await page.waitForFunction(() => window.__tb?.ready, null, { timeout: 60000 });
        got[mode] = await page.evaluate(() => ({ pages: window.__tb.pages, over: window.__tb.over, cz: [...document.querySelectorAll('.wb-cz')].map(e => ({ text: e.textContent.replace(/\s/g, ''), blanks: [...e.querySelectorAll('.wb-blank')].map(b => b.textContent.replace(/\s/g, '')) })) }));
        await page.close();
      }
      assert.equal(got.student.pages, got.teacher.pages, `${id} 쪽 수`);
      assert.deepEqual([got.student.over, got.teacher.over], [[], []], `${id} 넘침`);
      checkCloze(id, elAsks.get(id).map(a => a[2]).filter(Boolean), got.student.cz, got.teacher.cz);
    }
  } finally { await browser.close(); server.close(); }
});
