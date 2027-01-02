// 중·고등 「스스로 공부하기」의 독쌤 음성. 소리는 화면의 독쌤 말풍선(.st-talk)과 짝이다.
// 대사: data/voice/<단원>.voice.json · data/voice/study-common.voice.json. 녹음 찾기는 ../v2/clone-voice.js(manifest에 있는 파일만).
// 녹음이 없으면 조용히 지나간다(기기 음성으로 대신 읽지 않는다). 불러올 때 화면(DOM)을 쓰지 않는다(검사가 node로 부른다).
import { cloneUrl, tuneClone } from '../v2/clone-voice.js';

// 말풍선 자리마다 대사 줄 { id, text }을 찾는다. 줄이 없으면 null.
export function lineFinder(unit, unitLines = [], commonLines = []) {
  const head = `sm-${unit.replace('-', '')}-`;
  const byId = new Map([...unitLines, ...commonLines].filter((l) => l?.id && l.text).map((l) => [l.id, l]));
  return {
    cover: (no) => byId.get(`${head}c${no}`) || null,
    lab: (k) => byId.get(`${head}lab${k}`) || null,
    // 교재 「독쌤 한마디」는 for(교재 글)가 같은 줄
    tip: (text) => unitLines.find((l) => l.for === text && l.id?.startsWith(`${head}t`) && l.text) || null,
    common: (name) => byId.get(`smc-${name}`) || null,
  };
}

export async function loadLines(unit) {
  const get = (name) => fetch(new URL(`../data/voice/${name}.voice.json`, import.meta.url), { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null)).then((j) => (Array.isArray(j?.lines) ? j.lines : [])).catch(() => []);
  const [own, common] = await Promise.all([get(unit), get('study-common')]);
  return lineFinder(unit, own, common);
}

const KEY = 'sciLab.study.voice';
const SPEAKER = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4z"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6"/><path d="M19 6.5a8 8 0 0 1 0 11"/></svg>';

// 화면 전체에 하나. 한 번에 한 소리만 난다.
export function createVoice() {
  let on = true;
  try { on = localStorage.getItem(KEY) !== '0'; } catch { /* 기억 못 해도 켜고 시작 */ }
  // 소리 요소는 하나를 계속 쓴다(한 번 눌러 튼 뒤에는 휴대폰에서도 저절로 틀 수 있게)
  const audio = new Audio();
  audio.preload = 'auto';
  let page = null, playing = '', timer = 0;

  const mark = () => document.querySelectorAll('.st-talk[data-voice]').forEach((b) => b.classList.toggle('is-playing', b.dataset.voice === playing));
  const stop = () => {
    clearTimeout(timer);
    if (!audio.paused) audio.pause();
    playing = ''; mark();
  };
  const ended = () => { playing = ''; mark(); };
  audio.addEventListener('ended', ended);
  audio.addEventListener('error', ended);

  function play(url) {
    stop();
    audio.src = url;
    playing = url;
    tuneClone(audio, url);
    mark();
    // 자동 재생이 막히면 조용히 둔다(「다시 듣기」 단추는 남는다)
    audio.play()?.catch(() => { if (playing === url) ended(); });
  }

  addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  return {
    // 장이 바뀌면 멈춘다. 같은 장을 다시 그리는 것이면 false(처음부터 다시 틀지 않는다).
    enter(key) {
      if (key === page) { queueMicrotask(mark); return false; }
      page = key; stop(); return true;
    },
    // 말풍선에 녹음을 붙인다. auto면 0.3초쯤 뒤 저절로 튼다.
    async attach(bubble, line, auto) {
      if (!bubble || !line) return;
      const at = page;
      const url = await cloneUrl(line.id, line.text).catch(() => null);
      if (!url || !bubble.isConnected || at !== page) return;
      bubble.dataset.voice = url;
      const btn = bubble.querySelector('.st-replay');
      btn.innerHTML = `${SPEAKER}<span>다시 듣기</span>`;
      btn.disabled = false; btn.classList.add('ready');
      btn.onclick = () => play(url);
      mark();
      if (auto && on) { clearTimeout(timer); timer = setTimeout(() => { if (on && at === page && !document.hidden) play(url); }, 300); }
    },
    // 머리줄의 「음성 켜짐 / 음성 꺼짐」
    toggle(button) {
      const draw = () => { button.textContent = on ? '음성 켜짐' : '음성 꺼짐'; button.setAttribute('aria-pressed', String(on)); };
      draw();
      button.onclick = () => {
        on = !on;
        try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* 이번에만 */ }
        draw();
        if (!on) { stop(); return; }
        const first = document.querySelector('.st-talk[data-voice]');
        if (first) play(first.dataset.voice);
      };
    },
    stop,
  };
}
