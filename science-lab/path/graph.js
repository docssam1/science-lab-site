// 계통 연계도와 학습 설계가 함께 쓰는 것. 위쪽 계산은 DOM을 만지지 않는 순수 함수이고(graph.test.mjs로 검사), 맨 아래에 두 화면 공용 도우미(고르기 목록, CSS 붙이기, 인쇄)가 있다.
import { UNITS } from '../data/path/index.gen.js';
import { STRANDS, PLACE, PLANNED, HIGH, EDGES, MATH, NEEDS, CONTESTS } from '../data/path/strands.js?v=2';

export { STRANDS, PLACE, EDGES, MATH, HIGH, CONTESTS };

// 학년 열: 3~6 초등, 7~9 중학교, 10 고1, 11 고2(선택 과목), 12 대회
export const COLUMNS = [
  { col: 3, label: '초3' }, { col: 4, label: '초4' }, { col: 5, label: '초5' }, { col: 6, label: '초6' },
  { col: 7, label: '중1' }, { col: 8, label: '중2' }, { col: 9, label: '중3' }, { col: 10, label: '고1' }, { col: 11, label: '고2' }, { col: 12, label: '대회' },
];
export const colLabel = col => COLUMNS.find(c => c.col === col)?.label || '';

const UNIT = new Map(UNITS.map(u => [u.id, u]));
const HI = new Map(HIGH.map(h => [h.id, h]));
const CON = new Map(CONTESTS.map(c => [c.id, c]));
const MT = new Map(MATH.map(m => [m.id, m]));
export const strandById = id => STRANDS.find(s => s.id === id);
export const mathById = id => MT.get(id);
export const MATH_ORDERED = [...MATH].sort((a, b) => a.order - b.order);

// 단원 정보: 교재 원고에서 뽑은 것(UNITS)이 먼저, 없으면 PLANNED
export function unitInfo(id) {
  const u = UNIT.get(id), p = PLANNED[id], src = u || p;
  if (!src) return null;
  const stage = u?.stage || (id[0] === 's' ? 'elementary' : id[0] === 'm' ? 'middle' : 'high');
  return {
    id, sem: src.sem, no: src.no, title: src.title, domain: src.domain, stage,
    question: u?.question || '', cover: u?.cover || '', lessons: u?.lessons || [],
    written: !!u?.ready, ready: !!u?.ready,
  };
}

// 마디 하나: 단원, 고1 갈래, 대회를 같은 꼴로
export function nodeInfo(id) {
  if (HI.has(id)) {
    const h = HI.get(id), u = unitInfo(h.unit);
    return { ...u, id, kind: 'high', unit: h.unit, title: h.title, question: h.what, strand: h.strand, lane: h.lane, lessons: [], written: false, ready: false };
  }
  if (CON.has(id)) {
    const c = CON.get(id);
    return { id, kind: 'contest', title: c.title, strand: c.strand, url: c.url, after: c.after || null, areas: c.areas, sem: '', stage: 'contest', question: '', lessons: [], written: false, ready: false };
  }
  const u = unitInfo(id);
  return u && { ...u, kind: 'unit', unit: id, strand: PLACE[id]?.[0], lane: PLACE[id]?.[1] };
}

// 학년 열 번호
const ELECTIVE = /^(phy|chem|bio|earth)-u(\d\d)$/;
const SUBJECTS = ['phy', 'chem', 'bio', 'earth'];
export function column(id) {
  if (CON.has(id)) return 12;
  if (ELECTIVE.test(id)) return 11;
  if (HI.has(id) || /^h\d/.test(id)) return 10;
  const m = id.match(/^([sm])(\d)/);
  return m ? Number(m[2]) + (m[1] === 'm' ? 6 : 0) : 0;
}

// 배우는 때: 작을수록 먼저
export function timeKey(id) {
  if (CON.has(id)) return 12000 + CONTESTS.indexOf(CON.get(id));
  const el = id.match(ELECTIVE);
  if (el) return 11000 + SUBJECTS.indexOf(el[1]) * 100 + Number(el[2]);
  const unit = HI.get(id)?.unit || id;
  const m = unit.match(/^([smh])(\d)(\d)?-u(\d\d)/);
  if (!m) return 99999;
  const [, kind, a, b, no] = m;
  const col = kind === 'h' ? 10 : Number(a) + (kind === 'm' ? 6 : 0);
  const term = kind === 'h' ? Number(a) : Number(b);
  return col * 1000 + term * 100 + Number(no);
}

