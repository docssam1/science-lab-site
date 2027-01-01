// 학습 설계. 무엇을, 어디부터, 어디까지 셋을 고르면 과정이 되고 차례표가 놓인다. 계산은 graph.js.
import * as G from './graph.js?v=2';

const { esc } = G;
const $ = (s, el = document) => el.querySelector(s);
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const ORDER = [1, 2, 3, 4, 5, 6, 0];

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const md = s => { const [, m, d] = s.split('-').map(Number); return `${m}월 ${d}일`; };
const mdw = s => `${md(s)} (${WEEK[G.weekday(s)]})`;
const full = s => `${Number(s.slice(0, 4))}년 ${md(s)}`;
const gradeOf = info => (info.kind === 'contest' ? '대회' : info.kind === 'high' ? '고1' : `${G.colLabel(G.column(info.id))} ${info.sem}`);

const COLS = G.COURSE_COLS;
const pick = c => ({ strand: c.strand, lane: c.lane, from: c.from, to: c.to });
const same = (a, b) => a.strand === b.strand && a.lane === b.lane && a.from === b.from && a.to === b.to;
const whatValue = c => (c.lane == null ? c.strand : `${c.strand}:${c.lane}`);

function whatOptions(draft) {
  const now = whatValue(draft), parts = G.courseParts();
  return G.STRANDS.map(st => `<optgroup label="${esc(st.name)}">${parts.filter(p => p.strand === st.id).map(p => {
    const v = whatValue(p);
    return `<option value="${v}"${v === now ? ' selected' : ''}>${esc(p.label)}</option>`;
  }).join('')}</optgroup>`).join('');
}
const gradeOptions = now => COLS.map(c => `<option value="${c.col}"${c.col === now ? ' selected' : ''}>${c.label}</option>`).join('');

// 연계도에서 「여기까지 설계하기」로 온 단원을 고를 것 셋으로 옮긴다
function draftFor(goal, current) {
  const info = G.nodeInfo(goal), strand = info.strand, lane = strand === 'soc' ? null : info.lane ?? null;
  const to = G.column(goal);
  const first = G.courseUnits({ strand, lane, from: COLS[0].col, to })[0];
  const from = current && current.strand === strand && current.lane === lane && current.from <= to ? current.from : first ? G.column(first) : to;
  return { strand, lane, from, to };
}

