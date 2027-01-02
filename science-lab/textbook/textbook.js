// 지필드 과학 교재(인쇄용 A4). 단원 자료(data/textbook/<단원>.js)를 쪽으로 짠다.
// 주소: textbook/?unit=s41-u01&mode=student|teacher|answers
const params = new URLSearchParams(location.search);
const unit = /^[a-z0-9-]+$/.test(params.get('unit') || '') ? params.get('unit') : 's41-u01';
const mode = ['student', 'teacher', 'answers'].includes(params.get('mode')) ? params.get('mode') : 'student';
const V = '27';
const teacher = mode === 'teacher';
// 교재 만들기(path/book.js)가 여러 단원을 한 권으로 묶을 때만 쓰는 값. compose=1이 없으면 아무것도 달라지지 않는다.
const compose = params.get('compose') === '1';
const picked = key => (compose && params.has(key) ? params.get(key).split(',') : null);
const pickL = picked('lessons'), pickK = picked('kinds'); // 정답에 실을 차시 번호와 쪽 종류
const want = (kind, no) => (!pickK || pickK.includes(kind)) && (!no || !pickL || pickL.includes(no));
const $root = document.getElementById('tb');

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CIRC = 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝ';
const NUM = '①②③④⑤';
let BOGI = '㉠㉡㉢㉣㉤'; // 중등(book.stage === 'middle')은 ㄱㄴㄷㄹㅁ
const pad = n => String(n).padStart(2, '0');

const SECTIONS = {
  open: ['단원 열기', 'key'], concept: ['개념 익히기', 'key'], check: ['개념 다지기', 'green'], essay: ['서술형 잡기', 'violet'],
  inq: ['탐구 활동', 'rose'], type: ['유형 익히기', 'green'], drill: ['내신 다지기', 'violet'], deep: ['실력 높이기', 'blue'], step: ['고등으로 한 걸음', 'rose'], exam: ['대단원 평가', 'navy'], top: ['도전 문제', 'violet'], mock: ['수능형 문제', 'rose'],
  steam: ['융합 읽기', 'blue'], make: ['창의 탐구', 'rose'], summary: ['단원 정리', 'navy'], answers: ['정답과 해설', 'ink'],
};

let book, FIG;
let blanks = []; // 지금 짜는 쪽의 빈칸 정답
// 글 표시: {{빈칸}} · **굵게** · ==형광== · [[분자/분모]] · _{아래} · ^{위} · 줄바꿈
const UNIT = /(\d) (?=(?:kg|mg|g|km|cm|mm|m|N|J|W|V|A|Ω|Hz|Pa|kcal|cal|℃|°C|mL|L|kWh|hPa|psu|기압|cm³|cm²|m²)(?![a-zA-Z]))/g; // 숫자와 단위가 두 줄로 갈라지지 않게(중등)
// 글자 수를 잴 때 위·아래 첨자 표시는 빼고 센다
const plain = s => String(s).replace(/[_^]\{(.+?)\}/g, '$1');
function fmt(s) {
  return esc(book?.stage === 'middle' ? String(s).replace(UNIT, '$1\u00a0') : s)
    .replace(/\{\{(.+?)\}\}/g, (_, a) => {
      blanks.push(a);
      const mark = CIRC[(blanks.length - 1) % CIRC.length];
      return `<span class="tb-blank" style="--n:${Math.max(2, [...a].length)}"><i>${mark}</i><b>${a}</b></span>`;
    })
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(옳지 않은|알맞지 않은)(?= 것)/g, '<u>$1</u>')
    .replace(/\( ([㉠-㉤]) \)([가-힣]*)/g, '<span class="nb">( $1 )$2</span>')
    .replace(/([㉠-㉤])([가-힣,]+)/g, '<span class="nb">$1$2</span>')
    .replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/\[\[(.+?)\/(.+?)\]\]/g, '<span class="tb-frac"><i>$1</i><i>$2</i></span>')
    .replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>')
    .replace(/\n/g, '<br>');
}
const fig = (name, opt) => {
  if (!name) return '';
  const [id, arg] = Array.isArray(name) ? name : [name];
  if (!FIG[id]) { console.warn('그림 없음', id); return ''; }
  return FIG[id](arg);
};
const figure = (name, capText, w) =>
  `<figure class="tb-fig" ${w ? `style="--w:${w}"` : ''}>${fig(name)}${capText ? `<figcaption>${fmt(capText)}</figcaption>` : ''}</figure>`;
