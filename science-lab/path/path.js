// 「계통으로 공부하기」 껍데기: 주소(#/map · #/dict · #/plan · #/bind)에 따라 화면 하나를 붙인다.
// 화면 모듈은 mount(el, { route, params, go, state }) 를 내보내고, 치울 것이 있으면 함수를 돌려준다.
const V = '1';
const VIEWS = { map: '계통 연계도', dict: '독쌤의 과학사전', plan: '학습 설계', bind: '교재 만들기' };
const KEY = 'gf-path-v1';

export const state = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  set(patch) { const next = { ...this.get(), ...patch }; try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* 저장 못 해도 화면은 쓴다 */ } return next; },
};
export const go = (route, params = {}) => { const q = new URLSearchParams(params).toString(); location.hash = `#/${route}${q ? `?${q}` : ''}`; };

const $view = document.getElementById('view');
let clean = null, seq = 0;
async function show() {
  const [, name = 'map', query = ''] = location.hash.match(/^#\/([a-z]+)\??(.*)$/) || [], route = VIEWS[name] ? name : 'map', mine = ++seq;
  document.title = `${VIEWS[route]} · 지필드 사이언스 랩`;
  document.querySelectorAll('.pt-nav a').forEach(a => { const on = a.getAttribute('href') === `#/${route}`; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  let mod; try { mod = await import(`./${route}.js?v=${V}`); } catch (e) { console.error(e); }
  if (mine !== seq) return;
  if (typeof clean === 'function') clean();
  $view.className = `pt-main is-${route}`; $view.replaceChildren(); clean = null;
  if (!mod) { $view.innerHTML = '<p class="pt-empty">이 화면을 불러오지 못했어요. 새로 고침해 주세요.</p>'; return; }
  clean = await mod.mount($view, { route, params: new URLSearchParams(query), go, state });
  scrollTo(0, 0);
}
addEventListener('hashchange', show);
show();
