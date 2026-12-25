// 중등 단원의 문항 색인표: node tools/textbook-check/index-table.mjs m12-u01 [--json 파일]
import fs from 'node:fs'; import { indexOf, LEVELS, SKILLS } from '../../textbook/ix.mjs';
const [id, flag, file] = process.argv.slice(2), { book } = await import(`../../data/textbook/${id}.js`), rows = indexOf(id, book);
if (flag === '--json') fs.writeFileSync(file, JSON.stringify(rows, null, 1));
const c = (l, k) => l.filter(r => r.level === k).length;
console.log(`${id} ${book.title}: 문항 ${rows.length}`); console.log('유형'.padEnd(24), LEVELS.slice(1).join(' '));
for (const t of book.topics) { const l = rows.filter(r => r.topic === t.id); console.log(`${t.id} ${t.std} ${t.name}`, [1, 2, 3, 4, 5].map(k => c(l, k)).join(' / '), '합', l.length); }
console.log('전체', [1, 2, 3, 4, 5].map(k => `${LEVELS[k]} ${c(rows, k)}(${Math.round(100 * c(rows, k) / rows.length)}%)`).join(' · '));
console.log('묻는 힘', Object.keys(SKILLS).map(s => `${SKILLS[s]} ${rows.filter(r => r.skill === s).length}`).join(' · '));
console.log('꼴', Object.entries(rows.reduce((o, r) => (o[r.form] = (o[r.form] || 0) + 1, o), {})).map(e => e.join(' ')).join(' · '));
