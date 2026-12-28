// 6-1 「물체의 운동」 01 — 운동하는 물체는 무엇이 같을까요?
// 1초 뒤 모습을 본 뒤 위치가 바뀐 것을 눌러 고르고, 눈금으로 처음 위치와 나중 위치를 읽는다.
import { openKit, chip, ring, tapper, spots, onActs, proxy, shadows } from './lab-s611-kit.js';
import { autoRun } from './auto-run.js';

const M = 0.32, X = (m) => (m - 11) * M;
const OBJ = [
  { k: 'car', name: '자동차', from: 2, to: 7, z: 1.7, h: 1.0, move: true },
  { k: 'bike', name: '자전거', from: 9, to: 13, z: 0.3, h: 2.05, move: true },
  { k: 'kid', name: '걷는 아이', from: 18, to: 19, z: -1.25, h: 1.9, move: true },
  { k: 'tree', name: '나무', from: 4, to: 4, z: -3.0, h: 2.0, move: false },
  { k: 'house', name: '집', from: 21.5, to: 21.5, z: -2.9, h: 1.45, move: false },
];
const ORDER = ['car', 'bike', 'kid', 'tree', 'house'];

export async function mountS612Moved(el, opts = {}) {
  const lab = await openKit(el, {
    name: 's612-moved', aria: '눈금이 있는 길에 자동차, 자전거, 걷는 아이, 나무, 집이 있어요. 1초 뒤에 위치가 바뀐 것을 눌러요.',
    steps: ['1초 보내기', '바뀐 것 누르기', '확인하기'],
    cells: [['t', '시각']],
    buttons: '<button type="button" class="btn primary big" data-act="go">1초 뒤 보기</button><button type="button" class="btn" data-act="back" hidden>처음 모습 보기</button><button type="button" class="btn" data-act="check" hidden>다 골랐어요, 확인</button><button type="button" class="btn" data-act="reset">처음부터</button>',
    head: ['물체', '처음 위치', '1초 뒤 위치', '운동'],
  });
  if (!lab) return {};
  const { THREE, P, KIT, stage, read, tip, table, step, hint } = lab;
  const [L, U2, S4] = await Promise.all([import('../tools/textbook-3d/parts-land.js'), import('../tools/textbook-3d/parts-s61-u02.js'), import('../tools/textbook-3d/parts-s42-u04.js')]);
  const root = stage.root;
  stage.setView({ theta: 0, phi: 0.88, frame: [[-3.75, 0, -3.2], [3.75, 2.2, 3.9]] });
  P.box(root, 8.2, 0.1, 8.0, P.matte(0x9fc27a, { roughness: 0.9 }), 0, -0.08, 0.2, 0.04).userData.noFrame = true;
  P.box(root, 8.1, 0.04, 3.1, P.matte(0x8b8d90), 0, 0, 1.3, 0.01);
  for (let i = -8; i <= 8; i++) P.box(root, 0.3, 0.012, 0.06, P.matte(0xf6f4ee), i * 0.48, 0.028, 1.35, 0.004);
  P.box(root, 8.1, 0.05, 1.0, P.matte(0xe8ddc4), 0, 0.005, -0.75 - 0.5, 0.01);

  // 0 m에서 22 m까지 눈금판
  const rc = document.createElement('canvas'); rc.width = 1280; rc.height = 110;
  const rg = rc.getContext('2d');
  const drawRuler = () => {
    rg.fillStyle = '#fffaf0'; rg.fillRect(0, 0, 1280, 110); rg.fillStyle = '#1b2340'; rg.textAlign = 'center'; rg.font = '800 46px Pretendard, sans-serif';
    for (let m = 0; m <= 22; m++) { const x = 40 + m * (1200 / 22); rg.fillRect(x - 2, 0, m % 2 ? 4 : 6, m % 2 ? 20 : 36); if (m % 2 === 0) rg.fillText(String(m), x, 92); }
    rg.font = '700 34px Pretendard, sans-serif'; rg.fillText('m', 1260, 34);
  };
  drawRuler();
  const rt = new THREE.CanvasTexture(rc); rt.colorSpace = THREE.SRGBColorSpace; rt.anisotropy = 8;
  const ruler = new THREE.Mesh(new THREE.PlaneGeometry(7.45, 0.72), new THREE.MeshBasicMaterial({ map: rt, toneMapped: false }));
  ruler.rotation.x = -0.75; ruler.position.set(0, 0.28, 3.55); ruler.position.x = X(11); ruler.userData.noShadow = true; root.add(ruler);
  document.fonts?.load('800 46px Pretendard', '0').then(() => { drawRuler(); rt.needsUpdate = true; }).catch(() => {});

  const things = OBJ.map((o) => {
    const g = P.grp(root, X(o.from), 0, o.z);
    if (o.k === 'car') S4.car(g, 0, 0.02, 0, 0.58, { color: 0xc8453a });
    if (o.k === 'bike') { const r = U2.rider(g, 0, 0); r.scale.setScalar(0.74); }
    if (o.k === 'kid') { const w = U2.walker(g, 0, 0); w.scale.setScalar(0.74); }
    if (o.k === 'tree') L.tree(g, 0, 0, 0, 1.25);
    if (o.k === 'house') L.house(g, 0, 0, 0, 1.3);
    shadows(g);
    const grab = proxy(THREE, g, o.k === 'bike' || o.k === 'car' ? 1.6 : 0.9, o.h + 0.2, 1.0, 0, o.h / 2, 0);
    const mark = ring(lab, root, o.k === 'car' || o.k === 'bike' ? 0.82 : 0.56, X(o.from), 0.07, o.z, 0x243184);
    const tag = KIT.label(o.name, { size: 0.27 }); tag.position.set(o.k === 'kid' || o.k === 'tree' ? -0.95 : 0, o.k === 'house' || o.k === 'tree' || o.k === 'car' ? o.h + 0.25 : o.k === 'kid' ? 1.0 : 0.05, o.k === 'bike' ? 0.75 : 0); g.add(tag);
    return { ...o, g, grab, mark, picked: false };
  });
  // 처음 자리 표시: 1초 뒤에 견주어 볼 수 있게 눈금 앞에 점을 남긴다
  const flags = things.filter((o) => o.move).map((o) => { const f = P.grp(root, X(o.from), 0, o.z + (o.k === 'kid' ? 0.35 : 0.55)); P.cyl(f, 0.12, 0.12, 0.04, P.paint(0xf0a020), 0, 0.04, 0); f.visible = false; return f; });

  let phase = 0, time = 0, busy = false, seen = false, rows = [], demo = false, shownPick = false;
  const paint = () => {
    for (const o of things) { o.mark.visible = o.picked; o.mark.position.x = o.g.position.x; }
    el.querySelector('[data-act="go"]').hidden = !(time === 0);
    el.querySelector('[data-act="go"]').disabled = busy;
    el.querySelector('[data-act="back"]').hidden = time === 0;
    el.querySelector('[data-act="back"]').disabled = busy;
    el.querySelector('[data-act="check"]').hidden = phase !== 1;
    read('t', time === 0 ? '처음' : '1초 뒤');
    for (const f of flags) f.visible = seen && time === 1;
    el.dataset.busy = busy ? '1' : ''; el.dataset.phase = String(phase); el.dataset.sel = things.filter((o) => o.picked).map((o) => o.k).join(',');
  };
  function run(to) {
    if (busy) return;
    busy = true; hint(null); lab.show();
    const a = things.map((o) => o.g.position.x), b = things.map((o) => X(to ? o.to : o.from));
    time = 1; for (const f of flags) f.visible = false;
    paint();
    lab.tween(to ? 1.0 : 0.4, (u) => { things.forEach((o, i) => { o.g.position.x = a[i] + (b[i] - a[i]) * u; o.mark.position.x = o.g.position.x; }); }, () => {
      busy = false; time = to ? 1 : 0; if (to) seen = true;
      if (to && phase === 0) { phase = 1; step(1); tip('1초 뒤예요. 위치가 바뀐 것을 모두 눌러요.'); guide(); }
      paint();
    });
  }
  function guide() {
    if (phase === 1 && !things.some((o) => o.picked)) hint({ from: () => things[0].grab, to: () => things[0].grab, far: 0, label: '바뀐 것을 눌러요' }); else hint(null);
  }
  function toggle(o) {
    if (phase !== 1 || busy) return;
    if (demo) shownPick = true;
    o.picked = !o.picked; paint(); guide();
    const n = things.filter((x) => x.picked).length;
    tip(n ? `${n}개를 골랐어요. 「처음 모습 보기」로 견주어 보고 확인을 눌러요.` : '위치가 바뀐 것을 모두 눌러요.');
  }
  function check() {
    if (phase !== 1 || busy) return;
    const wrong = things.filter((o) => o.picked && !o.move), miss = things.filter((o) => o.move && !o.picked);
    if (wrong.length || miss.length) {
      tip(wrong.length ? `${wrong[0].name}${wrong[0].k === 'tree' ? '는' : '은'} 같은 눈금에 있어요. 다시 견주어 봐요.` : '위치가 바뀐 것이 더 있어요. 「처음 모습 보기」로 견주어 봐요.');
      return;
    }
    phase = 2; step(2); hint(null);
    rows = ORDER.map((k) => things.find((o) => o.k === k)).map((o) => [o.name, `${o.from} m`, `${o.to} m`, o.move ? '운동해요' : '안 해요']);
    table(rows); if (!demo && !shownPick) opts.onRecord?.(rows);
    if (time !== 1) run(true);
    paint();
    tip('시간이 지남에 따라 위치가 바뀌면 운동한다고 해요. 표를 살펴봐요.');
  }
  function reset() {
    lab.clear(); busy = false; phase = 0; time = 0; seen = false; rows = []; shownPick = false;
    for (const o of things) { o.picked = false; o.g.position.x = X(o.from); }
    step(0); table([]); hint(null); paint();
    tip('지금 위치를 잘 보고 「1초 뒤 보기」를 눌러요.');
  }
  const pick = (ray) => things.map((o) => ({ o, h: ray.intersectObject(o.grab, false)[0] })).filter((q) => q.h).sort((a, b) => a.h.distance - b.h.distance)[0]?.o || null;
  tapper(el, lab, (ray) => (phase === 1 && !busy ? pick(ray) : null), toggle);
  onActs(lab, el, { go: () => run(true), back: () => run(false), check, reset });
  spots(el, lab, (n) => things.find((o) => o.k === n)?.grab || null);
  reset();
  // 자동 모드: 1초 앞뒤를 견주어 바뀐 것을 고르는 모습을 보여 준다. 보여 준 것은 아이의 기록으로 저장하지 않는다.
  const auto = autoRun(el, {
    say: tip,
    script: async ({ say, wait, until }) => {
      reset(); demo = true;
      try {
        const settle = async () => { await until(() => !busy, 30000); hint(null); };
        say('지금 위치를 잘 봐요.');
        await wait(2500);
        run(true); await settle();
        say('1초 뒤예요.');
        await wait(2500);
        run(false); await settle();
        say('처음 모습과 견주어 봐요.');
        await wait(2000);
        run(true); await settle();
        await wait(1500);
        for (const o of things.filter((x) => x.move)) {
          toggle(o); hint(null);
          say(`${o.name}: 위치가 바뀌었어요.`);
          await wait(2000);
        }
        check();
        await settle();
      } finally { demo = false; }
    },
  });
  stage._cleanups.push(() => auto.stop());

  return { get rows() { return rows; }, pause() {}, dispose: lab.dispose };
}
