// 독쌤의 실험노트(교재와 따로 인쇄하는 A4 워크북). 지면 부품은 교재(textbook.css)와 같은 것을 쓴다. 주소: textbook/workbook.html?unit=s41-u01&mode=student|teacher
// 탐구 제목·과정·그림은 교재 자료에서, 적는 칸은 data/workbook/<단원>.js에서 가져온다.
const params = new URLSearchParams(location.search);
const unit = /^[a-z0-9-]+$/.test(params.get('unit') || '') ? params.get('unit') : 's41-u01';
const teacher = params.get('mode') === 'teacher';
const V = '2';
const $root = document.getElementById('tb');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ans = a => teacher ? `<em class="wb-a">${esc(a)}</em>` : '';
const blank = s => esc(s).replace(/\{\{(.+?)\}\}/g, (_, a) => `<span class="wb-blank" style="--n:${Math.max(3, [...a].length + 1)}">${teacher ? `<em class="wb-a">${a}</em>` : ''}</span>`);
const cell = c => typeof c === 'string' && c.startsWith('?') ? `<td>${ans(c.slice(1))}</td>` : `<td>${esc(c)}</td>`;
const table = t => `<table class="tb-table wb-table"><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(cell).join('')}</tr>`).join('')}</tbody></table>`;
const h = (name, extra = '') => `<h3 class="wb-h">${esc(name)}${extra}</h3>`;
// 쓰는 칸. grow가 있으면 남는 자리를 차지한다. 줄은 무늬가 아니라 실제 선(뷰어에서 색 면으로 깨지지 않게).
const lines = (n, a, grow) => `<div class="wb-lines${grow ? ' grow' : ''}" style="--n:${n}">${'<i></i>'.repeat(grow ? 36 : n)}${ans(a || '')}</div>`;
const num = (t, n) => `<h3 class="tb-h wb-h"><i>${n}</i>${esc(t[0])}${t[1] ? `<small>${esc(t[1])}</small>` : ''}</h3>`;
const part = (label, inner) => `<div class="tb-lab-part wb-part"><span class="tb-pill">${label}</span><div>${inner}</div></div>`;
const drawBox = (label, cls = 'grow') => `<div class="wb-box ${cls}"><b>${esc(label)}</b></div>`;
const graph = () => { const v = Array.from({ length: 31 }, (_, i) => `M${i * 6} 0V84`).join(''), h = Array.from({ length: 15 }, (_, i) => `M0 ${i * 6}H180`).join(''); return `<div class="wb-graph grow"><svg viewBox="0 0 180 84" preserveAspectRatio="none"><path d="${v}${h}" fill="none" stroke="#d8ccb0" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M0 0V84H180" fill="none" stroke="#191511" stroke-width="2.4" vector-effect="non-scaling-stroke"/></svg></div>`; };

let book, W, QR = new Map();
const pages = [];
function page(tab, crumb, body, cls = '') {
  // cls: 교재와 같은 꼭지 색(c-navy·c-green·c-blue·c-rose)
  const no = pages.length + 1;
  pages.push(`<section class="tb-page wb-page ${no % 2 ? 'odd' : 'even'} ${cls}" data-no="${no}">
    <header class="tb-head"><div class="tb-tab">${esc(tab)}</div><div class="tb-crumb">${crumb}</div><div class="tb-unit">${esc(book.sem)} · ${book.no}단원 ${esc(book.title)}</div></header>
    <div class="tb-body wb-body">${body}</div>
    <footer class="tb-foot"><span class="tb-no">${no}</span><span class="tb-brand">지필드 과학 ${esc(book.sem)} · ${esc(W.title)}</span>${teacher ? '<span class="tb-ed">교사용</span>' : ''}</footer>
  </section>`);
}
const crumb = (no, title) => `<b>${no}</b><span>${esc(title)}</span>`;
const pad = n => String(n).padStart(2, '0');

