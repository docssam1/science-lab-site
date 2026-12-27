// 교재 그림은 별도 저장소(science-lab-assets)에 있다. 도구와 검사는 그 저장소를 옆 폴더에 받아 두고 읽는다.
import path from 'node:path';
export const ASSET_URL = 'https://docssam1.github.io/science-lab-assets/';
export const ASSET_DIR = process.env.SCI_ASSETS || path.resolve(import.meta.dirname, '../../../science-lab-assets');
// 그림 주소 → 내려받아 둔 파일. 다른 주소는 base를 기준으로 푼다.
export const local = (src, base) => (src.startsWith(ASSET_URL) ? path.join(ASSET_DIR, src.slice(ASSET_URL.length).split('?')[0]) : new URL(src, base));
// Playwright: 그림 주소 요청을 내려받아 둔 파일로 답한다.
export const serveAssets = (page) => page.route(ASSET_URL + '**', (r) => r.fulfill({ path: local(r.request().url()), headers: { 'access-control-allow-origin': '*' } }));
