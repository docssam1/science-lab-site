// 개념을 익힌 뒤 여러 유형의 문항을 풀어 보는 A4 문제집 지면.
import {problemSources} from '../data/book/problem-sources.js';
import {curatedProblems} from '../data/book/problem-curated.js?v=5';
import {problemOverrides} from '../data/book/problem-overrides.js';
import {printSources} from '../data/book/print-sources.js';
import {makeReadingEdition} from './reading-edition.js?v=10';

const marks='①②③④⑤';
const normal=s=>String(s||'').replace(/[^가-힣a-zA-Z0-9]/g,'').toLowerCase();
const forms=new Set(['choice','multi','blank','short','match','order','written']);
const textGiven=g=>!g?undefined:Array.isArray(g)?g.map(String):
  Object.entries(g).filter(([,v])=>typeof v==='string'||typeof v==='number').map(([k,v])=>k+' · '+v);
function bankQuestion(q) {
  const a=q.answerContract||{}, map={'single-choice':'choice','multi-choice':'multi','cloze':'blank','short-text':'short','written-explanation':'written'};
  const form=map[a.type];
  if(!form || q.figure || q.visualModel || q.status!=='authored') return null;
  // 중첩된 표나 그림을 생략하면 문항의 조건이 달라지므로 이 지면에는 넣지 않는다.
  if(q.givens && Object.values(q.givens).some(v=>typeof v==='object')) return null;
  let answer, prompt=q.prompt;
  if(form==='choice') answer=marks[a.answer]+' '+q.choices?.[a.answer];
  else if(form==='multi') answer=(a.answers||[]).map(i=>marks[i]).join(', ');
  else if(form==='blank') {
    answer=(a.blanks||[]).map(b=>b.answer).join(' / ');
    prompt=prompt?.replace(/\(\s*[①②③④⑤]\s*\)/g,'[ ]');
  } else answer=a.answer||a.sample;
  const given=textGiven(q.givens)?.map(t=>t.replace(/^지문 · /,'').replace(/^자료 · /,'자료  ').replace(/^모형 · /,'모형  '));
  return {id:q.id,form,level:q.taxonomy?.level,topic:q.taxonomy?.topic||q.taxonomy?.concept||'개념 확인',
    prompt,answer,choices:q.choices||undefined,given:given?.length?given:undefined,
    explanation:q.explanation||answer,misconception:q.misconception||'문제에 주어진 조건을 함께 살펴요.',
    criteria:a.rubric?.required?.join(' · ')||'정답과 문제의 조건을 함께 확인해요.'};
}
function usable(q) {
  if(!q || !forms.has(q.form)||!q.id||!q.prompt||!q.answer||q.figure) return false;
  if(/실제 제작 횟수|모형 기록|전달|공유|이름표|안내판|기록장|관찰 카드|자료의 출처|기록할 내용|기록한 내용|가상|연습 자료/.test(q.prompt)) return false;
  if(q.prompt.length>180 || (q.choices||[]).some(c=>c.length>100))return false;
  if((q.choices||[]).reduce((n,c)=>n+c.length,0)>145)return false;
  if(q.form==='match' && ((q.parts||[]).length>2 || (q.given||[]).join('').length>130))return false;
  if(['match','order'].includes(q.form) && !q.given?.length && !q.choices?.length)return false;
  if(!q.given?.length && /두 규칙|악수한 뒤|옮겨 간 친구|위의 자료|아래 자료/.test(q.prompt))return false;
  if(q.form==='written' && /설계도를 실제|네 단계|기록과 다음 확인|출처|발표|공유/.test(q.prompt))return false;
  if(['choice','multi'].includes(q.form)&&(!q.choices||q.choices.length<3||q.choices.length>5))return false;
  if(/(?:그림|사진|그래프|표)(?:을|를|에서|의|만|가|는)|위의 그림|아래 그림|위 표|아래 표/.test(q.prompt)&&!q.given?.length)return false;
  return true;
}
async function loadQuestions(id) {
  const source=problemSources[id];
  if(source==='book/questions') return (await import('../data/book/'+id+'.questions.js')).questions;
  if(source==='book/workbook') return (await import('../data/book/'+id+'.workbook.js')).workbook.questions;
  if(source==='similar') return (await import('../data/units/'+id+'.similar.js')).similar.map(bankQuestion).filter(Boolean);
  if(source==='bank') return (await import('../data/units/'+id+'.js')).items.map(bankQuestion).filter(Boolean);
  return [];
}
function chooseQuestions(pool,existing) {
  const used=new Set(existing.map(q=>normal(q.prompt))), ids=new Set(existing.map(q=>q.id));
  const available=pool.filter(q=>usable(q)&&!used.has(normal(q.prompt))&&!ids.has(q.id));
  const schedule=['choice','blank','multi','short','choice','match','choice','order','choice','multi','short','written'];
  const chosen=[], topics=new Set();
  for(const wanted of schedule) {
    const quality=q=> (/(?:기록|발표|출처|공유|계획|조사 과정)/.test(q.prompt)?-8:0)
      + (/적용|심화/.test(q.level||'')?2:0) + (q.given?.length?1:0);
    const ranked=[...available].sort((a,b)=>quality(b)-quality(a));
    const candidates=ranked.filter(q=>!ids.has(q.id)&&!used.has(normal(q.prompt))&&q.form===wanted);
    const fallback=ranked.filter(q=>!ids.has(q.id)&&!used.has(normal(q.prompt))&&['choice','multi','blank','short'].includes(q.form));
    const q=candidates.find(q=>!topics.has(q.topic))||candidates[0]||fallback.find(q=>!topics.has(q.topic))||fallback[0];
    if(!q)break;
    chosen.push({...q,...(q.form==='written'?{lines:Math.min(q.lines||3,3)}:{})});ids.add(q.id);used.add(normal(q.prompt));topics.add(q.topic);
  }
  return chosen;
}
const exercisePage=(section,title,qs,source)=>({section,title,kind:'problem',source,
  blocks:[{type:'questions',ids:qs.map(q=>q.id)}],rail:[]});
