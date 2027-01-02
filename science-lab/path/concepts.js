// 개념 계통: data/path/concepts/<줄기>.js 를 모아 읽는 곳. DOM을 만지지 않는다(concepts.test.mjs로 검사).
// 줄기 파일은 STRAND_FILES 차례로 읽는다. 검사할 때 CONCEPT_STRANDS=phy,chem 처럼 주면 그 줄기만 읽는다(여럿이 나란히 쓸 때).
import { UNITS } from '../data/path/index.gen.js';
import { PLACE, HIGH, MATH, timeKey, column } from './graph.js?v=3';
import { NEEDS } from '../data/path/strands.js?v=3';

export const STRAND_FILES = ['phy', 'chem', 'bio', 'earth', 'soc'];
const only = typeof process !== 'undefined' && process.env?.CONCEPT_STRANDS ? process.env.CONCEPT_STRANDS.split(',') : null;
export const SOURCES = {};
for (const k of STRAND_FILES) {
  if (only && !only.includes(k)) continue;
  try { SOURCES[k] = await import(`../data/path/concepts/${k}.js`); } catch (e) { if (only) throw e; }
}

const all = key => Object.values(SOURCES).flatMap(s => s[key]);
export const CHAINS = all('CHAINS');
export const NODES = all('NODES');
// 줄기 사이를 잇는 길은 cross.js 에 모아 둔다. 양 끝 줄기가 모두 읽혔을 때만 넣는다.
const known = new Set(NODES.map(n => n.id));
let cross = [];
try { cross = (await import('../data/path/concepts/cross.js')).EDGES; } catch { /* 아직 없으면 줄기 안 이어짐만 */ }
export const CROSS = cross.filter(e => known.has(e[0]) && known.has(e[1]));
export const EDGES = [...all('EDGES'), ...CROSS];

const UNIT = new Map(UNITS.map(u => [u.id, u]));
const NODE = new Map(NODES.map(n => [n.id, n]));
const INDEX = new Map(NODES.map((n, i) => [n.id, i]));
const MT = new Map(MATH.map(m => [m.id, m]));
const group = pick => {
  const map = new Map();
  for (const e of EDGES) { const k = pick(e); (map.get(k) || map.set(k, []).get(k)).push(e); }
  return map;
};
const INTO = group(e => e[1]), FROM = group(e => e[0]);

// 고1 차시 가운데 계통도 갈래(HIGH)에 없는 것을 개념 계통에서는 이 줄기에 넣는다(모든 개념 제목이 마디에 들어가게).
export const EXTRA = {
  soc: [['h1-u01', ['01', '02', '03']], ['h2-u03', ['01', '02', '03']]],
  chem: [['h1-u02', ['04']]],
  earth: [['h2-u01', ['01']]],
};
// 줄기에 속하는 단원과 차시. 고1은 한 단원의 몇 차시만 들어온다(HIGH). 교재가 없는 단원은 뺀다
export function strandUnits(strand) {
  const out = Object.keys(PLACE).filter(id => PLACE[id][0] === strand && UNIT.has(id))
    .map(id => ({ unit: id, lessons: UNIT.get(id).lessons.map(l => l.no) }));
  const more = [...HIGH.filter(x => x.strand === strand).map(h => [h.unit, h.lessons]), ...(EXTRA[strand] || [])];
  for (const [unit, lessons] of more) {
    if (!UNIT.has(unit)) continue;
    const old = out.find(x => x.unit === unit);
    if (old) old.lessons = [...new Set([...old.lessons, ...lessons])].sort();
    else out.push({ unit, lessons: [...lessons] });
  }
  return out.sort((a, b) => timeKey(a.unit) - timeKey(b.unit) || a.unit.localeCompare(b.unit));
}
// 어느 마디에도 들지 않은 개념 제목
export function uncovered(strand) {
  const seen = new Set((SOURCES[strand]?.NODES || []).flatMap(n => n.at.flatMap(([u, l, hs]) => hs.map(h => `${u}|${l}|${h}`))));
  return strandUnits(strand).flatMap(({ unit, lessons }) => UNIT.get(unit).lessons.filter(l => lessons.includes(l.no))
    .flatMap(l => l.heads.map((head, i) => ({ unit, lesson: l.no, index: i, head })).filter(x => !seen.has(`${unit}|${x.lesson}|${x.index}`))));
}

