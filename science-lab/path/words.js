// 독쌤의 과학사전 낱말: 손질한 중요 낱말(data/path/words-a·b.js)과 교재 원고의 낱말 풀이(RAW_WORDS)를 낱말마다 하나로 합친다.
// 합치기·찾기·거르기·차례는 순수 함수(words.test.mjs). 화면과 인쇄 쪽은 여기만 쓴다.
import { UNITS, RAW_WORDS } from '../data/path/index.gen.js';
import { PLACE, PLANNED, HIGH } from '../data/path/strands.js?v=2';

const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
export const INITIALS = [...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', 'A'];
const SINGLE = { 'ㄲ': 'ㄱ', 'ㄸ': 'ㄷ', 'ㅃ': 'ㅂ', 'ㅆ': 'ㅅ', 'ㅉ': 'ㅈ' };

// 「밀도」 → 「ㅁㄷ」. 한글이 아닌 글자는 소문자로 그대로 둔다.
export const choseong = s => [...String(s)].map(c => {
  const n = c.charCodeAt(0) - 0xac00;
  return n >= 0 && n < 11172 ? CHO[Math.floor(n / 588)] : c.toLowerCase();
}).join('');
// 찾아보기 줄의 칸: ㄱ~ㅎ, 그 밖(영문·숫자로 시작)은 'A'
export const initialOf = w => { const c = choseong(String(w).trim())[0] || ''; return /[ㄱ-ㅎ]/.test(c) ? SINGLE[c] || c : 'A'; };

// ── 단원
const ALL = {};
for (const u of UNITS) ALL[u.id] = { id: u.id, sem: u.sem, no: u.no, title: u.title, stage: u.stage, ready: u.ready };
for (const [id, u] of Object.entries(PLANNED || {})) ALL[id] ??= { id, ...u, stage: /^h/.test(id) ? 'high' : /^m/.test(id) ? 'middle' : 'elementary', ready: false };
const ELECTIVE = ['phy', 'chem', 'bio', 'earth']; // 고2 선택 과목 단원의 앞머리
const electiveAt = id => ELECTIVE.indexOf(String(id).split('-')[0]);
const gradeOf = u => u.stage === 'high' || /^h/.test(u.id) ? 1 : Number(String(u.sem)[0]) || 9;
export const unitInfo = id => {
  const u = ALL[id]; if (!u) return null;
  if (electiveAt(id) >= 0) return { ...u, stage: 'high', label: '고2' };
  const high = /^h/.test(id), grade = gradeOf(u), label = high ? '고1' : `${/^m/.test(id) ? '중' : '초'}${grade}`;
  return { ...u, stage: high ? 'high' : u.stage, label };
};
// 배우는 때 차례: 초3 → … → 중3 → 고1 → 고2
export const unitOrder = id => {
  const u = ALL[id]; if (!u) return 9999;
  if (electiveAt(id) >= 0) return 4000 + electiveAt(id) * 10 + Number(id.slice(-2));
  if (/^h/.test(id)) return 3000 + Number(id[1]) * 10 + Number(id.slice(-2));
  return (/^m/.test(id) ? 2000 : 1000) + gradeOf(u) * 100 + (Number(String(u.sem).split('-')[1]) || 0) * 10 + (u.no || 0);
};
const strandsOfUnit = id => [...new Set([...(PLACE[id] ? [PLACE[id][0]] : []), ...HIGH.filter(h => h.unit === id).map(h => h.strand)])];

// ── 합치기
const normH = h => String(h || '').normalize('NFKC').replace(/絕/g, '絶').replace(/\s/g, '');
const sameH = (a, b) => { const x = normH(a), y = normH(b); return !x || !y || x.includes(y) || y.includes(x); };
const normM = m => String(m || '').replace(/[\s.,·。]/g, '');

export function mergeWords(major = [], raw = []) {
  const byWord = new Map();
  const entriesOf = w => byWord.get(w) || byWord.set(w, []).get(w);
  for (const m of major) {
    const w = String(m.w || '').trim(); if (!w) continue;
    const list = entriesOf(w), dup = list.find(e => sameH(e.h, m.h));
    if (!dup) list.push({ ...m, w, h: m.h || '', major: true, raws: [] });
  }
  const sorted = [...raw].filter(r => r.w && r.m).sort((a, b) => unitOrder(a.u) - unitOrder(b.u));
  // 한자가 있는 것부터 자리를 만든 뒤, 한자 없는 풀이를 붙인다.
  for (const r of sorted.filter(r => r.h)) {
    const w = r.w.trim(), list = entriesOf(w);
    let e = list.find(x => x.h && sameH(x.h, r.h)) || list.find(x => x.major && !x.h);
    if (!e) list.push(e = { w, h: r.h, major: false, raws: [] });
    e.raws.push(r);
  }
  for (const r of sorted.filter(r => !r.h)) {
    const w = r.w.trim(), list = entriesOf(w);
    let e = list.length === 1 ? list[0] : list.find(x => x.raws.some(y => y.u === r.u) || x.u?.includes(r.u)) || list.find(x => x.major) || list[0];
    if (!e) list.push(e = { w, h: '', major: false, raws: [] });
    e.raws.push(r);
  }
  const out = [];
  for (const [w, list] of byWord) for (const e of list) {
    const raws = [...e.raws].sort((a, b) => unitOrder(a.u) - unitOrder(b.u));
    const u = [...new Set([...(e.u || []), ...raws.map(r => r.u)])].sort((a, b) => unitOrder(a) - unitOrder(b));
    const easy = e.easy || raws[0]?.m || e.mid || '';
    const seen = new Set([normM(easy), normM(e.mid)]), local = [];
    for (const r of raws) { const k = normM(r.m); if (!seen.has(k)) { seen.add(k); local.push({ u: r.u, l: r.l || '', m: r.m }); } }
    const strands = [...new Set([...(e.s ? [e.s] : []), ...u.flatMap(strandsOfUnit)])];
    const first = unitInfo(u[0]);
    const { raws: _drop, ...rest } = e;
    out.push({
      ...rest, key: list.length > 1 ? `${w}|${e.h}` : w, hom: list.length > 1,
      en: e.en || '', easy, mid: e.mid || '', ex: e.ex || '', mix: e.mix || [], near: e.near || [], math: e.math || [], pic: e.pic || '', say: e.say || '',
      u, local, s: e.s || strands[0] || '', strands, lv: e.lv || (first ? (first.stage === 'elementary' ? '초' : first.stage === 'high' ? '고' : '중') : '초'),
    });
  }
  return sortWords(out);
}

export function sortWords(list) {
  const other = w => initialOf(w) === 'A' ? 1 : 0;
  return [...list].sort((a, b) => other(a.w) - other(b.w) || a.w.localeCompare(b.w, 'ko') || String(a.h || '').localeCompare(String(b.h || ''), 'ko'));
}

// ── 찾기: 낱말 · 초성 · 한자 · 영어. 낱말이 딱 맞는 것 → 앞이 맞는 것 → 들어 있는 것 차례.
const squash = s => String(s || '').toLowerCase().replace(/\s/g, '');
export function searchWords(list, query) {
  const q = squash(query); if (!q) return list;
  const cho = /^[ㄱ-ㅎ]+$/.test(q);
  const rank = e => {
    const w = squash(e.w);
    if (cho) { const c = choseong(w); return c === q ? 0 : c.startsWith(q) ? 1 : c.includes(q) ? 2 : -1; }
    if (w === q) return 0;
    if (w.startsWith(q)) return 1;
    if (w.includes(q)) return 2;
    if (normH(e.h).toLowerCase().includes(normH(q).toLowerCase()) || squash(e.en).includes(q)) return 3;
    return -1;
  };
  return list.map((e, i) => [rank(e), i, e]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
}

// ── 거르기: 줄기 · 단원 · 초등/중등/대회 · 첫소리
export const LEVELS = [['', '전체'], ['초', '초등'], ['중', '중등'], ['대회', '대회']];
const inLevel = (e, lv) => {
  if (lv === '대회') return e.lv === '대회';
  const stages = e.u.map(id => unitInfo(id)?.stage);
  return lv === '초' ? e.lv === '초' || stages.includes('elementary') : e.lv === '중' || e.lv === '고' || stages.some(s => s === 'middle' || s === 'high');
};
export function filterWords(list, { strand = '', unit = '', units = null, level = '', cho = '', q = '' } = {}) {
  return searchWords(list.filter(e =>
    (!strand || e.strands.includes(strand)) && (!unit || e.u.includes(unit)) && (!units || e.u.some(u => units.includes(u))) &&
    (!level || inLevel(e, level)) && (!cho || initialOf(e.w) === cho)), q);
}

export function findWord(list, w, h = '') {
  const same = list.filter(e => e.w === w);
  return same.find(e => !h || sameH(e.h, h)) || same[0] || null;
}

// 중요 낱말 파일은 아직 없을 수 있다. 없으면 빈 목록으로 다룬다.
let loading = null;
export function loadWords() {
  return loading ??= Promise.all(['a', 'b'].map(k => import(`../data/path/words-${k}.js`).then(m => m.WORDS || []).catch(() => [])))
    .then(([a, b]) => mergeWords([...a, ...b], RAW_WORDS));
}