function cover() {
  pages.push(`<section class="tb-page wb-page wb-cover odd" data-no="1">
    <div class="wb-cover-top"><span class="tb-tab">지필드 과학 ${esc(book.sem)}</span></div>
    <h1><span>독쌤의</span> 실험노트</h1>
    <p class="wb-unitname"><b>${book.no}</b><span>${esc(book.title)}</span></p>
    <figure class="wb-photo"><img src="${esc(book.photo.src)}" alt="${esc(book.photo.alt)}"></figure>
    <div class="wb-talk">${(book.talk || []).map(([n, t]) => `<div><b>${esc(n)}</b><p>${esc(t)}</p></div>`).join('')}</div>
    <p class="wb-lead">${esc(W.lead)}</p>
    <div class="wb-name"><span>학년 · 반</span><i></i><span>이름</span><i></i></div>
  </section>`);
}
function guide() {
  page('쓰는 법', `<span>이 노트를 쓰는 방법</span>`, `
    <ol class="wb-flow">
      <li><b>예상하기</b><p>실험하기 전에 먼저 적어요. 틀려도 괜찮아요. 예상은 지우지 않아요.</p></li>
      <li><b>실험하기</b><p>과정을 하나씩 하고 □에 표시해요. 조심할 것을 먼저 읽어요.</p></li>
      <li><b>본 대로 적기</b><p>짐작하지 않고 눈으로 본 것, 센 것, 잰 것을 적어요.</p></li>
      <li><b>알게 된 점 쓰기</b><p>표에 적은 결과를 보고 빈칸과 물음에 답해요. 예상과 비교해요.</p></li>
    </ol>
    ${num(['이렇게 적으면 좋아요'], 1)}
    <table class="tb-table wb-table wb-good"><thead><tr><th>아쉬운 기록</th><th>좋은 기록</th></tr></thead><tbody>
      <tr><td>클립이 많이 붙었다.</td><td>막대자석 왼쪽 끝에 클립이 9개 붙었다.</td></tr>
      <tr><td>자석이 움직였다.</td><td>N극을 N극에 가까이 하니 연필 위 자석이 반대쪽으로 밀려났다.</td></tr>
      <tr><td>예상이 틀려서 지웠다.</td><td>예상과 달랐다. 알루미늄 캔은 금속인데 붙지 않았다.</td></tr>
    </tbody></table>
    ${num(['이 단원에서 만나는 자석'], 2)}<figure class="wb-fig wb-kinds">${W.figs.kinds()}</figure>
    ${num(['실험할 때 지킬 것'], 3)}
    <aside class="wb-safety"><ul><li>자석과 클립을 입에 넣지 않아요.</li><li>자석을 휴대 전화, 컴퓨터, 카드 가까이에 두지 않아요.</li><li>센 자석은 손가락이 끼이지 않게 천천히 다뤄요.</li><li>실험이 끝나면 클립의 수를 세어 제자리에 둬요.</li></ul></aside>`, 'c-navy');
}
function toc(start) {
  const rows = [...W.labs.map((L, i) => [pad(i + 1), L.lab, start + i * 2]), ['만들기', book.make.title, start + W.labs.length * 2], ['나의 탐구', '내가 정한 탐구', start + W.labs.length * 2 + 2]];
  page('차례', `<span>나의 탐구 기록</span>`, `<table class="tb-table wb-table wb-toc"><thead><tr><th>탐구</th><th>제목</th><th>쪽</th><th>한 날짜</th><th>확인</th></tr></thead><tbody>
    ${rows.map(([n, t, p]) => `<tr><th>${esc(n)}</th><td class="t">${esc(t)}</td><td class="p">${p}</td><td></td><td></td></tr>`).join('')}</tbody></table>`, 'c-navy');
}
const meta = () => `<p class="wb-meta"><span>한 날짜</span><i></i><span>함께 한 친구</span><i></i></p>`;
function labPages(L, i, src) {
  const no = pad(i + 1), steps = L.steps || src.steps, qr = QR.get(L.lab);
  const rail = `
    <div class="tb-rail-sec"><h5>준비물</h5><ul class="wb-kit">${L.kit.map(k => `<li><u></u>${esc(k)}</li>`).join('')}</ul></div>
    ${L.safe ? `<div class="wb-safe"><b>조심해요</b><p>${esc(L.safe)}</p></div>` : ''}
    ${qr ? `<div class="tb-rail-qr"><img src="../assets/qr/${esc(qr)}.svg" alt="3D 실험 QR"><b>3D로 해 보기</b><small>휴대폰 카메라로 비춰요</small></div>` : ''}
    ${L.tip ? `<div class="tb-rail-tip"><span class="tb-face"><img src="../assets/docssam-B2-thinking.webp" alt=""></span><b>독쌤 한마디</b><p>${esc(L.tip)}</p></div>` : ''}
    <div class="tb-rail-memo"><b>궁금한 점 · 메모</b></div>`;
  page('실험노트', crumb(no, L.short), `<div class="tb-concept-grid">
    <div class="tb-main wb-col">
      ${meta()}
      <section class="tb-lab wb-lab"><h4><span>탐구 ${no}</span>${esc(L.lab)}</h4>
        ${part('과정', `<ol class="wb-steps">${steps.map((t, k) => `<li><u></u><i>${k + 1}</i><span>${esc(t)}</span></li>`).join('')}</ol>`)}
        ${L.fig ? `<figure class="wb-fig wb-before">${L.fig()}<figcaption>실험하기 전 모습</figcaption></figure>` : ''}
      </section>
      <div class="wb-guess"><h4>나의 예상</h4><p class="wb-ask">${esc(L.predict.q)}</p>${lines(3, `예) ${L.predict.a}`)}</div>
      ${drawBox('예상을 그림으로')}
    </div>
    <aside class="tb-rail">${rail}</aside></div>`);
  page('실험노트', crumb(no, L.short), `
    ${num(['관찰 결과', '본 대로, 센 대로 적어요'], 1)}${table(L.table)}
    ${L.draw ? `<p class="wb-ask">${esc(L.draw.title)}</p><div class="wb-draws" style="--c:${L.draw.boxes.length}">${L.draw.boxes.map(([n, f]) => `<div><b>${esc(n)}</b>${f()}</div>`).join('')}</div>`
      : drawBox('관찰한 모습 (이름도 써요)')}
    ${num(['생각해 보기'], 2)}${L.ask.map(([q, a], k) => `<p class="wb-ask wb-q"><i>${k + 1}</i>${esc(q)}</p>${lines(L.draw ? 2 : 3, a, !!L.draw)}`).join('')}
    <div class="wb-learn"><b>알게 된 점</b><p>${blank(L.learn)}</p></div>
    <p class="wb-check"><b>내 예상과 결과는</b><span><u></u>같았어요</span><span><u></u>달랐어요</span><span class="w">다른 까닭</span><i></i></p>`);
}
function makePages() {
  const M = book.make;
  page('만들기', crumb('만들기', M.title), `
    ${meta()}
    <div class="wb-story">${M.story.map(t => `<p>${esc(t)}</p>`).join('')}</div>
    ${num(['준비물', '챙긴 것에 표시해요'], 1)}<ul class="wb-kit row">${M.kit.map(k => `<li><u></u>${esc(k)}</li>`).join('')}</ul>
    ${num(['만드는 순서'], 2)}<div class="wb-make">${M.steps.map((s, i) => `<div><i>${i + 1}</i>${W.figs[s.fig]()}<p>${esc(s.t)}</p></div>`).join('')}</div>
    <div class="wb-safe wide"><b>${esc(M.safe[0])}</b><p>${esc(M.safe.slice(1).join(' '))}</p></div>
    ${num(['시험하기'], 3)}<p class="wb-ask">${esc(M.test.lead)}</p>
    <table class="tb-table wb-table"><thead><tr>${M.test.table.head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${M.test.table.rows.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`, 'c-green');
  page('만들기', crumb('만들기', M.design.title), `
    <div class="wb-story"><p>${esc(M.design.lead)}</p></div>
    ${drawBox(M.design.draw)}
    ${M.design.fields.map(f => `<p class="wb-ask">${esc(f)}</p>${lines(2)}`).join('')}
    ${num(['생각해 보기'], 1)}${M.think.map((q, k) => `<p class="wb-ask wb-q"><i>${k + 1}</i>${esc(q)}</p>${lines(2, M.answers[k])}`).join('')}`, 'c-green');
}
function ownPages() {
  const O = W.own, E = O.example;
  page('나의 탐구', crumb('나', '내가 정한 탐구'), `
    <div class="wb-ideas"><b>이런 것이 궁금할 수 있어요</b>${O.ideas.map(t => `<p>${esc(t)}</p>`).join('')}</div>
    ${num(['궁금한 점'], 1)}${lines(2, `예) ${E.motive}`)}
    ${num(['탐구 문제', '「~하면 ~은 어떻게 될까?」'], 2)}${lines(2, `예) ${E.question}`)}
    ${num(['나의 예상과 그렇게 생각한 까닭'], 3)}${lines(3, `예) ${E.predict}`, true)}
    ${num(['바꿀 것 · 같게 할 것 · 잴 것', '바꾸는 것은 한 가지만'], 4)}
    <table class="tb-table wb-table wb-vars"><tbody>${['바꿀 것', '같게 할 것', '잴 것 (셀 것)'].map((n, i) => `<tr><th>${n}</th><td>${ans(`예) ${E.vars[i]}`)}</td></tr>`).join('')}</tbody></table>
    ${num(['준비물'], 5)}${lines(2)}`, 'c-blue');
  page('나의 탐구', crumb('나', '내가 정한 탐구'), `
    ${num(['실험 순서', '다른 사람이 따라 할 수 있게'], 6)}${lines(4)}
    ${num(['결과 표', '세 번 해 보고 적어요'], 7)}<table class="tb-table wb-table"><thead><tr><th>바꾼 것</th><th>1회</th><th>2회</th><th>3회</th></tr></thead><tbody>${'<tr><th></th><td></td><td></td><td></td></tr>'.repeat(3)}</tbody></table>
    ${num(['그래프로 나타내기', '아래에 바꾼 것, 왼쪽에 잰 수'], 8)}${graph()}
    ${num(['알게 된 점', '결과 표를 보고 써요'], 9)}${lines(3)}
    ${num(['더 해 보고 싶은 것'], 10)}${lines(2)}`, 'c-blue');
}
function lastPage() {
  page('마무리', `<span>탐구를 마치며</span>`, `
    ${num(['스스로 돌아보기'], 1)}
    <table class="tb-table wb-table wb-self"><thead><tr><th>나는</th><th>잘했어요</th><th>보통이에요</th><th>더 해 볼래요</th></tr></thead><tbody>
    ${['실험하기 전에 예상을 적었어요.', '본 것과 센 것을 그대로 적었어요.', '결과를 보고 알게 된 점을 썼어요.', '친구와 순서를 지켜 실험했어요.', '실험 도구를 안전하게 다뤘어요.'].map(t => `<tr><td class="t">${t}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>
    ${num(['가장 기억에 남는 탐구와 그 까닭'], 2)}${lines(4, '', true)}
    ${num(['새로 생긴 궁금한 점'], 3)}${lines(3)}
    ${drawBox('선생님, 부모님의 한마디', '')}`, 'c-rose');
}

async function main() {
  try {
    const [t, f, w] = await Promise.all([import(`../data/textbook/${unit}.js?v=${V}`), import(`../data/textbook/${unit}.figures.js?v=${V}`), import(`../data/workbook/${unit}.js?v=${V}`)]);
    book = t.book; W = { ...w.workbook, figs: f.FIG };
  } catch (e) { $root.innerHTML = '<p class="tb-msg">이 단원의 워크북은 아직 준비 중이에요.</p>'; console.error(e); return; }
  const srcLabs = new Map(book.lessons.flatMap(l => l.concept.flatMap(c => c.blocks.filter(b => b.lab).map(b => [b.lab.title, b.lab]))));
  // 탐구가 실린 쪽 옆단의 QR을 그대로 쓴다.
  for (const l of book.lessons) { const code = l.concept.flatMap(c => c.rail || []).find(r => r.qr)?.qr; for (const c of l.concept) for (const b of c.blocks) if (b.lab && code) QR.set(b.lab.title, code); }
  document.title = `${book.sem} ${book.no}단원 ${book.title} · ${W.title} · 지필드 과학`;
  cover(); guide(); toc(4);
  // 탐구마다 펼친 두 쪽(왼쪽 짝수 쪽: 하기 전, 오른쪽: 결과)
  W.labs.forEach((L, i) => { const src = srcLabs.get(L.lab); if (!src) throw new Error(`교재에 없는 탐구: ${L.lab}`); labPages(L, i, src); });
  makePages(); ownPages(); lastPage();
  $root.innerHTML = pages.join('');
  await Promise.all(['500', '700', '800'].map(w => document.fonts.load(`${w} 12px "GF Sans"`)));
  await document.fonts.ready;
  const over = [...$root.querySelectorAll('.wb-body')].filter(b => b.scrollHeight > b.clientHeight + 2).map(b => +b.parentNode.dataset.no);
  over.forEach(n => $root.querySelector(`.tb-page[data-no="${n}"]`).classList.add('over'));
  if (over.length) console.warn('넘친 쪽', over);
  const tools = document.getElementById('tb-tools');
  tools.querySelector('h1').textContent = `${book.sem} ${book.no}단원 ${book.title} · ${W.title}`;
  tools.querySelectorAll('a[data-mode]').forEach(a => { a.href = `?unit=${unit}&mode=${a.dataset.mode}`; a.classList.toggle('on', (a.dataset.mode === 'teacher') === teacher); });
  tools.querySelector('a[data-book]').href = `./?unit=${unit}`;
  tools.querySelector('button').onclick = () => window.print();
  const fit = () => document.documentElement.style.setProperty('--zoom', Math.min(1, window.innerWidth / (210 * 96 / 25.4 + 32)));
  fit(); window.addEventListener('resize', fit);
  window.__tb = { pages: pages.length, over, ready: true };
}
main();
