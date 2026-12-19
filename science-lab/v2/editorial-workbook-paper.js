// 짧게 읽고 관찰하는 학생 교재와 별도 전체 문제지를 연결한다.
import {renderEditorialChapter} from './book-editorial.js?v=16';
import {isReadingEdition} from './reading-edition.js?v=10';
export const editorialWorkbooks = new Set(['c22-s42-u04','c22-s51-u01','c22-s52-u03','c22-s61-u01','s31-u02']);
for (const id of ['c22-s32-u01','c22-s32-u02','c22-s32-u03','c22-s32-u04','s41-u01','s41-u02','s41-u03','s41-u04','c22-s42-u01','c22-s42-u02','c22-s42-u03','c22-s51-u02','c22-s51-u03','c22-s51-u04','c22-s52-u01','c22-s52-u02','c22-s52-u04','s31-u01','s31-u03','s31-u04']) editorialWorkbooks.add(id);
const modes=[['student','학생용 교재'],['teacher','교사용 교재'],['answers','정답·해설'],['quick','빠른 정답표']];
function quickPages(ch) {
  const pages=[];
  for(let i=0;i<ch.questions.length;i+=6) {
    const qs=ch.questions.slice(i,i+6);
    pages.push({section:'교사용 빠른 정답표',title:'문항별 정답',kind:'answers',
      blocks:[{type:'table',heads:['번호','정답'],rows:qs.map(q=>[String(q.no).padStart(2,'0'),q.answer])}],
      rail:[{title:'풀이 확인',text:'자세한 설명은 정답·해설에서 살펴봐요.'}]});
  }
  return pages;
}
function tools(unit,mode,hasPractice) {
  return `<nav class="editorial-paper-tools no-print" aria-label="교재 보기"><a class="btn" href="#/${unit}/start">처음으로</a>${modes.map(([key,label])=>`<a class="btn${mode===key?' on':''}" href="#/${unit}/workbook/${key}" ${mode===key?'aria-current="page"':''}>${label}</a>`).join('')}<button type="button" class="btn primary" data-editorial-print disabled>A4 인쇄</button><span data-print-status role="status">그림과 글꼴을 준비하고 있어요.</span><label>인쇄 범위 <select data-print-range><option value="all">전체</option><option value="range">쪽 지정</option></select></label><label data-range-inputs hidden><input type="number" data-print-from aria-label="첫 쪽" min="1" value="1"> ~ <input type="number" data-print-to aria-label="끝 쪽" min="1" value="1"></label>${hasPractice?`<a class="btn" href="#/${unit}/workbook/practice-student">전체 연습 문제지</a>`:''}${isReadingEdition(unit)?`<a class="btn" href="#/${unit}/lab-book/legacy-student">기존 활동 교재</a>`:''}</nav>`;
}
export function editorialPaperHtml(ch,art,mode='student',hasPractice=false) {
  if(!modes.some(([key])=>key===mode)) mode='student';
  const paper=mode==='answers'?{...ch,pages:ch.teacherPages,teacherPages:[]}:
    mode==='quick'?{...ch,pages:quickPages(ch),teacherPages:[]}:ch;
  return `<div class="editorial-paper">${tools(ch.unit,mode,hasPractice)}${renderEditorialChapter(paper,art,{teacher:mode!=='student'})}</div>`;
}
export function wireEditorialPaper(root) {
  const button=root.querySelector('[data-editorial-print]');
  if(!button) return ()=>{};
  const status=root.querySelector('[data-print-status]');
  let active=true;
  const loaded=document.readyState==='complete'?Promise.resolve():new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
  const imageReady=im=>im.complete?(im.naturalWidth?Promise.resolve():Promise.reject(Error('image'))):
    new Promise((resolve,reject)=>{im.addEventListener('load',resolve,{once:true});im.addEventListener('error',reject,{once:true});});
  loaded.then(()=>Promise.all([document.fonts.load('700 16px Pretendard'),document.fonts.load('700 16px Gaegu'),document.fonts.ready,...[...root.querySelectorAll('img')].map(imageReady)]))
    .then(()=>{if(active){button.disabled=false;if(status)status.textContent='인쇄 준비 완료';}})
    .catch(()=>{if(active&&status)status.textContent='그림을 불러오지 못했어요. 다시 열어 주세요.';});
  const range=root.querySelector('[data-print-range]'), inputs=root.querySelector('[data-range-inputs]');
  const from=root.querySelector('[data-print-from]'), to=root.querySelector('[data-print-to]');
  const pages=[...root.querySelectorAll('.bk-page')];
  to.max=from.max=String(pages.length);
  to.value=String(pages.length);
  const change=()=>{inputs.hidden=range.value!=='range';};
  const reset=()=>pages.forEach(p=>p.classList.remove('ed-print-hide'));
  const print=()=>{
    reset();
    if(range.value==='range'){
      const first=Number(from.value), last=Number(to.value);
      if(!Number.isInteger(first)||first<1||!Number.isInteger(last)||last<first||last>pages.length){
        to.setCustomValidity(`1쪽부터 ${pages.length}쪽 사이에서 범위를 골라 주세요.`);
        to.reportValidity();return;
      }
      to.setCustomValidity('');
      pages.forEach((p,i)=>p.classList.toggle('ed-print-hide',i+1<first||i+1>last));
    }
    window.print();
  };
  const clear=()=>to.setCustomValidity('');
  range.addEventListener('change',change);
  to.addEventListener('input',clear);
  button.addEventListener('click',print);
  window.addEventListener('afterprint',reset);
  return ()=>{
    active=false;reset();range.removeEventListener('change',change);to.removeEventListener('input',clear);
    button.removeEventListener('click',print);window.removeEventListener('afterprint',reset);
  };
}
export function legacyPaperLinks(root,unit) {
  const keys=modes.map(([key])=>key);
  for(const link of root.querySelectorAll('nav a')) {
    const label=link.textContent.trim();
    const index=modes.findIndex(([,name])=>name===label || (name==='학생용 교재' && label==='학생용') || (name==='교사용 교재' && label==='교사용'));
    if(index>=0) link.href=`#/${unit}/workbook/practice-${keys[index]}`;
  }
}
