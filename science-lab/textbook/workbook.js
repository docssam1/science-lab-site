// G-Science 실험노트(교재와 따로 인쇄하는 A4 워크북). 지면 부품은 교재(textbook.css)와 같은 것을 쓴다. 주소: textbook/workbook.html?unit=s41-u01&mode=student|teacher
// 탐구 제목·과정·그림은 교재 자료에서, 적는 칸은 data/workbook/<단원>.js에서 가져온다.
const params = new URLSearchParams(location.search);
const unit = /^[a-z0-9-]+$/.test(params.get('unit') || '') ? params.get('unit') : 's41-u01';
const teacher = params.get('mode') === 'teacher';
const V = '12';
// 아이가 쓰는 줄 간격·표 칸 높이(mm): 3·4학년 11, 5·6학년 10. 쪽이 모자라 줄여도 LINE_MIN 아래로는 안 내린다.
const LINE_MIN = 10;
const LINE = /^s[34]/.test(unit) ? 11 : LINE_MIN;
// 중·고등 단원은 자료 파일 없이 교재 자료로 짠다(workbook-middle.js). 쓰는 줄·표 칸은 9mm.
const MID = !/^s\d\d-u\d\d$/.test(unit);
const line = MID ? 9 : LINE, lineMin = MID ? 9 : LINE_MIN;
const MM = 96 / 25.4;
const SKETCH = [60, 75];   // 「예상을 그림으로」 칸 높이(mm)
const SEE = [30, 75];      // 「관찰한 모습」 칸 높이(mm)
// 작은 「실험하기 전 모습」: 그려진 높이가 under보다 낮고 폭이 칸의 절반이 안 되면 to까지 키운다. 자리가 모자라면 예상 그림 칸을 sketch까지 줄인다(mm).
const SMALL = { under: 33, to: 40, sketch: 55 };
const $root = document.getElementById('tb');
// 수와 단위(10 cm, 100 mL) 사이는 줄바꿈 없는 빈칸으로 바꿔 줄이 갈리지 않게 한다. 그림(SVG) 속 글은 거치지 않는다.
const UNIT = /(\d) (?=(?:℃|°|%|(?:cm|mm|km|mL|kWh|Wh|ppm|kg|m|g|L|V|A|W|N|h|s|t)(?![A-Za-z극])|(?:초|분|시간|개|번|회|장|방울|숟가락|컵|칸|쪽|명|가지)(?![가-힣])|(?:초|분|시간|개|번|회|장|방울|숟가락|컵|칸|쪽|명|가지)(?:쯤|씩|을|를|이|가|은|는|의|에|도|만|마다|까지|동안|뒤|후)(?![가-힣])))/g;
const esc = s => String(s ?? '').replace(UNIT, '$1\u00a0').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ans = a => teacher ? `<em class="wb-a">${esc(a)}</em>` : '';
// 빈칸: 여섯 글자 이하이고 띄어쓰기가 없으면 글자 칸(한 글자에 한 칸), 길면 밑줄. 빈칸 뒤 조사는 빈칸과 한 덩어리.
const slot = a => [...a].length <= 6 && !/\s/.test(a)
  ? `<span class="wb-cells">${[...a].map(c => `<i>${teacher ? `<em class="wb-a">${c}</em>` : ''}</i>`).join('')}</span>`
  : `<span class="wb-blank" style="--n:${Math.max(3, [...a].length + 1)}">${teacher ? `<em class="wb-a">${a}</em>` : ''}</span>`;
const blank = s => esc(s).replace(/\{\{(.+?)\}\}([^\s{]*)/g, (_, a, tail) => `<span class="nb">${slot(a)}${tail}</span>`);
// 빈칸 문장(물음·결과 해석·결론)의 빈칸. html은 이미 글자 바꿈(esc·수식 표기)을 거친 것. 빈칸 뒤 단위·조사는 빈칸과 한 덩어리, 폭은 답 글자 수(--n)로 CSS가 정한다.
const clozeBlanks = html => html.replace(/\{\{(.+?)\}\}((?:[ \u00a0](?:kg|mg|g|km|cm³|cm²|cm|mm|m²|mL|m|N|J|W|V|A|Ω|Hz|Pa|kcal|cal|℃|°C|L|kWh|hPa|psu|%)(?![a-zA-Z]))?[^\s{<]*)/g,
  (_, a, tail) => `<span class="nb"><span class="wb-blank" style="--n:${[...a.replace(/&[a-z]+;/g, 'x')].length}">${teacher ? `<em class="wb-a">${a}</em>` : ''}</span>${tail}</span>`);
// 독쌤(전신 683×1024). crop = [왼쪽, 오른쪽, 아래] 그림 점. 폭(mm)에 맞춰 잘라 보이고, 비율은 그대로.
const doc = (pose, w, [x0, x1, y1] = [0, 683, 1024]) => { const k = w / (x1 - x0), mm = n => `${Math.round(n * 100) / 100}mm`; return `<span class="wb-doc" style="width:${mm(w)};height:${mm(y1 * k)}"><img src="../assets/docssam-${pose}.webp" alt="독쌤" style="width:${mm(683 * k)};margin-left:${mm(-x0 * k)}"></span>`; };
// 네 단계 이름표(실험마다 두 쪽에 걸쳐 1~4, 쓰는 법 쪽도 같은 꼴)
const STEPS = ['실험 알아보기', '예상하기', '실험하고 적기', '알게 된 점'];
const step = (n, hint, side = '') => `<div class="wb-step" data-step="${n}"><i><small>STEP</small>${n}</i><h3>${STEPS[n - 1]}</h3>${hint ? `<em>${esc(hint)}</em>` : ''}${side}</div>`;
const cell = c => typeof c === 'string' && c.startsWith('?') ? `<td>${ans(c.slice(1))}</td>` : `<td>${esc(c)}</td>`;
const table = t => `<table class="tb-table wb-table"><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(cell).join('')}</tr>`).join('')}</tbody></table>`;
const h = (name, extra = '') => `<h3 class="wb-h">${esc(name)}${extra}</h3>`;
// 쓰는 칸. grow가 있으면 남는 자리를 차지한다. 줄은 무늬가 아니라 실제 선(뷰어에서 색 면으로 깨지지 않게).
const lines = (n, a, cap) => `<div class="wb-lines" style="--n:${n}"${cap ? ` data-cap="${cap}"` : ''}>${'<i></i>'.repeat(n)}${ans(a || '')}</div>`;
const tag = t => `<b class="wb-tag">${esc(t)}</b>`;
const num = (t, n) => `<h3 class="tb-h wb-h"><i>${n}</i>${esc(t[0])}${t[1] ? `<small>${esc(t[1])}</small>` : ''}</h3>`;
const drawBox = (label, h, max, cls = '') => `<div class="wb-box ${cls}" style="height:${h}mm"${max ? ` data-max="${max}"` : ''}><b>${esc(label)}</b></div>`;
const graph = () => { const v = Array.from({ length: 31 }, (_, i) => `M${i * 6} 0V84`).join(''), h = Array.from({ length: 15 }, (_, i) => `M0 ${i * 6}H180`).join(''); return `<div class="wb-graph"><svg viewBox="0 0 180 84" preserveAspectRatio="none"><path d="${v}${h}" fill="none" stroke="#d8ccb0" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M0 0V84H180" fill="none" stroke="#191511" stroke-width="2.4" vector-effect="non-scaling-stroke"/></svg></div>`; };

