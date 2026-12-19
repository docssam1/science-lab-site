// node --test science-lab/field.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { OBSERVE_SETS } from './data/observe-sets.js';
import { PARK } from './data/park-map.js';
import { fieldQuestions, fieldPhoto, spotIcon } from './field-guide.js';

const sites = PARK.spots.filter((p) => p.set);
const file = (src) => assert.ok(statSync(new URL(src, import.meta.url)).size > 0, src);

test('지도에 표시하는 장소마다 아이콘과 관찰 질문이 있다', () => {
  file(PARK.images.wide.src);
  file('./assets/park/cast.webp');
  for (const p of PARK.spots) assert.match(spotIcon(p.id), /<path /, p.id);
  for (const p of sites) {
    assert.ok(fieldQuestions[p.id]?.trim(), p.id);
    assert.ok(OBSERVE_SETS.some((s) => s.stage === 'field' && s.id === p.set), p.id);
  }
});

for (const { id, mod } of OBSERVE_SETS.filter((s) => s.stage === 'field')) {
  test(`${id}의 표본마다 관찰 장소가 한 곳이고 참고 사진이 있다`, () => {
    const specs = mod.DESCRIPTIONS || mod.SPECIMENS.map((make) => make());
    assert.equal(specs.length, mod.SPECIMENS.length);
    const covered = [];
    for (const p of sites.filter((x) => x.set === id)) {
      if (p.secs && !p.secs.includes('obs')) {
        file(fieldPhoto(p.id, specs[0]));
        assert.notEqual(fieldPhoto(p.id, specs[0]), fieldPhoto('beach', specs[0]));
        continue;
      }
      for (const i of p.obs ?? specs.keys()) {
        assert.ok(specs[i]?.hint, `${p.id} ${i}`);
        file(fieldPhoto(p.id, specs[i]));
        covered.push(i);
      }
    }
    assert.deepEqual(covered.sort((a, b) => a - b), [...specs.keys()]);
  });
}
