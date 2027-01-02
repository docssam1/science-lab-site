// 중·고등 「스스로 공부하기」 독쌤 대사 — 단원에서 대사가 필요한 자리를 모은다(voice-dump·voice-check·화면이 같은 규칙을 쓴다).
// 대사 파일: data/voice/<단원>.voice.json  { note, lines: [{ id, text, for? }] }
//   sm-<단원>-c<차시 번호>   차시 시작 한마디
//   sm-<단원>-lab<k>         3D 실험 안내(k = 단원 안에서 몇 번째 탐구인가)
//   sm-<단원>-t<두 자리>     교재 「독쌤 한마디」를 소리 내어 읽기 좋게 쓴 것. for = 교재에 적힌 글 그대로(화면이 이 글로 찾는다)
// 단원 이름에서 줄표를 뺀다(m12-u01 → m12u01).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
export const ROOT = path.resolve(import.meta.dirname, '../..');
const { buildSlides, inquiries } = await import(pathToFileURL(path.join(ROOT, 'study/slides.js')));
const { PLAN } = await import(pathToFileURL(path.join(ROOT, 'study/labs/plan.js')));
export const UNITS = fs.readdirSync(path.join(ROOT, 'data/textbook')).filter((f) => /^(m\d\d|h\d|phy|chem|bio|earth)-u\d\d\.js$/.test(f)).map((f) => f.slice(0, -3)).sort();
export const key = (u) => u.replace('-', '');
export const voiceFile = (u) => path.join(ROOT, 'data/voice', `${u}.voice.json`);
export async function slots(u) {
  const { book } = await import(pathToFileURL(path.join(ROOT, 'data/textbook', `${u}.js`)));
  const labs = new Set(PLAN[u] || []);
  const inq = inquiries(book);
  const tips = [];
  const lessons = book.lessons.map((L) => {
    const slides = buildSlides(book, L.no, labs);
    const heads = [...new Set(slides.filter((s) => s.kind === 'read' && s.title).map((s) => s.title))];
    // 화면은 읽기 장마다 한마디를 하나(첫 번째)만 보여 준다 — 그 줄만 대사로 만든다.
    for (const s of slides) { const t = (s.tips || [])[0]; if (t && !tips.includes(t)) tips.push(t); }
    return { no: L.no, title: L.title, heads, inquiries: inq.filter((x) => x.lesson === L).map(({ k, Q }) => ({ k, title: Q.title, goal: Q.goal, steps: Q.steps, read: Q.read, lab: labs.has(k) })) };
  });
  return { unit: u, title: book.title, question: book.question, stage: book.stage, lessons, labs: [...labs].sort((a, b) => a - b), tips };
}