let book, W, QR = new Map();
// 쪽을 만드는 대로 화면에 붙인다(칸 수는 실제 높이를 재서 정한다).
const addPage = html => { $root.insertAdjacentHTML('beforeend', html); return $root.lastElementChild; };
function page(badge, title, body, cls = '') {
  // cls: 교재와 같은 꼭지 색(c-green = 금색 만들기)
  const no = $root.children.length + 1;
  return addPage(`<section class="tb-page wb-page ${no % 2 ? 'odd' : 'even'} ${cls}" data-no="${no}">
    <header class="tb-head"><div class="tb-crumb">${badge}<span>${esc(title)}</span></div><div class="tb-unit">${esc(book.sem)} · ${book.no}단원 ${esc(book.title)}</div></header>
    <div class="tb-body wb-body">${body}</div>
    <footer class="tb-foot"><span class="tb-no">${no}</span><span class="tb-brand">${esc(W.title)} · ${esc(book.sem)}</span>${teacher ? '<span class="tb-ed">교사용</span>' : ''}</footer>
  </section>`);
}
const bodyOf = pg => pg.querySelector('.wb-body');
const setLine = (el, mm) => el.style.setProperty('--line', `${mm}mm`);
const fits = body => body.lastElementChild.getBoundingClientRect().bottom + parseFloat(getComputedStyle(body.lastElementChild).marginBottom) <= body.getBoundingClientRect().bottom + .5;
const addLine = el => { el.append(document.createElement('i')); el.style.setProperty('--n', el.querySelectorAll(':scope > i').length); };
const dropLine = el => { el.querySelector(':scope > i:last-of-type').remove(); el.style.setProperty('--n', el.querySelectorAll(':scope > i').length); };
const toEl = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return [...t.content.children]; };
const BREAK = null;
// 그림 속 이름표를 9pt까지 키운다(그림 자료는 그대로). 글끼리·다른 그림과 새로 겹치면 줄을 나누거나 조금 덜 키운다.
const NINE = 12; // 9pt = 12px
const meet = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
const dark = el => { const [r, g, b] = (getComputedStyle(el).fill.match(/\d+/g) || [255, 255, 255]).map(Number); return r * .3 + g * .6 + b * .1 < 150; };
function name(svg) {
  const texts = [...svg.querySelectorAll('text')];
  for (const t of texts) if (t.dataset.o !== undefined) { t.textContent = t.dataset.o; t.style.fontSize = ''; t.setAttribute('y', t.dataset.y); }
  svg.style.marginBottom = '';
  // 그림 둘레의 빈 자리를 잘라 같은 칸 높이에서 크게 보이게 한다.
  if (svg.closest('.wb-fig') && !svg.dataset.crop && svg.viewBox.baseVal) {
    const v = svg.viewBox.baseVal, q = svg.getBBox(), x = Math.max(v.x, q.x - 6), y = Math.max(v.y, q.y - 6);
    const w = Math.min(v.x + v.width, q.x + q.width + 6) - x, h = Math.min(v.y + v.height, q.y + q.height + 6) - y;
    if (w > 0 && h > 0) svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
    svg.dataset.crop = '1';
  }
  const named = texts.filter(t => t.textContent.trim() && !t.children.length && dark(t));
  const info = t => ({ t, s: parseFloat(getComputedStyle(t).fontSize), y: +t.getAttribute('y'), x: t.getAttribute('x'), text: t.textContent, k: Math.hypot(t.getScreenCTM().a, t.getScreenCTM().b) }); // 돌려 쓴 글(세로축 이름)도 크기를 옳게 잰다
  const all = named.map(info);   // 줄이기 전 크기
  const keep = l => { l.t.dataset.o = l.text; l.t.dataset.y = l.y; };
  // 「실험하기 전 모습」은 그림이 크게 늘어나도 이름표가 9pt를 넘지 않는다(글줄 가운데는 그 자리).
  if (svg.closest('.wb-before')) for (const l of texts.filter(t => t.textContent.trim() && !t.children.length).map(info).filter(l => l.s * l.k > NINE)) {
    const px = NINE / l.k;
    keep(l);
    l.t.style.fontSize = `${px}px`;
    if (!/central|middle/.test(getComputedStyle(l.t).dominantBaseline)) l.t.setAttribute('y', l.y - (l.s - px) * .35);
  }
  const list = all.filter(l => l.s * l.k < NINE);
  if (!list.length) return true;
  list.forEach(keep);
  const marks = [...svg.querySelectorAll('path,rect,circle,ellipse,line,polygon,polyline,image,use,text')].filter(e => !e.closest('defs,marker,clipPath'));
  const frame = (svg.closest('figure') || svg.parentElement).getBoundingClientRect();
  const touching = () => { const box = marks.map(e => e.getBoundingClientRect()); return list.map(l => { const r = l.t.getBoundingClientRect(); return new Set(marks.flatMap((e, i) => e !== l.t && meet(r, box[i]) ? [i] : [])); }); };
  const reset = l => { l.t.textContent = l.text; l.t.style.fontSize = ''; l.t.setAttribute('y', l.y); };
  const before = touching();
  const set = (l, size, wrap) => {
    reset(l);
    const words = l.text.trim().split(' ');
    if (wrap && words.length > 1) {
      const at = Math.ceil(words.length / 2);
      l.t.textContent = '';
      [words.slice(0, at), words.slice(at)].forEach((w, i) => { const s = document.createElementNS(svg.namespaceURI, 'tspan'); s.textContent = w.join(' '); if (l.x !== null) s.setAttribute('x', l.x); if (i) s.setAttribute('dy', '1.15em'); l.t.append(s); });
    }
    const px = Math.max(l.s, size / l.k);
    l.t.style.fontSize = `${px}px`;
    l.t.setAttribute('y', l.y + (px - l.s) * .8);
  };
  const ok = () => touching().every((now, i) => { const r = list[i].t.getBoundingClientRect(); return [...now].every(j => before[i].has(j)) && r.left >= frame.left - 1 && r.right <= frame.right + 1; });
  let got = 0;
  for (let size = NINE; size > 7 && !got; size -= .5) for (const wrap of [false, true]) { list.forEach(l => set(l, size, wrap)); if (ok()) { got = size; break; } }
  if (!got) { list.forEach(reset); return false; }
  // 아래로 넘친 만큼 자리를 비운다
  const under = Math.max(...list.map(l => l.t.getBoundingClientRect().bottom)) - svg.getBoundingClientRect().bottom;
  svg.style.overflow = 'visible';
  if (under > 0) svg.style.marginBottom = `${under}px`;
  return got === NINE;
}
function labels(pg) {
  for (const svg of pg.querySelectorAll('.wb-body svg:not([data-labels])')) {
    if (svg.closest('.wb-graph')) continue;
    svg.dataset.labels = name(svg) ? '' : 'small';
  }
}
// 쪽 나눔이 끝나면(빠듯한 쪽은 그림이 줄어 있다) 마지막 크기에서 이름표를 다시 맞추고, 자리가 남는 쪽만 그림 칸을 키운다.
function grow(pg) {
  for (const svg of pg.querySelectorAll('.wb-fig svg[data-labels]')) {
    if (name(svg) && fits(bodyOf(pg))) continue;
    for (const mm of [42, 37, 0]) {
      svg.style.maxHeight = mm ? `${mm}mm` : ''; name(svg);
      if (fits(bodyOf(pg))) break;
    }
  }
}
// 그림에서 실제로 그려진 것(이름 글자 포함)이 차지하는 크기(px)
function drawn(svg) {
  const r = [...svg.querySelectorAll('path,rect,circle,ellipse,line,polygon,polyline,image,use,text')].filter(e => !e.closest('defs,marker,clipPath'))
    .map(e => e.getBoundingClientRect()).filter(q => q.width || q.height);
  return { w: Math.max(...r.map(q => q.right)) - Math.min(...r.map(q => q.left)), h: Math.max(...r.map(q => q.bottom)) - Math.min(...r.map(q => q.top)) };
}
// 칸에 비해 작게 그려진 「실험하기 전 모습」을 키운다. 쪽 나눔과 쓰는 줄 수는 그대로 두고, 남는 자리와 예상 그림 칸에서만 자리를 얻는다.
function enlarge(pg) {
  const body = bodyOf(pg), sketch = pg.querySelector('.wb-sketch'), zoom = pg.getBoundingClientRect().width / pg.offsetWidth;
  for (const svg of pg.querySelectorAll('.wb-before svg')) {
    const d = drawn(svg), box = svg.getBoundingClientRect();
    if (!(d.h / zoom < SMALL.under * MM && d.w < svg.parentElement.getBoundingClientRect().width / 2)) continue;
    const had = svg.style.maxHeight, tall = sketch && sketch.style.height, now = box.height / zoom;
    let done = false;
    for (let h = now * Math.min(SMALL.to * MM / (d.h / zoom), 2); h > now + MM && !done; h -= MM) {
      svg.style.maxHeight = `${h}px`; name(svg);
      done = fits(body);
      for (let s = parseFloat(tall) - .5; !done && s >= SMALL.sketch; s -= .5) { sketch.style.height = `${s}mm`; done = fits(body); }
      if (!done && sketch) sketch.style.height = tall;
    }
    if (!done) { svg.style.maxHeight = had; name(svg); }
  }
}
// 덩어리(함께 있어야 하는 요소들)를 차례대로 쪽에 담는다. 안 들어가면 여백을 줄여 보고, 그다음 줄 간격 10mm, 그래도 안 되면 다음 쪽.
function flow(badge, title, groups, cls = '') {
  const pages = [];
  let pg = null;
  const next = () => { pg = page(badge, title, '', cls); pages.push(pg); };
  for (const g of groups) {
    if (g === BREAK) { pg = null; continue; }
    const els = toEl(g);
    if (!els.length) continue;
    if (!pg) next();
    const body = bodyOf(pg);
    body.append(...els);
    labels(pg);
    if (fits(body)) continue;
    const had = pg.getAttribute('style'), tight = pg.classList.contains('tight');
    pg.classList.add('tight');
    if (fits(body)) continue;
    setLine(pg, lineMin);
    if (fits(body)) continue;
    if (had === null) pg.removeAttribute('style'); else pg.setAttribute('style', had);
    pg.classList.toggle('tight', tight);
    if (body.childElementCount === els.length) continue;   // 한 덩어리가 한 쪽보다 크면 그대로(검사에서 잡는다)
    els.forEach(e => e.remove());
    next(); bodyOf(pg).append(...els);
  }
  return pages;
}
// 남는 높이: 그림 칸(data-max까지)과 쓰는 줄(data-cap까지)이 번갈아 나눠 갖는다.
function fill(pg) {
  const body = bodyOf(pg);
  const turns = [...body.querySelectorAll('[data-max]')].map(box => {
    const size = () => parseFloat(box.style.height);
    return [() => { if (size() + line / 2 > +box.dataset.max) return false; box.dataset.h = size(); box.style.height = `${size() + line / 2}mm`; return true; }, () => { box.style.height = `${box.dataset.h}mm`; }];
  }).concat([...body.querySelectorAll('.wb-lines')].map(el => [() => { if (el.querySelectorAll(':scope > i').length >= +(el.dataset.cap || 6)) return false; addLine(el); return true; }, () => dropLine(el)]));
  for (let more = turns.length > 0; more;) {
    more = false;
    for (const [add, undo] of turns) { if (!add()) continue; if (fits(body)) more = true; else undo(); }
  }
}
// 자리가 넉넉히 남으면 「궁금한 점」 줄을 넣는다.
function memo(pg, label = '궁금한 점') {
  const body = bodyOf(pg);
  const [el] = toEl(`<div class="wb-memo">${tag(label)}<div class="wb-lines"></div></div>`), box = el.lastElementChild;
  body.append(el); addLine(box); addLine(box);
  if (!fits(body)) return el.remove();
  for (let k = 0; k < 30; k++) { addLine(box); if (!fits(body)) { dropLine(box); break; } }
}
// 빈칸 문장 탐구: 줄이 줄어 남는 자리는 물음·단계 사이 간격으로 고르게 나눈다(빈 줄은 덧붙이지 않는다). 한 곳에 most(mm)까지.
// 관찰 칸·그래프·변인 표 위 간격은 그러고도 38mm 넘게 빌 때만 벌린다.
// 단계 제목 바로 아래(결과 해석)는 벌리지 않는다. 제목이 내용과 떨어져 보인다.
function spread(pg, most = 20) {
  const body = bodyOf(pg);
  for (const sel of ['.wb-qa, .wb-learn, .wb-step, .wb-more-top, .wb-h, .wb-guess > .wb-big ~ .wb-ask', '.wb-see, .wb-drawn, .wbm-graph, .wbm-var-row']) {
    const gaps = [...body.querySelectorAll(sel)].filter(e => e !== body.firstElementChild);
    const base = gaps.map(e => parseFloat(getComputedStyle(e).marginTop));
    const set = mm => gaps.forEach((e, i) => e.style.setProperty('margin-top', `${base[i] + mm * MM}px`, 'important'));
    for (let mm = 1; gaps.length && mm <= most; mm++) { set(mm); if (!fits(body)) { set(mm - 1); break; } }
    if (left(pg) <= 38) return;
  }
}
// 쪽 아래 빈 자리(mm)
function left(pg) {
  const body = bodyOf(pg), zoom = pg.getBoundingClientRect().width / pg.offsetWidth;
  return (body.getBoundingClientRect().bottom - body.lastElementChild.getBoundingClientRect().bottom) / zoom / MM;
}
// 덧붙는 쪽의 번호 제목 + 빈 줄
const write = (t, n, k, cap = k) => `${num([t], n)}<div class="wb-lines" data-cap="${cap}" style="--n:${k}">${'<i></i>'.repeat(k)}</div>`;
// 탐구가 홀수 쪽 수로 끝나면 덧붙는 「한 걸음 더」 쪽(STEP은 넷뿐이라 번호 제목). 교사용도 빈 칸이다.
// prev(빈칸 문장 탐구의 마지막 쪽)가 많이 비면 「한 걸음 더」를 거기서 시작하고(번호 ①②까지), 그림 칸부터는 다음 쪽에 둔다.
function morePage(badge, title, prev) {
  const top = (full, cls = '') => `<div class="wb-more-top${cls}"><h2 class="wb-sub">한 걸음 더<small>하나만 바꿔서 다시 해 봐요</small></h2>${full ? `<div class="wb-bubble right"><b>독쌤</b><p>한 가지만 바꾸고, 나머지는 똑같이 해요.</p></div>${doc('B4-encourage', 24, [15, 645, 640])}` : ''}</div>`;
  const parts = [write('바꿔 보고 싶은 것', 1, 2), write('나의 예상', 2, 2), `${num(['해 본 모습'], 3)}${drawBox('그림이나 사진으로 남겨요', 60)}`, write('알게 된 점', 4, 3, 4)];
  let at = 0;
  if (prev && left(prev) > 40) {
    const add = html => { const els = toEl(html); bodyOf(prev).append(...els); if (fits(bodyOf(prev))) return true; els.forEach(e => e.remove()); return false; };
    if (add(top(false, ' wb-cont') + parts[0])) at = add(parts[1]) ? 2 : 1;
  }
  const pg = page(badge, title, (at ? '' : top(true)) + parts.slice(at).join(''), 'wb-more');
  fill(pg);
  return pg;
}
// 세 쪽이 된 빈칸 문장 탐구: 쪽 나눔 자리를 STEP 4 머리(from)부터 뒤로 옮겨 보고, 마지막에는 나눔 없이 흘려 본다.
// 빈 자리가 40mm 이하인 첫 자리(없으면 가장 덜 빈 자리)를 쓴다. lay(자리)는 쪽을 만들고 { pages, undo }를 돌려준다.
function settleBreak(from, to, lay) {
  let pick = from, min = Infinity;
  for (const at of [...Array.from({ length: to - from }, (_, i) => from + i), null]) {
    const got = lay(at), score = got.pages.length > 3 ? 1e9 : Math.max(...got.pages.map(left));
    got.undo();
    if (score < min - .5) { min = score; pick = at; }
    if (score <= 40) break;
  }
  return lay(pick);
}
// 만들기가 홀수 쪽 수로 끝나면 덧붙는 「완성한 모습」 쪽. 그림 칸이 남는 자리를 갖는다. 교사용도 빈 칸이다.
function donePage(badge, title, cls) {
  page(badge, title, `<div class="wb-more-top"><h2 class="wb-sub">완성한 모습<small>사진을 붙이거나 그림으로 남겨요</small></h2><div class="wb-bubble right"><b>독쌤</b><p>끝까지 만들었어요! 완성한 모습을 남겨요.</p></div>${doc('B3-praise', 24, [15, 605, 610])}</div>
    ${num(['완성한 모습'], 1)}<div class="wb-box"></div>
    ${write('잘된 점', 2, 2)}${write('아쉬운 점과 다음에 고칠 곳', 3, 3)}`, `wb-more wb-done ${cls}`);
}
// 만드는 순서 쪽이 50mm 넘게 비면 그림을 글 위에 놓고 들어가는 만큼 키운다.
function tallMake(pg) {
  const body = bodyOf(pg), make = body.querySelector('.wb-make');
  const zoom = pg.getBoundingClientRect().width / pg.offsetWidth;
  if (!make || (body.getBoundingClientRect().bottom - body.lastElementChild.getBoundingClientRect().bottom) / zoom <= 50 * MM) return;
  make.classList.add('tall');
  const set = h => { make.style.setProperty('--fig', `${h}mm`); make.querySelectorAll('svg').forEach(name); };
  let h = 26;
  set(h);
  if (!fits(body)) { make.classList.remove('tall'); make.querySelectorAll('svg').forEach(name); return; }
  for (; h < 60; h++) { set(h + 1); if (!fits(body)) { set(h); break; } }
}
// 실험·만들기·나의 탐구는 늘 왼쪽 쪽(짝수)에서 시작한다. 홀수 쪽 수로 끝나면 적는 쪽을 덧붙인다.
function evenUp(badge, title, cls) {
  if ($root.children.length % 2 === 1) return;   // 다음 쪽이 짝수
  const pg = page(badge, title, `<div class="wb-free">${tag('궁금한 점')}<div class="wb-lines" data-cap="9"></div></div><div class="wb-free">${tag('더 해 보고 싶은 것')}<div class="wb-lines" data-cap="30"></div></div>`, cls);
  pg.querySelectorAll('.wb-lines').forEach(l => { addLine(l); addLine(l); });
  fill(pg);
}
// 머리띠의 둥근 배지: 실험은 「탐구 01」, 나머지는 쪽 이름
const labBadge = no => `<div class="wb-badge"><small>탐구</small><b>${no}</b></div>`;
const badge = (...t) => `<div class="wb-badge word">${t.map(x => `<em>${x}</em>`).join('')}</div>`;
const pad = n => String(n).padStart(2, '0');

