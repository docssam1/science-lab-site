// 중·고등 3D 실험의 공용 틀: 조건 고르기 → 실행 → 값 읽기 → 표에 적기, 그리고 자동 모드.
// 실험 파일(labs/*.js)은 spec만 만든다. 표의 숫자는 교재의 탐구 표를 그대로 쓴다.
import { autoRun } from '../v2/auto-run.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 교재의 글 표시 _{아래} · ^{위}를 표·값·조건 단추에서도 쓴다(study.js fmt와 같은 규칙, 먼저 escape).
const mk = (s) => esc(s).replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>');

export async function mountLabFrame(el, spec, opts = {}) {
  let engine = null, kit = null, glass = null, props = {}, THREE = null, stage = null, model = null;
  try {
    [engine, kit, glass, props] = await Promise.all([import('../engine.js'), import('../scenes/_kit.js'), import('../scenes/glassware.js'), import('./labs/props.js?v=2')]);
    THREE = kit.THREE;
    if (!engine.Stage.canWebGL()) engine = null;
  } catch (e) { console.error(e); engine = null; }
  if (!el.isConnected) return { dispose() {} };

  let state = { ...spec.initial }, running = false, ran = false, written = false, t = 0, dead = false, auto = null, timer = null;
  const rows = (opts.rows || []).slice();
  el.innerHTML = `<div class="lab-stage">${spec.controls.map((c) => `<div class="modes" role="group" aria-label="${esc(c.label)}"><span class="lab-lbl">${mk(c.label)}</span>${c.options.map(([v, label]) => `<button type="button" data-key="${esc(c.key)}" data-value="${esc(v)}">${mk(label)}</button>`).join('')}</div>`).join('')}
      <div class="lab3d">${engine ? `<canvas aria-label="${esc(spec.aria)}"></canvas>` : '<p class="lab3d-none">이 기기에서는 3D 화면을 켤 수 없어요. 단추를 누르면 값은 똑같이 읽을 수 있어요.</p>'}</div>
      ${spec.note ? `<p class="lab-note">${esc(spec.note)}</p>` : ''}</div>
    <div class="lab-side">
      <p class="lab3d-tip" data-tip aria-live="polite"></p>
      <ul class="lab-read">${spec.readouts.map(([k, label]) => `<li><b>${mk(label)}</b><span data-r="${esc(k)}">?</span></li>`).join('')}</ul>
      <div class="lab3d-btns"><button type="button" class="btn primary" data-run></button>${(spec.extra || []).map((x, i) => `<button type="button" class="btn" data-extra="${i}" disabled>${esc(x.label)}</button>`).join('')}<button type="button" class="btn" data-record disabled>표에 적기</button><button type="button" class="btn" data-reset>처음부터</button></div>
      <div class="lab-result"><table class="lab-table"><thead><tr>${spec.columns.map((c) => `<th>${mk(c)}</th>`).join('')}</tr></thead><tbody></tbody></table>${spec.after ? '<div class="lab-after" data-after></div>' : ''}</div>
    </div>`;

  // 세로로 긴 장치(스탠드·낙하)는 화면을 세로로 길게 쓴다
  el.classList.toggle('is-tall', spec.shape === 'tall');
  const $ = (q) => el.querySelector(q), tip = (s) => { $('[data-tip]').textContent = s; };
  const run = $('[data-run]'), record = $('[data-record]');

  if (engine) {
    try {
      stage = new engine.Stage($('canvas'));
      model = spec.scene.build({ THREE, ...kit, ...glass, ...props });
      stage.root.add(model);
      stage.setView(spec.scene.view);
      // 휴대폰에서는 이름표를 작게(글자 11~12px). 공용 엔진은 두고, 그리기 직전에 이 실험실의 이름표만 한 번 더 맞춘다.
      const draw = stage.renderer.render.bind(stage.renderer), cv = stage.canvas;
      stage.renderer.render = (scene, camera) => {
        if (innerWidth <= 600) kit.fitLabels(scene, camera, cv.clientHeight, 26, 34, cv.clientWidth);
        draw(scene, camera);
      };
    } catch (e) { console.error(e); $('canvas')?.remove(); stage?.dispose(); stage = null; model = null; }
  }

  // 3D 화면의 높이 한계 = 창 높이 - 화면 위에 놓인 것 - 아래 고정 줄. study.css가 --lab-fit으로 읽는다.
  let seen = [0, 0];
  const fit = () => {
    const box = $('.lab3d');
    if (dead || !el.isConnected || !box) return;
    const bar = document.querySelector('.st-nav')?.offsetHeight ?? 0;
    const measure = () => innerHeight - (box.getBoundingClientRect().top + scrollY) - bar - 8;
    let room = measure();
    // 가장 작은 3D 화면도 못 들어가면 독쌤 말풍선을 3D 화면 아래(할 일 칸 맨 위)로 옮긴다
    const talk = el.parentElement?.querySelector(':scope > .st-talk.slim');
    if (room < 220 && talk) { $('.lab-side').prepend(talk); room = measure(); }
    el.style.setProperty('--lab-fit', `${Math.max(220, Math.floor(room))}px`);
    seen = [innerWidth, innerHeight];
  };
  // 휴대폰에서 주소창이 접히며 높이만 조금 바뀌는 것은 따라가지 않는다(밀어 올리는 동안 화면이 출렁이지 않게).
  const refit = () => { if (innerWidth === seen[0] && Math.abs(innerHeight - seen[1]) < 120 && matchMedia('(pointer: coarse)').matches) return; fit(); };
  addEventListener('resize', refit);
  fit();
  document.fonts?.ready.then(fit);

  const show = () => { model?.userData.set(state, t, { running, ran }); };
  const read = () => {
    const v = ran ? spec.read(state) : running && spec.live ? spec.live(state, t) : null;
    spec.readouts.forEach(([k]) => { $(`[data-r="${k}"]`).innerHTML = mk(v?.[k] ?? '?'); });
  };
  const press = () => {
    el.querySelectorAll('[data-key]').forEach((b) => b.setAttribute('aria-pressed', String(String(state[b.dataset.key]) === b.dataset.value)));
    run.textContent = typeof spec.runLabel === 'function' ? spec.runLabel(state) : spec.runLabel;
  };
  const buttons = () => {
    run.disabled = running;
    record.disabled = running || !ran || written;
    el.querySelectorAll('[data-extra]').forEach((b) => { const x = spec.extra[Number(b.dataset.extra)]; b.disabled = !x.enabled(state, { running, ran, t }); b.hidden = x.visible ? !x.visible(state, { running, ran }) : false; });
  };
  const drawRows = () => {
    const sorted = rows.slice().sort((a, b) => a.order - b.order);
    $('tbody').innerHTML = sorted.length ? sorted.map((r) => `<tr>${r.cells.map((c, i) => (i ? `<td>${mk(c)}</td>` : `<th scope="row">${mk(c)}</th>`)).join('')}</tr>`).join('')
      : `<tr><td colspan="${spec.columns.length}" class="lab-empty">실행한 뒤 「표에 적기」를 눌러요.</td></tr>`;
    if (spec.after) $('[data-after]').innerHTML = spec.after(sorted);
  };
  const pick = () => {
    clearInterval(timer); running = false; ran = false; written = false; t = 0;
    press(); show(); read(); buttons(); tip(spec.tips.ready(state));
  };
  const done = () => {
    running = false; ran = true;
    clearInterval(timer); show(); read(); buttons(); tip(spec.tips.done(state));
  };
  const step = (dt) => {
    t += dt; show(); read();
    if (t >= spec.duration(state)) done(); else buttons();
  };
  run.onclick = () => {
    if (running || dead) return;
    state = { ...state, ...spec.reset?.() };
    running = true; ran = false; written = false; t = 0; press(); buttons(); show(); read(); tip(spec.tips.running(state));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { t = spec.duration(state); done(); return; }
    if (!stage) timer = setInterval(() => { if (!dead) step(0.1); }, 100);
  };
  record.onclick = () => {
    if (running || !ran) return;
    const row = spec.row(state), i = rows.findIndex((r) => r.id === row.id);
    if (i >= 0) rows[i] = row; else rows.push(row);
    written = true; drawRows(); buttons(); opts.onRecord?.(rows.slice());
  };
  el.querySelectorAll('[data-extra]').forEach((b) => { b.onclick = () => { const x = spec.extra[Number(b.dataset.extra)]; state = { ...state, ...x.apply(state, t) }; tip(x.tip); show(); buttons(); }; });
  $('[data-reset]').onclick = () => { state = { ...state, ...spec.reset?.() }; pick(); };
  el.querySelectorAll('[data-key]').forEach((b) => {
    b.onclick = () => {
      const c = spec.controls.find((x) => x.key === b.dataset.key);
      const value = c.options.find(([v]) => String(v) === b.dataset.value)[0];
      state = { ...state, ...spec.reset?.(), [b.dataset.key]: value };
      pick();
    };
  });
  // 실행이 끝난 뒤에도 움직임이 이어지는 실험(원운동의 끈 끊기 등)은 spec.idle로 알린다.
  let idle = 0;
  if (stage) stage.update = (dt) => {
    if (dead) return;
    if (running) step(dt);
    else if (ran && spec.idle?.(state)) { idle += dt; t = spec.duration(state) + idle; show(); }
    else idle = 0;
  };

  const dispose = () => { if (dead) return; dead = true; auto?.dispose(); removeEventListener('resize', refit); clearInterval(timer); stage?.dispose(); };
  if (engine) engine.watchDetached(el, dispose);
  pick(); drawRows();

  // 자동 모드: 조건을 하나씩 골라 실행하고 표에 적는다.
  auto = autoRun(el, {
    host: $('.lab3d-btns'), say: tip,
    script: async (c) => {
      for (const want of spec.autoList) {
        for (const [key, value] of Object.entries(want)) c.click(`[data-key="${key}"][data-value="${value}"]`);
        if (!Object.keys(want).length) c.click('[data-reset]');
        await c.wait(900);
        c.click('[data-run]');
        await c.until(() => ran, (spec.duration(state) + 4) * 1000);
        await c.wait(700);
        c.click('[data-record]');
        await c.wait(900);
        if (spec.afterRecord) await spec.afterRecord(c, want);
      }
      c.say(spec.autoEnd);
    },
  });
  return { dispose, rows: () => rows.slice() };
}
