// 교재 만들기의 예상 쪽수표를 잰다: node tools/path/pages.mjs [단원 …]  → data/path/pages.gen.js
// 단원마다 학생용·교사용 지면의 (쪽 종류, 차시)와 정답 쪽수를 적는다. 만들고 있어 열리지 않는 단원은 건너뛴다.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { UNITS } from '../../data/path/index.gen.js';

const require = createRequire('/opt/node22/lib/node_modules/x.js');
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'data/path/pages.gen.js');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, data) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/textbook/`;

const only = process.argv.slice(2);
let table = {};
try { table = (await import(`${out}?t=${Date.now()}`)).PAGES || {}; } catch { /* 처음 */ }
const browser = await chromium.launch();
const list = UNITS.filter(u => u.ready && (!only.length || only.includes(u.id)));
const skipped = [];
async function read(page, unit, mode) {
  await page.goto(`${base}?unit=${unit}&mode=${mode}&compose=1&ans=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__tb?.ready || document.querySelector('.tb-msg'), null, { timeout: 90000 });
  if (await page.$('.tb-msg')) throw new Error('열리지 않음');
  return page.evaluate(() => [...document.querySelectorAll('.tb-page')].map(p => [p.className.match(/\bk-(\w+)/)[1], p.querySelector('.tb-crumb b')?.textContent || '']));
}
let next = 0;
await Promise.all([0, 1].map(async () => {
  const page = await browser.newPage({ viewport: { width: 1000, height: 900 } });
  while (next < list.length) {
    const u = list[next++];
    try {
      const s = await read(page, u.id, 'student'), t = await read(page, u.id, 'teacher');
      const body = a => a.filter(p => p[0] !== 'answers');
      table[u.id] = { s: body(s), t: body(t), a: s.length - body(s).length };
      console.log(u.id, '학생', table[u.id].s.length, '교사', table[u.id].t.length, '정답', table[u.id].a);
    } catch (e) { skipped.push(u.id); console.log(u.id, '건너뜀:', e.message.split('\n')[0]); }
  }
  await page.close();
}));
await browser.close(); server.close();
const rows = UNITS.filter(u => table[u.id]).map(u => `  '${u.id}': ${JSON.stringify(table[u.id])},`);
fs.writeFileSync(out, `// tools/path/pages.mjs 가 만든 파일. 손으로 고치지 않는다.\n// 단원마다 s 학생용 지면, t 교사용 지면의 [쪽 종류, 차시], a 정답 쪽수.\nexport const PAGES = {\n${rows.join('\n')}\n};\n`);
console.log('적은 단원', rows.length, '건너뜀', skipped.join(' ') || '없음');
