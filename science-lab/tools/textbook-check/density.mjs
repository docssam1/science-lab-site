// 단원 내용이 본보기만큼 촘촘한지 잰다: node density.mjs <단원> [단원 …]
// 개념 쪽마다 글자 수·그림 수·표 수·상자 수, 문항 가운데 그림이나 표가 있는 것, 문항 글자 수(평균)
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const lab = path.resolve(import.meta.dirname, '../..'), len = o => JSON.stringify(o).match(/[가-힣]/g)?.length || 0, count = (o, k) => (JSON.stringify(o).match(new RegExp(`"${k}":`, 'g')) || []).length;
for (const id of process.argv.slice(2)) {
  const { book } = await import(pathToFileURL(path.join(lab, 'data/textbook', id + '.js')));
  console.log(`\n${id} ${book.title} · 전체 ${len(book)}자 · 요약 ${len(book.summary)}자 · 만들기 ${len(book.make)}자`);
  book.lessons.forEach(L => {
    console.log(' 개념', L.concept.map(p => `${len(p.blocks)}+${len(p.rail)}자 그림${count(p, 'fig')} 표${count(p, 'table')} 상자${count(p, 'box')} 빈칸${(JSON.stringify(p).match(/\{\{/g) || []).length}`).join(' | '));
    const q = L.check.flatMap(p => p.items); console.log(' 다지기', q.length, '그림·표', q.filter(i => i.fig || i.table).length, '평균', Math.round(len(q.map(i => ({ ...i, why: '' }))) / q.length), '해설', Math.round(len(q.map(i => i.why)) / q.length), '| 서술', L.essay.flatMap(p => p.items).map(len).join(','), '| 융합 글', len(L.steam.paras));
  });
}
