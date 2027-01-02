// 중·고등 「스스로 공부하기」 화면. 한 장에 한 행동. 주소: study/?unit=m12-u01&lesson=03
import { buildSlides, inquiries, answerKind, checkShort, checkChoice, summarize } from './slides.js';
import { createVoice, loadLines } from './voice.js?v=1';

const params = new URLSearchParams(location.search);
const unit = /^[a-z0-9-]+$/.test(params.get('unit') || '') ? params.get('unit') : 'm12-u01';
const lessonNo = /^\d\d$/.test(params.get('lesson') || '') ? params.get('lesson') : '';
const labOnly = Number(params.get('lab')) || 0;   // 교재 QR: 그 실험 하나만 연다
const V = '34';   // 교재 자료 판(textbook.js와 맞춘다)
const $root = document.getElementById('st');
const NUM = '①②③④⑤⑥';
let book, FIG, LABS = {}, BOGI = '㉠㉡㉢㉣㉤', lines, voice;
const labSet = () => new Set(Object.keys(LABS).map(Number));

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 교재의 글 표시. {{빈칸}}은 눌러서 확인한다.
function fmt(s) {
  return esc(s)
    .replace(/\{\{(.+?)\}\}/g, '<button type="button" class="st-blank" aria-label="빈칸 보기">$1</button>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/\[\[(.+?)\/(.+?)\]\]/g, '<span class="st-frac"><i>$1</i><i>$2</i></span>')
    .replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>')
    .replace(/\n/g, '<br>');
}
const fig = (name) => {
  if (!name) return '';
  const [id, arg] = Array.isArray(name) ? name : [name];
  return FIG[id] ? FIG[id](arg) : '';
};
const figure = (name, cap) => (name ? `<figure class="st-fig">${fig(name)}${cap ? `<figcaption>${fmt(cap)}</figcaption>` : ''}</figure>` : '');
const table = (t) => (t ? `<div class="st-tablewrap"><table class="st-table"><thead><tr>${t.head.map((h) => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 && t.rowHead !== false ? `<th>${fmt(c)}</th>` : `<td>${fmt(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>` : '');
// 독쌤이 말하는 자리. 녹음이 있으면 voice.attach가 「다시 듣기」를 켠다.
const docssam = (text, mood = 'B2-thinking', cls = '') => `<div class="st-talk${cls}"><img src="../assets/docssam-${mood}.webp" alt="독쌤"><div class="st-say"><p>${fmt(text)}</p><button type="button" class="st-replay" disabled></button></div></div>`;
const voiceButton = '<button type="button" class="st-voice"></button>';

// 얇은 말풍선(실험 장)의 글이 잘렸으면 눌러서 펼친다. 펼친 글은 아래 화면 위에 떠서 자리를 밀지 않는다.
function expandable(talk) {
  const p = talk.querySelector('p');
  const box = document.createElement('div'); box.className = 'st-tx';
  const more = document.createElement('span'); more.className = 'st-more'; more.setAttribute('aria-hidden', 'true');
  p.before(box); box.append(p, more);
  const open = () => talk.classList.contains('is-open');
  const set = (on) => { talk.classList.toggle('is-open', on); p.setAttribute('aria-expanded', String(on)); more.textContent = on ? '접기' : '더 보기'; };
  const check = () => {
    if (open()) return;
    const cut = p.scrollHeight > p.clientHeight + 2;
    talk.classList.toggle('is-cut', cut);
    if (cut) { p.setAttribute('role', 'button'); p.tabIndex = 0; set(false); }
    else ['role', 'tabindex', 'aria-expanded'].forEach((a) => p.removeAttribute(a));
  };
  const flip = () => { if (talk.classList.contains('is-cut')) set(!open()); };
  box.onclick = flip;
  p.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
  new ResizeObserver(check).observe(p);
  document.fonts?.ready.then(check);
}

function block(b) {
  if (b.p) return `<p class="st-p">${fmt(b.p)}</p>`;
  if (b.ul) return `<ul class="st-list">${b.ul.map((t) => `<li>${fmt(t)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol class="st-list">${b.ol.map((t) => `<li>${fmt(t)}</li>`).join('')}</ol>`;
  if (b.flow) return `<ol class="st-flow">${b.flow.map((t) => `<li>${fmt(t)}</li>`).join('')}</ol>`;
  if (b.fig) return figure(b.fig, b.cap);
  if (b.table) return table(b.table);
  if (b.key) return `<div class="st-key">${[].concat(b.key).map((t) => `<p>${fmt(t)}</p>`).join('')}</div>`;
  if (b.cols) return `<div class="st-cols">${b.cols.map((c) => `<div>${c.map(block).join('')}</div>`).join('')}</div>`;
  if (b.box) return `<aside class="st-box"><h4>${fmt(b.box.title)}</h4>${(b.box.text || []).map((t) => `<p class="st-p">${fmt(t)}</p>`).join('')}${figure(b.box.fig, b.box.cap)}</aside>`;
  return '';
}

// ── 저장(이 기기에만)
const store = {
  key: (l) => `sciLab.study:${unit}:${l}`,
  get(l) { try { return JSON.parse(localStorage.getItem(this.key(l))) || null; } catch { return null; } },
  set(l, v) { try { localStorage.setItem(this.key(l), JSON.stringify(v)); } catch { /* 저장 못 해도 공부는 계속 */ } },
};

// ── 중단원 고르기
function chooser() {
  const cards = book.lessons.map((L) => {
    const slides = buildSlides(book, L.no, labSet());
    const saved = store.get(L.no), fit = saved && saved.n === slides.length ? saved : null;
    const seen = fit ? Math.round(((fit.at + 1) / slides.length) * 100) : 0;
    const labs = slides.filter((s) => s.kind === 'lab').length, qs = slides.filter((s) => s.kind === 'q').length;
    return `<a class="st-card" href="?unit=${unit}&lesson=${L.no}"><b>${L.no}</b><h2>${esc(L.title)}</h2>
      <p>${labs ? `3D 실험 ${labs} · ` : ''}문제 ${qs}</p><span class="st-meter" aria-label="${seen}% 봤어요"><i style="width:${seen}%"></i></span><em>${fit ? (seen >= 100 ? '다 봤어요' : '이어서 하기') : '시작하기'}</em></a>`;
  }).join('');
  $root.innerHTML = `<header class="st-top"><a class="st-back" href="../textbook/?unit=${unit}">교재</a><span>${esc(book.sem)} ${book.no}단원</span></header>
    <main class="st-main"><h1>${esc(book.title)}</h1><p class="st-q">${fmt(book.question)}</p>
    <p class="st-sub">중단원을 하나 골라요. 개념을 읽고, 실험하고, 문제를 풀어요.</p><div class="st-cards">${cards}</div></main>`;
}

// ── 문제 한 장
function questionView(slide, rec, onMark) {
  const it = slide.item, kind = answerKind(it), a = [].concat(it.a);
  const el = document.createElement('div'); el.className = 'st-qa';
  const bogi = it.bogi ? `<div class="st-bogi"><span>보기</span><ul>${it.bogi.map((t, i) => `<li><i>${BOGI[i]}</i>${fmt(t)}</li>`).join('')}</ul></div>` : '';
  let slot = 0;
  const inline = kind === 'short' && (it.q.match(/\(\?\)/g) || []).length === a.length;
  const q = inline ? fmt(it.q).replace(/\(\?\)/g, () => `<input class="st-in" data-in="${slot}" aria-label="빈칸 ${++slot}" autocomplete="off">`) : fmt(it.q).replace(/\(\?\)/g, '(　　)');
  el.innerHTML = `<p class="st-qt">${q}</p>${(it.given || []).map((g) => `<p class="st-given">${fmt(g)}</p>`).join('')}${figure(it.fig, it.cap)}${table(it.table)}${bogi}
    <div class="st-answer"></div><div class="st-feed" aria-live="polite"></div>`;
  const box = el.querySelector('.st-answer'), feed = el.querySelector('.st-feed');
  let tries = 0;
  const why = () => (it.why ? `<p class="st-why">${fmt(it.why)}</p>` : '');
  const answerText = () => (it.choices ? a.map((i) => NUM[i]).join(', ') : a.join(', '));
  const finish = (ok, msg) => {
    if (rec.mark == null) { rec.mark = ok; onMark(ok); }
    rec.done = true;
    feed.innerHTML = `<p class="st-res ${ok ? 'ok' : 'no'}">${msg || (ok ? '맞았어요!' : `답은 ${fmt(answerText())}`)}</p>${why()}`;
    el.querySelectorAll('.st-answer button, .st-answer input, .st-qt input, .st-answer textarea').forEach((x) => { x.disabled = true; });
    el.dispatchEvent(new CustomEvent('answered', { bubbles: true }));
  };
  const again = () => {
    if (rec.mark == null) { rec.mark = false; onMark(false); }
    feed.innerHTML = '<p class="st-res no">다시 한번 생각해 봐요.</p>';
  };

  if (kind === 'choice' || kind === 'multi') {
    box.innerHTML = `<ol class="st-choices">${it.choices.map((c, i) => `<li><button type="button" data-c="${i}" aria-pressed="false"><i>${NUM[i]}</i><span>${fmt(c)}</span></button></li>`).join('')}</ol>${kind === 'multi' ? '<button type="button" class="st-btn" data-check>답 확인</button><p class="st-hint">맞는 것을 모두 골라요.</p>' : ''}`;
    const btns = [...box.querySelectorAll('[data-c]')];
    const reveal = () => btns.forEach((b) => { if (a.includes(Number(b.dataset.c))) b.classList.add('right'); });
    if (kind === 'choice') {
      btns.forEach((b) => { b.onclick = () => {
        const ok = checkChoice(it, Number(b.dataset.c)); tries += 1;
        if (ok) { reveal(); finish(true); }
        else { b.classList.add('wrong'); b.disabled = true; if (tries >= 2) { reveal(); finish(false); } else again(); }
      }; });
    } else {
      btns.forEach((b) => { b.onclick = () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); });
      box.querySelector('[data-check]').onclick = () => {
        const picked = btns.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => Number(b.dataset.c));
        if (!picked.length) return;
        tries += 1;
        if (checkChoice(it, picked)) { reveal(); finish(true); } else if (tries >= 2) { reveal(); finish(false); } else again();
      };
    }
  } else if (kind === 'ox') {
    box.innerHTML = '<div class="st-ox"><button type="button" data-ox="○">○</button><button type="button" data-ox="×">×</button></div>';
    box.querySelectorAll('[data-ox]').forEach((b) => { b.onclick = () => { const ok = b.dataset.ox === a[0]; b.classList.add(ok ? 'right' : 'wrong'); finish(ok); }; });
  } else if (kind === 'short') {
    if (!inline) box.innerHTML = a.map((_, i) => `<input class="st-in wide" data-in="${i}" aria-label="답 ${i + 1}" autocomplete="off" placeholder="답을 써요">`).join('');
    box.insertAdjacentHTML('beforeend', '<button type="button" class="st-btn" data-check>답 확인</button>');
    const inputs = () => [...el.querySelectorAll('[data-in]')].sort((x, y) => x.dataset.in - y.dataset.in);
    const selfCheck = () => {
      feed.innerHTML = `<p class="st-res no">답은 ${fmt(answerText())}</p>${why()}<p class="st-hint">내가 쓴 말이 같은 뜻인가요?</p><div class="st-self"><button type="button" class="st-btn ghost" data-self="1">같은 뜻이에요</button><button type="button" class="st-btn ghost" data-self="0">틀렸어요</button></div>`;
      feed.querySelectorAll('[data-self]').forEach((b) => { b.onclick = () => { if (b.dataset.self === '1') { rec.mark = true; onMark(true); finish(true); } else finish(false); }; });
    };
    const check = () => {
      const vals = inputs().map((x) => x.value.trim());
      if (vals.some((v) => !v)) { feed.innerHTML = '<p class="st-hint">빈칸을 모두 써 줘요.</p>'; return; }
      tries += 1;
      if (a.every((e, i) => checkShort(e, vals[i] ?? vals[0]))) finish(true);
      else if (tries >= 2) selfCheck(); else again();
    };
    box.querySelector('[data-check]').onclick = check;
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('[data-in]')) { e.preventDefault(); check(); } });
  } else {
    box.innerHTML = '<textarea class="st-text" rows="4" aria-label="내 답" placeholder="내 생각을 써 봐요. 공책에 써도 돼요."></textarea><button type="button" class="st-btn" data-model>모범 답안 보기</button>';
    box.querySelector('[data-model]').onclick = () => {
      box.querySelector('[data-model]').disabled = true;
      feed.innerHTML = `<div class="st-model"><b>모범 답안</b><p>${fmt(a.join(', '))}</p>${why()}${it.rubric ? `<b>이 말이 들어갔는지 살펴봐요</b><ul>${it.rubric.map((r) => `<li><label><input type="checkbox">${fmt(r)}</label></li>`).join('')}</ul>` : ''}</div>
        <div class="st-self"><button type="button" class="st-btn ghost" data-self="1">맞게 썼어요</button><button type="button" class="st-btn ghost" data-self="0">다시 볼래요</button></div>`;
      feed.querySelectorAll('[data-self]').forEach((b) => { b.onclick = () => {
        const ok = b.dataset.self === '1'; if (rec.mark == null || ok) { rec.mark = ok; onMark(ok); }
        rec.done = true; feed.querySelectorAll('[data-self]').forEach((x) => { x.disabled = true; x.classList.toggle('on', x === b); });
        el.dispatchEvent(new CustomEvent('answered', { bubbles: true }));
      }; });
    };
  }
  // 이미 푼 문제로 돌아오면 답과 풀이를 보여 준다
  if (rec.done) {
    el.querySelectorAll('.st-answer button, .st-answer input, .st-qt input, .st-answer textarea').forEach((x) => { x.disabled = true; });
    el.querySelectorAll('[data-c]').forEach((b) => { if (a.includes(Number(b.dataset.c))) b.classList.add('right'); });
    feed.innerHTML = `<p class="st-res ${rec.mark ? 'ok' : 'no'}">${rec.mark ? '맞았던 문제예요.' : '틀렸던 문제예요.'} 답: ${fmt(answerText())}</p>${why()}<button type="button" class="st-btn ghost" data-retry>다시 풀기</button>`;
    feed.querySelector('[data-retry]').onclick = () => { rec.done = false; rec.retry = true; el.replaceWith(questionView(slide, rec, () => {})); };
  }
  return el;
}

