import {photoFigureHtml} from './photo-figure.js';
// docssam 과학 탐구 랩 v2 — 단원 = 5E 한 단계 한 화면 + 준비물(QR) + 탐구보고서 + 교재 인쇄.
// 화면과 교재는 같은 단원 데이터(data/units/*.js)를 쓴다.
import { towerModel } from './lab-ring-tower.js';
import { mount3D, LABS, mountLabOf } from './mounts.js';
import { pageHome } from './home.js?v=17';
import { escapeInApp } from './inapp.js';
import { SEMS, BANK } from './units-index.js';
import { withThink, loadJudge } from './think-merge.js';
import { placeLabel } from './curriculum-place.js';
import { curriculumBankHtml, catalogNavigation } from './bank-catalog.js';
import { assessmentPool, assessmentRelated } from './assessment-data.js';
import {conceptCardsHtml} from './concept-cards.js';
import { bankLabel, groupLabel, examHeading, sourceCaption, sourceTableHtml, sourceChoiceHtml } from './source-presentation.js';
import { record, classify, analyze, remedyItems, log as readLog, clearLog } from './progress.js';
import { writtenPracticeHtml, wireWrittenPractice } from './written-practice.js';
import { readingHtml } from './reading.js';
import { practicePaperHtml } from './practice-paper.js';
import {isReadingEdition} from './reading-edition.js?v=10';
import {makeProblemBook} from './problem-book.js?v=9';
import { wireReading } from './reading-live.js';
import { loadLife, lifeRows } from './life-records.js';
import { loadAnimal, animalReportSections } from './animal-records.js';
import {loadInquiry,inquirySections} from './inquiry-records.js';
import { loadPlant, plantReportSections } from './plant-records.js';
escapeInApp();

const UNITS = {
 'c22-s52-u04':async()=>({...(await import('../data/units/c22-s52-u04.js')),...(await import('../data/units/c22-s52-u04.lesson.js')),...(await import('../data/units/c22-s52-u04.source.js')),...(await import('../data/units/c22-s52-u04.similar.js')),...(await import('../data/units/c22-s52-u04.taxonomy.js')),misc:await import('../data/units/c22-s52-u04.misc.js')}),
 'c22-s52-u03':async()=>({...(await import('../data/units/c22-s52-u03.js')),...(await import('../data/units/c22-s52-u03.lesson.js')),...(await import('../data/units/c22-s52-u03.source.js')),...(await import('../data/units/c22-s52-u03.similar.js')),...(await import('../data/units/c22-s52-u03.taxonomy.js')),misc:await import('../data/units/c22-s52-u03.misc.js')}),
 'c22-s52-u02':async()=>({...(await import('../data/units/c22-s52-u02.js')),...(await import('../data/units/c22-s52-u02.lesson.js')),...(await import('../data/units/c22-s52-u02.similar.js')),...(await import('../data/units/c22-s52-u02.taxonomy.js')),...(await import('../data/units/c22-s52-u02.source.js')),misc:await import('../data/units/c22-s52-u02.misc.js')}),
 'c22-s52-u01':async()=>({...(await import('../data/units/c22-s52-u01.js')),...(await import('../data/units/c22-s52-u01.lesson.js')),...(await import('../data/units/c22-s52-u01.similar.js')),...(await import('../data/units/c22-s52-u01.taxonomy.js')),source:[],misc:await import('../data/units/c22-s52-u01.misc.js')}),
 'c22-s51-u04':async()=>({...(await import('../data/units/c22-s51-u04.js')),...(await import('../data/units/c22-s51-u04.lesson.js')),...(await import('../data/units/c22-s51-u04.similar.js')),...(await import('../data/units/c22-s51-u04.source.js')),...(await import('../data/units/c22-s51-u04.taxonomy.js')),misc:await import('../data/units/c22-s51-u04.misc.js')}),
 'c22-s51-u03':async()=>({...(await import('../data/units/c22-s51-u03.js')),...(await import('../data/units/c22-s51-u03.lesson.js')),...(await import('../data/units/c22-s51-u03.similar.js')),...(await import('../data/units/c22-s51-u03.source.js')),...(await import('../data/units/c22-s51-u03.taxonomy.js')),misc:await import('../data/units/c22-s51-u03.misc.js')}),
 'c22-s51-u02':async()=>({...(await import('../data/units/c22-s51-u02.js')),...(await import('../data/units/c22-s51-u02.lesson.js')),...(await import('../data/units/c22-s51-u02.similar.js')),...(await import('../data/units/c22-s51-u02.source.js')),...(await import('../data/units/c22-s51-u02.taxonomy.js')),misc:await import('../data/units/c22-s51-u02.misc.js')}),
 'c22-s51-u01':async()=>({...(await import('../data/units/c22-s51-u01.js')),...(await import('../data/units/c22-s51-u01.lesson.js')),...(await import('../data/units/c22-s51-u01.similar.js')),...(await import('../data/units/c22-s51-u01.taxonomy.js')),source:[],misc:await import('../data/units/c22-s51-u01.misc.js')}),
 'c22-s42-fin':async()=>({...(await import('../data/units/c22-s42-fin.js')),...(await import('../data/units/c22-s42-fin.similar.js')),...(await import('../data/units/c22-s42-fin.taxonomy.js')),misc:await import('../data/units/c22-s42-fin.misc.js')}),
 'c22-s42-mid':async()=>({...(await import('../data/units/c22-s42-mid.js')),...(await import('../data/units/c22-s42-mid.similar.js')),...(await import('../data/units/c22-s42-mid.taxonomy.js')),misc:await import('../data/units/c22-s42-mid.misc.js')}),
 'c22-s41-fin':async()=>({...(await import('../data/units/c22-s41-fin.js')),...(await import('../data/units/c22-s41-fin.similar.js')),...(await import('../data/units/c22-s41-fin.taxonomy.js')),misc:await import('../data/units/c22-s41-fin.misc.js')}),
 'c22-s41-mid':async()=>({...(await import('../data/units/c22-s41-mid.js')),...(await import('../data/units/c22-s41-mid.similar.js')),...(await import('../data/units/c22-s41-mid.source.js')),...(await import('../data/units/c22-s41-mid.taxonomy.js')),misc:await import('../data/units/c22-s41-mid.misc.js')}),
 'c22-s42-u04':async()=>({...(await import('../data/units/c22-s42-u04.js')),...(await import('../data/units/c22-s42-u04.lesson.js')),...(await import('../data/units/c22-s42-u04.similar.js')),...(await import('../data/units/c22-s42-u04.source.js')),...(await import('../data/units/c22-s42-u04.taxonomy.js')),misc:await import('../data/units/c22-s42-u04.misc.js')}),
 'c22-s42-u03':async()=>({...(await import('../data/units/c22-s42-u03.js')),...(await import('../data/units/c22-s42-u03.lesson.js')),...(await import('../data/units/c22-s42-u03.similar.js')),...(await import('../data/units/c22-s42-u03.source.js')),...(await import('../data/units/c22-s42-u03.taxonomy.js')),misc:await import('../data/units/c22-s42-u03.misc.js')}),
 'c22-s42-u02':async()=>({...(await import('../data/units/c22-s42-u02.js')),...(await import('../data/units/c22-s42-u02.lesson.js')),...(await import('../data/units/c22-s42-u02.similar.js')),...(await import('../data/units/c22-s42-u02.source.js')),...(await import('../data/units/c22-s42-u02.taxonomy.js')),misc:await import('../data/units/c22-s42-u02.misc.js')}),
 'c22-s42-u01':async()=>({...(await import('../data/units/c22-s42-u01.js')),...(await import('../data/units/c22-s42-u01.lesson.js')),...(await import('../data/units/c22-s42-u01.similar.js')),...(await import('../data/units/c22-s42-u01.source.js')),...(await import('../data/units/c22-s42-u01.taxonomy.js')),misc:await import('../data/units/c22-s42-u01.misc.js')}),
 'c22-s32-u04':async()=>({...(await import('../data/units/c22-s32-u04.lesson.js')),...(await import('../data/units/c22-s32-u04.js')),...(await import('../data/units/c22-s32-u04.similar.js')),...(await import('../data/units/c22-s32-u04.taxonomy.js')),source:[],misc:await import('../data/units/c22-s32-u04.misc.js')}),
 'c22-s32-u03':async()=>({...(await import('../data/units/c22-s32-u03.lesson.js')),...(await import('../data/units/c22-s32-u03.js')),...(await import('../data/units/c22-s32-u03.similar.js')),...(await import('../data/units/c22-s32-u03.source.js')),...(await import('../data/units/c22-s32-u03.taxonomy.js')),misc:await import('../data/units/c22-s32-u03.misc.js')}),
 'c22-s32-u02':async()=>({...(await import('../data/units/c22-s32-u02.lesson.js')),...(await import('../data/units/c22-s32-u02.js')),...(await import('../data/units/c22-s32-u02.similar.js')),...(await import('../data/units/c22-s32-u02.taxonomy.js')),source:[],misc:await import('../data/units/c22-s32-u02.misc.js')}),
 'c22-s32-u01': async()=>({...(await import('../data/units/c22-s32-u01.js')),...(await import('../data/units/c22-s32-u01.lesson.js')),...(await import('../data/units/c22-s32-u01.similar.js')),...(await import('../data/units/c22-s32-u01.source.js')),...(await import('../data/units/c22-s32-u01.taxonomy.js')),misc:await import('../data/units/c22-s32-u01.misc.js')}),
  's31-u03': async () => ({ ...(await import('../data/units/s31-u03.js')), ...(await import('../data/units/s31-u03.lesson.js')), ...(await import('../data/units/s31-u03.similar.js')), ...(await import('../data/units/s31-u03.source.js')), ...(await import('../data/units/s31-u03.taxonomy.js')), misc: await import('../data/units/s31-u03.misc.js') }),
  's31-u02': async () => ({ ...(await import('../data/units/s31-u02.js')), ...(await import('../data/units/s31-u02.lesson.js')), ...(await import('../data/units/s31-u02.similar.js')), ...(await import('../data/units/s31-u02.source.js')), ...(await import('../data/units/s31-u02.taxonomy.js')), misc: await import('../data/units/s31-u02.misc.js') }),
  's31-u01': async () => ({ ...(await import('../data/units/s31-u01.js')), ...(await import('../data/units/s31-u01.lesson.js')), ...(await import('../data/units/s31-u01.similar.js')), ...(await import('../data/units/s31-u01.source.js')), ...(await import('../data/units/s31-u01.taxonomy.js')), misc: await import('../data/units/s31-u01.misc.js') }),
  's31-u04': async () => ({ ...(await import('../data/units/s31-u04.js')), ...(await import('../data/units/s31-u04.lesson.js')), ...(await import('../data/units/s31-u04.similar.js')), ...(await import('../data/units/s31-u04.source.js')), ...(await import('../data/units/s31-u04.taxonomy.js')), misc: await import('../data/units/s31-u04.misc.js') }),
  's42-u04': async () => ({ ...(await import('../data/units/s42-u04.js')), ...(await import('../data/units/s42-u04.lesson.js')), ...(await import('../data/units/s42-u04.similar.js')), ...(await import('../data/units/s42-u04.source.js')), ...(await import('../data/units/s42-u04.taxonomy.js')), misc: await import('../data/units/s42-u04.misc.js') }),
  's42-u05': async () => ({ ...(await import('../data/units/s42-u05.js')), ...(await import('../data/units/s42-u05.lesson.js')), ...(await import('../data/units/s42-u05.similar.js')), ...(await import('../data/units/s42-u05.source.js')), ...(await import('../data/units/s42-u05.taxonomy.js')), misc: await import('../data/units/s42-u05.misc.js') }),
  's51-u01': async () => ({ ...(await import('../data/units/s51-u01.js')), ...(await import('../data/units/s51-u01.lesson.js')), ...(await import('../data/units/s51-u01.similar.js')), ...(await import('../data/units/s51-u01.source.js')), ...(await import('../data/units/s51-u01.taxonomy.js')), misc: await import('../data/units/s51-u01.misc.js') }),
  's52-u01': async () => ({ ...(await import('../data/units/s52-u01.js')), ...(await import('../data/units/s52-u01.lesson.js')), ...(await import('../data/units/s52-u01.similar.js')), ...(await import('../data/units/s52-u01.taxonomy.js')), misc: await import('../data/units/s52-u01.misc.js') }),
  's51-u05': async () => ({ ...(await import('../data/units/s51-u05.js')), ...(await import('../data/units/s51-u05.lesson.js')), ...(await import('../data/units/s51-u05.similar.js')), ...(await import('../data/units/s51-u05.taxonomy.js')), misc: await import('../data/units/s51-u05.misc.js') }),
  's51-u04': async () => ({ ...(await import('../data/units/s51-u04.js')), ...(await import('../data/units/s51-u04.lesson.js')), ...(await import('../data/units/s51-u04.similar.js')), ...(await import('../data/units/s51-u04.taxonomy.js')), misc: await import('../data/units/s51-u04.misc.js') }),
  's51-u03': async () => ({ ...(await import('../data/units/s51-u03.js')), ...(await import('../data/units/s51-u03.lesson.js')), ...(await import('../data/units/s51-u03.similar.js')), ...(await import('../data/units/s51-u03.taxonomy.js')), misc: await import('../data/units/s51-u03.misc.js') }),
  's51-u02': async () => ({ ...(await import('../data/units/s51-u02.js')), ...(await import('../data/units/s51-u02.lesson.js')), ...(await import('../data/units/s51-u02.similar.js')), ...(await import('../data/units/s51-u02.taxonomy.js')), misc: await import('../data/units/s51-u02.misc.js') }),
  's42-u03': async () => ({ ...(await import('../data/units/s42-u03.js')), ...(await import('../data/units/s42-u03.lesson.js')), ...(await import('../data/units/s42-u03.similar.js')), ...(await import('../data/units/s42-u03.source.js')), ...(await import('../data/units/s42-u03.taxonomy.js')), misc: await import('../data/units/s42-u03.misc.js') }),
  's42-u02': async () => ({ ...(await import('../data/media/s42-u02.media.js')), ...(await import('../data/units/s42-u02.js')), ...(await import('../data/units/s42-u02.lesson.js')), ...(await import('../data/units/s42-u02.similar.js')), ...(await import('../data/units/s42-u02.source.js')), ...(await import('../data/units/s42-u02.taxonomy.js')), misc: await import('../data/units/s42-u02.misc.js') }), 's41-u01': async () => ({ ...(await import('../data/units/s41-u01.js')), ...(await import('../data/units/s41-u01.lesson.js')),
  ...(await import('../data/units/s41-u01.similar.js')), ...(await import('../data/units/s41-u01.source.js')), ...(await import('../data/units/s41-u01.taxonomy.js')), misc: await import('../data/units/s41-u01.misc.js') }),
  's41-u02': async () => ({ ...(await import('../data/units/s41-u02.js')), ...(await import('../data/units/s41-u02.lesson.js')),
  ...(await import('../data/units/s41-u02.similar.js')), ...(await import('../data/units/s41-u02.source.js')), ...(await import('../data/units/s41-u02.taxonomy.js')), misc: await import('../data/units/s41-u02.misc.js') }),
  's41-u04': async () => ({ ...(await import('../data/units/s41-u04.js')), ...(await import('../data/units/s41-u04.lesson.js')), ...(await import('../data/units/s41-u04.similar.js')), ...(await import('../data/units/s41-u04.source.js')), ...(await import('../data/units/s41-u04.taxonomy.js')), misc: await import('../data/units/s41-u04.misc.js') }),
  's41-u03': async () => ({ ...(await import('../data/units/s41-u03.js')), ...(await import('../data/units/s41-u03.lesson.js')),
  ...(await import('../data/units/s41-u03.similar.js')), ...(await import('../data/units/s41-u03.source.js')), ...(await import('../data/units/s41-u03.taxonomy.js')), misc: await import('../data/units/s41-u03.misc.js') }),
  's41-u03b': async () => ({ ...(await import('../data/units/s41-u03.js')), ...(await import('../data/units/s41-u03b.lesson.js')),
  ...(await import('../data/units/s41-u03.similar.js')), ...(await import('../data/units/s41-u03.taxonomy.js')), ...(await import('../data/media/s41-u03b.media.js')), misc: await import('../data/units/s41-u03.misc.js') }),
  's42-u01': async () => ({ ...(await import('../data/units/s42-u01.js')), ...(await import('../data/units/s42-u01.lesson.js')),
  ...(await import('../data/units/s42-u01.similar.js')), ...(await import('../data/units/s42-u01.taxonomy.js')), misc: await import('../data/units/s42-u01.misc.js') }) };
