// 학습 설계. 고르는 대로 차례표가 바로 바뀐다. 계산은 graph.js.
import * as G from './graph.js';

const { esc } = G;
const $ = (s, el = document) => el.querySelector(s);
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const ORDER = [1, 2, 3, 4, 5, 6, 0];
const GRADE_CHOICES = G.COLUMNS.filter(c => c.col <= 10);

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const md = s => { const [, m, d] = s.split('-').map(Number); return `${m}월 ${d}일`; };
const mdw = s => `${md(s)} (${WEEK[G.weekday(s)]})`;
const full = s => `${Number(s.slice(0, 4))}년 ${md(s)}`;
const gradeOf = info => (info.kind === 'contest' ? '대회' : info.kind === 'high' ? '고1' : `${G.colLabel(G.column(info.id))} ${info.sem}`);

const validStrand = id => !!G.strandById(id);
const goalFits = (goal, strand) => (goal === 'high' ? G.HIGH.some(h => h.strand === strand) : G.nodeInfo(goal)?.strand === strand);

function goalOptions(strand, goal) {
  const opt = (v, t) => `<option value="${v}"${v === goal ? ' selected' : ''}>${esc(t)}</option>`;
  const units = Object.keys(G.PLACE).filter(id => G.PLACE[id][0] === strand).sort((a, b) => G.timeKey(a) - G.timeKey(b));
  const high = G.HIGH.filter(h => h.strand === strand);
  const contests = G.CONTESTS.filter(c => c.strand === strand);
  return [
    ['초등', units.filter(id => id[0] === 's')], ['중학교', units.filter(id => id[0] === 'm')],
  ].map(([label, ids]) => (ids.length ? `<optgroup label="${label}">${ids.map(id => opt(id, `${G.colLabel(G.column(id))} ${G.nodeInfo(id).title}`)).join('')}</optgroup>` : '')).join('')
    + (high.length ? `<optgroup label="고1 통합과학">${opt('high', `고1 ${G.strandById(strand).name} 갈래 모두`)}${high.map(h => opt(h.id, `고1 ${h.title}`)).join('')}</optgroup>` : '')
    + (contests.length ? `<optgroup label="대회">${contests.map(c => opt(c.id, c.title)).join('')}</optgroup>` : '');
}