// ── 3D 실험 한 장. 돌려주는 것의 dispose()로 정리한다.
function labView(main, Q, k, opts, alive = () => true) {
  const guide = lines.lab(k);
  main.insertAdjacentHTML('beforeend', `<h2 class="st-h">탐구 ${Q.no}. ${fmt(Q.title)}</h2><p class="st-p">${fmt(Q.goal)}</p>
    <details class="st-how"><summary>실제 실험은 이렇게 해요</summary>${Q.kit ? `<p><b>준비물</b> ${fmt(Q.kit)}</p>` : ''}<ol class="st-list">${(Q.steps || []).map((t) => `<li>${fmt(t)}</li>`).join('')}</ol>${Q.safe ? `<p class="st-safe"><b>안전</b> ${fmt(Q.safe)}</p>` : ''}${figure(Q.fig, Q.cap)}</details>
    ${guide ? docssam(guide.text, 'B2-thinking', ' slim') : ''}<div class="st-lab"><p class="st-hint">실험실을 켜는 중이에요…</p></div>`);
  const host = main.querySelector('.st-lab');
  if (guide) expandable(main.querySelector('.st-talk.slim'));
  let handle = null, dead = false;
  LABS[k]().then((m) => {
    if (dead || !alive()) return null;
    host.innerHTML = '';
    return m.mount(host, Q, opts);
  }).then((h) => { if (!h) return; if (dead || !alive()) h.dispose(); else handle = h; })
    .catch((e) => { console.error(e); if (!dead && alive()) host.innerHTML = `<p class="st-hint">실험실을 열지 못했어요. 아래 표로 살펴봐요.</p>${table(Q.table)}`; });
  return { dispose() { dead = true; handle?.dispose(); } };
}

