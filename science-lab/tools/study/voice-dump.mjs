// 대사를 쓸 자리를 보여 준다: node science-lab/tools/study/voice-dump.mjs <단원>
import { slots, key } from './voice-lib.mjs';
const u = process.argv[2];
const s = await slots(u), k = key(u);
console.log(`# ${u} ${s.title} — ${s.question || ''}`);
for (const L of s.lessons) {
  console.log(`\n## 차시 ${L.no} 「${L.title}」 → id sm-${k}-c${L.no}`);
  console.log(`   배우는 것: ${L.heads.join(' / ')}`);
  for (const q of L.inquiries) {
    console.log(`   탐구 k=${q.k} 「${q.title}」${q.lab ? ` → 3D 실험 있음, id sm-${k}-lab${q.k}` : ' (3D 실험 없음, 대사 없음)'}`);
    if (q.lab) { console.log(`      목표: ${q.goal || ''}`); console.log(`      과정: ${[].concat(q.steps || []).map((x) => (typeof x === 'string' ? x : x.text || JSON.stringify(x))).join(' → ')}`); }
  }
}
console.log(`\n## 독쌤 한마디 ${s.tips.length}개 (for 에 아래 글을 그대로 넣는다)`);
s.tips.forEach((t, i) => console.log(`sm-${k}-t${String(i + 1).padStart(2, '0')}\t${t}`));