export const nodeById = id => NODE.get(id) || null;

// 처음 배우는 때: key는 단원(graph.timeKey) 뒤에 차시, col은 학년 열
export function nodeTime(id) {
  const n = NODE.get(id);
  if (!n) return null;
  const [unit, lesson] = n.at.reduce((a, b) => (later(a, b) > 0 ? b : a));
  return { unit, lesson, col: column(unit), key: timeKey(unit) * 100 + Number(lesson) };
}
const later = (a, b) => timeKey(a[0]) - timeKey(b[0]) || Number(a[1]) - Number(b[1]);
// 같은 때라면 자료에 적은 차례
const byTime = (a, b) => nodeTime(a).key - nodeTime(b).key || INDEX.get(a) - INDEX.get(b);

// 배우는 차례: 때가 이른 것부터 놓되, 이어짐의 앞 마디는 늘 뒤 마디보다 앞에 둔다
function inOrder(ids) {
  const set = new Set(ids);
  const wait = new Map([...set].map(id => [id, (INTO.get(id) || []).filter(e => e[2] !== 'use' && set.has(e[0])).length]));
  const out = [];
  while (wait.size) {
    const open = [...wait].filter(([, n]) => n === 0).map(([id]) => id);
    const id = (open.length ? open : [...wait.keys()]).sort(byTime)[0];
    out.push(id); wait.delete(id);
    for (const e of FROM.get(id) || []) if (e[2] !== 'use' && wait.has(e[1])) wait.set(e[1], wait.get(e[1]) - 1);
  }
  return out.map(x => NODE.get(x));
}

export const chainNodes = chainId => inOrder(NODES.filter(n => n.chain === chainId).map(n => n.id));

export function nodesAt(unit, lesson) {
  const first = n => Math.min(...n.at.filter(a => a[0] === unit && a[1] === lesson).flatMap(a => a[2]));
  return NODES.filter(n => n.at.some(a => a[0] === unit && a[1] === lesson)).sort((a, b) => first(a) - first(b));
}

// 꼭 먼저 알아야 하는 마디 모두(자기 자신은 빼고), 배우는 차례대로
export function needsBefore(id) {
  const seen = new Set(), todo = [id];
  while (todo.length) for (const [from, , kind] of INTO.get(todo.pop()) || []) if (kind === 'need' && !seen.has(from)) { seen.add(from); todo.push(from); }
  seen.delete(id);
  return inOrder(seen);
}

// 바로 다음에 이어지는 마디들
export const nextOf = id => (FROM.get(id) || []).map(([, to, kind, why]) => ({ node: NODE.get(to), kind, why }))
  .sort((a, b) => byTime(a.node.id, b.node.id));

const sortMath = ids => [...new Set(ids)].sort((a, b) => MT.get(a).order - MT.get(b).order);
const mathOf = nodes => {
  const must = sortMath(nodes.flatMap(n => n.math?.must || []));
  return { must, help: sortMath(nodes.flatMap(n => n.math?.help || [])).filter(x => !must.includes(x)) };
};
export const nodeMath = id => mathOf(NODE.has(id) ? [NODE.get(id)] : []);
// 단원에 필요한 수학을 그 단원의 마디에서 모은다. 마디가 없는 단원은 지금의 NEEDS
export function unitMathFromNodes(unit) {
  const here = NODES.filter(n => n.at.some(a => a[0] === unit));
  if (here.length) return mathOf(here);
  return { must: NEEDS[unit]?.must || [], help: NEEDS[unit]?.help || [] };
}