// 3D 실험 수업 단원: 사고력 수업 문항(data/units/<u>.think.js)을 더해 읽는다.
for (const u of ['c22-s32-u01','c22-s32-u02','c22-s32-u03','c22-s32-u04','c22-s42-u01','c22-s42-u02','c22-s42-u04','s41-u04']) { const load = UNITS[u]; UNITS[u] = async () => withThink(u, await load()); }
// 문제은행만 있는 단원(5단계 수업 없음): 단원 파일 + 원문 + 유사문항 + 분류 + 오개념표
const bankLoader = (u) => async () => ({ ...(await import(`../data/units/${u}.js`)), ...(await import(`../data/units/${u}.similar.js`)), ...(BANK[u]?.authored && !BANK[u]?.mixedSourceAssessment ? { source: [] } : await import(`../data/units/${u}.source.js`)),
  ...(await import(`../data/units/${u}.taxonomy.js`)), misc: await import(`../data/units/${u}.misc.js`) });
const DATA_UNIT = { 's41-u03b': 's41-u03' }; const du = (u) => DATA_UNIT[u] || u; // 기록은 문항을 가진 단원 id로
const STEPS = [
  { key: 'engage', label: '① 궁금' }, { key: 'explore', label: '② 실험' }, { key: 'explain', label: '③ 개념' },
  { key: 'elaborate', label: '④ 확장' }, { key: 'evaluate', label: '⑤ 점검' },
];
const A = '../assets/';
const $app = document.getElementById('app');
let releasePage = () => {}, stopTeacher = () => {};
document.addEventListener('science:media-focus', () => stopTeacher());
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CIRC = ['①', '②', '③', '④', '⑤'];

// ── 저장(기기) — 실패해도 화면은 그대로 동작 ──
const KEY = 'sciLab.v2';
const store = {
  all() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  get(u) { return this.all()[u] || {}; },
  set(u, patch) { try { const a = this.all(); a[u] = { ...(a[u] || {}), ...patch }; localStorage.setItem(KEY, JSON.stringify(a)); } catch { /* 저장 불가 기기 */ } },
};

let voiceOn = false;
// 5단계 화면·지도: 독쌤은 화면 구석의 작은 말풍선(docssam.js). 이 대사에는 음성 파일이 없어 자막만 — 입은 움직이지 않는다.
// (「소리」를 켜면 기기 음성으로 읽어 줄 뿐, 입 모양은 실제 음성 파일이 재생될 때만 움직인다.)
let stepGuide = null;
const MOOD = { talk: 'talk', surprised: 'surprise', thinking: 'think', praise: 'praise', encourage: 'encourage' };
function teacher(el, lines, { big = false, slot = null } = {}) {
  stopTeacher();
  if (el) { el.innerHTML = ''; el.hidden = true; }
  let alive = true;
  (async () => {
    const d = await import('./docssam.js'); if (!alive) return;
    if (!stepGuide?.alive) stepGuide = d.mountGuide(null, { avoid: () => [...$app.querySelectorAll('main :is(h2, h3, p, .card, .choice, button, canvas, table, video, img)')].filter((x) => x.offsetParent).map((x) => x.getBoundingClientRect()) });
    stepGuide.place(slot);
    stepGuide.reset();
    for (const l of lines) {
      if (!alive) return;
      if (voiceOn && 'speechSynthesis' in window) { try { speechSynthesis.cancel(); const t = new SpeechSynthesisUtterance(l.text); t.lang = 'ko-KR'; speechSynthesis.speak(t); } catch { /* 음성 없음 */ } }
      await stepGuide.say({ text: l.text }, { mood: MOOD[l.mood] || 'talk' });
      await new Promise((r) => setTimeout(r, 500));
    }
  })();
  stopTeacher = () => { alive = false; stepGuide?.stop(); };
  return { stop: () => stopTeacher() };
}

// ── 문항 렌더러 (화면·교재 공용) ──
function blanksHtml(text, blanks, { print, show }) {
  let i = 0;
  return esc(text).replace(/\( [①②③④⑤] \)/g, () => {
    const b = blanks[i], k = i++;
    if (print) return show ? `<span class="blank-print ans">${esc(b.answer)}</span>` : '<span class="blank-print">&nbsp;</span>';
    return `<button type="button" class="blank" data-k="${k}" aria-label="빈칸 ${k + 1}, 눌러서 열기">?</button>`;
  });
}
// 낱말 칩 순서는 그릴 때마다 섞는다(정답이 늘 같은 자리에 오지 않게)
const shuffled = (a) => { const o = [...a]; for (let k = o.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [o[k], o[r]] = [o[r], o[k]]; } return o; };
function itemHtml(it, { print = false, show = false, no = '' } = {}) {
  const ac = it.answerContract, lv = `<span class="level"${it.sourceRef?.label ? ` title="${esc(it.sourceRef.edition)} · ${esc(it.sourceRef.section)}"` : ''}>${it.sourceRef?.type === 'original' ? esc(sourceCaption(it.sourceRef)) : `${esc(it.taxonomy.track)} · ${esc(it.taxonomy.level)}`}</span>`;
  const fig = it.visualModel?.kind === 'authored-svg' ? `<div class="fig">${FIG[it.visualModel.figure] || ''}</div>` : '';
  const srcFig = it.photoLabels ? photoFigureHtml(it) : it.figure ? `<figure class="src-fig"><img src="../${esc(it.figure)}" alt="${esc(it.figureNote || '문항 그림')}" loading="lazy"></figure>` : '';   // 원문 그림은 지문 뒤(시험지 순서)
  const giv = it.givens ? Object.entries(it.givens).map(([k, v]) => sourceTableHtml(v) || (v && typeof v === 'object' && !Array.isArray(v)
    ? `<table class="tbl"><thead><tr>${Object.keys(v).map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody><tr>${Object.values(v).map((c) => `<td>${esc([].concat(c).join(', '))}</td>`).join('')}</tr></tbody></table>`
    : `<p class="lead">${/^(설명|내용|text|문항|자료|글|지문)$/.test(k) ? '' : k === '보기' ? '<b>〈보기〉</b> ' : `<b>${esc(k)}</b> `}${esc(Array.isArray(v) ? v.join(' / ') : v)}</p>`)).join('') : '';
  const head = `<p>${no ? `<span class="no">${no}.</span>` : ''}${ac.type === 'cloze' ? blanksHtml(it.prompt, ac.blanks, { print, show }) : esc(it.prompt)}</p>`;
  let body = '';
  const CZ = !print && ac.type === 'cloze' && MISC?.cloze?.[it.id];
  if (CZ) body = `<div class="chips">${CZ.options.map((opts, k) => `<div class="chip-row" data-k="${k}"><span class="chip-no">${CIRC[k]}</span>${shuffled(opts).map((o) => `<button type="button" class="chip" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`).join('')}</div><p class="why" hidden></p>`;
  if (ac.type === 'single-choice') {
    body = print ? `<div class="${it.choices.join('').length < 60 ? 'cols' : ''}">${it.choices.map((c, i) => `<div${show && i === ac.answer ? ' class="ans"' : ''}>${CIRC[i]} ${sourceChoiceHtml(it,c,i)}</div>`).join('')}</div>`
      : `<div class="choices">${it.choices.map((c, i) => `<button type="button" class="choice" data-i="${i}">${CIRC[i]} ${sourceChoiceHtml(it,c,i)}</button>`).join('')}</div><p class="why" hidden></p>`;
  } else if (ac.type === 'multi-choice') {
    body = print ? `<div>${it.choices.map((c, i) => `<div${show && ac.answers.includes(i) ? ' class="ans"' : ''}>${CIRC[i]} ${sourceChoiceHtml(it,c,i)}</div>`).join('')}</div>`
      : `<p class="lead">${ac.answers.length}개를 고르세요.</p><div class="choices">${it.choices.map((c, i) => `<button type="button" class="choice" data-i="${i}" aria-pressed="false">${CIRC[i]} ${sourceChoiceHtml(it,c,i)}</button>`).join('')}</div><p class="why" hidden></p>`;
  } else if (ac.type === 'short-text') {
    body = print ? (show ? `<p class="ans">${esc(ac.answer)}</p>` : '<div class="ans-line"></div>')
      : `<div class="short"><input type="text" aria-label="내 답" autocomplete="off"><button type="button" class="btn" data-act="check-short">확인</button></div><p class="why" hidden></p>`;
  } else if (ac.type === 'table-fill') {
    const cols = ac.columns;
    body = `<table class="tbl tfill"><thead><tr><th>${esc(ac.rowHead || '물체')}</th>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${ac.rows.map((r, ri) => `<tr><td>${esc(r.label)}</td>${cols.map((c, ci) => print
      ? `<td>${show ? `<span class="ans">${esc(r.answer[ci])}</span>` : ''}</td>`
      : `<td><select data-r="${ri}" data-c="${ci}" aria-label="${esc(r.label)} ${esc(c)}"><option value="">고르기</option>${ac.options[c].map((o) => `<option>${esc(o)}</option>`).join('')}</select></td>`).join('')}</tr>`).join('')}</tbody></table>
      ${print ? '' : '<button type="button" class="btn" data-act="check-table">맞았는지 보기</button><p class="why" hidden></p>'}`;
  } else if (ac.type === 'written-explanation') {
    const rb = ac.rubric;
    body = print ? (show ? `<p class="ans">예시 답: ${esc(ac.sample)}</p><ul class="rubric">${rb.required.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : '<div class="ans-line"></div><div class="ans-line"></div><div class="ans-line"></div>')
      : writtenPracticeHtml();
    if (rb.preview) body += `<p class="preview"><b>미리보기</b> ${esc(rb.preview)}</p>`;
  }
  const expl = print && show ? `<p class="why">${esc(it.explanation)}</p>` : '';
  return `<div class="${print ? 'q' : 'card item'}" data-id="${it.id}">${print ? '' : lv}${head}${fig}${giv}${srcFig}${body}${expl}</div>`;
}
let FIG = {}, BOOKX = {}, MISC = null;
// 오답 → 오개념 교정 문장. 연결된 오개념이 없으면 해설만.
function whyHtml(it, ok, detail) {
  if (ok) return `<b class="ok">맞았어요!</b> ${esc(it.explanation)}`;
  const D = MISC?.distractors?.[it.id], T = MISC?.typed?.[it.id], ms = new Set();
  if (D && detail.picked != null) for (const i of [].concat(detail.picked)) if (D[i]) ms.add(D[i]);
  if (T && detail.typed) { let hit = false; for (const [re, m] of T.pats || []) if (re.test(detail.typed)) { ms.add(m); hit = true; } if (!hit && T.any) ms.add(T.any); }
  for (const m of [].concat(detail.m || [])) if (m) ms.add(m);
  const fixes = [...ms].map((m) => MISC.misconceptions[m]).filter(Boolean);
  return fixes.length ? fixes.map((f) => `<span class="mis-tag">${esc(f.label)}</span><span class="fix">${f.fix}</span>`).join('') : `<b class="no">다시 생각해 봐요.</b> ${esc(it.explanation)}`;
}
// ctx = { u, stage } 가 있으면 결과를 기록한다. onDone(ok, detail)
function wireItem(card, it, onDone, ctx) {
  const ac = it.answerContract;
  if (ac.type === 'written-explanation') wireWrittenPractice(card, it);
  const done = (ok, detail = {}) => { if (ctx) record(du(ctx.u), it, ctx.stage, ok, detail, MISC); onDone?.(ok, detail); };
  const CZ = ac.type === 'cloze' && MISC?.cloze?.[it.id];
  if (CZ) {
    const $why = card.querySelector('.why'), got = {};
    card.querySelectorAll('.chip-row').forEach((row) => row.querySelectorAll('.chip').forEach((ch) => ch.addEventListener('click', () => {
      if (row.dataset.done) return; row.dataset.done = 1;
      const k = +row.dataset.k, v = ch.dataset.v, ok = ac.blanks[k].accepted.includes(v) || ac.blanks[k].answer === v; got[k] = ok;
      const b = card.querySelector(`.blank[data-k="${k}"]`); b.innerHTML = ok ? esc(v) : `<s>${esc(v)}</s> ${esc(ac.blanks[k].answer)}`; b.classList.add('open', ok ? 'right' : 'wrong');
      ch.classList.add(ok ? 'right' : 'wrong'); if (!ok) row.querySelector(`.chip[data-v="${CSS.escape(ac.blanks[k].answer)}"]`)?.classList.add('right');
      if (Object.keys(got).length === ac.blanks.length) { const wrong = Object.entries(got).filter(([, o]) => !o).map(([i]) => +i), all = !wrong.length;
        const codes = wrong.map((k) => Array.isArray(CZ.wrong) ? CZ.wrong[k] : CZ.wrong).filter(Boolean);
        $why.hidden = false; $why.innerHTML = whyHtml(it, all, { m: codes }); done(all, { wrongBlanks: wrong, picked: null }); }
    })));
  } else card.querySelectorAll('.blank').forEach((b) => b.addEventListener('click', () => { b.textContent = ac.blanks[+b.dataset.k].answer; b.classList.add('open'); if ([...card.querySelectorAll('.blank')].every((x) => x.classList.contains('open'))) done(true, { revealed: true }); }));
  if (ac.type === 'single-choice') {
    const $why = card.querySelector('.why');
    card.querySelectorAll('.choice').forEach((btn) => btn.addEventListener('click', () => {
      if (card.dataset.done) return; card.dataset.done = 1;
      const i = +btn.dataset.i, ok = i === ac.answer;
      btn.classList.add(ok ? 'right' : 'wrong'); card.querySelector(`.choice[data-i="${ac.answer}"]`).classList.add('right');
      $why.hidden = false; $why.innerHTML = whyHtml(it, ok, { picked: i }); done(ok, { picked: i });
    }));
  }
  if (ac.type === 'multi-choice') {
    const $why = card.querySelector('.why'), picked = new Set();
    card.querySelectorAll('.choice').forEach((btn) => btn.addEventListener('click', () => {
      if (card.dataset.done) return; const i = +btn.dataset.i;
      picked.has(i) ? picked.delete(i) : picked.add(i); btn.classList.toggle('sel', picked.has(i)); btn.setAttribute('aria-pressed', picked.has(i));
      if (picked.size < ac.answers.length) return;
      card.dataset.done = 1; const ok = ac.answers.every((a) => picked.has(a));
      card.querySelectorAll('.choice').forEach((b) => { const k = +b.dataset.i; if (ac.answers.includes(k)) b.classList.add('right'); else if (picked.has(k)) b.classList.add('wrong'); });
      const pk = [...picked].filter((k) => !ac.answers.includes(k));
      $why.hidden = false; $why.innerHTML = whyHtml(it, ok, { picked: pk }); done(ok, { picked: pk });
    }));
  }
  if (ac.type === 'short-text') {
    const $in = card.querySelector('input'), $why = card.querySelector('.why');
    const norm = (x) => String(x).replace(/[\s()·.,/:\-]/g, '').replace(/ㄱ/g, '㉠').replace(/ㄴ/g, '㉡').replace(/ㄷ/g, '㉢').replace(/ㄹ/g, '㉣').replace(/[oO]/g, '○').replace(/[xX]/g, '×').toUpperCase();
    const check = () => { if (card.dataset.done || !$in.value.trim()) return; card.dataset.done = 1;
      const ok = ac.accepted.some((a) => norm(a) === norm($in.value)); $in.readOnly = true; $in.classList.add(ok ? 'right' : 'wrong');
      $why.hidden = false; $why.innerHTML = `${ok ? '' : `<b class="no">정답: ${esc(ac.answer)}</b> `}${whyHtml(it, ok, { typed: $in.value })}`; done(ok, { typed: $in.value }); };
    card.querySelector('[data-act=check-short]').addEventListener('click', check);
    $in.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  }
  card.querySelector('[data-act=check-table]')?.addEventListener('click', () => {
    if (card.dataset.done) return; const sels = [...card.querySelectorAll('select')];
    if (sels.some((s) => !s.value)) { sels.find((s) => !s.value).focus(); return; }
    let right = 0, total = 0;
    sels.forEach((s) => { total++; const ok = s.value === ac.rows[+s.dataset.r].answer[+s.dataset.c]; if (ok) right++; s.classList.add(ok ? 'right' : 'wrong'); s.disabled = true; });
    card.dataset.done = 1;
    const all = right === total, $why = card.querySelector('.why'); $why.hidden = false;
    $why.innerHTML = `<b class="${all ? 'ok' : 'no'}">${total}칸 중 ${right}칸 맞았어요.</b> ${whyHtml(it, all, { m: all ? null : MISC?.cells?.[it.id] })}`; done(all, { wrongCells: !all });
  });
}

