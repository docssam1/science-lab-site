// 교재 A4 PDF를 출력한다. 미리보기 서버와 Chrome, Node 22 이상이 필요하다.
// node science-lab/scripts/export-editorial-workbooks.mjs --out "/출력/폴더" [--base http://127.0.0.1:8765/v2/] [--units id,id] [--mode student|teacher|answers|quick] [--chrome /path/to/chrome]
import fs from 'node:fs/promises';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {readingEditions} from '../data/book/reading-editions.js';
import {makeProblemBook} from '../v2/problem-book.js';

const args=Object.fromEntries(Array.from({length:Math.floor((process.argv.length-2)/2)},(_,i)=>[process.argv[2+i*2],process.argv[3+i*2]]));
if(!args['--out'])throw Error('--out 출력 폴더를 지정해 주세요.');
const out=path.resolve(args['--out']);
const base=args['--base']||'http://127.0.0.1:8765/v2/';
const mode=args['--mode']||'student';
if(!['student','teacher','answers','quick'].includes(mode))throw Error('지원하지 않는 인쇄 보기예요.');
const chrome=args['--chrome']||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const all=[...Object.keys(readingEditions),'c22-s42-u04','c22-s51-u01','c22-s52-u03','c22-s61-u01','s31-u02'];
const units=args['--units']?args['--units'].split(','):all;
if(units.some(id=>!all.includes(id)))throw Error('지원하지 않는 단원이에요.');
await fs.mkdir(out,{recursive:true});
const profile=await fs.mkdtemp(path.join(out,'.print-browser-'));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const proc=spawn(chrome,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-component-update','--disable-sync','--disable-default-apps','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws;
try {
 let port;
 for(let n=0;n<150;n++){
  try{port=Number((await fs.readFile(path.join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);if(port)break;}catch{}
  await pause(100);
 }
 if(!port)throw Error('Chrome 연결 시간이 초과됐어요.');
 const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 const target=targets.find(t=>t.type==='page');
 if(!target)throw Error('인쇄 대상을 찾지 못했어요.');
 ws=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
 let seq=0;
 const pending=new Map();
 ws.onmessage=e=>{const m=JSON.parse(e.data);const p=pending.get(m.id);if(!p)return;pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);};
 const send=(method,params={})=>new Promise((resolve,reject)=>{
  const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));
 });
 const evaluate=async expression=>{
  const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if(r.exceptionDetails)throw Error(r.exceptionDetails.text);
  return r.result.value;
 };
 await send('Page.enable');
 await send('Runtime.enable');
 await send('Emulation.setEmulatedMedia',{media:'print'});
 let failures=0;
 for(const id of units){
  const original=readingEditions[id]?{chapter:{unit:id}}:await import('../data/book/'+id+'.editorial.js');
  const {chapter}=await makeProblemBook(original);
  const url=base.replace(/#.*$/,'')+'#/'+id+'/workbook/'+mode;
  let ready=false;
  for(let attempt=0;attempt<3&&!ready;attempt++){
   const targetUrl=new URL(url);
   if(attempt)targetUrl.searchParams.set('printRetry',String(Date.now()));
   const nav=await send('Page.navigate',{url:targetUrl.href});
   if(nav.errorText)continue;
   for(let n=0;n<100;n++){
    try{
     ready=await evaluate(`(()=>{
       const root=document.querySelector('.bk-editorial[data-unit="${id}"]');
       const layout=root?.querySelector('.ed-layout');
       const page=root?.querySelector('.bk-page');
       const band=root?.querySelector('.bk-band');
       const sheets=['book.css','book-editorial.css','workbook-print.css','print-studio.css'].every(name=>{
         const link=[...document.querySelectorAll('link[rel="stylesheet"]')].find(l=>l.href.split('?')[0].endsWith('/'+name));
         return !!link?.sheet?.cssRules.length;
       });
       return document.readyState==='complete' && !!layout &&
         sheets && !!page && Math.abs(page.getBoundingClientRect().height-1122.52)<2 &&
         getComputedStyle(band).display==='flex' && getComputedStyle(layout).display==='grid' && document.fonts.status==='loaded' &&
         !!document.querySelector('[data-editorial-print]:not(:disabled)') &&
         [...root.querySelectorAll('img')].every(i=>i.complete&&i.naturalWidth>0);
     })()`);
     if(ready)break;
    }catch{}
    await pause(100);
   }
  }
  if(!ready){
   const state=await evaluate(`({url:location.href,state:document.readyState,fonts:document.fonts.status,body:document.body.innerText.slice(0,350),root:!!document.querySelector('.bk-editorial'),status:document.querySelector('[data-print-status]')?.textContent})`);
   throw Error(id+' 인쇄 준비 시간이 초과됐어요. '+JSON.stringify(state));
  }
  await evaluate('document.fonts.ready.then(()=>true)');
  await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))');
  const overflow=await evaluate(`[...document.querySelectorAll('.bk-editorial .bk-page')].flatMap(p=>{
    const foot=p.querySelector('.bk-foot');
    if(!foot)return [];
    const y=foot.getBoundingClientRect().top;
    return [...p.querySelectorAll('.ed-block,.ed-rail,.ed-note,.ed-note p,.ed-note li,.ed-main h2,.ed-lead')].
      filter(e=>e.getBoundingClientRect().bottom>y+3).
      map(e=>({page:p.dataset.page,over:Math.round(e.getBoundingClientRect().bottom-y)}));
  })`);
  if(overflow.length){console.error(id+' 지면 넘침 '+JSON.stringify(overflow));failures++;continue;}
  const questionOverflow=await evaluate(`[...document.querySelectorAll('.ed-problem .ed-question')].filter(q=>q.scrollHeight>q.clientHeight+4).map(q=>({id:q.dataset.question,over:q.scrollHeight-q.clientHeight}))`);
  if(questionOverflow.length){console.error(id+' 문항 넘침 '+JSON.stringify(questionOverflow));failures++;continue;}
  const pdf=await send('Page.printToPDF',{printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false,marginTop:0,marginBottom:0,marginLeft:0,marginRight:0});
  const data=Buffer.from(pdf.data,'base64');
  const pageCount=(data.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;
  const expected=mode==='student'?chapter.pages.length:mode==='teacher'?chapter.pages.length+chapter.teacherPages.length:
    mode==='answers'?chapter.teacherPages.length:Math.ceil(chapter.questions.length/6);
  if(pageCount!==expected)throw Error(id+' 쪽 수 불일치 '+pageCount+' / '+expected);
  const suffix={student:'',teacher:' 교사용',answers:' 정답·해설',quick:' 빠른 정답표'}[mode];
  const file=path.join(out,`${chapter.semester} ${chapter.no}단원 ${chapter.title}${suffix}.pdf`);
  await fs.writeFile(file,data);
  console.log(id+' '+pageCount+'쪽');
 }
 if(failures)process.exitCode=1;
} finally {
 ws?.close();
 proc.kill('SIGTERM');
 await Promise.race([new Promise(r=>proc.once('exit',r)),pause(2000)]);
 await fs.rm(profile,{recursive:true,force:true,maxRetries:3,retryDelay:200});
}
