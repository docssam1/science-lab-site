// 책 한 권 묶기. 고른 단원의 교재를 숨은 창에서 열어 지면을 가져오고, 표지·차례·계통도·수학 징검다리·사전·정답을 붙여
// 쪽 번호를 처음부터 다시 매긴다. 고른 것은 localStorage 'gf-path-v1'.bind (bind.js 가 저장).
// ?vol=2 나눈 권, ?print=dict&… 낱말만 인쇄, ?cfg=JSON 확인용.
import { STRANDS, PLACE, NEEDS } from '../data/path/strands.js?v=3';
import { column, colLabel, strandGraph, nodeInfo, nodesOfBook, unitOfNode } from './graph.js?v=3';
import { normalize, classesFor, mathTopics, coverHtml, bookNames, unitData, stageOf } from './bind.js?v=2';
import { loadWords, filterWords, unitInfo } from './words.js?v=2';
import { dictPages } from './dict.js?v=2';

const params = new URLSearchParams(location.search);
const $tb = document.getElementById('tb'), $frames = document.getElementById('bk-frames');
const $status = document.getElementById('bk-status'), $bar = document.getElementById('bk-bar');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = s => esc(s).replace(/\[\[(.+?)\/(.+?)\]\]/g, '<span class="tb-frac"><i>$1</i><i>$2</i></span>').replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
const say = t => { $status.textContent = t; };
let teacher = false, brand = '';

function readConfig() {
  try {
    if (params.get('cfg')) return JSON.parse(params.get('cfg'));
    return JSON.parse(localStorage.getItem('gf-path-v1') || '{}').bind || null;
  } catch { return null; }
}

// ── 새로 만드는 쪽(교재 쪽과 같은 머리·쪽 번호)
function shell(tab, crumb, { color = 'key', cls = '' } = {}) {
  const s = document.createElement('section');
  s.className = `tb-page c-${color} ${cls}`;
  s.innerHTML = `<header class="tb-head"><div class="tb-tab">${tab}</div><div class="tb-crumb"><span>${esc(crumb)}</span></div><div class="tb-unit">${esc(brand)}</div></header>
    <div class="tb-body"></div><footer class="tb-foot"><span class="tb-no"></span><span class="tb-brand">지필드 과학</span>${teacher ? '<span class="tb-ed">교사용</span>' : ''}</footer>`;
  return s;
}
// 덩어리를 차례로 담고, 넘치면 새 쪽으로. 쪽들을 돌려준다(지면 밖 임시 자리에서 잰다).
function flow(blocks, make, host, wrap = b => b) {
  const pages = []; let body = null;
  const add = () => { const p = make(pages.length); host.append(p); pages.push(p); body = wrap(p.querySelector('.tb-body')); };
  for (const b of blocks) {
    if (!body) add();
    body.append(b);
    const box = body.closest('.tb-body');
    if (box.scrollHeight > box.clientHeight + 1 && body.childElementCount > 1) { b.remove(); add(); body.append(b); }
  }
  return pages;
}
const div = (cls, html) => Object.assign(document.createElement('div'), { className: cls, innerHTML: html });

// ── 단원 교재를 숨은 창에서 가져오기
async function openUnit(unit, cfg) {
  const classes = classesFor(cfg, stageOf(unit.id));
  const q = new URLSearchParams({ unit: unit.id, mode: cfg.mode, compose: '1', kinds: classes.join(',') });
  if (unit.lessons) q.set('lessons', unit.lessons.join(','));
  if (cfg.extras.answers) q.set('ans', '1');
  const frame = document.createElement('iframe');
  frame.tabIndex = -1;
  frame.src = `../textbook/index.html?${q}`;
  $frames.append(frame);
  try {
    const started = Date.now();
    for (;;) {
      await new Promise(r => setTimeout(r, 150));
      if (frame.contentWindow?.__tb?.ready) break;
      if (frame.contentDocument?.querySelector('.tb-msg')) throw new Error('교재가 아직 준비 중');
      if (Date.now() - started > 90000) throw new Error('90초 안에 열리지 않음');
    }
    return collect(frame.contentDocument, unit, classes, cfg);
  } finally { frame.remove(); }
}