const FORWARD = EDGES.filter(e => e[3] === 'main' || e[3] === 'cross');
const push = (map, k, v) => { (map.get(k) || map.set(k, []).get(k)).push(v); };
const INTO = new Map(), FROM = new Map();
for (const [from, to, why, kind] of FORWARD) { push(INTO, to, { from, to, why, kind }); push(FROM, from, { from, to, why, kind }); }
export const edgesInto = id => INTO.get(id) || [];
export const edgesFrom = id => FROM.get(id) || [];
export const backLinks = id => EDGES.filter(e => e[3] === 'back' && (e[0] === id || e[1] === id)).map(([from, to, why]) => ({ other: from === id ? to : from, why }));

function walk(starts, next) {
  const seen = new Set(), todo = [...starts];
  while (todo.length) for (const n of next(todo.pop())) if (!seen.has(n)) { seen.add(n); todo.push(n); }
  return seen;
}
// 앞 단원(자기 자신은 빼고)
export const ancestors = ids => walk([].concat(ids), id => edgesInto(id).map(e => e.from));
export const descendants = ids => walk([].concat(ids), id => edgesFrom(id).map(e => e.to));

// 차례: 앞 단원이 늘 먼저, 그 안에서는 배우는 때 순서
export function orderNodes(ids) {
  const set = new Set(ids);
  const wait = new Map([...set].map(id => [id, edgesInto(id).filter(e => set.has(e.from)).length]));
  const out = [];
  while (wait.size) {
    const open = [...wait].filter(([, n]) => n === 0).map(([id]) => id);
    const pool = open.length ? open : [...wait.keys()]; // 고리가 있어도 멈추지 않는다
    pool.sort((a, b) => timeKey(a) - timeKey(b) || a.localeCompare(b));
    const id = pool[0];
    out.push(id); wait.delete(id);
    for (const e of edgesFrom(id)) if (wait.has(e.to)) wait.set(e.to, wait.get(e.to) - 1);
  }
  return out;
}

export function needsOf(id) {
  const src = CON.get(id) || NEEDS[id] || {};
  return { must: src.must || [], help: src.help || [] };
}
// 수학 정도: 꼭 둘 이상 3, 하나 2, 알면 쉬움만 1, 없음 0
export function degree(id) {
  const { must, help } = needsOf(id);
  return must.length >= 2 ? 3 : must.length === 1 ? 2 : help.length ? 1 : 0;
}
// 지금 수학 진도(MATH의 order 값)와 견준 상태. 고르지 않았으면 null
export function mathStatus(topic, current) {
  const t = MT.get(topic);
  if (!t || current == null || current === '') return null;
  const cur = Number(current);
  if (t.order <= cur) return 'ready';
  const at = [...MATH_ORDERED].reverse().find(m => m.order <= cur);
  return at && at.grade === t.grade ? 'soon' : 'first';
}
export const STATUS_TEXT = { ready: '배웠어요', soon: '지금 배우는 중', first: '수학 먼저' };
const RANK = { ready: 1, soon: 2, first: 3 };
export function unitMath(id, current) {
  const { must, help } = needsOf(id);
  const make = list => list.map(t => ({ ...MT.get(t), status: mathStatus(t, current) })).sort((a, b) => a.order - b.order);
  const m = make(must), h = make(help);
  const worst = list => list.reduce((w, x) => (x.status && (!w || RANK[x.status] > RANK[w]) ? x.status : w), null);
  // 알면 쉬운 것만 있는 단원은 아직 안 배웠어도 「수학 먼저」로 막지 않는다
  const status = m.length ? worst(m) : (h.length && worst(h) === 'ready' ? 'ready' : null);
  return { degree: degree(id), must: m, help: h, status };
}

// 한 줄기의 연계도: 마디와 화살표. 다른 줄기에서 가져다 쓰는 단원은 ghost
export function strandGraph(sid) {
  const own = [
    ...Object.keys(PLACE).filter(id => PLACE[id][0] === sid),
    ...HIGH.filter(h => h.strand === sid).map(h => h.id),
  ];
  const inner = new Set(own);
  const contests = CONTESTS.filter(c => c.strand === sid).map(c => c.id);
  const ghosts = new Set();
  for (const id of own) for (const e of edgesInto(id)) if (!inner.has(e.from)) ghosts.add(e.from);
  const nodes = [
    ...own.map(id => ({ id, lane: nodeInfo(id).lane, ghost: false })),
    ...contests.map((id, k) => ({ id, lane: k, ghost: false })),
    ...[...ghosts].map(id => ({ id, lane: strandById(sid).lanes.length, ghost: true })),
  ];
  const edges = [];
  for (const id of own) for (const e of edgesInto(id)) if (inner.has(e.from) || ghosts.has(e.from)) edges.push(e);
  for (const id of contests) { const c = CON.get(id); if (c.after) edges.push({ from: c.after, to: id, why: '', kind: 'main' }); }
  return { strand: strandById(sid), nodes, edges, hasGhost: ghosts.size > 0 };
}

