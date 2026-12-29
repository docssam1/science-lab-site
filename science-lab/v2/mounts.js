// 3D 장면·체험 실험실을 어느 화면에서나(5단계 화면·수업 화면·교재·광고 페이지) 같은 방식으로 띄운다.
import { mountRingTower } from './lab-ring-tower.js';
import { mountHumidifier } from './lab-humidifier.js';
import { mountShadow } from './lab-shadow.js';
import { mountQuake } from './lab-quake.js';
import { mountCycle } from './lab-cycle.js';
import { mountSplash } from './lab-splash.js';
import { mountHeat } from './lab-heat.js';
import { mountSun } from './lab-sun.js';
import { mountSnow } from './lab-snow.js';
import { mountBread } from './lab-bread.js';
import { mountSeaLevel } from './lab-sealevel.js';
import { mountGlitter } from './lab-glitter.js';
import { mountMaterial } from './lab-material.js';
import { mountSeawater } from './lab-seawater.js';
import { mountRuler } from './lab-ruler.js';
import { mountMoon } from './lab-moon.js';
import { mountMeadow } from './lab-meadow.js';
import { mountBubble } from './lab-bubble.js';
import { mountFreeze } from './lab-freeze.js';
import { mountHill3D } from './lab-hill3d.js';
import { mountPond3D } from './lab-pond3d.js';
import { mountVolcano3D } from './lab-volcano3d.js';
import { mountLife } from './lab-life.js';
import { mountForce } from './lab-force.js';
import { mountAnimal } from './lab-animal.js';
import {mountInquiry} from './lab-inquiry.js';
import { mountPlant } from './lab-plant.js';
import { mountMagStick } from './lab-mag-stick.js';
import { mountMagClips } from './lab-mag-clips.js';
import { mountMagPush } from './lab-mag-push.js';
import { mountMagCompass } from './lab-mag-compass.js';
import { mountCrater } from './lab-crater.js';
import { mountMoonPhase } from './lab-moonphase.js';
import { mountPlanets } from './lab-planets.js';
import { mountFoodWeb } from './lab-foodweb.js';
import { mountNutrient } from './lab-nutrient.js';
import { mountRiver } from './lab-river.js';
import { mountGasWeigh } from './lab-gas-weigh.js';
import { mountGasSyringe } from './lab-gas-syringe.js';
import { mountGasOxygen } from './lab-gas-oxygen.js';
import { mountGasIncense } from './lab-gas-incense.js';
import { mountSeaRise } from './lab-sea-rise.js';
import { mountLowCarbon } from './lab-low-carbon.js';
import { mountPushCart } from './lab-s311-cart.js';
import { mountLevelBoard } from './lab-s311-level.js';
import { mountBeadScale } from './lab-s311-beads.js';
import { mountRampPull } from './lab-s311-ramp.js';
import { mountAnimalSort } from './lab-s311-sort.js';
import { mountAnimalHome } from './lab-s311-home.js';
import { mountVeinRub } from './lab-vein-rub.js';
import { mountLeafSort } from './lab-leaf-sort.js';
import { mountPetiole } from './lab-petiole.js';
import { mountPondPlant } from './lab-pond-plant.js';
import { mountCabbageButterfly } from './lab-cabbage-butterfly.js';
import { mountGerm } from './lab-germ.js';
import { mountBeanGrow } from './lab-bean-grow.js';
import { mountDrumHit } from './lab-drum-hit.js';
import { mountRulerPitch } from './lab-ruler-pitch.js';
import { mountDeskEar } from './lab-desk-ear.js';
import { mountStringPhone } from './lab-string-phone.js';
import { mountGlitterShake } from './lab-glitter-shake.js';
import { mountHandWash } from './lab-hand-wash.js';
import { mountCoughCover } from './lab-cough-cover.js';
import { mountMatFloat } from './lab-s321-float.js';
import { mountMatBend } from './lab-s321-bend.js';
import { mountStateShape } from './lab-s321-shape.js';
import { mountStateAir } from './lab-s321-air.js';
import { mountEarthMap } from './lab-s321-map.js';
import { mountSeaEvap } from './lab-s321-evap.js';
import { mountSeaTide } from './lab-s321-tide.js';
import { mountDissolveWeigh } from './lab-s513-weigh.js';
import { mountSpoonLimit } from './lab-s513-spoons.js';
import { mountSugarShade } from './lab-s513-shade.js';
import { mountQuailFloat } from './lab-s513-egg.js';
import { mountArmBag } from './lab-s514-arm.js';
import { mountFoodPath } from './lab-s514-food.js';
import { mountLungBottle } from './lab-s514-lung.js';
import { mountHeartPump } from './lab-s514-heart.js';
import { mountStrataPour } from './lab-strata-pour.js';
import { mountRockLens } from './lab-rock-lens.js';
import { mountFossilMold } from './lab-fossil-mold.js';
import { mountFossilEnv } from './lab-fossil-env.js';
import { mountLightHoles } from './lab-light-holes.js';
import { mountLightMirror } from './lab-light-mirror.js';
import { mountLightWater } from './lab-light-water.js';
import { mountLightLens } from './lab-light-lens.js';
import { mountDewCup } from './lab-dew-cup.js';
import { mountBottleFog } from './lab-bottle-fog.js';
import { mountSandWater } from './lab-sand-water.js';
import { mountSeaBreeze } from './lab-sea-breeze.js';
import { mountGoStones } from './lab-go-stones.js';
import { mountPetSort } from './lab-pet-sort.js';
import { mountIceHouse } from './lab-ice-house.js';
import { mountPowerVillage } from './lab-power-village.js';
import { mountGrainSieve } from './lab-s521-sieve.js';
import { mountOilFunnel } from './lab-s521-funnel.js';
import { mountSaltFilter } from './lab-s521-filter.js';
import { mountSaltDry } from './lab-s521-dry.js';
import { mountTwoBeakers } from './lab-s522-beakers.js';
import { mountHandTemp } from './lab-s522-hand.js';
import { mountPlateRace } from './lab-s522-plates.js';
import { mountDyeFlow } from './lab-s522-dye.js';
import { mountS611Litmus } from './lab-s611-litmus.js';
import { mountS611Redcab } from './lab-s611-redcab.js';
import { mountS611Tweezer } from './lab-s611-tweezer.js';
import { mountS611Neutral } from './lab-s611-neutral.js';
import { mountS612Moved } from './lab-s612-moved.js';
import { mountS612Race } from './lab-s612-race.js';
import { mountS612Car } from './lab-s612-car.js';
import { mountS612Brake } from './lab-s612-brake.js';
import { mountOnionScope } from './lab-onion-scope.js';
import { mountStemDye } from './lab-stem-dye.js';
import { mountLeafStarch } from './lab-leaf-starch.js';
import { mountLeafBag } from './lab-leaf-bag.js';
import { mountSunPath } from './lab-sun-path.js';
import { mountChairSpin } from './lab-chair-spin.js';
import { mountSeasonSky } from './lab-season-sky.js';
import { mountSunGauge } from './lab-sun-gauge.js';
import { mountSunDay } from './lab-sun-day.js';
import { mountLightAngle } from './lab-light-angle.js';
import { mountGlobeTilt } from './lab-globe-tilt.js';
import { mountCandleJars } from './lab-candle-jars.js';
import { mountMatchHeat } from './lab-match-heat.js';
import { mountCandleProducts } from './lab-candle-products.js';
import { mountCandleWeigh } from './lab-candle-weigh.js';
import { mountBulbWire } from './lab-s623-bulb-wire.js';
import { mountConductor } from './lab-s623-conductor.js';
import { mountBattParts } from './lab-s623-batt-parts.js';
import { mountEmagClips } from './lab-s623-emag-clips.js';
import { mountEmagPoles } from './lab-s623-emag-poles.js';
import { mountDoughTemp } from './lab-s623-dough-temp.js';
export const LABS = { sealevel: mountSeaLevel, glitter: mountGlitter, material: mountMaterial, seawater: mountSeawater, ruler: mountRuler, moon: mountMoon, meadow: mountMeadow, inquiry: mountInquiry, plant: mountPlant, animal: mountAnimal, force: mountForce, life: mountLife, 'ring-tower': mountRingTower, freeze: mountFreeze, hill: mountHill3D, pond: mountPond3D, volcano: mountVolcano3D, humidifier: mountHumidifier, shadow: mountShadow, quake: mountQuake, cycle: mountCycle, splash: mountSplash, heat: mountHeat, sun: mountSun, snow: mountSnow, bread: mountBread, bubble: mountBubble, 'mag-stick': mountMagStick, 'mag-clips': mountMagClips, 'mag-push': mountMagPush, 'mag-compass': mountMagCompass, crater: mountCrater, moonphase: mountMoonPhase, planets: mountPlanets, foodweb: mountFoodWeb, nutrient: mountNutrient, river: mountRiver, 'gas-weigh': mountGasWeigh, 'gas-syringe': mountGasSyringe, 'gas-oxygen': mountGasOxygen, 'gas-incense': mountGasIncense, 'sea-rise': mountSeaRise, 'low-carbon': mountLowCarbon, 'push-cart': mountPushCart, 'level-board': mountLevelBoard, 'bead-scale': mountBeadScale, 'ramp-pull': mountRampPull, 'animal-sort': mountAnimalSort, 'animal-home': mountAnimalHome, veinrub: mountVeinRub, leafsort: mountLeafSort, petiole: mountPetiole, pondplant: mountPondPlant, cabbage: mountCabbageButterfly, germ: mountGerm, beangrow: mountBeanGrow, 'drum-hit': mountDrumHit, 'ruler-pitch': mountRulerPitch, 'desk-ear': mountDeskEar, 'string-phone': mountStringPhone, 'glitter-shake': mountGlitterShake, 'hand-wash': mountHandWash, 'cough-cover': mountCoughCover, 'mat-float': mountMatFloat, 'mat-bend': mountMatBend, 'state-shape': mountStateShape, 'state-air': mountStateAir, 'earth-map': mountEarthMap, 'sea-evap': mountSeaEvap, 'sea-tide': mountSeaTide, 'dissolve-weigh': mountDissolveWeigh, 'spoon-limit': mountSpoonLimit, 'sugar-shade': mountSugarShade, 'quail-float': mountQuailFloat, 'arm-bag': mountArmBag, 'food-path': mountFoodPath, 'lung-bottle': mountLungBottle, 'heart-pump': mountHeartPump, 'strata-pour': mountStrataPour, 'rock-lens': mountRockLens, 'fossil-mold': mountFossilMold, 'fossil-env': mountFossilEnv, 'light-holes': mountLightHoles, 'light-mirror': mountLightMirror, 'light-water': mountLightWater, 'light-lens': mountLightLens, 'dew-cup': mountDewCup, 'bottle-fog': mountBottleFog, 'sand-water': mountSandWater, 'sea-breeze': mountSeaBreeze, 'go-stones': mountGoStones, 'pet-sort': mountPetSort, 'ice-house': mountIceHouse, 'power-village': mountPowerVillage, 'grain-sieve': mountGrainSieve, 'oil-funnel': mountOilFunnel, 'salt-filter': mountSaltFilter, 'salt-dry': mountSaltDry, 'two-beakers': mountTwoBeakers, 'hand-temp': mountHandTemp, 'plate-race': mountPlateRace, 'dye-flow': mountDyeFlow, 's611-litmus': mountS611Litmus, 's611-redcab': mountS611Redcab, 's611-tweezer': mountS611Tweezer, 's611-neutral': mountS611Neutral, 's612-moved': mountS612Moved, 's612-race': mountS612Race, 's612-car': mountS612Car, 's612-brake': mountS612Brake, 'onion-scope': mountOnionScope, 'stem-dye': mountStemDye, 'leaf-starch': mountLeafStarch, 'leaf-bag': mountLeafBag, 'sun-path': mountSunPath, 'chair-spin': mountChairSpin, 'season-sky': mountSeasonSky, 'sun-gauge': mountSunGauge, 'sun-day': mountSunDay, 'light-angle': mountLightAngle, 'globe-tilt': mountGlobeTilt, 'candle-jars': mountCandleJars, 'match-heat': mountMatchHeat, 'candle-products': mountCandleProducts, 'candle-weigh': mountCandleWeigh, 'bulb-wire': mountBulbWire, 'conductor-test': mountConductor, 'batt-parts': mountBattParts, 'emag-clips': mountEmagClips, 'emag-poles': mountEmagPoles, 'dough-temp': mountDoughTemp };
// 3D 실험실(캔버스가 있는 것)에는 「전체 화면」 단추를 붙인다. 실험실 파일은 건드리지 않고 마운트 뒤에 끼운다.
export const mountLabOf = (kind) => {
  const f = LABS[kind] || mountRingTower;
  return (el, opts) => { const r = f(el, opts); Promise.resolve(r).then(() => { if (el.isConnected && el.querySelector('.lab3d canvas')) addLandscape(el, el.querySelector('.lab3d-btns')); }, () => {}); return r; };
};

