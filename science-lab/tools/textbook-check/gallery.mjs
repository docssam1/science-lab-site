// 단원 그림을 이름표까지 얹은 채로 모아 본다: node gallery.mjs <단원> <저장.png> [그림,그림]
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const [unit, out, names] = process.argv.slice(2), lab = path.resolve(import.meta.dirname, '../..');
const { FIG } = await import(pathToFileURL(path.join(lab, 'data/textbook', unit + '.figures.js'))), only = names ? names.split(',') : Object.keys(FIG);
const html = `<meta charset=utf-8><style>@font-face{font-family:P;src:url(file://${lab}/assets/fonts/pretendard-var.woff2);font-weight:45 920}body{font-family:P;margin:12px;display:flex;flex-wrap:wrap;gap:12px;background:#eee}div{background:#fff;padding:6px}svg{display:block}b{font-size:11px;color:#888}</style>` + only.map(k => { const s = FIG[k](), w = +s.match(/viewBox="0 0 ([\d.]+)/)[1] * 1.2; return `<div><b>${k}</b>${s.replace('<svg ', `<svg width="${w}" `)}</div>`; }).join('');
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'gal-')), 'g.html'); fs.writeFileSync(tmp, html.replaceAll('../assets/', `file://${lab}/assets/`));
const b = await pw.chromium.launch(), p = await b.newPage({ viewport: { width: 1400, height: 800 }, deviceScaleFactor: 1.2 });
await p.goto('file://' + tmp); await p.waitForTimeout(500); await p.screenshot({ path: out, fullPage: true }); await b.close(); console.log(out, only.length);
