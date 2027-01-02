// 개념 계통 검사: node --test science-lab/data/path/concepts.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { UNITS } from './index.gen.js';
import { STRANDS, HIGH, MATH, NEEDS } from './strands.js?v=3';
import { PLAN } from '../../study/labs/plan.js';
import { timeKey } from '../../path/graph.js';
import { SOURCES, CHAINS, NODES, EDGES, strandUnits, uncovered, nodeById, chainNodes, nodesAt, needsBefore, nextOf, nodeTime, nodeMath, unitMathFromNodes } from '../../path/concepts.js';

const unit = new Map(UNITS.map(u => [u.id, u]));
const chain = new Map(CHAINS.map(c => [c.id, c]));
const math = new Set(MATH.map(m => m.id));
const heads = (u, l) => unit.get(u)?.lessons.find(x => x.no === l)?.heads;
const books = new Map();
for (const u of new Set(NODES.flatMap(n => n.topics.map(t => t[0])))) books.set(u, (await import(`../textbook/${u}.js`)).book);

test('마디와 사슬의 꼴', () => {
  assert.equal(new Set(NODES.map(n => n.id)).size, NODES.length, '마디 id 겹침');
  assert.equal(chain.size, CHAINS.length, '사슬 id 겹침');
  for (const [strand, src] of Object.entries(SOURCES)) {
    const lanes = STRANDS.find(s => s.id === strand).lanes;
    for (const c of src.CHAINS) {
      assert.ok(c.id.startsWith(`${strand}.`) && lanes[c.lane] && c.name && c.say, c.id);
      assert.ok(src.NODES.some(n => n.chain === c.id), `빈 사슬 ${c.id}`);
    }
    for (const n of src.NODES) {
      assert.match(n.id, new RegExp(`^${strand}\\.[a-z0-9]+\\.[a-z0-9]+$`));
      assert.ok(chain.has(n.chain) && n.id.startsWith(`${n.chain}.`), n.id);
      assert.ok(['law', 'quantity', 'phenomenon', 'model', 'skill', 'use'].includes(n.kind) && n.name && n.at.length, n.id);
    }
  }
});

test('at 은 교재에 있는 개념 제목을 배우는 차례대로 가리킨다', () => {
  for (const n of NODES) {
    n.at.forEach(([u, l, hs], i) => {
      assert.ok(heads(u, l), `${n.id} ${u} ${l}`);
      assert.ok(hs.length && hs.every(h => Number.isInteger(h) && h >= 0 && h < heads(u, l).length), `${n.id} ${u} ${l} ${hs}`);
      if (i) { const [pu, pl] = n.at[i - 1]; assert.ok(timeKey(pu) * 100 + +pl <= timeKey(u) * 100 + +l, `${n.id} 차례`); }
    });
  }
});

test('줄기의 모든 개념 제목이 꼭 한 마디에 들어 있다', () => {
  for (const [strand, src] of Object.entries(SOURCES)) {
    assert.deepEqual(uncovered(strand), []);
    const inside = new Set(strandUnits(strand).flatMap(x => x.lessons.map(l => `${x.unit} ${l}`)));
    const seen = new Map();
    for (const n of src.NODES) for (const [u, l, hs] of n.at) for (const h of hs) {
      const key = `${u} ${l} ${h}`;
      assert.ok(inside.has(`${u} ${l}`), `${n.id}: 줄기 밖 차시 ${u} ${l}`);
      assert.ok(!seen.has(key), `${key}: ${seen.get(key)} · ${n.id}`);
      seen.set(key, n.id);
    }
  }
});

test('이어짐의 끝·갈래·까닭·때', () => {
  const pairs = new Set();
  for (const [a, b, kind, why] of EDGES) {
    const tag = `${a} → ${b}`;
    assert.ok(nodeById(a) && nodeById(b) && a !== b, tag);
    assert.ok(!pairs.has(tag), `겹침 ${tag}`); pairs.add(tag);
    assert.ok(['need', 'deepen', 'use'].includes(kind), tag);
    assert.ok(why && why.length <= 45 && !/요[.!]?$/.test(why), `${tag} 까닭 「${why}」`);
    if (kind !== 'use') assert.ok(nodeTime(a).key <= nodeTime(b).key, `${tag} 앞 마디가 더 늦다`);
  }
});

test('need 는 돌지 않는다', () => {
  const state = new Map();
  const visit = (id, trail) => {
    if (state.get(id) === 2) return;
    assert.notEqual(state.get(id), 1, [...trail, id].join(' → '));
    state.set(id, 1);
    for (const e of EDGES) if (e[0] === id && e[2] === 'need') visit(e[1], [...trail, id]);
    state.set(id, 2);
  };
  for (const n of NODES) visit(n.id, []);
});

