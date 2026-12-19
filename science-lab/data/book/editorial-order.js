// 지면에 처음 등장하는 순서로 번호를 붙이고 객관식 정답 위치를 고르게 배치한다.
export function prepareEditorialQuestions(questions, order) {
  const byId = new Map(questions.map(q => [q.id, q]));
  if (order.length !== questions.length || new Set(order).size !== order.length || order.some(id => !byId.has(id))) throw Error('교재 문항 순서를 확인해 주세요.');
  const marks = ['①','②','③','④','⑤'];
  order.forEach((id, i) => {
    const q = byId.get(id);
    q.no = i + 1;
    if (q.form !== 'choice' || !q.choices || !q.answer.startsWith('①')) return;
    const n = q.choices.length, shift = (q.no * 3 + 1) % n;
    if (!shift) return;
    q.choices = [...q.choices.slice(shift), ...q.choices.slice(0,shift)];
    const mark = marks[(n - shift) % n];
    q.answer = q.answer.replace('①', mark);
    q.criteria = q.criteria.replaceAll('①', mark);
  });
  questions.sort((a,b) => a.no - b.no);
}

export function paginateEditorialAnswers(pages, perPage=3) {
  return pages.flatMap(page=>{
    const block=page.blocks.find(b=>b.type==='solutions');
    if(!block || block.ids.length<=perPage)return [page];
    const result=[];
    for(let i=0;i<block.ids.length;i+=perPage){
      result.push({...page,title:page.title+(i?' 이어서':''),
        blocks:[{...block,ids:block.ids.slice(i,i+perPage)}]});
    }
    return result;
  });
}
