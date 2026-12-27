// 교재 단원을 A4 PDF로 만들고 함께 검사한다: node science-lab/tools/textbook-check/pdf.mjs <단원> <저장 폴더> [student,teacher,answers]
// 문항 쪽은 단마다 실제로 쓴 높이도 재어, 두 단 평균이 78%에 못 미치는 쪽을 「빈 곳이 많은 쪽」으로 알려 준다.
// 칸 밖으로 넘친 표, 넘친 쪽(over)·못 불러온 그림(broken)·오류·쪽마다 찬 정도(fill, %)·쓰면 안 되는 말·그림 속 작은 글자(6.5pt 아래)를 알려 준다.
import { serveAssets } from '../assets.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const [unit, out = '.', modes = 'student,teacher,answers'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const site = path.resolve(import.meta.dirname, '../../..'), type = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { let f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(site) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const port = await new Promise(ok => server.on('listening', () => ok(server.address().port)));
const b = await pw.chromium.launch(); let bad = 0;
await Promise.all(modes.split(',').map(async mode => {
  const p = await b.newPage({ viewport: { width: 1000, height: 900 } }), errs = []; await serveAssets(p);
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (['error', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 200)); });
  await p.goto(`http://localhost:${port}/science-lab/textbook/?unit=${unit}&mode=${mode}`); await p.waitForFunction(() => window.__tb?.ready, null, { timeout: 60000 }).catch(() => {});
  const info = await p.evaluate(() => ({ ...window.__tb, broken: [...document.images].filter(i => !i.complete || !i.naturalWidth).length, fill: [...document.querySelectorAll('.tb-page')].map(pg => { const b = pg.querySelector('.tb-body'), r = b.getBoundingClientRect(); let max = 0; const skip = ['tb-concept-grid', 'tb-main', 'tb-qcols', 'tb-acols', 'tb-acol', 'tb-open']; b.querySelectorAll('*').forEach(e => { const q = e.getBoundingClientRect(); if (q.height && q.bottom > max && !e.closest('.tb-rail') && !skip.some(c => e.classList.contains(c))) max = q.bottom; }); return pg.dataset.no + ':' + Math.round(100 * (max - r.top) / r.height); }).join(' ') }));
  const small = await p.evaluate(() => { const z = parseFloat(getComputedStyle(document.getElementById('tb')).zoom) || 1, out = {}; for (const t of document.querySelectorAll('.tb-page svg text')) { if (!t.textContent.trim()) continue; const m = t.getScreenCTM(); if (!m) continue; const pt = parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b) / z * 0.75; if (pt >= 6.45) continue; const n = t.closest('.tb-page').dataset.no; (out[n] ??= [9, t.textContent.trim().slice(0, 12)]); if (pt < out[n][0]) out[n] = [+pt.toFixed(1), t.textContent.trim().slice(0, 12)]; } return Object.entries(out).map(([n, [k, w]]) => `${n}쪽 ${k}pt「${w}」`).join(' · '); });
  const loose = await p.evaluate(() => [...document.querySelectorAll('.tb-page')].map(pg => { const cols = [...pg.querySelectorAll('.md-col')]; if (!cols.length) return null; const h = pg.querySelector('.md-flow').getBoundingClientRect().height, use = cols.map(c => { let sum = 0; for (const k of c.children) sum += k.getBoundingClientRect().height; return Math.min(1, sum / h); }); const v = Math.round(100 * use.reduce((a, x) => a + x, 0) / cols.length); return v < 78 ? `${pg.dataset.no}쪽 ${v}%(${use.map(x => Math.round(100 * x)).join('·')})` : null; }).filter(Boolean).join(' · '));
  const wide = await p.evaluate(() => [...document.querySelectorAll('.tb-page table')].filter(t => t.getBoundingClientRect().right > t.parentElement.getBoundingClientRect().right + 1).map(t => `${t.closest('.tb-page').dataset.no}쪽「${t.textContent.trim().slice(0, 14)}」`).join(' · '));
  await p.emulateMedia({ media: 'print' }); const file = path.join(out, `${unit}-${mode}.pdf`); await p.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
  let words = ''; try { words = (execFileSync('pdftotext', [file, '-'], { maxBuffer: 1e8 }).toString().match(/모형 값|모형 그림|가상|모형 자료|예시 자료|예시 값|나만의|실제와 다를 수|undefined|NaN|\{\{|\*\*/g) || []).join(','); } catch {}
  if (info.over?.length || info.broken || errs.length || words || !info.ready) bad++;
  if (small && mode !== 'answers') console.log(mode, '작은 글자(6.5pt 아래):', small);
  if (wide) console.log(mode, '칸 밖으로 넘친 표:', wide);
  if (loose && mode === 'student') console.log(mode, '빈 곳이 많은 쪽:', loose);
  console.log(mode, JSON.stringify(info), errs.slice(0, 6), words ? '쓰면 안 되는 말: ' + words : '');
}));
await b.close(); server.close(); process.exit(bad ? 1 : 0);
