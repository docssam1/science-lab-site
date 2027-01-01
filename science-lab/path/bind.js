// 교재 만들기 화면. 위에서 아래로 고르면 옆의 표지·차례·예상 쪽수가 바로 바뀐다. 고른 것은 state.bind.
// book.js 가 함께 쓰는 것(꼭지 칩, 설정 정리, 표지, 권 나누기)도 여기서 내보낸다.
import { UNITS } from '../data/path/index.gen.js';
import { STRANDS, PLACE, NEEDS, MATH } from '../data/path/strands.js?v=2';
import * as G from './graph.js?v=2';
import { unitInfo, unitOrder, loadWords } from './words.js?v=2';

export const MAX_PAGES = 250;
export const CHIPS = {
  elementary: [['open', '단원 열기', ['open']], ['concept', '개념', ['concept']], ['check', '다지기', ['check']], ['essay', '서술형', ['essay']], ['read', '융합 읽기와 탐구', ['steam', 'make']], ['wrap', '정리·평가', ['summary']]],
  middle: [['open', '단원 열기', ['open']], ['concept', '개념', ['concept']], ['inq', '탐구', ['inq']], ['type', '유형', ['type']], ['drill', '내신', ['drill']], ['deep', '실력', ['deep']], ['read', '융합 읽기', ['steam']], ['wrap', '정리·평가', ['summary', 'exam']], ['top', '도전', ['step', 'top']], ['mock', '수능형', ['mock']]],
};
// 따로 고르지 않았을 때의 꼭지. 수능형은 「심화 더하기」를 켜거나 직접 골라야 들어간다
const defaultKinds = stage => CHIPS[stage].map(c => c[0]).filter(k => k !== 'mock');
const COURSE_BASE = ['concept', 'inq', 'type', 'drill'], COURSE_DEEP = ['deep', 'top', 'mock'];
// 과정으로 묶을 때: 초등은 모두, 중·고등은 개념·탐구·유형·내신에 「심화 더하기」
const courseKinds = deep => ({ elementary: defaultKinds('elementary'), middle: CHIPS.middle.map(c => c[0]).filter(k => COURSE_BASE.includes(k) || (deep && COURSE_DEEP.includes(k))) });
export const EXTRAS = [['before', '미리 알고 오기', '이 과정보다 앞 학년 단원의 이름과 낱말'], ['map', '계통도 한 장', '고른 단원이 줄기의 어디에 있는지, 필요한 수학은 무엇인지'], ['math', '수학 징검다리', '이 책의 단원에 꼭 필요한 수학만, 확인 문제까지'], ['dict', '독쌤의 과학사전', '이 책에 나오는 낱말만'], ['answers', '정답과 해설', '고른 차시와 꼭지의 것만']];

