// 독쌤의 과학사전 낱말 검사. 실행: node --test data/path/words.test.mjs
import { local } from '../../tools/assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { UNITS, RAW_WORDS } from './index.gen.js';
import { STRANDS, MATH, PLANNED, HIGH } from './strands.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const files = ['words-a.js', 'words-b.js'].filter(f => existsSync(new URL(f, import.meta.url)));
const words = [];
for (const f of files) {
  const { WORDS } = await import(new URL(f, import.meta.url));
  words.push(...WORDS.map(w => ({ ...w, file: f })));
}

const ids = x => new Set(Array.isArray(x) ? x.map(v => v.id) : Object.keys(x));
const strandIds = ids(STRANDS);
const mathIds = ids(MATH);
const unitIds = new Set([...Object.values(UNITS).map(u => u.id), ...Object.keys(PLANNED), ...HIGH.map(h => h.unit)]);
const known = new Set([...words.map(w => w.w), ...RAW_WORDS.map(w => w.w)]);

// 합성어라 표제어를 피할 수 없는 낱말만 적는다.
const SELF_OK = new Set(['태양']); // 태양: 「태양계」

const EMOJI = /\p{Extended_Pictographic}/u;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// 한 글자 낱말(힘, 열, 일, 상 …)은 다른 낱말 속 글자와 겹치므로 홀로 쓴 때만 본다.
const usesSelf = w => w.w.length > 1 ? w.easy.includes(w.w)
  : new RegExp(`(^|[\\s「(])${esc(w.w)}(이란|란|은|는|이|가|을|를|의|에|로|도)?(?=[\\s,.」)]|$)`).test(w.easy);

const bad = list => assert.deepEqual(list, [], '\n' + list.join('\n'));
const each = fn => words.flatMap(w => fn(w).map(m => `${w.file} 「${w.w}」 ${m}`));

test('낱말이 겹치지 않는다', () => {
  const seen = new Map();
  bad(each(w => {
    if (seen.has(w.w)) return [`이미 ${seen.get(w.w)}에 있음`];
    seen.set(w.w, w.file);
    return [];
  }));
});

test('꼭 있어야 하는 칸이 채워져 있다', () => {
  bad(each(w => [
    ...['w', 'en', 's', 'lv', 'easy', 'ex'].filter(k => !w[k]).map(k => `${k} 없음`),
    ...(['초', '중', '고', '대회'].includes(w.lv) ? [] : [`lv ${w.lv}`]),
    ...(w.lv === '중' || w.lv === '고' ? (w.mid ? [] : ['mid 없음']) : []),
    ...(w.mix && (w.mix.length > 2 || w.mix.some(m => m.length !== 2)) ? ['mix 꼴'] : []),
    ...(w.u?.length ? [] : ['u 없음']),
  ]));
});

test('s, u, math 값이 실제로 있다', () => {
  bad(each(w => [
    ...(strandIds.has(w.s) ? [] : [`s ${w.s}`]),
    ...(w.u ?? []).filter(u => !unitIds.has(u)).map(u => `u ${u}`),
    ...(w.math ?? []).filter(m => !mathIds.has(m)).map(m => `math ${m}`),
  ]));
});

test('pic 파일이 있다', () => {
  bad(each(w => w.pic && !existsSync(local(w.pic, new URL('../../', import.meta.url))) ? [w.pic] : []));
});

test('near의 낱말이 사전이나 원고 낱말에 있다', () => {
  bad(each(w => (w.near ?? []).filter(n => !known.has(n) || n === w.w).map(n => `near ${n}`)));
});

test('쉬운 뜻에 표제어를 되풀이하지 않는다', () => {
  bad(each(w => !SELF_OK.has(w.w) && usesSelf(w) ? [w.easy] : []));
});

test('쉬운 뜻은 「요.」로 끝난다', () => {
  bad(each(w => w.easy.endsWith('요.') ? [] : [w.easy]));
});

test('금지어와 이모지가 없다', () => {
  bad(each(w => {
    const text = [w.easy, w.mid, w.ex, w.say, ...(w.mix ?? []).map(m => m[1])].filter(Boolean).join(' ');
    return [/모형 값/.exec(text)?.[0], /가상/.exec(text)?.[0], EMOJI.exec(text)?.[0]].filter(Boolean);
  }));
});