export async function makeProblemBook(book) {
  const id=book?.chapter?.unit;
  if(!problemSources[id])return book;
  const base=makeReadingEdition(book.chapter)||book;
  const ch=base.chapter;
  const extra=(curatedProblems[id] || chooseQuestions(await loadQuestions(id),ch.questions))
    .map(q=>({...q,...problemOverrides[q.id]}));
  if(extra.length<12)throw Error(id+'의 유형 연습 문항이 부족해요. '+extra.length);
  const source=printSources[id];
  if(source)source.questions.forEach((q,i)=>{
    extra[i]={...q,id:extra[i].id,topic:source.title,criteria:'자료와 문제에 맞는 답을 확인해요.'};
  });
  const pages=ch.pages.map(p=>({...p,blocks:[...p.blocks]}));
  // 마지막 정리 페이지가 있으면 그 앞에 유형 연습을 배치한다.
  const last=pages.at(-1);
  const insertAt=['practice','review'].includes(last.kind)?pages.length-1:pages.length;
  const split=['s41-u04','c22-s42-u02'].includes(id)?5:6;
  pages.splice(insertAt,0,
    exercisePage('유형 연습 1','자료를 보고 풀어 봐요',extra.slice(0,split),source),
    exercisePage('유형 연습 2','한 번 더 생각해요',extra.slice(split,12)));
  const questions=[...ch.questions,...extra].map(q=>({...q}));
  const byId=new Map(questions.map(q=>[q.id,q]));
  let no=0;const numbered=new Set();
  for(const p of pages)for(const b of p.blocks)if(b.type==='questions')for(const qid of b.ids){
    if(numbered.has(qid))throw Error(id+'의 중복 문항 '+qid);
    const q=byId.get(qid);if(!q)throw Error(id+'의 문항을 찾지 못했어요. '+qid);
    q.no=++no;numbered.add(qid);
  }
  const ordered=[...numbered].map(qid=>byId.get(qid));
  const teacherPages=[];
  for(let i=0;i<ordered.length;i+=3)teacherPages.push({
    section:'정답·해설',title:'정답과 풀이',kind:'answers',
    blocks:[{type:'solutions',ids:ordered.slice(i,i+3).map(q=>q.id)}],
    rail:[{title:'함께 확인해요',text:'답과 풀이를 비교해요. 짧은 답은 같은 뜻인지 살펴요.'}]
  });
  return {...base,chapter:{...ch,problemBook:true,pages,questions:ordered,teacherPages}};
}
