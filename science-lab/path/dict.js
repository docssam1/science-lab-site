// 독쌤의 과학사전 화면. 왼쪽 찾기와 목록, 오른쪽 낱말 펼침(좁으면 목록 → 낱말). 주소: #/dict?w=밀도 · ?unit=m21-u01 · ?strand=phy
import { STRANDS, MATH } from '../data/path/strands.js?v=2';
import { loadWords, filterWords, findWord, unitInfo, unitOrder, initialOf, INITIALS, LEVELS } from './words.js?v=2';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 원고 표시(**굵게**, _{아래}, ^{위})를 화면 글로
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\{\{(.+?)\}\}/g, '$1').replace(/==(.+?)==/g, '$1').replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>');
const strandName = id => STRANDS.find(s => s.id === id)?.name || '';

// 화면을 다시 붙여도 찾던 자리를 잊지 않는다.
const memo = { q: '', level: '', cho: '', listTop: 0, pageTop: 0, from: false };

function css() {
  if (document.getElementById('dict-css')) return Promise.resolve();
  return new Promise(done => { const l = Object.assign(document.createElement('link'), { id: 'dict-css', rel: 'stylesheet', href: 'dict.css?v=1' }); l.onload = l.onerror = done; document.head.append(l); });
}
const href = (params) => { const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString(); return `#/dict${q ? `?${q}` : ''}`; };