test('사슬 안의 마디는 사슬 안 이어짐만으로 한 덩어리이다', () => {
  for (const c of CHAINS) {
    const ids = NODES.filter(n => n.chain === c.id).map(n => n.id);
    const seen = new Set([ids[0]]), todo = [ids[0]];
    while (todo.length) {
      const at = todo.pop();
      for (const [a, b, kind] of EDGES) {
        const other = a === at ? b : b === at ? a : null;
        if (other && kind !== 'use' && ids.includes(other) && !seen.has(other)) { seen.add(other); todo.push(other); }
      }
    }
    // use 로만 이어진 마디도 끊긴 것으로 본다(사슬 안은 need·deepen)
    assert.deepEqual(ids.filter(x => !seen.has(x)), [], c.id);
  }
});

test('수학: 차례표에 있고, 단원에 꼭 필요한 수학이 그 단원 마디에 있다', () => {
  for (const n of NODES) for (const k of [...n.math.must, ...n.math.help]) assert.ok(math.has(k), `${n.id} ${k}`);
  for (const [strand, src] of Object.entries(SOURCES)) {
    const targets = strandUnits(strand).map(({ unit: u, lessons }) => {
      const high = HIGH.filter(h => h.strand === strand && h.unit === u);
      return { u, lessons, must: [...(NEEDS[u]?.must || []), ...high.flatMap(h => NEEDS[h.id]?.must || [])] };
    });
    for (const { u, lessons, must } of targets) {
      const have = new Set(src.NODES.filter(n => n.at.some(a => a[0] === u && lessons.includes(a[1]))).flatMap(n => n.math.must));
      assert.deepEqual(must.filter(k => !have.has(k)), [], u);
    }
  }
});

test('topics 는 그 차시의 교재 유형이고 한 마디에만 있다', () => {
  const seen = new Map();
  for (const n of NODES) for (const [u, t] of n.topics) {
    const topic = books.get(u).topics.find(x => x.id === t);
    assert.ok(topic, `${n.id} ${u} ${t}`);
    const lesson = String(topic.lesson).padStart(2, '0');
    assert.ok(n.at.some(a => a[0] === u && a[1] === lesson), `${n.id} ${u} ${t}: 유형의 차시 ${lesson}`);
    assert.ok(!seen.has(`${u} ${t}`), `${u} ${t}: ${seen.get(`${u} ${t}`)} · ${n.id}`);
    seen.set(`${u} ${t}`, n.id);
  }
});

test('labs 는 PLAN 의 3D 실험이고 마디가 배우는 차시의 탐구이다', () => {
  const seen = new Set();
  for (const n of NODES) for (const [u, k] of n.labs) {
    assert.ok(PLAN[u]?.includes(k), `${n.id} ${u} ${k}`);
    const lessonOf = unit.get(u).lessons.flatMap(l => l.inquiry.map(() => l.no))[k - 1];
    assert.ok(n.at.some(a => a[0] === u && a[1] === lessonOf), `${n.id} ${u} 탐구 ${k}: ${lessonOf}차시`);
    assert.ok(!seen.has(`${u} ${k}`), `겹침 ${u} ${k}`); seen.add(`${u} ${k}`);
  }
});

test('path/concepts.js 의 함수', () => {
  assert.deepEqual(needsBefore('phy.force.equil').map(n => n.id), ['phy.force.meaning', 'phy.force.arrow', 'phy.force.sum']);
  assert.deepEqual(needsBefore('phy.force.push'), []);
  assert.deepEqual(nodesAt('m12-u01', '02').map(n => n.id), ['phy.force.gravity', 'phy.force.mass', 'phy.force.elastic']);
  assert.deepEqual(nodesAt('m12-u01', '09'), []);
  assert.equal(nodeById('phy.none.none'), null);
  assert.equal(nodeTime('phy.heat.conduct').unit, 's52-u02');
  assert.ok(nextOf('phy.static.rub').some(x => x.node.id === 'phy.static.force' && x.kind === 'need' && x.why));
  assert.deepEqual(nodeMath('phy.matter.heatcap'), { must: ['ratio', 'decimal-div'].sort((a, b) => MATH.find(m => m.id === a).order - MATH.find(m => m.id === b).order), help: ['expression'] });
  assert.ok(unitMathFromNodes('m11-u03').must.includes('line-graph'));
  for (const c of CHAINS) {
    const order = chainNodes(c.id).map(n => n.id);
    assert.equal(order.length, NODES.filter(n => n.chain === c.id).length, c.id);
    for (const [a, b, kind] of EDGES) if (kind !== 'use' && order.includes(a) && order.includes(b)) assert.ok(order.indexOf(a) < order.indexOf(b), `${a} → ${b}`);
  }
});
