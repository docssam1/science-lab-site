// 중·고등 스스로 공부와 3D 실험을 브라우저로 확인한다(개발용).
//   node science-lab/tools/study/check.mjs m12-u01            단원의 모든 장을 넘겨 보고 실험을 자동 모드로 끝까지 돌린다
//   node science-lab/tools/study/check.mjs m12-u01 --lab 3    그 실험만
//   SHOTS=/폴더  화면 사진을 남긴다(실험마다: 준비 · 실행 중 · 끝 · 휴대폰)
// 교재 그림은 science-lab-assets 저장소에서 온다: SCI_ASSETS=/home/user/science-lab-assets
import { createRequire } from 'node:module';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(process.env.PLAYWRIGHT_ROOT || '/opt/node22/lib/node_modules/');
const { chromium } = require('playwright');
const ROOT = path.resolve(new URL('../../..', import.meta.url).pathname);
const ASSETS = process.env.SCI_ASSETS || '/home/user/science-lab-assets';
const SHOTS = process.env.SHOTS || '';
const [unit, ...rest] = process.argv.slice(2);
const only = rest.includes('--lab') ? Number(rest[rest.indexOf('--lab') + 1]) : 0;
if (!unit) { console.error('단원 id를 주세요. 예: m12-u01'); process.exit(2); }
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); try { if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(fs.readFileSync(p)); } catch { r.writeHead(404); r.end(); } });
await new Promise((ok) => server.listen(0, ok));
const BASE = `http://localhost:${server.address().port}/science-lab/study/`;
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const fails = [], notes = [];
async function open(w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await ctx.route('https://docssam1.github.io/science-lab-assets/**', (r) => { const p = path.join(ASSETS, new URL(r.request().url()).pathname.replace('/science-lab-assets/', '')); return fs.existsSync(p) ? r.fulfill({ path: p }) : r.abort(); });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => fails.push(`오류: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text())) fails.push(`콘솔: ${m.text().slice(0, 160)}`); });
  return page;
}
const shot = async (page, name, full = false) => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, `${unit}-${name}.png`), fullPage: full }); } };
const health = (page, where) => page.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter((x) => x.complete && !x.naturalWidth).length, text: document.querySelector('.st-main')?.innerText.trim().length || 0 }))
  .then((h) => { if (h.over > 2) fails.push(`${where}: 옆으로 ${h.over}px 넘쳐요`); if (h.broken) fails.push(`${where}: 깨진 그림 ${h.broken}`); if (h.text < 5) fails.push(`${where}: 빈 장`); });

// 캔버스에 무언가 그려졌는지(한 색으로만 차 있지 않은지) 본다
const drawn = (page) => page.evaluate(() => new Promise((ok) => {
  const c = document.querySelector('.st-lab canvas'); if (!c) return ok(-1);
  const t = document.createElement('canvas'); t.width = 64; t.height = 40; const g = t.getContext('2d'); let best = 0, n = 0;
  const look = () => {   // 그린 바로 그 프레임 안에서 읽는다(WebGL은 프레임이 끝나면 그림을 비운다)
    g.drawImage(c, 0, 0, 64, 40); const d = g.getImageData(0, 0, 64, 40).data, seen = new Set();
    for (let i = 0; i < d.length; i += 4) seen.add((d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4));
    best = Math.max(best, seen.size); if (++n < 12) requestAnimationFrame(look); else ok(best);
  };
  requestAnimationFrame(look);
}));

async function lab(k) {
  const page = await open(1280, 800), name = `lab${k}`;
  await page.goto(`${BASE}?unit=${unit}&lab=${k}`);
  await page.waitForSelector('.st-lab [data-run]', { timeout: 25000 }).catch(() => fails.push(`${name}: 실험실이 뜨지 않았어요`));
  if (!(await page.$('.st-lab [data-run]'))) { await page.context().close(); return; }
  await page.waitForTimeout(1800);
  const colors = await drawn(page); if (colors >= 0 && colors < 12) fails.push(`${name}: 3D 화면이 비어 보여요(색 ${colors}가지)`);
  await health(page, name); await shot(page, `${name}-1ready`);
  const fits = await page.evaluate(() => { const c = document.querySelector('.st-lab .lab3d').getBoundingClientRect(), b = document.querySelector('.st-lab [data-run]').getBoundingClientRect(), nav = document.querySelector('.st-nav').getBoundingClientRect(); return { canvas: c.bottom <= nav.top + 1, run: b.bottom <= nav.top + 1 }; });
  if (!fits.run) notes.push(`${name}: 1280×800에서 실행 단추가 첫 화면 아래에 있어요`);
  const want = await page.evaluate(() => document.querySelectorAll('.st-lab .modes').length);
  // 자동 모드로 끝까지
  const t0 = Date.now();
  await page.click('[data-auto="play"]');
  await page.waitForTimeout(2600); await shot(page, `${name}-2running`);
  await page.waitForFunction(() => { const b = document.querySelector('[data-auto="play"]'); return b && !b.hidden; }, null, { timeout: 150000 }).catch(() => fails.push(`${name}: 자동 모드가 150초 안에 끝나지 않았어요`));
  const secs = Math.round((Date.now() - t0) / 1000);
  const rows = await page.evaluate(() => [...document.querySelectorAll('.st-lab .lab-table tbody tr')].map((tr) => [...tr.children].map((c) => c.textContent.trim())));
  const filled = rows.filter((r) => r.length > 1);
  if (filled.length < 2) fails.push(`${name}: 자동 모드 뒤 표가 ${filled.length}줄뿐이에요`);
  if (filled.some((r) => r.some((c) => c === '' || c === '?' || c === 'undefined' || c === 'NaN'))) fails.push(`${name}: 표에 빈 칸이 있어요`);
  await page.waitForTimeout(400); await health(page, name); await shot(page, `${name}-3done`, true);
  // 직접 조작: 처음부터 → 실행 → 적기
  await page.click('.st-lab [data-reset]'); await page.click('.st-lab [data-run]');
  await page.waitForFunction(() => !document.querySelector('.st-lab [data-record]').disabled, null, { timeout: 20000 }).catch(() => fails.push(`${name}: 직접 실행이 끝나지 않았어요`));
  const unread = await page.evaluate(() => [...document.querySelectorAll('.st-lab [data-r]')].filter((x) => x.textContent.trim() === '?').length);
  if (unread) fails.push(`${name}: 실행 뒤에도 읽는 값이 「?」예요`);
  await page.context().close();
  // 휴대폰
  const phone = await open(390, 800);
  await phone.goto(`${BASE}?unit=${unit}&lab=${k}`); await phone.waitForSelector('.st-lab [data-run]', { timeout: 25000 }).catch(() => {}); await phone.waitForTimeout(1500);
  await health(phone, `${name} 휴대폰`); await shot(phone, `${name}-4phone`, true);
  const small = await phone.evaluate(() => [...document.querySelectorAll('.st-lab button')].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 43).length);
  if (small) fails.push(`${name} 휴대폰: 44px보다 낮은 단추 ${small}개`);
  await phone.context().close();
  console.log(`${name}: 자동 모드 ${secs}초, 조건 칸 ${want}, 표 ${filled.length}줄 → ${JSON.stringify(filled[0])}`);
}

const reg = await import(path.join(ROOT, 'science-lab/study/labs', `${unit}.js`)).then((m) => m.LABS).catch(() => ({}));
const ks = Object.keys(reg).map(Number).filter((k) => !only || k === only);
if (!only) {
  const page = await open(1280, 800);
  await page.goto(`${BASE}?unit=${unit}`); await page.waitForSelector('.st-card', { timeout: 15000 }).catch(() => fails.push('중단원 고르기 화면이 뜨지 않았어요'));
  const lessons = await page.evaluate(() => [...document.querySelectorAll('.st-card')].map((a) => new URL(a.href).searchParams.get('lesson')));
  await health(page, '고르기'); await shot(page, 'chooser', true);
  let total = 0; const kinds = {};
  for (const l of lessons) {
    await page.goto(`${BASE}?unit=${unit}&lesson=${l}`); await page.waitForSelector('.st-count');
    const n = Number((await page.textContent('.st-count')).split('/')[1]);
    for (let i = 0; i < n; i++) {
      const k = (await page.getAttribute('.st-main', 'class')).replace('st-main k-', ''); kinds[k] = (kinds[k] || 0) + 1; total++;
      await health(page, `${l} ${i + 1}번 장(${k})`);
      if (i < n - 1) await page.click('[data-next]');
    }
  }
  console.log(`${unit}: 중단원 ${lessons.length}, 장 ${total} ${JSON.stringify(kinds)}`);
  await page.context().close();
}
for (const k of ks) await lab(k);
await browser.close(); server.close();
notes.forEach((n) => console.log('참고 ' + n));
if (fails.length) { console.log(`\n실패 ${fails.length}`); [...new Set(fails)].forEach((f) => console.log(' - ' + f)); process.exit(1); }
console.log('\n실패 0');