export async function mount(el, { params, go, state }) {
  await G.useCss('plan');
  const saved = state.get(), old = saved.plan || {};
  let math = saved.math ?? null;
  const asked = params.get('goal') && G.nodeInfo(params.get('goal'));
  let strand = asked?.strand || (validStrand(old.strand) ? old.strand : validStrand(saved.strand) ? saved.strand : 'phy');
  let goal = asked ? params.get('goal') : goalFits(old.goal, strand) ? old.goal : G.defaultGoal(strand);
  let grade = old.grade || '';
  let days = Array.isArray(old.days) ? old.days : [1, 3, 5];
  let start = old.start || today();
  let plan;

  el.innerHTML = `
    <h1>학습 설계</h1>
    <p class="pt-lead">어디까지 갈지 고르면 앞에서 이어지는 단원부터 날짜를 놓아 드려요.</p>
    <div class="pl-wrap">
      <form class="pl-form" aria-label="설계 고르기">
        <label class="pt-field">지금 학년<select name="grade"><option value="">고르지 않았어요</option>${GRADE_CHOICES.map(c => `<option value="${c.col}"${String(c.col) === String(grade) ? ' selected' : ''}>${c.label}</option>`).join('')}</select></label>
        <label class="pt-field">지금 수학 진도<select name="math">${G.mathOptions(math)}</select></label>
        <fieldset><legend>줄기</legend><div class="pt-seg">${G.STRANDS.map(s => `<button type="button" data-strand="${s.id}">${s.name}</button>`).join('')}</div></fieldset>
        <label class="pt-field">어디까지<select name="goal"></select></label>
        <fieldset><legend>한 주에 공부하는 요일</legend><div class="pl-days">${ORDER.map(d => `<button type="button" data-day="${d}" aria-label="${WEEK[d]}요일">${WEEK[d]}</button>`).join('')}</div><p class="pl-count"></p></fieldset>
        <label class="pt-field">시작 날<input type="date" name="start" value="${esc(start)}"></label>
      </form>
      <section class="pl-out" aria-label="차례표">
        <div class="pl-head"></div>
        <ol class="pl-list"></ol>
      </section>
    </div>
    <p class="pl-status" role="status" aria-live="polite"></p>`;
  const form = $('.pl-form', el);

  const build = () => G.buildPlan({ goal, strand, math, days, start, done: state.get().done || [] });
  const stored = () => ({ goal, strand, units: plan.units, math: plan.summary.math, grade, days, start });
  const save = () => state.set({ plan: stored() });

  // 지금 학년보다 아래 학년인데 아직 빼지 않은 단원
  const lower = () => (grade ? plan.rows.filter(r => r.type === 'unit' && !r.done && r.info.kind === 'unit' && G.column(r.id) < Number(grade)).map(r => r.id) : []);

  function headHtml() {
    const s = plan.summary;
    const name = G.goalName(goal, strand);
    const bridges = s.math.map(id => G.mathById(id));
    const low = lower();
    const mathLine = math == null
      ? '지금 수학 진도를 고르면 먼저 배울 수학이 보여요.'
      : bridges.length ? `<span>먼저 배울 수학</span>${bridges.map(m => `<b>${m.grade} ${esc(m.name)}</b>`).join('')}` : '이 길에 꼭 필요한 수학은 모두 배웠어요.';
    return `<h2>${esc(name)}까지</h2>
      <dl class="pl-sum">
        <div><dt>단원</dt><dd>${s.units}<small>개</small></dd></div>
        <div><dt>차시</dt><dd>${s.lessons}<small>개</small></dd></div>
        <div><dt>수업</dt><dd>${s.sessions}<small>번</small></dd></div>
        <div class="pl-end"><dt>끝나는 날</dt><dd>${s.end ? full(s.end) : '<small>정해지지 않았어요</small>'}</dd></div>
      </dl>
      <p class="pl-mathline${math != null && bridges.length ? ' is-list' : ''}">${mathLine}</p>
      ${s.waiting ? `<p class="pl-note">교재를 준비 중인 단원 ${s.waiting}개는 날짜에서 뺐어요.</p>` : ''}
      ${!days.length ? '<p class="pl-note is-warn">요일을 하나 이상 골라 주세요.</p>' : !start ? '<p class="pl-note is-warn">시작 날을 골라 주세요.</p>' : ''}
      <div class="pl-actions">
        <button type="button" class="pt-btn primary" data-act="bind"${plan.units.length ? '' : ' disabled'}>이 차례로 교재 만들기</button>
        <button type="button" class="pt-btn" data-act="print">설계 인쇄</button>
        <a class="pl-maplink" href="#/map?unit=${goal === 'high' ? G.goalTargets(goal, strand)[0] : goal}">연계도에서 이 길 보기</a>
      </div>
      ${low.length ? `<p class="pl-lower"><span>${G.colLabel(Number(grade))}보다 아래 학년 단원이 ${low.length}개 들어 있어요.</span><button type="button" class="pt-btn" data-act="lower">끝낸 것으로 빼기</button></p>` : ''}`;
  }

  const inPath = () => new Set(plan.rows.filter(r => r.type === 'unit').map(r => r.id));
  const reasons = (id, set) => G.edgesInto(id).filter(e => set.has(e.from)).sort((a, b) => (a.kind === 'main' ? 0 : 1) - (b.kind === 'main' ? 0 : 1));
  const when = r => (r.dates.length ? `<b>${mdw(r.dates[0])}</b>${r.dates.length > 1 ? `<span>${mdw(r.dates.at(-1))}까지</span>` : ''}` : '');
  const mathChips = id => {
    const m = G.unitMath(id, math);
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
    const other = i.strand !== strand ? `<span class="pl-strand" style="--c:var(--${i.strand})">${G.strandById(i.strand).name}</span> ` : '';
    if (r.done) {
      return `<li class="pl-row is-done"><div class="pl-when"><b>끝냈어요</b></div><div class="pl-body pl-doneline">
        <h3>${esc(i.title)} <span>${gradeOf(i)}</span></h3><button type="button" class="pl-toggle" data-redo="${r.id}" aria-label="${esc(i.title)} 다시 넣기">다시 넣기</button></div></li>`;
    }
    const why = reasons(r.id, set)[0];
    return `<li class="pl-row${i.written ? '' : ' is-wait'}"><div class="pl-when">${r.dates.length ? when(r) : i.written ? '' : '<b>교재 준비 중</b>'}</div><div class="pl-body">
      <h3>${esc(i.title)} <span>${other}${gradeOf(i)}</span></h3>
      ${i.lessons.length ? `<ol class="pl-lessons">${i.lessons.map(l => `<li><span>${esc(l.no)}</span> ${esc(l.title)}</li>`).join('')}</ol>` : i.question ? `<p>${esc(i.question)}</p>` : ''}
      ${why ? `<p class="pl-why"><b>${esc(G.nodeInfo(why.from).title)}</b>에서 이어져요. ${esc(why.why)}.</p>` : ''}
      ${mathChips(r.id)}
      <div class="pl-foot">${r.n ? `<span>수업 ${r.n}번, 마지막은 정리와 평가</span>` : ''}<button type="button" class="pl-toggle" data-done="${r.id}" aria-label="${esc(i.title)} 끝낸 단원으로 빼기">끝낸 단원 빼기</button></div>
    </div></li>`;
  }

  function contestRow() {
    const c = G.nodeInfo(goal);
    if (c?.kind !== 'contest') return '';
    return `<li class="pl-row is-contest"><div class="pl-when"><b>그다음</b></div><div class="pl-body">
      <h3>${esc(c.title)}</h3><p><a href="${esc(c.url)}" target="_blank" rel="noopener">우리 대회 교실 열기</a></p><p class="pl-fine">지원 자격과 일정은 해마다 공고에서 확인해요.</p></div></li>`;
  }

  function render() {
    plan = build();
    el.querySelectorAll('[data-strand]').forEach(b => b.setAttribute('aria-pressed', b.dataset.strand === strand));
    el.querySelectorAll('[data-day]').forEach(b => b.setAttribute('aria-pressed', days.includes(Number(b.dataset.day))));
    form.goal.innerHTML = goalOptions(strand, goal);
    $('.pl-count', el).textContent = days.length ? `한 주에 ${days.length}번. 초등 차시는 이틀, 중등 차시는 사흘로 잡아요.` : '';
    $('.pl-head', el).innerHTML = headHtml();
    const set = inPath();
    $('.pl-list', el).innerHTML = plan.rows.map(r => rowHtml(r, set)).join('') + contestRow();
  }
  const changed = () => {
    render(); save();
    $('.pl-status', el).textContent = plan.summary.end ? `단원 ${plan.summary.units}개, ${full(plan.summary.end)}에 끝나요.` : '차례표를 바꿨어요.';
  };
  const setDone = (ids, on) => {
    const set = new Set(state.get().done || []);
    ids.forEach(id => (on ? set.add(id) : set.delete(id)));
    state.set({ done: [...set] });
  };

  form.addEventListener('submit', ev => ev.preventDefault());
  form.addEventListener('change', ev => {
    const { name, value } = ev.target;
    if (name === 'grade') grade = value;
    else if (name === 'math') { math = value === '' ? null : Number(value); state.set({ math }); }
    else if (name === 'goal') goal = value;
    else if (name === 'start') start = value;
    changed();
  });
  el.addEventListener('click', ev => {
    const t = ev.target.closest('button');
    if (!t) return;
    if (t.dataset.strand) {
      if (t.dataset.strand === strand) return;
      strand = t.dataset.strand;
      goal = G.defaultGoal(strand);
      state.set({ strand });
      changed();
    } else if (t.dataset.day != null) {
      const d = Number(t.dataset.day);
      days = days.includes(d) ? days.filter(x => x !== d) : [...days, d].sort();
      changed();
    } else if (t.dataset.done || t.dataset.redo) {
      const id = t.dataset.done || t.dataset.redo;
      setDone([id], !!t.dataset.done);
      changed();
      $(`[data-done="${id}"], [data-redo="${id}"]`, el)?.focus({ preventScroll: true });
    } else if (t.dataset.act === 'lower') { setDone(lower(), true); changed(); }
    else if (t.dataset.act === 'bind') { save(); go('bind', { from: 'plan' }); }
    else if (t.dataset.act === 'print') { preparePrint(); window.print(); }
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
        const i = r.info, need = G.unitMath(r.id, math).must;
        return `<tr><td>${date}</td><td><b>${esc(i.title)}</b><small>${i.strand !== strand ? `${G.strandById(i.strand).name}, ` : ''}${gradeOf(i)}</small></td>
          <td>${i.lessons.map(l => `<div>${esc(l.no)} ${esc(l.title)}</div>`).join('') || esc(i.question)}${need.length ? `<small>필요한 수학: ${need.map(t => `${t.grade} ${esc(t.name)}`).join(' / ')}</small>` : ''}</td><td>${r.n ? `${r.n}번` : ''}</td><td class="chk"><i></i></td></tr>`;
      }).join('');
      const bridges = s.math.map(id => G.mathById(id));
      sheet.innerHTML = `<header><p>지필드 과학 · ${G.strandById(strand).name}</p><h1>${esc(G.goalName(goal, strand))}까지 학습 설계</h1>
        <p>${s.end ? `${full(start)}부터 ${full(s.end)}까지, ` : ''}${days.length ? `${ORDER.filter(d => days.includes(d)).map(d => WEEK[d]).join(', ')}요일, ` : ''}단원 ${s.units}개, 수업 ${s.sessions}번</p>
        ${bridges.length ? `<p>먼저 배울 수학: ${bridges.map(m => `${m.grade} ${esc(m.name)}`).join(' / ')}</p>` : ''}</header>
        <table><colgroup><col style="width:27mm"><col style="width:48mm"><col><col style="width:13mm"><col style="width:12mm"></colgroup>
        <thead><tr><th>날짜</th><th>단원</th><th>배우는 것</th><th>수업</th><th>확인</th></tr></thead><tbody>${rows}</tbody></table>
        ${G.nodeInfo(goal)?.kind === 'contest' ? '<p class="fine">대회 지원 자격과 일정은 해마다 공고에서 확인해요.</p>' : ''}`;
      document.body.append(sheet);
    }, 'size: A4 portrait; margin: 14mm 13mm;');
  }
  const beforePrint = () => { if (!document.getElementById('gf-sheet')) preparePrint(); };
  addEventListener('beforeprint', beforePrint);
  addEventListener('afterprint', G.clearSheet);

  render();
  if (asked) save();

  return () => {
    removeEventListener('beforeprint', beforePrint);
    removeEventListener('afterprint', G.clearSheet);
    G.clearSheet();
  };
}