// ── 화면 뼈대 ──
function frame(u, lesson, stepIdx, inner, { next, nextLabel = '다음' } = {}) {
  const st = store.get(u);
  $app.innerHTML = `<header class="top"><div class="wrap">
      <a class="back" href="#/">‹ 지도로</a><h1>${esc(lesson.title)}</h1>
      ${stepIdx != null ? `<nav class="dots" aria-label="단계">${STEPS.map((s, i) => `<a href="#/${u}/${i + 1}" class="${i === stepIdx ? 'on' : (st.done || []).includes(i) ? 'done' : ''}" aria-label="${s.label}"></a>`).join('')}</nav>` : ''}
      ${MISC ? `<a class="icon-btn diag-link" href="#/${u}/diagnose" title="진단·처방">진단</a>` : ''}<button class="icon-btn" id="voice" aria-pressed="${voiceOn}" title="읽어 주기">${voiceOn ? '소리 켬' : '소리'}</button>
    </div></header>
    <main class="wrap">${inner}</main>
    ${next ? `<div class="bottom"><div class="wrap"><a class="btn primary" href="${next}" style="display:flex;align-items:center;justify-content:center;text-decoration:none">${nextLabel}</a></div></div>` : ''}`;
  $app.querySelector('#voice').addEventListener('click', (e) => { voiceOn = !voiceOn; e.currentTarget.setAttribute('aria-pressed', voiceOn); e.currentTarget.textContent = voiceOn ? '소리 켬' : '소리'; if (!voiceOn) try { speechSynthesis.cancel(); } catch { /* */ } });
  if (stepIdx != null) { const d = new Set(st.done || []); d.add(stepIdx); store.set(u, { done: [...d], step: stepIdx }); }
  scrollTo(0, 0);
}
const labRowsKey = L => L.explore.lab.rowsKey || 'labRows';
const byId = (items) => Object.fromEntries(items.map((i) => [i.id, i]));
// 실제 사진·영상(위키미디어 공용 등 자유 이용 자료). 출처는 항상 화면에 같이 보인다.
const videoHtml = (v) => v ? `<figure class="card media video"><h3>${esc(v.title)}</h3>
    <video controls playsinline preload="metadata" ${v.poster ? `poster="${v.poster}"` : ''}><source src="${v.src}" type="video/${/\.mp4$/.test(v.src) ? 'mp4' : 'webm'}">${v.mp4 ? `<source src="${v.mp4}" type="video/mp4">` : ''}<source src="${v.full}" type="video/${/\.mp4$/.test(v.full) ? 'mp4' : 'webm'}"></video>
    <figcaption>${esc(v.tag || '실제 영상')} · <a href="${v.page}" target="_blank" rel="noopener">${esc(v.credit)}</a> · 안 보이면 <a href="${v.page}" target="_blank" rel="noopener">여기서 보기</a></figcaption></figure>` : '';
const galleryHtml = (g, title = '실제로 보기') => g?.length ? `<section class="card media"><h3>${esc(title)}</h3><div class="gallery">${g.map((m) => `<figure class="${m.tall ? 'tall' : ''}"><img src="${m.src}" alt="${esc(m.cap)}" loading="lazy"><figcaption>${esc(m.cap)}<small><a href="${m.page}" target="_blank" rel="noopener">${esc(m.credit)}</a></small></figcaption></figure>`).join('')}</div></section>` : '';

// ① 궁금
function stepEngage(u, L) {
  const e = L.engage, st = store.get(u);
  frame(u, L, 0, `<p class="step-label">${STEPS[0].label}</p><div id="t"></div>
    <div id="s3d"></div>${videoHtml(L.media?.engage)}
    <div class="card"><h3>${esc(e.question)}</h3><div class="choices">${e.predictions.map((p) => `<button type="button" class="choice ${st.prediction === p.id ? 'sel' : ''}" data-p="${p.id}">${esc(p.text)}</button>`).join('')}</div>
    <p class="why">${esc(e.predictionNote || '정답은 실험을 해 본 뒤에 알려 줄게요.')}</p></div>`, { next: `#/${u}/2`, nextLabel: '실험하러 가기' });
  teacher(document.getElementById('t'), e.say);
  if (e.scene) mount3D(document.getElementById('s3d'), e.scene, { autoplay: true, preview: e.scenePreview || false });
  $app.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => { store.set(u, { prediction: b.dataset.p }); $app.querySelectorAll('[data-p]').forEach((x) => x.classList.toggle('sel', x === b)); }));
}

// ② 실험 (가상 실험실 · 3D 보기 · 집 실험)
function stepExplore(u, L, mode) {
  const x = L.explore; mode = mode || 'lab';
  const names = { lab: '가상 실험실', scene: '3D로 보기', home: '집에서 실험' };
  frame(u, L, 1, `<p class="step-label">${STEPS[1].label}</p><div id="t"></div>
    <div class="modes" role="tablist">${x.modes.map((m) => `<button role="tab" aria-selected="${m === mode}" data-m="${m}">${esc(x.modeLabels?.[m] || names[m])}</button>`).join('')}</div>
    <div id="pane"></div>`, { next: `#/${u}/3`, nextLabel: '개념 정리하러 가기' });
  $app.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => { location.hash = `#/${u}/2/${b.dataset.m}`; }));
  const pane = document.getElementById('pane');
  if (mode === 'lab') {
    pane.innerHTML = `<div class="card"><p><b>${esc(x.lab.goal)}</b></p><div id="lab"></div></div>`;
    const handle = mountLabOf(x.lab.kind)(document.getElementById('lab'), { ...x.lab, rows: store.get(u)[labRowsKey(L)] || [], onRecord: (rows) => store.set(u, { [labRowsKey(L)]: rows }) });
    if (handle?.dispose) releasePage = () => handle.dispose();
  } else if (mode === 'model' && x.modelLab) {
    pane.innerHTML = `<div class="card"><p>${esc(x.modelLabel||'고리 탑 모형')} · ${esc(x.modelNotice||'높이 칸은 실제cm가 아니에요.')}</p><div id="lab"></div><div data-model-guide data-model-unit="${esc(u)}"></div></div>`;
    const handle = mountLabOf(x.modelLab.kind)(pane.querySelector('#lab'), { ...x.modelLab, rows:store.get(u).labRows || [], onRecord:rows=>store.set(u,{labRows:rows}) });
    if (handle?.dispose) releasePage = () => handle.dispose();
  } else if (mode === 'scene') {
    mount3D(pane, x.scene || L.engage.scene, { autoplay: false });
    if (L.media?.explore) pane.insertAdjacentHTML('beforeend', videoHtml(L.media.explore));
  } else {
    pane.innerHTML = kitHtml(u, x.home);
  }
  teacher(document.getElementById('t'), x.say, {slot:mode==='model'?pane.querySelector('[data-model-guide]'):null});
}
function kitHtml(u, h) {
  const buy = h.materials.filter((m) => m.have === 'buy');
  const link = (m) => m.buy.coupangUrl || `https://www.coupang.com/np/search?q=${encodeURIComponent(m.buy.query)}`;
  return `<div class="card"><h3>${esc(h.title)} <span class="level">${esc(h.duration || `${h.minutes}분`)} · ${esc(h.partnerLabel || (h.guardian ? '보호자와 함께' : '혼자 해도 돼요'))}</span></h3>
    ${h.qr ? `<div class="kit-qr"><img src="${h.qr}" alt="준비물 페이지로 가는 QR"><p class="lead">부모님 휴대폰으로 QR을 찍으면 준비물을 바로 살 수 있어요. 결제는 부모님이 해요.</p></div>` : `<p class="lead">${esc(h.lead || '집에 있는 준비물로 가열 없이 관찰해요.')}</p>`}</div>
    <div class="card"><h3>준비물</h3>${h.materials.map((m) => `<div class="mat"><span class="name">${esc(m.name)} <small class="lead">${esc(m.qty)}</small></span>${m.have === 'home' ? `<span class="tag">${esc(m.availability || '집에 있음')}</span>` : `<a class="buy" href="${esc(link(m))}" target="_blank" rel="noopener">쿠팡에서 찾기</a>`}</div>`).join('')}
    ${buy.length ? '<p class="lead" style="margin-top:8px">로켓배송 표시가 있는 상품을 고르면 배송비 부담이 적어요.</p>' : ''}</div>
    <div class="card"><h3>순서</h3><ol class="steps">${h.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
    <div class="card safety"><h3>안전</h3><ul>${h.safety.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
}

// ③ 개념
function stepExplain(u, L, items) {
  const x = L.explain, I = byId(items), st = store.get(u), rows = st[labRowsKey(L)] || [];
  const best = rows.reduce((a, r) => (!a || r.height > a.height ? r : a), null);
  const pred = L.engage.predictions.find((p) => p.id === st.prediction);
  frame(u, L, 2, `<p class="step-label">${STEPS[2].label}</p><div id="t"></div>
    ${pred ? `<div class="card from-data">네 예상: <b>${esc(pred.text)}</b> — ${L.engage.observationBased ? '내 관찰 기록과 비교해 보고, 아직 확인하지 못한 것은 더 살펴봐요.' : st.prediction === L.engage.answer ? '실험 결과와 같았어요!' : (L.engage.wrongNote || '실험 결과는 달랐어요. 마주 보는 면의 극이 까닭이었어요.')}</div>` : ''}
    ${(() => { const fd = typeof x.fromData === 'function' ? x.fromData(rows) : best ? `${x.fromData.replace('{floating}', best.floating)} (탑 높이 ${best.height}칸)` : ''; return fd ? `<div class="card from-data">${esc(fd)}</div>` : ''; })()}
    <p class="analogy">${esc(x.analogy)}</p>${conceptCardsHtml(x.concepts)}
    ${galleryHtml(L.media?.gallery)}
    ${x.cards.map((id) => itemHtml(I[id])).join('')}
    ${itemHtml(I[x.table])}
    <h3>잠깐 확인</h3>${x.miniTest.map((id) => itemHtml(I[id])).join('')}`, { next: `#/${u}/4`, nextLabel: '영재원 문제로 넓히기' });
  teacher(document.getElementById('t'), x.say, { big: true });
  $app.querySelectorAll('.item').forEach((c) => wireItem(c, I[c.dataset.id], null, { u, stage: x.miniTest.includes(c.dataset.id) ? 'mini' : 'concept' }));
}