function collect(doc, unit, classes, cfg) {
  const kindOf = p => p.className.match(/\bk-(\w+)/)?.[1];
  const lessonOf = p => p.querySelector('.tb-crumb b')?.textContent || '';
  const all = [...doc.querySelectorAll('#tb > .tb-page')];
  const pick = all.filter(p => kindOf(p) === 'answers' ? cfg.extras.answers : classes.includes(kindOf(p)) && (!lessonOf(p) || !unit.lessons || unit.lessons.includes(lessonOf(p))));
  const take = p => {
    const el = document.importNode(p, true);
    el.dataset.old = el.dataset.no; el.dataset.lesson = lessonOf(p); el.classList.remove('over');
    for (const img of el.querySelectorAll('img, image')) for (const a of ['src', 'href', 'xlink:href']) {
      const v = img.getAttribute(a);
      if (v && !/^(#|data:|blob:|https?:)/.test(v)) img.setAttribute(a, new URL(v, doc.baseURI).pathname);
    }
    return el;
  };
  const pages = pick.filter(p => kindOf(p) !== 'answers').map(take);
  if (!pages.length) throw new Error('고른 차시와 꼭지에 실을 쪽이 없음');
  const answers = pick.filter(p => kindOf(p) === 'answers').map(take);
  const extra = prefixIds([...pages, ...answers], unit.id, doc);
  // 단원 색을 바꾼 교재라면 그 값을 단원 범위에 옮긴다.
  const vars = ['--key', '--key-d', '--key-t'].map(n => [n, (doc.body.style.getPropertyValue(n) || doc.documentElement.style.getPropertyValue(n)).trim()]).filter(v => v[1]);
  return { pages, answers, extra, vars };
}

// 단원마다 그림 안 이름(id)에 앞붙임을 달아 다른 단원과 부딪히지 않게 한다.
function prefixIds(nodes, prefix, doc) {
  const map = new Map(); let n = 0;
  const rename = (el, local) => { const old = el.id, next = `${prefix}-${++n}-${old}`; el.id = next; local.set(old, next); if (!map.has(old)) map.set(old, next); };
  const everything = root => [root, ...root.querySelectorAll('*')];
  const fix = (root, find) => {
    for (const el of everything(root)) {
      for (const a of [...el.attributes]) {
        if (a.name === 'id') continue;
        let v = a.value;
        if (v.includes('url(')) v = v.replace(/url\((["']?)#([^)"']+)\1\)/g, (m, _q, id) => (find(id) ? `url(#${find(id)})` : m));
        if ((a.name === 'href' || a.name === 'xlink:href') && v.startsWith('#') && find(v.slice(1))) v = `#${find(v.slice(1))}`;
        if (v !== a.value) a.value = v;
      }
      if (el.tagName === 'style') el.textContent = el.textContent.replace(/url\(#([^)]+)\)/g, (m, id) => (find(id) ? `url(#${find(id)})` : m));
    }
  };
  // 그림마다 제 이름을 먼저, 없으면 같은 단원의 다른 그림 것을 쓴다.
  const scopes = [];
  for (const node of nodes) {
    for (const svg of node.querySelectorAll('svg')) {
      if (svg.parentElement.closest('svg')) continue;
      const local = new Map(); svg.querySelectorAll('[id]').forEach(el => rename(el, local)); if (svg.id) rename(svg, local);
      scopes.push([svg, local]);
    }
    node.querySelectorAll('[id]').forEach(el => { if (!el.closest('svg')) rename(el, new Map()); });
  }
  for (const [svg, local] of scopes) fix(svg, id => local.get(id));
  for (const node of nodes) fix(node, id => map.get(id));
  // 빠진 쪽에만 정의가 있던 것은 따로 챙겨 둔다.
  const extra = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const known = new Set(map.values());
  const missing = new Map();
  for (const node of nodes) for (const el of everything(node)) for (const a of el.attributes) {
    const refs = [...a.value.matchAll(/url\(["']?#([^)"']+)["']?\)/g)].map(m => m[1]);
    if ((a.name === 'href' || a.name === 'xlink:href') && a.value.startsWith('#')) refs.push(a.value.slice(1));
    for (const id of refs) if (!known.has(id) && !missing.has(id) && doc.getElementById(id)) missing.set(id, `${prefix}-x-${id}`);
  }
  for (const [old, next] of missing) { const c = document.importNode(doc.getElementById(old), true); c.id = next; extra.append(c); }
  if (missing.size) for (const node of nodes) fix(node, id => missing.get(id));
  return missing.size ? extra : null;
}

// ── 계통도 한 장
function wrapText(text, max) {
  const lines = [''];
  for (const w of String(text).split(' ')) {
    const cur = lines.at(-1);
    if (cur && (cur + ' ' + w).length > max) lines.push(w); else lines[lines.length - 1] = cur ? `${cur} ${w}` : w;
  }
  return lines;
}
function mapPage(sid, ids, names) {
  const g = strandGraph(sid), inBook = new Set(ids);
  const nodes = g.nodes.filter(n => column(n.id) <= 11);
  const cols = [...new Set(nodes.map(n => column(n.id)))].sort((a, b) => a - b);
  const W = 180, LEFT = 13, rowH = Math.min(34, 226 / cols.length), boxH = 12, at = new Map();
  // 갈래마다 세로 자리를 정해 두면 같은 갈래의 화살표가 곧게 선다. 한 학년에 같은 갈래가 둘이면 고르게 늘어놓는다.
  const lanes = [...new Set(nodes.map(n => n.lane))].sort((a, b) => a - b);
  const byLane = new Set(nodes.map(n => `${column(n.id)}:${n.lane}`)).size === nodes.length, top = byLane ? 11 : 8;
  cols.forEach((c, r) => {
    const row = nodes.filter(n => column(n.id) === c).sort((a, b) => a.lane - b.lane || a.id.localeCompare(b.id));
    const slot = (W - LEFT) / (byLane ? lanes.length : row.length), w = Math.min(44, slot - 2.4);
    row.forEach((n, i) => at.set(n.id, { ...n, col: c, x: LEFT + slot * ((byLane ? lanes.indexOf(n.lane) : i) + .5), y: top + r * rowH, w }));
  });
  const H = top + cols.length * rowH - (rowH - boxH) + 1;
  let edges = '', labels = '', boxes = '';
  for (const e of g.edges) {
    const a = at.get(e.from), b = at.get(e.to); if (!a || !b) continue;
    const mine = inBook.has(e.from) && inBook.has(e.to);
    let d;
    if (a.col === b.col) { const dir = b.x > a.x ? 1 : -1; d = `M${a.x + dir * a.w / 2} ${a.y + boxH / 2} L${b.x - dir * b.w / 2} ${b.y + boxH / 2}`; }
    else { const y1 = a.y + boxH, y2 = b.y - .4, mid = (y2 - y1) * .55; d = `M${a.x} ${y1} C${a.x} ${y1 + mid} ${b.x} ${y2 - mid} ${b.x} ${y2}`; }
    edges += `<path d="${d}" fill="none" stroke="${mine ? '#2f6b4a' : '#c9bda2'}" stroke-width="${mine ? .8 : .45}" marker-end="url(#bkmap-${mine ? 'on' : 'off'})"/>`;
  }
  for (const n of at.values()) {
    const info = nodeInfo(n.id), on = inBook.has(n.id), max = Math.floor(n.w / 3.1);
    const lines = wrapText(info.title, max).slice(0, 2);
    boxes += `<rect x="${n.x - n.w / 2}" y="${n.y}" width="${n.w}" height="${boxH}" rx="2" fill="${on ? '#2f6b4a' : '#fff'}" stroke="${on ? '#2f6b4a' : '#c9bda2'}" stroke-width=".45" ${n.ghost ? 'stroke-dasharray="1.6 1.2"' : ''}/>`
      + lines.map((t, i) => `<text x="${n.x}" y="${n.y + boxH / 2 + 1.1 + (i - (lines.length - 1) / 2) * 3.9}" text-anchor="middle" font-size="3.15" font-weight="${on ? 700 : 500}" fill="${on ? '#fff' : '#2a241c'}" ${t.length * 3 > n.w - 2 ? `textLength="${n.w - 2.4}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(t)}</text>`).join('');
    const must = (NEEDS[n.id]?.must || []);
    if (must.length && g.edges.some(e => e.to === n.id)) {
      // 학년 칸이 많으면 사이가 좁아 이름표는 세 줄까지만. 넘치면 「외 ○가지」
      const names2 = mathTopicNames(must), wrap = k => wrapText(`수학: ${names2.slice(0, k).join(', ')}${k < names2.length ? ` 외 ${names2.length - k}가지` : ''}`, Math.floor((n.w + 3) / 2.3));
      let keep = names2.length;
      while (keep > 1 && wrap(keep).length > 3) keep--;
      const text = wrap(keep);
      text.forEach((t, i, all) => { const y = n.y - 4.3 - (all.length - 1 - i) * 2.9; labels += `<text x="${n.x}" y="${y}" text-anchor="middle" font-size="2.5" font-weight="700" fill="#8f4222" stroke="#fff" stroke-width="1.3" paint-order="stroke">${esc(t)}</text>`; });
    }
  }
  const rowNames = cols.map((c, r) => `<text x="0" y="${top + r * rowH + boxH / 2 + 1.2}" font-size="3.3" font-weight="700" fill="#2f6b4a">${colLabel(c)}</text>`).join('');
  const laneNames = byLane ? lanes.map((l, i) => `<text x="${LEFT + (W - LEFT) / lanes.length * (i + .5)}" y="3.4" text-anchor="middle" font-size="3" font-weight="700" fill="#7a6f5c">${esc(g.strand.lanes[l] || '다른 줄기')}</text>`).join('') : '';
  const head = id => `<marker id="bkmap-${id}" viewBox="0 0 6 6" refX="5.4" refY="3" markerWidth="2.8" markerHeight="2.8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="${id === 'on' ? '#2f6b4a' : '#a89c7f'}"/></marker>`;
  const page = shell('계통도', names, { cls: 'bk-map' });
  page.querySelector('.tb-body').innerHTML = `<h2 class="bk-head">${esc(g.strand.name)}의 길</h2>
    <p>초록으로 칠한 단원이 이 책에 있어요. 화살표는 이어지는 차례이고, 붉은 글씨는 그 단원에 들어가기 전에 필요한 수학이에요.${g.hasGhost ? ' 점선 칸은 다른 줄기에서 가져다 쓰는 단원이에요.' : ''}</p>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(g.strand.name)} 계통도"><defs>${head('on')}${head('off')}</defs>${laneNames}${edges}${boxes}${labels}${rowNames}</svg>`;
  return page;
}
let mathNames = null;
const mathTopicNames = ids => ids.map(id => mathNames.get(id) || id);

// ── 미리 알고 오기: 과정보다 앞 학년 단원의 이름과 낱말
function beforeBlocks(ids, words) {
  return ids.map(id => {
    const info = nodeInfo(id), unit = unitOfNode(id), high = unit !== id;
    // 고1 교재는 여러 줄기가 섞여 있어 그 줄기의 낱말만 고른다
    const list = filterWords(words, high ? { unit, strand: info.strand } : { unit }).slice(0, 8).map(w => w.w);
    const keys = list.length ? list : (unitData(unit)?.topics || []).slice(0, 4);
    return div('bk-before', `<h3><i>${high ? '고1' : colLabel(column(id))}</i>${esc(info.title)}</h3>${keys.length ? `<p>${keys.map(esc).join(', ')}</p>` : ''}`);
  });
}

// ── 수학 징검다리
function mathBlocks(topics, STEPS) {
  const questions = [], answers = [];
  topics.forEach((m, i) => {
    const s = STEPS[m.id];
    questions.push(div('bk-math', `<h3><i>${m.grade === '고등' ? '고등' : m.grade} 수학</i>${fmt(s.title)}</h3><p>${fmt(s.why)}</p>
      <div class="bk-two"><div><ol>${s.how.map(h => `<li>${fmt(h)}</li>`).join('')}</ol><p class="bk-sci">${fmt(s.science)}</p></div>
      <div class="bk-eg"><h4>보기</h4><p>${fmt(s.eg.q)}</p>${s.eg.a.map(a => `<p>${fmt(a)}</p>`).join('')}</div></div>
      <div class="bk-check">${s.check.map((c, k) => `<div><b>${k + 1}</b>${fmt(c.q)}<span class="bk-line"></span></div>`).join('')}</div>`));
    answers.push(div('bk-ans', `${i ? '' : '<h2 class="tb-al"><b>+</b>수학 징검다리</h2>'}<h4 class="tb-ah">${fmt(s.title)}</h4>${s.check.map((c, k) => `<p><b>${k + 1}</b>${fmt(c.a)}. ${fmt(c.how)}</p>`).join('')}`));
  });
  return { questions, answers };
}

// ── 쪽 번호와 「○~○쪽」
function number(sections) {
  sections.forEach((s, i) => {
    const no = i + 1;
    s.dataset.no = no;
    s.classList.remove('odd', 'even'); s.classList.add(no % 2 ? 'odd' : 'even');
    const t = s.querySelector('.tb-no'); if (t) t.textContent = no;
  });
}
function resolveRefs(pages) {
  const now = new Map(pages.map(p => [+p.dataset.old, +p.dataset.no]));
  for (const page of pages) for (const span of page.querySelectorAll('span[data-ref]')) {
    const [a, b = a] = span.dataset.ref.split('~').map(Number);
    const kept = [];
    for (let k = a; k <= b; k++) if (now.has(k)) kept.push(now.get(k));
    if (kept.length) { span.textContent = kept.length > 1 && a !== b ? `${kept[0]}~${kept.at(-1)}` : `${kept[0]}`; continue; }
    const row = span.closest('tr, li');
    if (!row) { if (span.nextSibling?.nodeType === 3) span.nextSibling.textContent = span.nextSibling.textContent.replace(/^\s*쪽/, ''); span.textContent = '—'; continue; }
    const table = row.closest('table'); row.remove();
    if (table && !table.querySelector('tbody tr')) { if (table.previousElementSibling?.matches('h3, h4')) table.previousElementSibling.remove(); table.remove(); }
  }
}

// ── 차례
function tocRows(cfg, units, extras) {
  const rows = [];
  const row = (cls, label, title, target) => { if (target) rows.push({ el: div(`bk-row-t ${cls}`, `${label ? `<b>${esc(label)}</b>` : ''}<span>${esc(title)}</span><u></u><em></em>`), target }); };
  row('unit', '', '미리 알고 오기', extras.before);
  row('unit', '', '계통도 한 장', extras.map);
  row('unit', '', '수학 징검다리', extras.math);
  for (const u of units) {
    const d = unitData(u.id);
    row('unit', unitInfo(u.id).label, d.title, u.pages[0]);
    for (const l of d.lessons) row('lesson', l.no, l.title, u.pages.find(p => p.dataset.lesson === l.no));
  }
  row('unit', '', '독쌤의 과학사전', extras.dict);
  row('unit', '', '정답과 해설', extras.answers);
  return rows;
}

// ── 마무리: 그림을 모두 불러오고, 넘침과 깨짐을 살핀다
async function finish(failed, title) {
  const imgs = [...$tb.querySelectorAll('img')];
  await Promise.all(imgs.map(i => i.decode().catch(() => {})));
  const broken = imgs.filter(i => !i.naturalWidth).length;
  const over = [...$tb.querySelectorAll('.tb-page')].filter(p => { const b = p.querySelector('.tb-body'); return b && (b.scrollHeight > b.clientHeight + 2 || [...p.querySelectorAll('.tb-acol, .dk-col')].some(c => c.scrollHeight > c.clientHeight + 2)); }).map(p => +p.dataset.no);
  over.forEach(n => $tb.querySelector(`.tb-page[data-no="${n}"]`)?.classList.add('over'));
  const total = $tb.querySelectorAll('.tb-page').length;
  $bar.value = 1; document.querySelector('.bk-tools').classList.add('done');
  document.getElementById('bk-title').textContent = title;
  document.title = `${title} · 지필드 과학`;
  const notes = [];
  if (failed.length) notes.push(`빠진 단원: ${failed.join(', ')}`);
  if (broken) notes.push(`열리지 않은 그림 ${broken}개`);
  if (over.length) notes.push(`넘친 쪽: ${over.join(', ')}`);
  say(`모두 ${total}쪽이에요. 인쇄 창에서 배율 100%, A4, 배경 그래픽 켜기로 인쇄해요.${notes.length ? ` ${notes.join('. ')}.` : ''}`);
  $status.classList.toggle('bk-warn', !!notes.length);
  const btn = document.getElementById('bk-print'); btn.disabled = !total; btn.onclick = () => window.print();
  const fit = () => document.documentElement.style.setProperty('--zoom', Math.min(1, window.innerWidth / (210 * 96 / 25.4 + 32)));
  fit(); addEventListener('resize', fit);
  window.__book = { ready: true, pages: total, over, broken, failed };
}
const fonts = () => Promise.all([...document.fonts].map(f => f.load().catch(() => {})));

async function printWords() {
  const [words] = await Promise.all([loadWords(), fonts()]);
  const f = { strand: params.get('strand') || '', unit: params.get('unit') || '', level: params.get('level') || '', cho: params.get('cho') || '', q: params.get('q') || '' };
  const list = filterWords(words, f);
  const what = [STRANDS.find(s => s.id === f.strand)?.name, f.unit && unitInfo(f.unit)?.title, { 초: '초등', 중: '중등', 대회: '대회' }[f.level], f.cho && `${f.cho === 'A' ? '영문' : f.cho}`, f.q && `「${f.q}」`].filter(Boolean).join(', ') || '모든 낱말';
  brand = what;
  document.querySelector('.bk-row a').href = 'index.html#/dict';
  if (!list.length) { say('인쇄할 낱말이 없어요. 사전에서 거르기를 바꿔 주세요.'); return; }
  number(dictPages(list, () => { const p = shell('과학사전', '독쌤의 과학사전', { cls: 'bk-dict' }); $tb.append(p); number([...$tb.children]); return p; }));
  await finish([], `독쌤의 과학사전 낱말 ${list.length}개`);
}

async function makeBook() {
  const raw = readConfig();
  const cfg = raw && normalize(raw);
  if (!cfg?.units.length) { say('고른 단원이 없어요. 「고르기로 돌아가기」에서 먼저 골라 주세요.'); $bar.hidden = true; return; }
  const vols = cfg.split && raw.volumes?.length > 1 ? raw.volumes : [cfg.units.map(u => u.id)];
  const vol = Math.min(vols.length, Math.max(1, Number(params.get('vol')) || 1)) - 1;
  const chosen = vols[vol].map(id => cfg.units.find(u => u.id === id)).filter(Boolean);
  teacher = cfg.mode === 'teacher';
  document.body.dataset.mode = cfg.mode;

  // 1. 단원 지면 가져오기(한 번에 둘까지)
  const got = new Array(chosen.length), failed = []; let next = 0, done = 0;
  $bar.max = chosen.length + 1;
  const tell = () => say(`교재를 여는 중이에요. ${done}/${chosen.length} 단원`);
  tell();
  await Promise.all([0, 1].map(async () => {
    while (next < chosen.length) {
      const i = next++, u = chosen[i];
      try { got[i] = { ...u, ...await openUnit(u, cfg) }; }
      catch (e) { console.warn(u.id, e.message); failed.push(`${unitInfo(u.id).label} ${unitData(u.id).title}`); }
      $bar.value = ++done; tell();
    }
  }));
  const units = got.filter(Boolean);
  if (!units.length) { say(`단원을 하나도 열지 못했어요. ${failed.join(', ')}`); $status.classList.add('bk-warn'); return; }

  // 2. 더할 쪽 만들기
  say('차례와 더할 쪽을 만드는 중이에요.');
  const ids = units.map(u => u.id), names = bookNames(cfg, ids);
  brand = names.title;
  const [{ STEPS }, words, { MATH }] = await Promise.all([import('../data/path/math-steps.js').catch(() => ({ STEPS: {} })), loadWords(), import('../data/path/strands.js?v=3'), fonts()]);
  mathNames = new Map(MATH.map(m => [m.id, m.name]));
  if (units.some(u => stageOf(u.id) === 'middle')) document.body.classList.add('bk-has-middle');
  const temp = document.createElement('div'); $tb.append(temp); // 높이를 재는 자리
  const extras = { beforePages: [], mapPages: [], mathPages: [], dict: [], mathAns: [] };
  const marks = nodesOfBook(units);
  if (cfg.extras.before && cfg.before.length) {
    extras.beforePages = flow(beforeBlocks(cfg.before, words), i => {
      const p = shell('미리 알고 오기', names.title, { color: 'green', cls: 'bk-beforep' });
      if (!i) p.querySelector('.tb-body').innerHTML = '<h2 class="bk-head">미리 알고 오기</h2><p>이 과정보다 앞 학년에서 배운 단원이에요. 낱말의 뜻이 떠오르는지 하나씩 확인해 보세요.</p>';
      return p;
    }, temp);
  }
  if (cfg.extras.map) {
    // 이 책의 단원이 많은 줄기부터, 단원이 있는 줄기마다 한 장
    const count = new Map(); marks.forEach(id => { const s = nodeInfo(id)?.strand; if (s) count.set(s, (count.get(s) || 0) + 1); });
    for (const [sid] of [...count].sort((a, b) => b[1] - a[1])) { const p = mapPage(sid, marks, names.title); temp.append(p); extras.mapPages.push(p); }
  }
  if (cfg.extras.math) {
    const topics = mathTopics(marks).filter(m => STEPS[m.id]);
    if (topics.length) {
      const m = mathBlocks(topics, STEPS);
      extras.mathPages = flow(m.questions, () => shell('수학 징검다리', '과학에 필요한 수학', { color: 'green', cls: 'bk-mathp' }), temp);
      if (cfg.extras.answers) extras.mathAns = flow(m.answers, () => {
        const p = shell('정답과 해설', '수학 징검다리', { color: 'ink', cls: 'bk-mathp' });
        p.querySelector('.tb-body').innerHTML = '<div class="tb-acols"><div class="tb-acol"></div></div>';
        return p;
      }, temp, body => body.querySelector('.tb-acol'));
    }
  }
  if (cfg.extras.dict) {
    const list = filterWords(words, { units: ids });
    if (list.length) extras.dict = dictPages(list, () => { const p = shell('과학사전', '독쌤의 과학사전', { cls: 'bk-dict' }); temp.append(p); return p; });
  }

  // 3. 차례: 줄을 담아 보며 쪽을 나눈다
  const answerPages = [...extras.mathAns, ...units.flatMap(u => u.answers)];
  const rows = tocRows(cfg, units, { before: extras.beforePages[0], map: extras.mapPages[0], math: extras.mathPages[0], dict: extras.dict[0], answers: answerPages[0] });
  const tocPages = flow(rows.map(r => r.el), i => { const p = shell('차례', names.title, { cls: 'bk-toc' }); if (!i) p.querySelector('.tb-body').innerHTML = '<h2>차례</h2>'; return p; }, temp);

  // 4. 한 문서로 묶기
  const cover = document.createElement('section');
  cover.className = 'tb-page bk-coverp';
  cover.innerHTML = coverHtml(cfg, ids, { vol, vols: vols.length });
  cover.querySelectorAll('img').forEach(i => i.addEventListener('error', () => i.remove()));
  $tb.textContent = '';
  $tb.append(cover, ...tocPages, ...extras.beforePages, ...extras.mapPages, ...extras.mathPages);
  for (const u of units) {
    const wrap = list => {
      const box = div(`bk-unit ${stageOf(u.id) === 'middle' ? 'is-middle' : ''}`, '');
      box.dataset.unit = u.id;
      u.vars.forEach(([n, v]) => box.style.setProperty(n, v));
      box.append(...list);
      return box;
    };
    u.box = wrap(u.pages); u.answerBox = u.answers.length ? wrap(u.answers) : null;
    $tb.append(u.box);
    if (u.extra) $frames.after(u.extra), u.extra.setAttribute('width', '0'), u.extra.setAttribute('height', '0'), u.extra.style.position = 'absolute';
  }
  $tb.append(...extras.dict, ...extras.mathAns, ...units.map(u => u.answerBox).filter(Boolean));
  number([...$tb.querySelectorAll('.tb-page')]);
  units.forEach(u => resolveRefs(u.pages));
  rows.forEach(r => { r.el.querySelector('em').textContent = r.target.dataset.no; });
  await finish(failed, vols.length > 1 ? `${names.title} ${vol + 1}권` : names.title);
}

(params.get('print') === 'dict' ? printWords() : makeBook()).catch(e => { console.error(e); say(`책을 만들지 못했어요. ${e.message}`); $status.classList.add('bk-warn'); });
