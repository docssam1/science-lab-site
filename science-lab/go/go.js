// 교재 QR → 개념 하나의 3D 실험 · 영상 · 모의실험.
import { GO } from './data.js?v=1';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const el = document.getElementById('go');
const key = decodeURIComponent(location.search.slice(1).split('&')[0] || '');
const G = GO[key];

async function mountV2(host, lab) {
  const { mountLabOf } = await import('../v2/mounts.js');
  await mountLabOf(lab)(host, { kind: lab, rows: [], onRecord: () => {} });
}

if (!G) {
  el.innerHTML = '<div class="go-head"><h1>찾는 내용이 없어요</h1></div><a class="go-back" href="../">사이언스 랩으로</a>';
} else {
  document.title = `${G.title} · 지필드 사이언스 랩`;
  el.innerHTML = `<header class="go-head"><small>${esc(G.unit)}</small><h1>${esc(G.title)}</h1></header>
  ${G.labs.map((l, i) => `<section class="go-card"><h2>${esc(l.title)}</h2><p>${esc(l.ask)}</p><div id="lab${i}"></div></section>`).join('')}
  ${G.videos?.length ? `<section class="go-card"><h2>영상으로 보기</h2>${G.videos.map((v) => `<div class="go-video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0" title="${esc(v.title)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="go-by">${esc(v.title)} · ${esc(v.by)} · <a href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener">유튜브에서 열기</a></p>`).join('')}</section>` : ''}
  ${G.links?.length ? `<section class="go-card"><h2>더 해 보기</h2>${G.links.map((l) => `<p><a class="go-link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)}</a> · ${esc(l.by)}</p>`).join('')}</section>` : ''}
  <a class="go-back" href="../textbook/?unit=${encodeURIComponent(G.book)}&mode=student">교재 보기</a>`;
  G.labs.forEach((l, i) => {
    const host = document.getElementById(`lab${i}`);
    (l.kind === 'v2' ? mountV2(host, l.lab) : import('./view3d.js?v=1').then((m) => m.mountModel(host, { ...l, alt: l.title }))).catch((e) => { console.error(e); host.textContent = '이 기기에서는 실험 화면을 열 수 없어요.'; });
  });
}
