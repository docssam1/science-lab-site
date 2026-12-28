// 초등 색인 검사: node science-lab/tools/textbook-check/ix-check.mjs s31-u01 [s31-u02 …]
// 색인 규칙을 보고, git에 저장된 원고와 견주어 topics·strand·ix 말고는 아무것도 바뀌지 않았는지 확인한 뒤 유형 × 난이도 표를 보여 준다.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';
import { indexOf } from '../../textbook/ix.mjs'; import { problems } from '../../textbook/ix-elem.mjs';
const lab = path.resolve(import.meta.dirname, '../..'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ix-'));
const strip = o => JSON.stringify(o, (k, v) => (k === 'ix' || k === 'topics' || k === 'strand') ? undefined : typeof v === 'function' ? String(v) : v);
let bad = 0;
for (const id of process.argv.slice(2)) {
  const rel = `data/textbook/${id}.js`, { book } = await import(pathToFileURL(path.join(lab, rel)));
  const old = path.join(tmp, `${id}.mjs`); fs.writeFileSync(old, execFileSync('git', ['show', `HEAD:science-lab/${rel}`], { cwd: lab, maxBuffer: 1e8 }));
  const before = (await import(pathToFileURL(old))).book;
  const list = problems(id, book); if (strip(before) !== strip(book)) list.unshift('원고 글이 바뀜(색인 말고 다른 것을 고쳤음)');
  const rows = indexOf(id, book); bad += list.length ? 1 : 0;
  console.log(`${id} ${book.title}: 문항 ${rows.length}, 유형 ${book.topics?.length || 0}, 난이도 ${[1, 2, 3, 4, 5].map(k => rows.filter(r => r.level === k).length).join('/')}, 문제 ${list.length}`);
  list.slice(0, 20).forEach(x => console.log('  -', x));
}
process.exit(bad ? 1 : 0);
