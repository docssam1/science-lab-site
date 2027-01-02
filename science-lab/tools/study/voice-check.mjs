// 독쌤 대사 검사: node science-lab/tools/study/voice-check.mjs [단원 …]   (단원을 안 쓰면 42단원 모두)
// 빠진 자리 · 남는 줄 · 소리 내어 읽지 못하는 글자(영문·숫자·기호) · 말투 · 길이를 본다. 마지막 줄에 「실패 N」.
import fs from 'node:fs';
import { slots, key, voiceFile, UNITS } from './voice-lib.mjs';
const units = process.argv.slice(2).length ? process.argv.slice(2) : UNITS;
let fail = 0, total = 0;
const bad = (u, m) => { fail += 1; console.log(`✗ ${u}: ${m}`); };
const OK_CHARS = /^[가-힣 .,?!]+$/;
const ENDING = /(요|죠|까요)[.?!]$/;
for (const u of units) {
  const f = voiceFile(u);
  if (!fs.existsSync(f)) { bad(u, '대사 파일이 없음'); continue; }
  let j; try { j = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { bad(u, `JSON 오류 ${e.message}`); continue; }
  const s = await slots(u), k = key(u), lines = j.lines || [], ids = new Set();
  for (const l of lines) {
    total += 1;
    if (ids.has(l.id)) bad(u, `id 겹침 ${l.id}`); ids.add(l.id);
    if (!l.id.startsWith(`sm-${k}-`)) bad(u, `id 앞머리가 다름 ${l.id}`);
    const t = l.text || '';
    if (!OK_CHARS.test(t)) bad(u, `${l.id} 읽지 못하는 글자: ${[...new Set(t.replace(/[가-힣 .,?!]/g, ''))].join(' ')}`);
    if (!ENDING.test(t)) bad(u, `${l.id} 끝 말투(~요.)가 아님: …${t.slice(-8)}`);
    if (t.length < 8 || t.length > 95) bad(u, `${l.id} 길이 ${t.length}자 (8~95자)`);
    if (/  /.test(t)) bad(u, `${l.id} 빈칸이 두 번`);
  }
  for (const L of s.lessons) if (!ids.has(`sm-${k}-c${L.no}`)) bad(u, `차시 ${L.no} 시작 대사 없음 (sm-${k}-c${L.no})`);
  for (const n of s.labs) if (!ids.has(`sm-${k}-lab${n}`)) bad(u, `실험 ${n} 대사 없음 (sm-${k}-lab${n})`);
  for (const l of lines) {
    const m = l.id.match(/-(c|lab|t)(\d+)$/);
    if (!m) { bad(u, `모르는 id ${l.id}`); continue; }
    if (m[1] === 'c' && !s.lessons.some((L) => String(L.no) === m[2])) bad(u, `없는 차시의 대사 ${l.id}`);
    if (m[1] === 'lab' && !s.labs.includes(+m[2])) bad(u, `3D 실험이 없는 탐구의 대사 ${l.id}`);
    if (m[1] === 't' && !s.tips.includes(l.for)) bad(u, `${l.id} 의 for 가 교재 글과 다름`);
    if (m[1] !== 't' && l.for) bad(u, `${l.id} 에 for 가 있음`);
  }
  const have = new Set(lines.filter((l) => l.for).map((l) => l.for));
  for (const t of s.tips) if (!have.has(t)) bad(u, `독쌤 한마디 대사 없음: ${t.slice(0, 30)}`);
}
console.log(`단원 ${units.length} · 대사 ${total}줄 · 실패 ${fail}`);
process.exit(fail ? 1 : 0);