export async function mount(el, { params, go, state }) {
  await G.useCss('plan');
  const moved = G.migrateState(state.get());
  if (moved) state.set(moved);
  const saved = state.get();
  const asked = params.get('goal') && G.nodeInfo(params.get('goal')) ? params.get('goal') : null;
  const askedContest = asked && G.nodeInfo(asked).kind === 'contest' ? asked : null;

  let courses = G.coursesOf(saved);
  let current = G.currentCourse({ ...saved, contest: null });
  let contest = askedContest || (!asked && G.CONTESTS.some(c => c.id === saved.contest) ? saved.contest : null);
  const old = contest ? saved.plan || {} : current || {};
  let draft = asked && !askedContest ? draftFor(asked, current)
    : current ? pick(current)
    : { strand: G.strandById(saved.strand) ? saved.strand : 'phy', lane: null, from: 3, to: 9 };
  let days = Array.isArray(old.days) ? old.days : [1, 3, 5];
  let start = old.start || today();
  let own = saved.math ?? null; // 따로 고른 수학 진도. 없으면 「어디부터」에 맞춘다
  let plan, shown;

  el.innerHTML = `
    <h1>학습 설계</h1>
    <p class="pt-lead">무엇을, 어디부터, 어디까지 고르면 단원과 날짜를 놓아 드려요.</p>
    <div class="pl-wrap">
      <form class="pl-form" aria-label="과정 고르기">
        <fieldset><legend>어떻게 공부할까요</legend><div class="pt-seg"><button type="button" data-mode="course">학년 과정</button><button type="button" data-mode="contest">대회 준비</button></div></fieldset>
        <label class="pt-field pl-for-course pl-what">무엇을<select name="what"></select></label>
        <label class="pt-field pl-for-course">어디부터<select name="from"></select></label>
        <label class="pt-field pl-for-course">어디까지<select name="to"></select></label>
        <label class="pt-field pl-for-contest">준비할 대회<select name="contest">${G.CONTESTS.map(c => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select></label>
        <fieldset><legend>한 주에 공부하는 요일</legend><div class="pl-days">${ORDER.map(d => `<button type="button" data-day="${d}" aria-label="${WEEK[d]}요일">${WEEK[d]}</button>`).join('')}</div><p class="pl-count"></p></fieldset>
        <label class="pt-field">시작 날<input type="date" name="start" value="${esc(start)}"></label>
        <details class="pl-adv"${own != null ? ' open' : ''}><summary>수학을 선행했어요</summary>
          <label class="pt-field">지금 수학 진도<select name="math"></select></label>
          <p>고르지 않으면 어디부터 학년 앞까지 배운 것으로 봐요.</p></details>
      </form>
      <section class="pl-out" aria-label="차례표">
        <div class="pl-courses"></div>
        <div class="pl-diff"></div>
        <div class="pl-head"></div>
        <ol class="pl-list"></ol>
      </section>
    </div>
    <p class="pl-status" role="status" aria-live="polite"></p>`;
  const form = $('.pl-form', el);

  const done = () => state.get().done || [];
  const pending = () => !contest && !!current && !same(draft, current);
  const math = () => own ?? G.defaultMath(contest ? 7 : shown.from);
  const build = () => contest
    ? G.buildPlan({ goal: contest, strand: G.nodeInfo(contest).strand, math: math(), days, start, done: done() })
    : G.buildPlan({ course: shown, math: math(), days, start, done: done() });
  const title = () => (contest ? G.goalName(contest, plan.strand) : G.courseName(shown));

  const newId = () => `c${Math.max(0, ...courses.map(c => Number(c.id.slice(1)) || 0)) + 1}`;
  function write() {
    const patch = { courses: courses.map(G.storeCourse), course: current?.id ?? null, contest, strand: contest ? plan.strand : (current || draft).strand };
    patch.plan = contest ? { goal: contest, strand: plan.strand, units: plan.units, math: plan.summary.math, days, start } : undefined;
    state.set(patch);
  }
  // 요일과 시작 날은 보고 있는 과정에 바로 저장한다
  function keep() {
    if (!contest && current) {
      current = { ...current, days, start };
      courses = courses.map(c => (c.id === current.id ? current : c));
    }
    write();
  }
  // 고른 셋을 과정으로 삼는다. 같은 과정이 있으면 그것을 다시 쓰고, 지난 과정은 목록에 남는다
  function adopt() {
    const found = courses.find(c => same(c, draft));
    const skip = new Set(G.courseUnits(draft));
    current = found ? { ...found, days, start } : G.cleanCourse({
      id: newId(), what: [draft.strand, draft.lane], from: draft.from, to: draft.to, deep: current?.deep, days, start,
      skip: (current?.skip || []).filter(id => skip.has(id)), made: today(),
    });
    courses = found ? courses.map(c => (c.id === current.id ? current : c)) : [...courses, current];
    draft = pick(current);
  }
  const ensure = () => { if (!contest && !current) { adopt(); render(); } keep(); };

  function coursesHtml() {
    if (contest || !courses.length) return '';
    return `<h2>내 과정</h2><ul>${courses.map(c => {
      const on = c.id === current?.id, name = esc(G.courseName(c));
      return `<li${on ? ' class="on"' : ''}><span class="pl-cname">${name}${on ? '<em>지금 보는 과정</em>' : ''}</span>
        <span class="pl-cbtns">${on ? '' : `<button type="button" class="pt-btn" data-open="${c.id}" aria-label="${name} 열기">열기</button>`}
        <button type="button" class="pl-toggle" data-drop="${c.id}" aria-label="${name} 지우기">지우기</button></span></li>`;
    }).join('')}</ul>`;
  }

  function diffHtml() {
    if (!pending()) return '';
    const d = G.courseDiff(current, draft, done());
    const units = ids => (ids.length ? `<ul>${ids.map(id => { const i = G.nodeInfo(id); return `<li>${esc(i.title)} <span>${gradeOf(i)}</span></li>`; }).join('')}</ul>` : '<p>없어요.</p>');
    const empty = !G.courseUnits(draft).length;
    return `<h2 tabindex="-1">과정을 바꾸면 이렇게 달라져요</h2>
      <p><b>${esc(G.courseName(current))}</b>에서 <b>${esc(G.courseName(draft))}</b></p>
      <div class="pl-diffcols">
        <section><h3>더 하게 되는 단원 ${d.added.length}개</h3>${units(d.added)}</section>
        <section><h3>빠지는 단원 ${d.removed.length}개</h3>${units(d.removed)}</section>
        <section><h3>새로 필요한 수학</h3>${d.math.length ? `<ul>${d.math.map(t => { const m = G.mathById(t); return `<li>${esc(m.name)} <span>${m.grade}</span></li>`; }).join('')}</ul>` : '<p>없어요.</p>'}</section>
      </div>
      <p class="pl-fine">끝낸 단원 기록은 그대로이고, 지금 과정은 내 과정에 남아요. 아래 차례표는 아직 지금 과정이에요.</p>
      ${empty ? '<p class="pl-note is-warn">고른 범위에는 단원이 없어요. 학년을 넓혀 주세요.</p>' : ''}
      <div class="pl-actions"><button type="button" class="pt-btn primary" data-act="change"${empty ? ' disabled' : ''}>이 과정으로 바꾸기</button><button type="button" class="pt-btn" data-act="stay">그대로 두기</button></div>`;
  }

  const gaps = () => plan.rows.filter(r => r.type === 'unit' && !r.done && G.mathGap(r.id, math())).map(r => r.id);

  function headHtml() {
    const s = plan.summary;
    const bridges = s.math.map(id => G.mathById(id));
    const gap = gaps();
    const mathLine = bridges.length ? `<span>먼저 배울 수학</span>${bridges.map(m => `<b>${m.grade} ${esc(m.name)}</b>`).join('')}` : '이 길에 꼭 필요한 수학은 모두 배웠어요.';
    const count = plan.rows.filter(r => r.type === 'unit').length;
    return `<h2 tabindex="-1">${esc(title())}</h2>
      <dl class="pl-sum">
        <div><dt>단원</dt><dd>${s.units}<small>개</small></dd></div>
        <div><dt>차시</dt><dd>${s.lessons}<small>개</small></dd></div>
        <div><dt>수업</dt><dd>${s.sessions}<small>번</small></dd></div>
        <div class="pl-end"><dt>끝나는 날</dt><dd>${s.end ? full(s.end) : '<small>정해지지 않았어요</small>'}</dd></div>
      </dl>
      ${count ? `<p class="pl-mathline${bridges.length ? ' is-list' : ''}">${mathLine}</p>` : '<p class="pl-note is-warn">고른 범위에는 단원이 없어요. 학년을 넓혀 주세요.</p>'}
      ${s.waiting ? `<p class="pl-note">교재를 준비 중인 단원 ${s.waiting}개는 날짜에서 뺐어요.</p>` : ''}
      ${!days.length ? '<p class="pl-note is-warn">요일을 하나 이상 골라 주세요.</p>' : !start ? '<p class="pl-note is-warn">시작 날을 골라 주세요.</p>' : ''}
      <div class="pl-actions">
        ${!contest && !current && count ? '<button type="button" class="pt-btn primary" data-act="save">이 과정 저장하기</button>' : ''}
        <button type="button" class="pt-btn${!contest && !current ? '' : ' primary'}" data-act="bind"${plan.units.length && !pending() ? '' : ' disabled'}>이 차례로 교재 만들기</button>
        <button type="button" class="pt-btn" data-act="print">설계 인쇄</button>
        <a class="pl-maplink" href="#/map?strand=${plan.strand}">연계도에서 이 과정 보기</a>
      </div>
      ${gap.length ? `<p class="pl-lower"><span>수학이 두 학년 넘게 앞서는 단원이 ${gap.length}개 있어요. 그 단원 이름 옆에 「수학 먼저」라고 적었어요.</span>${contest ? '' : '<button type="button" class="pt-btn" data-act="skip">그 단원은 과정에서 빼기</button>'}</p>` : ''}`;
  }

  const inPath = () => new Set(plan.rows.filter(r => r.type === 'unit').map(r => r.id));
  const reasons = (id, set) => G.edgesInto(id).filter(e => set.has(e.from)).sort((a, b) => (a.kind === 'main' ? 0 : 1) - (b.kind === 'main' ? 0 : 1));
  const when = r => (r.dates.length ? `<b>${mdw(r.dates[0])}</b>${r.dates.length > 1 ? `<span>${mdw(r.dates.at(-1))}까지</span>` : ''}` : '');
  const mathChips = id => {
    const m = G.unitMath(id, math());
    if (!m.must.length) return '';
    return `<p class="pl-need">필요한 수학 ${m.must.map(t => `<span${t.status ? ` class="s-${t.status}"` : ''}>${t.grade} ${esc(t.name)}${t.status ? `<em>${G.STATUS_TEXT[t.status]}</em>` : ''}</span>`).join('')}</p>`;
  };

  function rowHtml(r, set) {
    if (r.type === 'math') {
      return `<li class="pl-row is-math s-${r.status}"><div class="pl-when">${when(r)}</div><div class="pl-body">
        <h3>수학 징검다리 <span>${r.topic.grade} ${esc(r.topic.name)}</span></h3>
        <p>${esc(G.nodeInfo(r.before).title)}에 들어가기 전에 배워요. 과학에서는 ${esc(r.topic.use)}.</p></div></li>`;
    }
    const i = r.info;
    const other = i.strand !== plan.strand ? `<span class="pl-strand" style="--c:var(--${i.strand})">${G.strandById(i.strand).name}</span> ` : '';
    if (r.done) {
      return `<li class="pl-row is-done${r.skipped ? ' is-skip' : ''}"><div class="pl-when"><b>${r.skipped ? '뺐어요' : '끝냈어요'}</b></div><div class="pl-body pl-doneline">
        <h3>${esc(i.title)} <span>${gradeOf(i)}</span></h3><button type="button" class="pl-toggle" data-${r.skipped ? 'unskip' : 'redo'}="${r.id}" aria-label="${esc(i.title)} 다시 넣기">다시 넣기</button></div></li>`;
    }
    const why = reasons(r.id, set)[0];
    return `<li class="pl-row${i.written ? '' : ' is-wait'}"><div class="pl-when">${r.dates.length ? when(r) : i.written ? '' : '<b>교재 준비 중</b>'}</div><div class="pl-body">
      <h3>${esc(i.title)} <span>${other}${gradeOf(i)}</span>${G.mathGap(r.id, math()) ? '<strong class="pl-gap">수학 먼저</strong>' : ''}</h3>
      ${i.lessons.length ? `<ol class="pl-lessons">${i.lessons.map(l => `<li><span>${esc(l.no)}</span> ${esc(l.title)}</li>`).join('')}</ol>` : i.question ? `<p>${esc(i.question)}</p>` : ''}
      ${why ? `<p class="pl-why"><b>${esc(G.nodeInfo(why.from).title)}</b>에서 이어져요. ${esc(why.why)}.</p>` : ''}
      ${mathChips(r.id)}
      <div class="pl-foot">${r.n ? `<span>수업 ${r.n}번, 마지막은 정리와 평가</span>` : ''}<button type="button" class="pl-toggle" data-done="${r.id}" aria-label="${esc(i.title)} 끝낸 단원으로 빼기">끝낸 단원 빼기</button></div>
    </div></li>`;
  }

  function contestRow() {
    if (!contest) return '';
    const c = G.nodeInfo(contest);
    return `<li class="pl-row is-contest"><div class="pl-when"><b>그다음</b></div><div class="pl-body">
      <h3>${esc(c.title)}</h3><p><a href="${esc(c.url)}" target="_blank" rel="noopener">우리 대회 교실 열기</a></p><p class="pl-fine">지원 자격과 일정은 해마다 공고에서 확인해요.</p></div></li>`;
  }

  function render() {
    const wait = pending();
    shown = wait ? current : { ...(current || {}), ...draft };
    plan = build();
    el.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.mode === 'contest') === !!contest));
    el.querySelectorAll('[data-day]').forEach(b => b.setAttribute('aria-pressed', days.includes(Number(b.dataset.day))));
    el.querySelectorAll('.pl-for-course').forEach(x => { x.hidden = !!contest; });
    $('.pl-for-contest', el).hidden = !contest;
    form.what.innerHTML = whatOptions(draft);
    form.from.innerHTML = gradeOptions(draft.from);
    form.to.innerHTML = gradeOptions(draft.to);
    if (contest) form.contest.value = contest;
    form.math.innerHTML = G.mathOptions(own).replace('>고르지 않았어요<', '>어디부터 학년에 맞추기<');
    form.start.value = start;
    $('.pl-count', el).textContent = days.length ? `한 주에 ${days.length}번. 초등 차시는 이틀, 중·고등 차시는 사흘로 잡아요.` : '';
    $('.pl-courses', el).innerHTML = coursesHtml();
    $('.pl-diff', el).innerHTML = diffHtml();
    $('.pl-head', el).innerHTML = headHtml();
    const set = inPath();
    $('.pl-list', el).innerHTML = plan.rows.map(r => rowHtml(r, set)).join('') + contestRow();
  }
  const say = text => { $('.pl-status', el).textContent = text; };
  const changed = () => {
    render(); keep();
    say(pending() ? '바꾸면 달라지는 것을 차례표 위에 보여 드렸어요.' : plan.summary.end ? `단원 ${plan.summary.units}개, ${full(plan.summary.end)}에 끝나요.` : '차례표를 바꿨어요.');
  };
  const setDone = (ids, on) => {
    const set = new Set(done());
    ids.forEach(id => (on ? set.add(id) : set.delete(id)));
    state.set({ done: [...set] });
  };
  const setSkip = (ids, on) => {
    ensure();
    const set = new Set(current.skip);
    ids.forEach(id => (on ? set.add(id) : set.delete(id)));
    current = { ...current, skip: [...set] };
    courses = courses.map(c => (c.id === current.id ? current : c));
  };
  const open = c => { current = c; draft = pick(c); days = c.days; start = c.start || today(); };

  form.addEventListener('submit', ev => ev.preventDefault());
  form.addEventListener('change', ev => {
    const { name, value } = ev.target;
    if (name === 'what') {
      const [strand, lane] = value.split(':');
      draft = { ...draft, strand, lane: lane == null ? null : Number(lane) };
    } else if (name === 'from') draft = { ...draft, from: Number(value), to: Math.max(Number(value), draft.to) };
    else if (name === 'to') draft = { ...draft, to: Number(value), from: Math.min(Number(value), draft.from) };
    else if (name === 'math') { own = value === '' ? null : Number(value); state.set({ math: own }); }
    else if (name === 'contest') contest = value;
    else if (name === 'start') start = value;
    changed();
  });
  el.addEventListener('click', ev => {
    const t = ev.target.closest('button');
    if (!t) return;
    const d = t.dataset;
    if (d.mode) {
      contest = d.mode === 'contest' ? contest || (G.CONTESTS.find(c => c.strand === draft.strand) || G.CONTESTS[0]).id : null;
      changed();
    } else if (d.day != null) {
      const n = Number(d.day);
      days = days.includes(n) ? days.filter(x => x !== n) : [...days, n].sort();
      changed();
    } else if (d.done || d.redo) {
      const id = d.done || d.redo;
      setDone([id], !!d.done);
      changed();
      $(`[data-done="${id}"], [data-redo="${id}"]`, el)?.focus({ preventScroll: true });
    } else if (d.unskip) {
      setSkip([d.unskip], false);
      changed();
      $(`[data-done="${d.unskip}"]`, el)?.focus({ preventScroll: true });
    } else if (d.open) {
      open(courses.find(c => c.id === d.open));
      changed();
      $('.pl-head h2', el).focus({ preventScroll: true });
    } else if (d.drop) {
      const c = courses.find(x => x.id === d.drop);
      if (!confirm(`「${G.courseName(c)}」 과정을 지울까요? 끝낸 단원 기록은 남아요.`)) return;
      courses = courses.filter(x => x.id !== c.id);
      if (current?.id === c.id) {
        current = null;
        if (courses.length) open(courses.at(-1));
      }
      render(); write(); say('과정을 지웠어요.');
    } else if (d.act === 'change') { adopt(); changed(); $('.pl-head h2', el).focus(); say('과정을 바꿨어요.'); }
    else if (d.act === 'stay') { draft = pick(current); changed(); form.what.focus({ preventScroll: true }); }
    else if (d.act === 'save') { adopt(); changed(); $('.pl-head h2', el).focus({ preventScroll: true }); say('과정을 저장했어요.'); }
    else if (d.act === 'skip') { setSkip(gaps(), true); changed(); }
    else if (d.act === 'bind') { ensure(); go('bind', { from: 'plan' }); }
    else if (d.act === 'print') { preparePrint(); window.print(); }
  });

  /* 인쇄: A4 세로, 교재 색 표 */
  function preparePrint() {
    G.printSheet(() => {
      const sheet = document.createElement('div');
      sheet.id = 'gf-sheet';
      sheet.className = 'pl-sheet';
      const s = plan.summary;
      const rows = plan.rows.filter(r => !r.done).map(r => {
        const date = r.dates.length ? `${md(r.dates[0])}${r.dates.length > 1 ? `<br>~ ${md(r.dates.at(-1))}` : ''}` : r.type === 'unit' && !r.info.written ? '교재 준비 중' : '';
        if (r.type === 'math') return `<tr class="math"><td>${date}</td><td colspan="2"><b>수학 징검다리</b> ${r.topic.grade} ${esc(r.topic.name)}</td><td>${r.n ? `${r.n}번` : ''}</td><td class="chk"><i></i></td></tr>`;
        const i = r.info, need = G.unitMath(r.id, math()).must;
        return `<tr><td>${date}</td><td><b>${esc(i.title)}</b><small>${i.strand !== plan.strand ? `${G.strandById(i.strand).name}, ` : ''}${gradeOf(i)}</small></td>
          <td>${i.lessons.map(l => `<div>${esc(l.no)} ${esc(l.title)}</div>`).join('') || esc(i.question)}${need.length ? `<small>필요한 수학: ${need.map(t => `${t.grade} ${esc(t.name)}`).join(' / ')}</small>` : ''}</td><td>${r.n ? `${r.n}번` : ''}</td><td class="chk"><i></i></td></tr>`;
      }).join('');
      const bridges = s.math.map(id => G.mathById(id));
      sheet.innerHTML = `<header><p>지필드 과학 · ${G.strandById(plan.strand).name}</p><h1>${esc(title())} 학습 설계</h1>
        <p>${s.end ? `${full(start)}부터 ${full(s.end)}까지, ` : ''}${days.length ? `${ORDER.filter(d => days.includes(d)).map(d => WEEK[d]).join(', ')}요일, ` : ''}단원 ${s.units}개, 수업 ${s.sessions}번</p>
        ${bridges.length ? `<p>먼저 배울 수학: ${bridges.map(m => `${m.grade} ${esc(m.name)}`).join(' / ')}</p>` : ''}</header>
        <table><colgroup><col style="width:27mm"><col style="width:48mm"><col><col style="width:13mm"><col style="width:12mm"></colgroup>
        <thead><tr><th>날짜</th><th>단원</th><th>배우는 것</th><th>수업</th><th>확인</th></tr></thead><tbody>${rows}</tbody></table>
        ${contest ? '<p class="fine">대회 지원 자격과 일정은 해마다 공고에서 확인해요.</p>' : ''}`;
      document.body.append(sheet);
    }, 'size: A4 portrait; margin: 14mm 13mm;');
  }
  const beforePrint = () => { if (!document.getElementById('gf-sheet')) preparePrint(); };
  addEventListener('beforeprint', beforePrint);
  addEventListener('afterprint', G.clearSheet);

  render();
  if (asked || (current && !pending())) keep();

  return () => {
    removeEventListener('beforeprint', beforePrint);
    removeEventListener('afterprint', G.clearSheet);
    G.clearSheet();
  };
}