export async function mount(el, { params }) {
  const [all] = await Promise.all([loadWords(), css()]);
  const unit = unitInfo(params.get('unit')) ? params.get('unit') : '', strand = STRANDS.some(s => s.id === params.get('strand')) ? params.get('strand') : '';
  const chosen = params.get('w') ? findWord(all, params.get('w'), params.get('h') || '') : null;
  const missing = params.get('w') && !chosen ? params.get('w') : '';
  const narrow = matchMedia('(max-width: 860px)');
  const link = e => href({ w: e.w, h: e.hom ? e.h : '', unit, strand });

  const units = [...new Set(all.flatMap(e => e.u))].sort((a, b) => unitOrder(a) - unitOrder(b)).map(unitInfo);
  const groups = [...new Set(units.map(u => u.label))];
  el.innerHTML = `<div class="dc ${chosen || missing ? 'has-word' : ''}">
    <header class="dc-top"><h1>독쌤의 과학사전</h1><p class="pt-lead">낱말, 첫소리, 한자, 영어로 찾아요. 낱말마다 쉬운 뜻과 교과서 뜻, 배우는 차례가 있어요.</p></header>
    <section class="dc-find" aria-label="낱말 찾기">
      <label class="pt-field dc-q">낱말 찾기<input type="search" id="dc-q" autocomplete="off" placeholder="밀도, ㅁㄷ, 密度, density" value="${esc(memo.q)}"></label>
      <label class="pt-field">줄기<select id="dc-strand"><option value="">모든 줄기</option>${STRANDS.map(s => `<option value="${s.id}" ${s.id === strand ? 'selected' : ''}>${s.name}</option>`).join('')}</select></label>
      <label class="pt-field">단원<select id="dc-unit"><option value="">모든 단원</option>${groups.map(g => `<optgroup label="${g}">${units.filter(u => u.label === g).map(u => `<option value="${u.id}" ${u.id === unit ? 'selected' : ''}>${g} ${esc(u.title)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <div class="pt-field"><span>배우는 때</span><div class="pt-seg" id="dc-level" role="group" aria-label="배우는 때">${LEVELS.filter(([v]) => v !== '대회' || all.some(e => e.lv === '대회')).map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${memo.level === v}">${t}</button>`).join('')}</div></div>
      <div class="dc-cho" id="dc-cho" role="group" aria-label="첫소리">${['', ...INITIALS].map(c => `<button type="button" data-v="${c}" aria-pressed="${memo.cho === c}">${c === '' ? '전체' : c === 'A' ? '영문' : c}</button>`).join('')}</div>
    </section>
    <div class="dc-split">
      <section class="dc-list" aria-label="낱말 목록">
        <div class="dc-count"><b id="dc-n" role="status"></b><a class="pt-btn" id="dc-print" target="_blank" rel="noopener">낱말 인쇄</a></div>
        <ol id="dc-items"></ol>
      </section>
      <article class="dc-entry" id="dc-entry"></article>
    </div>
  </div>`;
  const $ = s => el.querySelector(s), $items = $('#dc-items');
  let list = [];

  function drawList() {
    list = filterWords(all, { strand, unit, level: memo.level, cho: memo.cho, q: memo.q });
    $items.innerHTML = list.length ? list.map(e => `<li><a href="${esc(link(e))}" ${chosen && e.key === chosen.key ? 'aria-current="true"' : ''}><b>${esc(e.w)}</b>${e.hom && e.h ? `<i>${esc(e.h)}</i>` : ''}<span>${unitInfo(e.u[0])?.label || ''}</span></a></li>`).join('')
      : `<li class="dc-none">찾는 낱말이 없어요. 첫소리만 적거나 거르기를 풀어 보세요.</li>`;
    $('#dc-n').textContent = `낱말 ${list.length.toLocaleString("ko")}개`;
    const q = new URLSearchParams(Object.entries({ print: 'dict', strand, unit, level: memo.level, cho: memo.cho, q: memo.q }).filter(([, v]) => v));
    const $p = $('#dc-print'); $p.href = `book.html?${q}`;
    if (!list.length) $p.removeAttribute('href');
  }
  function drawEntry() {
    const e = chosen || (!missing && !narrow.matches ? list[0] : null), $e = $('#dc-entry');
    if (!e) { $e.innerHTML = `<a class="dc-back pt-btn" href="${esc(href({ unit, strand }))}">낱말 목록으로</a><p class="pt-empty">${missing ? `「${esc(missing)}」은 아직 사전에 없어요. 목록에서 비슷한 낱말을 찾아보세요.` : '목록에서 낱말을 골라요.'}</p>`; return; }
    $e.innerHTML = entryHtml(e, all, { link, backHref: href({ unit, strand }) });
    $e.querySelector('.dc-back')?.addEventListener('click', ev => { if (memo.from) { ev.preventDefault(); history.back(); } });
    $e.querySelectorAll('img').forEach(i => i.addEventListener('error', () => i.closest('figure, .dc-face')?.remove()));
  }
  drawList(); drawEntry();

  $('#dc-q').addEventListener('input', ev => { memo.q = ev.target.value; memo.listTop = 0; drawList(); $items.scrollTop = 0; if (!chosen) drawEntry(); });
  $('#dc-q').addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.isComposing && list[0]) location.hash = link(list[0]); });
  const press = (box, key) => $(box).addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    memo[key] = b.dataset.v; $(box).querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); memo.listTop = 0; drawList(); $items.scrollTop = 0; if (!chosen) drawEntry();
  });
  press('#dc-level', 'level'); press('#dc-cho', 'cho');
  $('#dc-strand').addEventListener('change', ev => { location.hash = href({ strand: ev.target.value }); });
  $('#dc-unit').addEventListener('change', ev => { location.hash = href({ unit: ev.target.value, strand }); });
  $items.addEventListener('scroll', () => { memo.listTop = $items.scrollTop; });
  $items.addEventListener('click', ev => { if (ev.target.closest('a')) { memo.listTop = $items.scrollTop; memo.pageTop = scrollY; memo.from = true; } });

  // path.js 가 붙인 뒤 맨 위로 올리므로, 그다음에 자리를 되돌린다.
  const timer = setTimeout(() => {
    $items.scrollTop = memo.listTop;
    const cur = $items.querySelector('[aria-current]');
    if (cur) { const top = cur.offsetTop - $items.offsetTop; if (top < $items.scrollTop || top > $items.scrollTop + $items.clientHeight - 44) $items.scrollTop = top - 80; }
    if (narrow.matches) { if (chosen) $('#dc-entry h2')?.focus({ preventScroll: true }); else scrollTo(0, memo.pageTop); }
    else if (cur && memo.from) cur.focus({ preventScroll: true });
  }, 0);
  const again = () => drawEntry(); narrow.addEventListener('change', again);
  return () => { clearTimeout(timer); narrow.removeEventListener('change', again); };
}

function entryHtml(e, all, { link, backHref }) {
  const row = (label, body) => body ? `<section class="dc-row"><h3>${label}</h3><div>${body}</div></section>` : '';
  const near = e.near.map(n => findWord(all, n)).filter(Boolean);
  const pairs = e.mix.map(([w, line]) => {
    const other = findWord(all, w);
    return `<div class="dc-pair"><div><b>${esc(e.w)}</b><p>${fmt(e.easy)}</p></div><div><b>${other ? `<a href="${esc(link(other))}">${esc(w)}</a>` : esc(w)}</b><p>${other ? fmt(other.easy) : ''}</p></div></div><p class="dc-diff">${fmt(line)}</p>`;
  }).join('');
  const steps = e.u.map(unitInfo).filter(Boolean).map(u => `<li><a href="#/map?unit=${u.id}"><b>${u.label}</b>「${esc(u.title)}」</a></li>`).join('');
  const math = e.math.map(id => MATH.find(m => m.id === id)).filter(Boolean).map(m => `<li><b>${m.grade} ${esc(m.name)}</b><span>${esc(m.use)}</span></li>`).join('');
  const local = e.local.map(x => { const u = unitInfo(x.u); return `<li><span>${u ? `${u.label} ${esc(u.title)}` : ''}</span>${fmt(x.m)}</li>`; }).join('');
  return `<a class="dc-back pt-btn" href="${esc(backHref)}">낱말 목록으로</a>
    <header class="dc-head ${e.pic ? 'has-pic' : ''}">
      <div><p class="dc-kind">${[strandName(e.s), e.lv === '대회' ? '대회' : e.u[0] ? `${unitInfo(e.u[0])?.label}부터` : ''].filter(Boolean).join(', ')}</p>
        <h2 tabindex="-1">${esc(e.w)}</h2>${e.h || e.en ? `<p class="dc-alt">${e.h ? `<span lang="ko-Hani">${esc(e.h)}</span>` : ''}${e.en ? `<span lang="en">${esc(e.en)}</span>` : ''}</p>` : ''}</div>
      ${e.pic ? `<figure><img src="${e.pic.startsWith('https:') ? '' : '../'}${esc(e.pic)}" alt="${esc(e.w)}을 보여 주는 그림"></figure>` : ''}
    </header>
    <p class="dc-easy">${fmt(e.easy)}</p>
    ${row('교과서 뜻', e.mid && `<p class="dc-mid">${fmt(e.mid)}</p>`)}
    ${row('이 단원에서는', local && `<ul class="dc-local">${local}</ul>`)}
    ${row('이럴 때 써요', e.ex && `<p>${fmt(e.ex)}</p>`)}
    ${row('헷갈리는 짝', pairs)}
    ${row('배우는 차례', steps && `<ol class="dc-steps">${steps}</ol><p class="dc-note">단원을 누르면 계통 연계도에서 볼 수 있어요.</p>`)}
    ${row('필요한 수학', math && `<ul class="dc-math">${math}</ul>`)}
    ${row('함께 볼 낱말', near.length && `<ul class="dc-near">${near.map(n => `<li><a href="${esc(link(n))}">${esc(n.w)}</a></li>`).join('')}</ul>`)}
    ${e.say ? `<aside class="dc-say"><span class="dc-face"><img src="../assets/docssam-B2-thinking.webp" alt=""></span><p><b>독쌤 한마디</b>${fmt(e.say)}</p></aside>` : ''}`;
}

// ── 인쇄: 교재 색 두 단 사전 쪽. 낱말 하나는 단에서 갈라지지 않는다. book.js 가 부른다(모양은 dict.css 의 .dk-).
// makePage() 는 빈 교재 쪽(<section class="tb-page">)을 지면에 붙여 돌려준다.
export function dictPages(entries, makePage) {
  const out = []; let col = null;
  const next = () => {
    if (col && !col.nextElementSibling) col = null;
    if (col) { col = col.nextElementSibling; return; }
    const page = makePage(); out.push(page);
    page.classList.add('dk-page');
    page.querySelector('.tb-body').innerHTML = '<div class="dk-cols"><div class="dk-col"></div><div class="dk-col"></div></div>';
    col = page.querySelector('.dk-col');
  };
  let last = '';
  for (const e of entries) {
    const initial = initialOf(e.w), name = initial === 'A' ? '영문' : initial;
    const units = e.u.map(id => unitInfo(id)).filter(Boolean).slice(0, 3).map(u => `${u.label} ${esc(u.title)}`).join(' → ');
    const item = document.createElement('div'); item.className = 'dk-item'; item.dataset.cho = name;
    item.innerHTML = `<p class="dk-w"><b>${esc(e.w)}</b>${e.h ? `<span>${esc(e.h)}</span>` : ''}${e.en ? `<i>${esc(e.en)}</i>` : ''}</p>
      <p class="dk-easy">${fmt(e.easy)}</p>${e.mid && e.mid !== e.easy ? `<p class="dk-mid"><em>교과서</em>${fmt(e.mid)}</p>` : ''}${units ? `<p class="dk-u">${units}</p>` : ''}`;
    if (!col) next();
    const head = name !== last ? Object.assign(document.createElement('h3'), { className: 'dk-head', textContent: name }) : null;
    const put = () => { if (head) col.append(head); col.append(item); };
    put();
    if (col.scrollHeight > col.clientHeight + 1 && col.firstElementChild !== (head || item)) { head?.remove(); item.remove(); next(); put(); }
    last = name;
  }
  // 가장자리 첫소리 표시: 그 쪽에 실린 첫소리
  for (const page of out) {
    const here = new Set([...page.querySelectorAll('.dk-item')].map(i => i.dataset.cho));
    page.insertAdjacentHTML('beforeend', `<ol class="dk-edge" aria-hidden="true">${INITIALS.map(c => { const n = c === 'A' ? '영문' : c; return `<li${here.has(n) ? ' class="on"' : ''}>${n}</li>`; }).join('')}</ol>`);
  }
  return out;
}