export const contestUnits = id => {
  const c = CON.get(id);
  if (!c) return [];
  return [...new Set([...(c.after ? contestUnits(c.after) : []), ...c.areas.flatMap(a => a[1])])];
};

// 「어디까지」 → 목표 마디들
export function goalTargets(goal, strand) {
  if (goal === 'high') return HIGH.filter(h => h.strand === strand).map(h => h.id);
  if (CON.has(goal)) return contestUnits(goal);
  return nodeInfo(goal) ? [goal] : [];
}
export function defaultGoal(strand) {
  const ids = Object.keys(PLACE).filter(id => PLACE[id][0] === strand).sort((a, b) => timeKey(a) - timeKey(b));
  if (strand === 'phy') return 'm31-u04';
  return ids[ids.length - 1];
}
export function goalName(goal, strand) {
  if (goal === 'high') return `고1 ${strandById(strand).name} 갈래`;
  return nodeInfo(goal)?.title || '';
}
export const pathTo = (goal, strand) => {
  const t = goalTargets(goal, strand);
  return orderNodes(new Set([...t, ...ancestors(t)]));
};

/* 날짜. 'YYYY-MM-DD' 글자로만 다뤄 시간대에 흔들리지 않는다 */
const toDay = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const toText = t => new Date(t).toISOString().slice(0, 10);
export const weekday = s => new Date(toDay(s)).getUTCDay();
// start부터 고른 요일(0 일 ~ 6 토)에만 날짜 n개
export function lessonDates(start, days, n) {
  const pick = new Set((days || []).map(Number));
  const out = [];
  if (!pick.size || !/^\d{4}-\d\d-\d\d$/.test(start || '')) return out;
  for (let t = toDay(start); out.length < n; t += 86400000) if (pick.has(new Date(t).getUTCDay())) out.push(toText(t));
  return out;
}
// 차시 하나를 초등은 이틀, 중등은 사흘, 단원 끝에 정리와 평가 하루
export const perLesson = stage => (stage === 'elementary' ? 2 : 3);
export const sessionsOf = info => (info.written ? info.lessons.length * perLesson(info.stage) + 1 : 0);

/* ───────── 과정: 무엇을(줄기, 파트) · 어디부터 · 어디까지 ───────── */

export const COURSE_COLS = COLUMNS.filter(c => c.col <= 11);
// 파트 이름: long 은 고르는 칸, short 는 과정 이름. 학원에서 쓰는 말이 있는 곳만 괄호를 붙인다
const FAMILIAR = { 'phy:0': '역학', 'phy:2': '전자기' };
export const laneLabel = (strand, lane) => {
  const name = strandById(strand).lanes[lane], word = FAMILIAR[`${strand}:${lane}`];
  return word ? `${name}(${word})` : name;
};
// 고를 수 있는 「무엇을」: 과목 전체와 그 파트. 과학과 사회는 통째로만
export const courseParts = () => STRANDS.flatMap(s => [
  { strand: s.id, lane: null, label: s.id === 'soc' ? s.name : `${s.name} 전체` },
  ...(s.id === 'soc' ? [] : s.lanes.map((_, lane) => ({ strand: s.id, lane, label: laneLabel(s.id, lane) }))),
]);
export function courseName({ strand, lane = null, from, to }) {
  const s = strandById(strand);
  const what = lane != null ? `${s.name} ${FAMILIAR[`${strand}:${lane}`] || s.lanes[lane]}` : strand === 'soc' ? s.name : `${s.name} 전체`;
  return `${what} · ${from === to ? colLabel(from) : `${colLabel(from)}~${colLabel(to)}`}`;
}
const partNodes = (strand, lane) => [
  ...Object.keys(PLACE).filter(id => PLACE[id][0] === strand && (lane == null || PLACE[id][1] === lane)),
  ...HIGH.filter(h => h.strand === strand && (lane == null || h.lane === lane)).map(h => h.id),
];
// 학년 차례를 지키고, 같은 학년 안에서는 이어짐을 따른다
const byGrade = ids => [...new Set(ids.map(column))].sort((a, b) => a - b).flatMap(c => orderNodes(ids.filter(id => column(id) === c)));
export const courseUnits = ({ strand, lane = null, from, to }) => byGrade(partNodes(strand, lane).filter(id => column(id) >= from && column(id) <= to));
// 「미리 알고 오기」: 같은 파트에서 「어디부터」보다 앞 학년의 단원
export const courseBefore = ({ strand, lane = null, from }) => byGrade(partNodes(strand, lane).filter(id => column(id) < from));

