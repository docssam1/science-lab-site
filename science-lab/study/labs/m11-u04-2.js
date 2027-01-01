// 중1 물질의 상태 변화 · 탐구 2 — 녹은 양초를 굳히고 물을 얼리며 질량(전자저울)과 부피(눈금)를 재기.
import { mountLabFrame } from '../lab-frame.js';
import { clamp, smooth } from './util.js';

const DUR = 5.6;
// 그릇마다: 안 반지름, 눈금 끝(mL), 숫자 간격, 작은 눈금 간격, 액체 기둥의 높이(눈금 끝까지)
const VESSEL = [
  { r: 0.4, max: 120, major: 20, minor: 10, h: 1.56 },
  { r: 0.27, max: 70, major: 10, minor: 5, h: 1.68 },
];
const FLOOR = 0.07;
// 눈금 그림에서 0부터 눈금 끝까지의 화소
const SPAN = 1024 - 230;

export function spec(Q) {
  // 양초(액체 → 고체) · 물(액체 → 고체)
  const R = Q.table.rows;
  const pair = (s) => s.split('→').map((x) => x.trim());
  const DATA = R.map((r) => ({ name: r[0].split('(')[0], m: pair(r[1]), v: pair(r[2]) }));

  const build = ({ THREE, mat, glossMat, label, labTable, thickGlass, lathe, round, roundedBoxGeometry, digitalBalance, beaker, hotPlate, puffCloud }) => {
    const g = new THREE.Group();
    g.add(labTable(4.6, 2.2));
    const bal = digitalBalance({ reading: `${DATA[0].m[0]} g` }); g.add(bal);
    const panY = bal.panY;

    const liquidWax = new THREE.MeshPhysicalMaterial({ color: 0xffc93c, roughness: 0.06, transparent: true, opacity: 0.74, clearcoat: 1, depthWrite: false });
    const solidWax = new THREE.MeshPhysicalMaterial({ color: 0xfff3d6, roughness: 0.55, clearcoat: 0.35, transparent: true, opacity: 1 });
    const liquidWater = new THREE.MeshPhysicalMaterial({ color: 0x3f9ff0, roughness: 0.04, transparent: true, opacity: 0.62, clearcoat: 1, depthWrite: false });
    const ice = new THREE.MeshPhysicalMaterial({ color: 0xe4f5ff, roughness: 0.38, clearcoat: 0.8, transparent: true, opacity: 0.96, envMapIntensity: 1.4 });
    const LIQ = [liquidWax, liquidWater], SOL = [solidWax, ice];

    const vessels = VESSEL.map((V, i) => {
      const v = new THREE.Group(); g.add(v);
      // 단위 글자가 마개에 가리지 않게 눈금 위에 여유를 둔다
      const H = V.h * (1024 - 24) / SPAN + 0.16;
      const shell = new THREE.Mesh(lathe(round([[0.001, 0.008], [V.r + 0.028, 0, 0.05], [V.r + 0.028, H], [V.r + 0.004, H + 0.004], [V.r + 0.004, FLOOR - 0.012, 0.02], [0.001, FLOOR - 0.012]]), 72), thickGlass(0xe6f3f8, 0.08));
      shell.renderOrder = 8; v.add(shell);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(V.r + 0.018, 0.018, 10, 72), new THREE.MeshPhysicalMaterial({ color: 0x8fb3d0, roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.85, clearcoat: 1 }));
      lip.rotation.x = Math.PI / 2; lip.position.y = H; v.add(lip);
      // 눈금
      const cv = document.createElement('canvas'); cv.width = 320; cv.height = 1024; const c = cv.getContext('2d');
      const py = (ml) => 1024 - 24 - (ml / V.max) * SPAN;
      c.strokeStyle = c.fillStyle = '#16284e'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 74px Pretendard, sans-serif';
      for (let ml = V.minor; ml <= V.max; ml += V.minor) {
        const big = ml % V.major === 0;
        c.lineWidth = big ? 11 : 6; c.beginPath(); c.moveTo(14, py(ml)); c.lineTo(big ? 150 : 96, py(ml)); c.stroke();
        if (big) c.fillText(String(ml), 235, py(ml));
      }
      c.fillText('mL', 235, 138);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const topY = FLOOR + V.h * (1024 - 24) / SPAN, botY = FLOOR - V.h * 24 / SPAN;
      const arc = i ? 1.9 : 1.35;
      const scale = new THREE.Mesh(new THREE.CylinderGeometry(V.r + 0.034, V.r + 0.034, topY - botY, 40, 1, true, -arc / 2, arc), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
      scale.position.y = (topY + botY) / 2; scale.renderOrder = 10; v.add(scale);
      // 내용물: 윗면 모양까지 한 번에 돌려 만든다
      const body = new THREE.Mesh(new THREE.BufferGeometry(), LIQ[i]); body.renderOrder = 4; v.add(body);
      const face = new THREE.Mesh(new THREE.TorusGeometry(V.r - 0.004, 0.009, 6, 72), mat(0x8a6a1c, { roughness: 0.4 }));
      face.rotation.x = Math.PI / 2; v.add(face);
      const yOf = (ml) => FLOOR + (ml / V.max) * V.h;
      // 굳은 윗면의 옆모습(가운데를 자른 선)
      const profile = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: i ? 0x14639f : 0x7a4a08, depthTest: false, transparent: true, toneMapped: false }));
      profile.renderOrder = 11; v.add(profile);
      let last = '';
      const fill = (ml, dip, solid) => {
        const key = `${ml.toFixed(2)}|${dip.toFixed(3)}|${solid.toFixed(2)}`;
        if (key === last) return; last = key;
        const y = yOf(ml), r = V.r - 0.006, pts = [[0.001, FLOOR], [r, FLOOR]];
        for (let k = 0; k <= 12; k++) { const u = 1 - k / 12; pts.push([Math.max(0.001, r * u), y - dip * (1 - u * u)]); }
        body.geometry.dispose(); body.geometry = lathe(pts, 72);
        body.material = solid > 0.5 ? SOL[i] : LIQ[i];
        face.position.y = y;
        profile.visible = solid > 0.05 && Math.abs(dip) > 0.005;
        if (profile.visible) {
          const path = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, k) => { const u = -1 + k / 6; return new THREE.Vector3(r * u, y - dip * (1 - u * u), 0); }));
          profile.geometry.dispose(); profile.geometry = new THREE.TubeGeometry(path, 40, 0.013, 8, false);
        }
        face.material.color.setHex(i ? (solid > 0.5 ? 0x8ab8d6 : 0x1f6fc0) : (solid > 0.5 ? 0xbfa878 : 0xb9840a));
      };
      // 처음 높이를 표시한 빨간 테이프
      const mark = new THREE.Mesh(new THREE.TorusGeometry(V.r + 0.04, 0.012, 8, 72), glossMat(0xd8342a));
      mark.rotation.x = Math.PI / 2; mark.position.y = yOf(Number(DATA[i].v[0])); v.add(mark);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(V.r + 0.06, V.r + 0.06, 0.13, 40), glossMat(0x2456c4));
      cap.position.y = H + 0.06; cap.visible = i === 1; cap.castShadow = true; v.add(cap);
      return { v, fill, mark, yOf, H };
    });

    // 냉동고(물) — 왼쪽
    const freezer = new THREE.Group(); freezer.position.set(-1.62, 0, -0.1); g.add(freezer);
    const white = glossMat(0xe9eef7), inner = mat(0xbcdcf5, { roughness: 0.3 });
    const add = (w, h, d, m, x, y, z, parent = freezer) => { const b = new THREE.Mesh(roundedBoxGeometry(w, h, d, 0.04), m); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; parent.add(b); return b; };
    add(1.04, 0.14, 0.8, white, 0, 0.07, 0);
    add(1.04, 0.14, 0.8, white, 0, 2.23, 0);
    add(0.12, 2.04, 0.8, white, -0.46, 1.15, 0);
    add(0.12, 2.04, 0.8, white, 0.46, 1.15, 0);
    add(0.82, 2.04, 0.08, inner, 0, 1.15, -0.34);
    const door = new THREE.Group(); door.position.set(-0.52, 0, 0.44); freezer.add(door);
    add(1.04, 2.3, 0.07, new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, roughness: 0.08, transparent: true, opacity: 0.38, clearcoat: 1, depthWrite: false }), 0.52, 1.15, 0, door);
    add(0.06, 0.5, 0.09, glossMat(0x8b96a8), 0.92, 1.2, 0.08, door);
    const cold = puffCloud(80, { color: 0x8fd0ff, opacity: 0.75, soft: 0.6 }); g.add(cold);
    // 물중탕 장치(양초를 녹일 때 쓴 것) — 왼쪽
    const bath = new THREE.Group(); bath.position.set(-1.55, 0, -0.1); g.add(bath);
    const plate = hotPlate(); bath.add(plate);
    const pot = beaker({ r: 0.46, h: 0.7, level: 0.42, tint: 0x4fa8e8, opacity: 0.3 }); pot.position.set(0, plate.topY, -0.05); bath.add(pot);
    const steam = puffCloud(40, { color: 0xffffff, opacity: 0.7, soft: 0.8 }); g.add(steam);

    const tagF = label('냉동고', { size: 0.19 }); tagF.position.set(-1.62, 2.52, 0); g.add(tagF);
    const tagB = label('물중탕 장치(끔)', { size: 0.17 }); tagB.position.set(-1.55, 1.35, 0); g.add(tagB);
    const tagM = label('처음 높이 표시', { size: 0.17 }); g.add(tagM);

    g.userData.set = (state, t, { running, ran }) => {
      const c = state.c, water = c === 1, now = ran ? DUR : running ? t : 0, D = DATA[c];
      const v0 = Number(D.v[0]), v1 = Number(D.v[1]);
      const change = water ? smooth(1.5, 3.7, now) : smooth(0.6, 4.6, now);
      vessels.forEach((x, i) => { x.v.visible = i === c; });
      freezer.visible = tagF.visible = water;
      bath.visible = tagB.visible = !water;
      const cur = vessels[c];
      // 물 시험관은 냉동고에 다녀와요
      const go = water ? smooth(0.2, 1.4, now) * (1 - smooth(3.9, 5.1, now)) : 0;
      const lift = water ? Math.sin(Math.PI * clamp(go)) : 0;
      cur.v.position.set(-1.62 * go, panY + (0.16 - panY) * go + lift * 0.5, (-0.1) * go);
      const open = water ? Math.max(smooth(0, 0.35, now) * (1 - smooth(1.4, 1.7, now)), smooth(3.6, 3.9, now) * (1 - smooth(5.0, 5.4, now))) : 0;
      door.rotation.y = -open * 2.0;
      const dip = water ? -0.07 * change : 0.17 * change;
      cur.fill(v0 + (v1 - v0) * change, dip, change);
      const away = water && go > 0.02;
      bal.setReading(away ? '0.0 g' : `${D.m[change > 0.5 ? 1 : 0]} g`);
      let n = 0;
      if (water && running && now > 1.3 && now < 4.0) {
        for (let k = 0; k < 60; k++) {
          const u = (k * 0.618 + now * 0.35) % 1;
          cold.userData.set(n++, -1.62 + Math.sin(k * 7.3) * 0.34, 2.0 - u * 1.8, Math.cos(k * 3.7) * 0.22, 0.09 + (k % 3) * 0.03, 0.9 * Math.sin(Math.PI * u));
        }
      }
      cold.userData.commit(n);
      let m = 0;
      // 식는 동안 옅어지는 김
      const hot = water ? 0 : 1 - change;
      for (let k = 0; k < 24 && hot > 0.02; k++) {
        const u = (k * 0.618 + now * 0.4) % 1;
        steam.userData.set(m++, Math.sin(k * 5.1) * 0.22 * (0.4 + u), panY + VESSEL[0].h + 0.2 + u * 0.55, Math.cos(k * 2.9) * 0.2, 0.16 + u * 0.16, 0.8 * hot * (1 - u));
      }
      steam.userData.commit(m);
      tagM.position.set(0.9, panY + cur.yOf(v0), 0.2);
      tagM.visible = !away;
    };
    return g;
  };
  return {
    aria: '전자저울 위의 눈금 있는 그릇에 담긴 녹은 양초나 물이 굳는 3D. 저울 숫자와 눈금 높이를 처음 표시와 견줘요.',
    controls: [{ key: 'c', label: '물질', options: DATA.map((d, i) => [i, d.name]) }],
    shape: 'tall',
    initial: { c: 0 },
    scene: { build, view: { theta: 0.08, phi: 1.28, frame: [[-2.15, 0, -0.5], [1.3, 2.55, 0.65]] } },
    readouts: [['m', Q.table.head[1]], ['v', Q.table.head[2]]],
    read: (s) => ({ m: R[s.c][1], v: R[s.c][2] }),
    live: (s) => ({ m: `${DATA[s.c].m[0]} → ?`, v: `${DATA[s.c].v[0]} → ?` }),
    runLabel: (s) => (s.c ? '냉동고에서 얼리기' : '식혀서 굳히기'),
    duration: () => DUR,
    columns: ['물질', Q.table.head[1], Q.table.head[2]],
    row: (s) => ({ id: s.c, order: s.c, cells: R[s.c] }),
    tips: {
      ready: (s) => `${DATA[s.c].name}(액체)의 질량을 재고 높이를 표시했어요. 굳으면 질량과 부피는 어떻게 될까요?`,
      running: (s) => (s.c ? '냉동고에 넣어 얼려요. 꺼낸 뒤 겉의 물기를 닦고 다시 재요.' : '그대로 식혀요. 굳으면서 윗면을 잘 봐요.'),
      done: () => '저울 숫자와 눈금 높이를 처음 값과 견주고 「표에 적기」를 눌러요.',
    },
    autoList: DATA.map((_, i) => ({ c: i })),
    autoEnd: '두 가지를 모두 적었어요. 질량과 부피 가운데 무엇이 달라졌는지 견줘 봐요.',
    note: '굳는 시간은 몇 초로 줄였고, 그릇 속 진한 선은 가운데를 자른 윗면 모양이에요.',
  };
}
export const mount = (el, Q, opts) => mountLabFrame(el, spec(Q), opts);