export const ORDERED = [...UNITS].sort((a, b) => unitOrder(a.id) - unitOrder(b.id));
const BY = new Map(UNITS.map(u => [u.id, u]));
export const unitData = id => BY.get(id);
export const stageOf = id => (BY.get(id)?.stage === 'middle' ? 'middle' : 'elementary');
export const termLabel = sem => { if (!/^\d-\d$/.test(sem)) return sem; const [g, t] = sem.split('-'); const u = UNITS.find(x => x.sem === sem); return `${u?.stage === 'middle' ? '중' : '초'}${g} ${t}학기`; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function normalize(raw = {}) {
  const kinds = {};
  for (const stage of Object.keys(CHIPS)) kinds[stage] = (raw.kinds?.[stage] ?? defaultKinds(stage)).filter(k => CHIPS[stage].some(c => c[0] === k));
  const seen = new Set();
  const units = (raw.units || []).filter(u => u && BY.get(u.id)?.ready && !seen.has(u.id) && seen.add(u.id))
    .map(u => ({ id: u.id, lessons: Array.isArray(u.lessons) && u.lessons.length < BY.get(u.id).lessons.length ? [...u.lessons].sort() : null }))
    .filter(u => !u.lessons || u.lessons.length);
  return {
    way: ['strand', 'term', 'plan', 'pick'].includes(raw.way) ? raw.way : 'strand',
    strand: STRANDS.some(s => s.id === raw.strand) ? raw.strand : 'phy',
    sem: UNITS.some(u => u.sem === raw.sem) ? raw.sem : '3-1',
    units, kinds,
    // 과정으로 묶은 책만: 과정 이름, 앞 학년 마디, 심화 더하기, 과정이 달라졌는지 보는 열쇠
    courseName: raw.way === 'plan' ? String(raw.courseName || '').slice(0, 40) : '',
    before: raw.way === 'plan' && Array.isArray(raw.before) ? raw.before.filter(id => G.nodeInfo(id)) : [],
    deep: raw.way === 'plan' && !!raw.deep, planKey: String(raw.planKey || ''),
    extras: Object.fromEntries(EXTRAS.map(([k]) => [k, raw.extras?.[k] ?? true])),
    mode: raw.mode === 'teacher' ? 'teacher' : 'student',
    title: String(raw.title || '').slice(0, 30), name: String(raw.name || '').slice(0, 12),
    cover: raw.cover === 'b' ? 'b' : 'a', split: raw.split !== false,
  };
}
export const classesFor = (cfg, stage) => CHIPS[stage].filter(c => cfg.kinds[stage].includes(c[0])).flatMap(c => c[2]);

export function mathTopics(ids) {
  const need = new Set(ids.flatMap(id => NEEDS[id]?.must || []));
  return MATH.filter(m => need.has(m.id)).sort((a, b) => a.order - b.order);
}

// 책 이름: 적은 이름 → 「○○의 과학」 → 줄기(학기) 이름. 「지필드 과학」은 표지 위에 따로 적힌다
export function bookNames(cfg, ids = cfg.units.map(u => u.id)) {
  const strands = [...new Set(ids.map(id => PLACE[id]?.[0]).filter(Boolean))];
  const sems = [...new Set(ids.map(id => BY.get(id)?.sem))];
  const strand = STRANDS.find(s => s.id === (strands.length === 1 ? strands[0] : ''));
  const of = strand?.name || (sems.length === 1 && sems[0] ? termLabel(sems[0]) : '');
  const labels = [...new Set([...ids].sort((a, b) => unitOrder(a) - unitOrder(b)).map(id => unitInfo(id)?.label))].filter(Boolean);
  return {
    title: cfg.title.trim() || cfg.courseName || (cfg.name.trim() ? `${cfg.name.trim()}의 과학` : of || '지필드 과학'),
    sub: [cfg.title.trim() || cfg.name.trim() ? of : '', labels.length > 1 ? `${labels[0]}부터 ${labels.at(-1)}까지` : labels[0]].filter(Boolean).join(', '),
    grades: labels.length > 1 ? `${labels[0]}–${labels.at(-1)}` : labels[0] || '',
    of,
  };
}

// ── 쪽수 어림. PAGES 는 tools/path/pages.mjs 가 잰 값이고, 없는 단원은 보통 크기로 친다.
const FALLBACK = { middle: { body: 48, a: 6, lessons: 3 }, elementary: { body: 26, a: 2, lessons: 4 } };
export function unitPages(cfg, unit, PAGES) {
  const stage = stageOf(unit.id), classes = new Set(classesFor(cfg, stage)), row = PAGES?.[unit.id];
  const all = row?.[cfg.mode === 'teacher' ? 't' : 's'];
  const picked = l => !l || !unit.lessons || unit.lessons.includes(l);
  if (!all) {
    const f = FALLBACK[stage], part = (unit.lessons?.length ?? f.lessons) / f.lessons * (classes.size / CHIPS[stage].flatMap(c => c[2]).length);
    return { body: Math.round(f.body * part), answers: cfg.extras.answers ? Math.ceil(f.a * part) : 0, guess: true };
  }
  const chosen = all.filter(([k, l]) => classes.has(k) && picked(l));
  const questions = all.filter(([k]) => k !== 'open').length || 1;
  const frac = chosen.filter(([k]) => k !== 'open').length / questions;
  return { body: chosen.length, answers: cfg.extras.answers && frac ? Math.max(1, Math.round(row.a * frac)) : 0, guess: false };
}
export function frontPages(cfg, ids, wordCount) {
  const topics = mathTopics(G.nodesOfBook(cfg.units.filter(u => ids.includes(u.id)))).length;
  const lines = ids.length + cfg.units.filter(u => ids.includes(u.id)).reduce((n, u) => n + (u.lessons?.length ?? BY.get(u.id).lessons.length), 0) + 6;
  return {
    cover: 1, toc: Math.ceil(lines / 30), before: cfg.extras.before ? Math.ceil((cfg.before?.length || 0) / 9) : 0, map: cfg.extras.map ? 1 : 0,
    math: cfg.extras.math && topics ? Math.ceil(topics / 2) : 0,
    dict: cfg.extras.dict ? Math.ceil(wordCount(ids) / 30) : 0,
    mathAnswers: cfg.extras.math && cfg.extras.answers && topics ? 1 : 0,
  };
}
export function estimate(cfg, PAGES, wordCount = () => 0) {
  const units = cfg.units.map(u => ({ id: u.id, ...unitPages(cfg, u, PAGES) }));
  const sum = list => { const ids = list.map(u => u.id); return Object.values(frontPages(cfg, ids, wordCount)).reduce((a, b) => a + b, 0) + list.reduce((n, u) => n + u.body + u.answers, 0); };
  const total = units.length ? sum(units) : 0;
  let volumes = [units];
  if (cfg.split && total > MAX_PAGES && units.length > 1) {
    // 단원 차례를 지키며, 가장 적은 권수로 고르게 나눈다(한 권 250쪽 이하. 한 단원이 그보다 크면 혼자 한 권).
    for (let n = Math.ceil(total / MAX_PAGES); n <= units.length; n++) {
      const goal = total / n, out = [[]];
      for (const u of units) {
        const cur = out.at(-1);
        if (cur.length && out.length < n && (sum([...cur, u]) > MAX_PAGES || sum(cur) + (u.body + u.answers) / 2 > goal)) out.push([u]); else cur.push(u);
      }
      volumes = out;
      if (out.every(v => v.length === 1 || sum(v) <= MAX_PAGES)) break;
    }
  }
  return { units, total, volumes: volumes.map(v => ({ ids: v.map(u => u.id), pages: v.length ? sum(v) : 0 })) };
}

// ── 표지. 화면 미리보기와 책이 같은 것을 쓴다(모양은 bind.css 의 .cv).
const OBJECTS = {
  'm11-u01': 'scope', 'm11-u02': 'leaf-section', 'm11-u03': 'boil-water', 'm11-u04': 'heat-ice', 'm12-u01': 'ferris', 'm12-u02': 'c3Bottle', 'm12-u03': 'telescope',
  'm21-u01': 'distill-simple', 'm21-u02': 'soil', 'm21-u03': 'periscope', 'm21-u04': 'electrolysis',
  's31-u01': 'spring-book', 's31-u02': 'viewbox', 's31-u03': 'hy-tank', 's31-u04': 'cage', 's32-u01': 'bottle-b', 's32-u02': 'coast-cliff', 's32-u03': 'bell', 's32-u04': 'germ-hand',
  's41-u01': 'compass', 's41-u02': 'kettle', 's41-u03': 'erupt', 's41-u04': 'yeast-zoom', 's42-u01': 'galileo', 's42-u02': 'forest', 's42-u03': 'gen-run', 's42-u04': 'en-wind',
  's51-u01': 'fos-ammo', 's51-u02': 'lighthouse', 's51-u03': 'weigh-before', 's51-u04': 'o-kidney', 's52-u01': 'filter', 's52-u02': 'icebox', 's52-u03': 'ship', 's52-u04': 're-dam',
  's61-u01': 'make1', 's61-u02': 'cyclist', 's61-u03': 'celery-dye', 's61-u04': 'globe-spin', 's62-u01': 'angbu', 's62-u02': 'twoFlames', 's62-u03': 'motor-run', 's62-u04': 'bk-weigh',
};
export const coverObject = id => (OBJECTS[id] ? `https://docssam1.github.io/science-lab-assets/textbook/${id}/${OBJECTS[id]}.webp` : BY.get(id)?.cover || '');

export function coverHtml(cfg, ids, { vol = 0, vols = 1 } = {}) {
  const n = bookNames(cfg, ids), pic = coverObject(ids[0] || ''), shown = ids.length > 6 ? ids.slice(0, 5) : ids;
  const big = vols > 1 ? String(vol + 1) : n.grades.split('–')[0];
  const units = shown.map(id => `<li><i>${esc(unitInfo(id)?.label)}</i>${esc(BY.get(id).title)}</li>`).join('') + (ids.length > shown.length ? `<li><i></i>그 밖에 ${ids.length - shown.length}단원</li>` : '');
  return `<div class="cv cv-${cfg.cover}">
    <span class="cv-big" aria-hidden="true">${esc(big)}</span>
    <header><span class="cv-series">지필드 과학</span><span class="cv-vol">${vols > 1 ? `${vol + 1}권` : esc(n.grades)}</span></header>
    <h1 class="${n.title.length > 14 ? 'long' : ''}">${esc(n.title).replace(' · ', ' ·<br>')}</h1>
    <p class="cv-sub">${esc(n.sub)}${cfg.mode === 'teacher' ? '<b>교사용</b>' : ''}</p>
    <figure>${pic ? `<img src="${pic}" alt="">` : ''}</figure>
    <ul>${units}</ul>
    <footer><span class="cv-name">이름<em>${esc(cfg.name)}</em></span><span class="cv-pub">지필드 영재교육</span></footer>
  </div>`;
}

// ── 화면
function css() {
  if (document.getElementById('bind-css')) return Promise.resolve();
  return new Promise(done => { const l = Object.assign(document.createElement('link'), { id: 'bind-css', rel: 'stylesheet', href: 'bind.css?v=1' }); l.onload = l.onerror = done; document.head.append(l); });
}
const WAYS = [['strand', '줄기로 한 권', '물리, 화학처럼 한 줄기를 학년을 이어서'], ['term', '학기로 한 권', '한 학기의 단원을 모두'], ['plan', '내 설계대로', '학습 설계에서 정한 차례대로'], ['pick', '직접 고르기', '단원과 차시를 하나씩']];

export async function mount(el, { params, state }) {
  const [, PAGES, words] = await Promise.all([css(), import('../data/path/pages.gen.js').then(m => m.PAGES).catch(() => ({})), loadWords()]);
  const wordCount = ids => words.filter(w => w.u.some(u => ids.includes(u))).length;
  const moved = G.migrateState(state.get());
  if (moved) state.set(moved);
  const stored = state.get().bind;
  // 지금 과정(대회 준비면 그 설계)에서 책에 들어갈 단원과 차시
  const planNow = () => {
    const s = state.get(), course = G.currentCourse(s);
    const nodes = course ? G.buildPlan({ course, math: s.math ?? G.defaultMath(course.from), days: course.days, start: course.start, done: s.done || [] }).units : s.plan?.units || [];
    const units = G.bookUnits(nodes).filter(u => BY.get(u.id)?.ready);
    const name = course ? G.courseName(course) : '';
    return { course, units, name, before: course ? G.courseBefore(course) : [], deep: !!course?.deep, strand: course?.strand || s.plan?.strand, key: JSON.stringify([name, units, !!course?.deep]) };
  };
  const planUnits = () => planNow().units.map(u => u.id);
  const preset = c => {
    if (c.way === 'strand') return ORDERED.filter(u => u.ready && PLACE[u.id]?.[0] === c.strand).map(u => u.id);
    if (c.way === 'term') return ORDERED.filter(u => u.ready && u.sem === c.sem).map(u => u.id);
    return c.units.map(u => u.id);
  };
  let cfg = normalize(stored || { strand: state.get().strand });
  const fill = (was = cfg.way) => {
    if (cfg.way === 'plan') {
      const p = planNow();
      Object.assign(cfg, { units: p.units, courseName: p.name, before: p.before, deep: p.deep, planKey: p.key });
      if (p.course) cfg.kinds = courseKinds(p.deep);
      return;
    }
    if (was === 'plan') cfg.kinds = { elementary: defaultKinds('elementary'), middle: defaultKinds('middle') };
    Object.assign(cfg, { units: preset(cfg).map(id => ({ id, lessons: null })), courseName: '', before: [], deep: false, planKey: '' });
  };
  if (params.get('from') === 'plan') { cfg.way = 'plan'; cfg.strand = planNow().strand || cfg.strand; fill(); }
  else if (!stored || (cfg.way === 'plan' && cfg.planKey !== planNow().key)) fill();
  const open = new Set(cfg.units.filter(u => u.lessons).map(u => u.id));

  const radio = (name, v, t, d, on) => `<label class="bd-way"><input type="radio" name="${name}" value="${v}" ${on ? 'checked' : ''}><span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></label>`;
  const check = (attrs, t, on, off = false) => `<label class="bd-check"><input type="checkbox" ${attrs} ${on ? 'checked' : ''} ${off ? 'disabled' : ''}><span>${t}</span></label>`;
  el.innerHTML = `<div class="bd">
    <header class="bd-top"><h1>교재 만들기</h1><p class="pt-lead">단원과 꼭지를 고르면 표지, 차례, 쪽 번호가 갖춰진 책 한 권이 돼요.</p></header>
    <form class="bd-form">
      <section><h2>시작하는 길</h2>
        <div class="bd-ways" role="radiogroup" aria-label="시작하는 길">${WAYS.map(([v, t, d]) => radio('way', v, t, d, cfg.way === v)).join('')}</div>
        <div class="bd-sub" id="bd-sub"></div></section>
      <section><h2>단원</h2><p class="bd-hint">차시를 펼쳐 일부만 고를 수 있어요.</p><div id="bd-units"></div></section>
      <section><h2>꼭지</h2><div id="bd-deep"></div><div id="bd-kinds"></div></section>
      <section><h2>더할 것</h2><div class="bd-extras" id="bd-extras"></div></section>
      <section><h2>책 모양</h2>
        <div class="bd-fields">
          <div class="pt-field"><span>쓰는 사람</span><div class="pt-seg" data-seg="mode" role="group" aria-label="쓰는 사람"><button type="button" data-v="student">학생용</button><button type="button" data-v="teacher">교사용</button></div></div>
          <div class="pt-field"><span>표지</span><div class="pt-seg" data-seg="cover" role="group" aria-label="표지 고르기"><button type="button" data-v="a">밝은 표지</button><button type="button" data-v="b">초록 표지</button></div></div>
          <label class="pt-field">책 이름<input type="text" name="title" maxlength="30" value="${esc(cfg.title)}"></label>
          <label class="pt-field">이름 칸<input type="text" name="name" maxlength="12" value="${esc(cfg.name)}" placeholder="비워 두면 손으로 써요"></label>
        </div></section>
    </form>
    <aside class="bd-side" aria-label="미리보기">
      <div class="bd-cover"><div id="bd-cover"></div></div>
      <p class="bd-total" role="status" id="bd-total"></p>
      <div id="bd-vols"></div>
      <div id="bd-go"></div>
      <h3>차례</h3><ol id="bd-toc"></ol>
    </aside>
  </div>`;
  const $ = s => el.querySelector(s);

  function drawSub() {
    const sems = [...new Set(ORDERED.map(u => u.sem + (u.stage === 'middle' ? 'm' : 'e')))].map(s => s.slice(0, -1));
    $('#bd-sub').innerHTML = cfg.way === 'strand' ? `<div class="pt-seg" role="group" aria-label="줄기">${STRANDS.map(s => `<button type="button" data-strand="${s.id}" aria-pressed="${s.id === cfg.strand}">${s.name}</button>`).join('')}</div>`
      : cfg.way === 'term' ? `<label class="pt-field">학기<select name="sem">${sems.map(s => `<option value="${s}" ${s === cfg.sem ? 'selected' : ''}>${termLabel(s)}</option>`).join('')}</select></label>`
      : cfg.way !== 'plan' ? ''
      : planUnits().length ? (cfg.courseName ? `<p class="bd-hint">지금 과정: <b>${esc(cfg.courseName)}</b> <a href="#/plan">과정 바꾸기</a></p>` : '')
      : `<p class="bd-hint">${planNow().course ? '지금 과정에 남은 단원이 없어요.' : '아직 설계가 없어요.'} <a href="#/plan">학습 설계</a>에서 과정을 먼저 정해 주세요.</p>`;
  }
  function shownUnits() {
    const chosen = new Set(cfg.units.map(u => u.id));
    if (cfg.way === 'strand') return ORDERED.filter(u => PLACE[u.id]?.[0] === cfg.strand || chosen.has(u.id));
    if (cfg.way === 'term') return ORDERED.filter(u => u.sem === cfg.sem || chosen.has(u.id));
    if (cfg.way === 'plan') return planUnits().map(id => BY.get(id));
    return ORDERED;
  }
  function drawUnits() {
    const list = shownUnits();
    $('#bd-units').innerHTML = list.length ? `<ul class="bd-units">${list.map(u => {
      const sel = cfg.units.find(x => x.id === u.id), isOpen = open.has(u.id) && u.ready;
      const picked = l => sel && (!sel.lessons || sel.lessons.includes(l));
      return `<li><div class="bd-unit">${check(`data-unit="${u.id}" ${sel?.lessons ? 'data-some="1"' : ''}`, `<i>${unitInfo(u.id).label}</i>${esc(u.title)}`, !!sel, !u.ready)}
        ${u.ready ? `<button type="button" class="bd-more" data-more="${u.id}" aria-expanded="${isOpen}">${sel?.lessons ? `${sel.lessons.length}/${u.lessons.length}차시` : `${u.lessons.length}차시`}</button>` : '<span class="bd-wait">준비 중</span>'}</div>
        ${isOpen ? `<ul class="bd-lessons">${u.lessons.map(l => `<li>${check(`data-lesson="${l.no}" data-of="${u.id}"`, `<i>${l.no}</i>${esc(l.title)}`, picked(l.no))}</li>`).join('')}</ul>` : ''}</li>`;
    }).join('')}</ul>` : '<p class="bd-hint">고를 단원이 없어요.</p>';
    $('#bd-units').querySelectorAll('[data-some]').forEach(i => { i.indeterminate = true; });
  }
  function drawKinds() {
    $('#bd-deep').innerHTML = cfg.way === 'plan' && cfg.courseName && cfg.units.some(u => stageOf(u.id) === 'middle') ? check('data-deep', '<b>심화 더하기</b><small>중·고등 단원에 실력, 도전, 수능형을 넣어요</small>', cfg.deep) : '';
    $('#bd-extras').innerHTML = EXTRAS.filter(([k]) => k !== 'before' || cfg.before.length).map(([k, t, d]) => check(`data-extra="${k}"`, `<b>${t}</b><small>${d}</small>`, cfg.extras[k])).join('');
    const stages = [...new Set(cfg.units.map(u => stageOf(u.id)))];
    $('#bd-kinds').innerHTML = (stages.length ? ['elementary', 'middle'].filter(s => stages.includes(s)) : ['elementary']).map(s => `<fieldset class="bd-kinds"><legend>${s === 'middle' ? '중·고등 단원' : '초등 단원'}</legend>${CHIPS[s].map(([k, t]) => check(`data-kind="${k}" data-stage="${s}"`, t, cfg.kinds[s].includes(k))).join('')}</fieldset>`).join('');
  }
  function drawSide() {
    el.querySelectorAll('[data-seg] button').forEach(b => b.setAttribute('aria-pressed', cfg[b.parentNode.dataset.seg] === b.dataset.v));
    const e = estimate(cfg, PAGES, wordCount), ids = cfg.units.map(u => u.id);
    $('[name=title]').placeholder = bookNames({ ...cfg, title: '' }).title;
    $('#bd-cover').innerHTML = coverHtml(cfg, e.volumes[0].ids, { vols: e.volumes.length });
    scaleCover();
    const empty = !ids.length || !e.units.some(u => u.body);
    $('#bd-total').innerHTML = empty ? '단원과 꼭지를 고르면 쪽수가 보여요.' : `<b>${e.total}쪽</b> 안팎, ${ids.length}단원`;
    $('#bd-vols').innerHTML = e.total > MAX_PAGES && ids.length > 1 ? `${check('data-split', `${MAX_PAGES}쪽이 넘어요. 권 나누기`, cfg.split)}${cfg.split && e.volumes.length > 1 ? `<ul class="bd-volumes">${e.volumes.map((v, i) => `<li><b>${i + 1}권</b> ${esc(unitData(v.ids[0]).title)}부터 ${esc(unitData(v.ids.at(-1)).title)}까지, ${v.pages}쪽 안팎</li>`).join('')}</ul>` : ''}` : '';
    $('#bd-go').innerHTML = empty ? '<button type="button" class="pt-btn primary" disabled>책 만들기</button>'
      : e.volumes.map((v, i) => `<a class="pt-btn ${i ? '' : 'primary'}" href="book.html${e.volumes.length > 1 ? `?vol=${i + 1}` : ''}" target="_blank" rel="noopener">${e.volumes.length > 1 ? `${i + 1}권 만들기` : '책 만들기'}</a>`).join('');
    const rows = [], topics = mathTopics(G.nodesOfBook(cfg.units));
    if (cfg.extras.before && cfg.before.length) rows.push(`<li>미리 알고 오기<small>앞 단원 ${cfg.before.length}개</small></li>`);
    if (cfg.extras.map) rows.push('<li>계통도 한 장</li>');
    if (cfg.extras.math && topics.length) rows.push(`<li>수학 징검다리<small>${topics.map(m => m.name).join(', ')}</small></li>`);
    cfg.units.forEach(u => { const d = BY.get(u.id); rows.push(`<li>${esc(d.title)}<small>${unitPages(cfg, u, PAGES).body}쪽${u.lessons ? `, ${u.lessons.join('·')}차시` : ''}</small></li>`); });
    if (cfg.extras.dict && ids.length) rows.push(`<li>독쌤의 과학사전<small>낱말 ${wordCount(ids)}개</small></li>`);
    if (cfg.extras.answers && ids.length) rows.push('<li>정답과 해설</li>');
    $('#bd-toc').innerHTML = rows.join('');
    state.set({ bind: { ...cfg, volumes: e.volumes.map(v => v.ids) } });
  }
  const scaleCover = () => { const box = $('.bd-cover'); if (box.clientWidth) $('#bd-cover').style.transform = `scale(${box.clientWidth / 793.7})`; };
  const draw = () => { drawSub(); drawUnits(); drawKinds(); drawSide(); };
  draw();
  const ro = new ResizeObserver(scaleCover); ro.observe($('.bd-cover'));
  // 다시 그린 뒤에도 누르던 자리에 초점이 남게
  const keep = fn => { const a = document.activeElement, sel = a && el.contains(a) ? [...a.attributes].filter(x => /^(data-|name|value)/.test(x.name) && x.name !== 'data-some').map(x => `[${x.name}="${CSS.escape(x.value)}"]`).join('') : ''; fn(); if (sel) el.querySelector(a.tagName + sel)?.focus({ preventScroll: true }); };

  $('.bd-form').addEventListener('submit', ev => ev.preventDefault());
  el.querySelector('.bd').addEventListener('change', ev => {
    const t = ev.target;
    keep(() => {
      if (t.name === 'way') { const was = cfg.way; cfg.way = t.value; if (t.value !== 'pick') fill(was); open.clear(); draw(); return; }
      if (t.name === 'sem') { cfg.sem = t.value; fill(); draw(); return; }
      if (t.dataset.unit) {
        const rest = cfg.units.filter(u => u.id !== t.dataset.unit);
        if (t.checked) rest.push({ id: t.dataset.unit, lessons: null });
        if (cfg.way !== 'plan') rest.sort((a, b) => unitOrder(a.id) - unitOrder(b.id));
        else rest.sort((a, b) => planUnits().indexOf(a.id) - planUnits().indexOf(b.id));
        cfg.units = rest; drawUnits(); drawKinds(); drawSide(); return;
      }
      if (t.dataset.lesson) {
        const id = t.dataset.of, all = BY.get(id).lessons.map(l => l.no);
        const have = new Set(cfg.units.find(u => u.id === id) ? cfg.units.find(u => u.id === id).lessons || all : []);
        t.checked ? have.add(t.dataset.lesson) : have.delete(t.dataset.lesson);
        const lessons = all.filter(n => have.has(n));
        let next = cfg.units.filter(u => u.id !== id);
        if (lessons.length) next.push({ id, lessons: lessons.length === all.length ? null : lessons });
        const order = cfg.way === 'plan' ? u => planUnits().indexOf(u.id) : u => unitOrder(u.id);
        cfg.units = next.sort((a, b) => order(a) - order(b)); drawUnits(); drawKinds(); drawSide(); return;
      }
      if ('deep' in t.dataset) {
        const s = state.get(), course = G.currentCourse(s);
        cfg.deep = t.checked;
        cfg.kinds.middle = CHIPS.middle.map(c => c[0]).filter(k => (COURSE_DEEP.includes(k) ? cfg.deep : cfg.kinds.middle.includes(k)));
        if (course) state.set({ courses: s.courses.map(c => (c.id === course.id ? { ...c, deep: cfg.deep } : c)) });
        cfg.planKey = planNow().key;
        drawKinds(); drawSide(); return;
      }
      if (t.dataset.kind) { const s = t.dataset.stage; cfg.kinds[s] = CHIPS[s].map(c => c[0]).filter(k => (k === t.dataset.kind ? t.checked : cfg.kinds[s].includes(k))); drawSide(); return; }
      if (t.dataset.extra) { cfg.extras[t.dataset.extra] = t.checked; drawSide(); return; }
      if ('split' in t.dataset) { cfg.split = t.checked; drawSide(); }
    });
  });
  el.querySelector('.bd').addEventListener('input', ev => { const t = ev.target; if (t.name === 'title' || t.name === 'name') { cfg[t.name] = t.value; drawSide(); } });
  el.querySelector('.bd').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.more) { open.has(b.dataset.more) ? open.delete(b.dataset.more) : open.add(b.dataset.more); keep(drawUnits); }
    else if (b.dataset.strand) { cfg.strand = b.dataset.strand; fill(); open.clear(); keep(draw); }
    else if (b.parentNode.dataset.seg) { cfg[b.parentNode.dataset.seg] = b.dataset.v; drawSide(); }
  });
  return () => ro.disconnect();
}
