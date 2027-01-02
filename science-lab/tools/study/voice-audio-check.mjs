// 독쌤 녹음이 있는지 본다: node science-lab/tools/study/voice-audio-check.mjs          (공통 + 42단원)
//   --list  대사 줄 [{ id, text }] 을 JSON으로 찍는다(녹음 만들 때 쓴다)
// 파일 이름 = <id>-<sha1("<목소리>|<글>") 앞 10자>.mp3 (v2/clone-voice.js와 같은 규칙). 마지막 줄 「없는 녹음 N줄」.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT, UNITS, voiceFile } from './voice-lib.mjs';

const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'audio/docssam/manifest.json'), 'utf8'));
const files = new Set(man.files);
const voices = Array.isArray(man.voices) ? man.voices : [man.voice];
const has = (l) => voices.some((v) => files.has(`${l.id}-${crypto.createHash('sha1').update(`${v}|${l.text}`).digest('hex').slice(0, 10)}.mp3`));

const groups = ['study-common', ...UNITS].map((name) => {
  const f = voiceFile(name);
  if (!fs.existsSync(f)) return { name, lines: null };
  return { name, lines: JSON.parse(fs.readFileSync(f, 'utf8')).lines.map(({ id, text }) => ({ id, text })) };
});

if (process.argv.includes('--list')) {
  console.log(JSON.stringify(groups.flatMap((g) => g.lines || []), null, 1));
} else {
  let missing = 0, noFile = 0;
  for (const g of groups) {
    if (!g.lines) { noFile += 1; console.log(`${g.name}: 대사 파일 없음`); continue; }
    const none = g.lines.filter((l) => !has(l));
    missing += none.length;
    console.log(`${g.name}: 있음 ${g.lines.length - none.length} / 없음 ${none.length}${none.length ? ` → ${none.map((l) => l.id).join(' ')}` : ''}`);
  }
  if (noFile) console.log(`대사 파일이 없는 단원 ${noFile}`);
  console.log(`없는 녹음 ${missing}줄`);
  process.exitCode = missing || noFile ? 1 : 0;
}
