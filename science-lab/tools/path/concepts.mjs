// 개념 계통의 마디를 쓸 때 보는 초안: node science-lab/tools/path/concepts.mjs <줄기> [--uncovered]
// 파일을 만들지 않고 표준 출력에만 찍는다. 개념 제목 앞의 번호가 마디 at의 heads 번호다.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { UNITS, RAW_WORDS } from '../../data/path/index.gen.js';
import { STRANDS } from '../../path/graph.js';
import { PLAN } from '../../study/labs/plan.js';

const args = process.argv.slice(2), sid = args.find(a => !a.startsWith('--'));
const strand = STRANDS.find(s => s.id === sid);
if (!strand) { console.error(`쓰는 법: node science-lab/tools/path/concepts.mjs <${STRANDS.map(s => s.id).join('|')}> [--uncovered]`); process.exit(1); }

// 줄기 파일이 아직 없어도 돈다
const { strandUnits, uncovered } = await import('../../path/concepts.js');
if (args.includes('--uncovered')) {
  for (const x of uncovered(sid)) console.log(`${x.unit} ${x.lesson} [${x.index}] ${x.head}`);
  process.exit(0);
}

const dir = path.resolve(import.meta.dirname, '../../data/textbook');
console.log(`# ${strand.name} — 줄: ${strand.lanes.map((l, i) => `${i} ${l}`).join(' · ')}`);
for (const { unit, lessons } of strandUnits(sid)) {
  const u = UNITS.find(x => x.id === unit);
  const { book } = await import(pathToFileURL(path.join(dir, `${unit}.js`)));
  console.log(`\n## ${unit}  ${u.sem}  ${u.title}`);
  let k = 0;
  for (const l of u.lessons) {
    const inquiry = l.inquiry.map(title => { k += 1; return `${k}. ${title}${PLAN[unit]?.includes(k) ? ' (3D)' : ''}`; });
    if (!lessons.includes(l.no)) continue;
    console.log(`\n### ${l.no} ${l.title}`);
    l.heads.forEach((h, i) => console.log(`  [${i}] ${h}`));
    if (inquiry.length) console.log(`  탐구: ${inquiry.join(' / ')}`);
    const topics = (book.topics || []).filter(t => String(t.lesson).padStart(2, '0') === l.no);
    if (topics.length) console.log(`  유형: ${topics.map(t => `${t.id} ${t.name}`).join(' / ')}`);
    const words = [...new Set(RAW_WORDS.filter(w => w.u === unit && w.l === l.no).map(w => w.w))];
    if (words.length) console.log(`  낱말: ${words.join(', ')}`);
  }
}
