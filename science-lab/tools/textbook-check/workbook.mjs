// 실험노트(워크북)를 만들어 보고 검사한다: node science-lab/tools/textbook-check/workbook.mjs <단원> <저장 폴더> [student,teacher]
// 쪽 수, 넘친 쪽, 칸 안에서 잘린 곳, 못 불러온 그림, 오류, 교재 탐구 가운데 빠진 것, 쓰면 안 되는 말을 알려 주고
// 쪽을 모아 놓은 그림(<단원>-wb-<mode>.png)과 PDF를 남긴다.
import { serveAssets } from '../assets.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const [unit, out = '.', modes = 'student,teacher'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const site = path.resolve(import.meta.dirname, '../../..'), type = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { let f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(site) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const port = await new Promise(ok => server.on('listening', () => ok(server.address().port)));
const { book } = await import(pathToFileURL(path.join(site, 'science-lab/data/textbook', unit + '.js')));
const bookLabs = book.lessons.flatMap(l => l.concept.flatMap(c => c.blocks.filter(b => b.lab).map(b => b.lab.title)));
let missing = [];
try { const { workbook } = await import(pathToFileURL(path.join(site, 'science-lab/data/workbook', unit + '.js'))); const have = workbook.labs.map(l => l.lab); missing = bookLabs.filter(t => !have.includes(t)); }
catch (e) { console.log('워크북 자료를 못 읽음:', e.message.split('\n')[0]); server.close(); process.exit(1); }
if (missing.length) console.log('빠진 탐구:', missing.join(' / '));
const b = await pw.chromium.launch(); let bad = missing.length ? 1 : 0;
for (const mode of modes.split(',')) {
  const p = await b.newPage({ viewport: { width: 1000, height: 1200 } }), errs = []; await serveAssets(p);
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (['error', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 200)); });
  await p.goto(`http://localhost:${port}/science-lab/textbook/workbook.html?unit=${unit}&mode=${mode}`); await p.waitForFunction(() => window.__tb?.ready, null, { timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(500);
  const info = await p.evaluate(() => ({ ...window.__tb, broken: [...document.images].filter(i => !i.complete || !i.naturalWidth).length }));
  // 쪽 안 칸에서 내용이 아래로 넘쳐 잘리거나 쪽 번호 줄과 겹치는 곳
  const cut = await p.evaluate(() => [...document.querySelectorAll('.wb-page:not(.wb-cover)')].map(pg => {
    const body = pg.querySelector('.tb-body'); if (!body) return null; const limit = body.getBoundingClientRect().bottom + 2;
    const hit = [...body.querySelectorAll('p,li,td,th,h3,h4,.wb-learn,.wb-check,.wb-box,.wb-lines.grow,figure,.tb-rail-memo,.tb-rail-tip,.tb-rail-qr,.wb-safe')].find(e => { const r = e.getBoundingClientRect(); return r.height && r.bottom > limit; });
    const squeezed = [...body.querySelectorAll('.wb-box,.wb-graph,.wb-lines.grow')].find(e => e.getBoundingClientRect().height < 36);
    return hit ? `${pg.dataset.no}쪽 넘침「${hit.textContent.trim().slice(0, 16)}」` : squeezed ? `${pg.dataset.no}쪽 쓰는 칸이 좁음` : null;
  }).filter(Boolean).join(' · '));
  const words = await p.evaluate(() => (document.getElementById('tb').innerText.match(/모형 값|모형 그림|가상|모형 자료|예시 자료|예시 값|나만의|실제와 다를 수|undefined|NaN|\[object|\{\{|\*\*/g) || []).join(','));
  const shots = [];
  for (const pg of await p.locator('.tb-page').all()) shots.push((await pg.screenshot()).toString('base64'));
  const sheet = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await sheet.setContent(`<body style="margin:8px;background:#555;display:grid;grid-template-columns:repeat(5,1fr);gap:8px">${shots.map(s => `<img style="width:100%" src="data:image/png;base64,${s}">`).join('')}</body>`);
  await sheet.screenshot({ path: path.join(out, `${unit}-wb-${mode}.png`), fullPage: true }); await sheet.close();
  await p.emulateMedia({ media: 'print' }); await p.pdf({ path: path.join(out, `${unit}-wb-${mode}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (info.over?.length || info.broken || errs.length || words || cut || !info.ready) bad++;
  console.log(mode, JSON.stringify(info), cut || '', errs.slice(0, 5).join(' | '), words ? '쓰면 안 되는 말: ' + words : '');
  await p.close();
}
await b.close(); server.close(); process.exit(bad ? 1 : 0);
