// 계통 연계도. 마디 자리는 학년(가로)과 줄(세로)로 계산하고, 화살표는 마디 사이 빈 길로만 다닌다.
import * as G from './graph.js?v=3';

const { esc } = G;
const $ = (s, el = document) => el.querySelector(s);
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const SVG = 'http://www.w3.org/2000/svg';

const dots = n => (n ? `<span class="mp-dots" aria-hidden="true">${[1, 2, 3].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>` : '');
const DEGREE_TEXT = ['', '알면 쉬워요', '꼭 한 가지', '꼭 두 가지 이상'];
const gradeName = g => (g === '고등' ? '고등' : g);
// 마디 위에서는 짧은 이름으로 읽히게 한다. 온전한 이름은 옆 칸에 보인다
const SHORT = { 'expression': '일차방정식', 'inverse': '정비례, 반비례', 'linear': '일차함수', 'quadratic': '이차함수', 'root': '제곱근', 'decimal-div': '소수 나눗셈', 'volume': '부피', 'area': '넓이', 'integer': '정수와 유리수', 'chance': '확률', 'pie': '원그래프', 'frac-decimal': '분수, 소수', 'simultaneous': '연립방정식', 'calculus': '미분, 적분' };
const nodeSub = i => (i.kind === 'high' ? '통합과학' : i.kind === 'contest' ? '우리 대회 교실' : i.sem);

// 마디 위에 얹는 수학 문. 필요한 수학이 없으면 만들지 않는다
function gateHtml(m) {
  if (!m.degree) return '';
  const list = m.must.length ? m.must : m.help;
  const shown = list.slice(0, 2), rest = list.length - shown.length;
  const word = m.status ? G.STATUS_TEXT[m.status] : (m.must.length ? '' : '알면 쉬워요');
  return `<span class="mp-gate${m.status ? ` s-${m.status}` : ''}${m.must.length ? '' : ' is-help'}">
    ${shown.map(t => `<span class="mp-topic"><em>${gradeName(t.grade)}</em> ${esc(SHORT[t.id] || t.name)}</span>`).join('')}
    <span class="mp-gatefoot">${dots(m.degree)}${rest > 0 ? `<span>외 ${rest}</span>` : ''}${word ? `<b>${word}</b>` : ''}</span>
  </span>`;
}
function gateSpoken(m) {
  if (!m.degree) return '';
  const list = m.must.length ? m.must : m.help;
  return `. ${m.must.length ? '꼭 필요한 수학' : '알면 쉬운 수학'} ${list.map(t => `${t.grade} ${t.name}`).join(', ')}${m.status ? `, ${G.STATUS_TEXT[m.status]}` : ''}`;
}

/* ───────── 배치와 화살표 ───────── */

const TRACK = 7; // 세로 가닥 사이의 가장 좁은 간격

// 겹치는 구간끼리는 다른 가닥을 준다. 같은 무리(한 목표로 모이거나 한 출발에서 갈라지는 선)는 한 가닥
function lanes(groups) {
  const used = [];
  for (const g of [...groups.values()].sort((a, b) => a.lo - b.lo || a.hi - b.hi)) {
    let k = 0;
    while (used[k]?.some(o => o.lo <= g.hi && g.lo <= o.hi)) k++;
    (used[k] ||= []).push(g);
    g.track = k;
  }
  return used.length;
}

