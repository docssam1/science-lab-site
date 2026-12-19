import {prepareEditorialQuestions,paginateEditorialAnswers} from './editorial-order.js?v=3';
import { chapter as source } from './s31-u02.book.js';
const T=text=>({type:'text',text}), H=text=>({type:'heading',text}), L=items=>({type:'list',items});
const Photo=(file,alt,caption='')=>({type:'photo',src:'../assets/bank/s31-u02/'+file,alt,caption});
const BookPhoto=(file,alt,caption,name,url)=>({type:'photo',src:'../assets/book/s31-u02-'+file+'-photo.jpg',alt,caption,credit:{name,url}});
const Q=(...ids)=>({type:'questions',ids}), Table=(heads,rows)=>({type:'table',heads,rows});
const Dialogue=lines=>({type:'dialogue',lines});
const Note=(title,text)=>({title,text}), P=(section,title,blocks,rail,lead='',kind='learn')=>({section,title,blocks,rail,lead,kind});
const woodpecker=BookPhoto('woodpecker','나무줄기에 발을 붙이고 부리에 먹이를 문 딱따구리','딱따구리의 발이 닿은 곳과 부리의 모양을 살펴봐요.','Hobbyfotowiki, Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Dendrocopos_major_(feeding).jpg');
const mallard=BookPhoto('mallard','땅 위를 걷는 청둥오리','청둥오리는 물갈퀴가 있는 발로 물을 밀어요.','David23x, Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Walking_duck.jpg');
const questions=[
{id:'animal-ed-q9',no:9,form:'choice',topic:'관찰과 추리',prompt:'나무줄기에 붙어 있는 딱따구리 사진에서 짐작할 수 있는 것은 무엇인가요?',choices:['발톱으로 나무를 잡고 있어요.','나무속 벌레를 실제로 먹고 있어요.','나무를 쪼는 소리가 들려요.','딱따구리가 나무 안에 살아요.'],answer:'① 발톱으로 나무를 잡고 있어요.',explanation:'사진에서 확인되는 자세와 발의 위치를 근거로 골라요. 사진에 없는 행동이나 소리는 알 수 없어요.',misconception:'사진에 보이지 않는 행동까지 사실처럼 말해요.',criteria:'①을 고르면 인정해요.'},
{id:'animal-ed-q10',no:10,form:'choice',topic:'특징을 생활에 쓰기',prompt:'동물의 특징을 물건의 쓰임에 연결한 생각은 무엇인가요?',given:['서연: 수달의 물갈퀴처럼 손가락 사이가 이어진 장갑','도윤: 장갑에 수달 그림을 그려 넣기'],choices:['서연','도윤','두 생각 모두 물을 밀기 쉽게 해요.','두 생각 모두 동물의 이름만 바꾸었어요.'],answer:'① 서연',explanation:'손가락 사이를 넓게 연결한 모양은 물을 밀 때 도움이 될 수 있어요. 그림만 그린 것은 쓰임과 직접 연결되지 않아요.',misconception:'동물 무늬를 붙이는 것과 동물의 특징을 쓰는 것을 같게 생각해요.',criteria:'① 서연을 고르면 인정해요.'},
{id:'animal-ed-q1',no:1,form:'choice',topic:'사진 관찰',prompt:'사진에서 눈으로 확인할 수 있는 것은 무엇인가요?',choices:['나무 위에 있는 수달의 몸과 꼬리','수달이 물속에서 헤엄치는 모습','수달이 먹이를 먹는 모습','물갈퀴가 움직이는 모습'],answer:'① 나무 위에 있는 수달의 몸과 꼬리',explanation:'사진에 실제로 보이는 모습만 골라요.',misconception:'사진에 나오지 않은 행동까지 본 것처럼 생각해요.',criteria:'①을 고르면 인정해요.'},
{id:'animal-ed-q2',no:2,form:'choice',topic:'분류 기준',prompt:'표의 두 모둠을 나눈 기준은 무엇인가요?',choices:['날개가 있는가?','알을 낳는가?','몸이 털로 덮였는가?','더듬이가 있는가?'],answer:'① 날개가 있는가?',explanation:'닭·참새·잠자리는 날개가 있고, 뱀·문어·고양이는 날개가 없어요.',misconception:'좋아하는 정도처럼 사람마다 달라지는 기준을 써요.',criteria:'①을 고르면 인정해요.'},
{id:'animal-ed-q3',no:3,form:'blank',topic:'분류 결과',prompt:'‘날개가 있는가?’를 기준으로 나누면 비둘기는 [ ] 모둠, 상어는 [ ] 모둠이에요.',answer:'있음, 없음',explanation:'같은 기준을 두 동물에 똑같이 적용해요.',misconception:'동물마다 다른 기준을 써요.',criteria:'있음, 없음 순으로 쓰면 인정해요.'},
{id:'animal-ed-q4',no:4,form:'choice',topic:'사는 곳과 생김새',prompt:'두더지의 넓고 힘센 앞발은 땅속 생활에 어떻게 도움이 될까요?',choices:['흙을 파고 땅속으로 움직이는 데 도움이 돼요.','물속에서 빠르게 헤엄치는 데 도움이 돼요.','높은 나무를 날아오르는 데 도움이 돼요.','꽃의 꿀을 빨아먹는 데 도움이 돼요.'],answer:'① 흙을 파고 땅속으로 움직이는 데 도움이 돼요.',explanation:'앞발의 모양과 두더지가 사는 곳을 연결해 생각해요.',misconception:'몸의 특징을 사는 곳과 연결하지 않아요.',criteria:'①을 고르면 인정해요.'},
{id:'animal-ed-q5',no:5,form:'multi',topic:'여러 동물 비교',prompt:'까치와 왜가리의 공통점을 모두 고르세요.',given:['두 동물의 사진을 살펴봐요.'],choices:['날개가 있어요.','다리가 있어요.','몸이 깃털로 덮여 있어요.','물속에서만 살아요.'],answer:'①, ②, ③',explanation:'두 새의 몸에서 공통으로 확인할 수 있는 특징을 골라요.',misconception:'사는 곳이 다르면 몸의 공통점도 없다고 생각해요.',criteria:'①, ②, ③을 고르면 인정해요.'},
{id:'animal-ed-q6',no:6,form:'choice',topic:'생활용품 아이디어',prompt:'물놀이할 때 손으로 물을 밀기 쉽도록 물건을 설계해요. 어떤 생각이 알맞나요?',choices:['수달의 물갈퀴처럼 손가락 사이를 넓게 연결한 물놀이 장갑','수달의 이름만 붙인 모자','동물 무늬만 그린 장식','시험하지 않았지만 효과가 있다고 단정한 설명'],answer:'① 손가락 사이를 넓게 연결한 물놀이 장갑',explanation:'동물의 특징을 물건의 어느 부분에 어떻게 쓸지 이어 생각해요.',misconception:'동물 이름이나 무늬만 빌리고 물건의 쓰임을 생각하지 않아요.',criteria:'①을 고르면 인정해요.'},
{id:'animal-ed-q7',no:7,form:'order',topic:'설계 순서',prompt:'동물 특징을 이용한 물건을 설계하는 순서를 바르게 놓아 보세요.',given:['동물의 특징을 찾아요.','그림에 이름표를 붙여 설명해요.','해결하고 싶은 불편을 골라요.'],answer:'③ → ① → ②',explanation:'먼저 불편을 고르고, 도움이 될 특징을 찾아 설계 그림으로 나타내요.',misconception:'물건 모양을 먼저 정하고 동물 특징을 나중에 붙여요.',criteria:'불편 고르기 → 특징 찾기 → 그림으로 설명하기 순이면 인정해요.'},
{id:'animal-ed-q8',no:8,form:'short',topic:'내 생각 한 줄',prompt:'오늘 살펴본 동물 중 하나를 골라, 눈에 보이는 특징을 한 가지 쓰세요.',lines:1,answer:'예: 까치는 날개가 있고 몸이 깃털로 덮여 있어요.',explanation:'사진이나 표에서 확인한 특징을 한 가지 써요.',misconception:'관찰하지 않은 행동이나 모습을 함께 써요.',criteria:'동물 이름과 확인 가능한 특징을 쓰면 인정해요.'},
{id:'animal-ed-q11',no:11,form:'choice',topic:'생김새와 생활',prompt:'청둥오리의 발가락 사이에 있는 물갈퀴는 어떤 일을 도울까요?',choices:['나무줄기에 구멍을 뚫어요.','물을 넓게 밀어 헤엄쳐요.','먹이를 잘게 씹어요.','몸을 따뜻하게 덮어요.'],answer:'② 물을 넓게 밀어 헤엄쳐요.',explanation:'발가락 사이의 물갈퀴가 물을 넓게 밀어 헤엄치는 데 도움을 줘요.',misconception:'발의 특징을 입이나 깃털의 쓰임과 혼동해요.',criteria:'②를 고르면 인정해요.'}
];
const pages=[
P('단원 열기','딱따구리는 나무에 어떻게 붙어 있을까요?',[woodpecker,T('딱따구리는 날카로운 발톱으로 나무줄기를 잡고, 단단한 꼬리깃으로 몸을 받치기도 해요.'),Dialogue([{name:'소윤',text:'딱따구리의 발은 어디에 닿아 있을까?'},{name:'준호',text:'나무줄기를 잡고 있는 것 같아.'}]),Q('animal-ed-q9')], [Note('이번 단원','동물의 생김새를 관찰하고 기준을 정해 나눠요.'),Note('함께 생각해요','몸의 생김새가 사는 곳에서 어떤 도움이 되는지 찾아봐요.')]),
P('관찰과 분류','동물의 몸에서 특징을 찾아요',[Photo('s1-q09.webp','나무 위에 있는 수달','나무 위에 앉은 수달의 몸과 꼬리'),T('동물을 관찰할 때는 몸의 모양과 몸을 덮은 것, 다리의 생김새를 살펴봐요. 같은 점과 다른 점을 기준으로 동물을 나누는 것을 분류라고 해요.'),Q('animal-ed-q1'),H('같은 기준으로 나누기'),Table(['가 모둠','나 모둠'],[['닭, 참새, 잠자리','뱀, 문어, 고양이']]),Q('animal-ed-q2','animal-ed-q3')],[Note('기억해요','분류 기준을 바꾸면 같은 동물도 다른 모둠에 들어갈 수 있어요.')]),
P('사는 곳과 생김새','두더지와 청둥오리의 발을 비교해요',[{type:'photo-pair',items:[Photo('s2-q07.webp','흙을 파는 두더지의 넓은 앞발','두더지의 넓은 앞발과 발톱'),mallard]},
  {type:'pair',items:[{title:'두더지',text:'땅속에서 살아요. 넓고 힘센 앞발과 발톱으로 흙을 파요.'},{title:'청둥오리',text:'물가에서 헤엄쳐요. 발가락 사이의 물갈퀴로 물을 밀어요.'}]},Q('animal-ed-q4','animal-ed-q11')],[Note('살펴볼 점','두 동물은 발의 모양도 다르고 발을 쓰는 모습도 달라요.')]),
P('비교','두 새의 공통점도 찾아요',[{type:'photo-pair',items:[
  BookPhoto('magpie','나무에 앉아 있는 까치','까치','Estormiz, Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Pica_pica_Oulu_20140418_01.JPG'),
  BookPhoto('heron','물가에 서 있는 왜가리','왜가리','Gary Houston, Wikimedia Commons','https://commons.wikimedia.org/wiki/File:20050417-003-ardea-cinerea.jpg')]},
  Q('animal-ed-q5'),{type:'pair',items:[{title:'까치',text:'날개와 다리가 있고 몸이 깃털로 덮여 있어요.'},{title:'왜가리',text:'날개와 긴 다리가 있고 몸이 깃털로 덮여 있어요.'}]}],[Note('더 알아보기','고래는 물에서 살지만 새끼에게 젖을 먹이는 포유류예요. 사는 곳이 같아도 몸의 특징은 다를 수 있어요.')]),
P('생활용품 아이디어','동물의 특징을 물건에 써 봐요',[T('물놀이할 때 손으로 물을 밀기 어려운 상황을 떠올려요. 수달의 물갈퀴처럼 손가락 사이를 넓게 연결한 장갑을 생각할 수 있어요.'),Q('animal-ed-q6'),{type:'field',title:'내 설계 그림',hint:'도움이 될 동물 특징이 어느 부분에 쓰이는지 화살표와 이름표로 나타내요.',draw:true},{type:'field',title:'쓰임 한 줄',hint:'어떤 불편을 어떻게 도울까요?',lines:1}],[Note('설계 기준','동물의 특징과 물건의 쓰임을 연결해요.'),Note('넉넉하게 그려요','그림 칸은 크게 쓰고 설명은 한 줄이면 돼요.')],'만들기 전 아이디어를 그림으로 보여 줘요.'),
P('단원 마무리','배운 내용을 다시 살펴봐요',[H('동물의 생활 한눈에'),Table(['배운 내용','떠올려 볼 말'],[['관찰과 분류','몸의 특징, 분류 기준'],['사는 곳과 생김새','두더지의 앞발, 청둥오리의 물갈퀴'],['생활 속 활용','동물의 특징을 이용한 물건']]),Q('animal-ed-q7','animal-ed-q10','animal-ed-q8')],[Note('친구와 나누기','설계 그림을 가리키며 어떤 동물의 특징을 어디에 썼는지 말해요.')],'떠올리기 어려운 내용은 앞쪽의 사진과 표를 다시 살펴봐요.','practice')
];
prepareEditorialQuestions(questions, ["animal-ed-q9", "animal-ed-q1", "animal-ed-q2", "animal-ed-q3", "animal-ed-q4", "animal-ed-q11", "animal-ed-q5", "animal-ed-q6", "animal-ed-q7", "animal-ed-q10", "animal-ed-q8"]);
const teacherPages=[
{section:'교사용 정답·해설',title:'관찰·분류·생활',blocks:[{type:'solutions',ids:questions.filter(q=>q.no<=4).map(q=>q.id)}],rail:[Note('수업 포인트','관찰 자료에서 확인한 특징으로 기준을 만들었는지 살펴요.'),Note('다룰 범위','생물학적 분류 체계와 적응 개념을 가르치지 않아요.')],kind:'answers'},
{section:'교사용 정답·해설',title:'비교·설계·단원 확인',blocks:[{type:'solutions',ids:questions.filter(q=>q.no>4).map(q=>q.id)}],rail:[Note('설계 살펴보기','불편, 동물의 특징, 물건의 쓰임이 연결되는지 확인해요.'),Note('열린 답','학생이 고른 동물과 아이디어가 조건에 맞으면 인정해요.')],kind:'answers'}
];
const printTeacherPages=paginateEditorialAnswers(teacherPages);
export const chapter={...source,book:'지필드 교과 연결 사고력',title:'동물의 생활',theme:'#c45f42',semester:'3-1',workbookRoute:'workbook',editorial:true,simpleEditorial:true,verticalFlow:true,pages,teacherPages:printTeacherPages,questions};
export const art={};
