// 교재 QR → 개념 하나의 3D 체험 실험 · 영상 · 모의실험.
// 미리보기 단추를 누르면 카드가 뒤집히듯 돌아 그 내용이 앞으로 나온다. 한 번에 하나만 크게 보인다.
import { GO } from './data.js?v=12';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const el = document.getElementById('go');
const key = decodeURIComponent(location.search.slice(1).split('&')[0] || '');
const G = GO[key];
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

async function mountV2(host, lab) {
  const { mountLabOf } = await import('../v2/mounts.js?v=10');
  await mountLabOf(lab)(host, { kind: lab, rows: [], onRecord: () => {} });
}

// 지금 할 일 한 줄: 고르기 → 실험 단추 → 표에 적기. 다음에 누를 곳을 반짝여 알려 준다.
function guide(host, [pick, act]) {
  const bar = document.createElement('div');
  bar.className = 'go-task';
  bar.innerHTML = `<ol class="go-steps"><li>고르기</li><li>실험하기</li><li>표에 적기</li></ol><p aria-live="polite"></p>`;
  host.prepend(bar);
  const run = () => host.querySelector('.lab3d-btns .btn.primary');
  const note = () => [...host.querySelectorAll('.lab3d-btns .btn')].find((b) => b.textContent.includes('표에 적기'));
  const say = [pick, act, '끝까지 지켜본 뒤 「표에 적기」를 눌러요.'];
  let at = 0;
  const set = (i, text) => {
    at = i; bar.querySelector('p').textContent = text || say[i];
    bar.querySelectorAll('li').forEach((li, k) => { if (k === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.classList.toggle('done', k < i); });
    host.querySelectorAll('.go-next').forEach((x) => x.classList.remove('go-next'));
    const next = i === 0 ? [...host.querySelectorAll('.modes')] : [i === 1 ? run() : note()];
    next.forEach((x) => x?.classList.add('go-next'));
  };
  host.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.closest('.modes')) set(1);
    else if (b === run()) set(2);
    else if (b === note() && at === 2) set(0, '적었어요. 다른 것을 골라 한 번 더 하고 비교해요.');
  });
  host.addEventListener('pointerdown', (e) => { if (e.target.closest('button') === run()) set(2); });   // 누르고 있는 실험 단추
  set(0);
}

const thumb = (id) => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/mqdefault.jpg`;
const watch = (id) => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;

// 카드 목록: 실험 → 영상 → 모의실험
function cards(g) {
  return [
    ...g.labs.map((l) => ({
      tag: '실험', title: l.title, pic: `../assets/go/${l.lab}.webp`,
      html: `${l.ask ? `<p class="go-ask">${esc(l.ask)}</p>` : ''}<div class="go-lab"></div>`,
      enter(panel) {
        if (panel.dataset.on) return; panel.dataset.on = '1';
        const host = panel.querySelector('.go-lab');
        mountV2(host, l.lab).then(() => l.guide && guide(host, l.guide)).catch((e) => { console.error(e); host.textContent = '이 기기에서는 실험 화면을 열 수 없어요.'; });
      },
    })),
    ...(g.videos || []).map((v) => {
      const poster = `<button type="button" class="go-play" aria-label="영상 재생: ${esc(v.title)}"><img src="${thumb(v.id)}" alt=""><span aria-hidden="true"></span></button>`;
      return {
        tag: '영상', title: v.title, pic: thumb(v.id),
        html: `<div class="go-video">${poster}</div><p class="go-by">${esc(v.by)} · <a href="${watch(v.id)}" target="_blank" rel="noopener">유튜브에서 열기</a></p>`,
        enter(panel) {
          const box = panel.querySelector('.go-video');
          box.querySelector('.go-play')?.addEventListener('click', () => {
            box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0&autoplay=1&playsinline=1" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
          });
        },
        leave(panel) { panel.querySelector('.go-video').innerHTML = poster; },   // 다른 카드로 가면 영상이 멈춘다
      };
    }),
    ...(g.links || []).map((l) => ({
      tag: '모의실험', title: l.title, pic: '',
      html: `<div class="go-out"><p>${esc(l.by)}에서 만든 화면이에요. 새 창에서 열려요.</p><a class="go-btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)} 열기</a></div>`,
    })),
  ];
}