// 고1 갈래는 그 교재의 몇 차시이므로, 과정에서는 그 차시만 가진 단원으로 본다
export function courseInfo(id) {
  const info = nodeInfo(id);
  if (info?.kind !== 'high') return info;
  const u = unitInfo(info.unit), pick = HI.get(id).lessons || [];
  return { ...info, lessons: u.lessons.filter(l => pick.includes(l.no)), written: u.written, ready: u.ready, stage: u.stage };
}
// 마디 → 책에 넣을 단원과 차시. 한 단원의 갈래가 둘이면 차시를 합친다
export function bookUnits(ids) {
  const out = new Map();
  for (const id of ids) {
    const h = HI.get(id), unit = h?.unit || id;
    if (!unitInfo(unit)) continue;
    const old = out.get(unit);
    const lessons = h && old?.lessons !== null ? [...new Set([...(old?.lessons || []), ...h.lessons])].sort() : null;
    out.set(unit, { id: unit, lessons });
  }
  return [...out.values()];
}
export const unitOfNode = id => HI.get(id)?.unit || id;
// 책의 단원과 차시 → 마디. 고1 교재는 고른 차시가 닿는 갈래만
export const nodesOfBook = list => list.flatMap(u => (PLACE[u.id] ? [u.id]
  : HIGH.filter(h => h.unit === u.id && (!u.lessons || h.lessons.some(n => u.lessons.includes(n)))).map(h => h.id)));

// a 과정에서 b 과정으로 바꾸면 달라지는 것
export function courseDiff(a, b, done = []) {
  const finished = new Set(done), before = courseUnits(a), after = courseUnits(b);
  const had = new Set(before), has = new Set(after);
  const added = after.filter(id => !had.has(id) && !finished.has(id));
  const old = new Set(before.flatMap(id => needsOf(id).must));
  const math = [...new Set(added.flatMap(id => needsOf(id).must))].filter(t => !old.has(t)).sort((x, y) => MT.get(x).order - MT.get(y).order);
  return { added, removed: before.filter(id => !has.has(id)), kept: after.filter(id => had.has(id)), math };
}

// 수학 진도를 따로 고르지 않았으면 「어디부터」 학년 앞까지 배운 것으로 본다
export const defaultMath = from => MATH_ORDERED.filter(m => m.order < Math.min(from, 10)).at(-1)?.order ?? 0;
const gradeNo = g => (g === '고등' ? 10 : Number(g.slice(1)) + (g[0] === '중' ? 6 : 0));
// 꼭 필요한 수학이 지금 진도보다 두 학년 넘게 앞서 있는가
export function mathGap(id, current) {
  if (current == null || current === '') return false;
  const at = MATH_ORDERED.filter(m => m.order <= Number(current)).at(-1);
  const now = at ? gradeNo(at.grade) : 2;
  return needsOf(id).must.some(t => gradeNo(MT.get(t).grade) - now > 2);
}

// 저장해 둔 과정 하나를 읽을 수 있는 꼴로. 못 쓰는 것은 null
export function cleanCourse(c) {
  const s = strandById(c?.what?.[0]);
  const from = Number(c?.from), to = Number(c?.to), ok = n => COURSE_COLS.some(x => x.col === n);
  if (!s || !ok(from) || !ok(to) || from > to) return null;
  const lane = c.what[1] != null && s.lanes[c.what[1]] && s.id !== 'soc' ? Number(c.what[1]) : null;
  return {
    id: String(c.id || 'c1'), what: [s.id, lane], strand: s.id, lane, from, to, deep: !!c.deep,
    days: Array.isArray(c.days) ? c.days.map(Number) : [1, 3, 5], start: typeof c.start === 'string' ? c.start : '',
    skip: Array.isArray(c.skip) ? c.skip : [], made: c.made || '',
  };
}
export const storeCourse = ({ strand, lane, ...rest }) => ({ ...rest, what: [strand, lane] });
export const coursesOf = saved => (Array.isArray(saved?.courses) ? saved.courses : []).map(cleanCourse).filter(Boolean);
export function currentCourse(saved) {
  if (saved?.contest) return null;
  const list = coursesOf(saved);
  return list.find(c => c.id === saved.course) || list.at(-1) || null;
}
// 예전에 저장한 설계(state.plan)를 과정이나 대회 준비로 옮긴다. 옮길 것이 없으면 null
export function migrateState(saved = {}) {
  const old = saved.plan;
  if (saved.courses || saved.contest || !old?.goal) return null;
  if (CON.has(old.goal)) return { contest: old.goal, courses: [] };
  const target = old.goal === 'high' ? null : nodeInfo(old.goal);
  const strand = target?.strand || old.strand;
  const to = target ? column(old.goal) : 10;
  const cols = [...(Array.isArray(old.units) ? old.units : [])].map(column).filter(c => c >= 3 && c <= to);
  const lane = target?.lane ?? null;
  const course = cleanCourse({ id: 'c1', what: [strand, lane], from: cols.length ? Math.min(...cols) : to, to, days: old.days, start: old.start });
  return course ? { courses: [storeCourse(course)], course: course.id } : null;
}

