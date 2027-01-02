// 산과 염기(6-1) 문제은행 문항집: 교재와 정답표가 같은 문항·해설 객체를 쓴다(다른 단원의 *-bank-paper.js와 같은 꼴).
import {chapter,art,quickPages} from '../data/book/c22-s61-u01.book.js';
import {renderEditorialChapter} from './book-editorial.js';
export function acidBankPaperHtml({mode='student'}={}){
 if(!['student','teacher','answers','quick'].includes(mode))throw Error('교재 모드를 확인해 주세요.');
 const ch=mode==='answers'?{...chapter,pages:chapter.teacherPages,teacherPages:[]}:mode==='quick'?{...chapter,pages:quickPages,teacherPages:[]}:chapter;
 return `<div class="acid-workbook-print" data-acid-workbook-mode="${mode}"><nav class="acid-workbook-print-tools no-print"><a class="btn" href="#/${chapter.unit}/start">처음으로</a>${[['student','학생용 교재'],['teacher','교사용 교재'],['answers','정답·해설'],['quick','빠른 정답표']].map(([k,t])=>`<a class="btn" href="#/${chapter.unit}/print/${k}">${t}</a>`).join('')}<button class="btn primary" data-acid-workbook-print disabled>A4 인쇄</button><p role="status" data-acid-workbook-status>그림과 글꼴을 준비하고 있어요.</p></nav>${renderEditorialChapter(ch,art,{teacher:mode!=='student'})}</div>`;
}
export {wireAcidWorkbookPaper as wireAcidBankPaper} from './acid-workbook-paper.js';
