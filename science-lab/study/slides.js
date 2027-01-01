// 중·고등 「스스로 공부하기」 — 교재 자료(data/textbook/<단원>.js)를 한 장에 한 행동씩인 차례로 바꾼다.
// 화면(DOM)을 쓰지 않는다. 검사(study.test.mjs)가 42단원을 모두 돌린다. 설계: ../STUDY-MIDDLE.md

const VISUAL = (b) => b.fig || b.table;

// 개념 쪽의 블록을 「읽기」 덩어리와 「바로 확인」 한 문제씩으로 나눈다.
export function conceptSlides(page) {
  const out = [];
  let head = '', blocks = [];
  const flush = () => {
    if (blocks.length) out.push({ kind: 'read', title: head, blocks });
    blocks = [];
  };
  for (const b of page.blocks) {
    if (b.h || b.sub) { flush(); head = b.h || b.sub; continue; }
    if (b.quick) { flush(); b.quick.forEach((q) => out.push({ kind: 'q', step: '바로 확인', item: q })); continue; }
    // 한 장에 그림·표가 두 개를 넘지 않게
    if (VISUAL(b) && blocks.filter(VISUAL).length >= 2) flush();
    blocks.push(b);
  }
  flush();
  // 낱말 풀이와 덧붙임은 이 쪽의 첫 읽기 장에, 독쌤 한마디는 마지막 읽기 장에 붙인다.
  const reads = out.filter((s) => s.kind === 'read');
  const rail = page.rail || [];
  if (reads.length) {
    reads[0].words = rail.filter((r) => r.word);
    reads[0].plus = rail.filter((r) => r.plus);
    reads[reads.length - 1].tips = rail.filter((r) => r.tip).map((r) => r.tip);
  }
  return out;
}

// 단원의 탐구를 차례대로. k = 단원 안에서 몇 번째 탐구인가(1부터). 탐구 번호(no)가 겹치는 단원이 있어 k로 가리킨다.
export function inquiries(book) {
  let k = 0;
  return book.lessons.flatMap((L) => [].concat(L.inquiry || []).map((Q) => ({ k: ++k, Q, lesson: L })));
}

// 한 중단원(차시)의 장 차례. labs: 3D 실험이 있는 탐구의 k 모음.
export function buildSlides(book, lessonNo, labs = new Set()) {
  const L = book.lessons.find((l) => l.no === lessonNo);
  if (!L) return [];
  const kOf = new Map(inquiries(book).map((x) => [x.Q, x.k]));
  const s = [{ kind: 'cover', step: '시작', lesson: L }];
  if (L === book.lessons[0]) (book.ready || []).forEach((q) => s.push({ kind: 'q', step: '떠올리기', item: q }));
  for (const page of L.concept) conceptSlides(page).forEach((c) => s.push({ step: '개념', ...c }));
  for (const Q of [].concat(L.inquiry || [])) {
    const k = kOf.get(Q);
    s.push({ kind: labs.has(k) ? 'lab' : 'inquiry', step: '탐구', inquiry: Q, k });
    (Q.items || []).forEach((item) => s.push({ kind: 'q', step: '탐구 확인', item, inquiry: Q }));
    if ((Q.read || []).length) s.push({ kind: 'wrap', step: '탐구 정리', inquiry: Q });
  }
  for (const t of L.types || []) {
    s.push({ kind: 'example', step: '유형 익히기', type: t });
    (t.tries || []).forEach((item) => s.push({ kind: 'q', step: '따라 풀기', item, type: t }));
  }
  (L.drill || []).forEach((item) => s.push({ kind: 'q', step: '내신 다지기', item, scored: true }));
  s.push({ kind: 'result', step: '마무리', lesson: L });
  (L.deep || []).forEach((item) => s.push({ kind: 'q', step: '더 도전하기', item, scored: true, extra: true }));
  if ((L.deep || []).length) s.push({ kind: 'result', step: '도전 마무리', lesson: L, extra: true });
  return s;
}

// ── 채점
// 글 답: 띄어쓰기·마침표·굵게 표시를 빼고 비교한다.
export const norm = (v) => String(v ?? '').replace(/\*\*|==|\[\[|\]\]|[_^]\{|\}/g, '').replace(/[\s.,。·]/g, '').replace(/−/g, '-').toLowerCase();

export function answerKind(item) {
  if (item.choices) return Array.isArray(item.a) ? 'multi' : 'choice';
  const a = [].concat(item.a);
  if (a.length === 1 && (a[0] === '○' || a[0] === '×')) return 'ox';
  // 서술형: 채점 요소가 있거나 답이 길다
  if (item.rubric || item.write || item.parts || item.draw || a.some((v) => norm(v).length > 12)) return 'essay';
  return 'short';
}

const UNIT = /(n|kg|g|cm|mm|m|초|개|배|번)$/;
export function checkShort(expected, typed) {
  const e = norm(expected), t = norm(typed);
  if (!t) return false;
  if (t === e || t === `${e}쪽` || `${t}쪽` === e) return true;
  // 단위를 빼고 숫자만 쓴 답
  const num = (v) => v.replace(UNIT, '');
  return /^-?\d/.test(e) && num(e) === num(t) && /\d$/.test(num(e));
}

export function checkChoice(item, picked) {
  const right = [].concat(item.a).slice().sort();
  const got = [].concat(picked).slice().sort();
  return right.length === got.length && right.every((v, i) => v === got[i]);
}

// 마무리: 채점한 문제를 유형(색인)별로 모은다.
export function summarize(book, slides, marks) {
  const name = new Map((book.topics || []).map((t) => [t.id, t.name]));
  const byType = new Map();
  let right = 0, done = 0, total = 0;
  slides.forEach((s, i) => {
    if (!s.scored) return;
    total += 1;
    const m = marks[i];
    if (m == null) return;
    done += 1; if (m) right += 1;
    const id = s.item.ix?.[0] || '';
    const row = byType.get(id) || { id, name: name.get(id) || '기타', right: 0, done: 0 };
    row.done += 1; if (m) row.right += 1;
    byType.set(id, row);
  });
  const rows = [...byType.values()];
  return { total, done, right, rows, weak: rows.filter((r) => r.right < r.done) };
}