const tableHtml = t => `<table class="tb-table"><thead><tr>${t.head.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, i) => i === 0 && t.rowHead !== false ? `<th>${fmt(c)}</th>` : `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// ── 쪽 틀
const pages = [];
// 쪽 수는 자료에 쓰지 않고 {@이름}으로 적는다. {@1~} 01 꼭지 전체 · {@1.2} 01 꼭지 개념 둘째 쪽 · {@1.1~1.2} · {@make~} · {@summary~}
const at = {}, ends = {};
const mark = name => { at[name] ??= pages.length + 1; };
function page(kind, body, { lesson, cls = '', strip = true } = {}) {
  let [name, color] = SECTIONS[kind]; if (kind === 'step' && book.high) name = '선택 과목으로 한 걸음';
  const no = pages.length + 1;
  const crumb = lesson ? `<b>${lesson.no}</b><span>${esc(lesson.title)}</span>` : `<span>${esc(book.title)}</span>`;
  const ans = strip && blanks.length && !teacher
    ? `<div class="tb-strip ${blanks.length > 9 ? 'long' : ''}"><span>빈칸 정답</span>${blanks.map((a, i) => `<em>${CIRC[i % CIRC.length]} ${esc(a)}</em>`).join('')}</div>` : '';
  pages.push(`<section class="tb-page k-${kind} c-${color} ${no % 2 ? 'odd' : 'even'} ${cls}" data-no="${no}">
    <header class="tb-head"><div class="tb-tab">${name}</div><div class="tb-crumb">${crumb}</div><div class="tb-unit">${esc(book.sem)} · ${book.no}단원 ${esc(book.title)}</div></header>
    <div class="tb-body">${body}</div>${ans}
    <footer class="tb-foot"><span class="tb-no">${no}</span><span class="tb-brand">지필드 ${book.high ? '' : '과학 '}${esc(book.sem)}</span>${teacher ? '<span class="tb-ed">교사용</span>' : ''}</footer>
  </section>`);
  blanks = [];
}

