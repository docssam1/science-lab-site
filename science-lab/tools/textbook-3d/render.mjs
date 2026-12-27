// 교재 3D 그림 찍기: node science-lab/tools/textbook-3d/render.mjs <단원> [그림이름,그림이름]
// 결과: science-lab-assets 저장소의 textbook/<단원>/<이름>.webp + data/textbook/<단원>.shots.js(크기와 이름표 자리)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
import { ASSET_DIR, serveAssets } from '../assets.mjs';
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const unit = process.argv[2] || 's41-u01', only = (process.argv[3] || '').split(',').filter(Boolean);
const lab = path.resolve(import.meta.dirname, '../..'), site = path.dirname(lab), type = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { const f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(site) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(q.url === '/' ? 200 : 404, { 'content-type': 'text/html' }); return r.end('<!doctype html><link rel="stylesheet" href="/science-lab/assets/fonts/fonts.css">'); } r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const port = await new Promise(ok => server.on('listening', () => ok(server.address().port)));
const hi = +process.env.HI === 1 ? 32 : +process.env.HI || 0, test = process.env.OUT; // HI=1: 인쇄용 고품질(빛을 32번 나눠 찍음). OUT=폴더: 시험 촬영(교재 그림은 그대로)
const out = test || path.join(ASSET_DIR, 'textbook', unit), data = test ? path.join(test, unit + '.shots.js') : path.join(lab, 'data/textbook', unit + '.shots.js'); fs.mkdirSync(out, { recursive: true });
const SHOTS = fs.existsSync(data) ? { ...(await import(pathToFileURL(data))).SHOTS } : {};
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const src = fs.readFileSync(path.join(import.meta.dirname, unit + '.scenes.js'), 'utf8'), names = [...src.matchAll(/^  '([\w-]+)': /gm)].map(m => m[1]).filter(n => !only.length || only.includes(n));
const lanes = Math.min(4, names.length); let bad = 0;
await Promise.all(Array.from({ length: lanes }, async (_, k) => {
  const p = await b.newPage(); await serveAssets(p); p.on('pageerror', e => { bad++; console.log('오류', e.message); }); await p.goto(`http://127.0.0.1:${port}/`);
  await p.evaluate(async ({ u, hi }) => { await document.fonts.load('800 40px Pretendard', '북N'); const [r, s] = await Promise.all([hi ? import('/science-lab/tools/textbook-3d/rig-hi.js') : import('/science-lab/tools/textbook-3d/rig.js'), import(`/science-lab/tools/textbook-3d/${u}.scenes.js`)]); globalThis.shoot = hi ? r.createRigHi({ samples: hi }) : r.createRig(); globalThis.SC = s.SCENES; }, { u: unit, hi });
  for (let i = k; i < names.length; i += lanes) {
    const n = names[i]; try { const r = await p.evaluate(n => shoot(SC[n]), n); const buf = Buffer.from(r.url.split(',')[1], 'base64'); fs.writeFileSync(path.join(out, n + '.webp'), buf); SHOTS[n] = { w: r.w, h: r.h, at: r.at };
      console.log(n, r.px.join('x'), Math.round(buf.length / 1024) + 'KB', r.cut ? '!! 화면 밖으로 잘림' : ''); if (r.cut) bad++; } catch (e) { bad++; console.log(n, '오류', e.message.slice(0, 300)); }
  }
}));
await b.close(); server.close();
fs.writeFileSync(data, '// tools/textbook-3d/render.mjs가 만든다. 손으로 고치지 않는다. w·h는 3D 장면 단위, at은 그림 안 자리(0~1).\nexport const SHOTS = {\n' + Object.keys(SHOTS).sort().map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(SHOTS[k])},`).join('\n') + '\n};\n');
process.exit(bad ? 1 : 0);
