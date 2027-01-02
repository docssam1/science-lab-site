// 원문 문항의 주어진 자료(givens)를 정하는 규칙. 문제은행 생성 도구(scripts/bank-science-lib.mjs, 다른 저장소)의 sourceGivensFor와 같은 내용이다.
// 그 도구가 이 저장소에는 없어서 검사에 필요한 이 함수만 여기에 둔다. 규칙을 바꾸면 두 곳을 함께 고친다.
export function sourceGivensFor(o, cfg) {
  const key = `${o.set}-${o.no}`;
  if (Object.hasOwn(cfg.sourceGivensOverrides || {}, key)) return cfg.sourceGivensOverrides[key];
  const context = cfg.sourceBooks && o.provenance?.context;
  if (!context) return o.givens ?? null;
  const { 지문, ...rest } = o.givens || {};
  return { 지문: [context, 지문].filter(Boolean).join('\n'), ...rest };
}
