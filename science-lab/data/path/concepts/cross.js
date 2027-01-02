// 줄기 사이를 잇는 길. [앞, 뒤, 갈래, 까닭] — 줄기 파일의 EDGES와 같은 꼴이다.
// 양 끝 줄기가 모두 읽혔을 때만 path/concepts.js가 넣는다. 까닭은 교재 원고의 내용에서만 쓴다.
export const EDGES = [
  // 물리 → 화학
  ['phy.force.meaning', 'chem.gas.pressure', 'use', '압력은 힘을 힘이 작용하는 넓이로 나눈 값이다'],
  ['phy.balance.weigh', 'chem.gas.weight', 'use', '저울로 무게를 재어 기체에도 무게가 있음을 안다'],
  ['phy.force.buoyancy', 'chem.prop.float', 'use', '뜨고 가라앉는 까닭을 부력과 밀도로 설명한다'],
  ['phy.heat.temp', 'chem.change.curve', 'use', '온도 변화를 재어 가열 곡선을 그린다'],
  ['phy.heat.particle', 'chem.gas.charles', 'need', '온도가 오르면 입자가 빨라져 부피가 는다'],
  ['phy.circuit.light', 'chem.atom.ionmove', 'use', '회로에 용액을 이어 전류가 흐르는지 본다'],
  ['phy.circuit.conductor', 'chem.prop.conduct', 'deepen', '전기가 통하는 정도를 물질의 특성으로 다룬다'],
  ['chem.prop.semi', 'phy.modern.pn', 'use', '불순물을 넣은 반도체 두 가지를 붙여 다이오드를 만든다'],
  ['phy.static.field', 'chem.bond.property', 'use', '전기장 속에서 극성 분자가 한쪽으로 끌린다'],
  // 화학 → 물리
  ['chem.atom.atom', 'phy.static.rub', 'need', '전자가 옮겨 가서 물체가 전기를 띤다'],
  ['phy.heat.particle', 'chem.state.diffuse', 'use', '온도가 높을수록 입자가 빨리 움직여 확산이 빠르다'],
  // 물리 · 화학 → 지구과학
  ['phy.heat.radiate', 'earth.climate.balance', 'need', '지구는 복사로 에너지를 받고 내보낸다'],
  ['phy.heat.convect', 'earth.weather.wind', 'use', '데워진 공기가 오르내려 해륙풍이 분다'],
  ['phy.heat.convect', 'earth.plate.layers', 'use', '맨틀의 대류가 판을 움직인다'],
  ['phy.matter.climate', 'earth.sea.climate', 'use', '물의 비열이 커서 바닷가의 기온 변화가 작다'],
  ['phy.force.gravity', 'earth.solar.formation', 'use', '성운이 중력으로 뭉쳐 태양계가 된다'],
  ['earth.star.spectrum', 'phy.modern.level', 'deepen', '선의 자리가 원소마다 다른 까닭을 에너지 준위로 설명한다'],
  ['chem.change.condense', 'earth.weather.dew', 'need', '이슬과 안개는 수증기가 응결한 것이다'],
  ['chem.change.evap', 'earth.weather.humid', 'use', '물이 증발해 공기 속 수증기가 된다'],
  ['chem.gas.boyle', 'earth.weather.cloud', 'use', '공기가 올라가 압력이 낮아지면 부피가 커진다'],
  ['chem.prop.density', 'earth.sea.density', 'need', '밀도가 다른 바닷물이 위아래로 나뉜다'],
  ['chem.atom.proton', 'earth.cosmos.elements', 'use', '양성자의 수가 달라지며 새 원소가 만들어진다'],
  // 물리 · 화학 · 지구과학 → 생명과학
  ['chem.state.diffuse', 'bio.circ.gas', 'need', '기체는 농도가 높은 쪽에서 낮은 쪽으로 확산한다'],
  ['chem.gas.boyle', 'bio.circ.mech', 'use', '가슴 속 부피가 커지면 압력이 낮아져 공기가 들어온다'],
  ['chem.solution.strength', 'bio.cell.osmosis', 'need', '용액의 진하기가 달라 물이 옮겨 간다'],
  ['chem.atom.ion', 'bio.nerve.potential', 'need', '이온이 막을 드나들며 막전위가 바뀐다'],
  ['chem.acid.indicator', 'bio.photo.matter', 'use', '지시약의 색으로 이산화 탄소의 드나듦을 안다'],
  ['chem.acid.indicator', 'bio.food.enzyme', 'use', '효소의 작용은 산성인지 염기성인지에 따라 달라진다'],
  ['phy.light.lens', 'bio.nerve.adjust', 'use', '수정체가 볼록 렌즈처럼 빛을 모은다'],
  ['phy.wave.vibrate', 'bio.nerve.ear', 'use', '소리의 떨림이 고막을 떨게 한다'],
  ['phy.use.flow', 'bio.eco.energy', 'use', '에너지가 꼴을 바꾸며 생태계를 흐른다'],
  ['earth.history.fossil', 'bio.evo.proof', 'use', '화석이 생물이 변해 온 증거가 된다'],
  // 과학과 사회와 오가는 길
  ['soc.safety.impact', 'phy.law.impulse', 'deepen', '충돌 시간과 힘의 관계를 충격량으로 셈한다'],
  ['soc.safety.device', 'phy.law.cushion', 'deepen', '안전 장치의 원리를 충격량으로 다시 따진다'],
  ['phy.heat.insulate', 'soc.resource.insulate', 'use', '단열로 집에서 새는 열을 줄인다'],
  ['soc.resource.renew', 'phy.use.renew', 'deepen', '재생에너지를 발전 방식과 효율로 다시 다룬다'],
  ['soc.resource.efficient', 'phy.use.efficiency', 'deepen', '아껴 쓰기를 에너지 효율로 셈한다'],
  ['soc.climate.cause', 'earth.climate.greenhouse', 'deepen', '온실가스가 기온을 올리는 까닭을 복사 평형으로 따진다'],
];
