// 초등 단원의 문항 색인 규칙. 색인을 단 단원(book.topics가 있는 단원)에 쓴다.
import { indexOf, SKILLS, SCOPES } from './ix.mjs';
export const STRANDS = ['phy', 'chem', 'bio', 'earth', 'soc'];
export function problems(id, book) {
  const out = [], rows = indexOf(id, book), codes = new Set(book.standards.map(s => s.code)), topics = book.topics || [];
  if (!STRANDS.includes(book.strand)) out.push('strand가 없거나 표에 없음');
  if (topics.length < 8 || topics.length > 16) out.push(`유형 수 ${topics.length} (8~16)`);
  if (new Set(topics.map(t => t.id)).size !== topics.length) out.push('유형 번호가 겹침');
  for (const t of topics) {
    if (!/^T\d\d$/.test(t.id) || !t.name) out.push(`유형 꼴이 틀림 ${t.id}`);
    if (!codes.has(t.std)) out.push(`${t.id} 성취기준 ${t.std}이 이 단원에 없음`);
    if (!book.lessons.some(L => L.no === t.lesson)) out.push(`${t.id} 꼭지 ${t.lesson}이 없음`);
    const n = rows.filter(r => r.topic === t.id).length; if (n < 2) out.push(`${t.id} 문항 ${n}개 (2개 이상)`);
  }
  for (const c of codes) if (!topics.some(t => t.std === c)) out.push(`성취기준 ${c}을 덮는 유형이 없음`);
  for (const r of rows) {
    if (!r.topicName) out.push(`${r.id} 유형 없음`);
    if (!(r.skill in SKILLS)) out.push(`${r.id} 묻는 힘 ${r.skill}`);
    if (![1, 2, 3, 4, 5].includes(r.level)) out.push(`${r.id} 난이도 ${r.level}`);
    if (!SCOPES.includes(r.scope)) out.push(`${r.id} 범위 ${r.scope}`);
  }
  if (new Set(rows.map(r => r.level)).size < 3) out.push('난이도가 세 가지도 안 됨');
  return out;
}