// 전체 화면 — 3D 캔버스가 화면 전체를 채우고, 설명·단추·표는 그 위에 뜬 작은 조작판(접을 수 있음)에 모인다.
// (원장 2026-09-28: "가로로 넓게가 아니라 전체 화면으로") 가로 고정은 하지 않는다 — 들고 있는 방향 그대로 꽉 찬다.
// 전체 화면 API 가 없는 기기(iPhone Safari 등)는 화면을 덮는 겹침 화면으로 대신한다.
// 캔버스는 조작판 밖(호스트 바로 아래)으로 잠깐 옮긴다 — 조작판 안에 있으면 조작판 배경 위에 그려져 가려진다.
// 닫으면 모든 요소를 원래 자리로 되돌린다(요소를 옮길 뿐이라 실험실 코드의 참조·이벤트는 그대로 산다).
export function addLandscape(host, into) {
  if (!host || !into || into.querySelector('.fl-open')) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn fl-open'; b.innerHTML = '<span class="fl-ico" aria-hidden="true">⛶</span>전체 화면';
  const x = document.createElement('button'); x.type = 'button'; x.className = 'btn fl-close'; x.textContent = '✕ 닫기';
  const fold = document.createElement('button'); fold.type = 'button'; fold.className = 'fl-fold'; fold.setAttribute('aria-expanded', 'true');
  into.appendChild(b); host.append(x);
  let on = false, panel = null, canvasMark = null, canvas = null;
  const setFold = (open) => { panel?.classList.toggle('min', !open); fold.setAttribute('aria-expanded', String(open)); fold.textContent = open ? '조작판 접기 ▾' : '조작판 펴기 ▴'; };
  fold.onclick = () => setFold(panel?.classList.contains('min'));
  const exit = () => {
    if (!on) return; on = false;
    if (panel) { for (const n of [...panel.childNodes]) if (n !== fold) host.insertBefore(n, x); panel.remove(); panel = null; }
    if (canvas && canvasMark?.parentNode) { canvasMark.parentNode.insertBefore(canvas, canvasMark); canvasMark.remove(); canvas.dispatchEvent(new Event('stage:moved')); }
    canvas = canvasMark = null;
    host.classList.remove('full-land'); document.documentElement.classList.remove('fl-lock');
    if (document.fullscreenElement === host) document.exitFullscreen?.().catch(() => {});
    b.focus({ preventScroll: true });
  };
  const enter = async () => {
    if (on) return; on = true;
    canvas = host.querySelector('canvas');
    if (canvas) { canvasMark = document.createComment('fl-canvas'); canvas.parentNode.insertBefore(canvasMark, canvas); host.prepend(canvas); canvas.dispatchEvent(new Event('stage:moved')); }   // 엔진이 보임 여부·화면 맞춤을 새로 잡게
    panel = document.createElement('div'); panel.className = 'fl-panel'; panel.append(fold);
    for (const n of [...host.childNodes]) if (n !== canvas && n !== x && n !== panel) panel.appendChild(n);
    host.append(panel); setFold(true);
    host.classList.add('full-land'); document.documentElement.classList.add('fl-lock'); x.focus({ preventScroll: true });
    try { if (host.requestFullscreen) await host.requestFullscreen({ navigationUI: 'hide' }); } catch (_) {}
  };
  b.onclick = enter; x.onclick = exit;
  document.addEventListener('fullscreenchange', () => { if (on && !document.fullscreenElement) exit(); });
  host.addEventListener('keydown', (e) => { if (e.key === 'Escape') exit(); });
}
const REDUCED = matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// 조작 안내는 기기에 맞게: 마우스면 Ctrl+휠, 손가락이면 두 손가락
const HINT3D = matchMedia?.('(pointer: fine)').matches ? '끌어서 돌리기 · Ctrl+휠 확대 · 두 번 클릭하면 처음 시점' : '옆으로 끌어 돌리기 · 두 손가락으로 확대';

