// 중·고등 「G-Science 실험노트」 — 단원마다 자료를 따로 쓰지 않고 교재 자료(data/textbook/<단원>.js)의 탐구(inquiry)만 읽어 짠다.
// 쪽 틀·쪽 나눔은 workbook.js 것을 받아 쓴다(build의 T). 덧붙이는 글은 여기에 적은 고정 문구뿐이다. 설계: ../TEXTBOOK-MIDDLE.md 「실험노트」
import { PLAN } from '../study/labs/plan.js';
import { inquiries } from '../study/slides.js';
// 탐구 갈래·표에 찍을 칸·그래프 여부, 표지의 독쌤 말·그림은 단원마다 손으로 정한 표를 쓴다(어림 규칙 없음).
import { NOTES, COVERS } from '../data/workbook/middle-notes.js?v=12';

// 교재(textbook.js)의 수·단위 붙이기 규칙
const UNIT = /(\d) (?=(?:kg|mg|g|km|cm|mm|m|N|J|W|V|A|Ω|Hz|Pa|kcal|cal|℃|°C|mL|L|kWh|hPa|psu|기압|cm³|cm²|m²)(?![a-zA-Z]))/g;
const NUM = '①②③④⑤';
export const TIPS = ['틀린 가설도 좋은 기록이에요. 지우지 말고 남겨요.', '한 번에 한 가지 조건만 바꿔요.', '잰 값에는 단위를 꼭 붙여요.', '이상한 값이 나오면 한 번 더 재요.', '결론은 표에 적은 값을 근거로 써요.', '같은 실험을 세 번 하면 더 믿을 수 있어요.'];
const STEPS = ['탐구 알아보기', '예상과 가설', '수행과 기록', '해석과 결론'];
// 갈래마다 돌려 쓰는 독쌤 한마디(TIPS 차례 번호). 조건·변인 이야기는 실험(exp)에만.
export const TIP_SET = { exp: [0, 1, 2, 3, 4, 5], obs: [0, 2, 3, 4], data: [0, 4], talk: [0, 4] };
// 표에서 학생용에도 찍는 칸인가(첫 열은 늘 찍는다).
export const givenCell = (given, row, col) => col === 0 || given === 'all' || !!(given?.cols?.includes(col) || given?.rows?.includes(row));

export const isHigh = unit => !/^m/.test(unit);
export const subject = (unit, book) => isHigh(unit) ? book.sem : `중학교 과학 ${book.sem}`;
// 준비물: 괄호 밖의 쉼표로 나눈다.
// 자료에 이미 목록으로 적힌 단원도 있다.
export const splitKit = kit => (Array.isArray(kit) ? kit : (kit || '').split(/,(?![^()]*\))/)).map(s => s.trim()).filter(Boolean);
// 쓰는 줄 수: 교재가 정한 수(없으면 2)를 지키고, 교사용 답이 거기 안 들어갈 때만 늘린다(학생용도 같은 수라 쪽 나눔이 같다).
// 교사용 답은 9pt라 한 글줄 약 54자·4mm, 쓰는 줄 9mm에 두 글줄.
export const rowsFor = (texts, least) => Math.max(least, Math.ceil((texts.filter(Boolean).reduce((s, t) => s + Math.ceil([...t].length / 54), 0) * 4 + 1) / 9));

export async function load(unit, V) {
  const [t, f] = await Promise.all([import(`../data/textbook/${unit}.js?v=${V}`), import(`../data/textbook/${unit}.figures.js?v=${V}`)]);
  const book = { ...t.book, sem: subject(unit, t.book) };
  // 빈칸 문장은 중학교만 있다. 파일이 없는 단원은 줄.
  const cloze = await import(`../data/workbook/cloze/${unit}.js?v=${V}`).then(m => m.cloze, () => ({}));
  return { book, W: { title: 'G-Science 실험노트', figs: f.FIG, src: t.book, cloze } };
}

