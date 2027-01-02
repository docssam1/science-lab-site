import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { STRANDS, PLACE, PLANNED, HIGH, EDGES, MATH, NEEDS, CONTESTS } from './strands.js';
const files = fs.readdirSync(new URL('../textbook/', import.meta.url)).map(f => f.match(/^((?:[sm]\d\d|phy|chem|bio|earth)-u\d\d)\.js$/)?.[1]).filter(Boolean);
const high = new Map(HIGH.map(h => [h.id, h])), math = new Map(MATH.map(m => [m.id, m]));
const all = new Set([...files, ...Object.keys(PLANNED).filter(k => k[0] !== 'h')]);
const ELECTIVE = /^(phy|chem|bio|earth)-/;
const at = id => high.has(id) ? 100 : ELECTIVE.test(id) ? 110 + (+id.slice(-2)) / 10 : +id.slice(1, 3) + (id[0] === 'm' ? 60 : 0) + (+id.slice(5)) / 10;
test('모든 단원이 계통의 한 줄에 놓인다', () => {
  for (const u of all) assert.ok(PLACE[u], u);
  for (const [u, [s, l]] of Object.entries(PLACE)) { assert.ok(all.has(u), u); assert.ok(STRANDS.find(x => x.id === s)?.lanes[l], u); }
  for (const h of HIGH) assert.ok(PLANNED[h.unit] && STRANDS.find(x => x.id === h.strand)?.lanes[h.lane], h.id);
});
test('이어짐은 앞에서 뒤로 가고 겹치지 않는다', () => {
  const seen = new Set();
  for (const [a, b, why, kind] of EDGES) {
    for (const x of [a, b]) assert.ok(all.has(x) || high.has(x), x);
    assert.ok(['main', 'cross', 'back'].includes(kind) && why.length > 5, a + b);
    assert.ok(kind === 'back' ? at(a) > at(b) : at(a) < at(b), `${a}→${b}`);
    assert.ok(!seen.has(a + b), a + b); seen.add(a + b);
  }
});
test('중등·고1·고2 단원은 모두 앞 단원에서 이어진다', () => {
  for (const u of [...all].filter(u => u[0] === 'm' || ELECTIVE.test(u)).concat([...high.keys()])) assert.ok(EDGES.some(e => e[1] === u), u);
});
test('수학은 차례표에 있고, 꼭 필요한 수학은 그 단원의 학년을 넘지 않는다', () => {
  const g = u => ELECTIVE.test(u) ? 11 : u[0] === 'h' ? 10 : +u[1] + (u[0] === 'm' ? 6 : 0);
  for (const [u, n] of Object.entries(NEEDS)) {
    assert.ok(all.has(u) || high.has(u), u);
    for (const k of [...(n.must || []), ...(n.help || [])]) assert.ok(math.has(k), `${u} ${k}`);
    for (const k of n.must || []) assert.ok(Math.floor(math.get(k).order) <= g(u), `${u} ${k}`);
  }
});
test('대회 영역은 있는 단원을 가리킨다', () => { for (const c of CONTESTS) { for (const [, us] of c.areas) for (const u of us) assert.ok(all.has(u) || high.has(u), u); for (const k of [...c.must, ...c.help]) assert.ok(math.has(k)); } });

test('고2 13단원은 설계서 8-4의 줄에 있다', () => {
  const want = { 'phy-u01': 0, 'phy-u02': 2, 'phy-u03': 3, 'chem-u01': 2, 'chem-u02': 2, 'chem-u03': 2, 'chem-u04': 1, 'bio-u01': 2, 'bio-u02': 2, 'bio-u03': 3, 'earth-u01': 1, 'earth-u02': 0, 'earth-u03': 2 };
  for (const [u, lane] of Object.entries(want)) assert.deepEqual(PLACE[u], [u.split('-')[0], lane], u);
});
test('고1 갈래의 차시는 그 교재에 있는 차시다', async () => {
  for (const h of HIGH) {
    const { book } = await import(`../textbook/${h.unit}.js`);
    const nos = book.lessons.map(l => l.no);
    assert.ok(h.lessons.length && h.lessons.every(n => nos.includes(n)), h.id);
  }
});

test('수학의 after 는 있는 주제이고 차례가 앞이며 돌지 않는다', () => {
  assert.equal(math.size, MATH.length, 'id 가 겹친다');
  assert.equal(new Set(MATH.map(m => m.order)).size, MATH.length, 'order 가 겹친다');
  for (const m of MATH) {
    assert.ok(Array.isArray(m.after) && m.after.length <= 3 && new Set(m.after).size === m.after.length, m.id);
    for (const a of m.after) { assert.ok(math.has(a), `${m.id} ← ${a}`); assert.ok(math.get(a).order < m.order, `${m.id} ← ${a}`); }
  }
  const done = new Set(), walk = (id, seen) => {
    assert.ok(!seen.has(id), `돈다: ${[...seen, id].join(' → ')}`);
    if (done.has(id)) return;
    for (const a of math.get(id).after) walk(a, new Set([...seen, id]));
    done.add(id);
  };
  for (const m of MATH) walk(m.id, new Set());
});
