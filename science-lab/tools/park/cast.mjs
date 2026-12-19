// 저장소 뿌리에서 node science-lab/tools/park/cast.mjs (Playwright Chromium).
// 지도에서 쓰는 3D 인물을 그대로 구워 WebGL 가속이 없는 기기에서도 걷고 인사할 수 있게 한다.
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
});
try {
  const page = await browser.newPage();
  page.on('console', m => { if (m.type() === 'log') console.log(m.text()); });
  const source = new URL('../../park-chars3d.js', import.meta.url);
  await page.route('http://localhost/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/') return route.fulfill({ contentType: 'text/html', body: '<body></body>' });
    if (!path.endsWith('.js')) return route.abort();
    return route.fulfill({ path: fileURLToPath(new URL(`..${path}`, source)), contentType: 'text/javascript' });
  });
  await page.goto('http://localhost/');
  const url = await page.evaluate(async () => {
    const { createStage, poses, columns, tileW: w, tileH: h } = await import('/science-lab/park-chars3d.js');
    const cv = document.createElement('canvas');
    cv.width = 132; cv.height = 120;
    let seed = 43;
    Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const stage = createStage(cv, cv.getContext('webgl2', { alpha: true, antialias: true }));
    const atlas = document.createElement('canvas'), c = atlas.getContext('2d');
    const last = poses.at(-1);
    // 지도에서 보이는 크기는 원래 캔버스의 42~85%.
    atlas.width = columns * w;
    atlas.height = Math.ceil((last.offset + 16 + last.steps * last.directions) / columns) * h;
    for (const { ids, directions, steps, offset } of poses) {
      const actor = stage.add(ids);
      let n = offset;
      function capture() {
        actor.render();
        c.drawImage(cv, n % columns * w, Math.floor(n / columns) * h, w, h);
        n++;
      }
      for (let i = 0; i < 8; i++) {
        actor.update(0.25, null, false, 0.5); capture();
      }
      actor.wave();
      for (let i = 0; i < 8; i++) {
        actor.update(0.1, null, false, 0.5); actor.update(0.1, null, false, 0.5); capture();
      }
      for (let i = 0; i < 12; i++) actor.update(1 / 12, 0, true, 1);
      for (let d = 0; d < directions; d++) {
        for (let i = 0; i < steps; i++) {
          const a = d * Math.PI * 2 / directions;
          actor.update(0.5 / steps, a, true, 1); actor.update(0.5 / steps, a, true, 1);
          capture();
        }
      }
      console.log(ids.join(' + '), n);
    }
    stage.dispose();
    // 작은 그림자의 불필요한 미세 농도 차이를 줄인다.
    const pixels = c.getImageData(0, 0, atlas.width, atlas.height);
    for (let i = 3; i < pixels.data.length; i += 4) pixels.data[i] = Math.round(pixels.data[i] / 17) * 17;
    c.putImageData(pixels, 0, 0);
    return atlas.toDataURL('image/webp', 0.77);
  });
  if (!url.startsWith('data:image/webp;')) throw Error('WebP 렌더 실패');
  await writeFile(new URL('../../assets/park/cast.webp', import.meta.url), Buffer.from(url.split(',')[1], 'base64'));
} finally { await browser.close(); }
