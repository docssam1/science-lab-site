// node --test data/path/math-steps.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { MATH } from './strands.js';
import { STEPS } from './math-steps.js';

const filled = v => Array.isArray(v) ? v.length > 0 && v.every(filled)
  : v && typeof v === 'object' ? Object.values(v).every(filled)
  : typeof v === 'string' && v.trim() !== '';

test('MATH 의 모든 주제가 있고 남는 것이 없다', () => {
  assert.deepEqual(Object.keys(STEPS).sort(), MATH.map(m => m.id).sort());
});

test('칸이 모두 차 있고 확인 문제가 넷이다', () => {
  for (const [id, s] of Object.entries(STEPS)) {
    for (const k of ['title', 'why', 'how', 'eg', 'science', 'check']) assert.ok(filled(s[k]), `${id}.${k}`);
    assert.ok(s.how.length >= 2 && s.how.length <= 4, `${id} how 는 2~4줄`);
    assert.ok(filled(s.eg.q) && filled(s.eg.a), `${id}.eg`);
    assert.equal(s.check.length, 4, `${id} check`);
    for (const c of s.check) for (const k of ['q', 'a', 'how']) assert.ok(filled(c[k]), `${id} check.${k}`);
  }
});

test('답이 물음에 그대로 적혀 있지 않다', () => {
  const flat = t => t.replace(/\s/g, '');
  const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // 물음에 이미 있는 값이 곧 배울 내용인 문제(맞꼭지각, 동위각, 45° 직각삼각형)
  const sameValue = new Set(['geometry:0', 'geometry:3', 'trig:1']);
  for (const [id, s] of Object.entries(STEPS)) s.check.forEach((c, i) => {
    if (sameValue.has(`${id}:${i}`)) return;
    const re = new RegExp(`(?<![0-9.−])${esc(flat(c.a))}(?![0-9.])`);
    assert.ok(!re.test(flat(c.q)), `${id} ${i + 1}: ${c.a}`);
  });
});

test('초등 주제에는 음수와 문자식이 없다', () => {
  for (const m of MATH.filter(m => m.grade.startsWith('초'))) {
    const s = STEPS[m.id];
    const text = JSON.stringify(s);
    assert.ok(!/[(=]\s*−\d|(?<![a-z])[xy](?![a-z])/.test(text), m.id);
  }
});

test('분수와 위첨자 표시의 짝이 맞는다', () => {
  const text = JSON.stringify(STEPS);
  assert.equal((text.match(/\[\[/g) || []).length, (text.match(/\[\[[^\[\]\/]+\/[^\[\]\/]+\]\]/g) || []).length);
  assert.equal((text.match(/[\^_]\{/g) || []).length, (text.match(/[\^_]\{[^{}]+\}/g) || []).length);
});

test('sem 은 학기 꼴이고 학년과 맞으며 차례를 거스르지 않는다', () => {
  const key = s => ({ 초: 0, 중: 6, 고: 9 })[s[0]] * 2 + Number(s[1]) * 2 + Number(s[3]);
  for (const m of MATH) {
    assert.match(m.sem, /^(초[3-6]|중[1-3]|고[123])-[12]$/, m.id);
    assert.ok(m.grade === '고등' ? m.sem[0] === '고' : m.sem.startsWith(m.grade), `${m.id} ${m.grade} ${m.sem}`);
  }
  const ordered = [...MATH].sort((a, b) => a.order - b.order);
  ordered.slice(1).forEach((m, i) => assert.ok(key(ordered[i].sem) <= key(m.sem), m.id));
});
