// 교재 원고(data/textbook/*.js)에서 계통 화면이 쓰는 단원 목록과 낱말을 뽑는다: node science-lab/tools/path/build.mjs [--check]
// 결과 data/path/index.gen.js — 손으로 고치지 않는다. 원고가 읽히지 않는 단원(만드는 중)은 건너뛰고 이름을 알려 준다.
import { ASSET_DIR } from '../assets.mjs';
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const root = path.resolve(import.meta.dirname, '../..'), dir = path.join(root, 'data/textbook'), out = path.join(root, 'data/path/index.gen.js');
const plain = s => String(s ?? '').replace(/\{\{(.+?)\}\}/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(/==(.+?)==/g, '$1').replace(/\[\[(.+?)\/(.+?)\]\]/g, '$1/$2').replace(/_\{(.+?)\}/g, '$1').replace(/\^\{(.+?)\}/g, '$1').replace(/\s+/g, ' ').trim();
// 중학교·고등학교 단원은 그림과 문항 검토까지 끝난 것만 연다(나머지는 화면에 「준비 중」으로 나온다). 단원을 마치면 여기에 더하고 다시 돌린다.
const DONE = new Set(['m11-u01', 'm11-u02', 'm11-u03', 'm11-u04', 'm12-u01', 'm12-u02', 'm12-u03', 'm21-u01', 'm21-u02', 'm21-u03', 'm21-u04', 'm22-u01', 'm22-u02', 'm22-u03', 'm22-u04', 'm31-u01', 'm31-u03', 'm31-u04', 'm31-u02', 'm32-u01', 'm32-u04', 'h1-u01', 'm32-u02', 'm32-u03', 'h1-u02', 'h1-u03', 'h2-u03', 'h2-u02', 's31-u02', 's31-u04', 's32-u04', 's41-u03', 's51-u04', 's52-u03', 's61-u04', 'h2-u01', 's41-u01', 'phy-u01', 'phy-u02', 'phy-u03', 'chem-u01', 'chem-u02', 'chem-u03', 'chem-u04', 'bio-u01', 'bio-u02', 'bio-u03', 'earth-u01', 'earth-u02', 'earth-u03']);
const units = [], words = [], skipped = [];
for (const f of fs.readdirSync(dir).filter(f => /^([smh]\d\d?|phy|chem|bio|earth)-u\d\d\.js$/.test(f)).sort()) {
  const id = f.slice(0, -3); let b;
  try { ({ book: b } = await import(pathToFileURL(path.join(dir, f)))); } catch (e) { skipped.push(id); continue; }
  if (!b?.title || !b.lessons?.length) { skipped.push(id); continue; }
  const lessons = b.lessons.map(l => ({ no: l.no, title: plain(l.title), heads: (l.concept || []).flatMap(c => (c.blocks || []).filter(x => x.h).map(x => plain(x.h))), inquiry: [].concat(l.inquiry || []).map(q => plain(q.title)).filter(Boolean) }));
  const cover = b.photo?.src?.replace(/^(\.\.\/)+/, '') || '';
  const art = path.join(ASSET_DIR, 'textbook', id), pics = fs.existsSync(art) ? fs.readdirSync(art).filter(x => /\.(webp|jpg)$/.test(x)).length : 0;
  units.push({ id, sem: b.sem, no: b.no, title: plain(b.title), domain: b.domain, stage: b.stage || 'elementary', question: plain(b.question), cover, ready: pics > 0 && (/^s/.test(id) || DONE.has(id)), topics: (b.topics || []).map(t => t.name), before: (b.links?.before || []).map(plain), after: (b.links?.after || []).map(plain), lessons });
  const push = (r, lesson) => { if (r?.word && r.mean) words.push({ w: plain(r.word), h: r.hanja ? plain(r.hanja) : '', m: plain(r.mean), u: id, l: lesson }); };
  for (const l of b.lessons) for (const c of l.concept || []) (c.rail || []).forEach(r => push(r, l.no));
  const reads = [b.steam, ...b.lessons.map(l => l.steam)].filter(Boolean);
  for (const s of reads) (s.words || []).forEach(r => push(Array.isArray(r) ? { word: r[0], hanja: r[1], mean: r[2] } : r, ''));
}
const text = `// 자동으로 만든 파일이다. 고치려면 node science-lab/tools/path/build.mjs\nexport const UNITS = ${JSON.stringify(units, null, 1)};\n\nexport const RAW_WORDS = ${JSON.stringify(words).replace(/\},\{/g, '},\n{')};\n`;
if (process.argv.includes('--check')) { const same = fs.existsSync(out) && fs.readFileSync(out, 'utf8') === text; console.log(same ? '최신이에요' : '낡았어요 — build.mjs를 다시 돌리세요'); process.exit(same ? 0 : 1); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, text);
console.log(`단원 ${units.length} · 낱말 ${words.length}(서로 다른 낱말 ${new Set(words.map(x => x.w)).size}) · ${(text.length / 1024).toFixed(0)} KB${skipped.length ? ` · 건너뜀 ${skipped.join(' ')}` : ''}`);