// ── 개념 쪽
let hNo = 0;
function block(b) {
  if (b.h) return `<h3 class="tb-h"><i>${++hNo}</i>${fmt(b.h)}</h3>`;
  if (b.sub) return `<h4 class="tb-sub">${fmt(b.sub)}</h4>`;
  if (b.p) return `<p class="tb-p">${fmt(b.p)}</p>`;
  if (b.ul) return `<ul class="tb-ul">${b.ul.map(t => `<li>${fmt(t)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol class="tb-ol">${b.ol.map(t => `<li>${fmt(t)}</li>`).join('')}</ol>`;
  if (b.flow) return `<div class="tb-flow">${b.flow.map((t, i) => `<div><i>${i + 1}</i>${fmt(t)}</div>`).join('<b></b>')}</div>`;
  if (b.fig) return figure(b.fig, b.cap, b.w);
  if (b.table) return tableHtml(b.table);
  if (b.quick) return quickHtml(b.quick);
  if (b.key) return `<div class="tb-keybox">${[].concat(b.key).map(t => `<p>${fmt(t)}</p>`).join('')}</div>`;
  if (b.cols) return `<div class="tb-cols" style="--g:${b.ratio || '1fr 1fr'}">${b.cols.map(c => `<div>${c.map(block).join('')}</div>`).join('')}</div>`;
  if (b.lab) {
    const L = b.lab;
    const part = (label, inner) => inner ? `<div class="tb-lab-part"><span class="tb-pill">${label}</span><div>${inner}</div></div>` : '';
    const steps = L.steps ? `<ol class="tb-ol">${L.steps.map(t => `<li>${fmt(t)}</li>`).join('')}</ol>` : '';
    const side = L.fig ? figure(L.fig, L.cap, L.w) : '';
    const result = (L.result ? `<ul class="tb-ul">${L.result.map(t => `<li>${fmt(t)}</li>`).join('')}</ul>` : '') + (L.table ? tableHtml(L.table) : '');
    const learn = L.learn ? `<ul class="tb-ul">${L.learn.map(t => `<li>${fmt(t)}</li>`).join('')}</ul>` : '';
    return `<section class="tb-lab"><h4><span>탐구</span>${fmt(L.title)}</h4>
      <div class="tb-lab-in ${L.figSide ? 'side' : ''}">${L.figSide ? `<div>${part('과정', steps)}</div>${side}` : part('과정', steps) + side}</div>
      ${part('결과', result)}${part('알게 된 점', learn)}</section>`;
  }
  if (b.box) {
    const B = b.box, names = { life: '생활 속 과학', more: '더 알아보기', safe: '안전하게', lab3d: '3D 실험실' };
    return `<aside class="tb-box tb-box-${B.kind}"><h4><span>${names[B.kind]}</span>${fmt(B.title)}</h4><div class="tb-box-in ${B.fig ? 'has-fig' : ''}"><div>${(B.text || []).map(t => `<p>${fmt(t)}</p>`).join('')}</div>${B.fig ? figure(B.fig, B.cap, B.w) : ''}</div></aside>`;
  }
  return '';
}
// 바로 확인: 물음 속 (?) 자리에 답 칸을 넣고, 자리가 없으면 끝에 괄호를 붙인다. 번호는 꼭지 안에서 이어진다.
let quickNo = 0;
function quickHtml(list) {
  const slot = a => `<span class="tb-slot" style="--n:${Math.max(2, [...String(a)].length)}"><b>${teacher ? fmt(a) : ''}</b></span>`;
  return `<section class="tb-now"><h4>바로 확인</h4><ol>${list.map(it => {
    const a = [].concat(it.a); let k = 0;
    const text = it.q.includes('(?)') ? fmt(it.q).replace(/\(\?\)/g, () => slot(a[k++])) : `${fmt(it.q)}<span class="tb-paren">( <b>${teacher ? fmt(a.join(', ')) : ''}</b> )</span>`;
    return `<li class="${it.wide ? 'wide' : ''}"><i>${++quickNo}</i><div>${text}${it.fig ? figure(it.fig, it.cap, it.w) : ''}</div></li>`;
  }).join('')}</ol></section>`;
}
function railItem(r) {
  if (r.qr) return `<div class="tb-rail-qr"><img src="../assets/qr/${esc(r.qr)}.svg" alt="더 보기 QR"><b>${esc(r.text || '3D 실험과 영상')}</b><small>휴대폰 카메라로 비춰요</small></div>`;
  if (r.word) return `<div class="tb-rail-word"><b>${esc(r.word)}</b>${r.hanja ? `<small>${esc(r.hanja)}</small>` : ''}<p>${fmt(r.mean)}</p></div>`;
  if (r.plus) return `<div class="tb-rail-plus"><b>${esc(r.plus)}</b><p>${fmt(r.text)}</p></div>`;
  if (r.tip) return `<div class="tb-rail-tip"><span class="tb-face"><img src="../assets/docssam-${r.mood === 'praise' ? 'B3-praise' : r.mood === 'surprised' ? 'B1-surprised' : 'B2-thinking'}.webp" alt=""></span><b>독쌤 한마디</b><p>${fmt(r.tip)}</p></div>`;
  return '';
}
function conceptPage(lesson, p) {
  const main = p.blocks.map(block).join('');
  const words = (p.rail || []).filter(r => r.word), rest = (p.rail || []).filter(r => !r.word);
  const rail = `${words.length ? `<div class="tb-rail-sec"><h5>낱말 풀이</h5>${words.map(railItem).join('')}</div>` : ''}${rest.map(railItem).join('')}<div class="tb-rail-memo"><b>궁금한 점 · 메모</b></div>`;
  page('concept', `<div class="tb-concept-grid"><div class="tb-main">${main}</div><aside class="tb-rail">${rail}</aside></div>`, { lesson });
}

// ── 문제
const lines = (n, answer) => `<div class="tb-lines" style="--n:${n}">${'<i></i>'.repeat(n)}${teacher && answer ? `<p class="tb-model">${fmt(answer)}</p>` : ''}</div>`;
function choiceList(it) {
  const right = Array.isArray(it.a) ? it.a : [it.a];
  return `<ol class="tb-choices ${it.wide ? 'wide' : ''}">${it.choices.map((c, i) => `<li class="${teacher && right.includes(i) ? 'ok' : ''}"><i>${NUM[i]}</i><span>${fmt(c)}</span></li>`).join('')}</ol>`;
}
const answerText = it => it.choices ? (Array.isArray(it.a) ? it.a : [it.a]).map(i => NUM[i]).join(', ') : it.a;
function checkItem(it, n) {
  const tagHtml = it.tag ? `<span class="tb-tag tb-tag-${it.tag === '중요' ? 'key' : 'deep'}">${it.tag}</span>` : '';
  const bogi = it.bogi ? `<div class="tb-bogi"><span>보기</span><ul>${it.bogi.map((t, i) => `<li><i>${BOGI[i]}</i><div>${fmt(t)}</div></li>`).join('')}</ul></div>` : '';
  const paren = `<span class="tb-paren">( <b>${teacher ? fmt(answerText(it)) : ''}</b> )</span>`;
  const tail = it.choices ? '' : it.write ? lines(it.write, it.a) : '';
  return `<article class="tb-q"><div class="tb-qno">${pad(n)}${tagHtml}</div><div class="tb-qbody">
    <p class="tb-qt">${fmt(it.q)}${it.write ? '' : paren}</p>${it.given ? `<div class="tb-given">${it.given.map(t => `<p>${fmt(t)}</p>`).join('')}</div>` : ''}${it.fig ? figure(it.fig, it.cap, it.w) : ''}${it.table ? tableHtml(it.table) : ''}${bogi}${it.choices ? choiceList(it) : ''}${tail}</div></article>`;
}
function pathHtml(steps) {
  return steps ? `<div class="tb-path"><span>생각의 길</span>${steps.map((t, i) => `<div><i>${i + 1}</i>${fmt(t)}</div>`).join('<b></b>')}</div>` : '';
}
function essayItem(it, n) {
  const parts = it.parts ? it.parts.map(([label, n2, ans]) => `<div class="tb-part"><span>${esc(label)}</span>${lines(n2, ans)}</div>`).join('') : lines(it.lines || 3, it.a);
  const draw = it.draw ? `<div class="tb-draw" style="--h:${it.draw}mm"><span>${esc(it.drawLabel || '그림으로 나타내기')}</span></div>` : '';
  const rubric = teacher && it.rubric ? `<div class="tb-rubric"><b>채점 요소</b>${it.rubric.map(r => `<span>${fmt(r)}</span>`).join('')}</div>` : '';
  return `<article class="tb-e"><div class="tb-eno">${pad(n)}${it.tag ? `<span class="tb-tag tb-tag-deep">${it.tag}</span>` : ''}</div><div class="tb-ebody">
    <p class="tb-qt">${fmt(it.q)}</p>${it.given ? `<div class="tb-given">${it.given.map(t => `<p>${fmt(t)}</p>`).join('')}</div>` : ''}
    <div class="tb-e-media">${it.fig ? figure(it.fig, it.cap, it.w) : ''}${it.table ? tableHtml(it.table) : ''}</div>
    ${pathHtml(it.path)}${draw}${parts}${rubric}</div></article>`;
}

// ── 정답과 해설(쪽은 높이를 재어 가며 채운다)
function answerBlocks() {
  const out = [];
  const head = t => `<h3 class="tb-ah">${esc(t)}</h3>`;
  book.lessons.forEach(L => {
    if (!want('check', L.no) && !want('essay', L.no) && !want('steam', L.no)) return;
    out.push(`<h2 class="tb-al"><b>${L.no}</b>${esc(L.title)}</h2>`);
    const items = want('check', L.no) ? L.check.flatMap(p => p.items) : [];
    if (items.length) out.push(head('개념 다지기') + `<div class="tb-quick">${items.map((it, i) => `<span><i>${pad(i + 1)}</i>${fmt(plain(answerText(it)).length > 11 ? '풀이 참고' : answerText(it))}</span>`).join('')}</div>`);
    items.forEach((it, i) => out.push(`<div class="tb-a"><i>${pad(i + 1)}</i><p>${fmt(it.why)}</p></div>`));
    const essays = want('essay', L.no) ? L.essay.flatMap(p => p.items) : [];
    essays.forEach((it, i) => out.push(`${i ? '' : head('서술형 잡기')}<div class="tb-a"><i>${pad(i + 1)}</i><div><p class="tb-a-model"><em>모범 답안</em>${fmt(it.parts ? it.parts.map(([l, , a]) => `${l}: ${a}`).join('\n') : it.a)}</p>${it.rubric ? `<p class="tb-a-rub"><em>채점 요소</em>${it.rubric.map(fmt).join(' · ')}</p>` : ''}${it.why ? `<p>${fmt(it.why)}</p>` : ''}</div></div>`));
    (want('steam', L.no) ? L.steam.items : []).forEach((it, i) => out.push(`${i ? '' : head('융합 읽기')}<div class="tb-a"><i>${pad(i + 1)}</i><div><p class="tb-a-model"><em>${it.open ? '예시 답안' : '모범 답안'}</em>${fmt(it.a)}</p>${it.rubric ? `<p class="tb-a-rub"><em>채점 요소</em>${it.rubric.map(fmt).join(' · ')}</p>` : ''}${it.why ? `<p>${fmt(it.why)}</p>` : ''}</div></div>`));
  });
  if (want('make') || want('summary')) out.push(`<h2 class="tb-al"><b>+</b>창의 탐구 · 단원 정리</h2>`);
  ((want('make') && book.make.answers) || []).forEach((a, i) => out.push(`${i ? '' : head('창의 탐구')}<div class="tb-a"><i>${pad(i + 1)}</i><div><p class="tb-a-model"><em>예시 답안</em>${fmt(a)}</p></div></div>`));
  if (want('summary') && book.summary.mapAnswers) out.push(head('단원 정리') + `<div class="tb-a"><i>✎</i><div><p class="tb-a-model"><em>개념 지도</em>${fmt(book.summary.mapAnswers)}</p></div></div>`);
  blanks = [];
  return out;
}
async function flowAnswers(blocks) {
  let col = null;
  if (compose && !blocks.length) return;
  const newPage = () => {
    page('answers', `<div class="tb-acols"><div class="tb-acol"></div><div class="tb-acol"></div></div>`, { strip: false });
    $root.insertAdjacentHTML('beforeend', pages[pages.length - 1]);
    return [...$root.lastElementChild.querySelectorAll('.tb-acol')];
  };
  let cols = newPage(), ci = 0; col = cols[0];
  for (const html of blocks) {
    col.insertAdjacentHTML('beforeend', `<div class="tb-ablock">${html}</div>`);
    if (col.scrollHeight > col.clientHeight + 1 && col.children.length > 1) {
      const moved = [col.lastElementChild]; moved[0].remove();
      // 제목만 단 끝에 홀로 남기지 않는다
      while (col.children.length > 1 && col.lastElementChild.children.length === 1 && col.lastElementChild.firstElementChild.matches('.tb-al, .tb-ah')) { moved.unshift(col.lastElementChild); moved[0].remove(); }
      ci++; if (ci > 1) { cols = newPage(); ci = 0; }
      col = cols[ci]; col.append(...moved);
    }
  }
}

// ── 단원을 쪽으로 짠다
function build() {
  const B = book;
  // 단원 열기 2쪽
  page('open', `<div class="tb-open">
    <div class="tb-open-top"><span class="tb-open-no">${B.no}</span><div><small>${esc(B.sem)} 과학 · ${esc(B.domain)}</small><h1>${esc(B.title)}</h1></div></div>
    <p class="tb-open-q">${fmt(B.question)}</p>
    <figure class="tb-photo"><img src="${esc(B.photo.src)}" alt="${esc(B.photo.alt)}"><figcaption>${esc(B.photo.cap)}</figcaption></figure>
    <div class="tb-open-talk">${B.talk.map(t => `<div><b>${esc(t[0])}</b><p>${fmt(t[1])}</p></div>`).join('')}</div>
    <div class="tb-goals"><h3>이 단원에서 할 수 있게 될 것</h3><ol>${B.goals.map(t => `<li>${fmt(t)}</li>`).join('')}</ol></div>
  </div>`, { strip: false });
  page('open', `<div class="tb-open2">
    <h3 class="tb-h plain">배움의 연결</h3>
    <div class="tb-links">${[['이미 배웠어요', B.links.before], ['이번에 배워요', B.links.now], ['다음에 배워요', B.links.after]].map(([t, v], i) => `<div class="${i === 1 ? 'now' : ''}"><b>${t}</b><em>${esc(v[0])}</em><p>${fmt(v[1])}</p></div>`).join('<i></i>')}</div>
    <h3 class="tb-h plain">한눈에 보는 단원</h3>${figure('map', '')}
    <h3 class="tb-h plain">공부 계획</h3>
    <table class="tb-table tb-plan"><thead><tr><th>차례</th><th>공부할 내용</th><th>쪽</th><th>공부한 날</th><th>확인</th></tr></thead><tbody>${B.plan.map(r => `<tr><th>${esc(r[0])}</th><td>${fmt(r[1])}</td><td>${esc(r[2])}</td><td>월 &nbsp;&nbsp; 일</td><td><span class="tb-check"></span></td></tr>`).join('')}</tbody></table>
    <div class="tb-std"><b>2022 개정 교육과정 성취기준</b>${B.standards.map(s => `<p><i>[${esc(s.code)}]</i>${esc(s.text)}</p>`).join('')}</div>
  </div>`, { strip: false });

  B.lessons.forEach((L, li) => {
    hNo = 0; mark(`${li + 1}`);
    L.concept.forEach((p, i) => { mark(`${li + 1}.${i + 1}`); conceptPage(L, p); });
    let n = 0;
    mark(`${li + 1}.check`);
    const qs = L.check.flatMap(p => p.items);
    for (let i = 0; i < qs.length; i += 4) page('check', `<div class="tb-qcols">${qs.slice(i, i + 4).map(it => `<div class="tb-qcell">${checkItem(it, ++n)}</div>`).join('')}</div>`, { lesson: L });
    n = 0;
    L.essay.forEach(p => page('essay', `<div class="tb-essays">${p.items.map(it => essayItem(it, ++n)).join('')}</div>`, { lesson: L }));
    const S = L.steam;
    const q = (it, i) => `<article class="tb-e"><div class="tb-eno">${pad(i + 1)}${it.open ? '<span class="tb-tag tb-tag-open">논술형</span>' : ''}</div><div class="tb-ebody"><p class="tb-qt">${fmt(it.q)}</p>${pathHtml(it.path)}${lines(it.lines || 2, it.a)}${teacher && it.rubric ? `<div class="tb-rubric"><b>채점 요소</b>${it.rubric.map(r => `<span>${fmt(r)}</span>`).join('')}</div>` : ''}</div></article>`;
    page('steam', `<div class="tb-concept-grid"><div class="tb-main">
      <div class="tb-steam-head"><small>${esc(S.kicker)}</small><h2>${fmt(S.title)}</h2></div>
      <div class="tb-passage">${S.paras.map(t => `<p>${fmt(t)}</p>`).join('')}</div>
      ${figure(S.fig, S.cap)}
      <div class="tb-essays">${q(S.items[0], 0)}</div></div>
      <aside class="tb-rail"><div class="tb-rail-sec"><h5>낱말 풀이</h5>${S.words.map(railItem).join('')}</div><div class="tb-rail-memo"><b>읽으면서 메모하기</b></div>
      <div class="tb-rail-link"><b>이 글에 담긴 것</b>${S.keys.map(k => `<span><i>${esc(k[0])}</i>${esc(k[1])}</span>`).join('')}</div></aside></div>`, { lesson: L, strip: false });
    page('steam', `<div class="tb-essays tb-essays-w">${S.items.slice(1).map((it, i) => q(it, i + 1)).join('')}
      <div class="tb-wider"><b>생각 넓히기</b><p>${fmt(S.wider)}</p>${lines(3)}</div></div>`, { lesson: L, strip: false });
  });

  B.lessons.forEach((L, i) => { const next = at[`${i + 2}`] || pages.length + 1; ends[`${i + 1}`] = next - 1; });
  // 창의 탐구 2쪽
  mark('make');
  const M = B.make;
  page('make', `<div class="tb-make">
    <div class="tb-steam-head"><small>${esc(M.kicker)}</small><h2>${fmt(M.title)}</h2></div>
    <div class="tb-story">${M.story.map(t => `<p>${fmt(t)}</p>`).join('')}</div>
    <div class="tb-kit"><b>준비물</b>${M.kit.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    <h3 class="tb-h plain">만드는 차례</h3>
    <div class="tb-steps">${M.steps.map((s, i) => `<div><i>${i + 1}</i>${fig(s.fig)}<p>${fmt(s.t)}</p></div>`).join('')}</div>
    <aside class="tb-box tb-box-safe"><h4><span>안전하게</span>${fmt(M.safe[0])}</h4><div class="tb-box-in"><div>${M.safe.slice(1).map(t => `<p>${fmt(t)}</p>`).join('')}</div></div></aside>
    <div class="tb-why"><b>왜 이렇게 만들까요?</b>${M.why.map(t => `<p>${fmt(t)}</p>`).join('')}</div>
  </div>`, { strip: false });
  page('make', `<div class="tb-make">
    <h3 class="tb-h plain">시험하고 고치기</h3><p class="tb-p">${fmt(M.test.lead)}</p>${tableHtml(M.test.table)}
    <h3 class="tb-h plain">${fmt(M.design.title)}</h3><p class="tb-p">${fmt(M.design.lead)}</p>
    <div class="tb-design"><div class="tb-draw" style="--h:62mm"><span>${esc(M.design.draw)}</span></div>
      <div class="tb-design-side">${M.design.fields.map(f => `<div><b>${esc(f)}</b>${lines(2)}</div>`).join('')}</div></div>
    <div class="tb-essays">${M.think.map((t, i) => `<article class="tb-e"><div class="tb-eno">${pad(i + 1)}</div><div class="tb-ebody"><p class="tb-qt">${fmt(t)}</p>${lines(2, (M.answers || [])[i])}</div></article>`).join('')}</div>
  </div>`, { strip: false });

  ends.make = pages.length;
  // 단원 정리 2쪽
  mark('summary');
  const S = B.summary;
  page('summary', `<div class="tb-sum">${S.sections.map((s, i) => `<section class="tb-sum-sec"><h3><i>${i + 1}</i>${esc(s.h)}</h3><div class="${s.fig ? 'has-fig' : ''}"><ul class="tb-ul">${s.ul.map(t => `<li>${fmt(t)}</li>`).join('')}</ul>${s.fig ? figure(s.fig, s.cap, s.w) : ''}</div>${s.figBelow ? figure(s.figBelow, '', s.w) : ''}</section>`).join('')}</div>`);
  page('summary', `<div class="tb-sum2">
    <h3 class="tb-h plain">개념 지도 완성하기</h3><p class="tb-p">${fmt(S.mapLead)}</p>${figure(['map', { blank: true, answer: teacher }], '')}
    <h3 class="tb-h plain">스스로 확인하기</h3>
    <table class="tb-table tb-self"><thead><tr><th>할 수 있나요?</th><th>잘해요</th><th>보통</th><th>더 연습</th><th>다시 볼 쪽</th></tr></thead><tbody>${S.self.map(r => `<tr><td>${fmt(r[0])}</td><td><span class="tb-check"></span></td><td><span class="tb-check"></span></td><td><span class="tb-check"></span></td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>
    <div class="tb-oneline"><b>이 단원을 한 문장으로</b><p>${fmt(S.oneLead)}</p>${lines(2, S.one)}</div>
    <aside class="tb-box tb-box-lab3d"><h4><span>${esc(S.lab.label || '3D 실험실')}</span>${fmt(S.lab.title)}</h4><div class="tb-box-in"><div>${S.lab.text.map(t => `<p>${fmt(t)}</p>`).join('')}<p class="tb-url">${esc(S.lab.url)}</p></div></div></aside>
  </div>`, { strip: false });
  ends.summary = pages.length;
  fillPageNumbers();
}
function fillPageNumbers() {
  pages.forEach((h, i) => { pages[i] = h.replace(/\{@([\w.]+)(~)?([\w.]*)\}/g, (_, a, dash, b) => { if (!at[a]) console.warn('쪽 이름 없음', a); const n = b ? `${at[a]}~${(book?.stage === 'middle' && ends[b]) || at[b]}` : dash ? `${at[a]}~${ends[a]}` : `${at[a]}`; return compose ? `<span data-ref="${n}">${n}</span>` : n; }); }); // 묶음 책은 새 쪽 번호로 바꿔야 해서 표시해 둔다
}

// 쪽마다 글씨 크기(0.9~1.14배)와 사이 간격을 맞춰, 넘치지도 비지도 않게 한다.
const mm = 96 / 25.4;
function spread(kids, rest, cap) {
  if (!kids.length || rest <= 0) return;
  const add = Math.min(rest / kids.length, cap * mm);
  kids.forEach(k => { k.style.marginTop = parseFloat(getComputedStyle(k).marginTop) + add + 'px'; });
}
function fitPages() {
  $root.querySelectorAll('.tb-page').forEach(pg => {
    if (pg.matches('.k-answers') || pg.querySelector('.md-flow')) return;
    const body = pg.querySelector('.tb-body'), H = body.clientHeight;
    const cols = body.querySelector('.tb-qcols');
    if (cols) {
      const cells = [...cols.children];
      for (let z = 1.12; z >= 0.86; z -= 0.02) { cols.style.setProperty('--z', z.toFixed(2)); if (cells.every(c => c.scrollHeight <= c.clientHeight + 1)) break; }
      // 칸에 자리가 남으면 그림을 칸 폭까지 키운다.
      cells.forEach(c => { for (const f of c.querySelectorAll('.tb-fig')) { const w = f.style.getPropertyValue('--w'); if (!w) continue; for (const t of ['100%', '94%', '88%']) { if (parseFloat(t) <= parseFloat(w)) break; f.style.setProperty('--w', t); if (c.scrollHeight <= c.clientHeight + 1) break; f.style.setProperty('--w', w); } } });
      cells.forEach(c => { if (c.scrollHeight > c.clientHeight + 1) c.dataset.over = '1'; });
      return;
    }
    const el = body.querySelector('.tb-main') || body.firstElementChild;
    if (!el || el.classList.contains('tb-open')) return;
    el.style.height = 'auto'; el.style.alignSelf = 'start';
    let z = book.stage === 'middle' ? 1.06 : 1.14; // 중등은 글씨를 키워 채우지 않는다
    const tall = () => el.getBoundingClientRect().height / (parseFloat(getComputedStyle($root).zoom) || 1);
    for (; z >= 0.86; z -= 0.02) { el.style.zoom = z; if (tall() <= H) break; }
    el.dataset.z = z.toFixed(2);
    // 쓰는 줄이 있는 쪽은 남는 자리만큼 줄을 더 준다(칸마다 두 줄까지).
    const wr = [...el.querySelectorAll('.tb-lines')].filter(w => !w.closest('.md-fix'));
    if (wr.length) for (let r = 0; r < 2; r++) for (const w of wr) { w.insertAdjacentHTML('afterbegin', '<i></i>'); if (tall() > H - 12 * mm) { w.firstElementChild.remove(); } }
    let kids = [...el.children].slice(1);
    if (el.classList.contains('tb-main')) kids = kids.filter(k => k.matches('.tb-h,.tb-lab,.tb-box,.tb-essays') && !(k.previousElementSibling?.matches('.tb-h') && !k.matches('.tb-h')));
    else if (el.matches('.tb-open2,.tb-make,.tb-sum2')) kids = kids.filter(k => !k.previousElementSibling?.matches('.tb-h'));
    spread(kids, (H - tall()) / z - 1, el.matches('.tb-essays') ? 16 : 12);
  });
}
// 교사용: 모범 답안이 답 줄보다 길면 칸 높이는 그대로 두고 그 칸의 줄 간격(과 글자)을 좁혀 넣는다. 아래 글과 겹치지 않게.
function fitModels() {
  for (const m of $root.querySelectorAll('.tb-lines > .tb-model')) {
    const box = m.parentElement, H = box.clientHeight;
    if (!H || m.scrollHeight <= H + 4) continue;
    const size = parseFloat(getComputedStyle(m).fontSize);
    for (let k = box.querySelectorAll(':scope > i').length + 1; k <= 14; k++) {
      const lh = H / k, fs = Math.min(size, lh * .8);
      if (fs < 10) break;
      box.style.setProperty('--lh', `${lh}px`);
      box.querySelectorAll(':scope > i').forEach(i => i.remove());
      box.insertAdjacentHTML('afterbegin', '<i></i>'.repeat(k));
      m.style.fontSize = `${fs}px`;
      if (m.scrollHeight <= H + 4) break;
    }
  }
}
function fit() {
  const w = 210 * 96 / 25.4 + 32;
  document.documentElement.style.setProperty('--zoom', Math.min(1, window.innerWidth / w));
}
async function main() {
  try {
    [{ book }, { FIG }] = await Promise.all([import(`../data/textbook/${unit}.js?v=${V}`), import(`../data/textbook/${unit}.figures.js?v=${V}`)]);
  } catch (e) { $root.innerHTML = '<p class="tb-msg">이 단원의 새 교재는 아직 준비 중이에요.</p>'; console.error(e); return; }
  document.title = `${book.sem} ${book.no}단원 ${book.title} · 지필드 과학`;
  document.body.dataset.mode = mode;
  await Promise.all([...document.fonts].map(f => f.load().catch(() => {}))); // 높이를 재기 전에 글꼴을 모두 불러온다
  // 수능형 문제는 단원마다 따로 둔 파일(<단원>.mock.js)에서 가져온다. 없으면 그 쪽이 안 생긴다.
  const mock = book.stage === 'middle' ? await import(`../data/textbook/${unit}.mock.js?v=${V}`).catch(() => null) : null;
  if (mock) { book.mock = mock.MOCK; Object.assign(FIG, mock.FIG); SECTIONS.mock[0] = `${book.mock.label} 문제`; }
  const middle = book.stage === 'middle' ? await import(`./middle.js?v=${V}`) : null;
  if (middle) {
    BOGI = 'ㄱㄴㄷㄹㅁ'; document.body.classList.add('is-middle'); if (teacher) document.body.classList.add('is-teacher');
    await document.fonts.ready;
    middle.use({ unit, book, mode, teacher, esc, pad, fmt, fig, figure, tableHtml, block, page, pages, mark, at, ends, fillPageNumbers, lines, checkItem, answerText, pathHtml, conceptPage, railItem, $root, startLesson() { hNo = 0; quickNo = 0; }, want });
  }
  if (mode !== 'answers') { if (middle) middle.build(); else build(); }
  $root.innerHTML = pages.join('');
  await document.fonts.ready;
  fitPages();
  if (mode !== 'student' || (compose && params.get('ans') === '1')) await flowAnswers(middle ? middle.answers() : answerBlocks());
  fitModels();
  const over = [...$root.querySelectorAll('.tb-page')].filter(p => { const b = p.querySelector('.tb-body'); return b.scrollHeight > b.clientHeight + 2 || p.querySelector('[data-over]') || [...p.querySelectorAll('.tb-acol')].some(c => c.scrollHeight > c.clientHeight + 2); }).map(p => +p.dataset.no);
  over.forEach(n => $root.querySelector(`.tb-page[data-no="${n}"]`).classList.add('over'));
  if (over.length) console.warn('넘친 쪽', over);
  window.__tb = { pages: $root.querySelectorAll('.tb-page').length, over, ready: true };
  const tools = document.getElementById('tb-tools');
  tools.querySelector('h1').textContent = `${book.sem} ${book.no}단원 ${book.title}`;
  tools.querySelectorAll('a[data-mode]').forEach(a => { a.href = `?unit=${unit}&mode=${a.dataset.mode}`; a.classList.toggle('on', a.dataset.mode === mode); });
  tools.querySelector('button').onclick = () => window.print();
  // 실험노트(교재와 따로 인쇄하는 워크북): 초등은 단원 자료로, 중·고등은 교재 탐구에서 짠다.
  if (/^s\d\d-u\d\d$/.test(unit) || book.stage === 'middle') tools.querySelector('button').insertAdjacentHTML('beforebegin', `<a href="workbook.html?unit=${unit}&mode=${mode === 'teacher' ? 'teacher' : 'student'}">실험노트</a>`);
  // 중·고등 단원은 화면에서 한 장씩 공부하는 「스스로 공부하기」가 있다(study/).
  if (book.stage === 'middle' && !compose) tools.querySelector('button').insertAdjacentHTML('beforebegin', `<a href="../study/?unit=${unit}">스스로 공부하기</a>`);
  fit(); window.addEventListener('resize', fit);
}
main();
