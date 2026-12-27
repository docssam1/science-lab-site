// 3-1 QR 체험 실험(힘과 우리 생활 · 동물의 생활)이 같이 쓰는 작은 도구.
// 틀·손가락 안내·끌기는 lab-mag-common.js, 그림·움직임·사진 카드는 lab-s4212-common.js를 그대로 쓴다.
const CSS = new URL('./lab-s311.css?v=1', import.meta.url).href;

export function addCss311() {
  if (document.querySelector('link[data-lab-s311]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS311 = '1'; document.head.append(l);
}

export const choice = (key, label) => `<button type="button" class="btn" data-guess="${key}" aria-pressed="false">${label}</button>`;

export function pressed(el, key) { el.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.guess === key))); }

// 고르기 전에 만지면 고르기 단추를 깜빡이게 한다.
export const needChoice = (el) => el.querySelectorAll('[data-guess]').forEach((b) => b.classList.add('mg-need'));
export const clearNeed = (el) => el.querySelectorAll('.mg-need').forEach((b) => b.classList.remove('mg-need'));

export function onClicks(el, stage, fn) {
  const h = (e) => { const b = e.target.closest('button'); if (b && el.contains(b) && !b.disabled) fn(b); };
  el.addEventListener('click', h); stage._cleanups.push(() => el.removeEventListener('click', h));
}

// 흰 바탕의 동그란 숫자표(판 위의 자리 번호 등). 늘 카메라를 본다.
export function disc(THREE, text, { size = 0.4, color = '#1b2340', bg = '#ffffff', edge = '#c9d3ea' } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fillStyle = bg; g.fill(); g.lineWidth = 6; g.strokeStyle = edge; g.stroke();
  g.fillStyle = color; g.font = '800 78px Pretendard, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 64, 69);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false }));
  s.scale.set(size, size, 1); s.renderOrder = 8; return s;
}