// 고장 난 그림은 감춰서 바탕색만 남긴다
el.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') e.target.hidden = true; }, true);

if (!G) {
  el.innerHTML = '<div class="go-head"><h1>찾는 내용이 없어요</h1></div><a class="go-btn" href="../">사이언스 랩으로</a>';
} else {
  document.title = `${G.title} · 지필드 사이언스 랩`;
  const list = cards(G);
  el.innerHTML = `<header class="go-head"><small>${esc(G.unit)}</small><h1>${esc(G.title)}</h1></header>
  <div class="go-deck">
    <nav class="go-rail" aria-label="볼 것 고르기">${list.map((c, i) => `<button type="button" class="go-pick" data-i="${i}" aria-pressed="false">
      <span class="go-thumb go-thumb--${c.tag === '영상' ? 'video' : c.pic ? 'lab' : 'link'}">${c.pic ? `<img src="${c.pic}" alt="">` : ''}</span><span class="go-name"><small>${c.tag}</small><b>${esc(c.title)}</b></span></button>`).join('')}</nav>
    <div class="go-main">
      <div class="go-bar"><button type="button" data-step="-1" aria-label="앞 카드">‹</button><p aria-live="polite"><small></small><b></b></p><button type="button" data-step="1" aria-label="다음 카드">›</button></div>
      <div class="go-stage">${list.map((c) => `<section class="go-panel go-card" aria-label="${esc(c.title)}" hidden>${c.html}</section>`).join('')}</div>
    </div>
  </div>
  <a class="go-btn" href="../textbook/?unit=${encodeURIComponent(G.book)}&mode=student">교재 보기</a>`;

  const stage = el.querySelector('.go-stage'), rail = el.querySelector('.go-rail');
  const panels = [...el.querySelectorAll('.go-panel')], picks = [...el.querySelectorAll('.go-pick')];
  let cur = -1, busy = false;
  const put = (i) => {
    if (cur >= 0) { list[cur].leave?.(panels[cur]); panels[cur].hidden = true; }
    cur = i; panels[i].hidden = false; list[i].enter?.(panels[i]);
    picks.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    el.querySelector('.go-bar small').textContent = `${list[i].tag} ${i + 1} / ${list.length}`;
    el.querySelector('.go-bar b').textContent = list[i].title;
    el.querySelectorAll('[data-step]').forEach((b) => { b.disabled = !list[i + Number(b.dataset.step)]; });
    // 좁은 화면의 가로 목록에서 고른 것이 보이게(세로 스크롤은 건드리지 않는다)
    const b = picks[i];
    if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: still() ? 'auto' : 'smooth' });
  };
  // 돌아가며 바뀌기: 앞 카드가 옆으로 돌아 나가고, 새 카드가 반대쪽에서 돌아 들어온다. 끝나면 변형을 남기지 않는다(전체 화면이 깨지지 않게).
  const turn = (deg, a) => ({ transform: `perspective(1600px) rotateY(${deg}deg) scale(${deg ? 0.94 : 1})`, opacity: a });
  const show = async (i) => {
    if (busy || i === cur || !list[i]) return;
    if (cur < 0 || still() || !stage.animate) return put(i);
    busy = true;
    const dir = i > cur ? 1 : -1;
    const out = stage.animate([turn(0, 1), turn(-88 * dir, 0.3)], { duration: 210, easing: 'ease-in', fill: 'forwards' });
    await out.finished.catch(() => {});
    put(i);
    const back = stage.animate([turn(88 * dir, 0.3), turn(0, 1)], { duration: 300, easing: 'cubic-bezier(.2,.8,.3,1)' });
    out.cancel();
    await back.finished.catch(() => {});
    busy = false;
  };
  picks.forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.i))));
  el.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => show(cur + Number(b.dataset.step))));
  show(0);
}