export async function build(T) {
  const { $root, book, W, unit, teacher } = T;
  const high = isHigh(unit);
  $root.classList.add('wbm', ...(high ? ['wbm-high'] : []));
  const plan = PLAN[unit] || [];
  const notes = NOTES[unit], face = COVERS[unit];
  const list = inquiries(W.src);
  const fmt = s => T.esc(String(s ?? '').replace(UNIT, '$1\u00a0'))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(옳지 않은|알맞지 않은)(?= 것)/g, '<u>$1</u>')
    .replace(/\[\[(.+?)\/(.+?)\]\]/g, '<span class="tb-frac"><i>$1</i><i>$2</i></span>')
    .replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>')
    .replace(/\n/g, '<br>');
  const figure = (name, cap, w, cls) => {
    if (!name) return '';
    const [id, arg] = Array.isArray(name) ? name : [name];
    if (!W.figs[id]) { console.warn('그림 없음', id); return ''; }
    return `<figure class="wb-fig ${cls}"${w ? ` style="--w:${w}"` : ''}>${W.figs[id](arg)}${cap ? `<figcaption>${fmt(cap)}</figcaption>` : ''}</figure>`;
  };
  const red = html => `<div class="wbm-a">${html}</div>`;
  // 쓰는 줄. 교사용 답(html)은 줄 위에 얹는다.
  // 빈칸 문장 단원은 남는 자리를 빈 줄로 채우지 않는다(줄 수 그대로).
  const grow = W.cloze && Object.keys(W.cloze).length ? 0 : 2;
  const lines = (n, html = '') => `<div class="wb-lines" data-cap="${n + grow}" style="--n:${n}">${'<i></i>'.repeat(n)}${teacher && html ? red(html) : ''}</div>`;
  const tag = T.tag;
  const step = (n, side = '') => `<div class="wb-step" data-step="${n}"><i><small>STEP</small>${n}</i><h3>${STEPS[n - 1]}</h3>${side}</div>`;
  const meta = '<p class="wb-meta"><span>한 날짜</span><i></i><span>함께 한 사람</span><i></i></p>';
  const bubble = (side, t) => `<div class="wb-bubble ${side}"><b>독쌤</b><p>${t}</p></div>`;
  // 교재가 내준 값은 학생용에도 검게 찍고, 나머지는 학생용 빈칸·교사용 빨강.
  const table = (t, shown) => `<table class="tb-table wb-table wbm-table${t.head.length > 5 ? ' many' : ''}"><thead><tr>${t.head.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r, i) => `<tr><th>${fmt(r[0])}</th>${r.slice(1).map((c, j) => givenCell(shown, i, j + 1) ? `<td class="wbm-g">${fmt(c)}</td>` : `<td>${teacher ? `<em class="wb-a">${fmt(c)}</em>` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const given = t => `<table class="tb-table wbm-given"><thead><tr>${t.head.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  function cover() {
    const src = face.img ? book.photo.src.replace(/[^/]+$/, `${face.img}.webp`) : book.photo.src;
    const pad = face.pad ? ` style="--pad:${face.pad}mm"` : '';
    T.addPage(`<section class="tb-page wb-page wb-cover odd" data-no="1">
      <svg class="wb-cover-bg" viewBox="0 0 210 297" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H210V90C170 70 128 82 100 106C70 132 30 134 0 120Z" fill="#f8f0da"/>
        <path d="M0 196C42 172 82 196 122 208C158 219 188 208 210 192V297H0Z" fill="#e9f0e7"/>
        <path d="M0 262C50 244 96 268 140 270C172 271 196 262 210 254V297H0Z" fill="#2f6b4a"/>
      </svg>
      <span class="tb-tab">${T.esc(book.sem)}</span>
      <h1><span>G-Science</span><b>실험노트</b></h1>
      <p class="wb-unitname"><b><em>${book.no}</em>단원</b><span>${T.esc(book.title)}</span></p>
      <figure class="wb-photo${face.fit === 'contain' ? ' contain' : ''}"${pad}><img src="${T.esc(src)}" alt="${T.esc(face.img ? face.alt : book.photo.alt)}"></figure>
      <div class="wb-hero">${T.doc('B3-praise', 70)}</div>
      <div class="wb-talk"><div class="wb-bubble me"><b>독쌤</b><p>${T.esc(face.say)}</p></div></div>
      <p class="wb-lead" lang="en"><span>Predict.</span><span>Test.</span><span>Explain.</span></p>
      <div class="wb-name"><span>학년 · 반</span><i></i><span>이름</span><i></i></div>
    </section>`);
  }
  function guide() {
    const how = ['목표와 과정을 읽고 준비물을 챙겨요.', '하기 전에 결과를 예상하고 까닭을 적어요. 지우지 않아요.', '잰 값은 단위와 함께, 본 것은 본 대로 적어요.', high ? '표를 근거로 빈칸을 채우고, 결론은 내 말로 써요.' : '표를 근거로 빈칸을 채워 해석과 결론을 완성해요.'];
    const good = [['용수철이 많이 늘어났다.', '추 2개를 매달았을 때 용수철이 6 cm 늘어났다.'], ['온도가 올라갔다.', '3분 동안 물의 온도가 22 ℃에서 31 ℃로 올라갔다.'], ['가설이 틀려서 지웠다.', '가설과 달랐다. 까닭은 마찰을 생각하지 못했기 때문이다.']];
    const safety = ['보안경과 실험복을 갖추고, 선생님 안내에 따라 실험해요.', '시약은 맛보거나 직접 냄새 맡지 않아요.', '깨진 유리와 쓰고 남은 시약은 정해진 곳에 버려요.', '잰 값을 고치지 않아요. 이상한 값은 다시 재요.'];
    T.page(T.badge('쓰는', '법'), '이 노트를 쓰는 방법', `
      <div class="wb-hello">${T.doc('A1-mouth-closed', 25, [15, 605, 560])}${bubble('left', '실험 하나는 네 단계로 해요. 1번부터 차례로 따라와요.')}</div>
      <ol class="wb-flow">${how.map((t, k) => `<li>${step(k + 1)}<p>${t}</p></li>`).join('')}</ol>
      ${T.num(['이렇게 적으면 좋아요'], 1)}
      <table class="tb-table wb-table wb-good"><thead><tr><th>아쉬운 기록</th><th>좋은 기록</th></tr></thead><tbody>${good.map(([a, b]) => `<tr><td>${T.esc(a)}</td><td>${T.esc(b)}</td></tr>`).join('')}</tbody></table>
      ${T.num(['실험할 때 지킬 것'], 2)}
      <aside class="wb-safety"><ul>${safety.map(t => `<li>${t}</li>`).join('')}</ul></aside>`, 'wb-guide');
  }
  function toc() {
    const rows = [...list.map(({ Q, k }) => [`<small>탐구</small><b>${T.pad(k)}</b>`, `${fmt(Q.title)}${plan.includes(k) ? '<span class="wbm-3d">3D</span>' : ''}`]), ['<em>나의<br>탐구</em>', '내가 정한 탐구']];
    return T.page(T.badge('차례'), '나의 탐구 기록', `
      <div class="wb-toc-head"><span>탐구</span><span>제목</span><span>쪽</span><span>한 날짜</span><span>확인</span></div>
      <ol class="wb-toc">${rows.map(([n, t]) => `<li><div class="n">${n}</div><p class="t">${t}</p><span class="p"></span><span class="d"></span><span class="s"></span></li>`).join('')}</ol>
      <div class="wb-toc-end grow">${bubble('right', '실험을 마치면 한 날짜를 적고 확인을 받아요.')}${T.doc('B1-surprised', 30, [15, 605, 700])}</div>`);
  }

  const blanks = s => `<p class="wb-cz">${T.clozeBlanks(fmt(s))}</p>`;
  // 결과 해석의 빈칸이 없는 문장: 교사용에만 빨간 글, 학생용은 같은 높이의 빈 자리(쪽 나눔이 같게).
  function redOnly(s) {
    const html = `<p class="wbm-cz-red">${fmt(s)}</p>`;
    if (teacher) return html;
    const pg = T.addPage(`<section class="tb-page wb-page even" data-no="0"><div class="tb-body wb-body">${html}</div></section>`);
    const p = pg.querySelector('.wbm-cz-red'), h = p.offsetHeight;
    pg.remove();
    return `<div class="wbm-cz-gap" style="height:${h}px"></div>`;
  }

  // 물음 하나: 번호 + 물음(+ 주어진 자료·보기) + 빈칸 문장(없으면 답 줄)
  function question(it, i, cloze) {
    const right = it.choices ? [].concat(it.a).map(n => NUM[n]).join(', ') : it.a;
    const why = it.why ? ` <span>${fmt(it.why)}</span>` : '';
    const both = it.why ? `${right} ${it.why}` : right;   // 답과 까닭은 이어 쓴다
    const rubric = it.rubric ? `<p class="wbm-rub">채점 요소: ${it.rubric.map(fmt).join(' · ')}</p>` : '';
    // 칸이 나뉜 물음: 마지막 칸에 전체 답·까닭·채점 요소를 덧붙인다(같은 글은 한 번만).
    const note = it.rubric && `채점 요소: ${it.rubric.join(' · ')}`;
    const overall = it.parts && it.a && !it.parts.some(p => p[2] === it.a) ? it.a : '';
    const answer = cloze ? blanks(cloze) : it.parts
      ? it.parts.map(([label, n, a], k) => { const end = k === it.parts.length - 1; return `<div class="wbm-part"><b>${fmt(label)}</b>${lines(rowsFor(end ? [a, [overall, it.why].filter(Boolean).join(' '), note] : [a], n), `<p>${fmt(a)}</p>${end ? `${overall || why ? `<p>${fmt(overall)}${why}</p>` : ''}${rubric}` : ''}`)}</div>`; }).join('')
      : lines(rowsFor([both, note], it.lines ?? it.write ?? 2), `<p><b>${fmt(right)}</b>${why}</p>${rubric}`);
    const extra = `${it.table ? given(it.table) : ''}${it.choices ? `<ol class="wbm-choices${it.wide ? ' wide' : ''}">${it.choices.map((c, k) => `<li><i>${NUM[k]}</i>${fmt(c)}</li>`).join('')}</ol>` : ''}`;
    return `<div class="wb-qa"><div class="wb-ask wb-q"><i>${i + 1}</i><span>${fmt(it.q)}</span></div>${extra}${answer}</div>`;
  }

  // 예시 결과가 들어갈 칸 높이(mm). 잠깐 그려 재고 곧바로 지운다(학생용에는 글이 남지 않는다).
  function measure(html) {
    const pg = T.addPage(`<section class="tb-page wb-page even" data-no="0"><div class="tb-body wb-body"><div class="wb-box wb-see">${html}</div></div></section>`);
    T.labels(pg);
    const box = pg.querySelector('.wb-see'), mm = box.getBoundingClientRect().height / box.offsetHeight * T.MM;
    const h = Math.ceil(box.getBoundingClientRect().height / mm) + 3;
    pg.remove();
    return h;
  }

  // 한 탐구를 이루는 덩어리. level이 클수록 그림·빈 칸을 줄여 두 쪽에 담는다.
  function groups(Q, k, index, level, withGraph) {
    const qr = plan.includes(k) ? `<div class="wb-qr"><b>3D로 해 보기</b><img src="../assets/qr/${unit}-lab${k}.svg" alt="3D 실험 QR"><small>휴대폰 카메라로 비춰요</small></div>` : '';
    const fig = figure(Q.fig, Q.cap, Q.w, 'wb-before');
    // 세로에 가까운 그림은 과정 옆에 둔다(같은 높이에서 크게 보인다).
    const box = fig.match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/);
    const side = fig && level < 3 && (level > 1 || (box && box[1] / box[2] < 1.9));
    const steps = `<ol class="wb-steps">${[].concat(Q.steps || []).map((t, i) => `<li><u></u><i>${i + 1}</i><span>${fmt(t)}</span></li>`).join('')}</ol>`;
    const part = (label, inner, cls = 'wb-need') => `<div class="${cls}">${tag(label)}${inner}</div>`;
    const lab = `<section class="wb-lab wbm-lab${level ? ` wbm-c${level}` : ''}">${qr}
      ${part('목표', `<p class="wbm-goal">${fmt(Q.goal)}</p>`)}
      ${splitKit(Q.kit).length ? part('준비물', `<ul class="wb-kit">${splitKit(Q.kit).map(x => `<li><u></u>${fmt(x)}</li>`).join('')}</ul>`) : ''}
      ${Q.safe ? `<div class="wb-safe">${tag('유의점')}<p>${fmt(Q.safe)}</p></div>` : ''}
      ${side ? `<div class="wbm-side">${part('과정', steps, 'wb-how')}${fig}</div>` : `${part('과정', steps, 'wb-how')}${fig}`}
    </section>`;
    const said = [].concat(Q.read || []), read = said.join(' ');
    // 빈칸 문장(data/workbook/cloze): read·items는 교재 배열과 같은 차례, 없으면(null) 줄.
    const z = W.cloze[k] || {}, filled = !!W.cloze[k];
    const note = notes[k], exp = note.kind === 'exp';
    const pool = TIP_SET[note.kind];
    const tip = `<div class="wb-tip"><div class="wb-bubble right"><b>독쌤 한마디</b><p>${TIPS[pool[index % pool.length]]}</p></div>${T.doc('B2-thinking', 20, [100, 520, 500])}</div>`;
    const seen = note.kind === 'data' ? '자료에서 눈에 띄는 점' : '';
    const data = Q.table || note.table;   // 교재에 표가 없으면 갈래 표의 자료 표
    // 예시 결과가 있는 탐구는 학생용도 같은 높이의 빈 칸을 둔다(쪽 나눔이 같고, 그릴 자리가 된다).
    const result = [].concat(Q.result || []);
    const sample = result.length || Q.resultFig
      ? `<div class="wbm-ex"><b>예시 결과</b><div>${result.length ? `<div>${result.map(t => `<p>${fmt(t)}</p>`).join('')}</div>` : ''}${figure(Q.resultFig, Q.resultCap, '', 'wbm-result')}</div></div>` : '';
    // show: 그림을 보아야 물음을 푸는 탐구는 학생용에도 결과 그림만 「자료」로 찍는다. 칸 높이는 두 판 가운데 큰 쪽.
    const source = note.show ? `<div class="wbm-ex wbm-src"><b>자료</b><div>${figure(Q.resultFig, Q.resultCap, '', 'wbm-result')}</div></div>` : '';
    const need = Math.max(0, ...[sample, source].filter(Boolean).map(measure));
    const example = teacher ? sample : source;
    const see = (label, h) => `<div class="wb-box wb-see" style="height:${Math.max(h, need)}mm" data-max="${filled ? Math.max(60, need) : 200}"><b>${label}</b>${example}</div>`;
    const conclude = `<div class="wb-learn wbm-end"><div>${tag('결론')}${z.concl ? blanks(z.concl) : lines(2)}</div>${T.doc('B3-praise', 19, [130, 560, 440])}</div>
      <p class="wb-check"><b>${exp ? '내 가설과 결과는' : '내 처음 생각과 결과는'}</b><span><u></u>같았다</span><span><u></u>달랐다</span><span class="w">다른 까닭</span><i></i></p>`;
    return [
      `${step(1, meta)}${lab}`,
      `${step(2)}<div class="wb-guess"><p class="wb-ask wb-big">${exp ? '이 탐구의 결과를 예상하여 쓰시오.' : '탐구하기 전에 내 생각을 쓰시오.'}</p>${T.lines(3, '', 3)}<p class="wb-ask">그렇게 생각한 까닭</p>${exp ? T.lines(2, '', 3) : `<div class="wbm-why">${T.lines(2, '', 3)}${tip}</div>`}</div>`,
      exp ? `<div class="wbm-var-row"><div class="wbm-vars">${tag('변인 정리')}<table class="tb-table wb-table"><tbody>${['다르게 한 조건', '같게 한 조건', '측정한 것'].map(n => `<tr><th>${n}</th><td></td></tr>`).join('')}</tbody></table></div>${tip}</div>` : '',
      // STEP 3의 표와 관찰 칸은 한 쪽에 둔다.
      data ? `${step(3)}${table(data, note.given)}${see(seen || '관찰한 것 · 잰 값에서 눈에 띄는 점', level > 1 ? 19 : level ? 24 : 30)}` : `${step(3)}${see(seen || '관찰한 것', withGraph ? 19 : level ? 45 : 55)}`,
      withGraph ? `<div class="wbm-graph"><p class="wb-ask">그래프로 나타내기</p><p class="wbm-axis"><span>가로축 이름</span><i></i><span>세로축 이름</span><i></i></p>${T.graph().replace('class="wb-graph"', 'class="wb-graph" data-max="90" style="height:46mm"')}</div>` : '',
      `${step(4)}<div class="wbm-read"><p class="wb-ask">결과 해석</p>${z.read?.some(Boolean) ? said.map((s, i) => z.read[i] ? blanks(z.read[i]) : redOnly(s)).join('') : lines(rowsFor([read], level > 1 ? 1 : 2), read && `<p>${fmt(read)}</p>`)}</div>`,
      ...Q.items.map((it, i) => question(it, i, z.items?.[i])),
      conclude,
    ];
  }

  // 실험 전 그림은 남는 자리만큼(가장 높게 80mm, 폭이 다 차면 거기까지) 키운다.
  function bigger(pg) {
    for (const svg of pg.querySelectorAll('.wb-before > svg')) {
      const px = () => svg.getBoundingClientRect().height / (pg.getBoundingClientRect().width / pg.offsetWidth);
      let good = px();
      for (let h = good + 2 * T.MM; h <= 80 * T.MM; h += 2 * T.MM) {
        svg.style.maxHeight = `${h}px`; T.labels(pg); T.grow(pg);
        if (!T.fits(T.bodyOf(pg)) || px() < h - 1) break;
        good = h;
      }
      svg.style.maxHeight = `${good}px`; T.grow(pg);
    }
  }

  // 탐구 하나의 쪽. 늘 왼쪽 쪽에서 시작하고 두 쪽이 기본이다.
  function labPages({ Q, k }, index) {
    const no = T.pad(k);
    let pages = [];
    const make = (level, graph, brk) => {
      pages.forEach(p => p.remove());
      const g = groups(Q, k, index, level, graph);
      if (brk != null) g.splice(brk === true ? g.findIndex(x => x.includes('data-step="4"')) : brk, 0, T.BREAK);
      pages = T.flow(T.labBadge(no), Q.title, g, `wbm-inq${level > 1 ? ' wbm-t' : ''}`);
      return pages.length;
    };
    // 그래프를 그리라고 하는 탐구는 모눈 칸을 빼지 않는다(대신 관찰 칸을 줄이고, 그래도 넘치면 쪽이 는다).
    const graph = !!notes[k].graph;
    const filled = !!W.cloze[k];
    if (![0, 1, 2, 3].some(level => make(level, graph) <= 2) && !filled) {
      // 두 쪽에 못 담으면 STEP 4를 새 쪽에서 시작한다(쪽이 더 늘지 않을 때만).
      const even = n => n + (n % 2);
      const plain = even(make(0, graph));
      if (even(make(0, graph, true)) > plain) make(0, graph);
    }
    const settle = () => {
      for (const pg of pages) {
        [...pg.querySelectorAll('.wb-doc')].slice(1).forEach(d => d.remove());   // 한 쪽에 독쌤은 하나
        T.grow(pg);
        bigger(pg);
        T.fill(pg);
      }
    };
    // 남는 적는 쪽을 덧붙이고, 빈칸 문장 탐구는 남는 자리를 간격으로 나눈다(첫 쪽(예상)은 많이 비었을 때만).
    const finish = () => {
      const more = $root.children.length % 2 === 0 ? T.morePage(T.labBadge(no), Q.title, filled ? pages.at(-1) : null) : null;
      if (filled) pages.forEach((pg, n) => { if (n || T.left(pg) > 38) T.spread(pg); });
      return more;
    };
    // 빈칸 문장 탐구가 두 쪽을 넘기면 STEP 4 안에서 쪽 나눌 자리를 고른다.
    if (filled && pages.length > 2) {
      const g = groups(Q, k, index, 0, graph);
      T.settleBreak(g.findIndex(x => x.includes('data-step="4"')), g.length, at => { make(0, graph, at); settle(); const more = finish(); return { pages, undo: () => more?.remove() }; });
    } else {
      settle();
      if (!filled) T.memo(pages.at(-1));
      finish();
    }
  }

  function ownPages() {
    const one = (t, n, k, cap = 5) => `${T.num(t, n)}${T.lines(k, '', cap)}`;
    const vars = ['조작 변인<small>(다르게 할 조건)</small>', '통제 변인<small>(같게 할 조건)</small>', '종속 변인<small>(측정할 것)</small>'];
    const pages = T.flow(T.badge('나의', '탐구'), '내가 정한 탐구', [
      one(['궁금한 점'], 1, 2),
      one(['탐구 문제', '「~하면 ~은 어떻게 될까?」'], 2, 2),
      one(['나의 예상과 그렇게 생각한 까닭'], 3, 3, 6),
      `${T.num(['변인 정리', '바꾸는 것은 한 가지만'], 4)}<table class="tb-table wb-table wb-vars wbm-own-vars"><tbody>${vars.map(n => `<tr><th>${n}</th><td></td></tr>`).join('')}</tbody></table>`,
      one(['준비물'], 5, 3),
      T.BREAK,
      one(['실험 순서', '다른 사람이 따라 할 수 있게'], 6, 4, 6),
      `${T.num(['결과 표', '세 번 해 보고 적어요'], 7)}<table class="tb-table wb-table"><thead><tr><th>바꾼 것</th><th>1회</th><th>2회</th><th>3회</th></tr></thead><tbody>${'<tr><th></th><td></td><td></td><td></td></tr>'.repeat(4)}</tbody></table>`,
      `${T.num(['그래프로 나타내기', '아래에 바꾼 것, 왼쪽에 잰 수'], 8)}${T.graph()}`,
      one(['알게 된 점', '결과 표를 보고 써요'], 9, 2),
      one(['더 해 보고 싶은 것'], 10, 1),
    ]);
    pages.forEach(T.fill);
    T.evenUp(T.badge('나의', '탐구'), '내가 정한 탐구');
    return pages[0];
  }

  function last() {
    T.page(T.badge('마무리'), '탐구를 마치며', `
      ${T.num(['스스로 돌아보기'], 1)}
      <table class="tb-table wb-table wb-self"><thead><tr><th>나는</th><th>잘했다</th><th>보통이다</th><th>더 해 보겠다</th></tr></thead><tbody>
      ${['실험하기 전에 가설을 적었다.', '잰 값과 본 것을 그대로 적었다.', '결과를 근거로 결론을 썼다.', '변인을 가려 실험했다.', '도구와 시약을 안전하게 다뤘다.'].map(t => `<tr><td class="t">${t}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>
      ${T.num(['가장 기억에 남는 탐구와 그 까닭'], 2)}${T.lines(4, '', 9)}
      ${T.num(['새로 생긴 궁금한 점'], 3)}${T.lines(3)}
      <div class="wb-end"><div class="wb-cheer">${bubble('down', '끝까지 해냈어요! 새로 생긴 궁금한 것도 알아봐요.')}${T.doc('B4-encourage', 30, [15, 645, 1000])}</div><div class="wb-box"><b>선생님의 한마디</b></div></div>`);
    T.fill($root.lastElementChild);
  }

  // 머리띠 두 줄(위: 과목·단원, 아래: 탐구 제목)을 잡으려면 글꼴이 먼저 있어야 한다.
  cover(); guide(); const contents = toc();
  const starts = list.map((x, i) => { const at = $root.children.length + 1; labPages(x, i); return at; });
  starts.push(+ownPages().dataset.no);
  return { contents, starts, last };
}