// ④ 확장
const readingLab = (u, L, { personal = true } = {}) => (el, lifecycle) => mountLabOf(L.explore.lab.kind)(el, {
  ...L.explore.lab, ...lifecycle, personal, rows: personal ? store.get(u)[labRowsKey(L)] || [] : [], onRecord: rows => { if (personal) store.set(u, { [labRowsKey(L)]: rows }); },
});
function stepElaborate(u, L, items) {
  const x = L.elaborate, I = byId(items);
  frame(u, L, 3, `<p class="step-label">${STEPS[3].label}</p><div id="t"></div>
    ${x.reading.magazine ? `<a class="btn reading-open" href="#/${u}/reading">읽을거리 한 쪽 보기 · 인쇄</a>${readingHtml(x.reading.magazine)}<div class="card reading original-reading"><h3>원래 읽을거리 · ${esc(x.reading.title)}</h3><p>${esc(x.reading.text)}</p></div>` : `<div class="card reading"><h3>${esc(x.reading.title)}</h3>${L.media?.reading ? `<figure class="side"><img src="${L.media.reading.src}" alt="${esc(L.media.reading.cap)}" loading="lazy"><figcaption>${esc(L.media.reading.cap)}<small>${esc(L.media.reading.credit)}</small></figcaption></figure>` : ''}<p>${esc(x.reading.text)}</p></div>`}
    ${x.items.map((id) => itemHtml(I[id])).join('')}
    ${x.notebook ? `<div class="card"><h3>그림 수행과 소개 자료</h3><p>사육장 그림을 그리고 관찰 기록으로 소개 자료를 만들어요. 실제 공유한 뒤 들은 질문도 남겨요.</p><a class="btn" href="#/${u}/2/lab">내 탐구 기록 열기</a></div>` : ''}
    ${x.report ? `<div class="card"><h3>탐구보고서</h3><p class="lead">${esc(x.reportNote || '실험 기록이 보고서에 자동으로 들어가 있어요. 빈칸만 내 말로 채워요.')}</p><a class="btn" href="#/${u}/report" style="display:inline-flex;align-items:center;text-decoration:none">보고서 쓰기</a></div>` : ''}`,
  { next: `#/${u}/5`, nextLabel: '마지막 점검' });
  teacher(document.getElementById('t'), x.say);
  if (x.reading.magazine) releasePage = wireReading($app.querySelector('main'), { mountLab: readingLab(u, L) });
  $app.querySelectorAll('.item').forEach((c) => wireItem(c, I[c.dataset.id], null, { u, stage: 'elaborate' }));
}

// ⑤ 점검 — 관문 2/3, 다시 풀기는 보기 섞기
function shuffleItem(it) {
  if (it.answerContract.type !== 'single-choice') return it;
  const order = it.choices.map((_, i) => i).sort(() => Math.random() - 0.5);
  return { ...it, choices: order.map((i) => it.choices[i]), answerContract: { ...it.answerContract, answer: order.indexOf(it.answerContract.answer) } };
}
function stepEvaluate(u, L, items, retry = false) {
  const x = L.evaluate, I = byId(items);
  const list = x.items.map((id) => (retry ? shuffleItem(I[id]) : I[id]));
  frame(u, L, 4, `<p class="step-label">${STEPS[4].label}</p><div id="t"></div>
    ${x.performanceNote ? `<p class="card">${esc(x.performanceNote)}</p>` : ''}${list.map((it, k) => itemHtml(it, { no: k + 1 })).join('')}<div id="res"></div>`);
  teacher(document.getElementById('t'), x.say);
  let answered = 0, right = 0; const wrongIds = [];
  $app.querySelectorAll('.item').forEach((c, k) => wireItem(c, list[k], (ok) => {
    answered++; if (ok) right++; else wrongIds.push(list[k].id);
    if (answered === list.length) {
      const pass = right >= x.pass; store.set(u, { passed: pass || store.get(u).passed, best: Math.max(right, store.get(u).best || 0) });
      const diag = MISC ? `<a class="btn" href="#/${u}/diagnose" style="display:inline-flex;align-items:center;text-decoration:none">진단 보기</a>` : '';
      document.getElementById('res').innerHTML = `<div class="card result"><p class="score">${right} / ${list.length}</p>
        <p>${pass ? '관문 통과! 깃발을 받았어요.' : `${x.pass}문제 이상 맞으면 통과예요.`}</p>
        <div class="print-bar" style="justify-content:center">${pass ? `<button class="btn" id="again">다시 풀기</button>${diag}<a class="btn primary" href="#/" style="display:inline-flex;align-items:center;text-decoration:none">다음 정거장</a>` : `<a class="btn" href="#/${u}/3" style="display:inline-flex;align-items:center;text-decoration:none">개념 다시 보기</a>${diag}<button class="btn primary" id="again">다시 풀기</button>`}</div></div>
        ${MISC && wrongIds.length ? `<div id="drill"></div>` : ''}`;
      teacher(document.getElementById('t'), [{ mood: pass ? 'praise' : 'encourage', text: pass ? '정말 잘했어요!' : '괜찮아요, 한 번 더 해 볼까요?' }]);
      document.getElementById('again').addEventListener('click', () => stepEvaluate(u, L, items, true));
      if (MISC && wrongIds.length) drillFor(u, wrongIds, document.getElementById('drill'));
    }
  }, { u, stage: 'evaluate' }));
}

// 틀린 문항의 오개념마다 유사문항 한 판 더(같은 오개념이 오답 보기로 들어 있는 문항, 안 푼 것 먼저)
function drillFor(u, wrongIds, el) {
  const pool = [...(BOOKX.similar || []), ...(BOOKX.source || []), ...(BOOKX.items || [])];
  const L = readLog(du(u)), ms = new Set();
  for (const id of wrongIds) { const e = [...L].reverse().find((x) => x.id === id); for (const m of e?.m || []) ms.add(m); }
  if (!ms.size) return;
  el.innerHTML = `<h3 class="h-drill">틀린 까닭으로 한 판 더</h3>` + [...ms].map((m) => { const M = MISC.misconceptions[m], its = remedyItems(du(u), m, MISC, pool, 2).filter((i) => !wrongIds.includes(i.id));
    return its.length ? `<div class="card drill"><p class="mis-tag">${esc(M.label)}</p><p class="fix">${M.fix}</p></div>${its.map((it) => itemHtml(it)).join('')}` : ''; }).join('');
  const I = Object.fromEntries(pool.map((i) => [i.id, i]));
  el.querySelectorAll('.item').forEach((c) => wireItem(c, I[c.dataset.id], null, { u, stage: 'remedy' }));
}

// 진단·분석·처방 — 학습 중 고른 오답을 오개념표로 읽어 정리한다(학생용/강사용, 인쇄)
function pageDiagnose(u, L, items, mode = 'student') {
  const A = analyze(du(u), MISC), tx = BOOKX.taxonomy, pool = [...(BOOKX.similar || []), ...(BOOKX.source || []), ...items];
  const I = Object.fromEntries(pool.map((i) => [i.id, i])), T = mode === 'teacher';
  const STAGE = { concept: '개념', mini: '잠깐 확인', elaborate: '확장', evaluate: '점검', sub: '유형별', remedy: '한 판 더', book: '교재', 'book-concept': '교재 개념', daily: 'Daily Test', exam: '단원평가' };
  const ST = { confirmed: ['확정', 'st-c'], suspected: ['의심', 'st-s'], resolved: ['해소', 'st-r'] };
  const pct = (o) => (o.tot ? Math.round((o.ok / o.tot) * 100) : null);
  const bar = (name, o) => { const p = pct(o); return `<div class="bar"><span>${esc(name)}</span><i><b style="width:${p ?? 0}%" class="${p == null ? '' : p < 60 ? 'weak' : p < 80 ? 'mid' : 'good'}"></b></i><em>${p == null ? '—' : `${p}%`}<small> ${o.ok}/${o.tot}</small></em></div>`; };
  const elems = (tx?.elements || []).map((e) => bar(e.name, A.byElement[e.id] || { ok: 0, tot: 0 })).join('');
  const pickText = (e) => { const it = I[e.id]; if (e.chip) return `'${e.chip}' 자리를 틀림`; if (!it) return ''; if (e.picked != null && it.choices) return [].concat(e.picked).map((i) => `${CIRC[i]} ${it.choices[i]}`).join(' / '); if (e.typed) return `"${e.typed}"`; return '빈칸·표를 틀림'; };
  const evText = (e) => (e.id.startsWith('book:') ? '개념 정리 빈칸' : `${I[e.id]?.prompt?.slice(0, 40) || e.id}…`);
  const cards = A.order.map((m, ci) => { const M = MISC.misconceptions[m], r = A.mis[m], [lab, cls] = ST[r.status];
    const rem = remedyItems(du(u), m, MISC, pool, 3);
    return `<section class="card mis ${cls}"><div class="mis-head"><span class="st">${lab}</span><h3>${esc(M.label)}</h3></div>
      <p class="fix">${M.fix}</p>
      <details ${T ? 'open' : ''}><summary>근거 ${r.wrong.length}건${r.streak ? ` · 그 뒤 ${r.streak}번 연속 맞힘` : ''}</summary><ul class="ev">${r.wrong.map((e) => `<li><b>${esc(STAGE[e.stage] || e.stage)}</b> ${esc(evText(e))} → <span class="picked">${esc(pickText(e))}</span></li>`).join('')}</ul></details>
      ${r.status === 'resolved' ? '' : `<div class="rx"><b>처방</b> <a href="#/${u}/${MISC.remedy?.[m]?.step || 3}">${['', '궁금', '실험', '개념', '확장', '점검'][MISC.remedy?.[m]?.step || 3]} 화면 다시 보기</a> · 아래 ${rem.length}문제로 확인</div>
      <details class="rx-d" ${ci === 0 ? 'open' : ''}><summary>처방 문제 ${rem.length}개 풀기</summary><div class="rx-items">${rem.map((it) => itemHtml(it)).join('')}</div></details>`}</section>`; }).join('');
  const verdict = !A.total ? '아직 푼 문제가 없어요. 5단계 탐구나 유형별 문제를 풀면 여기에 진단이 쌓여요.'
    : A.order.filter((m) => A.mis[m].status === 'confirmed').length ? `되풀이되는 오개념이 <b>${A.order.filter((m) => A.mis[m].status === 'confirmed').length}개</b> 있어요. 빨간 카드부터 처방 문제를 풀어요.`
    : A.order.filter((m) => A.mis[m].status === 'suspected').length ? '한 번씩 헷갈린 것이 있어요. 노란 카드의 문제로 확인해요.' : '오개념 없이 잘 이해하고 있어요!';
  frame(u, L, null, `<p class="step-label">진단 · 분석 · 처방</p><h2>${esc(L.title)}</h2>
    <div class="print-bar no-print"><a class="btn${T ? '' : ' primary'}" href="#/${u}/diagnose">학생용</a><a class="btn${T ? ' primary' : ''}" href="#/${u}/diagnose/teacher">강사용</a><button class="btn" onclick="print()">인쇄</button>${T ? '<button class="btn" id="reset">기록 지우기</button>' : ''}</div>
    <div class="card sum"><p class="score">${A.right} / ${A.total}</p><p class="verdict">${verdict}</p>
      <p class="legend"><span class="st st-c">확정</span> 서로 다른 문제 2개 이상에서 같은 오개념 <span class="st st-s">의심</span> 1번 <span class="st st-r">해소</span> 그 뒤 2번 연속 맞힘${A.slips ? ` · 단순 실수 ${A.slips}` : ''}${A.reveals ? ` · 답 열어 봄 ${A.reveals}` : ''}</p></div>
    <div class="card"><h3>소단원별 정답률</h3>${elems}</div>
    ${cards || ''}
    ${T ? `<div class="card"><h3>유형별 정답률</h3>${(tx?.types || []).filter((t) => A.byType[t.id]).map((t) => bar(t.name, A.byType[t.id])).join('') || '<p class="lead">아직 없음</p>'}</div>` : ''}`);
  $app.querySelectorAll('.rx-items .item').forEach((c) => wireItem(c, I[c.dataset.id], () => setTimeout(() => pageDiagnose(u, L, items, mode), 1400), { u, stage: 'remedy' }));
  $app.querySelector('#reset')?.addEventListener('click', () => { if (confirm('이 단원의 학습 기록을 지울까요?')) { clearLog(du(u)); pageDiagnose(u, L, items, mode); } });
}

