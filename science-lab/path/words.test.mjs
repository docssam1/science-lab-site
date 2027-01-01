// node --test path/words.test.mjs
import { local } from '../tools/assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { choseong, initialOf, mergeWords, searchWords, filterWords, findWord, sortWords, loadWords, unitInfo, unitOrder } from './words.js';

const MAJOR = [{ w: '밀도', h: '密度', en: 'density', s: 'chem', lv: '중', easy: '같은 크기로 잘랐을 때 얼마나 무거운지를 나타낸 값이에요.', mid: '질량을 부피로 나눈 값.', u: ['m21-u01'], math: ['ratio'] }];
const RAW = [
  { w: '밀도', h: '密度', m: '물질의 빽빽한 정도', u: 'm21-u01', l: '02' },
  { w: '밀도', h: '', m: '물질의 빽빽한 정도', u: 's52-u01', l: '01' },
  { w: '제도', h: '諸島', m: '여러 섬', u: 'm21-u02', l: '01' },
  { w: '제도', h: '制度', m: '정해 놓은 규칙', u: 'm11-u01', l: '02' },
  { w: '힘', h: '力', m: '모양이나 운동을 바꾸는 것', u: 'm12-u01', l: '01' },
  { w: '힘', h: '', m: '밀거나 당기는 것', u: 's31-u01', l: '01' },
  { w: '절벽', h: '絶壁', m: '낭떠러지', u: 's32-u02', l: '01' },
  { w: '절벽', h: '絕壁', m: '낭떠러지', u: 's41-u03', l: '01' },
  { w: 'DNA', h: '', m: '유전 물질', u: 'm22-u02', l: '' },
];
const list = mergeWords(MAJOR, RAW);

test('낱말마다 하나, 중요 낱말이 먼저이고 원고 뜻은 따로 남는다', () => {
  const e = findWord(list, '밀도');
  assert.equal(list.filter(x => x.w === '밀도').length, 1);
  assert.equal(e.major, true);
  assert.match(e.easy, /무거운지/);
  assert.deepEqual(e.u, ['s52-u01', 'm21-u01']);
  assert.deepEqual(e.local.map(x => x.m), ['물질의 빽빽한 정도']);
  assert.ok(e.strands.includes('chem'));
});
test('한자가 다르면 다른 낱말, 한자가 없거나 글자 모양만 다르면 같은 낱말', () => {
  assert.deepEqual(list.filter(x => x.w === '제도').map(x => x.h).sort(), ['制度', '諸島']);
  assert.ok(findWord(list, '제도', '諸島').easy === '여러 섬' && findWord(list, '제도', '諸島').hom);
  assert.equal(list.filter(x => x.w === '힘').length, 1);
  assert.equal(findWord(list, '힘').easy, '밀거나 당기는 것');
  assert.deepEqual(findWord(list, '힘').local.map(x => x.u), ['m12-u01']);
  assert.equal(list.filter(x => x.w === '절벽').length, 1);
});
test('초성·한자·영어 찾기', () => {
  assert.equal(choseong('밀도'), 'ㅁㄷ');
  assert.deepEqual(searchWords(list, 'ㅁㄷ').map(x => x.w), ['밀도']);
  assert.deepEqual(searchWords(list, '密').map(x => x.w), ['밀도']);
  assert.deepEqual(searchWords(list, 'Dens').map(x => x.w), ['밀도']);
  assert.equal(searchWords(list, 'dna')[0].w, 'DNA');
  assert.equal(searchWords(list, '없는말').length, 0);
});
test('줄기·단원·초중등·첫소리 거르기', () => {
  assert.ok(filterWords(list, { unit: 's31-u01' }).every(x => x.u.includes('s31-u01')));
  assert.ok(filterWords(list, { strand: 'phy' }).some(x => x.w === '힘'));
  assert.ok(!filterWords(list, { strand: 'phy' }).some(x => x.w === '밀도'));
  assert.ok(filterWords(list, { level: '초' }).some(x => x.w === '밀도'), '초등 단원에도 나오면 초등');
  assert.ok(!filterWords(list, { level: '초' }).some(x => x.w === '제도'));
  assert.deepEqual([...new Set(filterWords(list, { cho: 'ㅈ' }).map(x => x.w))].sort(), ['절벽', '제도']);
});
test('가나다 차례, 영문은 뒤', () => {
  assert.equal(list.at(-1).w, 'DNA');
  assert.equal(initialOf('DNA'), 'A');
  assert.equal(initialOf('빠르기'), 'ㅂ');
  assert.deepEqual(sortWords([{ w: '하' }, { w: '가' }, { w: '나' }]).map(x => x.w), ['가', '나', '하']);
});
test('단원 차례와 이름', () => {
  assert.ok(unitOrder('s62-u04') < unitOrder('m11-u01') && unitOrder('m32-u01') < unitOrder('h1-u01'));
  assert.equal(unitInfo('s52-u01').label, '초5');
  assert.equal(unitInfo('m21-u01').label, '중2');
  assert.equal(unitInfo('phy-u01').label, '고2');
  assert.ok(unitOrder('h2-u03') < unitOrder('phy-u01'));
});
test('실제 자료: 빈 뜻 없음, 열쇠 겹침 없음, 함께 볼 낱말·그림 확인', async () => {
  const all = await loadWords();
  assert.ok(all.length > 800);
  assert.equal(new Set(all.map(e => e.key)).size, all.length);
  assert.ok(all.every(e => e.easy && e.u.every(id => unitInfo(id))), '뜻과 단원');
  const names = new Set(all.map(e => e.w));
  const major = all.filter(e => e.major);
  const missing = major.flatMap(e => e.near.filter(n => !names.has(n)).map(n => `${e.w}→${n}`));
  if (missing.length) console.log('# 사전에 없는 함께 볼 낱말', missing.length, missing.slice(0, 10).join(' '));
  const noPic = major.filter(e => e.pic && !fs.existsSync(local(e.pic, new URL('../', import.meta.url)))).map(e => `${e.w}:${e.pic}`);
  if (noPic.length) console.log('# 없는 그림', noPic.join(' '));
  console.log(`# 낱말 ${all.length} (중요 ${major.length}, 그림 ${major.filter(e => e.pic).length})`);
});
