// 실험노트(워크북)를 만들어 보고 검사한다: node science-lab/tools/textbook-check/workbook.mjs <단원> <저장 폴더> [student,teacher]
// 쓰는 칸 크기(줄 간격·표 칸·그림 칸, mm)와 줄 간격을 10mm로 줄인 쪽, 세 쪽이 된 탐구,
// 쪽 수, 넘친 쪽, 칸 안에서 잘린 곳, 못 불러온 그림, 오류, 교재 탐구 가운데 빠진 것, 쓰면 안 되는 말을 알려 주고
// 쪽을 모아 놓은 그림(<단원>-wb-<mode>.png)과 PDF를 남긴다.
// 중·고등 단원(s로 시작하지 않는 것)은 자료 파일 없이 교재의 탐구(inquiry)로 짜므로 탐구·3D QR을 교재와 견주고, 쓰는 줄·표 칸은 9mm다.
import { serveAssets } from '../assets.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const [unit, out = '.', modes = 'student,teacher'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const site = path.resolve(import.meta.dirname, '../../..'), type = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { let f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(site) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const port = await new Promise(ok => server.on('listening', () => ok(server.address().port)));
const { book } = await import(pathToFileURL(path.join(site, 'science-lab/data/textbook', unit + '.js')));
const mid = !/^s\d\d-u\d\d$/.test(unit);
const inq = mid ? book.lessons.flatMap(l => l.inquiry || []).map(q => q.title) : [];
const plan = mid ? (await import(pathToFileURL(path.join(site, 'science-lab/study/labs/plan.js')))).PLAN[unit] || [] : [];
const bookLabs = mid ? [] : book.lessons.flatMap(l => l.concept.flatMap(c => c.blocks.filter(b => b.lab).map(b => b.lab.title)));
let missing = [];
if (!mid) try { const { workbook } = await import(pathToFileURL(path.join(site, 'science-lab/data/workbook', unit + '.js'))); const have = workbook.labs.map(l => l.lab); missing = bookLabs.filter(t => !have.includes(t)); }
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
  const cut = await p.evaluate(least => [...document.querySelectorAll('.wb-page:not(.wb-cover)')].map(pg => {
    const body = pg.querySelector('.tb-body'); if (!body) return null; const limit = body.getBoundingClientRect().bottom + 2;
    const hit = [...body.querySelectorAll('p,li,td,th,h2,h3,h4,.wb-learn,.wb-check,.wb-box,.wb-lines,.wb-lab,.wb-graph,.wb-tip,.wb-memo,.wb-end,figure,.wb-safe')].find(e => { const r = e.getBoundingClientRect(); return r.height && r.bottom > limit; });
    const squeezed = [...body.querySelectorAll('.wb-box,.wb-graph,.wb-lines')].find(e => e.getBoundingClientRect().height < least);
    return hit ? `${pg.dataset.no}쪽 넘침「${hit.textContent.trim().slice(0, 16)}」` : squeezed ? `${pg.dataset.no}쪽 쓰는 칸이 좁음` : null;
  }).filter(Boolean).join(' · '), mid ? 32 : 36);
  // 실제로 그려진 크기(쪽 폭 = 210mm). 줄·표 칸은 10mm 이상, 그림 칸은 55~75mm(작은 「실험하기 전 모습」을 키운 쪽만 60 아래), 관찰 칸은 30~75mm.
  const size = await p.evaluate(() => {
    const mm = document.querySelector('.tb-page').getBoundingClientRect().width / 210, h = sel => [...document.querySelectorAll(sel)].map(e => Math.round(e.getBoundingClientRect().height / mm * 10) / 10);
    const range = a => a.length ? [Math.min(...a), Math.max(...a)] : null;
    const pages = [...document.querySelectorAll('.tb-page')], labs = {};
    pages.forEach(pg => { const t = pg.querySelector('.tb-crumb b')?.textContent; if (/^\d\d$/.test(t || '')) labs[t] = (labs[t] || 0) + 1; });
    return { lines: range(h('.wb-lines > i')), blanks: range(h('.wb-cells > i')), cells: range(h('.wb-table:not(.wb-toc):not(.wb-self):not(.wb-good) tbody tr > :first-child')), sketch: range(h('.wb-sketch')), see: range(h('.wb-see')),
      three: Object.keys(labs).filter(k => labs[k] > 2), ten: window.__tb.line > 10 ? pages.filter(pg => pg.style.getPropertyValue('--line') === '10mm').map(pg => +pg.dataset.no) : [] };
  });
  // 중·고등: 줄·표 칸 9mm, 관찰 칸은 남는 자리만큼(가장 작게 19mm).
  const small = [size.lines, size.blanks, size.cells].some(r => r && r[0] < (mid ? 8.9 : 9.9)) || (size.sketch && (size.sketch[0] < 54.9 || size.sketch[1] > 75.1)) || (size.see && (mid ? size.see[0] < 18.9 : size.see[0] < 29.9 || size.see[1] > 75.1));
  // 교사용 답이 쓰는 줄 아래로 잘리는 곳(마지막 줄의 빈 아래 여백 2mm는 봐준다)
  const clipped = await p.evaluate(() => [...document.querySelectorAll('.wb-lines > .wb-a, .wb-lines > .wbm-a')].filter(a => a.scrollHeight > a.clientHeight + 9).map(a => a.closest('.tb-page').dataset.no + '쪽 답 잘림')
    .concat([...document.querySelectorAll('.wbm-ex')].filter(e => e.getBoundingClientRect().bottom > e.parentElement.getBoundingClientRect().bottom + 2).map(e => e.closest('.tb-page').dataset.no + '쪽 예시 결과 넘침')).join(' · '));
  // 중·고등: 교재의 탐구가 차례대로 모두 있고, 3D 실험이 있는 탐구에만 QR이 있다.
  if (mid) {
    const got = await p.evaluate(() => { const labs = new Map(); let qr = []; for (const pg of document.querySelectorAll('.wbm-inq, .wb-more')) { const no = pg.querySelector('.tb-crumb .wb-badge b')?.textContent; if (!no) continue; labs.set(no, pg.querySelector('.tb-crumb > span').textContent); if (pg.querySelector('.wb-qr')) qr.push(+no); } return { titles: [...labs.values()], qr }; });
    const plain = t => t.replace(/\s/g, '');
    const lost = inq.filter((t, i) => plain(got.titles[i] || '') !== plain(t.replace(/[_^]\{(.+?)\}/g, '$1').replace(/\*\*/g, '')));
    if (got.titles.length !== inq.length || lost.length) { bad++; console.log('빠진 탐구:', got.titles.length, '/', inq.length, lost.join(' / ')); }
    if (got.qr.join() !== plan.join()) { bad++; console.log('3D QR이 다름:', got.qr.join(), '≠', plan.join()); }
  }
  // 지면 약속: 실험마다 STEP 1~4, 독쌤(표지·쓰는 법·차례·마무리와 실험마다, 한 쪽에 하나, 글·쓰는 칸을 가리지 않음),
  // 실험·만들기·나의 탐구는 왼쪽 쪽(짝수)에서 시작, 빈 쪽 없음, 8.5pt보다 작은 글 없음
  const layout = await p.evaluate(() => {
    const bad = [], pages = [...document.querySelectorAll('.tb-page')], labs = {}, seen = new Set();
    pages.forEach(pg => {
      const no = +pg.dataset.no, badge = pg.querySelector('.tb-crumb .wb-badge'), key = badge?.textContent.trim() + (badge ? pg.querySelector('.tb-crumb > span').textContent : '');
      const b = badge?.querySelector('b')?.textContent;
      if (b) labs[b] = labs[b] || [];
      if (b) labs[b].push(pg);
      if (badge && (b || /^(만들기|나의탐구)$/.test(badge.textContent.replace(/\s/g, ''))) && !seen.has(key)) { seen.add(key); if (no % 2) bad.push(`${no}쪽: 오른쪽 쪽에서 시작`); }
      const docs = pg.querySelectorAll('.wb-doc');
      if (docs.length > 1) bad.push(`${no}쪽 독쌤 ${docs.length}명`);
      if (badge && !pg.querySelector('.wb-body').innerText.trim()) bad.push(`${no}쪽 빈 쪽`);
      for (const d of docs) {
        const r = d.getBoundingClientRect();
        const hit = [...pg.querySelectorAll('p,li,td,th,h1,h3,h4,.wb-lines,.wb-box,.wb-bubble,.wb-name,.wb-unitname,.wb-check,.wb-cells')].find(e => { if (e.contains(d) || d.contains(e)) return false; const q = e.getBoundingClientRect(); return Math.min(r.right, q.right) - Math.max(r.left, q.left) > 2 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 2; });
        if (hit) bad.push(`${no}쪽 독쌤이 「${hit.textContent.trim().slice(0, 12) || hit.className}」를 가림`);
      }
    });
    const cover = ['.wb-unitname', '.wb-photo', '.wb-talk', '.wb-name', '.wb-lead', 'h1'].map(q => [q, pages[0].querySelector(q)?.getBoundingClientRect()]).filter(x => x[1]);
    cover.forEach(([a, r], i) => cover.slice(i + 1).forEach(([c, q]) => { if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 2 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 2) bad.push(`표지 ${a}·${c} 겹침`); }));
    [1, 2].forEach((no) => { if (!pages[no - 1].querySelector('.wb-doc')) bad.push(`${no}쪽 독쌤 없음`); });
    if (!pages[2].querySelector('.wb-doc')) bad.push('차례 독쌤 없음');
    if (!pages.at(-1).querySelector('.wb-doc')) bad.push('마무리 독쌤 없음');
    for (const [no, list] of Object.entries(labs)) {
      const steps = new Set(list.flatMap(pg => [...pg.querySelectorAll('[data-step]')].map(e => e.dataset.step)));
      if ([...steps].sort().join('') !== '1234') bad.push(`탐구 ${no} STEP ${[...steps]}`);
      if (!list.some(pg => pg.querySelector('.wb-tip .wb-doc')) || !list.some(pg => pg.querySelector('.wb-learn'))) bad.push(`탐구 ${no} 독쌤·알게 된 점 없음`);
    }
    const walk = document.createTreeWalker(document.getElementById('tb'), NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) { const e = n.parentElement; if (!n.textContent.trim() || e.closest('svg,sub,sup')) continue; if (parseFloat(getComputedStyle(e).fontSize) < 8.5 * 96 / 72 - .05) bad.push(`작은 글「${n.textContent.trim().slice(0, 12)}」`); }
    return [...new Set(bad)].slice(0, 12).join(' · ');
  });
  // 중·고등은 교재 글을 그대로 쓰므로 만들다 생긴 찌꺼기만 본다.
  const words = await p.evaluate(mid => (document.getElementById('tb').innerText.match(mid ? /undefined|NaN|\[object|\{\{|\*\*|[_^]\{|\[\[/g : /모형 값|모형 그림|가상|모형 자료|예시 자료|예시 값|나만의|실제와 다를 수|undefined|NaN|\[object|\{\{|\*\*/g) || []).join(','), mid);
  const shots = [];
  for (const pg of await p.locator('.tb-page').all()) shots.push((await pg.screenshot()).toString('base64'));
  const sheet = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await sheet.setContent(`<body style="margin:8px;background:#555;display:grid;grid-template-columns:repeat(5,1fr);gap:8px">${shots.map(s => `<img style="width:100%" src="data:image/png;base64,${s}">`).join('')}</body>`);
  await sheet.screenshot({ path: path.join(out, `${unit}-wb-${mode}.png`), fullPage: true }); await sheet.close();
  await p.emulateMedia({ media: 'print' }); await p.pdf({ path: path.join(out, `${unit}-wb-${mode}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (info.over?.length || info.broken || errs.length || words || cut || small || clipped || layout || !info.ready) bad++;
  console.log(mode, JSON.stringify(info), JSON.stringify(size), small ? '칸 크기 규칙 어김' : '', cut || '', clipped, layout, errs.slice(0, 5).join(' | '), words ? '쓰면 안 되는 말: ' + words : '');
  await p.close();
}
await b.close(); server.close(); process.exit(bad ? 1 : 0);