// 3D (기존 engine.js 재사용)
// preview: true → 답이 나오기 전(장면의 revealAt)까지만, 숫자 → 그 단계 수만큼(광고 페이지). 끝나면 질문으로 멈춘다.
// from: 'reveal' → 답이 나오는 단계부터(가설·실험 뒤 「3D로 확인하기」).
export async function mount3D(el, sceneName, { autoplay, preview = false, from = null, onDone } = {}) {
  el.innerHTML = `<div class="stage3d"><div class="stage3d-view"><canvas aria-label="3D 실험 장면. 끌어서 돌려 볼 수 있어요."></canvas><span class="stage3d-hint">${HINT3D}</span></div><p class="cap"><b class="stage3d-step">1/1</b><span>장면을 준비하고 있어요…</span></p>
    <div class="ctl"><button class="btn primary" data-a="play">재생</button><button class="btn" data-a="prev">이전</button><button class="btn" data-a="next">다음</button></div></div>`;
  try {
    const [{ Stage, Player, watchDetached }, mod] = await Promise.all([import('../engine.js'), import(`../scenes/${sceneName}.js`)]);
    if (!el.isConnected) return;
    const stage = new Stage(el.querySelector('canvas')), player = new Player(stage);
    addLandscape(el.querySelector('.stage3d'), el.querySelector('.ctl'));   // 장면이 무거워도 단추는 먼저
    const $cap = el.querySelector('.cap span'), $step = el.querySelector('.stage3d-step'), $play = el.querySelector('[data-a=play]');
    let fired = false;   // 끝까지 재생되면 한 번 알린다(스스로 공부하기의 자동 넘김)
    player.onChange = () => { $cap.textContent = player.beats[player.index]?.text || ''; $step.textContent = `${player.index + 1}/${player.beats.length}`; $play.textContent = player.playing ? '멈춤' : '재생';
      if (player.done && !fired && onDone) { fired = true; onDone(); } };
    await player.load(mod.default);
    const reveal = mod.default.revealAt ?? 3;
    if (preview) { player.beats = player.beats.slice(0, typeof preview === 'number' ? preview : reveal); player.speed = 1.15; }
    if (preview === true) {   // 미리 보기가 끝나면 답 대신 질문을 남긴다
      const base = player.onChange;
      player.onChange = () => { base(); if (player.done) $cap.textContent = '여기까지! 어떻게 될지는 먼저 예상하고, 실험한 뒤에 확인해요.'; };
    }
    if (from === 'reveal' && reveal < player.beats.length) player.goto(reveal, false);
    player.onChange();
    el.querySelector('[data-a=play]').onclick = () => player.toggle();
    el.querySelector('[data-a=prev]').onclick = () => player.prev();
    el.querySelector('[data-a=next]').onclick = () => player.next();
    if (autoplay && !REDUCED) player.play();
    watchDetached(el, () => { player.stop(); stage.dispose(); document.documentElement.classList.remove('fl-lock'); });
  } catch (e) {
    el.querySelector('.cap').textContent = '이 기기에서는 3D를 보여 줄 수 없어요. 가상 실험실로 해 봐요.';
  }
}