// bands: [{label, nodes:[{id, ghost}]}] 를 학년 열에 놓고 edges를 잇는다
function drawGrid(canvas, { bands, edges, cols, width, make, compact = false, tight = false, done = new Set(), statusOf = () => null, pill = null, header = true }) {
  canvas.replaceChildren();
  const headH = header ? (compact ? 36 : tight ? 30 : 40) : 0;

  const items = new Map();
  const rows = [];
  bands.forEach((band, bi) => {
    const perCol = new Map();
    for (const n of [...band.nodes].sort((a, b) => G.timeKey(a.id) - G.timeKey(b.id))) {
      const c = cols.indexOf(G.column(n.id));
      if (c < 0) continue;
      const slot = perCol.get(c) || 0;
      perCol.set(c, slot + 1);
      items.set(n.id, { ...n, c, band: bi, slot });
    }
    const count = Math.max(1, ...perCol.values());
    for (let s = 0; s < count; s++) rows.push({ band: bi, slot: s, gateH: 0, nodeH: 0 });
  });
  const all = [...items.values()];
  for (const it of all) {
    it.r = rows.findIndex(r => r.band === it.band && r.slot === it.slot);
    it.el = make(it);
    it.hasGate = !!it.el.querySelector('.mp-gate');
  }

  // 길의 모양은 행과 열만으로 먼저 정한다
  const clear = (r, c1, c2) => !all.some(it => it.r === r && it.c > c1 && it.c < c2);
  const routes = edges.filter(e => items.has(e.from) && items.has(e.to)).map(e => {
    const a = items.get(e.from), b = items.get(e.to);
    const down = b.r > a.r;
    let type = 'near', chan = null;
    if (a.ghost) { type = 'rise'; chan = a.r; }
    else if (a.c === b.c) {
      if (down && !all.some(it => it.c === a.c && it.r > a.r && it.r < b.r)) type = 'drop';
      else { type = 'side'; chan = down ? a.r + 1 : a.r; }
    } else if (b.c !== a.c + 1 && !clear(a.r, a.c, b.c)) {
      if (clear(b.r, a.c, b.c) && !b.hasGate) type = 'low';
      else { type = 'via'; chan = b.r < a.r ? a.r : b.r; }
    }
    return { e, a, b, type, chan, down };
  });

  // 열 사이를 지나는 세로 가닥을 센 다음, 모자란 사이만 넓힌다
  const into = cols.map(() => new Map()), outof = cols.map(() => new Map());
  const span = (map, key, ...ys) => {
    const g = map.get(key) || { lo: Infinity, hi: -Infinity };
    g.lo = Math.min(g.lo, ...ys); g.hi = Math.max(g.hi, ...ys);
    map.set(key, g);
    return g;
  };
  for (const t of routes) {
    const { a, b, type, chan, e } = t;
    const by = b.r - (b.hasGate ? .3 : 0);
    if (type === 'near') t.mg = span(into[b.c], e.to, a.r, by);
    if (type === 'side' || type === 'rise') t.mg = span(into[b.c], e.to, chan - .5, by);
    if (type === 'via') { t.mg = span(into[b.c], e.to, chan - .5, by); t.og = span(outof[a.c], e.from, a.r, chan - .5); }
    if (type === 'low') t.og = span(outof[a.c], e.from, a.r, by);
  }
  const nIn = into.map(lanes), nOut = outof.map(lanes);
  const padIn = compact ? 9 : 15, padOut = 7;
  const base = compact ? 20 : tight ? 28 : 36;
  const gutter = cols.map((_, i) => {
    const left = i && nOut[i - 1] ? padOut + nOut[i - 1] * TRACK : 0;
    const right = nIn[i] ? padIn + (nIn[i] - 1) * TRACK + 2 : 0;
    return Math.max(i ? base : compact ? 14 : 22, left + right);
  });
  const tail = compact ? 10 : 14;
  const sum = gutter.reduce((x, y) => x + y, tail);
  const [minW, maxW] = compact ? [98, 150] : tight ? [86, 150] : [106, 150];
  const nodeW = Math.floor(Math.min(maxW, Math.max(minW, (width - sum) / cols.length)));
  const colX = [];
  gutter.reduce((x, g, i) => { colX[i] = x + g; return x + g + nodeW; }, 0);
  const total = colX[cols.length - 1] + nodeW + tail;
  canvas.style.width = `${total}px`;

  for (const it of all) {
    it.x = colX[it.c];
    it.el.style.width = `${nodeW}px`;
    it.el.style.left = `${it.x}px`;
    canvas.append(it.el);
    const gate = it.el.querySelector('.mp-gate');
    it.gateH = gate ? gate.offsetHeight : 0;
    it.nodeH = it.el.offsetHeight - it.gateH;
    rows[it.r].gateH = Math.max(rows[it.r].gateH, it.gateH);
    rows[it.r].nodeH = Math.max(rows[it.r].nodeH, it.nodeH);
  }

  // 가로 자리: 세로 가닥의 x
  const lastIn = c => colX[c] - padIn;
  for (const t of routes) {
    const { a, b } = t;
    if (t.mg) t.mx = lastIn(b.c) - t.mg.track * TRACK;
    if (t.og) t.ox = colX[a.c] + nodeW + padOut + t.og.track * TRACK;
    t.vx = a.x + nodeW - (compact ? 12 : 18); // 위아래로 드나드는 자리
  }

  // 줄 사이의 빈 길에 가로 가닥을 나눈다
  const tracks = rows.map(() => []);
  for (const t of routes) {
    if (t.chan == null) continue;
    const from = t.type === 'via' ? t.ox : t.vx;
    const sp = [Math.min(from, t.mx), Math.max(from, t.mx)];
    const list = tracks[t.chan] || tracks[t.chan = rows.length - 1];
    const busy = l => l.some(o => o.from !== t.e.from && o.to !== t.e.to && o.sp[0] <= sp[1] && sp[0] <= o.sp[1]);
    let k = 0;
    while (list[k] && busy(list[k])) k++;
    (list[k] ||= []).push({ from: t.e.from, to: t.e.to, sp });
    t.track = k;
  }
  const step = compact ? TRACK : tight ? 17 : 21; // 가로 가닥 사이에는 이름표가 들어갈 만큼
  const labelH = compact ? 24 : tight ? 18 : 30;
  const labels = [];
  let y = headH;
  bands.forEach((band, bi) => {
    const label = h(band.go ? 'button' : 'div', `mp-lane${band.ghost ? ' is-ghost' : ''}`, `<span>${esc(band.label)}</span>`);
    if (band.go) { label.type = 'button'; label.dataset.strand = band.go; label.setAttribute('aria-label', `${band.label} 연계도 펼치기`); }
    label.style.top = `${y}px`;
    canvas.append(label);
    labels.push({ x: 0, y, w: label.firstElementChild.offsetWidth + 18, h: labelH });
    y += labelH;
    rows.forEach((row, ri) => {
      if (row.band !== bi) return;
      const n = tracks[ri].length;
      const drop = !compact && routes.some(t => t.type === 'drop' && t.b.r === ri);
      const channel = Math.max(compact ? 10 : drop ? 30 : tight ? 14 : 22, n * step + (compact ? 6 : 8));
      row.chanTop = y + (channel - (n - 1) * step) / 2;   // 이 줄 위의 빈 길
      y += channel;
      row.gateTop = y;
      row.nodeTop = y + row.gateH;
      y = row.nodeTop + row.nodeH;
    });
    y += compact ? 6 : tight ? 3 : 10;
  });
  const height = Math.ceil(y + 8);
  canvas.style.height = `${height}px`;
  for (const it of all) {
    const row = rows[it.r];
    it.top = row.nodeTop - it.gateH;
    it.h = it.gateH + it.nodeH;
    it.el.style.top = `${it.top}px`;
    it.midY = row.nodeTop + Math.min(it.nodeH / 2, compact ? 16 : 26);
    it.inY = it.gateH ? row.nodeTop - it.gateH / 2 : it.midY;
  }

  // 학년 바탕과 머리
  const edge = i => (i <= 0 ? 0 : i >= cols.length ? total : colX[i] - gutter[i] / 2);
  cols.forEach((col, i) => {
    const bg = h('div', `mp-col ${col <= 6 ? 'el' : col <= 9 ? 'mi' : 'hi'}${i % 2 ? ' odd' : ''}`);
    bg.style.cssText = `left:${edge(i)}px;width:${edge(i + 1) - edge(i)}px;height:${height}px`;
    canvas.prepend(bg);
    if (header) {
      const t = h('div', 'mp-grade', G.colLabel(col));
      t.style.cssText = `left:${colX[i]}px;width:${nodeW}px`;
      canvas.append(t);
    }
  });

  // 화살표
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', 'mp-lines');
  svg.setAttribute('width', total);
  svg.setAttribute('height', height);
  svg.setAttribute('aria-hidden', 'true');
  const uid = `a${Math.random().toString(36).slice(2, 7)}`;
  svg.innerHTML = `<defs>${['none', 'ready', 'soon', 'first', 'cross'].map(k => `<marker id="${uid}-${k}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="${compact ? 6 : 8}" markerHeight="${compact ? 6 : 8}" markerUnits="userSpaceOnUse" orient="auto"><path class="mp-head k-${k}" d="M0 0 8 4 0 8z"/></marker>`).join('')}</defs>`;
  const dot = (cls, x, yy, r, data) => {
    const c = document.createElementNS(SVG, 'circle');
    c.setAttribute('cx', x); c.setAttribute('cy', yy); c.setAttribute('r', r);
    c.setAttribute('class', cls);
    Object.assign(c.dataset, data);
    svg.append(c);
  };
  const merges = new Map();
  const starts = [];

  for (const t of routes) {
    const { e, a, b, type, mx, ox, vx } = t;
    const ex = b.x - 1, ey = b.inY, sy = a.midY, ax = a.x + nodeW;
    const cy = t.chan == null ? 0 : rows[t.chan].chanTop + t.track * step;
    let pts;
    if (type === 'drop') pts = [[vx, a.top + a.h], [vx, b.top - 1]];
    else if (type === 'side') pts = [[vx, t.down ? a.top + a.h : a.top], [vx, cy], [mx, cy], [mx, ey], [ex, ey]];
    else if (type === 'rise') pts = [[vx, a.top], [vx, cy], [mx, cy], [mx, ey], [ex, ey]];
    else if (type === 'near') pts = [[ax, sy], [mx, sy], [mx, ey], [ex, ey]];
    else if (type === 'low') pts = [[ax, sy], [ox, sy], [ox, ey], [ex, ey]];
    else pts = [[ax, sy], [ox, sy], [ox, cy], [mx, cy], [mx, ey], [ex, ey]];
    t.pts = pts;
    const status = statusOf(e.to);
    const cross = e.kind === 'cross' || a.ghost;
    const key = status || (cross ? 'cross' : 'none');
    t.key = key;
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', round(pts, compact ? 3 : 6));
    path.setAttribute('class', `mp-edge k-${key}${cross ? ' is-cross' : ''}`);
    path.setAttribute('marker-end', `url(#${uid}-${key})`);
    path.dataset.from = e.from;
    path.dataset.to = e.to;
    svg.append(path);
    if (a.ghost) starts.push({ x: pts[0][0], y: pts[0][1] - (compact ? 3 : 4.5), key, from: e.from, to: e.to }); // 마디에 가리지 않게 바로 위에
    if (type !== 'drop') {
      const m = merges.get(e.to) || { n: 0, x: mx ?? ox, y: ey, status };
      m.n++;
      merges.set(e.to, m);
    }
  }
  for (const [to, m] of merges) if (m.n > 1 && !compact) dot(`mp-merge k-${m.status || 'none'}`, m.x, m.y, 4, { to });
  for (const s of starts) dot(`mp-start k-${s.key}`, s.x, s.y, compact ? 3 : 4, { from: s.from, to: s.to });
  canvas.insertBefore(svg, canvas.querySelector('.mp-node, .mp-mini'));
  if (pill) placePills(canvas, routes, all, labels, { nodeW, total, height, headH, make: pill });
  for (const id of done) items.get(id)?.el.classList.add('is-done');
  return { items, height, width: total };
}

