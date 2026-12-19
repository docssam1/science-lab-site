// 개념 읽기와 확인 문제를 학생용 지면으로 편집한다. 원래 수업과 문제은행은 유지한다.
import {readingEditions} from '../data/book/reading-editions.js?v=5';
import {readingExamples,sectionTitles,projects} from '../data/book/reading-examples.js?v=4';

const T=text=>({type:'text',text});
const H=text=>({type:'heading',text});
const Q=(...ids)=>({type:'questions',ids});
const P=(section,title,blocks,rail=[],kind='learn',lead='')=>({section,title,blocks,rail,kind,lead});
const N=(title,text)=>({title,text});
const marks=['①','②','③','④','⑤'];
const secondary={
 'c22-s51-u04':['../assets/activities/c22-s51-u04/heart-model-photo-v1.webp','심장 모형',3],
 'c22-s52-u02':['../assets/activities/c22-s52-u02/insulation-photo-v1.webp','보온 재료가 쓰인 가방',2],
 'c22-s52-u04':['../assets/activities/c22-s52-u04/wind.webp','바람으로 전기를 만드는 발전기',1]
};
export const isReadingEdition=id=>Object.hasOwn(readingEditions,id);

function cardQuestion(id,c,i) {
  const correct=c.choices[0];
  const shift=(i+1)%3;
  const choices=[...c.choices.slice(3-shift),...c.choices.slice(0,3-shift)];
  const key=choices.indexOf(correct);
  const blank=i%2===1;
  return {
    id:`${id}-read-${i+1}`,no:i+1,topic:c.title,form:blank?'blank':'choice',
    prompt:blank?c.question+' 보기에서 골라 쓰세요.':c.question,
    ...(blank?{given:[`보기  ${choices.join('  /  ')}`],parts:['답 [ ]'],answer:correct}:
      {choices,key,answer:`${marks[key]} ${correct}`}),
    explanation:c.text,
    misconception:`‘${c.title}’에서 살펴본 내용을 문제의 상황과 연결해요.`,
    criteria:blank?'보기의 말과 뜻이 같은 답을 인정해요.':'자료와 설명에 맞는 보기를 골랐는지 확인해요.'
  };
}
export function makeReadingEdition(original) {
  const id=original?.unit, data=readingEditions[id];
  if(!data)return null;
  const [,year,term,no]=id.match(/s(\d)(\d)-u(\d+)/)||[];
  if(!year)throw Error('단원 번호를 확인해요.');
  const cards=data.cards, example=readingExamples[id];
  const questions=cards.map((c,i)=>cardQuestion(id,c,i));
  const match={id:`${id}-read-match`,no:questions.length+1,topic:'개념 연결',form:'match',prompt:'두 개념에 맞는 설명을 이어 보세요.',
    given:[cards[0].title,cards[2].title],choices:[cards[2].text.split('. ')[0]+'.',cards[0].text.split('. ')[0]+'.'],
    answer:'㉠-②, ㉡-①',explanation:`‘${cards[0].title}’과 ‘${cards[2].title}’에서 살펴본 내용을 각각 연결해요.`,
    misconception:'두 개념에 쓰인 말을 서로 바꾸어 연결하지 않았는지 확인해요.',
    criteria:'두 짝이 모두 맞는지 확인해요.'
  };
  // 같은 답이 두 번 나오는 경우에는 연결 문제를 싣지 않는다.
  const useMatch=match.choices[0]!==match.choices[1];
  if(useMatch){match.given=[`㉠ ${match.given[0]}`,`㉡ ${match.given[1]}`];questions.push(match);}
  const order={id:`${id}-read-order`,no:questions.length+1,topic:data.activity,form:'order',
    prompt:'활동할 차례대로 기호를 쓰세요.',given:[data.steps[2],data.steps[0],data.steps[1]],
    answer:'② → ③ → ①',explanation:data.steps.join(' → '),
    misconception:'관찰하거나 준비하기 전에 필요한 재료와 순서를 살펴요.',
    criteria:'세 단계의 순서가 맞는지 확인해요.'};
  questions.push(order);
  const answerIndex=[...id].reduce((n,c)=>n+c.charCodeAt(0),0)%3;
  const applyChoices=[...example.choices.slice(1)];
  applyChoices.splice(answerIndex,0,example.choices[0]);
  const challenge={id:`${id}-read-apply`,no:questions.length+1,topic:'새 상황에 적용하기',
    form:'choice',prompt:example.apply,choices:applyChoices,
    key:answerIndex,answer:`${marks[answerIndex]} ${example.choices[0]}`,explanation:example.answer,
    misconception:'문제에서 주어진 조건과 보기의 내용을 함께 살펴요.',
    criteria:'문제의 상황에 맞는 보기를 골랐는지 확인해요.'};
  questions.push(challenge);
  const opener=[
    ...(data.hero?[{type:'photo',src:data.hero,alt:data.alt,caption:data.alt}]:
      [{type:'pair',items:cards.slice(0,2).map(c=>({title:c.title,text:c.text}))}]),
    T(data.hero?cards[0].text:cards[2].text)
  ];
  const pages=[P('생각 열기',data.hook,opener,[
    {title:'이번에 배울 내용',items:cards.map(c=>c.title)},N('더 알아보기',data.more)
  ],'intro')];
  for(let i=0;i<cards.length;i+=2) {
    const blocks=[];
    for(let j=i;j<Math.min(i+2,cards.length);j++){
      blocks.push(H(cards[j].title),T(cards[j].text));
      if(secondary[id]?.[2]===j){
        const [src,alt]=secondary[id];
        blocks.push({type:'photo',src,alt,caption:alt});
      }
      blocks.push(Q(questions[j].id));
    }
    pages.push(P('개념 익히기',sectionTitles[id]?.[Math.floor(i/2)]||cards[i].title,blocks,[
      {title:'눈여겨볼 말',items:cards.slice(i,i+2).map(c=>c.title)}
    ]));
  }
  const project=projects[id];
  const activityBlocks=project?[
    {type:'list',ordered:true,items:project.steps},
    {type:'field',title:project.prompt,hint:'말이나 짧은 그림으로 나타내요.',lines:2}
  ]:[{type:'sequence',items:data.steps}];
  if(useMatch)activityBlocks.push(Q(match.id));
  activityBlocks.push(Q(order.id));
  pages.push(P('직접 해 보기',project?.title||data.activity,activityBlocks,[
    ...(project?[N('준비물',project.materials),N('함께 지켜요',project.tip)]:[]),
    N('활동 순서',data.activity)
  ],'activity'));
  pages.push(P('예제와 적용','예제로 알아보고 써 봐요',[
    {type:'example',question:example.question,steps:example.steps,answer:example.answer},
    H('새로운 상황에 써 봐요'),Q(challenge.id),T('고른 까닭을 친구에게 짧게 말해요.')
  ],[N('생각의 순서','주어진 상황을 살펴보고, 배운 개념과 연결해요.'),N('더 알아보기',data.more)],'review'));
  const teacherPages=[];
  for(let i=0;i<questions.length;i+=3){
    teacherPages.push(P('교사용 해설','정답과 풀이',[{type:'solutions',ids:questions.slice(i,i+3).map(q=>q.id)}],
      [N('지도할 때','학생이 선택한 까닭을 말로 확인해요. 같은 뜻의 답도 살펴요.')],'answers'));
  }
  const chapter={...original,unit:id,title:data.title,book:'지필드 교과 연결 사고력',
    semester:`${year}-${term}`,no:Number(no),theme:'#526f5c',
    editorial:true,readingEdition:true,simpleEditorial:true,verticalFlow:true,workbookRoute:'workbook',
    pages,questions,teacherPages};
  return {chapter,art:{}};
}
