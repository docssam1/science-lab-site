// 개념·유형 연습·탐구·평가를 같은 지면 규약으로 조판한다. 기존 교재는 opt-in 전까지 그대로 둔다.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const marks = ['①','②','③','④','⑤'];
const labels = {choice:'객관식',multi:'모두 고르기',blank:'빈칸 넣기',short:'단답형',match:'연결하기',order:'순서 배열',draw:'그림 완성',written:'서술형'};
const lines = n => `<div class="ed-lines">${'<i></i>'.repeat(n)}</div>`;
function blankText(text) { return esc(text).replace(/\[\s*\]/g, '<span class="ed-blank" aria-label="빈칸"></span>'); }
const scienceWords=['물질','물체','진하기','용질','용매','용해','용액','수증기','응결','증발','퇴적암','퇴적물','지층','화석','침식','운반','퇴적','마그마','용암','지진','자석','광원','반사','굴절','전도','온도','기체','액체','고체','분류','물갈퀴','지느러미','아가미','깃털','관절','근육','소화 기관','호흡 기관','병원체','감염병','미생물','양분','기후변화','온실가스','수분','전기','전도','복사','대류','자원','에너지','산소','이산화 탄소','떨림','소리','힘','공기','자극','반응','저울','자기장'];
function printText(text) {
  const s=String(text??''), words=[...new Set(scienceWords)].sort((a,b)=>b.length-a.length);
  let pos=0, marked=0, out='';
  while(pos<s.length && marked<2){
    let at=-1,word='';
    for(const w of words){const i=s.indexOf(w,pos);if(i>=0&&(at<0||i<at)){at=i;word=w;}}
    if(at<0)break;
    out+=esc(s.slice(pos,at))+`<mark class="ps-key">${esc(word)}</mark>`;
    pos=at+word.length;marked++;
  }
  return out+esc(s.slice(pos));
}
function question(q, art) {
  if (!q || !labels[q.form]) throw Error('편집 교재 문항 또는 응답 형식이 없습니다.');
  const connect=q.connect ? `<div class="ed-connect"><div>${q.connect.left.map(t=>`<p>${esc(t)} <i></i></p>`).join('')}</div><div>${q.connect.right.map(t=>`<p><i></i> ${esc(t)}</p>`).join('')}</div></div>` : '';
  const match = q.form==='match' && q.given && q.choices;
  const given = match ? `<div class="ed-match-columns"><ul>${q.given.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><ol>${q.choices.map((t,i)=>`<li><b>${marks[i]}</b> ${esc(t)}</li>`).join('')}</ol></div>` :
    q.given ? q.form==='order' ? `<div class="ed-given ed-order-options">${q.given.map((t,i)=>/^[ㄱ-ㅎ㉠-㉭①-⑤]/.test(t)?`<p><span>${esc(t)}</span></p>`:`<p><b>${marks[i]}</b><span>${esc(t)}</span></p>`).join('')}</div>` : `<div class="ed-given">${q.given.map(esc).join('<br>')}</div>` : '';
  const choices = !match && q.choices ? `<ol class="ed-choices">${q.choices.map((c,i)=>`<li><span>${marks[i]}</span>${esc(c)}</li>`).join('')}</ol>` : '';
  if(connect) return `<li class="ed-question ed-q-match" data-question="${esc(q.id)}"><div class="ed-qtitle"><div class="ed-qhead"><b>${String(q.no).padStart(2,'0')}</b><span>연결하기</span></div><p>${blankText(q.prompt)}</p></div>${connect}</li>`;
  return `<li class="ed-question ed-q-${esc(q.form)}" data-question="${esc(q.id)}"><div class="ed-qtitle"><div class="ed-qhead"><b>${String(q.no).padStart(2,'0')}</b><span>${labels[q.form]}</span></div><p>${blankText(q.prompt)}</p></div>${given}${q.figure ? `<div class="ed-diagram">${art[q.figure] || ''}</div>` : ''}${choices}${q.parts ? q.parts.map(t=>q.answerPerPart?`<p class="ed-part">${esc(t.replace(/\[\s*\]/g,''))}</p><p class="ed-response ed-part-response">답 <span></span></p>`:`<p class="ed-part">${blankText(t)}</p>`).join('') : ''}${q.form==='draw' ? `<div class="ed-drawing${q.drawing==='large'?' large':''}" aria-label="그림과 이름표를 그리는 칸"></div>` : ''}${q.form==='written' ? lines(q.lines || 3) : (!q.answerPerPart&&['short','match','order','multi'].includes(q.form)) ? '<p class="ed-response">답 <span></span></p>' : ''}</li>`;
}
function lineChart(b) {
  const W=460,H=210,left=46,right=388,top=22,bottom=162;
  const x=i=>left+(right-left)*i/Math.max(1,b.labels.length-1);
  const y=v=>bottom-(v-b.min)/(b.max-b.min)*(bottom-top);
  const ticks=[];
  for(let v=b.min;v<=b.max;v+=b.step) ticks.push(v);
  const colors=['#356b50','#a85b22'];
  const grid=ticks.map(v=>`<g><line x1="${left}" y1="${y(v)}" x2="${right}" y2="${y(v)}" stroke="#d8dfd5"/><text x="${left-10}" y="${y(v)+4}" text-anchor="end">${esc(v)}</text></g>`).join('');
  const series=b.series.map((s,j)=>`<g fill="${colors[j%2]}" stroke="${colors[j%2]}"><polyline points="${s.values.map((v,i)=>`${x(i)},${y(v)}`).join(' ')}" fill="none" stroke-width="2.8" ${j?'stroke-dasharray="7 4"':''}/>${s.values.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4"/><text x="${x(i)+9}" y="${y(v)+(j?12:-8)}" stroke="none" font-weight="700">${esc(v)}</text>`).join('')}</g>`).join('');
  return `<figure class="ed-line-chart"><figcaption>${esc(b.caption)} · ${esc(b.unit)}</figcaption><div class="ed-chart-legend">${b.series.map((s,j)=>`<span><i class="ed-dot ${j?'normal':''}"></i>${esc(s.name)}</span>`).join('')}</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(b.caption+' '+b.series.map(s=>s.name+' '+s.values.join(', ')).join(' / '))}"><g font-family="Pretendard, sans-serif" font-size="13" fill="#425449">${grid}${series}${b.labels.map((t,i)=>`<text x="${x(i)}" y="${bottom+27}" text-anchor="middle">${esc(t)}</text>`).join('')}</g></svg></figure>`;
}
function block(b,ch,art) {
  if(b.type==='text') return `<p>${ch.problemBook?printText(b.text):esc(b.text)}</p>`;
  if(b.type==='dialogue') return `<div class="ed-dialogue" aria-label="학생들의 대화">${b.lines.map((line,i)=>`<p class="ed-voice ${i%2?'ed-voice-right':'ed-voice-left'}"><b>${esc(line.name)}</b><span>${esc(line.text)}</span></p>`).join('')}</div>`;
  if(b.type==='metrics') return `<div class="ed-metrics" role="group" aria-label="핵심 수치">${b.items.map(item=>`<section class="ed-metric"><span>${esc(item.label)}</span><strong>${esc(item.value)}<small>${esc(item.unit||'')}</small></strong>${item.detail?`<p>${esc(item.detail)}</p>`:''}</section>`).join('')}</div>`;
  if(b.type==='line-chart') return lineChart(b);
  if(b.type==='bar-pairs') return `<figure class="ed-chart-pairs" aria-label="${esc(b.caption)}"><div class="ed-chart-legend"><span><i class="ed-dot current"></i>${esc(b.legends[0])}</span><span><i class="ed-dot normal"></i>${esc(b.legends[1])}</span></div>${b.items.map(item=>`<div class="ed-chart-row"><b>${esc(item.label)}</b><div class="ed-chart-bars"><span class="ed-bar current" style="--bar:${Math.max(2,item.a/b.max*100)}%"><i>${esc(String(item.a))}</i></span><span class="ed-bar normal" style="--bar:${Math.max(2,item.b/b.max*100)}%"><i>${esc(String(item.b))}</i></span></div></div>`).join('')}<figcaption>${esc(b.caption)} · 단위 ${esc(b.unit)}</figcaption></figure>`;
  if(b.type==='sequence') return `<div class="ed-sequence" aria-label="변화 과정">${b.items.map((item,i)=>`<div class="ed-sequence-item"><b>${String(i+1).padStart(2,'0')}</b><span>${esc(item)}</span></div>`).join('<i aria-hidden="true">›</i>')}</div>`;
  if(b.type==='pair') return `<div class="ed-pair">${b.items.map((item,i)=>`<section class="ed-pair-item ed-pair-${i+1}"><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></section>`).join('')}</div>`;
  if(b.type==='heading') return `<h3>${esc(b.text)}</h3>`;
  if(b.type==='list') return `<${b.ordered?'ol':'ul'} class="ed-list">${b.items.map(t=>`<li>${esc(t)}</li>`).join('')}</${b.ordered?'ol':'ul'}>`;
  if(b.type==='photo-pair') return `<div class="ed-photo-pair">${b.items.map(item=>block(item,ch,art)).join('')}</div>`;
  if(b.type==='photo') return `<figure class="ed-photo"><img src="${esc(b.src)}" alt="${esc(b.alt)}">${b.caption||b.credit?`<figcaption>${b.caption?esc(b.caption):''}${b.credit?` <small class="ps-photo-credit"><a href="${esc(b.credit.url)}">${esc(b.credit.name)}</a> · CC0</small>`:''}</figcaption>`:''}</figure>`;
  if(b.type==='diagram') {if(!art[b.key])throw Error(`교재 그림 누락: ${b.key}`);return `<figure class="ed-diagram">${art[b.key]}${b.caption?`<figcaption>${esc(b.caption)}</figcaption>`:''}</figure>`;}
  if(b.type==='example') return `<section class="ed-example"><h3>함께 푸는 예제</h3><p class="ed-example-q">${esc(b.question)}</p><ol>${b.steps.map(([a,t])=>`<li><b>${esc(a)}</b><p>${esc(t)}</p></li>`).join('')}</ol><p class="ed-example-answer">${esc(b.answer)}</p></section>`;
  if(b.type==='questions') return `<ol class="ed-questions">${b.ids.map(id=>question(ch.questions.find(q=>q.id===id),art)).join('')}</ol>`;
  if(b.type==='table') return `<table class="ed-table"><thead><tr>${b.heads.map(t=>`<th scope="col">${esc(t)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(row=>`<tr>${row.map((t,i)=>`<${i?'td':'th'}${i?'':' scope="row"'}>${blankText(t)}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</tbody></table>`;
  if(b.type==='field') return `<section class="ed-field"><h3>${esc(b.title)}</h3>${b.hint?`<p class="ed-hint">${esc(b.hint)}</p>`:''}${b.draw?`<div class="ed-drawing${b.draw===true?' large':''}"></div>`:lines(b.lines||3)}</section>`;
  if(b.type==='solutions') return b.ids.map(id=>{
    const q=ch.questions.find(q=>q.id===id);
    return `<section class="ed-solution" data-solution="${esc(id)}"><h3>${String(q.no).padStart(2,'0')} <span>${labels[q.form]}</span> · ${esc(q.topic)}</h3><p><b>정답${q.form==='written'||q.form==='draw'?' 예시':''}</b> ${esc(q.answer)}</p><p><b>풀이</b> ${esc(q.explanation)}</p>${ch.problemBook?(q.form==='written'&&q.criteria?`<p><b>답안 살펴보기</b> ${esc(q.criteria)}</p>`:''):`<p><b>오개념 점검</b> ${esc(q.misconception)}</p><p><b>인정 답안·지도 기준</b> ${esc(q.criteria)}</p>`}</section>`;
  }).join('');
  throw Error(`알 수 없는 편집 교재 블록: ${b.type}`);
}

// 인쇄 지면에서는 문제 번호가 각 단을 따라 이어지도록 문항을 나눈다.
function printExercise(b,ch,art) {
  const qs=b.ids.map(id=>ch.questions.find(q=>q.id===id));
  const weight=q=>1+(q.prompt.length+(q.choices||[]).join('').length+
    (q.given||[]).join('').length+(q.parts||[]).join('').length)/85+
    (q.form==='written'?(q.lines||3)*.45:0)+(q.connect?1.3:0);
  let split=Math.ceil(qs.length/2), difference=Infinity;
  for(let i=1;i<qs.length;i++){
    const d=Math.abs(qs.slice(0,i).reduce((n,q)=>n+weight(q),0)-qs.slice(i).reduce((n,q)=>n+weight(q),0));
    if(d<difference){difference=d;split=i;}
  }
  return `<div class="ps-exercise">${[qs.slice(0,split),qs.slice(split)].map(col=>
    `<ol class="ed-questions ps-question-column">${col.map(q=>question(q,art)).join('')}</ol>`).join('')}</div>`;
}
function printContent(p,ch,art) {
  const render=b=>block(b,ch,art);
  if(p.kind==='problem' && p.blocks.length===1 && p.blocks[0].type==='questions'){
    const s=p.source, ids=p.blocks[0].ids;
    const nums=ids.slice(0,2).map(id=>String(ch.questions.find(q=>q.id===id).no).padStart(2,'0'));
    const source=s?`<section class="ed-block ps-source"><h3><span>자료</span> ${esc(s.title)}</h3>${block({type:'table',heads:s.heads,rows:s.rows},ch,art)}<p>${nums.join('~')}번은 위 자료를 보고 풀어 보세요.</p></section>`:'';
    return `${source}<div class="ed-block ps-exercises">${printExercise(p.blocks[0],ch,art)}</div>`;
  }
  if(ch.readingEdition && p.section==='개념 익히기') {
    const groups=[];let group=[];
    for(const b of p.blocks){
      if(b.type==='heading'&&group.length){groups.push(group);group=[];}
      group.push(b);
      if(b.type==='questions'){groups.push(group);group=[];}
    }
    if(group.length)groups.push(group);
    return `<div class="ed-flow ps-concepts">${groups.map((g,i)=>{
      const heading=g[0]?.type==='heading'?g[0]:null;
      const rest=heading?g.slice(1):g;
      const prose=rest.filter(b=>b.type!=='questions'), check=rest.filter(b=>b.type==='questions');
      return `<section class="ed-block ps-concept"><div class="ps-concept-title"><span>${String(i+1).padStart(2,'0')}</span><h3>${esc(heading?.text||p.title)}</h3></div><div class="ps-concept-body"><div>${prose.map(render).join('')}</div><div class="ps-check">${check.map(render).join('')}</div></div></section>`;
    }).join('')}</div>`;
  }
  if(p.kind!=='intro' && p.kind!=='problem' && p.kind!=='answers') {
    const photo=p.blocks.findIndex(b=>b.type==='photo');
    if(photo>=0){
      let text=p.blocks[photo+1]?.type==='text'?photo+1:
        p.blocks[photo-1]?.type==='text'?photo-1:-1;
      let side=text>=0?p.blocks[text]:null;
      const rest=p.blocks.filter((_,i)=>i!==photo&&i!==text);
      return `<div class="ed-flow ps-lesson"><div class="ed-block ps-feature ${side?'ps-feature-with-text':''}">${render(p.blocks[photo])}${side?`<div class="ps-feature-text">${render(side)}</div>`:''}</div>${rest.map(b=>`<div class="ed-block ed-block-${esc(b.type)}">${render(b)}</div>`).join('')}</div>`;
    }
  }
  return `<div class="ed-flow ps-flow">${p.blocks.map(b=>`<div class="ed-block ed-block-${esc(b.type)}">${render(b)}</div>`).join('')}</div>`;
}
export function renderEditorialChapter(ch,art,{teacher=false}={}) {
  const pages=teacher?[...ch.pages,...ch.teacherPages]:ch.pages;
  const content=p=>{
    if(ch.problemBook)return printContent(p,ch,art);
    if(!ch.verticalFlow)return p.blocks.map(b=>block(b,ch,art)).join('');
    if(ch.readingEdition && p.section==='개념 익히기'){
      const groups=[];let group=[];
      for(const b of p.blocks){
        if(b.type==='heading'&&group.length){groups.push(group);group=[];}
        group.push(b);
        if(b.type==='questions'){groups.push(group);group=[];}
      }
      if(group.length)groups.push(group);
      return `<div class="ed-flow">${groups.map(g=>`<div class="ed-block ed-block-heading">${g.map(b=>block(b,ch,art)).join('')}</div>`).join('')}</div>`;
    }

    const groups=[];let group=[];
    const flush=()=>{if(group.length){groups.push(group);group=[];}};
    for(const b of p.blocks){
      if(b.type==='heading'){flush();group.push(b);}
      else if(['text','list'].includes(b.type))group.push(b);
      else if(b.type==='solutions'){flush();for(const id of b.ids)groups.push([{...b,ids:[id]}]);}
      else{flush();groups.push([b]);}
    }flush();
    return `<div class="ed-flow">${groups.map(g=>`<div class="ed-block ed-block-${esc(g[0].type)}">${g.map(b=>block(b,ch,art)).join('')}</div>`).join('')}</div>`;
  };
  return `<div class="bk bk-life bk-editorial ${ch.simpleEditorial?'ed-simple':''} ${ch.readingEdition?'ed-reading':''} ${ch.problemBook?'ed-problem-book ed-print-studio':''} ${teacher?'bk-t':''}${ch.verticalFlow?' ed-full-height':''}" data-unit="${esc(ch.unit)}" style="--bk-theme:${esc(ch.theme)}">${pages.map((p,i)=>`<section class="bk-page ed-${esc(p.kind||'learn')} ${i===0?'ed-opening':''}" data-page="${i+1}"><div class="bk-life-watermark" aria-hidden="true">GFIELD · 지필드</div><header class="bk-band"><span class="bk-band-no">${esc(String(ch.no).padStart(2,'0'))}</span><span class="bk-band-t">${esc(ch.title)}</span><span class="bk-band-u">${teacher?'교사용':'학생용'} · ${esc(ch.semester)}</span></header><div class="ed-layout"><main class="ed-main"><p class="ed-kicker">${esc(p.section)}</p>${ch.problemBook&&i===0?`<h2 class="ps-unit-title">${esc(ch.title)}</h2><p class="ps-hook">${esc(p.title)}</p>`:`<h2>${esc(p.title)}</h2>`}${p.lead?`<p class="ed-lead">${esc(p.lead)}</p>`:''}${content(p)}</main><aside class="ed-rail" aria-label="${esc(p.title)} 정리">${p.rail.map(r=>`<section class="ed-note"><h3>${esc(r.title)}</h3>${r.text?`<p>${esc(r.text)}</p>`:''}${r.items?`<ul>${r.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}${r.write?lines(r.write):''}</section>`).join('')}${teacher&&p.teacherNote?`<section class="ed-note ed-teacher-note"><h3>지도 메모</h3><p>${esc(p.teacherNote)}</p></section>`:''}</aside></div><footer class="bk-foot"><span>${esc(ch.book)} · ${esc(ch.title)}</span><span class="bk-pn">${i+1}</span></footer></section>`).join('')}</div>`;
}
