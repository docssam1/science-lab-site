// 중등 과학 교재(중1~중3) 쪽 짜기. 공용 도구는 textbook.js가 use()로 넘겨 준다. 설계는 TEXTBOOK-MIDDLE.md 4~6절.
// 단원: 열기 2 → 중단원마다 [개념(바로 확인) · 탐구 활동 · 유형 익히기 · 내신 다지기 · 실력 높이기] → 고등으로 한 걸음 → 융합 읽기 → 단원 정리 → 대단원 평가 → 도전 문제
import { PLAN } from '../study/labs/plan.js';
import { inquiries } from '../study/slides.js';

let T;
export const use = tools => { T = tools; };
const mm = 96 / 25.4;
const LEVEL = ['', '확인', '기본', '실력', '심화', '도전'];

// 교사용에만 보이는 색인 표시(유형 · 난이도)
const ixTag = it => T.teacher && it.ix ? `<span class="md-ix">${it.ix[0]} · ${LEVEL[it.ix[2]]}</span>` : '';

// ── 두 단으로 흘려 담기: 문항 높이를 미리 재어 단을 채운다.
function measure(htmls) {
  const box = document.createElement('div');
  box.className = 'tb-page md-measure';
  box.innerHTML = `<div class="tb-body"><div class="md-flow"><div class="md-col"></div><div class="md-col"></div></div></div>`;
  T.$root.replaceChildren(box);
  const col = box.querySelector('.md-col'), zoom = parseFloat(getComputedStyle(T.$root).zoom) || 1;
  const H = box.querySelector('.md-flow').getBoundingClientRect().height / zoom;
  const hs = htmls.map(h => { col.innerHTML = h; return col.firstElementChild.getBoundingClientRect().height / zoom; });
  T.$root.replaceChildren();
  return { H, hs };
}
const GAP = 7 * mm;
function flowPages(kind, htmls, opt = {}) {
  if (!htmls.length) return;
  const all = measure(opt.extra ? [...htmls, opt.extra] : htmls), { H } = all, hs = all.hs.slice(0, htmls.length), extraH = all.hs[htmls.length] || 0;
  const top = opt.top ? 13 * mm : 0; // 첫 쪽 머리 줄(평가 점수 칸 등)
  const room = c => H - (c < 2 ? top : 0);
  // 차례를 지키면서 쪽수는 가장 적게, 단마다 찬 정도는 고르게 나눈다(빈 자리는 문항 사이의 풀이 자리가 된다).
  const split = (h, pages) => {
    const K = pages * 2, n = h.length, best = Array.from({ length: K + 1 }, () => Array(n + 1).fill(null));
    best[0][0] = { cost: 0 };
    for (let k = 1; k <= K; k++) for (let j = 0; j <= n; j++) {
      let sum = 0;
      for (let i = j; i >= 0; i--) {
        if (i < j) sum += h[i] + (j - i > 1 ? GAP : 0);
        if (i < j - 1 && sum > room(k - 1)) break;
        const prev = best[k - 1][i]; if (!prev || (i < j && sum > room(k - 1) && j - i > 1)) continue;
        const free = Math.max(0, room(k - 1) - sum), cost = prev.cost + free * free;
        if (!best[k][j] || cost < best[k][j].cost) best[k][j] = { cost, i };
      }
    }
    if (!best[K][n]) return null;
    const cols = []; for (let k = K, j = n; k > 0; k--) { const i = best[k][j].i; cols.unshift(Array.from({ length: j - i }, (_, x) => i + x)); j = i; }
    return cols;
  };
  let pages = 1, columns = null;
  while (!(columns = split(hs, pages))) pages++;
  if (opt.extra) { const more = split([...hs, extraH], pages); if (more) { columns = more; htmls = [...htmls, opt.extra]; hs.push(extraH); } }
  for (let c = 0; c < columns.length; c += 2) {
    const col = j => {
      const list = columns[j] || [], sum = list.reduce((s, i) => s + hs[i], 0);
      const gap = list.length > 1 ? Math.min((room(j) - sum) / (list.length - 1), opt.maxGap ? opt.maxGap * mm : 26 * mm) : 0;
      return `<div class="md-col" style="gap:${Math.max(gap, 0).toFixed(1)}px">${list.map(i => htmls[i]).join('')}</div>`;
    };
    const last = !columns[c + 1];
    T.page(kind, `${c === 0 && opt.top ? opt.top : ''}<div class="md-flow ${c === 0 && opt.top ? 'has-top' : ''}">${col(c)}${last ? `<div class="md-col">${opt.tail || ''}</div>` : col(c + 1)}</div>`, { lesson: opt.lesson, strip: false });
  }
  const rest = columns.map((l, j) => Math.round(100 * (l.reduce((s, i) => s + hs[i], 0) + (l.length - 1) * GAP) / room(j)));
  (window.__mdfill ??= []).push(`${kind}${opt.lesson ? opt.lesson.no : ''} ${rest.join('/')}`);
}
// 유형 점검표: 이 중단원의 문항을 유형별로 모아 어느 유형에서 틀렸는지 찾게 한다(색인 ix에서 저절로 만든다).
function typeCheck(L) {
  const pick = (list, id) => list.map((it, i) => it.ix?.[0] === id ? i + 1 : 0).filter(Boolean).join('  ');
  const rows = T.book.topics.map(t => [t, pick(L.drill, t.id), pick(L.deep, t.id)]).filter(r => r[1] || r[2]);
  return `<section class="md-tcheck"><h3>유형 점검</h3><p>틀린 문항의 번호에 ○표 한다. 두 개 넘게 표시한 유형은 개념과 유형 익히기를 다시 본다.</p>
    <table class="tb-table"><thead><tr><th>유형</th><th>내신</th><th>실력</th></tr></thead><tbody>${rows.map(([t, a, b]) => `<tr><td>${T.esc(t.name)}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></section>`;
}
const item = (it, n) => T.checkItem(it, n).replace('<div class="tb-qbody">', `<div class="tb-qbody">${ixTag(it)}`);
// 서술형: 줄 + 채점 요소(교사용)
function essay(it, n) {
  const parts = it.parts ? it.parts.map(([label, k, ans]) => `<div class="tb-part"><span>${T.esc(label)}</span>${T.lines(k, ans)}</div>`).join('') : T.lines(it.lines || 3, it.a);
  const draw = it.draw ? `<div class="tb-draw" style="--h:${it.draw}mm"><span>${T.esc(it.drawLabel || '그림으로 나타내기')}</span></div>` : '';
  const rub = T.teacher && it.rubric ? `<div class="tb-rubric"><b>채점 요소</b>${it.rubric.map(r => `<span>${T.fmt(r)}</span>`).join('')}</div>` : '';
  return `<article class="tb-q md-essay"><div class="tb-qno">${T.pad(n)}<span class="tb-tag tb-tag-open">서술형</span></div><div class="tb-qbody">${ixTag(it)}
    <p class="tb-qt">${T.fmt(it.q)}</p>${it.given ? `<div class="tb-given">${it.given.map(t => `<p>${T.fmt(t)}</p>`).join('')}</div>` : ''}${it.fig ? T.figure(it.fig, it.cap, it.w) : ''}${it.table ? T.tableHtml(it.table) : ''}${draw}${parts}${rub}</div></article>`;
}
const any = (it, n) => it.rubric ? essay(it, n) : item(it, n);

// 3D 실험이 있는 탐구(study/labs/plan.js)는 머리 오른쪽에 그 실험을 여는 QR을 싣는다. k = 단원 안에서 몇 번째 탐구인가.
function labQr(Q) {
  const { unit } = T, k = inquiries(T.book).find(x => x.Q === Q)?.k;
  if (!PLAN[unit]?.includes(k)) return '';
  return `<div class="md-inq-qr"><img src="../assets/qr/${unit}-lab${k}.svg" alt="3D 실험 QR"><b>3D 실험</b><small>휴대폰 카메라로 비춰요</small></div>`;
}
// ── 탐구 활동 한 쪽
function inquiry(L, Q) {
  const part = (label, inner) => inner ? `<section class="md-inq-part"><h4>${label}</h4><div>${inner}</div></section>` : '';
  const ol = a => a ? `<ol class="tb-ol">${a.map(t => `<li>${T.fmt(t)}</li>`).join('')}</ol>` : '';
  const ul = a => a ? `<ul class="tb-ul">${a.map(t => `<li>${T.fmt(t)}</li>`).join('')}</ul>` : '';
  const head = `<small>탐구 ${Q.no}</small><h2>${T.fmt(Q.title)}</h2><p>${T.fmt(Q.goal)}</p>`;
  const qr = labQr(Q);
  T.page('inq', `<div class="md-inq"><div class="md-inq-head${qr ? ' has-qr' : ''}">${qr ? `<div>${head}</div>${qr}` : head}</div>
    ${part('과정', `<div class="${Q.fig ? 'md-side' : ''}"><div>${Q.kit ? `<p class="md-kit"><b>준비물</b> ${T.fmt(Q.kit)}</p>` : ''}${ol(Q.steps)}</div>${Q.fig ? T.figure(Q.fig, Q.cap) : ''}</div>${Q.safe ? `<p class="md-safe"><b>안전</b> ${T.fmt(Q.safe)}</p>` : ''}`)}
    ${part('결과', (Q.table || Q.resultFig ? `<div class="${Q.table && Q.resultFig ? 'md-side' : ''}">${Q.table ? T.tableHtml(Q.table) : ''}${Q.resultFig ? T.figure(Q.resultFig, Q.resultCap) : ''}</div>` : '') + ul(Q.result))}
    ${part('해석', ul(Q.read))}
    <section class="md-inq-q"><h4>탐구 확인</h4>${Q.items.map((it, i) => any(it, i + 1)).join('')}</section></div>`, { lesson: L });
}
// ── 유형 익히기: 유형마다 예제 풀이 + 따라 풀기
function typeCard(t, n) {
  const E = t.ex;
  return `<article class="md-type"><header><span>유형 ${n}</span><h3>${T.fmt(t.name)}</h3></header>
    ${t.key ? `<div class="tb-keybox">${[].concat(t.key).map(k => `<p>${T.fmt(k)}</p>`).join('')}</div>` : ''}
    <div class="md-type-grid"><section class="md-ex"><b class="md-lab">예제</b><p class="tb-qt">${T.fmt(E.q)}</p>${E.fig ? T.figure(E.fig, E.cap, E.w) : ''}${E.table ? T.tableHtml(E.table) : ''}
      <div class="md-sol"><b>풀이</b><ol class="tb-ol">${E.sol.map(s => `<li>${T.fmt(s)}</li>`).join('')}</ol><p class="md-ans">답 ${T.fmt(E.a)}</p></div></section>
    <section class="md-try">${t.tries.map((it, i) => `<div><b class="md-lab">${i + 1}</b>${ixTag(it)}<p class="tb-qt">${T.fmt(it.q)}</p>${it.fig ? T.figure(it.fig, it.cap, it.w) : ''}${it.table ? T.tableHtml(it.table) : ''}<div class="md-work">${T.teacher ? `<p>${T.fmt(it.why)}</p>` : ''}</div><p class="md-out">답 <b>${T.teacher ? T.fmt(it.a) : ''}</b></p></div>`).join('')}</section></div></article>`;
}

export function build() {
  const B = T.book;
  // 단원 열기 2쪽
  T.page('open', `<div class="tb-open md-open">
    <div class="tb-open-top"><span class="tb-open-no">${B.no}</span><div><small>${B.high ? '고등' : '중학 과학'} ${T.esc(B.sem)} · ${T.esc(B.domain)}</small><h1>${T.esc(B.title)}</h1></div></div>
    <p class="tb-open-q">${T.fmt(B.question)}</p>
    <figure class="tb-photo"><img src="${T.esc(B.photo.src)}" alt="${T.esc(B.photo.alt)}"><figcaption>${T.esc(B.photo.cap)}</figcaption></figure>
    <table class="tb-table md-toc"><thead><tr><th>차례</th><th>배울 내용</th><th>쪽</th></tr></thead><tbody>${[...B.plan, ...(B.mock ? [['+', `${B.mock.label} 문제`, B.mock.toc, '{@mock~mock}']] : [])].map(r => `<tr><th>${T.esc(r[0])}</th><td><b>${T.fmt(r[1])}</b><span>${T.fmt(r[2])}</span></td><td>${T.esc(r[3])}</td></tr>`).join('')}</tbody></table>
  </div>`, { strip: false });
  T.page('open', `<div class="tb-open2">
    <h3 class="tb-h plain">배움의 연결</h3>
    <div class="tb-links">${[['이미 배운 내용', B.links.before], ['이 단원', B.links.now], ['다음에 배울 내용', B.links.after]].map(([t, v], i) => `<div class="${i === 1 ? 'now' : ''}"><b>${t}</b><em>${T.esc(v[0])}</em><p>${T.fmt(v[1])}</p></div>`).join('<i></i>')}</div>
    <h3 class="tb-h plain">준비 학습</h3><div class="md-ready">${B.ready.map((it, i) => `<div><i>${i + 1}</i><div><p class="tb-qt">${T.fmt(it.q)}<span class="tb-paren">( <b>${T.teacher ? T.fmt(it.a) : ''}</b> )</span></p>${it.fig ? T.figure(it.fig, it.cap, it.w) : ''}</div></div>`).join('')}</div>
    <h3 class="tb-h plain">한눈에 보는 단원</h3>${T.figure('map', '')}
    <div class="tb-std"><b>2022 개정 교육과정 성취기준</b>${B.standards.map(s => `<p><i>[${T.esc(s.code)}]</i>${T.esc(s.text)}</p>`).join('')}</div>
  </div>`, { strip: false });

  B.lessons.forEach((L, li) => {
    T.startLesson(); T.mark(`${li + 1}`);
    L.concept.forEach((p, i) => { T.mark(`${li + 1}.${i + 1}`); T.conceptPage(L, p); });
    T.mark(`${li + 1}.inq`); L.inquiry.forEach(q => inquiry(L, q));
    T.mark(`${li + 1}.type`);
    for (let i = 0; i < L.types.length; i += 2) T.page('type', `<div class="md-types">${L.types.slice(i, i + 2).map((t, k) => typeCard(t, i + k + 1)).join('')}</div>`, { lesson: L, strip: false });
    T.mark(`${li + 1}.drill`); flowPages('drill', L.drill.map((it, i) => any(it, i + 1)), { lesson: L });
    T.mark(`${li + 1}.deep`); flowPages('deep', L.deep.map((it, i) => any(it, i + 1)), { lesson: L, extra: typeCheck(L) });
  });
  B.lessons.forEach((L, i) => { T.ends[`${i + 1}`] = (T.at[`${i + 2}`] || T.pages.length + 1) - 1; });
  // 고등으로 한 걸음(학교 시험 범위가 아닌 선택 쪽)
  if (B.step) {
    T.mark('step'); const S = B.step;
    T.page('step', `<div class="tb-main md-step"><p class="md-note">${B.high ? `선택 과목 「${T.esc(S.course)}」에서 이어 배우는 내용이다. 통합과학 시험 범위에는 들어가지 않는다.` : `고등학교 ${T.esc(S.course)}에서 배우는 내용이다. 중학교 시험 범위에는 들어가지 않는다.`}</p><div class="tb-steam-head"><h2>${T.fmt(S.title)}</h2></div>${S.blocks.map(T.block).join('')}
      <section class="md-inq-q"><h4>한 걸음 더</h4>${S.items.map((it, i) => any(it, i + 1)).join('')}</section></div>`, { strip: false });
    T.ends.step = T.pages.length;
  }
  // 융합 읽기
  T.mark('read');
  const R = B.steam, rq = (it, i) => (it.rubric ? essay : item)(it, i + 1).replace('<span class="tb-tag tb-tag-open">서술형</span>', it.open ? '<span class="tb-tag tb-tag-open">논술형</span>' : '');
  T.page('steam', `<div class="tb-concept-grid"><div class="tb-main"><div class="tb-steam-head"><small>${T.esc(R.kicker)}</small><h2>${T.fmt(R.title)}</h2></div>
    <div class="tb-passage">${R.paras.map(t => `<p>${T.fmt(t)}</p>`).join('')}</div>${T.figure(R.fig, R.cap, R.w)}</div>
    <aside class="tb-rail"><div class="tb-rail-sec"><h5>낱말 풀이</h5>${R.words.map(T.railItem).join('')}</div><div class="tb-rail-memo"><b>읽으면서 메모하기</b></div></aside></div>`, { strip: false });
  T.page('steam', `<div class="tb-essays">${R.items.map(rq).join('')}</div>`, { strip: false });
  T.ends.read = T.pages.length;
  // 단원 정리 2쪽
  T.mark('summary'); const S = B.summary;
  T.page('summary', `<div class="tb-sum">${S.sections.map((s, i) => `<section class="tb-sum-sec"><h3><i>${i + 1}</i>${T.esc(s.h)}</h3><div class="${s.fig ? 'has-fig' : ''}"><div>${s.ul ? `<ul class="tb-ul">${s.ul.map(t => `<li>${T.fmt(t)}</li>`).join('')}</ul>` : ''}${s.table ? T.tableHtml(s.table) : ''}</div>${s.fig ? T.figure(s.fig, s.cap, s.w) : ''}</div></section>`).join('')}</div>`);
  T.page('summary', `<div class="tb-sum2"><h3 class="tb-h plain">개념 지도 완성하기</h3><p class="tb-p">${T.fmt(S.mapLead)}</p>${T.figure(['map', { blank: true, answer: T.teacher }], '')}
    <h3 class="tb-h plain">틀리기 쉬운 문장 고치기</h3><p class="tb-p">밑줄 친 부분을 바르게 고친다.</p><ol class="tb-ol md-fix">${S.fix.map(f => `<li><p>${T.fmt(f.q)}</p>${T.lines(1, f.a)}</li>`).join('')}</ol>
    <h3 class="tb-h plain">스스로 확인하기</h3><table class="tb-table tb-self"><thead><tr><th>할 수 있는가?</th><th>충분하다</th><th>보통이다</th><th>부족하다</th><th>다시 볼 쪽</th></tr></thead><tbody>${S.self.map(r => `<tr><td>${T.fmt(r[0])}</td><td><span class="tb-check"></span></td><td><span class="tb-check"></span></td><td><span class="tb-check"></span></td><td>${T.esc(r[1])}</td></tr>`).join('')}</tbody></table></div>`, { strip: false });
  T.ends.summary = T.pages.length;
  T.mark('exam'); flowPages('exam', B.exam.map((it, i) => any(it, i + 1)), { top: `<div class="md-score"><span>이름</span><b></b><span>걸린 시간</span><b></b><span>맞은 문항</span><b>&nbsp;/ ${B.exam.length}</b></div>` });
  T.ends.exam = T.pages.length;
  T.mark('top'); flowPages('top', B.top.map((it, i) => any(it, i + 1)));
  T.ends.top = T.pages.length;
  // 수능형: 모의평가·학력평가의 자료 해석 형식으로 새로 만든 문항. 학생용에도 표시를 붙인다.
  if (B.mock) {
    const M = B.mock, tagged = (it, i) => item(it, i + 1).replace('</div><div class="tb-qbody">', `<span class="tb-tag tb-tag-mock">${T.esc(M.label)}</span></div><div class="tb-qbody">`);
    T.mark('mock'); flowPages('mock', M.items.map(tagged), { top: `<div class="md-score"><span class="md-mock-note">${T.esc(M.note)}</span></div>` });
    T.ends.mock = T.pages.length;
  }
  T.fillPageNumbers();
}

// ── 정답과 해설
export function answers() {
  const B = T.book, out = [];
  const head = t => `<h3 class="tb-ah">${T.esc(t)}</h3>`;
  const right = it => { const a = it.rubric ? '풀이 참고' : String(T.answerText(it)); return a.replace(/[_^]\{(.+?)\}/g, '$1').length > 12 ? '풀이 참고' : a; };
  const want = T.want || (() => true); // 묶음 책에서 고른 차시·꼭지만(그 밖에는 늘 참)
  const group = (title, items, kind, no) => {
    if (!items.length || !want(kind, no)) return;
    out.push(head(title) + `<div class="tb-quick">${items.map((it, i) => `<span><i>${T.pad(i + 1)}</i>${T.fmt(right(it))}</span>`).join('')}</div>`);
    items.forEach((it, i) => out.push(`<div class="tb-a"><i>${T.pad(i + 1)}</i><div>${it.rubric
      ? `<p class="tb-a-model"><em>모범 답안</em>${T.fmt(it.parts ? it.parts.map(([l, , a]) => `${l}: ${a}`).join('\n') : it.a)}</p><p class="tb-a-rub"><em>채점 요소</em>${it.rubric.map(T.fmt).join(' · ')}</p>${it.why ? `<p>${T.fmt(it.why)}</p>` : ''}`
      : `<p>${T.fmt(it.why)}</p>${it.wrong ? it.wrong.map(w => `<p class="md-wrong">${T.fmt(w)}</p>`).join('') : ''}`}</div></div>`));
  };
  if (want('open')) out.push(`<h2 class="tb-al"><b>+</b>준비 학습</h2><div class="tb-quick">${B.ready.map((it, i) => `<span><i>${i + 1}</i>${T.fmt(it.a)}</span>`).join('')}</div>`);
  B.lessons.forEach(L => {
    if (!['concept', 'inq', 'type', 'drill', 'deep'].some(k => want(k, L.no))) return;
    out.push(`<h2 class="tb-al"><b>${L.no}</b>${T.esc(L.title)}</h2>`);
    const quick = L.concept.flatMap(p => p.blocks.filter(b => b.quick).flatMap(b => b.quick));
    if (want('concept', L.no)) out.push(head('바로 확인') + `<div class="md-line">${quick.map((it, i) => `<span><i>${i + 1}</i>${T.fmt([].concat(it.a).join(', '))}</span>`).join('')}</div>`);
    L.inquiry.forEach(q => group(`탐구 ${q.no} 확인`, q.items, 'inq', L.no));
    if (want('type', L.no)) out.push(head('유형 익히기'));
    (want('type', L.no) ? L.types : []).forEach((t, i) => t.tries.forEach((it, k) => out.push(`<div class="tb-a md-a-type"><i>${i + 1}-${k + 1}</i><div><p class="tb-a-model"><em>답</em>${T.fmt(it.a)}</p><p>${T.fmt(it.why)}</p></div></div>`)));
    group('내신 다지기', L.drill, 'drill', L.no); group('실력 높이기', L.deep, 'deep', L.no);
  });
  if (['step', 'steam', 'summary', 'exam', 'top', 'mock'].some(k => want(k))) out.push(`<h2 class="tb-al"><b>+</b>단원 마무리</h2>`);
  if (B.step) group(B.high ? '선택 과목으로 한 걸음' : '고등으로 한 걸음', B.step.items, 'step');
  group('융합 읽기', B.steam.items, 'steam');
  if (want('summary')) out.push(head('단원 정리') + `<div class="tb-a"><i>✎</i><div><p class="tb-a-model"><em>개념 지도</em>${T.fmt(B.summary.mapAnswers)}</p>${B.summary.fix.map((f, i) => `<p>${i + 1}. ${T.fmt(f.a)}</p>`).join('')}</div></div>`);
  group('대단원 평가', B.exam, 'exam'); group('도전 문제', B.top, 'top');
  if (B.mock) group(`${B.mock.label} 문제`, B.mock.items, 'mock');
  return out;
}