function cover() {
  const talk = book.talk || [], me = talk.find(([n]) => n === '독쌤'), friends = talk.filter(t => t !== me);
  addPage(`<section class="tb-page wb-page wb-cover odd" data-no="1">
    <svg class="wb-cover-bg" viewBox="0 0 210 297" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H210V90C170 70 128 82 100 106C70 132 30 134 0 120Z" fill="#f8f0da"/>
      <path d="M0 196C42 172 82 196 122 208C158 219 188 208 210 192V297H0Z" fill="#e9f0e7"/>
      <path d="M0 262C50 244 96 268 140 270C172 271 196 262 210 254V297H0Z" fill="#2f6b4a"/>
    </svg>
    <span class="tb-tab">과학 ${esc(book.sem)}</span>
    <h1><span>G-Science</span><b>실험노트</b></h1>
    <p class="wb-unitname"><b><em>${book.no}</em>단원</b><span>${esc(book.title)}</span></p>
    <figure class="wb-photo"><img src="${esc(book.photo.src)}" alt="${esc(book.photo.alt)}"></figure>
    <div class="wb-hero">${doc('B3-praise', 70)}</div>
    <div class="wb-talk">
      ${me ? `<div class="wb-bubble me"><b>${esc(me[0])}</b><p>${esc(me[1])}</p></div>` : ''}
      ${friends.map(([n, t]) => `<div class="wb-bubble"><b>${esc(n)}</b><p>${esc(t)}</p></div>`).join('')}
    </div>
    <p class="wb-lead">${W.lead.split(/(?<=,)\s+(?=[^,]*$)/).map(t => `<span>${esc(t)}</span>`).join('')}</p>
    <div class="wb-name"><span>학년 · 반</span><i></i><span>이름</span><i></i></div>
  </section>`);
}
function guide() {
  const G = W.guide;   // 단원마다 다른 것: 좋은 기록 예시, 만나는 것 그림, 지킬 것
  const how = ['준비물을 챙기고 과정을 읽어요. 조심할 것을 먼저 읽어요.', '실험하기 전에 먼저 적어요. 틀려도 괜찮아요. 예상은 지우지 않아요.', '과정을 하나씩 하고 □에 표시해요. 짐작하지 않고 눈으로 본 것, 센 것, 잰 것을 적어요.', '표에 적은 결과를 보고 빈칸과 물음에 답해요. 예상과 비교해요.'];
  page(badge('쓰는', '법'), '이 노트를 쓰는 방법', `
    <div class="wb-hello">${doc('A1-mouth-closed', 25, [15, 605, 560])}<div class="wb-bubble left"><b>독쌤</b><p>실험 하나는 네 단계로 해요. 1번부터 차례로 따라와요.</p></div></div>
    <ol class="wb-flow">${how.map((t, k) => `<li>${step(k + 1)}<p>${t}</p></li>`).join('')}</ol>
    ${num(['이렇게 적으면 좋아요'], 1)}
    <table class="tb-table wb-table wb-good"><thead><tr><th>아쉬운 기록</th><th>좋은 기록</th></tr></thead><tbody>
      ${G.good.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}
    </tbody></table>
    ${G.meet ? `${num([G.meet.title], 2)}<figure class="wb-fig wb-kinds">${W.figs[G.meet.fig]()}</figure>` : ''}
    ${num(['실험할 때 지킬 것'], G.meet ? 3 : 2)}
    <aside class="wb-safety"><ul>${G.safety.map(t => `<li>${esc(t)}</li>`).join('')}</ul></aside>`, 'wb-guide');
}
// 탐구가 세 쪽이 될 수 있어, 쪽 번호는 뒤 쪽을 다 만든 다음에 채운다.
function toc() {
  const rows = [...W.labs.map((L, i) => [`<small>탐구</small><b>${pad(i + 1)}</b>`, L.lab]), ['<em>만들기</em>', book.make.title], ['<em>나의<br>탐구</em>', '내가 정한 탐구']];
  return page(badge('차례'), '나의 탐구 기록', `
    <div class="wb-toc-head"><span>탐구</span><span>제목</span><span>쪽</span><span>한 날짜</span><span>확인</span></div>
    <ol class="wb-toc">${rows.map(([n, t]) => `<li><div class="n">${n}</div><p class="t">${esc(t)}</p><span class="p"></span><span class="d"></span><span class="s"></span></li>`).join('')}</ol>
    <div class="wb-toc-end grow"><div class="wb-bubble right"><b>독쌤</b><p>실험을 마치면 한 날짜를 적고 확인을 받아요.</p></div>${doc('B1-surprised', 30, [15, 605, 700])}</div>`);
}
const meta = () => `<p class="wb-meta"><span>한 날짜</span><i></i><span>함께 한 친구</span><i></i></p>`;
function labPages(L, i, src) {
  const no = pad(i + 1), steps = L.steps || src.steps, qr = QR.get(L.lab);
  // 예상 답의 첫 문장은 예상 줄에, 나머지는 까닭 줄에 놓는다(교사용).
  const [guess, ...why] = L.predict.a.split(/(?<=\.)\s+/);
  const tip = L.tip ? `<div class="wb-tip"><div class="wb-bubble down"><b>독쌤 한마디</b><p>${esc(L.tip)}</p></div>${doc('B2-thinking', 24, [100, 520, 500])}</div>` : '';
  // 셋째 원소(빈칸 문장)가 있으면 줄 대신 빈칸 문장. 답에 「예)」가 있으면 아이가 보기를 더 쓰는 줄 하나를 둔다.
  const cloze = L.ask.some(x => x[2]);
  const answer = (a, z) => {
    if (!z) return lines(2, a, cloze ? 2 : 5);
    const more = a.indexOf('예)');
    return `<p class="wb-cz">${clozeBlanks(esc(z))}</p>${more < 0 ? '' : `<div class="wb-cz-more">${lines(1, a.slice(more), 1)}</div>`}`;
  };
  const qa = L.ask.map(([q, a, z], k) => `<div class="wb-qa"><p class="wb-ask wb-q"><i>${k + 1}</i>${esc(q)}</p>${answer(a, z)}</div>`);
  const groups = [
    `${step(1, '', meta())}<section class="wb-lab">
      ${qr ? `<div class="wb-qr"><b>3D로 해 보기</b><img src="../assets/qr/${esc(qr)}.svg" alt="3D 실험 QR"><small>휴대폰 카메라로 비춰요</small></div>` : ''}
      <h4>${esc(L.lab)}</h4>
      <div class="wb-need">${tag('준비물')}<ul class="wb-kit">${L.kit.map(k => `<li><u></u>${esc(k)}</li>`).join('')}</ul></div>
      ${L.safe ? `<div class="wb-safe">${tag('조심해요')}<p>${esc(L.safe)}</p></div>` : ''}
      <div class="wb-how">${tag('과정')}<ol class="wb-steps">${steps.map((t, k) => `<li><u></u><i>${k + 1}</i><span>${esc(t)}</span></li>`).join('')}</ol></div>
      ${L.fig ? `<figure class="wb-fig wb-before">${L.fig()}<figcaption>실험하기 전 모습</figcaption></figure>` : ''}
    </section>`,
    `${step(2)}<div class="wb-guess"><p class="wb-ask wb-big">${esc(L.predict.q)}</p>${lines(2, `예) ${guess}`, 4)}<p class="wb-ask">그렇게 생각한 까닭</p>${lines(1, why.join(' '), 3)}</div>`,
    `<div class="wb-sketch-row">${drawBox('예상을 그림으로', SKETCH[0], SKETCH[1], 'wb-sketch')}${tip}</div>`,
    `${step(3, '본 대로, 센 대로 적어요')}${table(L.table)}`,
    L.draw ? `<div class="wb-drawn"><p class="wb-ask">${esc(L.draw.title)}</p><div class="wb-draws" style="--c:${L.draw.boxes.length}">${L.draw.boxes.map(([n, f]) => `<div><b>${esc(n)}</b>${f()}</div>`).join('')}</div></div>`
      : drawBox('관찰한 모습 (이름도 써요)', SEE[0], cloze ? 60 : SEE[1], 'wb-see'),
    `${step(4, '생각해 보기')}${qa[0]}`, ...qa.slice(1),
    `<div class="wb-learn"><div><b class="wb-tag">알게 된 점</b><p>${blank(L.learn)}</p></div>${doc('B3-praise', 25, [15, 605, 610])}</div><p class="wb-check"><b>내 예상과 결과는</b><span><u></u>같았어요</span><span><u></u>달랐어요</span><span class="w">다른 까닭</span><i></i></p>`,
  ];
  let pages = flow(labBadge(no), L.short, groups);
  const settle = () => {
    for (const pg of pages) {
      // 한 쪽에 독쌤은 하나
      [...pg.querySelectorAll('.wb-doc')].slice(1).forEach(d => d.remove());
      grow(pg);
      fill(pg);
      enlarge(pg);
    }
  };
  // 두 쪽을 넘기면 STEP 4는 통째로 새 쪽에서 시작한다(물음과 알게 된 점이 흩어지지 않게). at = 쪽을 나눌 덩어리(null이면 흐르는 대로).
  const split = at => {
    pages.forEach(p => p.remove());
    pages = flow(labBadge(no), L.short, at === null ? groups : [...groups.slice(0, at), BREAK, ...groups.slice(at)]);
    settle();
  };
  // 남는 적는 쪽을 덧붙이고, 빈칸 문장 탐구는 남는 자리를 간격으로 나눈다(첫 쪽(예상)은 많이 비었을 때만).
  const finish = () => {
    const more = $root.children.length % 2 === 0 ? morePage(labBadge(no), L.short, cloze ? pages.at(-1) : null) : null;
    if (cloze) pages.forEach((pg, n) => { if (n || left(pg) > 38) spread(pg); });
    return more;
  };
  const four = groups.findIndex(g => g.includes('data-step="4"'));
  if (pages.length > 2 && cloze) {
    settleBreak(four, groups.length, at => { split(at); const more = finish(); return { pages, undo: () => more?.remove() }; });
    return;
  }
  if (pages.length > 2) split(four); else settle();
  if (!cloze) {
    // 세 쪽을 넘는 탐구는 STEP 3 쪽의 남는 자리에 「더 본 것」 줄을 둔다.
    if (pages.length > 2) memo(pages[1], '더 본 것');
    memo(pages.at(-1));
  }
  finish();
}
function makePages() {
  const M = book.make, cells = r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join('')}</tr>`;
  const think = M.think.map((q, k) => `<p class="wb-ask wb-q"><i>${k + 1}</i>${esc(q)}</p>${lines(2, M.answers[k], 4)}`).map(h => `<div class="wb-qa">${h}</div>`);
  const groups = [
    `${meta()}<div class="wb-story">${M.story.map(t => `<p>${esc(t)}</p>`).join('')}</div>`,
    `${num(['준비물', '챙긴 것에 표시해요'], 1)}<ul class="wb-kit">${M.kit.map(k => `<li><u></u>${esc(k)}</li>`).join('')}</ul>`,
    `${num(['만드는 순서'], 2)}<div class="wb-make">${M.steps.map((s, i) => `<div><i>${i + 1}</i>${W.figs[s.fig]()}<p>${esc(s.t)}</p></div>`).join('')}</div>`,
    `<div class="wb-safe wide">${tag(M.safe[0])}<p>${esc(M.safe.slice(1).join(' '))}</p></div>`,
    `${num(['시험하기'], 3)}<p class="wb-ask">${esc(M.test.lead)}</p><table class="tb-table wb-table"><thead><tr>${M.test.table.head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${M.test.table.rows.map(cells).join('')}</tbody></table>`,
    BREAK,
    `<h2 class="wb-sub">${esc(M.design.title)}</h2><div class="wb-story"><p>${esc(M.design.lead)}</p></div>${drawBox(M.design.draw, 60, 130)}`,
    ...M.design.fields.map(f => `<div class="wb-qa"><p class="wb-ask">${esc(f)}</p>${lines(2, '', 4)}</div>`),
    `${num(['생각해 보기'], 4)}${think[0]}`, ...think.slice(1),
  ];
  let pages = flow(badge('만들기'), M.title, groups, 'c-green');
  // 시험하기만 다음 쪽으로 넘어가면, 고치기(설계도)를 그 쪽에 이어 담고 그 뒤에서 쪽을 나눈다.
  if (pages.length > 2) {
    pages.forEach(p => p.remove());
    const k = groups.indexOf(BREAK);
    pages = flow(badge('만들기'), M.title, [...groups.slice(0, k), groups[k + 1], BREAK, ...groups.slice(k + 2)], 'c-green');
    // 세 쪽에 펼친 만큼 설계도 칸과 줄이 더 늘어날 수 있다.
    for (const p of pages.slice(1)) { p.querySelectorAll('[data-max]').forEach(b => { b.dataset.max = 180; }); p.querySelectorAll('.wb-lines').forEach(l => { l.dataset.cap = 6; }); }
  }
  pages.forEach(fill);
  tallMake(pages[0]);
  if ($root.children.length % 2 === 0) donePage(badge('만들기'), M.title, 'c-green');
  return pages[0];
}
function ownPages() {
  const O = W.own, E = O.example, one = (t, n, k, a, cap = 5) => `${num(t, n)}${lines(k, a, cap)}`;
  const pages = flow(badge('나의', '탐구'), '내가 정한 탐구', [
    `<div class="wb-ideas">${tag('이런 것이 궁금할 수 있어요')}${O.ideas.map(t => `<p>${esc(t)}</p>`).join('')}</div>`,
    one(['궁금한 점'], 1, 2, `예) ${E.motive}`),
    one(['탐구 문제', '「~하면 ~은 어떻게 될까?」'], 2, 2, `예) ${E.question}`),
    one(['나의 예상과 그렇게 생각한 까닭'], 3, 3, `예) ${E.predict}`, 6),
    `${num(['바꿀 것 · 같게 할 것 · 잴 것', '바꾸는 것은 한 가지만'], 4)}<table class="tb-table wb-table wb-vars"><tbody>${['바꿀 것', '같게 할 것', '잴 것 (셀 것)'].map((n, i) => `<tr><th>${n}</th><td>${ans(`예) ${E.vars[i]}`)}</td></tr>`).join('')}</tbody></table>`,
    one(['준비물'], 5, 2),
    BREAK,
    one(['실험 순서', '다른 사람이 따라 할 수 있게'], 6, 3, '', 5),
    `${num(['결과 표', '세 번 해 보고 적어요'], 7)}<table class="tb-table wb-table"><thead><tr><th>바꾼 것</th><th>1회</th><th>2회</th><th>3회</th></tr></thead><tbody>${'<tr><th></th><td></td><td></td><td></td></tr>'.repeat(3)}</tbody></table>`,
    `${num(['그래프로 나타내기', '아래에 바꾼 것, 왼쪽에 잰 수'], 8)}${graph()}`,
    one(['알게 된 점', '결과 표를 보고 써요'], 9, 2),
    one(['더 해 보고 싶은 것'], 10, 1),
  ]);
  pages.forEach(fill);
  evenUp(badge('나의', '탐구'), '내가 정한 탐구');
  return pages[0];
}
function lastPage() {
  page(badge('마무리'), '탐구를 마치며', `
    ${num(['스스로 돌아보기'], 1)}
    <table class="tb-table wb-table wb-self"><thead><tr><th>나는</th><th>잘했어요</th><th>보통이에요</th><th>더 해 볼래요</th></tr></thead><tbody>
    ${['실험하기 전에 예상을 적었어요.', '본 것과 센 것을 그대로 적었어요.', '결과를 보고 알게 된 점을 썼어요.', '친구와 순서를 지켜 실험했어요.', '실험 도구를 안전하게 다뤘어요.'].map(t => `<tr><td class="t">${t}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>
    ${num(['가장 기억에 남는 탐구와 그 까닭'], 2)}${lines(3, '', 8)}
    ${num(['새로 생긴 궁금한 점'], 3)}${lines(3)}
    <div class="wb-end"><div class="wb-cheer"><div class="wb-bubble down"><b>독쌤</b><p>끝까지 해냈어요! 새로 궁금한 것도 알아봐요.</p></div>${doc('B4-encourage', 30, [15, 645, 1000])}</div><div class="wb-box"><b>선생님, 부모님의 한마디</b></div></div>`);
  fill($root.lastElementChild);
}

