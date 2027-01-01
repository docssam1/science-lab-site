import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PLAN } from './labs/plan.js';
import { buildSlides, inquiries, answerKind, checkShort, checkChoice, summarize } from './slides.js';

const DIR = new URL('../data/textbook/', import.meta.url);
const UNITS = fs.readdirSync(DIR).filter((f) => /^(m\d\d|h\d|phy|chem|bio|earth)-u\d\d\.js$/.test(f)).map((f) => f.slice(0, -3));
const load = async (u) => (await import(new URL(`${u}.js`, DIR))).book;

test('중등·고1·고2 단원이 모두 스스로 공부 차례로 바뀐다', async () => {
  assert.equal(UNITS.length, 42);
  for (const u of UNITS) {
    const book = await load(u), { FIG } = await import(new URL(`${u}.figures.js`, DIR));
    for (const L of book.lessons) {
      const slides = buildSlides(book, L.no);
      assert.ok(slides.length > 10, `${u} ${L.no} 장이 너무 적다`);
      assert.ok(slides.some((s) => s.kind === 'read') && slides.some((s) => s.kind === 'result'), `${u} ${L.no}`);
      for (const s of slides) {
        if (s.kind === 'read') assert.ok(s.blocks.length, `${u} ${L.no} 빈 읽기 장`);
        if (s.kind !== 'q') continue;
        const it = s.item, k = answerKind(it);
        assert.ok(it.q && it.a != null, `${u} ${L.no} 물음·답`);
        if (k === 'choice') assert.ok(it.choices[it.a] != null, `${u} ${L.no} 정답 번호`);
        if (k === 'multi') assert.ok(it.a.every((i) => it.choices[i] != null), `${u} ${L.no} 정답 번호`);
        if (k === 'short') { const a = [].concat(it.a); assert.ok(a.every((v) => checkShort(v, v)), `${u} ${L.no} 답을 그대로 써도 맞아야 한다: ${it.q}`);
        }
        if (it.fig) assert.ok(FIG[[].concat(it.fig)[0]], `${u} ${L.no} 그림 없음 ${it.fig}`);
      }
    }
  }
});

test('채점 규칙', () => {
  assert.ok(checkShort('반대', ' 반대 ')); assert.ok(checkShort('오른', '오른쪽')); assert.ok(checkShort('1.2 N', '1.2')); assert.ok(checkShort('15 cm', '15cm'));
  assert.ok(!checkShort('반대', '')); assert.ok(!checkShort('4', '3')); assert.ok(!checkShort('5 N', '5 cm 2'));
  assert.ok(checkChoice({ a: [0, 2] }, [2, 0])); assert.ok(!checkChoice({ a: [0, 2] }, [0])); assert.ok(checkChoice({ a: 1 }, 1));
  assert.equal(answerKind({ a: '○', q: '' }), 'ox'); assert.equal(answerKind({ choices: ['가'], a: [0] }), 'multi'); assert.equal(answerKind({ q: '', a: '짧은 답' }), 'short'); assert.equal(answerKind({ q: '', a: '답', rubric: ['x'] }), 'essay');
});

test('마무리는 유형별로 모은다', () => {
  const book = { topics: [{ id: 'T1', name: '힘' }, { id: 'T2', name: '부력' }] };
  const slides = [{ scored: true, item: { ix: ['T1'] } }, { scored: true, item: { ix: ['T2'] } }, { scored: true, item: { ix: ['T2'] } }, { item: {} }];
  const r = summarize(book, slides, { 0: true, 1: false });
  assert.equal(r.total, 3); assert.equal(r.done, 2); assert.equal(r.right, 1); assert.deepEqual(r.weak.map((x) => x.name), ['부력']);
});

test('3D 실험은 교재 탐구 표의 값을 그대로 적는다', async () => {
  const LABDIR = new URL('./labs/', import.meta.url);
  const files = fs.readdirSync(LABDIR);
  const registries = files.filter((f) => UNITS.includes(f.slice(0, -3)));
  assert.ok(registries.length >= 1);
  for (const f of registries) {
    const u = f.slice(0, -3), book = await load(u), list = inquiries(book);
    const { LABS } = await import(new URL(f, LABDIR));
    // 실험 파일은 빠짐없이 등록한다
    assert.deepEqual(files.filter((x) => new RegExp(`^${u}-\\d+\\.js$`).test(x)).map((x) => Number(x.slice(u.length + 1, -3))).sort((a, b) => a - b), Object.keys(LABS).map(Number).sort((a, b) => a - b), `${u} 등록`);
    for (const k of Object.keys(LABS)) {
      assert.ok((PLAN[u] || []).includes(Number(k)), `${u} 탐구 ${k}는 계획(plan.js)에 없다`);
      const x = list.find((i) => i.k === Number(k)); assert.ok(x, `${u} 탐구 ${k}`);
      const Q = x.Q, mod = await LABS[k](), spec = mod.spec(Q);
      assert.equal(typeof mod.mount, 'function');
      const cells = new Set(Q.table.rows.flat().concat(Q.table.head).map((c) => String(c).trim()));
      assert.ok(spec.autoList.length >= 2, `${u} ${k} 조건이 둘 이상`);
      for (const want of spec.autoList) {
        const st = { ...spec.initial, ...want }, row = spec.row(st);
        assert.equal(row.cells.length, spec.columns.length, `${u} ${k} 칸 수`);
        const free = new Set(spec.freeCells || []);   // 조건 이름처럼 표에 없는 글을 쓰는 칸 번호
        row.cells.forEach((c, i) => assert.ok(free.has(i) || cells.has(String(c).trim()) || cells.has(String(Number(c))), `${u} 탐구 ${k}: 교재 표에 없는 값 「${c}」`));
        assert.ok(spec.duration(st) > 0 && spec.duration(st) <= 12, `${u} ${k} 실행 시간`);
        for (const key of Object.keys(want)) assert.ok(spec.controls.some((c) => c.key === key && c.options.some(([v]) => v === want[key])), `${u} ${k} 없는 조건 ${key}`);
        const read = spec.read(st); spec.readouts.forEach(([r]) => assert.ok(read[r] != null && read[r] !== '', `${u} ${k} 읽는 값 ${r}`));
        for (const t of ['ready', 'running', 'done']) assert.ok(/요[.?!]?$|요\. |까요\?/.test(spec.tips[t](st)), `${u} ${k} 안내 말은 「~해요」`);
      }
      assert.equal(new Set(spec.autoList.map((w) => spec.row({ ...spec.initial, ...w }).id)).size, spec.autoList.length, `${u} ${k} 줄 id`);
      assert.ok(spec.aria && spec.autoEnd && spec.scene?.view && typeof spec.scene.build === 'function');
      assert.ok(spec.scene.view.frame, `${u} ${k} frame을 준다`);
    }
  }
});

test('계획한 실험은 표가 있는 탐구다', async () => {
  let n = 0;
  for (const [u, ks] of Object.entries(PLAN)) {
    const list = inquiries(await load(u));
    for (const k of ks) { const x = list.find((i) => i.k === k); assert.ok(x?.Q.table, `${u} ${k}`); n++; }
  }
  assert.equal(n, 93);
});