// ── 실험 하나만(교재 QR에서 온 길)
function labPage() {
  const x = inquiries(book).find((i) => i.k === labOnly);
  if (!x || !LABS[labOnly]) return chooser();
  $root.innerHTML = `<header class="st-top"><a class="st-back" href="../textbook/?unit=${unit}">교재</a><span class="st-where">${esc(book.title)} · 3D 실험</span>${voiceButton}</header>
    <main class="st-main k-lab"></main><footer class="st-nav"><a class="st-btn" href="?unit=${unit}&lesson=${x.lesson.no}">이 중단원 공부하기 ›</a></footer>`;
  voice.toggle($root.querySelector('.st-voice'));
  const fresh = voice.enter(`lab${labOnly}`);
  labView($root.querySelector('.st-main'), x.Q, labOnly, {});
  voice.attach($root.querySelector('.st-talk'), lines.lab(labOnly), fresh);
}

// ── 덱
function deck() {
  const slides = buildSlides(book, lessonNo, labSet());
  if (!slides.length) return chooser();
  const L = slides[0].lesson;
  const saved = store.get(lessonNo);
  const S = saved && saved.n === slides.length ? saved : { n: slides.length, at: 0, recs: {}, rows: {} };
  const save = () => store.set(lessonNo, S);
  const marks = () => Object.fromEntries(Object.entries(S.recs).filter(([, r]) => r.mark != null).map(([i, r]) => [i, r.mark]));
  let labHandle = null, token = 0;

  $root.innerHTML = `<header class="st-top"><a class="st-back" href="?unit=${unit}">중단원</a><span class="st-where"></span><span class="st-count"></span>${voiceButton}</header>
    <div class="st-progress"><i></i></div><main class="st-main" tabindex="-1"></main>
    <footer class="st-nav"><button type="button" class="st-btn ghost" data-prev>‹ 이전</button><button type="button" class="st-btn" data-next>다음 ›</button></footer>`;
  const $ = (q) => $root.querySelector(q), main = $('.st-main'), next = $('[data-next]'), prev = $('[data-prev]');

  voice.toggle($('.st-voice'));

  const go = (i) => { S.at = Math.max(0, Math.min(slides.length - 1, i)); save(); render(); };

  function render() {
    const i = S.at, s = slides[i], mine = ++token;
    labHandle?.dispose(); labHandle = null;
    main.innerHTML = ''; main.className = `st-main k-${s.kind}`;
    $('.st-where').textContent = `${L.no} ${L.title} · ${s.step}`;
    $('.st-count').textContent = `${i + 1} / ${slides.length}`;
    $('.st-progress i').style.width = `${((i + 1) / slides.length) * 100}%`;
    prev.disabled = i === 0;
    next.hidden = i === slides.length - 1;
    next.textContent = s.kind === 'cover' ? '시작하기 ›' : '다음 ›';
    next.classList.remove('pulse');
    const add = (html) => main.insertAdjacentHTML('beforeend', html);
    const fresh = voice.enter(`${i}`);
    let said = null;   // 이 장의 말풍선 대사

    if (s.kind === 'cover') {
      const count = (k) => slides.filter((x) => x.kind === k).length;
      add(`<p class="st-kicker">${esc(book.sem)} ${book.no}단원 ${esc(book.title)}</p><h1><b>${L.no}</b>${esc(L.title)}</h1>
        <ul class="st-plan"><li><b>개념</b> 읽고 바로 확인해요</li>${count('lab') ? `<li><b>3D 실험</b> ${count('lab')}가지를 직접 해 봐요</li>` : ''}<li><b>문제</b> ${count('q')}개를 풀어요</li></ul>
        ${docssam((said = lines.cover(L.no))?.text ?? '오늘은 한 장에 한 가지씩만 해요. 천천히 가도 괜찮아요.')}`);
      said ||= lines.common('cover');
    } else if (s.kind === 'read') {
      add(`${s.title ? `<h2 class="st-h">${fmt(s.title)}</h2>` : ''}${s.blocks.map(block).join('')}`);
      if (s.words?.length) add(`<div class="st-words">${s.words.map((w) => `<details><summary>${esc(w.word)}</summary><p>${w.hanja ? `${esc(w.hanja)} · ` : ''}${fmt(w.mean)}</p></details>`).join('')}</div>`);
      if (s.plus?.length) add(`<div class="st-plus">${s.plus.map((p) => `<details><summary>${esc(p.plus)}</summary><p>${fmt(p.text)}</p></details>`).join('')}</div>`);
      if (s.tips?.length) { add(docssam(s.tips[0])); said = lines.tip(s.tips[0]); }
    } else if (s.kind === 'q') {
      if (s.type) add(`<p class="st-kicker">유형 · ${esc(s.type.name)}</p>`);
      if (s.inquiry) add(`<p class="st-kicker">탐구 ${s.inquiry.no} · ${esc(s.inquiry.title)}</p>${table(s.inquiry.table)}${figure(s.inquiry.resultFig, s.inquiry.resultCap)}`);
      const rec = (S.recs[i] ||= {});
      main.appendChild(questionView(s, rec, () => save()));
      if (rec.done) next.classList.add('pulse');
    } else if (s.kind === 'lab') {
      said = lines.lab(s.k);
      labHandle = labView(main, s.inquiry, s.k, { rows: S.rows[s.k], onRecord: (rows) => { S.rows[s.k] = rows; save(); if (rows.length >= 2) next.classList.add('pulse'); } }, () => mine === token);
    } else if (s.kind === 'inquiry') {
      const Q = s.inquiry, has = Q.table || Q.resultFig || (Q.result || []).length;
      add(`<h2 class="st-h">탐구 ${Q.no}. ${fmt(Q.title)}</h2><p class="st-p">${fmt(Q.goal)}</p>${Q.kit ? `<p class="st-p"><b>준비물</b> ${fmt(Q.kit)}</p>` : ''}
        <ol class="st-list">${(Q.steps || []).map((t) => `<li>${fmt(t)}</li>`).join('')}</ol>${Q.safe ? `<p class="st-safe"><b>안전</b> ${fmt(Q.safe)}</p>` : ''}${figure(Q.fig, Q.cap)}
        ${has ? `<button type="button" class="st-btn" data-result>결과 보기</button><div class="st-result" hidden><h3 class="st-h3">결과</h3>${table(Q.table)}${figure(Q.resultFig, Q.resultCap)}${(Q.result || []).length ? `<ul class="st-list">${Q.result.map((t) => `<li>${fmt(t)}</li>`).join('')}</ul>` : ''}</div>` : ''}`);
      const open = main.querySelector('[data-result]');
      if (open) open.onclick = () => { main.querySelector('.st-result').hidden = false; open.remove(); next.classList.add('pulse'); };
    } else if (s.kind === 'wrap') {
      add(`<h2 class="st-h">탐구 ${s.inquiry.no} 정리</h2><div class="st-key">${s.inquiry.read.map((t) => `<p>${fmt(t)}</p>`).join('')}</div>${docssam('실험에서 본 것과 견줘 보며 읽어요.', 'B3-praise')}`);
      said = lines.common('wrap');
    } else if (s.kind === 'example') {
      const E = s.type.ex, key = [].concat(s.type.key || []);
      add(`<p class="st-kicker">유형 · ${esc(s.type.name)}</p>${key.length ? `<div class="st-key">${key.map((k) => `<p>${fmt(k)}</p>`).join('')}</div>` : ''}
        <h2 class="st-h">예제</h2><p class="st-qt">${fmt(E.q)}</p>${figure(E.fig, E.cap)}${table(E.table)}
        <ol class="st-sol">${E.sol.map((t) => `<li hidden>${fmt(t)}</li>`).join('')}<li class="st-final" hidden><b>답</b> ${fmt(E.a)}</li></ol>
        <button type="button" class="st-btn" data-sol>풀이 한 줄 보기</button>`);
      const steps = [...main.querySelectorAll('.st-sol li')], btn = main.querySelector('[data-sol]');
      btn.onclick = () => { const li = steps.find((x) => x.hidden); if (li) li.hidden = false; if (!steps.some((x) => x.hidden)) { btn.remove(); next.classList.add('pulse'); } };
    } else if (s.kind === 'result') {
      // 이 마무리 앞까지 채점한 문제(도전 마무리는 도전 문제만)
      const part = slides.map((x, k) => (k < i && !!x.extra === !!s.extra ? x : {}));
      const R = summarize(book, part, marks());
      const wrong = part.map((x, k) => (x.scored && S.recs[k]?.mark === false ? k : -1)).filter((k) => k >= 0);
      add(`<h2 class="st-h">${s.extra ? '도전 결과' : '오늘의 결과'}</h2>
        <p class="st-score"><b>${R.right}</b> / ${R.total} 맞았어요${R.done < R.total ? ` <small>(안 푼 문제 ${R.total - R.done}개)</small>` : ''}</p>
        <ul class="st-types">${R.rows.map((r) => `<li class="${r.right < r.done ? 'weak' : ''}"><span>${esc(r.name)}</span><b>${r.right}/${r.done}</b></li>`).join('')}</ul>
        ${wrong.length ? `<p class="st-p">틀린 문제를 다시 풀어 볼까요?</p><div class="st-jump">${wrong.map((k) => `<button type="button" class="st-btn ghost" data-jump="${k}">${k + 1}번 장</button>`).join('')}</div>` : ''}
        ${docssam(R.weak.length ? `「${R.weak[0].name}」을 개념에서 한 번 더 읽으면 좋아요.` : R.done ? '모두 맞았어요. 정말 잘했어요!' : '문제를 풀면 어떤 부분이 약한지 알려 줄게요.', R.weak.length ? 'B4-encourage' : 'B3-praise')}
        <p class="st-links"><a href="?unit=${unit}">다른 중단원</a> <a href="../textbook/?unit=${unit}">교재 보기</a> <button type="button" class="st-link" data-restart>처음부터 다시</button></p>`);
      main.querySelectorAll('[data-jump]').forEach((b) => { b.onclick = () => go(Number(b.dataset.jump)); });
      main.querySelector('[data-restart]').onclick = () => { S.recs = {}; S.rows = {}; go(0); };
      // 화면 글에는 유형 이름이 끼지만 소리는 이름 없는 공통 줄
      said = lines.common(R.weak.length ? 'result-weak' : R.done ? 'result-clear' : 'result-none');
    }
    voice.attach(main.querySelector('.st-talk'), said, fresh);
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  main.addEventListener('click', (e) => { const b = e.target.closest('.st-blank'); if (b) b.classList.add('open'); });
  main.addEventListener('answered', () => next.classList.add('pulse'));
  next.onclick = () => go(S.at + 1);
  prev.onclick = () => go(S.at - 1);
  addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, button, summary, a') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(S.at + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(S.at - 1); }
  });
  render();
}

async function main() {
  try {
    [{ book }, { FIG }] = await Promise.all([import(`../data/textbook/${unit}.js?v=${V}`), import(`../data/textbook/${unit}.figures.js?v=${V}`)]);
  } catch (e) { console.error(e); $root.innerHTML = '<p class="st-msg">이 단원은 아직 준비 중이에요.</p>'; return; }
  if (book.stage !== 'middle') { $root.innerHTML = '<p class="st-msg">이 화면은 중·고등 단원에서 써요.</p>'; return; }
  if (book.stage === 'middle') BOGI = 'ㄱㄴㄷㄹㅁ';
  document.title = `${book.title} 스스로 공부 · 지필드 과학`;
  LABS = await import(`./labs/${unit}.js?v=${V}`).then((m) => m.LABS).catch(() => ({}));
  if (labOnly || lessonNo) { lines = await loadLines(unit); voice = createVoice(); }
  if (labOnly) labPage(); else if (lessonNo) deck(); else chooser();
}
main();