async function main() {
  let mid = null;
  try {
    if (MID) {
      mid = await import(`./workbook-middle.js?v=${V}`);
      ({ book, W } = await mid.load(unit, V));
    } else {
    const [t, f, w] = await Promise.all([import(`../data/textbook/${unit}.js?v=${V}`), import(`../data/textbook/${unit}.figures.js?v=${V}`), import(`../data/workbook/${unit}.js?v=${V}`)]);
    book = t.book; W = { ...w.workbook, figs: f.FIG };
    }
  } catch (e) { $root.innerHTML = '<p class="tb-msg">이 단원의 워크북은 아직 준비 중이에요.</p>'; console.error(e); return; }
  const srcLabs = mid ? null : new Map(book.lessons.flatMap(l => l.concept.flatMap(c => c.blocks.filter(b => b.lab).map(b => [b.lab.title, b.lab]))));
  // 탐구가 실린 쪽 옆단의 QR을 그대로 쓴다.
  if (!mid) for (const l of book.lessons) { const code = l.concept.flatMap(c => c.rail || []).find(r => r.qr)?.qr; for (const c of l.concept) for (const b of c.blocks) if (b.lab && code) QR.set(b.lab.title, code); }
  document.title = `${book.sem} ${book.no}단원 ${book.title} · ${W.title}`;
  await Promise.all([...['500', '700', '800'].map(w => `${w} 12px "GF Sans"`), '12px "GF Jua"', ...(mid ? ['800 12px "GF Head"'] : [])].map(f => document.fonts.load(f, '가A1')));
  await document.fonts.ready;
  $root.textContent = '';
  setLine($root, line);
  // 빈칸 문장의 빈칸 폭(한 글자): 3·4학년 7mm, 5·6학년 6mm, 중학교 5.5mm
  $root.style.setProperty('--cw', MID ? '5.5mm' : /^s[34]/.test(unit) ? '7mm' : '6mm');
  let contents, starts, last = lastPage;
  if (mid) ({ contents, starts, last } = await mid.build({ $root, book, W, unit, teacher, V, addPage, page, bodyOf, labels, fits, flow, grow, fill, memo, morePage, evenUp, write, num, lines, drawBox, graph, tag, badge, labBadge, pad, doc, esc, BREAK, MM, clozeBlanks, spread, left, settleBreak }));
  else {
    cover(); guide(); contents = toc();
    // 탐구는 두 쪽, 글이 많으면 네 쪽. 늘 왼쪽 쪽에서 시작한다.
    starts = W.labs.map((L, i) => { const src = srcLabs.get(L.lab); if (!src) throw new Error(`교재에 없는 탐구: ${L.lab}`); const at = $root.children.length + 1; labPages(L, i, src); return at; });
    starts.push(+makePages().dataset.no, +ownPages().dataset.no);
  }
  contents.querySelectorAll('.wb-toc .p').forEach((el, i) => { el.textContent = starts[i]; });
  // 표지: 말풍선이 길면 위의 둥근 사진을 줄여 겹치지 않게 한다.
  const photo = $root.querySelector('.wb-photo'), talk = $root.querySelector('.wb-talk');
  if (photo && talk) {
    const over = photo.getBoundingClientRect().bottom + 6 - talk.getBoundingClientRect().top;
    if (over > 0) { const size = photo.offsetWidth - over; photo.style.width = photo.style.height = `${size}px`; }
  }
  // 탐구가 많은 단원은 차례 줄을 낮추고, 남는 자리에 맞춰 독쌤 크기를 줄인다.
  const end = contents.querySelector('.wb-toc-end'), man = end.querySelector('.wb-doc');
  if (contents.querySelectorAll('.wb-toc li').length > 10) contents.classList.add('many');
  const k = Math.min(1, end.clientHeight / man.offsetHeight);
  if (k < 1) for (const [el, props] of [[man, ['width', 'height']], [man.firstElementChild, ['width', 'marginLeft', 'marginTop']]]) for (const q of props) if (el.style[q]) el.style[q] = `${parseFloat(el.style[q]) * k}mm`;
  last();
  $root.querySelectorAll('.wb-guide').forEach(b => { const pg = b.closest('.tb-page') || b; labels(pg); grow(pg); });   // 흐름을 거치지 않은 쓰는 법 쪽
  // 한 쪽짜리가 넘치면 그 쪽만 줄 간격을 10mm로 줄인다.
  $root.querySelectorAll('.wb-body').forEach(b => { if (b.scrollHeight > b.clientHeight + 2) setLine(b.parentNode, lineMin); });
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
  window.__tb = { pages: $root.children.length, over, line, ready: true };
}
main();