// 소단원 = 교육과정 내용 요소. 유형별로 유사문항을 푼다.
function pageSub(u, L, eid) {
  const tx = BOOKX.taxonomy, sim = BOOKX.similar || [], src = BOOKX.source || [], extra = (BOOKX.items || []).filter((q) => q.status === 'authored' && ['authored-supplement','authored-practice','authored-assessment'].includes(q.sourceRef?.type)), e = tx?.elements.find((x) => x.id === eid);
  if (!e) { location.replace('#/'); return; }
  const types = tx.types.filter((t) => t.element === e.id);
  frame(u, L, null, `<p class="step-label">소단원 ${tx.elements.indexOf(e) + 1}</p><h2>${esc(e.name)}</h2>
    ${L.engage ? `<div class="print-bar"><a class="btn primary" href="#/${u}/1" style="display:inline-flex;align-items:center;text-decoration:none">5단계 탐구로 배우기</a></div>` : ''}
    ${extra.length && (!L.engage || BANK[u]?.sourcePending) ? `<div class="print-bar"><a class="btn" href="#/${u}/print/student">${esc(BANK[u]?.paperLabel||'창작 학습 문제지')}</a><a class="btn" href="#/${u}/print/teacher">교사 해설</a></div>` : ''}
    ${src.length ? `<div class="print-bar sub-exam"><span>${esc(bankLabel(BANK[u]))}</span>${[...new Set(src.map((x) => x.sourceRef.set))].map((n) => `<a class="btn" href="#/${u}/exam/${n}">${esc(groupLabel(BANK[u], n))}</a>`).join('')}</div>` : ''}
    <nav class="modes" aria-label="소단원">${tx.elements.map((x, i) => `<a href="#/${u}/sub/${x.id}" class="btn" style="display:inline-flex;align-items:center;text-decoration:none;min-height:44px;font-size:17px${x.id === e.id ? ';background:var(--navy);color:var(--on-navy)' : ''}">${i + 1}</a>`).join('')}</nav>
    ${types.map((t) => { const os = src.filter((s) => s.taxonomy.type === t.id), ss = sim.filter((s) => s.taxonomy.type === t.id), es = extra.filter((s) => s.taxonomy.type === t.id);
      return `<h3>${esc(t.name)}</h3><p class="lead">${esc(t.desc)}</p>${os.length ? `<p class="sub-h">${esc(bankLabel(BANK[u]))} 문제 ${os.length}</p>${os.map((s) => itemHtml(s)).join('')}<p class="sub-h">비슷한 문제 ${ss.length}</p>` : ''}${ss.map((s) => itemHtml(s)).join('')}${es.length ? `<p class="sub-h">${BANK[u]?.authored ? '창작 평가' : '보충 문제'} ${es.length} · 직접 만든 문제예요</p>${es.map((s) => itemHtml(s)).join('')}` : ''}`; }).join('')}`);
  const I = Object.fromEntries([...sim, ...src, ...extra].map((s) => [s.id, s]));
  $app.querySelectorAll('.item').forEach((c) => wireItem(c, I[c.dataset.id], null, { u, stage: 'sub' }));
}

// 준비물 페이지 (QR 도착지)
function pageKit(u, L) {
  frame(u, L, null, `<p class="step-label">준비물</p><h2>${esc(L.explore.home.title)}</h2>${kitHtml(u, L.explore.home)}
    <p class="lead"><a href="#/${u}/1">학습 처음으로</a></p>`);
}