// 화살표 위 수학 이름표. 마디, 다른 선, 다른 이름표를 피해 놓는다. 자리가 없으면 점만, 그래도 없으면 생략
function placePills(canvas, routes, nodes, labels, { nodeW, total, height, headH, make }) {
  const segs = [];
  routes.forEach((t, i) => {
    for (let k = 1; k < t.pts.length; k++) {
      const [x1, y1] = t.pts[k - 1], [x2, y2] = t.pts[k];
      if (Math.abs(x1 - x2) + Math.abs(y1 - y2) < 1) continue;
      segs.push({ i, flat: Math.abs(y1 - y2) < .5, x1: Math.min(x1, x2), x2: Math.max(x1, x2), y1: Math.min(y1, y2), y2: Math.max(y1, y2), end: k === t.pts.length - 1, endX: x2, endY: y2 });
    }
  });
  const solid = [...nodes.map(n => ({ x: n.x, y: n.top, w: nodeW, h: n.h })), ...labels, { x: 0, y: 0, w: total, h: headH }];
  const placed = [];
  const hit = (a, b, pad) => a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad;
  const free = (r, i) => r.x >= 1 && r.y >= 0 && r.x + r.w <= total - 1 && r.y + r.h <= height
    && !solid.some(o => hit(r, o, 1))
    && !placed.some(o => hit(r, o, 2))
    && !segs.some(s => s.i !== i && hit(r, { x: s.x1, y: s.y1, w: s.x2 - s.x1, h: s.y2 - s.y1 }, .5));

  const longest = i => Math.max(0, ...segs.filter(s => s.i === i && s.flat).map(s => s.x2 - s.x1));
  const order = routes.map((t, i) => i).sort((a, b) => longest(b) - longest(a));
  for (const i of order) {
    const t = routes[i];
    const el = make(t);
    if (!el) continue;
    canvas.append(el);
    const own = segs.filter(s => s.i === i);
    let spot = null;
    for (const form of ['full', 'dots', 'tall']) {
      el.dataset.form = form;
      const w = el.offsetWidth, hh = el.offsetHeight, upright = form === 'tall';
      // 긴 구간부터, 도착 쪽에 가까운 자리부터
      const list = own.filter(s => (upright ? !s.flat : s.flat || form === 'full' && t.type === 'drop'))
        .sort((a, b) => (b.x2 - b.x1 + b.y2 - b.y1) - (a.x2 - a.x1 + a.y2 - a.y1));
      for (const s of list) {
        const alongX = s.flat;
        const lo = (alongX ? s.x1 + w / 2 : s.y1 + hh / 2) + 2;
        const hiCut = s.end ? 9 : 2; // 화살촉 자리는 남긴다
        const hi = (alongX ? s.x2 - w / 2 : s.y2 - hh / 2) - hiCut;
        const fixed = !alongX && form === 'full';
        const tries = [];
        if (fixed) tries.push((s.y1 + s.y2) / 2);
        else for (let v = hi; v >= lo; v -= 4) tries.push(v);
        for (const v of tries) {
          const r = alongX ? { x: v - w / 2, y: s.y1 - hh / 2, w, h: hh } : { x: s.x1 - w / 2, y: v - hh / 2, w, h: hh };
          if (free(r, i)) { spot = r; break; }
        }
        if (spot) break;
      }
      if (spot) break;
    }
    if (!spot) { el.remove(); continue; }
    el.style.left = `${spot.x}px`;
    el.style.top = `${spot.y}px`;
    placed.push(spot);
  }
}

