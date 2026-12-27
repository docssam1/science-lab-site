// 새 인쇄 교재 자료 검사: node --test science-lab/textbook/textbook.test.mjs
import { local } from '../tools/assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const dir = new URL('../data/textbook/', import.meta.url);
const units = fs.readdirSync(dir).filter(f => /^s[0-9]+-u[0-9]+\.js$/.test(f)).map(f => f.slice(0, -3)); // 초등. 중등(m…)은 middle.test.mjs
for (const id of units) {
  const { book } = await import(new URL(id + '.js', dir));
  const { FIG } = await import(new URL(id + '.figures.js', dir));
  const checks = book.lessons.flatMap(L => L.check.flatMap(p => p.items));
  const essays = book.lessons.flatMap(L => [...L.essay.flatMap(p => p.items), ...L.steam.items]);
  const text = JSON.stringify(book);
  test(`${id} 성취기준이 있고 모든 문항에 정답·해설이 있다`, () => {
    assert.ok(book.standards.length >= 2);
    for (const it of checks) { assert.ok(it.a !== undefined && it.a !== '', it.q); assert.ok(it.why, it.q); }
    for (const it of essays) { assert.ok(it.a || it.parts?.every(p => p[2]), it.q); assert.ok(it.rubric?.length, it.q); }
  });
  test(`${id} 객관식은 보기 5개, 정답 자리가 한쪽에 몰리지 않는다`, () => {
    const c = checks.filter(i => i.choices), n = [0, 0, 0, 0, 0];
    for (const it of c) { assert.equal(it.choices.length, 5, it.q); assert.equal(new Set(it.choices).size, 5, it.q); (Array.isArray(it.a) ? it.a : [it.a]).forEach(a => { assert.ok(a >= 0 && a < 5); n[a]++; }); }
    assert.ok(n.filter(Boolean).length >= 4, '정답 자리 ' + n); assert.ok(Math.max(...n) <= Math.ceil(c.length * 0.45), '정답 자리 ' + n);
  });
  test(`${id} 보기 기호는 보기 수 안에 있다`, () => {
    for (const it of checks.filter(i => i.bogi)) for (const ch of it.a.match(/[㉠-㉤]/g)) assert.ok('㉠㉡㉢㉣㉤'.indexOf(ch) < it.bogi.length, it.q);
  });
  test(`${id} 쓰인 그림이 모두 있다`, () => {
    const used = [...text.matchAll(/"(?:fig|figBelow)":"(\w+)"/g)].map(m => m[1]);
    for (const f of used) { assert.ok(FIG[f], f); assert.match(FIG[f](), /^<svg[\s\S]+<\/svg>$/); assert.doesNotMatch(FIG[f](), /NaN|undefined/, f); }
  });
  test(`${id} 사진 파일이 있고 다른 책 이름이 없다`, () => {
    assert.ok(fs.existsSync(local(book.photo.src, new URL('../v2/', import.meta.url))));
    assert.doesNotMatch(text, /안쌤|줄기과학|오투|한끝|우공비/);
    assert.doesNotMatch(text + Object.values(FIG).map(f => f()).join(''), /모형 값|모형 그림|가상|나만의|실제와 다를 수/, '만든 사람의 말이 교재에 들어 있다');
  });
}
