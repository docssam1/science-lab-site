// 교육청 예비 초5 복기와 학년별 대비 자료의 유형을 바탕으로 새로 구성한 문항.
const table=(heads,rows)=>'<table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const photo=(path,alt)=>'<img src="../assets/activities/'+path+'.webp" alt="'+alt+'">';
const task=(title,body,prompt,answer,n=2)=>({title,body,prompt,answer,n});
function graph(on,off){
 const x=i=>65+117*i,y=t=>195-(t-24)*20;
 const line=(vals,color,dash)=>`<polyline fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="${dash}" points="${vals.map((v,i)=>[x(i),y(v)].join(',')).join(' ')}"/>`+vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="${color}"/>`).join('');
 return `<div class="glegend">━ 켰을 때　<span>┄ 껐을 때</span></div>
 <svg viewBox="0 0 590 235" role="img" aria-label="2분 간격 기온. 켰을 때 ${on}도, 껐을 때 ${off}도" style="width:100%;display:block;font:17px sans-serif">
 <text x="10" y="18">기온(℃)</text><text x="556" y="222">분</text>
 ${Array.from({length:9},(_,i)=>`<path d="M65 ${y(i+24)}h468" stroke="#c7d7da"/><text x="31" y="${y(i+24)+5}">${24+i}</text>`).join('')}
 ${on.map((_,i)=>`<path d="M${x(i)} 35v160" stroke="#c7d7da"/><text x="${x(i)-5}" y="222">${2*i}</text>`).join('')}
 ${line(off,'#ad4622','9 6')}${line(on,'#006575','none')}</svg>
 <div class="gtools">${on.map((v,i)=>`<button type="button" data-temp="${2*i}분 · 켰을 때 ${v}℃ / 껐을 때 ${off[i]}℃">${2*i}분</button>`).join('')}<output aria-live="polite">먼저 눈금을 읽고 시간을 눌러 확인해요.</output></div>`;
}
const cooling=v=>{
 const on=v?[31,30,28,27,26]:[30,28,27,26,25],off=v?[31,31,32,31,31]:[30,30,31,31,30],i=v?2:3;
 const drops=v?[[29,29],[26,28],[24,26],[24,25]]:[[28,28],[24,27],[23,25],[23,24]];
 return [
 task('물을 안개처럼 뿌리면 왜 시원할까?',photo('c22-s52-u03/dew','차가운 컵 겉에 맺힌 물방울')+'<p>컵 겉에 맺힌 물방울도 시간이 지나면 말라요. 물이 수증기로 변해 공기 중으로 흩어지는 현상을 <mark>증발</mark>이라고 해요.</p><aside>물이 증발할 때는 주변에서 열을 가져가요.</aside><p>같은 양의 물을 작은 물방울로 나누면 공기와 닿는 면이 더 넓어져요.</p>',
 v?'건조한 방의 습도를 빨리 높이려면 젖은 수건을 접어 둘까요, 펼쳐 널까요? 까닭도 말해 보세요.':'같은 곳에서 같은 양의 물을 뿌렸어요. 큰 물방울과 작은 물방울 중 어느 쪽이 더 빨리 증발할까요? 까닭도 말해 보세요.',
 v?'펼쳐 널어요. 젖은 부분이 공기와 더 넓게 닿아 물이 더 빨리 증발해요.':'작은 물방울이에요. 물 전체가 공기와 닿는 면이 더 넓어지기 때문이에요.'),
 task('작은 물방울은 온도를 얼마나 낮출까?',
 '<p>같은 곳에 같은 양의 물을 작은 물방울과 큰 물방울로 나누어 뿌렸어요. 처음 온도도 같게 했어요. 표는 물방울 가까이에서 잰 온도예요.</p>'+table(['시간','작은 물방울','큰 물방울'],drops.map((r,i)=>[[ '처음','2분 뒤','4분 뒤','6분 뒤'][i],r[0]+'℃',r[1]+'℃']))+'<aside>작은 물방울은 공기와 닿는 면이 더 넓어요.</aside>',
 '① 4분 뒤 두 곳의 온도를 비교해요. ② 작은 물방울 쪽이 더 시원해진 까닭을 말해 보세요.',
 `① 작은 물방울 ${drops[2][0]}℃, 큰 물방울 ${drops[2][1]}℃예요. ② 작은 물방울은 공기와 닿는 면이 넓어 더 빨리 증발해요. 물이 증발하면서 주변의 열을 가져가 온도가 더 낮아져요.`,2),
 task('쉼터의 기온은 얼마나 달라졌을까?',graph(on,off)+`<p>① ${2*i}분 뒤 기온을 읽어 보세요.<br>켰을 때 (　　 )℃　 껐을 때 (　　 )℃</p><h3>두 쉼터에 8분 동안 물을 뿌렸어요</h3>`+
 table(['방법','낮아진 기온','쓴 물','바닥'],[['직접 뿌리기',v?'3℃':'2℃',v?'7 L':'6 L','젖음'],['냉각 장치','5℃',v?'4 L':'3 L','마름']]),
 '② 작은 물방울을 뿌리는 냉각 장치가 더 좋았던 점 세 가지를 표에서 찾아 짧게 쓰세요.',
 `① ${on[i]}℃, ${off[i]}℃. ② 직접 뿌렸을 때보다 기온이 ${v?2:3}℃ 더 내려갔고, 물을 3 L 덜 썼으며 바닥이 젖지 않았어요.`,3)]
};
const microbes=v=>[
 task('수가 가장 많으면 종류도 가장 많을까?', '<p>세 곳에서 같은 양의 흙을 살펴봤어요. 표의 숫자는 종류별로 찾은 미생물의 수예요.</p>'+table(['장소','가','나','다','라'],v?[['화단',3,2,1,2],['텃밭',0,6,0,8],['숲',4,5,2,0]]:[['화단',12,0,3,0],['텃밭',3,4,0,5],['숲',2,1,4,3]])+'<aside>0은 그 종류가 발견되지 않았다는 뜻이에요.</aside>',
 '① 미생물의 수가 가장 많은 곳과 그 수는?\n② 가장 다양한 종류가 발견된 곳과 종류 수는?',v?'① 텃밭, 14개. ② 화단, 4종류.':'① 화단, 15개. ② 숲, 4종류.'),
 task('세 조건에 모두 맞는 미생물은?', '<p>수분이나 양분의 양이 바뀔 때 미생물이 얼마나 영향을 받는지 나타낸 표예요.</p>'+table(['종류','수분 변화','양분 변화','살기 좋은 온도'],[['가','크게','적게','22~28℃'],['나','적게','크게','22~28℃'],['다','적게','크게','24~30℃'],['라','크게','적게','20~26℃']])+
 '<aside>'+ (v?'수분은 일정하고 양분의 양은 자주 바뀌어요.':'수분의 양은 자주 바뀌고 양분은 일정해요.')+' 온도는 23~27℃ 사이에서 오르내려요.</aside>',
 '양이 바뀌는 것에 영향을 적게 받고, 온도가 오르내려도 살기 좋은 종류를 고르세요. 표에서 근거 세 곳에 밑줄을 긋고 이유를 말해 보세요.',
 (v?'가. 양분 변화의 영향이 작고, 영향을 크게 받는 수분은 일정해요.':'나. 수분 변화의 영향이 작고, 영향을 크게 받는 양분은 일정해요.')+' 23~27℃는 모두 22~28℃ 안에 들어요.',1)
];
const eggs=v=>[task('개구리는 왜 물속에 많은 알을 낳을까?',photo('s31-u02/frog','개구리')+table(['비교','닭','연못의 개구리'],[['알의 겉','단단한 껍데기','말랑한 젤리층'],['알을 낳는 곳','둥지','물속'],['알의 수','비교적 적음','많음']])+'<p>개구리알은 마르면 자라기 어려워요. 연못에서는 물고기가 알이나 올챙이를 먹기도 해요.</p>',
 v?'서윤이는 “물속에서는 알이 마르지 않으니 모두 개구리가 돼.”라고 했어요. 맞는 부분과 고칠 부분을 하나씩 말해 보세요.':'① 물속에 알을 낳으면 어떤 점이 좋을까요?\n② 한꺼번에 많은 알을 낳으면 어떤 점이 좋을까요?',
 '물속에서는 알이 쉽게 마르지 않아요. 일부가 먹히더라도 알이 많으면 그중 일부가 개구리로 자랄 가능성이 커져요.')];
const balance=v=>[task('추를 어디에 놓아야 할까?', '<p>양팔저울의 왼쪽 접시에 '+(v?3:7)+' g짜리 돌을 놓았어요.</p>'+table(['추','무게'],[['가','1 g'],['나','3 g'],['다','5 g']])+'<aside>추 세 개를 한 번씩 모두 써요. 돌 옆에도 놓을 수 있어요.</aside>',
 '양팔저울이 수평을 이루도록 추를 나누세요. 각 접시의 무게를 덧셈식으로 보여 주세요.',v?'왼쪽 3 + 3 = 6 g, 오른쪽 1 + 5 = 6 g.':'왼쪽 7 + 1 = 8 g, 오른쪽 3 + 5 = 8 g.')];
const weather=v=>[
 task('바람은 어느 쪽에서 불어올까?',photo('c22-s52-u03/coast-model','모래와 물의 온도 변화를 비교하는 모형')+
 '<p>모래와 물처럼 육지와 바다는 데워지고 식는 빠르기가 달라요. 표는 맑은 날 바닷가의 온도를 나타낸 예예요.</p>'+
 table(['때','땅 표면','바다 표면'],v?[['㉠','17℃','21℃'],['㉡','28℃','22℃']]:[['낮','30℃','22℃'],['밤','18℃','21℃']])+
 '<aside>더 따뜻한 곳 위의 공기가 올라가면 주변 공기가 그 자리로 이동해요.</aside>',
 v?'㉠과 ㉡ 중 바다에서 육지로 바람이 불기 쉬운 때를 고르세요. 두 온도를 비교해 이유를 말해 보세요.':'땅 가까이에서 바람이 어느 쪽으로 불기 쉬울까요? 화살표를 그려 보세요.\n낮　바다 (　　 ) 육지　　 밤　바다 (　　 ) 육지',
 v?'㉡. 땅이 바다보다 6℃ 더 따뜻해요. 육지 위 공기가 올라가면 바다 쪽 공기가 육지로 이동해요.':'낮 →, 밤 ←. 낮에는 육지 위 공기가, 밤에는 바다 위 공기가 더 따뜻해져 올라가요.',1),
 task('어느 창으로 바람이 들어올까?', '<p>바닷가 도서관의 '+(v?'동쪽':'서쪽')+'에 바다가 있어요. 서로 마주 보는 두 창을 열었더니 바람이 한쪽 창으로 들어와 반대쪽 창으로 나갔어요.</p>'+
 table(['서쪽 창','동쪽 창'],[v?['책장 옆','안내대 옆']:['안내대 옆','책장 옆']])+
 '<aside>지우　“'+(v?'책장 옆':'안내대 옆')+' 창에 매단 리본이 도서관 안쪽으로 날리고 있어!”</aside>',
 '① 바람은 동쪽과 서쪽 중 어디에서 불어왔나요?\n② 앞쪽 표에서 이 바람이 불기 쉬운 때를 고르고, 까닭을 한 문장으로 쓰세요.',
 v?'① 서쪽 ② ㉠. 책장 옆은 육지 쪽이에요. 땅이 바다보다 차가울 때 육지에서 바다로 바람이 불기 쉬워요.':'① 서쪽 ② 낮. 안내대 옆은 바다 쪽이에요. 땅이 바다보다 따뜻한 낮에는 바다에서 육지로 바람이 불기 쉬워요.',3)
];
const groups={
 's31-u01':['힘과 우리 생활',balance,'2022학년도 대비 자료집 27쪽의 무게 비교'],
 's31-u04':['생물의 한살이',eggs],
 'c22-s42-u02':['생물과 환경',microbes],
 's41-u02':['물의 상태 변화',cooling,'사용자가 알려 준 교육청 복기의 증발 냉각 유형을 새 자료로 구성했습니다. 2016년 과학 자료는 증발·응결 개념을 참고했습니다.'],
 'c22-s52-u03':['날씨와 우리 생활',weather,'2022학년도 영재원 대비 자료집 65쪽 과학 6번 ⑴의 바람과 건물 유형을 바닷가 상황으로 바꿨습니다.']
};

export const catalog='<nav class="giftNav wrap"><b>영재원 기출 유형</b>'+Object.entries(groups).map(([u,[name]])=>`<a href="#/bank/gifted/${u}">${name}</a>`).join('')+'</nav>';
export function sheets(u,teacher=false,variant=false,start=1){
 if(!Object.hasOwn(groups,u))return '';
 const [name,make,ref]=groups[u];
 return make(variant).map((q,j)=>`<section class="bk-page giftSheet" data-page="${start+j}" data-question="${u}-gift-${j+1}-${+variant}">
 <div class="giftInner"><header>${name}　 /　 영재원 기출 유형 ${variant?'· 한 번 더':''}</header>
 <h2>${q.title}</h2>${q.body}<strong>${q.prompt}</strong>
 ${teacher?`<aside>${q.answer}</aside><small>${u==='c22-s52-u03'?ref:`교육청 예비 초5 복기를 바탕으로 새로 구성한 문항입니다. ${ref?ref+'도 참고했습니다.':''}`}</small>`:'<div class="giftLine"></div>'.repeat(q.n)}
 ${variant&&!teacher?`<details class="no-print"><summary>풀이 보기</summary>${q.answer}</details>`:''}
 <footer>GFIELD　·　${start+j}쪽 ${!variant?`<a class="no-print" href="#/bank/gifted/${u}/${teacher?'teacher':'student'}/${start+j}">비슷한 문제 풀기 →</a>`:''}</footer></div></section>`).join('');
}
export function wireGraphs(root){
 root.querySelectorAll('.giftInner table').forEach(table=>{
  const caption=table.createCaption();
  caption.className='giftHint no-print';
  caption.textContent='단서를 누르면 형광펜으로 표시돼요. 다시 누르면 지워져요.';
  const heads=table.tHead.rows[0].cells;
  for(const row of table.tBodies[0].rows){
   for(const cell of Array.from(row.cells)){
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='giftClue';
    btn.textContent=cell.textContent;
    btn.setAttribute('aria-label',[row.cells[0].textContent,heads[cell.cellIndex].textContent,cell.textContent].join(' '));
    btn.setAttribute('aria-pressed','false');
    btn.onclick=()=>btn.setAttribute('aria-pressed',String(btn.getAttribute('aria-pressed')==='false'));
    cell.replaceChildren(btn);
   }
  }
 });
 root.querySelectorAll('[data-temp]').forEach(b=>b.onclick=()=>{
  b.parentElement.querySelector('output').textContent=b.dataset.temp;
  for(const other of b.parentElement.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===b));
 });
}
export function attachGifted(bk,u,teacher){
 if(!Object.hasOwn(groups,u))return;
 const pages=[...bk.querySelectorAll('.bk-page')],answers=pages.find(p=>p.matches('.ed-answers'));
 const start=answers?pages.indexOf(answers)+1:pages.length+1;
 if(answers) answers.insertAdjacentHTML('beforebegin',sheets(u,teacher,false,start));
 else bk.insertAdjacentHTML('beforeend',sheets(u,teacher,false,start));
 if(answers)bk.querySelectorAll('.bk-page').forEach((p,i)=>{
  p.dataset.page=i+1;
  const number=p.querySelector('.bk-pn');if(number)number.textContent=i+1;
 });
 wireGraphs(bk);
}
export function practice(root,u,mode,page){
 if(!Object.hasOwn(groups,u))return false;
 const teacher=mode==='teacher';
 root.innerHTML=`<nav class="giftNav no-print"><a href="#/bank">문제은행</a><a href="#/${u}/lab-book/${teacher?'teacher':'student'}/${parseInt(page,10)||-1}">교재 대표 문제</a></nav><main class="giftPractice">${sheets(u,teacher,true)}</main>`;
 wireGraphs(root);scrollTo(0,0);return true;
}