// 꺾은 점들을 모서리가 둥근 길로
function round(points, r) {
  const p = points.filter((q, i) => !i || Math.abs(q[0] - points[i - 1][0]) > .5 || Math.abs(q[1] - points[i - 1][1]) > .5);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length - 1; i++) {
    const [ax, ay] = p[i - 1], [bx, by] = p[i], [cx, cy] = p[i + 1];
    const la = Math.hypot(bx - ax, by - ay), lc = Math.hypot(cx - bx, cy - by);
    const k = Math.min(r, la / 2, lc / 2);
    d += ` L${bx - ((bx - ax) / la) * k} ${by - ((by - ay) / la) * k} Q${bx} ${by} ${bx + ((cx - bx) / lc) * k} ${by + ((cy - by) / lc) * k}`;
  }
  const last = p[p.length - 1];
  return `${d} L${last[0]} ${last[1]}`;
}

/* ───────── 화면 ───────── */

export async function mount(el, { params, go, state }) {
  await G.useCss('map');
  const moved = G.migrateState(state.get());
  if (moved) state.set(moved);
  const saved = state.get();
  // 지금 과정이 있으면 그 범위 밖의 단원은 흐리게(숨기지 않는다)
  const course = G.currentCourse(saved);
  const inCourse = course && new Set(G.courseUnits(course));
  const fades = () => !!inCourse && (strand === 'all' || strand === course.strand);
  const wantUnit = params.get('unit');
  const info0 = wantUnit && G.nodeInfo(wantUnit);
  let strand = params.get('strand') || info0?.strand || saved.strand || 'phy';
  if (strand !== 'all' && !G.strandById(strand)) strand = 'phy';
  let math = saved.math ?? null;
  let sel = info0 ? wantUnit : null;
  let step = null, opened = null, STEPS = null;
  const done = () => new Set(state.get().done || []);
  const narrow = matchMedia('(max-width: 819px)');

  el.innerHTML = `
    <div class="mp-top">
      <div><h1>계통 연계도</h1><p class="pt-lead">한 줄기의 단원이 어떻게 이어지는지, 들어가기 전에 어떤 수학이 필요한지 함께 봐요.</p></div>
      <button type="button" class="pt-btn mp-print-btn">인쇄</button>
    </div>
    <div class="mp-bar">
      <div class="mp-tabs" role="group" aria-label="줄기 고르기">
        ${[...G.STRANDS, { id: 'all', name: '한눈에' }].map(s => `<button type="button" data-tab="${s.id}" style="--c:var(--${s.id === 'all' ? 'navy' : s.id})">${s.name}</button>`).join('')}
      </div>
      <label class="pt-field mp-math">지금 수학 진도<select>${G.mathOptions(math)}</select></label>
    </div>
    <div class="mp-legend"></div>
    <div class="mp-frame"><div class="mp-canvas"></div></div>
    <aside class="mp-panel" hidden aria-label="고른 단원"></aside>
    <p class="mp-status" role="status" aria-live="polite"></p>`;
  const frame = $('.mp-frame', el), canvas = $('.mp-canvas', el), panel = $('.mp-panel', el);

  const statusOf = id => G.unitMath(id, math).status;

  function legend() {
    const deg = `<span class="mp-leg"><b>필요한 수학</b>${[1, 2, 3].map(n => `<span>${dots(n)}${DEGREE_TEXT[n]}</span>`).join('')}</span>`;
    const st = math == null
      ? '<span class="mp-leg mp-hint">지금 수학 진도를 고르면 배운 수학인지 화살표에 보여요.</span>'
      : `<span class="mp-leg">${Object.entries(G.STATUS_TEXT).map(([k, t]) => `<span><svg width="30" height="8" aria-hidden="true"><path class="mp-edge k-${k}" d="M0 4H30"/></svg>${t}</span>`).join('')}</span>`;
    const range = fades() ? `<span class="mp-leg"><span><i class="mp-outkey" aria-hidden="true"></i>흐린 단원은 지금 과정(${esc(G.courseName(course))}) 밖이에요.</span></span>` : '';
    $('.mp-legend', el).innerHTML = deg + st + range;
  }

  function nodeButton(it) {
    const i = G.nodeInfo(it.id), m = G.unitMath(it.id, math), isDone = done().has(it.id);
    const b = h('button', `mp-node k-${i.kind}${it.ghost ? ' is-ghost' : ''}`);
    b.type = 'button';
    b.dataset.id = it.id;
    b.style.setProperty('--c', `var(--${i.strand})`);
    const note = isDone ? '<span class="mp-done">끝냈어요</span>' : i.kind === 'unit' && !i.written ? '<span class="mp-wait">준비 중</span>' : '';
    b.innerHTML = `${it.ghost ? '' : gateHtml(m)}<span class="mp-card">
      <span class="mp-sem">${it.ghost ? `<span class="mp-from">${G.strandById(i.strand).name}</span> ` : ''}${narrow.matches && !document.getElementById('gf-sheet') && i.kind !== 'contest' ? `${G.colLabel(G.column(it.id))} ` : ''}${nodeSub(i)}</span>
      <strong>${esc(i.title)}</strong>${note}</span>`;
    b.setAttribute('aria-label', `${nodeSub(i)} ${i.title}${it.ghost ? `, ${G.strandById(i.strand).name} 줄기` : ''}${isDone ? ', 끝냈어요' : ''}${it.ghost ? '' : gateSpoken(m)}`);
    b.setAttribute('aria-pressed', sel === it.id);
    if (isDone) b.classList.add('is-done');
    return b;
  }
  function miniButton(it) {
    const i = G.nodeInfo(it.id), m = G.unitMath(it.id, math);
    const b = h('button', `mp-mini k-${i.kind}`);
    b.type = 'button';
    b.dataset.id = it.id;
    b.style.setProperty('--c', `var(--${i.strand})`);
    b.innerHTML = `<strong>${esc(i.title)}</strong>${m.degree ? `<span class="mp-minidot${m.status ? ` s-${m.status}` : ''}">${dots(m.degree)}</span>` : ''}`;
    b.setAttribute('aria-label', `${nodeSub(i)} ${i.title}${gateSpoken(m)}`);
    return b;
  }

  // 화살표 위 이름표: 도착 단원에 꼭 필요한 수학 가운데 가장 높은 것 하나
  function pillButton(t) {
    const m = G.unitMath(t.e.to, math);
    if (!m.must.length || G.nodeInfo(t.e.to).kind === 'contest' && G.nodeInfo(t.e.from).kind !== 'contest') return null;
    const top = m.must.at(-1);
    const b = h('button', `mp-pill k-${t.key}`, `<span class="mp-pillname">${esc(SHORT[top.id] || top.name)}</span>${dots(m.degree)}`);
    b.type = 'button';
    Object.assign(b.dataset, { from: t.e.from, to: t.e.to, topic: top.id });
    b.setAttribute('aria-label', `${G.nodeInfo(t.e.from).title}에서 ${G.nodeInfo(t.e.to).title}로 갈 때 ${top.grade} ${top.name}${m.status ? `, ${G.STATUS_TEXT[m.status]}` : ''}. 수학 징검다리 열기`);
    b.title = `${top.grade} ${top.name}`;
    return b;
  }

  const bandsOf = graph => {
    const names = [...graph.strand.lanes, ...(graph.hasGhost ? ['다른 줄기에서 가져와요'] : [])];
    return names.map((label, k) => ({ label, ghost: k === graph.strand.lanes.length, nodes: graph.nodes.filter(n => n.lane === k) }));
  };
  const colsOf = ids => { const max = Math.max(...ids.map(G.column)); return G.COLUMNS.map(c => c.col).filter(c => c >= 3 && c <= max); };
  const overviewData = () => {
    const bands = [], edges = [], ids = [];
    for (const s of G.STRANDS) {
      const g = G.strandGraph(s.id);
      const own = g.nodes.filter(n => !n.ghost && G.nodeInfo(n.id).kind !== 'contest');
      bands.push({ label: s.name, go: s.id, nodes: own });
      const set = new Set(own.map(n => n.id));
      edges.push(...g.edges.filter(e => set.has(e.from) && set.has(e.to)));
      ids.push(...set);
    }
    return { bands, edges, cols: colsOf(ids) };
  };

  function renderGrid() {
    canvas.className = `mp-canvas${strand === 'all' ? ' is-all' : ''}`;
    const room = frame.clientWidth - 2;
    if (strand === 'all') {
      const d = overviewData();
      drawGrid(canvas, { ...d, width: room, make: miniButton, compact: true, statusOf });
      return;
    }
    const graph = G.strandGraph(strand);
    const cols = colsOf(graph.nodes.map(n => n.id));
    drawGrid(canvas, { bands: bandsOf(graph), edges: graph.edges, cols, width: room, make: nodeButton, done: done(), statusOf, pill: pillButton });
  }

  // 좁은 화면: 줄마다 위에서 아래로. 같은 자료를 세로 길로 다시 그린다
  function renderColumn() {
    canvas.className = 'mp-canvas is-column';
    canvas.removeAttribute('style');
    canvas.replaceChildren();
    if (strand === 'all') {
      for (const s of G.STRANDS) {
        const ids = G.strandGraph(s.id).nodes.filter(n => !n.ghost && G.nodeInfo(n.id).kind !== 'contest').map(n => n.id).sort((a, b) => G.timeKey(a) - G.timeKey(b));
        const sec = h('section', 'mp-brief');
        sec.style.setProperty('--c', `var(--${s.id})`);
        const cols = [...new Set(ids.map(G.column))];
        sec.innerHTML = `<h2><button type="button" data-strand="${s.id}">${s.name}<span>연계도 펼치기</span></button></h2>
          <ol>${cols.map(c => `<li><b>${G.colLabel(c)}</b><span>${ids.filter(id => G.column(id) === c).map(id => `<button type="button" data-id="${id}" data-go="${s.id}">${esc(G.nodeInfo(id).title)} ${dots(G.degree(id))}</button>`).join('')}</span></li>`).join('')}</ol>`;
        canvas.append(sec);
      }
      return;
    }
    const graph = G.strandGraph(strand);
    for (const band of bandsOf(graph)) {
      const list = band.nodes.filter(n => G.nodeInfo(n.id).kind !== 'contest').sort((a, b) => G.timeKey(a.id) - G.timeKey(b.id));
      if (list.length) canvas.append(chain(band, list, graph));
    }
    const contests = graph.nodes.filter(n => G.nodeInfo(n.id).kind === 'contest');
    if (contests.length) canvas.append(chain({ label: '대회' }, contests, graph));
  }
  function chain(band, list, graph) {
    const sec = h('section', `mp-chain${band.ghost ? ' is-ghost' : ''}`, `<h2>${esc(band.label)}</h2>`);
    const ol = h('ol');
    list.forEach((n, k) => {
      const li = h('li');
      const prev = list[k - 1];
      const linked = prev && graph.edges.some(e => e.from === prev.id && e.to === n.id);
      const others = graph.edges.filter(e => e.to === n.id && !(linked && e.from === prev.id)).map(e => G.nodeInfo(e.from).title);
      const m = G.unitMath(n.id, math);
      const b = nodeButton(n);
      const gate = b.querySelector('.mp-gate');
      const link = h('div', `mp-link${linked ? ' has-arrow' : ''}${m.status && !n.ghost ? ` s-${m.status}` : ''}`);
      if (gate) link.append(gate);
      if (linked || gate) li.append(link);
      li.append(b);
      if (others.length) li.append(h('p', 'mp-also', `${linked ? '함께 이어져요' : '앞에서 이어져요'}: ${others.map(esc).join(', ')}`));
      ol.append(li);
    });
    sec.append(ol);
    return sec;
  }

  function highlight() {
    let keepUp = null, keepDown = null;
    if (sel && strand !== 'all') {
      const i = G.nodeInfo(sel);
      if (i.kind === 'contest') { keepUp = new Set([sel, ...G.contestUnits(sel), ...(i.after ? [i.after] : [])]); keepDown = new Set([sel]); }
      else { keepUp = new Set([sel, ...G.ancestors(sel)]); keepDown = new Set([sel, ...G.descendants(sel)]); }
    }
    canvas.classList.toggle('has-sel', !!keepUp);
    for (const n of canvas.querySelectorAll('.mp-node[data-id], .mp-mini[data-id], .mp-brief button[data-id]')) n.classList.toggle('is-out', fades() && !inCourse.has(n.dataset.id));
    for (const n of canvas.querySelectorAll('.mp-node')) {
      const id = n.dataset.id;
      n.classList.toggle('dim', !!keepUp && !keepUp.has(id) && !keepDown.has(id));
      n.classList.toggle('sel', id === sel);
      n.setAttribute('aria-pressed', id === sel);
    }
    for (const p of canvas.querySelectorAll('.mp-lines .mp-edge, .mp-lines .mp-merge, .mp-lines .mp-start, .mp-pill')) {
      const { from, to } = p.dataset;
      const on = !!keepUp && (from ? (keepUp.has(from) && keepUp.has(to)) || (keepDown.has(from) && keepDown.has(to)) : keepUp.has(to) || keepDown.has(to));
      p.classList.toggle('dim', !!keepUp && !on);
      p.classList.toggle('on', on);
      if (on && p.matches('.mp-edge')) p.parentNode.append(p);
    }
    if (keepUp) canvas.querySelectorAll('.mp-lines circle').forEach(c => c.parentNode.append(c));
  }

  /* 옆 칸 */
  const mathList = id => {
    const m = G.unitMath(id, math);
    if (!m.degree) return '<p class="mp-none">따로 필요한 수학은 없어요.</p>';
    const row = (t, must) => `<li><p><button type="button" class="mp-topiclink" data-step="${t.id}">${t.grade} ${esc(t.name)}</button> <span class="mp-need">${must ? '꼭 필요해요' : '알면 쉬워요'}</span>${t.status ? ` <span class="mp-state s-${t.status}">${G.STATUS_TEXT[t.status]}</span>` : ''}</p><p class="mp-use">${esc(t.use)}</p></li>`;
    return `<ul class="mp-mathlist">${m.must.map(t => row(t, true)).join('')}${m.help.map(t => row(t, false)).join('')}</ul>`;
  };
  const linkList = (edges, key, empty) => edges.length
    ? `<ul class="mp-links">${edges.map(e => { const i = G.nodeInfo(e[key]); return `<li><button type="button" data-pick="${e[key]}">${esc(i.title)}<small>${i.strand !== G.nodeInfo(sel).strand ? `${G.strandById(i.strand).name} ` : ''}${nodeSub(i)}</small></button><p>${esc(e.why)}</p></li>`; }).join('')}</ul>`
    : `<p class="mp-none">${empty}</p>`;

  // 징검다리 한 장. 분수와 위아래 첨자는 교재와 같은 표시를 쓴다
  const fmt = text => esc(text)
    .replace(/\[\[(.+?)\/(.+?)\]\]/g, '<span class="mp-frac"><span>$1</span><span class="mp-sr"> 나누기 </span><span>$2</span></span>')
    .replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>');
  function stepBody() {
    const t = G.mathById(step), s = STEPS[step], status = G.mathStatus(step, math);
    const head = `${sel ? `<button type="button" class="mp-back">${esc(G.nodeInfo(sel).title)} 설명으로</button>` : ''}
      <p class="mp-sem">수학 징검다리, ${t.grade}</p><h2 tabindex="-1">${esc(s?.title || t.name)}</h2>
      ${status ? `<p><span class="mp-state s-${status}">${G.STATUS_TEXT[status]}</span></p>` : ''}`;
    if (!s) return `${head}<p class="mp-none">이 주제의 설명을 불러오지 못했어요.</p>`;
    return `${head}<p class="mp-q">${fmt(s.why)}</p>
      <h3>이렇게 해요</h3><ol class="mp-how">${s.how.map(x => `<li>${fmt(x)}</li>`).join('')}</ol>
      <h3>보기</h3><p>${fmt(s.eg.q)}</p><div class="mp-eg">${s.eg.a.map(x => `<p>${fmt(x)}</p>`).join('')}</div>
      <h3>과학에서 이렇게 써요</h3><p>${fmt(s.science)}</p>
      <h3>확인해요</h3><ol class="mp-quiz">${s.check.map(c => `<li><p>${fmt(c.q)}</p><details><summary>답 보기</summary><p><b>${fmt(c.a)}</b></p><p>${fmt(c.how)}</p></details></li>`).join('')}</ol>`;
  }

  function fillPanel() {
    if (step) {
      panel.innerHTML = `<button type="button" class="mp-close">닫기</button>${stepBody()}`;
      panel.setAttribute('aria-label', '수학 징검다리');
      panel.hidden = false;
      panel.scrollTop = 0;
      return;
    }
    panel.setAttribute('aria-label', '고른 단원');
    if (!sel) { panel.hidden = true; panel.replaceChildren(); frame.style.removeProperty('--under'); return; }
    const i = G.nodeInfo(sel), isDone = done().has(sel);
    let body;
    if (i.kind === 'contest') {
      const m = G.unitMath(sel, math);
      body = `<p class="mp-sem">${G.strandById(i.strand).name} 대회</p><h2 tabindex="-1">${esc(i.title)}</h2>
        <p class="mp-q">${m.must.length ? '영역마다 아래 단원에서 이어져요.' : ''}</p>
        <table class="mp-areas"><caption>영역과 이어지는 단원</caption><tbody>${i.areas.map(([name, ids]) => `<tr><th scope="row">${esc(name)}</th><td>${ids.map(id => `<button type="button" data-pick="${id}">${esc(G.nodeInfo(id).title)}</button>`).join('')}</td></tr>`).join('')}</tbody></table>
        <h3>필요한 수학</h3>${mathList(sel)}
        <div class="mp-actions"><button type="button" class="pt-btn primary" data-plan="${sel}">여기까지 설계하기</button>
        <a class="pt-btn" href="${esc(i.url)}" target="_blank" rel="noopener">우리 대회 교실 열기</a></div>
        <p class="mp-fine">지원 자격과 일정은 해마다 공고에서 확인해요.</p>`;
    } else {
      const unitTitle = i.kind === 'high' ? G.unitInfo(i.unit).title : '';
      body = `${i.cover ? `<img class="mp-cover" src="${i.cover.startsWith('https:') ? '' : '../'}${esc(i.cover)}" alt="" width="320" height="180">` : ''}
        <p class="mp-sem">${i.kind === 'high' ? `${esc(i.sem)} 「${esc(unitTitle)}」` : `${G.colLabel(G.column(sel))} ${esc(i.sem)}`}</p>
        <h2 tabindex="-1">${esc(i.title)}</h2>
        ${i.question ? `<p class="mp-q">${esc(i.question)}</p>` : ''}
        ${i.lessons.length ? `<ol class="mp-lessons">${i.lessons.map(l => `<li><span>${esc(l.no)}</span>${esc(l.title)}</li>`).join('')}</ol>` : '<p class="mp-none">이 단원 교재는 준비 중이에요.</p>'}
        <div class="mp-actions">
          <button type="button" class="pt-btn primary" data-plan="${sel}">여기까지 설계하기</button>
          ${i.ready ? `<a class="pt-btn" href="../textbook/?unit=${i.unit}">이 단원 교재 보기</a>` : ''}
          ${i.ready && !/^s\d\d-u\d\d$/.test(i.unit) ? `<a class="pt-btn" href="../study/?unit=${i.unit}">스스로 공부하기</a>` : ''}
          <button type="button" class="pt-btn" data-dict="${i.unit}">이 단원 낱말 보기</button>
        </div>
        <label class="mp-check"><input type="checkbox"${isDone ? ' checked' : ''}> 끝낸 단원이에요</label>
        <h3>앞에서 이어지는 것</h3>${linkList(G.edgesInto(sel), 'from', '여기서 시작해요.')}
        <h3>다음으로 이어지는 것</h3>${linkList(G.edgesFrom(sel), 'to', '이 줄의 마지막 단원이에요.')}
        ${G.backLinks(sel).length ? `<h3>다시 보면 좋은 것</h3><ul class="mp-links">${G.backLinks(sel).map(x => `<li><button type="button" data-pick="${x.other}">${esc(G.nodeInfo(x.other).title)}<small>${nodeSub(G.nodeInfo(x.other))}</small></button><p>${esc(x.why)}</p></li>`).join('')}</ul>` : ''}
        <h3>필요한 수학</h3>${mathList(sel)}`;
    }
    panel.innerHTML = `<button type="button" class="mp-close">닫기</button>${body}`;
    panel.hidden = false;
    panel.scrollTop = 0;
  }

  // 고른 마디가 옆 칸에 가리지 않게
  function reveal() {
    const node = sel && canvas.querySelector(`.mp-node[data-id="${sel}"]`);
    canvas.style.removeProperty('margin-right');
    if (!node || narrow.matches || panel.hidden) return;
    const edge = panel.getBoundingClientRect().left - 16;
    const covered = frame.getBoundingClientRect().right - edge;
    if (covered <= 0) return;
    canvas.style.marginRight = `${covered}px`;
    const over = node.getBoundingClientRect().right + 24 - edge;
    if (over > 0) frame.scrollBy({ left: over, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  async function openStep(topic, opener) {
    STEPS ||= await import('../data/path/math-steps.js').then(m => m.STEPS).catch(() => null) || {};
    step = topic;
    opened = opener;
    fillPanel(); reveal();
    $('h2', panel)?.focus({ preventScroll: true });
  }

  function select(id, { focus = false } = {}) {
    sel = id;
    step = null;
    highlight(); fillPanel(); reveal();
    if (id && focus) $('h2', panel)?.focus({ preventScroll: true });
    $('.mp-status', el).textContent = id ? `${G.nodeInfo(id).title}의 길을 보여 줘요.` : '';
  }
  function close() {
    const was = sel, back = step && opened;
    select(null);
    const target = back?.to ? `.mp-pill[data-from="${back.from}"][data-to="${back.to}"]` : `.mp-node[data-id="${was}"]`;
    canvas.querySelector(target)?.focus({ preventScroll: true });
  }

  function render() {
    el.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === strand));
    legend();
    const y = scrollY;
    narrow.matches ? renderColumn() : renderGrid();
    highlight(); fillPanel(); reveal();
    scrollTo(0, y);
  }

  function setStrand(id, pick = null) {
    strand = id;
    sel = pick;
    step = null;
    if (id !== 'all') state.set({ strand: id });
    frame.scrollLeft = 0;
    render();
  }

  el.addEventListener('click', ev => {
    const t = ev.target.closest('button');
    if (!t) return;
    if (t.dataset.tab) setStrand(t.dataset.tab);
    else if (t.dataset.strand) { setStrand(t.dataset.strand); scrollTo(0, 0); }
    else if (t.matches('.mp-mini')) { setStrand(G.nodeInfo(t.dataset.id).strand, t.dataset.id); $('h2', panel)?.focus({ preventScroll: true }); }
    else if (t.dataset.go) setStrand(t.dataset.go, t.dataset.id);
    else if (t.matches('.mp-node')) sel === t.dataset.id ? close() : select(t.dataset.id, { focus: true });
    else if (t.dataset.pick) {
      const id = t.dataset.pick;
      if (canvas.querySelector(`.mp-node[data-id="${id}"]`)) {
        select(id, { focus: true });
        canvas.querySelector(`.mp-node[data-id="${id}"]`).scrollIntoView({ block: 'nearest', inline: 'nearest' });
        reveal();
      } else { setStrand(G.nodeInfo(id).strand, id); $('h2', panel)?.focus({ preventScroll: true }); }
    }
    else if (t.matches('.mp-close')) close();
    else if (t.matches('.mp-pill')) openStep(t.dataset.topic, { from: t.dataset.from, to: t.dataset.to });
    else if (t.dataset.step) openStep(t.dataset.step, null);
    else if (t.matches('.mp-back')) { step = null; fillPanel(); reveal(); $('h2', panel)?.focus({ preventScroll: true }); }
    else if (t.dataset.plan) go('plan', { goal: t.dataset.plan });
    else if (t.dataset.dict) go('dict', { unit: t.dataset.dict });
    else if (t.matches('.mp-print-btn')) { preparePrint(); window.print(); }
  });
  el.addEventListener('change', ev => {
    if (ev.target.closest('.mp-math')) {
      math = ev.target.value === '' ? null : Number(ev.target.value);
      state.set({ math });
      render();
    } else if (ev.target.closest('.mp-check')) {
      const set = done();
      ev.target.checked ? set.add(sel) : set.delete(sel);
      state.set({ done: [...set] });
      render();
      $('.mp-check input', panel)?.focus({ preventScroll: true });
    }
  });
  const onKey = ev => { if (ev.key === 'Escape' && (sel || step)) close(); };
  document.addEventListener('keydown', onKey);

  /* 인쇄: 고른 줄기 한 장, A4 가로, 교재 색 */
  function preparePrint() {
    G.printSheet(() => {
      const sheet = h('div', 'mp-sheet');
      sheet.id = 'gf-sheet';
      const s = strand === 'all' ? null : G.strandById(strand);
      const mathName = math == null ? '' : G.MATH_ORDERED.filter(m => m.order <= math).at(-1);
      sheet.innerHTML = `<header><h1>${s ? `${s.name} 계통 연계도` : '과학 계통 연계도'}</h1>
        <p>${[1, 2, 3].map(n => `<span>${dots(n)}${DEGREE_TEXT[n]}</span>`).join('')}${mathName ? `<span>지금 수학 진도 ${mathName.grade} ${esc(mathName.name)}까지</span>` : ''}</p>
        <b>지필드 과학</b></header><div class="mp-fit"><div class="mp-canvas${s ? '' : ' is-all'}"></div></div>`;
      document.body.append(sheet);
      const c = $('.mp-canvas', sheet);
      const PAGE_W = 1060, PAGE_H = 668;
      const draw = width => {
        if (!s) { const d = overviewData(); return drawGrid(c, { ...d, width, make: miniButton, compact: true, statusOf }); }
        const graph = G.strandGraph(strand);
        const cols = colsOf(graph.nodes.map(n => n.id));
        return drawGrid(c, { bands: bandsOf(graph), edges: graph.edges, cols, width, make: nodeButton, done: done(), statusOf, pill: pillButton, tight: true });
      };
      // 세로가 넘치면 더 넓게 그려 줄바꿈을 줄이고, 그래도 넘치는 만큼만 줄인다
      let width = PAGE_W, out = draw(width);
      for (let k = 0; k < 2 && out.height * (PAGE_W / out.width) > PAGE_H; k++) { width = Math.round(width * 1.1); out = draw(width); }
      const scale = Math.min(1, PAGE_W / out.width, PAGE_H / out.height);
      c.style.transform = `scale(${scale})`;
      c.style.marginLeft = `${Math.max(0, (PAGE_W - out.width * scale) / 2)}px`;
      $('.mp-fit', sheet).style.height = `${Math.floor(out.height * scale)}px`;
    }, 'size: A4 landscape; margin: 8mm;');
  }
  const beforePrint = () => { if (!document.getElementById('gf-sheet')) preparePrint(); };
  addEventListener('beforeprint', beforePrint);
  addEventListener('afterprint', G.clearSheet);

  let lastW = 0, timer = 0;
  const ro = new ResizeObserver(() => {
    const w = frame.clientWidth;
    if (Math.abs(w - lastW) < 2) return;
    lastW = w;
    clearTimeout(timer);
    timer = setTimeout(render, 80);
  });

  await document.fonts?.ready;
  lastW = frame.clientWidth;
  render();
  lastW = frame.clientWidth;
  ro.observe(frame);
  if (sel) requestAnimationFrame(reveal);

  return () => {
    ro.disconnect(); clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    removeEventListener('beforeprint', beforePrint);
    removeEventListener('afterprint', G.clearSheet);
    G.clearSheet();
  };
}
