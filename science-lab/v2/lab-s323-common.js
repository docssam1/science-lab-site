// 3-2 「소리의 성질」·「감염병과 건강한 생활」 QR 실험이 같이 쓰는 도구.
// 틀·손가락 안내·끌기는 lab-mag-common.js, 움직임은 lab-s42-common.js를 쓰고, 여기에는 소리만 더한다.
import { openLab } from './lab-s42-common.js';
export { onActs, need } from './lab-s42-common.js';
export { dragger, onFloor, onWall, shadows, proxy, deskMat, clamp, reduced, drop } from './lab-mag-common.js';
export { screenXY, fontReady, smooth } from './lab-s4212-common.js';

const CSS = new URL('./lab-s323.css?v=1', import.meta.url).href;
function addCss() {
  if (document.querySelector('link[data-lab-s323]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS323 = '1'; document.head.append(l);
}

export const choiceBtns = (list) => list.map((t, i) => `<button type="button" class="btn" data-guess="${i}" aria-pressed="false">${t}</button>`).join('');
export const soundBtn = '<button type="button" class="btn" data-act="sound" aria-pressed="true">소리 켜짐</button>';

export async function open323(el, o) {
  addCss();
  const lab = await openLab(el, o);
  if (!lab) return null;
  lab.sound = soundKit(lab, el);
  return lab;
}

// 소리는 아이가 화면을 누른 뒤에만 난다. 소리를 꺼도 결과는 화면의 글과 움직임으로 알 수 있다.
function soundKit(lab, el) {
  let ac = null, on = true;
  const live = new Set();
  const unlock = () => {
    try {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      ac ||= new A();
      if (ac.state === 'suspended') ac.resume();
    } catch { ac = null; }
    return ac;
  };
  for (const type of ['pointerdown', 'pointerup', 'click', 'keydown']) lab.stage._on(el, type, unlock, true);
  const keep = (src, gain) => {
    const h = {
      stop() {
        if (!live.delete(h)) return;
        try { gain.gain.cancelScheduledValues(ac.currentTime); gain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.03); src.stop(ac.currentTime + 0.15); } catch { /* 이미 끝난 소리 */ }
      },
    };
    live.add(h); src.onended = () => live.delete(h); return h;
  };
  const silent = { stop() {} };
  const env = (amp, dur, delay, attack = 0.008) => {
    const g = ac.createGain(), t = ac.currentTime + delay;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(amp, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    return [g, t];
  };
  const kit = {
    get on() { return on; },
    // hz에서 시작해 to까지 내려가는 소리
    tone(hz, { amp = 0.25, dur = 1.2, type = 'triangle', to = 0, delay = 0, muffle = 0 } = {}) {
      if (!on || !unlock()) return silent;
      const o = ac.createOscillator(), [g, t] = env(amp, dur, delay);
      o.type = type; o.frequency.setValueAtTime(hz, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + Math.min(0.25, dur));
      let out = o;
      if (muffle) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = muffle; o.connect(f); out = f; }
      out.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.05); return keep(o, g);
    },
    // 긁는 소리, 물 소리, 기침 소리처럼 여러 높이가 섞인 소리
    noise({ amp = 0.2, dur = 0.25, hz = 1800, q = 0.8, delay = 0, type = 'bandpass' } = {}) {
      if (!on || !unlock()) return silent;
      const n = Math.ceil(ac.sampleRate * dur), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), [g, t] = env(amp, dur, delay, 0.02);
      s.buffer = buf; f.type = type; f.frequency.value = hz; f.Q.value = q;
      s.connect(f).connect(g).connect(ac.destination); s.start(t); return keep(s, g);
    },
    stop() { [...live].forEach((h) => h.stop()); },
    toggle(btn) { on = !on; if (!on) kit.stop(); btn.textContent = on ? '소리 켜짐' : '소리 꺼짐'; btn.setAttribute('aria-pressed', String(on)); },
  };
  lab.stage._cleanups.push(() => { kit.stop(); ac?.close?.().catch(() => {}); ac = null; on = false; });
  return kit;
}