// 탐구 기록 앱 설정: 기본 실험이 기록 앱인 단원은 lab, 3D 실험 수업 단원은 선택 기능 records
const inqOf = (L) => (L.explore?.records?.kind === 'inquiry' ? L.explore.records : L.explore?.lab?.kind === 'inquiry' ? L.explore.lab : null);
// 탐구보고서 — 자동 채움 + 기기 저장 + 인쇄
function reportAuto(u, L) {
  const st = store.get(u), h = L.explore.home;
  let rows = st[labRowsKey(L)] || [];
  if (L.explore.lab.kind === 'life') { try { rows = lifeRows(loadLife(localStorage).state); } catch { rows = []; } }
  const pred = L.engage.predictions.find((p) => p.id === st.prediction);
  return {
    ...(L.explore.lab.kind === 'animal' ? (() => { try { return animalReportSections(loadAnimal(localStorage)); } catch { return {}; } })() : {}),
    ...(inqOf(L) ? (()=>{try{return inquirySections(inqOf(L).config,loadInquiry(inqOf(L).config,localStorage));}catch{return {};}})() : {}),
    ...(L.explore.lab.kind === 'plant' ? (() => { try { return plantReportSections(loadPlant(localStorage)); } catch { return {}; } })() : {}),
    'engage.question': L.engage.question,
    'engage.prediction': pred ? `${pred.text}(이)라고 예상했어요.` : '',
    'explore.home.materials': h.materials.map((m) => `${m.name} ${m.qty}`).join(', '),
    'explore.home.steps': h.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'),
    'explore.lab.table': rows.length ? rows.map((r) => (L.explore.lab.rowText ? L.explore.lab.rowText(r) : `${r.shape} → 떠 있는 층 ${r.floating}, 높이 ${r.height}칸`)).join('\n') : '',
  };
}
function pageReport(u, L) {
  const R = L.report, auto = reportAuto(u, L), saved = store.get(u).report || {};
  frame(u, L, null, `<p class="step-label">탐구보고서</p><h2>${esc(R.title)}</h2>
    <div class="print-bar no-print"><button class="btn" onclick="print()">A4로 인쇄</button><a class="btn" href="#/${u}/${L.explore.records ? 'records' : '4'}" style="display:inline-flex;align-items:center;text-decoration:none">${L.explore.records ? '탐구 기록장으로' : '확장으로 돌아가기'}</a></div>
    <form class="report card">${R.sections.map((s) => `<label for="r-${s.key}">${esc(s.label)}</label>${s.hint ? `<p class="hint">${esc(s.hint)}</p>` : ''}
      <textarea id="r-${s.key}" data-k="${s.key}">${esc(saved[s.key] ?? (s.from ? auto[s.from] : s.default) ?? '')}</textarea>`).join('')}
    </form>
    <div class="card"><h3>스스로 점검</h3><ul class="checks">${R.checks.map((c) => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join('')}</ul></div>`);
  $app.querySelectorAll('textarea[data-k]').forEach((t) => t.addEventListener('input', () => { const r = store.get(u).report || {}; r[t.dataset.k] = t.value; store.set(u, { report: r }); }));
  if (inqOf(L) || u === 's31-u01' || u === 's31-u02' || u === 's31-u03') {
    const main = $app.querySelector('main'), printCopy = document.createElement('article');
    main.classList.add('force-report'); if (u === 's31-u02') main.classList.add('animal-report'); if (u === 's31-u03') main.classList.add('plant-report'); printCopy.className = 'force-report-print'; main.append(printCopy);
    // 인쇄에서는 스크롤되는 입력칸 대신 전체 글을 보여 주어 긴 답도 잘리지 않게 한다.
    const prepare = () => { printCopy.innerHTML = `<h1>${esc(R.title)}</h1>` + R.sections.map((s) => `<section><h2>${esc(s.label)}</h2><p>${esc(main.querySelector(`#r-${s.key}`).value || '미기록')}</p></section>`).join(''); };
    prepare(); addEventListener('beforeprint', prepare); releasePage = () => removeEventListener('beforeprint', prepare);
  }
}

// 탐구 기록장(선택 기능) — 사고력 수업으로 바꾼 단원의 예전 기록 앱. 저장 키(sciLab.inquiry.<단원>·sciLab.v2 행)는 그대로라 예전 기록이 이어진다.
function pageRecords(u, L) {
  const R = L.explore?.records; if (!R) { location.replace(`#/${u}/start`); return; }
  const key = R.rowsKey || 'labRows';
  $app.innerHTML = `<header class="top"><div class="wrap"><a class="back" href="#/${u}/start">‹ 처음으로</a><h1>${esc(R.title)}</h1></div></header>
    <main class="wrap records-page"><p class="step-label">${esc(placeLabel(u))} · 선택 기능</p><h2>${esc(L.title)} · 탐구 기록장</h2><p class="lead">${esc(R.note || '')}</p>
      <p class="start-more"><a href="#/${u}/start">사고력 수업으로 돌아가기</a> · <a href="#/${u}/report">탐구보고서로 정리하기</a> · <a href="#/${u}/records-book/student">기록 교재(학생용)</a> · <a href="#/${u}/records-book/teacher">기록 교재(교사용)</a></p>
      <div class="lab-host records-host"></div></main>`;
  let H = null; Promise.resolve(mountLabOf(R.kind)($app.querySelector('.records-host'), { ...R, personal: true, rows: store.get(u)[key] || [], onRecord: (rows) => store.set(u, { [key]: rows }) })).then((h) => { H = h; });
  releasePage = () => H?.dispose?.(); scrollTo(0, 0);
}

// 교재 인쇄: student(빈칸) · teacher(정답 포함) · answers(정답·해설만)
function pageBook(u, L, items, mode) {
  if ((!L.explain || BANK[u]?.sourcePending) && items.length && items.every(q => q.status === 'authored')) {
    $app.innerHTML = practicePaperHtml({unit:u,title:L.title,course:items[0].sourceRef?.course || '',items,references:BOOKX.guidance,mode});
    return;
  }
  const I = byId(items), show = mode === 'teacher';
  const kyo = items.filter((i) => i.taxonomy.track === '교과'), yeong = items.filter((i) => i.taxonomy.track === '영재성');
  const h = L.explore?.home; let n = 0;
  const qs = (list) => list.map((it) => itemHtml(it, { print: true, show, no: ++n })).join('');
  const answers = () => { let k = 0; return [...kyo, ...yeong].map((it) => { k++; const ac = it.answerContract;
    const a = ac.type === 'single-choice' ? CIRC[ac.answer] : ac.type === 'multi-choice' ? ac.answers.map((i) => CIRC[i]).join(', ') : ac.type === 'short-text' ? ac.answer : ac.type === 'cloze' ? ac.blanks.map((b) => b.answer).join(', ') : ac.type === 'table-fill' ? ac.rows.map((r) => `${r.label}: ${r.answer.join('·')}`).join(' / ') : ac.sample;
    return `<div class="q"><span class="no">${k}.</span> <b class="ans">${esc(a)}</b> — ${esc(it.explanation)}</div>`; }).join(''); };
  const chapter = mode === 'answers' || !L.explain ? '' : `
    <section class="page"><h2>${esc(L.title)} — 개념 정리</h2>
      <p class="analogy">${esc(L.explain.analogy)}</p>
      ${L.explain.cards.map((id) => itemHtml(I[id], { print: true, show })).join('')}
      ${itemHtml(I[L.explain.table], { print: true, show })}</section>
    <section class="page page-break"><h2>실험 — ${esc(h.title)}</h2>
      <p><b>알아볼 것</b> ${esc(L.engage.question)}</p>
      <p><b>원리</b> ${esc(L.explain.principle || '같은 극끼리는 밀어 내고 다른 극끼리는 끌어당겨요(개념 정리 쪽).')}</p>
      <div class="kit-qr">${h.qr ? `<img src="${h.qr}" alt="준비물 QR" style="width:30mm;height:30mm">` : ''}<div><b>준비물</b><ul>${h.materials.map((m) => `<li>${esc(m.name)} ${esc(m.qty)}${m.have === 'buy' ? ' (QR로 구매)' : ''}</li>`).join('')}</ul></div></div>
      <h3>순서</h3><ol class="steps">${h.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      <h3>안전</h3><ul>${h.safety.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <h3>결과 기록</h3><table class="tbl"><thead><tr>${L.explore.lab.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${[1, 2, 3, 4].map(() => `<tr>${L.explore.lab.columns.map(() => '<td>&nbsp;</td>').join('')}</tr>`).join('')}</tbody></table></section>
    <section class="page page-break rep-print"><h2>탐구보고서</h2>${L.report.sections.map((s) => `<h3>${esc(s.label)}</h3><div class="ans-line"></div><div class="ans-line"></div>`).join('')}</section>
    <section class="page page-break"><h2>문제 — 교과</h2>${qs(kyo)}</section>
    <section class="page page-break"><h2>문제 — 영재성</h2>${qs(yeong)}</section>`;
  const tx = BOOKX.taxonomy, sim = BOOKX.similar || [];
  const typed = mode !== 'answers' && tx && sim.length ? tx.elements.map((e) => `<section class="page page-break"><h2>유형별 문제 — ${esc(e.name)}</h2>
      ${tx.types.filter((t) => t.element === e.id).map((t) => `<h3>${esc(t.name)}</h3><p class="lead">${esc(t.desc)}</p>${sim.filter((s) => s.taxonomy.type === t.id).map((s) => itemHtml(s, { print: true, show, no: ++n })).join('')}`).join('')}</section>`).join('') : '';
  const simAns = () => { let k = kyo.length + yeong.length; return sim.map((it) => { k++; const ac = it.answerContract;
    const a = ac.type === 'single-choice' ? CIRC[ac.answer] : ac.type === 'multi-choice' ? ac.answers.map((i) => CIRC[i]).join(', ') : ac.type === 'short-text' ? ac.answer : ac.sample;
    return `<div class="q"><span class="no">${k}.</span> <b class="ans">${esc(a)}</b> — ${esc(it.explanation)}</div>`; }).join(''); };
  const tail = mode === 'student' ? '' : `<section class="page page-break"><h2>정답·해설</h2>${answers()}${simAns()}</section>`;
  $app.innerHTML = `<div class="book"><div class="wrap no-print print-bar">
      <a class="btn" href="#/${u}/print/student" style="display:inline-flex;align-items:center;text-decoration:none">학생용</a>
      <a class="btn" href="#/${u}/print/teacher" style="display:inline-flex;align-items:center;text-decoration:none">교사용</a>
      <a class="btn" href="#/${u}/print/answers" style="display:inline-flex;align-items:center;text-decoration:none">정답·해설만</a>
      <button class="btn primary" onclick="print()">인쇄</button></div>
    <div class="wrap">${chapter}${typed}${tail}</div></div>`;
}

// GFIELD 실험 과학 영재 — 실험 교재(웹·A4 인쇄)와 화면 수업 자료(가르치기·스스로 공부하기)
// 사고력 수업으로 바꾸기 전의 탐구 기록 교재(선택 기능 · #/<단원>/records-book)
const RECORDS_BOOKS = { 'c22-s42-u02': () => import('../data/book/c22-s42-u02.records-book.js'), 'c22-s42-u01': () => import('../data/book/c22-s42-u01.records-book.js'), 'c22-s42-u04': () => import('../data/book/c22-s42-u04.records-book.js'), 'c22-s32-u04': () => import('../data/book/c22-s32-u04.records-book.js'), 'c22-s32-u01': () => import('../data/book/c22-s32-u01.records-book.js'), 'c22-s32-u02': () => import('../data/book/c22-s32-u02.records-book.js'), 'c22-s32-u03': () => import('../data/book/c22-s32-u03.records-book.js'),
  's41-u01': () => import('../data/book/s41-u01.inquiry.book.js'), 's41-u02': () => import('../data/book/s41-u02.inquiry.book.js'), 's41-u03': () => import('../data/book/s41-u03.inquiry.book.js'), 's41-u04': () => import('../data/book/s41-u04.inquiry.book.js') };
const BOOKS = { 'c22-s61-u01':()=>import('../data/book/c22-s61-u01.editorial.js?v=6'), 'c22-s52-u04':()=>import('../data/book/c22-s52-u04.book.js'), 'c22-s52-u03':()=>import('../data/book/c22-s52-u03.editorial.js?v=10'), 'c22-s52-u02':()=>import('../data/book/c22-s52-u02.book.js'), 'c22-s52-u01':()=>import('../data/book/c22-s52-u01.book.js'), 'c22-s51-u04':()=>import('../data/book/c22-s51-u04.book.js'), 'c22-s51-u03':()=>import('../data/book/c22-s51-u03.book.js'), 'c22-s51-u02':()=>import('../data/book/c22-s51-u02.book.js'), 'c22-s51-u01':()=>import('../data/book/c22-s51-u01.editorial.js?v=11'), 'c22-s42-u04':()=>import('../data/book/c22-s42-u04.book.js'), 'c22-s42-u03':()=>import('../data/book/c22-s42-u03.book.js'), 'c22-s42-u02':()=>import('../data/book/c22-s42-u02.book.js'), 'c22-s42-u01':()=>import('../data/book/c22-s42-u01.book.js'), 's41-u04':()=>import('../data/book/s41-u04.book.js'), 'c22-s32-u04':()=>import('../data/book/c22-s32-u04.book.js'), 'c22-s32-u03':()=>import('../data/book/c22-s32-u03.book.js'), 'c22-s32-u02':()=>import('../data/book/c22-s32-u02.book.js'), 'c22-s32-u01':()=>import('../data/book/c22-s32-u01.book.js'), 's31-u03': () => import('../data/book/s31-u03.book.js'), 's31-u02': () => import('../data/book/s31-u02.editorial.js?v=12'), 's31-u01': () => import('../data/book/s31-u01.book.js'), 's31-u04': () => import('../data/book/s31-u04.book.js'), 's52-u01': () => import('../data/book/s52-u01.book.js'), 's51-u05': () => import('../data/book/s51-u05.book.js'), 's51-u04': () => import('../data/book/s51-u04.book.js'), 's51-u03': () => import('../data/book/s51-u03.book.js'), 's51-u02': () => import('../data/book/s51-u02.book.js'), 's51-u01': () => import('../data/book/s51-u01.book.js'), 's42-u05': () => import('../data/book/s42-u05.book.js'), 's42-u04': () => import('../data/book/s42-u04.book.js'), 's42-u03': () => import('../data/book/s42-u03.book.js'), 's42-u02': () => import('../data/book/s42-u02.book.js'), 's41-u01': () => import('../data/book/s41-u01.book.js'), 's41-u02': () => import('../data/book/s41-u02.book.js'), 's41-u03': () => import('../data/book/s41-u03.book.js'), 's41-u03b': () => import('../data/book/s41-u03b.book.js'), 's42-u01': () => import('../data/book/s42-u01.book.js') };
// 3D 실험 수업 단원 11개. 실험노트·문제집 지면(workbook)은 예전 기록 교재를 바탕으로 만든 것이라 따로 읽는다.
const LESSON_UNITS = new Set(['s41-u01','s41-u02','s41-u03','s41-u04',...['c22-s32-u01','c22-s32-u02','c22-s32-u03','c22-s32-u04','c22-s42-u01','c22-s42-u02','c22-s42-u04','s41-u04'].filter((u) => u !== 's41-u04')]);
const PAPER_BOOKS = { ...RECORDS_BOOKS, 'c22-s42-u04': () => import('../data/book/c22-s42-u04.editorial.js?v=9') };
// 수업 화면(스스로 공부·가르치기)은 수업 차례(plan)가 필요하다 — 새 인쇄 교재(editorial)에 차례가 없는 단원은 수업용 파일을 읽는다.
const LESSON_BOOKS = { 'c22-s51-u01': () => import('../data/book/c22-s51-u01.book.js'), 'c22-s52-u03': () => import('../data/book/c22-s52-u03.book.js'), 's31-u02': () => import('../data/book/s31-u02.book.js') };
// 교재·수업 화면 위쪽: 모드를 다시 고르는 메뉴는 두지 않는다(첫 화면에서 이미 골랐다). 처음으로 + 필요하면 인쇄만.
function labBar(u, { print = false } = {}) {
  return `<div class="bk-bar no-print"><a class="btn" href="#/${u}/start">‹ 처음으로</a>${print ? '<button class="btn primary" onclick="print()">A4 인쇄</button>' : ''}</div>`;
}
// 첫 화면: 무엇을 할지 처음에 바로 고른다 — 학생 교재 · 교사 교재 · 스스로 공부 · 가르치기
// 선생님 확인: 이 기기의 스스로 공부 쓰기 답 중 규칙으로 가리지 못한 것 — 맞음/다시 쓰기·한마디
async function pageCheck(only) {
  const { renderCheck, records } = await import('./check.js');
  const known = [...new Set([...Object.keys(BOOKS), ...Object.keys(BANK)])];
  const selected = known.includes(only) ? only : null;
  // 전체 확인도 실제 기록이 있는 단원만 읽어 빈 은행을 한꺼번에 불러오지 않는다.
  const active = selected ? [selected] : [...new Set(records(known).map((r) => r.u))];
  await renderCheck($app, { units: active, only: selected,
    loadUnit: async (u) => {
      const load = UNITS[u] || bankLoader(u);
      const [b,m] = await Promise.all([BOOKS[u] ? BOOKS[u]() : null, load()]);
      const pool = [...(m.similar || []), ...(m.source || []), ...(m.items || [])];
      return { ch: b?.chapter || { no:'', title:m.unit?.title || m.taxonomy?.title || u, assessment:Boolean(BANK[u]?.assessment) }, similar:pool,
        ...(b ? {} : { back:'#/bank', backLabel:'문제은행으로' }) };
    } });
}
async function pageStart(u, L) {
  let bookMod = BOOKS[u] ? await BOOKS[u]().catch(() => null) : null;
  const src = BOOKX.source || [];
  if (bookMod && isReadingEdition(u)) bookMod={...bookMod,chapter:{...bookMod.chapter,workbookRoute:'workbook'}};
  const sets = [...new Set(src.map((x) => x.sourceRef.set))];
  if (!bookMod && BANK[u]?.bankOnly && src.length) {
    const links=[['sub/E1','소단원별 문제'],['print/student','학생 문제지'],['print/teacher','교사 해설'],['print/answers','정답·해설만'],['print/quick','빠른 정답표'],...sets.map(n=>['exam/'+n,groupLabel(BANK[u],n)])];
    $app.innerHTML=`<header class="top"><div class="wrap"><a class="back" href="#/">‹ 지도로</a><h1>GFIELD · 지필드</h1></div></header><main class="wrap start"><h2>${esc(L.title)}</h2><p>문제와 자료를 골라 학습해요.</p><div class="start-grid">${links.map(([path,label])=>`<a class="start-card" href="#/${u}/${path}"><b>${esc(label)}</b></a>`).join('')}</div><p>관련 원문과 독립 짝문항을 담았어요. 전체 개념·탐구 교재와 탐구 수업은 준비 중이에요.</p></main>`;
    scrollTo(0,0);return;
  }
  if (!bookMod) { location.replace(`#/${u}`); return; }
  if (BANK[u]?.bankOnly) {
    const ch=bookMod.chapter;
    $app.innerHTML=`<header class="top"><div class="wrap"><a class="back" href="#/">‹ 지도로</a><h1>${esc(ch.book)}</h1></div></header><main class="wrap start"><h2>${esc(ch.title)}</h2><p>교재와 문제은행을 골라 학습해요.</p><div class="start-grid">${[['sub/E1','유형별 문제'],['lab-book/student','학생용 교재'],['lab-book/teacher','교사용 교재'],...(ch.workbookRoute?[[ch.workbookRoute+'/student','교재 A4 인쇄']]:[]),['print/student','전체 문항 문제지'],['print/teacher','교사 해설'],['print/answers','정답·해설만'],['print/quick','빠른 정답표'],...sets.map(n=>['exam/'+n,BANK[u]?.groups?groupLabel(BANK[u],n):'옛5-1 원문 세트'+n])].map(([path,label])=>`<a class="start-card" href="#/${u}/${path}"><b>${label}</b></a>`).join('')}</div><p>${esc(ch.startNote || '실제 출처와 문항 번호를 보존한 옛단원 연계 학습이에요. 전체 탐구 수업과 실제 활동 기록은 준비 중이에요.')}</p></main>`;
    scrollTo(0,0);return;
  }
  if (!UNITS[u] && !BANK[u] && bookMod) {
    const ch=bookMod.chapter;
    $app.innerHTML=`<header class="top"><div class="wrap"><a class="back" href="#/">‹ 지도로</a><h1>${esc(ch.book)}</h1></div></header><main class="wrap start"><h2>${esc(ch.title)}</h2><div class="start-grid"><a class="start-card" href="#/${u}/lab-book/student"><b>학생용 교재</b></a><a class="start-card" href="#/${u}/lab-book/teacher"><b>교사용 교재</b></a>${ch.workbookRoute?`<a class="start-card" href="#/${u}/workbook/student"><b>교재 A4 인쇄</b></a>`:''}</div></main>`;
    return;
  }
  const ch = bookMod.chapter, need = (await import('./check.js')).countNeeds([u]);
  const card = (href, ico, t, d, primary) => `<a class="start-card${primary ? ' primary' : ''}" href="${href}"><span class="sc-ico" aria-hidden="true">${ico}</span><b>${t}</b><span>${d}</span></a>`;
  $app.innerHTML = `<header class="top"><div class="wrap"><a class="back" href="#/">‹ 지도로</a><h1>${esc(ch.book)}</h1></div></header>
    <main class="wrap start"><p class="step-label">${esc(ch.link?.course || '')} ${esc(ch.link?.unit || '')}</p>
      <h2><span class="start-no">${esc(ch.no)}</span>${esc(ch.title)}</h2><p class="lead">무엇을 할까요?</p>
      <div class="start-grid">
        ${card(`#/${u}/lab-class/self/1`, '🧪', esc(ch.sessionLabels?.[0] ? '스스로 공부하기 · '+ch.sessionLabels[0] : '스스로 공부하기 · 1차시'), esc(ch.startDescriptions?.[0] || '「해 보기」 약 20분 — 예상하고, 가설 세우고, 3D 실험실에서 직접 해 봐요.'), true)}
        ${card(`#/${u}/lab-class/self/s2`, '🔎', esc(ch.sessionLabels?.[1] ? '스스로 공부하기 · '+ch.sessionLabels[1] : '스스로 공부하기 · 2차시'), esc(ch.startDescriptions?.[1] || '「알아 가기」 약 20분 — 3D로 확인하고, 결론과 개념을 정리해요.'), true)}
        ${card(`#/${u}/daily`, '📝', 'Daily Test · 채점과 첨삭', '확인 문제를 한 문항씩 풀고 한꺼번에 채점해요. 틀린 문제는 독쌤이 먼저 되물어요.', true)}
        ${sets.length ? card(`#/${u}/exam/${sets[0]}`, '🗂️', esc(BANK[u]?.label ? bankLabel(BANK[u]) : `단원평가 · 세트${sets.join('·')}`), BANK[u]?.label ? `원문 ${src.length}문항을 묶음별로 풀고 채점해요. 틀리면 비슷한 문제로 다시 풀어요.` : `시험지 원문 ${src.length}문항을 세트별로 풀고 채점해요. 틀리면 비슷한 문제로 다시 풀어요.`, true) : ''}
        ${card(`#/${u}/lab-class/teach/1`, '🖥️', '가르치기', esc(ch.startDescriptions?.[2] || '전자칠판 수업 화면. 영상·3D 실험·문제, 답은 선생님이 차례로 열어요.'))}
        ${card(`#/${u}/lab-book/student`, '📗', '학생용 교재', '웹에서 보기 · A4로 인쇄하기')}
        ${card(`#/${u}/lab-book/teacher`, '📕', '교사용 교재', '정답·지도 팁 포함 · A4로 인쇄하기')}
        ${L.explore?.records ? card(`#/${u}/records`, '🗂️', '탐구 기록장(선택)', '조사·실천을 따로 기록할 때 써요. 예전에 쓴 기록도 그대로 있어요.') : ''}
        ${ch.workbookRoute ? card(`#/${u}/${ch.workbookRoute}/student`, '📄', '교재 A4 인쇄', '학생용·교사용·해설·빠른 정답표') : ''}
        ${ch.bankPrintLabel ? [['student',ch.bankPrintLabel],['teacher','전체 문항 교사 해설'],['answers','전체 정답·해설만'],['quick','전체 빠른 정답표']].map(([mode,title])=>card(`#/${u}/print/${mode}`, '📄',esc(title),esc(ch.bankPrintDescription||'원문·짝·교재 연계 문항 · A4 인쇄'))).join('') : ''}
      </div>
      <p class="start-more"><a href="#/${u}/1">5단계 탐구 화면으로 보기</a> · <a href="#/${u}/daily/teacher">Daily Test 정답표</a> ·${sets.length ? ` <a href="#/${u}/exam/${sets[0]}/teacher">${esc(bankLabel(BANK[u]))} 정답표</a> ·` : ''} <a href="#/${u}/check">선생님 확인${need ? ` <b class="start-badge">${need}</b>` : ''}</a></p></main>`;
  scrollTo(0, 0);
}
async function pageReading(u, L, mode) {
  const article = L.elaborate?.reading?.magazine;
  if (!article) { location.replace(`#/${u}/4`); return; }
  const teacher = mode === 'teacher';
  $app.innerHTML = `<main class="reading-page"><nav class="reading-tools no-print" aria-label="읽을거리 도구">
    <a class="btn" href="#/${u}/4">‹ 수업으로</a><a class="btn" href="#/${u}/lab-book/${teacher ? 'teacher' : 'student'}">교재 전체</a>
    <a class="btn" href="#/${u}/reading/${teacher ? 'student' : 'teacher'}">${teacher ? '학생용 보기' : '교사용 보기'}</a>
    <button type="button" class="btn primary" data-reading-print>A4 인쇄</button><p>${teacher ? '교사용 · 지도 팁 포함' : '학생용 읽을거리'}</p>
    </nav>${readingHtml(article, { teacher })}</main>`;
  $app.querySelector('[data-reading-print]').addEventListener('click', () => window.print());
  const rel = wireReading($app.querySelector('.reading-page'), { mountLab: readingLab(u, L), autoplay: true });
  let guide = null;
  releasePage = () => { rel(); guide?.destroy(); };
  scrollTo(0, 0);
  if (teacher) return;   // 교사용 읽을거리에는 독쌤이 없다
  const d = await import('./docssam.js'), V = await d.loadVoice(u);
  if (!$app.querySelector('.reading-page') || !location.hash.includes(`/${u}/reading`)) return;
  guide = d.mountGuide(V, { avoid: () => [...$app.querySelectorAll('.sl-reading :is(h2, h3, p, img, video, .sl-reading-player, a, figure, aside)')].filter((el) => el.offsetParent).map((el) => el.getBoundingClientRect()) });
  guide.say({ text: article?.video ? BOOK_SAY.reading[1] : '먼저 그림을 보고, 관찰해 봐요 질문의 답을 찾으며 읽어 봐.' });
  // 읽는 동안 생각하는 얼굴, 영상을 보는 동안 조용히 듣는 얼굴
  const art = $app.querySelector('.sl-reading'); let tRead = 0;
  addEventListener('scroll', function onScroll() { if (!art.isConnected) { removeEventListener('scroll', onScroll); return; } clearTimeout(tRead); guide.mood('think'); tRead = setTimeout(() => guide.mood('listen'), 1400); }, { passive: true });
}
// 교재 쪽마다 독쌤이 한 가지만 말한다 — 단원 대사(음성 있음)가 있으면 그것, 없으면 자막만 나오는 짧은 안내.
const BOOK_SAY = {
  cover: [['cover'], '사진과 영상을 보며, 오늘 무엇을 알아볼지 생각해 봐.'],
  design: [['design', 'hypo'], '바꿀 조건, 같게 할 조건, 잴 것을 칸마다 생각해 봐.'],
  step: [['step1'], '그림을 보며 실험 순서를 차례로 읽어 봐.'],
  lab: [['lab'], '조건을 골라 직접 해 보고, 표에 적기를 눌러 봐.'],
  result: [['res1'], '실험에서 본 것을 떠올리며 결과와 결론을 적어 봐.'],
  concept: [['note'], '빈칸을 눌러 알맞은 낱말을 골라 봐.'],
  reading: [[], '먼저 영상을 보고, 관찰해 봐요 질문의 답을 찾으며 읽어 봐.'],
  creative: [['creative'], '정답이 하나가 아니야. 떠오르는 생각을 자유롭게 적어 봐.'],
  gifted: [['gifted'], '장소마다 해야 할 일을 되도록 많이 생각해 봐.'],
  report: [[], '실험 기록을 떠올리며 탐구보고서 칸을 하나씩 채워 봐.'],
  formative: [[], '보기를 잘 읽고 하나를 골라 봐. 틀리면 까닭을 알려 줄게.'],
  check: [[], '보기를 잘 읽고 하나를 골라 봐. 틀리면 까닭을 알려 줄게.'],
};
function bookLine(V, key, { split, live } = {}) {
  // 실험실이 쪽 옆에 살아 있으면 순서 쪽에서 바로 해 보자고 한다
  if (split && key === 'step' && live?.some((x) => x.k === 'lab')) { const id = V.slides.lab; return id && V.lines.has(id) ? id : { text: '오른쪽 실험실에서 그림 순서대로 직접 해 봐.' }; }
  const [slides, text] = BOOK_SAY[key] || [[], ''];
  for (const s of slides) { const id = V.slides[s]; if (id && V.lines.has(id) && !/^dk-(write|choose)/.test(id)) return id; }
  if (key === 'formative' || key === 'check') return V.lines.has('dk-choose') ? 'dk-choose' : { text };
  return text ? { text } : null;
}
let bookToken = 0;
async function pageLabBook(u, mod, mode, pageNo = 1, seg = 'lab-book') {
  const my = ++bookToken, stale = () => my !== bookToken || !location.hash.includes(`/${u}/${seg}/${mode}`);
  // 3D 실험 수업 단원의 「교재」 화면은 따로 만든 지면(PAPER_BOOKS)과 그 실험 기록 설정을 그대로 쓴다
  const BOOK = seg === 'records-book' && !RECORDS_BOOKS[u] ? null : PAPER_BOOKS[u] || BOOKS[u];
  if (!BOOK) { $app.innerHTML = '<main class="wrap"><p>이 단원의 실험 교재는 준비 중이에요.</p></main>'; return; }
  const bookMod = await BOOK().catch(() => null);
  if (!bookMod) { $app.innerHTML = '<main class="wrap"><p>이 단원의 실험 교재는 준비 중이에요.</p></main>'; return; }
  const teacherEd = mode === 'teacher' || mode === 'legacy-teacher';
  const [{ chapter:originalChapter, art:originalArt, media }, { renderChapter }, { mountBookView }] = await Promise.all([bookMod, import('./book.js?v=12'), import('./book-view.js?v=gift2')]);
  if (stale()) return;
  const edition=mode.startsWith('legacy-')?null:await makeProblemBook({chapter:originalChapter,art:originalArt});
  if (stale()) return;
  const chapter=edition?.chapter || originalChapter, art=edition?.art || originalArt;
  const L = (seg === 'records-book' || LESSON_UNITS.has(u)) && mod.lesson?.explore?.records ? { ...mod.lesson, engage: { ...mod.lesson.engage, scene: null }, explore: { ...mod.lesson.explore, lab: mod.lesson.explore.records } } : mod.lesson;
  const I = Object.fromEntries([...(mod.similar || []), ...(mod.items || [])].map((i) => [i.id, i]));
  const onAnswer = (kind, p) => {
    if (kind === 'item' && I[p.id]) record(du(u), I[p.id], 'book', p.ok, { picked: p.picked }, MISC);
    if (kind === 'blank' && MISC) { const pseudo = { id: `book:${p.chip}`, taxonomy: { element: MISC.misconceptions[MISC.bookChips?.[p.chip]?.[1]]?.element } };
      record(du(u), pseudo, 'book-concept', p.ok, { chip: p.ok ? null : p.chip, revealed: p.revealed }, MISC); }
  };
  // 학생용 교재에만 독쌤(교사용·가르치기에는 없음)
  let guide = null, sayFor = null;
  if (!teacherEd) {
    const d = await import('./docssam.js'); const V = await d.loadVoice(u);
    if (stale()) return;
    guide = d.mountGuide(V, { label: '독쌤' }); sayFor = (key, o) => bookLine(V, key, o);
  }
  releasePage = mountBookView($app, { u, bookHtml: renderChapter(chapter, art, chapter.fieldwork || LESSON_UNITS.has(u) ? [...(mod.similar || []), ...(mod.items || [])] : mod.similar || [], { teacher: teacherEd, live: true, media }),
    title: `${chapter.book} · ${chapter.title}`, teacher: teacherEd, page: pageNo, printHref:chapter.workbookRoute?`#/${u}/${chapter.workbookRoute}/${teacherEd?'teacher':'student'}`:null, backHref: BOOKS[u] || UNITS[u] || BANK[u] ? `#/${u}/start` : '#/',
    scene: L?.engage?.scene ? (el) => mount3D(el, L.engage.scene, { autoplay: true }) : null, lab: L ? readingLab(u, L, { personal: !teacherEd }) : null,
    misc: MISC, onAnswer: teacherEd ? null : onAnswer, guide, sayFor });
}
async function pageLabClass(u, mod, L, mode, idx) {
  if (!BOOKS[u]) { $app.innerHTML = '<main class="wrap"><p>이 단원의 수업 자료는 준비 중이에요.</p></main>'; return; }
  const bookMod = await (LESSON_BOOKS[u] || BOOKS[u])().catch(() => null);
  if (!bookMod) { $app.innerHTML = '<main class="wrap"><p>이 단원의 수업 자료는 준비 중이에요.</p></main>'; return; }
  const [{ chapter, art, plan, media }, { renderDeck }, ix] = await Promise.all([bookMod, import('./deck.js'), import(`../data/book/${u}.interact.js`).then((m) => m.interact).catch(() => null)]);
  const I = Object.fromEntries([...(mod.similar || []), ...(mod.items || [])].map((x) => [x.id, x]));
  const handles = []; releasePage = () => handles.forEach((h) => h.dispose?.());
  renderDeck($app, { u, ch: chapter, art, plan, media, similar: chapter.fieldwork || LESSON_UNITS.has(u) ? [...(mod.similar || []), ...(mod.items || [])] : mod.similar || [], mode, idx, misc: MISC, ix,
    myLab: () => ({ cols: L.explore?.lab?.columns || [], rows: store.get(u)[labRowsKey(L)] || [] }),
    mount3D: (el, o = {}) => mount3D(el, L.engage.scene || L.explore.scene, { autoplay: !!o.autoplay, preview: o.preview || false, from: o.from || null, onDone: o.onDone }),
    mountModel: (el, o={}) => { const handle=mountLabOf(L.explore.modelLab.kind)(el,{...L.explore.modelLab,personal:o.personal!==false,lowPower:!!o.lowPower,fixedSource:!!o.fixedSource,isActive:o.isActive,mode:o.mode,rows:o.personal===false?(o.rows||[]):store.get(u).labRows||[],onRecord:rows=>{if(o.personal!==false)store.set(u,{labRows:rows});o.onRecord?.(rows);}});if(handle?.dispose)handles.push(handle);return handle; },
    // personal:false(가르치기) → 학생 기록을 읽지도 쓰지도 않는다. 두 팀 배틀은 각자 빈 표로.
    mountLab: (el, o = {}) => { const handle = mountLabOf(L.explore.lab.kind)(el, { ...L.explore.lab,
      personal: o.personal !== false, tab: o.tab,
      lowPower: !!o.lowPower, fixedSource: !!o.fixedSource, isActive: o.isActive, mode: o.mode,
      rows: o.personal === false ? (o.rows || []) : store.get(u)[labRowsKey(L)] || [],
      onRecord: (rows, info) => { if (o.personal !== false) store.set(u, { [labRowsKey(L)]: rows }); o.onRecord?.(rows, info); } }); if (handle?.dispose) handles.push(handle); return handle; },
    // 스스로 공부하기의 확인 문제: 첫 시도만 진단 기록에 남긴다
    onAnswer: (id, ok, picked) => { if (I[id]) record(du(u), I[id], 'deck', ok, { picked }, MISC); } });
}

// Daily Test — 교재의 교과 확인 문제 + 형성평가를 한 번에 풀고 채점·첨삭(v2/daily.js). 아무것도 서버로 보내지 않는다.
async function pageDaily(u, mod, L, mode) {
  const bookMod = BOOKS[u] ? await BOOKS[u]().catch(() => null) : null;
  const similar = mod.similar || [], items = mod.items || [], I = byId([...similar, ...items]);
  const ch = bookMod?.chapter || { no: '', title: L.title || u, book: L.title || u };
  const bySrc = (k) => I[k] || similar.find((s) => `${s.sourceRef?.of?.set}-${s.sourceRef?.of?.no}` === k);
  let list = ch.check ? [...new Set([...(ch.check || []), ...(ch.formative?.items || [])])].map(bySrc).filter(Boolean) : [];
  if (!list.length) list = [...(L.evaluate?.items || []), ...(L.explain?.miniTest || [])].map((id) => I[id]).filter(Boolean);
  if (!list.length) { $app.innerHTML = '<main class="wrap"><p>이 단원의 Daily Test는 준비 중이에요.</p></main>'; return; }
  const { mountDaily, teacherKeyHtml } = await import('./daily.js');
  if (mode === 'teacher') { $app.innerHTML = teacherKeyHtml({ u, ch, list, misc: MISC }); scrollTo(0, 0); return; }
  const judge = (await loadJudge(du(u))) || {};
  const pool = [...similar, ...items];
  releasePage = mountDaily({ $app, u, title: `${ch.book} · ${ch.title}`, ch, list, pool, misc: MISC, judge,
    record: (it, stage, ok, detail) => record(du(u), it, stage, ok, detail, MISC),
    classify: (it, d) => classify(it, MISC, false, d).m,
    remedyItems: (m, n) => remedyItems(du(u), m, MISC, pool, n),
    itemHtml, wireItem, say: (lines) => teacher(null, lines), back: `#/${u}/start` });
  scrollTo(0, 0);
}

// 단원평가 — 시험지 원문을 세트별로 Daily Test처럼 풀고 채점한다. 틀린 원문은 짝 유사문항으로 다시 풀게 한다.
async function pageExam(u, mod, L, set, mode, isCurrent = () => true) {
  const src = mod.source || [], similar = mod.similar || [], items = mod.items || [];
  const examPool = assessmentPool(mod, BANK[u]);
  const sets = [...new Set(examPool.map((x) => x.sourceRef.set))], list = examPool.filter((x) => x.sourceRef.set === set);
  if (!list.length) { $app.innerHTML = '<main class="wrap"><p>이 단원의 단원평가는 준비 중이에요.</p></main>'; return; }
  const heading = examHeading(BANK[u], set);
  const title = L.title || mod.taxonomy?.title || u, label = bankLabel(BANK[u]);
  const ch = { no: '', title: title === label ? heading : `${title} · ${heading}` };
  const tabs = sets.map((s) => `<a class="btn${s === set ? ' primary' : ''}" href="#/${u}/exam/${s}${mode === 'teacher' ? '/teacher' : ''}">${esc(groupLabel(BANK[u], s))}</a>`).join('');
  if (BANK[u]?.assessment51Print && (mode === 'paper' || mode === 'teacher')) {
    $app.innerHTML = mod.bankPaper({...mod, mode:mode === 'teacher' ? 'teacher' : 'student', form:set});
    releasePage = mod.wireBankPaper?.($app) || (() => {});
    scrollTo(0,0); return;
  }
  if (BANK[u]?.authored && (mode === 'paper' || mode === 'teacher')) {
    const { assessmentPaperHtml } = await import('./assessment-paper.js');
    if (!isCurrent()) return;
    $app.innerHTML = assessmentPaperHtml({ unit:u, bank:BANK[u], list, form:set, teacher:mode === 'teacher' });
    scrollTo(0,0); return;
  }
  const { mountDaily, teacherKeyHtml } = await import('./daily.js');
  if (!isCurrent()) return;
  if (mode === 'teacher') { $app.innerHTML = teacherKeyHtml({ u, ch, list, misc: MISC, heading, back: `#/${u}/exam/${set}`, tabs }); scrollTo(0, 0); return; }
  const judge = (await loadJudge(du(u))) || {};
  if (!isCurrent()) return;
  const pool = [...similar, ...src, ...items];
  const twin = (it) => similar.find((s) => s.sourceRef?.of?.set === it.sourceRef.set && s.sourceRef?.of?.no === it.sourceRef.no);
  const printLinks = (BANK[u]?.authored ? `<a class="btn" href="#/${u}/exam/${set}/paper">문제지 인쇄</a><a class="btn" href="#/${u}/exam/${set}/teacher">교사 해설</a>` : '')
    + (BANK[u]?.assessment ? `<a class="btn" href="#/${u}/check">선생님 확인</a>` : '');
  releasePage = mountDaily({ $app, u, store: `${u}:exam${set}`, stage: 'exam', heading, src: `${list[0].sourceRef.edition} · ${list.length}문항`, tabs:tabs+printLinks, tabLabel: BANK[u]?.formLabel || (BANK[u]?.groups ? '교재 묶음' : '세트'),
    title: title === label ? title : `${title} · ${label}`, ch, list, pool, misc: MISC, judge, twin,
    record: (it, stage, ok, detail) => record(du(u), it, stage, ok, detail, MISC),
    classify: (it, d) => classify(it, MISC, false, d).m,
    related: (it, m, step) => assessmentRelated(u, BANK[u], it, step),
    remedyItems: (m, n) => remedyItems(du(u), m, MISC, pool, n),
    itemHtml, wireItem, say: (lines) => teacher(null, lines), back: BANK[u]?.assessment ? '#/bank' : `#/${u}/start` });
  scrollTo(0, 0);
}

// 문제은행 전체 차례 — 학기·단원마다 원문 수와 세트, 소단원 바로 가기
import {catalog as giftedCatalog, practice as giftedPractice} from './gifted-bank.js?v=2';
function pageBank(mode) {
  if (mode !== 'legacy') {
    $app.innerHTML = `<header class="top"><div class="wrap"><a class="back" href="#/">‹ 지도로</a><h1>문제은행</h1></div></header>${giftedCatalog}${curriculumBankHtml(BANK)}`;
    scrollTo(0, 0);
    return;
  }
  const legacyIds = new Set(SEMS.flatMap((s) => [...s.units.map((un) => un.id), `s${s.sem.replace('-', '')}-mid`, `s${s.sem.replace('-', '')}-fin`]));
  const R = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ'], total = [...legacyIds].reduce((n, id) => n + (BANK[id]?.n || 0), 0);
  $app.innerHTML = `<header class="top"><div class="wrap"><a class="back" href="#/">‹ 지도로</a><h1>문제은행</h1></div></header>
    <main class="wrap bank">${catalogNavigation('legacy')}<p class="step-label">초등 과학 3~6학년 · 단원평가 원문 + 유사문항</p><h2>기존 자료 차례</h2>
    <p class="lead">단원평가 원문 ${total}문항이 들어 있어요. 원문 한 문항마다 비슷한 문제가 하나씩 짝지어 있어, 틀리면 바로 다시 풀 수 있어요.</p>
    ${SEMS.map((s) => `<section class="bank-sem"><h3>${s.sem.replace('-', '학년 ')}학기</h3><ol class="bank-units">${s.units.map((un) => { const b = BANK[un.id];
      return `<li class="${b ? 'open' : 'wait'}"><span class="bn">${R[un.no - 1]}</span><span class="bt">${esc(un.title)}</span>${b
        ? `<span class="bc">원문 ${b.n}</span><span class="bs">${b.sets.map((n) => `<a href="#/${un.id}/exam/${n}">세트${n}</a>`).join('')}<a href="#/${un.id}/sub/E1">소단원</a></span>`
        : '<span class="bc">준비 중</span>'}</li>`; }).join('')}${['mid', 'fin'].map((k) => { const id = `s${s.sem.replace('-', '')}-${k}`, b = BANK[id];
        return b ? `<li class="open exam"><span class="bn">${k === 'mid' ? '중간' : '기말'}</span><span class="bt">${esc(b.authored ? bankLabel(b) : k === 'mid' ? '중간평가' : '기말평가')}</span><span class="bc">${b.authored ? `창작 ${b.authored}문항` : `원문 ${b.n}`}</span><span class="bs">${b.sets.map((n) => `<a href="#/${id}/exam/${n}">${esc(groupLabel(b, n))}</a>`).join('')}<a href="#/${id}/sub/E1">단원별</a></span></li>` : ''; }).join('')}</ol></section>`).join('')}</main>`;
  scrollTo(0, 0);
}

// ── 라우터 ──
let routeRevision = 0;
async function route() {
  const revision = ++routeRevision, hash = location.hash;
  const isCurrent = () => revision === routeRevision && location.hash === hash;
  releasePage(); releasePage = () => {}; stopTeacher(); stepGuide?.destroy(); stepGuide = null;
  const [u, a, b, mode] = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (!u) return pageHome($app, store, teacher);
  if (u === 'check' || a === 'check') return pageCheck(u === 'check' ? null : u);   // 선생님 확인(v2/check.js)
  if (u === 'bank' && a === 'gifted' && giftedPractice($app,b,mode,hash.split('/')[5])) return;
  if (u === 'bank') return pageBank(a);
  const load = UNITS[u] || (BANK[u] ? bankLoader(u) : ['lab-book','workbook','start'].includes(a) && BOOKS[u] ? async()=>({items:[]}) : null); if (!load) { $app.innerHTML = '<main class="wrap"><p>단원을 찾을 수 없어요.</p></main>'; return; }
  const mod = await load(); if (!isCurrent()) return;
  const L = mod.lesson || { title: mod.taxonomy?.title || u }, items = mod.items || []; if (mod.media) L.media = mod.media; FIG = mod.figures || {}; BOOKX = { taxonomy: mod.taxonomy, similar: mod.similar, source: mod.source || [], items, guidance:mod.unit?.sources?.guidance }; MISC = mod.misc || null;
  if (a === 'sub') return pageSub(u, L, b);
  if (!mod.lesson && !['print', 'workbook', 'lab-book', 'lab-class', 'start', 'daily', 'exam'].includes(a)) { location.replace(`#/${u}/sub/E1`); return; } // 5단계 화면이 아직 없는 단원
  if (a === 'start') return pageStart(u, L);
  if (a === 'kit') return pageKit(u, L);
  if (a === 'diagnose') return MISC ? pageDiagnose(u, L, items, b === 'teacher' ? 'teacher' : 'student') : location.replace(`#/${u}`);
  if (a === 'report') return pageReport(u, L);
  if (a === 'records') return pageRecords(u, L);
  if (a === 'records-book' && !b) { location.replace(`#/${u}/records-book/student`); return; }   // 학생용/교사용을 안 적으면 학생용
  if (a === 'records-book') return pageLabBook(u, mod, b || 'student', +location.hash.split('/')[4] || 1, 'records-book');
  if (a === 'daily') return pageDaily(u, mod, L, b);
  if (a === 'exam') return pageExam(u, mod, L, +b || 1, mode, isCurrent);
  if (a === 'reading') return pageReading(u, L, b);
  if (a==='workbook') {
    const paper=await import('./editorial-workbook-paper.js?v=15');
    if (!isCurrent()) return;
    if (paper.editorialWorkbooks.has(u) && BOOKS[u]) {
      const mode=b||'student';
      let legacy = mod.workbookPaper && !LESSON_UNITS.has(u) ? mod : u==='c22-s61-u01' ? await import('./acid-workbook-paper.js') : null;
      if (!legacy && !isReadingEdition(u)) {
        const revised=await import('./revised-textbook.js?v=1');
        legacy=await revised.revisedTextbookPaper(u);
      }
      if (!isCurrent()) return;
      const legacyHtml=legacy?.workbookPaper || legacy?.acidWorkbookPaperHtml;
      const legacyWire=legacy?.wireWorkbookPaper || legacy?.wireAcidWorkbookPaper;
      if (mode.startsWith('practice-') && legacyHtml) {
        const legacyMode=mode.slice(9);
        if (['student','teacher','answers','quick'].includes(legacyMode)) {
          $app.innerHTML=legacyHtml({mode:legacyMode});
          paper.legacyPaperLinks($app,u);
          releasePage=legacyWire?.($app)||(()=>{});
          return;
        }
      }
      const book=await (PAPER_BOOKS[u] || BOOKS[u])(); if (!isCurrent()) return;
      const edition=await makeProblemBook(book);
      if (!isCurrent()) return;
      $app.innerHTML=paper.editorialPaperHtml(edition.chapter,edition.art,mode,!!legacyHtml);
      releasePage=paper.wireEditorialPaper($app);
      return;
    }
    if (mod.workbookPaper) {$app.innerHTML=mod.workbookPaper({mode:b||'student'});releasePage=mod.wireWorkbookPaper?.($app)||(()=>{});return;}
  }
  if(a==='print'&&mod.bankPaper){$app.innerHTML=mod.bankPaper({...mod,mode:b||'student'});releasePage=mod.wireBankPaper?.($app)||(()=>{});return;}
  if (a === 'print') return pageBook(u, L, L.includePairedItems ? [...items,...(mod.similar||[])] : L.reusePairedItems ? mod.similar || [] : items, b || 'student');
  if (a === 'lab-book') return pageLabBook(u, mod, b || 'student', +location.hash.split('/')[4] || 1);
  if (a === 'lab-class') { const seg = location.hash.split('/')[4]; return pageLabClass(u, mod, L, b || 'teach', seg === 's2' ? 's2' : +seg || 1); }
  const step = Math.min(5, Math.max(1, +a || (store.get(u).step ?? 0) + 1));
  if (!a) { location.replace(`#/${u}/${step}`); return; }
  [stepEngage, (u2, L2) => stepExplore(u2, L2, b), stepExplain, stepElaborate, stepEvaluate][step - 1](u, L, L.includePairedItems ? [...items,...(mod.similar||[])] : L.reusePairedItems ? mod.similar || [] : items);
}
addEventListener('hashchange', route);
route();
