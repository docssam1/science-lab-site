// 자동 모드: 실험을 저절로 보여 주고 표를 채운다. 아이는 (원하면) 예상만 누르면 된다.
// 실험마다 script(ctl)만 쓴다. 아이가 실험 화면이나 다른 단추를 직접 만지면 자동 모드는 바로 멈춘다.
// host: 단추를 넣을 칸(없으면 할 일 카드, 그다음 단추 줄). keep: 자동 모드 중에 눌러도 멈추지 않는 예상 단추.
const STOP = Symbol('stop');
const CSS = `
.au-bar { display: flex; flex-wrap: wrap; gap: 8px; flex: 1 1 100%; margin: 0 0 8px; }
.au-bar button { font: inherit; font-size: 16px; font-weight: 800; min-height: 46px; padding: 0 16px; border-radius: 12px; border: 2px solid #243184; background: #fff; color: #243184; cursor: pointer; flex: 1 1 0; white-space: nowrap; }
.au-bar button[data-auto="play"] { background: #243184; color: #fff; }
.au-bar button[hidden] { display: none; }`;

export function autoRun(el, { host, before, script, say = () => {}, keep = '[data-guess], [data-pred]' }) {
  host = host || el.querySelector('.mg-task') || el.querySelector('.lab3d-btns') || el.querySelector('.lab3d') || el;
  if (!document.getElementById('au-css')) { const s = document.createElement('style'); s.id = 'au-css'; s.textContent = CSS; document.head.appendChild(s); }
  const bar = document.createElement('div'); bar.className = 'au-bar';
  bar.innerHTML = '<button type="button" data-auto="play">자동으로 실험 보기</button><button type="button" data-auto="pause" hidden>잠깐 멈춤</button><button type="button" data-auto="stop" hidden>그만 보기</button>';
  host.insertBefore(bar, before ?? host.firstChild);
  const b = (k) => bar.querySelector(`[data-auto="${k}"]`);
  let run = null;   // { dead, paused }
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = (on) => {
    b('play').hidden = on; b('pause').hidden = b('stop').hidden = !on;
    el.dataset.auto = on ? '1' : '';
  };
  // 시간은 멈춤 동안 흐르지 않는다. 그만두면 STOP을 던져 script를 빠져나온다.
  const ctlFor = (me) => {
    const tick = (ms) => new Promise((ok) => setTimeout(ok, ms));
    const walk = async (ms, each, done) => {
      let t = 0, last = performance.now();
      for (;;) {
        if (me.dead || !el.isConnected) throw STOP;
        const now = performance.now(); if (!me.paused) t += Math.min(now - last, 100); last = now;
        if (!me.paused) { each?.(Math.min(1, ms ? t / ms : 1)); if (done?.() || t >= ms) return; }
        await tick(30);
      }
    };
    return {
      say: (s) => { if (!me.dead) say(s); },
      wait: (ms) => walk(ms),
      // fn(u): u는 0→1. 움직임 줄이기 설정이면 여러 걸음 대신 몇 걸음에 끝낸다(중간 판정은 지나치지 않게).
      tween: (ms, fn) => walk(reduced() ? 240 : ms, (u) => fn(u * u * (3 - 2 * u))),
      until: (cond, ms) => walk(ms, null, cond),
      // 화면의 단추를 대신 누른다. 없거나 잠겨 있으면 false.
      click: (q) => { if (me.dead) throw STOP; const t = typeof q === 'string' ? el.querySelector(q) : q; if (!t || t.disabled) return false; t.click(); return true; },
      alive: () => !me.dead,
    };
  };
  const stop = () => { if (!run) return; run.dead = true; run = null; show(false); b('pause').textContent = '잠깐 멈춤'; };
  const play = async () => {
    stop();
    const me = run = { dead: false, paused: false }; show(true);
    (el.querySelector('canvas') || el.querySelector('.lab3d svg'))?.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
    try { await script(ctlFor(me)); } catch (e) { if (e !== STOP) console.error(e); }
    if (run === me) { run = null; show(false); b('play').textContent = '자동으로 다시 보기'; }
  };
  const onClick = (e) => {
    const btn = e.target.closest('button'); if (!btn) return;
    const k = btn.dataset.auto;
    if (k === 'play') play();
    else if (k === 'stop') { stop(); say('자동 보기를 멈췄어요. 이제 직접 해 봐요.'); }
    else if (k === 'pause' && run) { run.paused = !run.paused; btn.textContent = run.paused ? '이어 보기' : '잠깐 멈춤'; }
    else if (run && e.isTrusted && !btn.matches(keep) && !btn.matches('.fl-open, .fl-close, .fl-fold')) stop();   // 예상·전체 화면 단추는 괜찮다
  };
  // 실험 화면(3D·그림)이나 손잡이를 직접 만지면 멈춘다. 글·표를 만지는 것(화면 넘기기)은 괜찮다.
  const onDown = (e) => { if (run && e.isTrusted && !e.target.closest('button') && e.target.closest('canvas, svg, input, select, [draggable="true"]')) stop(); };
  el.addEventListener('click', onClick, true); el.addEventListener('pointerdown', onDown, true); el.addEventListener('input', onDown, true);
  return { stop, dispose() { stop(); el.removeEventListener('click', onClick, true); el.removeEventListener('pointerdown', onDown, true); el.removeEventListener('input', onDown, true); bar.remove(); } };
}