export function buildPlan({ goal, strand, course = null, math = null, days = [], start = '', done = [] }) {
  const finished = new Set(done), skipped = new Set(course?.skip || []);
  const ids = course ? courseUnits(course) : pathTo(goal, strand);
  if (course) strand = course.strand;
  const bridged = new Set();
  const rows = [];
  for (const id of ids) {
    const info = course ? courseInfo(id) : nodeInfo(id);
    if (finished.has(id) || skipped.has(id)) { rows.push({ type: 'unit', id, info, done: true, skipped: !finished.has(id), n: 0 }); continue; }
    for (const m of unitMath(id, math).must) {
      if (!m.status || m.status === 'ready' || bridged.has(m.id)) continue;
      bridged.add(m.id);
      // 원고가 없는 단원 앞의 징검다리는 날짜 없이 알려 주기만 한다
      rows.push({ type: 'math', id: m.id, topic: m, before: id, status: m.status, n: info.written ? 1 : 0 });
    }
    rows.push({ type: 'unit', id, info, done: false, n: sessionsOf(info) });
  }
  const total = rows.reduce((s, r) => s + r.n, 0);
  const dates = lessonDates(start, days, total);
  let at = 0;
  for (const r of rows) {
    r.dates = dates.slice(at, at + r.n);
    at += r.n;
  }
  const units = rows.filter(r => r.type === 'unit' && !r.done && r.n);
  return {
    goal, strand, rows,
    summary: {
      units: units.length,
      lessons: units.reduce((s, r) => s + r.info.lessons.length, 0),
      sessions: total,
      end: dates[dates.length - 1] || '',
      waiting: rows.filter(r => r.type === 'unit' && !r.done && !r.info.written).length,
      done: rows.filter(r => r.done).length,
      math: rows.filter(r => r.type === 'math').map(r => r.id),
    },
    units: units.map(r => r.id),
  };
}

// 「지금 수학 진도」 고르기 목록. 두 화면이 같은 값(state.math)을 쓴다
export function mathOptions(current) {
  const grades = [...new Set(MATH_ORDERED.map(m => m.grade))];
  const on = v => (current != null && Number(current) === v ? ' selected' : '');
  return `<option value="">고르지 않았어요</option>${grades.map(gr => `<optgroup label="${gr === '고등' ? '고등학교' : gr}">${MATH_ORDERED.filter(m => m.grade === gr).map(m => `<option value="${m.order}"${on(m.order)}>${gr === '고등' ? '고등' : gr} ${m.name}까지</option>`).join('')}</optgroup>`).join('')}`;
}
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function useCss(name, v = '2') {
  const href = new URL(`./${name}.css?v=${v}`, import.meta.url).href;
  let link = document.querySelector(`link[data-view-css="${name}"]`);
  if (!link) { link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href }); link.dataset.viewCss = name; document.head.append(link); }
  return link.sheet ? Promise.resolve() : new Promise(done => { link.addEventListener('load', done, { once: true }); link.addEventListener('error', done, { once: true }); });
}
// 인쇄: 화면 대신 sheet 하나만 종이에 낸다. @page는 인쇄할 때만 넣어 다른 화면과 섞이지 않게 한다
export function printSheet(build, pageCss) {
  clearSheet();
  const style = Object.assign(document.createElement('style'), { textContent: `@page { ${pageCss} }` });
  style.id = 'gf-print-page';
  document.head.append(style);
  build();
  document.body.classList.add('gf-printing');
}
export function clearSheet() {
  document.body.classList.remove('gf-printing');
  document.getElementById('gf-print-page')?.remove();
  document.getElementById('gf-sheet')?.remove();
}
