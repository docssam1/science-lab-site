// 4-2 3단원 「여러 가지 기체」 교재 그림. 3D로 찍은 그림(tools/textbook-3d)에 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s42-u03.shots.js';

const put = shots('s42-u03', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const sub = (x, y, t, o = {}) => txt(x, y, t, { size: 10.2, w: 500, fill: C.soft, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const side = (p, k, x, y, t, d) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }) + (d ? txt(x, y + 14, d, { size: 10.2, w: 500, fill: C.soft, anchor: a }) : ''); };
// 같은 크기 비율로 바닥을 맞춰 놓는다(높이가 다른 그림끼리 비교할 때)
const stand = (name, cx, base, k) => { const s = SHOTS[name]; return put(name, cx + (s.at.c[0] - .5) * s.w * k, base - (1 - s.at.c[1]) * s.h * k, k); };
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 10, size = 11.5, subSize = 10.2 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21; return panel(x, 0, cw, h) + put.fit(name, x + 7, 6, cw - 14, h - foot - 9).g + txt(x + cw / 2, h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) + (b ? txt(x + cw / 2, h - 6, b, { size: subSize, w: 500, fill: C.soft }) : ''); }).join('')); };
// 같은 비율 칸 나란히. [[그림, 위 기호, 아래 이름]]
const same = (list, { w = 300, h = 170, k = 17, gap = 8 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, m, t], i) => { const x = i * (cw + gap), base = h - (t ? 24 : 8); return panel(x, 0, cw, h) + stand(name, x + cw / 2, base, k).g + (m ? mark(x + 7, 16, m) : '') + (t ? label(x + cw / 2, h - 8, t) : ''); }).join('')); };
const quad = (list, { w = 300, h = 190 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map(([n, t], i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + put.fit(n, x + 24, y + 5, cw - 34, ch - (t ? 26 : 10)).g + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]) + (t ? label(x + cw / 2, y + ch - 6, t) : ''); }).join('')); };
// 저울 화면에 값을 쓴다
const weighed = (name, x, y, w, h, val) => { const p = put.fit(name, x, y, w, h); const [lx, ly] = p.at('lcd'); return p.g + txt(lx, ly + 3.8, val, { size: 10.5, w: 700, fill: '#1e4631' }); };
const weighPair = (name, v1, v2, a, b, { w = 300, h = 176 } = {}) => { const cw = (w - 10) / 2; return svg(w, h, [[v1, a, 0], [v2, b, cw + 10]].map(([v, t, x]) => panel(x, 0, cw, h) + weighed(name, x + 8, 6, cw - 16, h - 30, v) + label(x + cw / 2, h - 8, t)).join('')); };

export const FIG = {
  // ── 기체의 무게
  weighPet: () => weighPair('w-pet', '45.2 g', '46.7 g', '공기를 넣기 전', '공기를 30번 더 넣은 뒤'),
  weighPetQ: () => weighPair('w-pet', '45.2 g', '46.7 g', '(가) 처음', '(나) 공기를 더 넣은 뒤'),
  weighVac: () => weighPair('w-vac', '412.6 g', '412.0 g', '공기를 빼기 전', '공기를 빼낸 뒤', { h: 150 }),
  tire: () => row([['wheel', '자전거 타이어'], ['pump', '공기를 넣는 펌프'], ['diver', '잠수부의 공기통']], { h: 120 }),
  balanceQ: () => { const p = put.fit('balance', 20, 4, 300, 146); const t = (k, m, dx) => { const [x, y] = p.at(k); return tag(x + dx, y - 24, m); }; return svg(340, 160, `${p.g}${t('l', '(가)', -46)}${t('r', '(나)', 46)}`); },
  room: () => svg(200, 140, put.fit('room', 2, 2, 196, 136).g),
  // ── 압력
  syrPush: () => same([['syr-0', '', '처음 (공기)'], ['syr-1', '', '약하게 누름'], ['syr-2', '', '세게 누름'], ['syr-w', '', '물: 눌러도 그대로']], { w: 480, h: 178, k: 19 }),
  syrPushQ: () => same([['syr-0', '', '누르기 전']], { w: 130, h: 160, k: 17 }),
  syrWaterQ: () => same([['syr-w', '㉠', '물'], ['syr-0', '㉡', '공기']], { w: 220, h: 168, k: 18 }),
  syrBalloon: () => same([['syr-b0', '', '누르기 전'], ['syr-b1', '', '누른 뒤']], { w: 210, h: 168, k: 18 }),
  syrBalloonQ: () => same([['syr-b0', '', '누르기 전']], { w: 130, h: 160, k: 17 }),
  chips: () => { const w = 480, cw = 235; return svg(w, 196, [['ground-chips', 0, '땅에서'], ['plane-chips', cw + 10, '높이 나는 비행기 안']].map(([n, x, t]) => panel(x, 0, cw, 196) + put.fit(n, x + 6, 6, cw - 12, 164).g + label(x + cw / 2, 189, t)).join('')); },
  chipsQ: () => { const cw = 146; return svg(300, 140, [['ground-chips', 0, '(가)'], ['plane-chips', cw + 8, '(나)']].map(([n, x, t]) => panel(x, 0, cw, 140) + put.fit(n, x + 4, 20, cw - 8, 116).g + mark(x + 7, 15, t)).join('')); },
  places: () => { const L = [['ground-chips', 0, 176, '땅에서'], ['plane-chips', 184, 176, '높이 나는 비행기 안'], ['diver', 368, 112, '물속의 공기 방울']]; return svg(480, 172, L.map(([n, x, w, t]) => panel(x, 0, w, 172) + put.fit(n, x + 4, 5, w - 8, 142).g + label(x + w / 2, 164, t, { size: w < 150 ? 10.5 : 11.5 })).join('')); },
  diver: () => { const p = put.fit('diver', 84, 2, 132, 130); return svg(300, 134, `${p.g}${side(p, 'high', 226, 22, '큰 방울', '위로 올라간 것')}${side(p, 'low', 226, 80, '작은 방울', '깊은 곳')}`); },
  // ── 온도
  fbRow: () => same([['fb-room', '', '방 안'], ['fb-warm', '', '더운물'], ['fb-ice', '', '얼음물']], { w: 450, h: 178, k: 22 }),
  fbQ: () => same([['fb-room', '㉠', '방 안'], ['fb-warm', '㉡', '더운물']], { w: 260, h: 176, k: 21 }),
  fbRoomQ: () => same([['fb-room', '', '']], { w: 120, h: 150, k: 24 }),
  pong: () => row([['pong-dent', '찌그러진 탁구공'], ['pong-hot', '더운물에 담그기'], ['pong-ok', '펴진 탁구공']], { h: 108 }),
  pongPair: () => row([['pong-dent', '찌그러진 공'], ['pong-ok', '펴진 공']], { w: 190, h: 112, gap: 6 }),
  montgolfier: () => { const p = put.fit('montgolfier', 100, 2, 180, 216); return svg(400, 220, `${p.g}${side(p, 'env', 310, 66, '천과 종이 주머니', '더운 공기를 가둬요')}${side(p, 'fire', 310, 180, '불', '속 공기를 데워요')}${side(p, 'deck', 92, 204, '사람이 타는 곳', '')}`); },
  // ── 기체 발생과 성질
  genO2: () => { const p = put.fit('gen-run', 70, 10, 340, 204); return svg(480, 228, `${p.g}${side(p, 'funnel', 60, 36, '깔때기', '')}${side(p, 'clip', 60, 90, '핀치 집게', '')}${side(p, 'flask', 60, 200, '가지 달린', '삼각 플라스크')}${side(p, 'hose', 290, 70, '고무관', '')}${side(p, 'jar', 424, 130, '집기병', '')}${side(p, 'trough', 424, 196, '수조', '')}`); },
  genQ: () => { const p = put.fit('gen-run', 26, 8, 260, 156); return svg(320, 172, `${p.g}${[['funnel', 14, 26, '㉠'], ['clip', 14, 74, '㉡'], ['jar', 306, 92, '㉢']].map(([k, x, y, t]) => lead(p.at(k), x + (x < 150 ? 10 : -10), y) + tag(x, y, t)).join('')}`); },
  genRun: () => svg(300, 180, put.fit('gen-run', 4, 2, 292, 176).g),
  genCo2: () => { const p = put.fit('gen-co2', 60, 6, 350, 190); return svg(480, 204, `${p.g}${side(p, 'liquid', 52, 26, '식초', '')}${side(p, 'powder', 52, 188, '탄산수소', '나트륨')}${side(p, 'gas', 420, 90, '모이는', '이산화 탄소')}${side(p, 'water', 420, 176, '물', '')}`); },
  matsO2: () => { const p = put.fit('mats-o2', 20, 2, 200, 120); return svg(240, 150, `${p.g}${[['a', 62, '묽은 과산화', '수소수'], ['b', 178, '이산화', '망가니즈']].map(([k, x, a, b]) => label(x, 134, a, { size: 11 }) + label(x, 147, b, { size: 11 })).join('')}`); },
  matsCo2: () => { const p = put.fit('mats-co2', 20, 2, 200, 120); return svg(240, 150, `${p.g}${[[62, '식초', ''], [178, '탄산수소', '나트륨']].map(([x, a, b]) => label(x, 134, a, { size: 11 }) + label(x, 147, b, { size: 11 })).join('')}`); },
  spark: () => same([['spark-air', '', '공기 속'], ['spark-o2', '', '산소 속']], { w: 360, h: 168, k: 26 }),
  sparkQ: () => same([['spark-air', '㉠', ''], ['spark-o2', '㉡', '']], { w: 250, h: 150, k: 24 }),
  jarView: () => svg(150, 120, put.fit('jar-paper', 4, 2, 142, 116).g),
  o2use: () => row([['oxygen', '병원의 산소 마스크'], ['diver', '잠수할 때 공기통']], { h: 130 }),
  co2test: () => row([['candle-air', '공기 속 촛불'], ['candle-co2', '이산화 탄소 속'], ['lime-clear', '석회수'], ['lime-milk', '기체를 넣고 흔듦']], { h: 124 }),
  candleQ: () => same([['candle-air', '(가)', ''], ['candle-co2', '(나)', '']], { w: 250, h: 150, k: 28 }),
  limeQ: () => same([['lime-clear', '㉠', ''], ['lime-milk', '㉡', '']], { w: 250, h: 124, k: 34 }),
  // ── 여러 가지 기체
  gasUses: () => row([['chips-high', '질소', '과자 봉지'], ['helium', '헬륨', '풍선'], ['neon', '네온', '광고판'], ['h2car', '수소', '자동차'], ['soda', '이산화 탄소', '탄산음료']], { h: 126, gap: 7 }),
  useQ: () => quad([['helium', '풍선'], ['airship', '비행선'], ['extinguisher', '소화기'], ['soda', '탄산음료']], { h: 196 }),
  bulb: () => svg(120, 120, put.fit('bulb', 2, 2, 116, 116).g),
  extinguisher: () => svg(150, 130, put.fit('extinguisher', 4, 2, 142, 126).g),
  priestley: () => { const p = put.fit('priestley', 110, 2, 190, 196); return svg(400, 204, `${p.g}${side(p, 'bowl', 316, 66, '물이 담긴 그릇', '')}${side(p, 'foam', 96, 122, '발효하는 거품', '')}${side(p, 'vat', 316, 168, '큰 나무통', '')}${side(p, 'gas', 96, 76, '통 위에 고인', '이산화 탄소')}`); },
  co2use: () => row([['extinguisher', '소화기'], ['soda', '탄산음료'], ['dryice', '드라이아이스']], { h: 112 }),
  airBand: () => { const x = 4, w = 472, n = w * .78, o = w * .21; return svg(480, 84, `<rect x="${x}" y="8" width="${n}" height="36" fill="#cfe0d4"/><rect x="${x + n}" y="8" width="${o}" height="36" fill="#f0dca8"/><rect x="${x + n + o}" y="8" width="${w - n - o}" height="36" fill="${C.ink}"/>${label(x + n / 2, 31, '질소 (약 5분의 4)')}${label(x + n + o / 2, 31, '산소')}${sub(x + n + o / 2, 62, '약 5분의 1')}${lead([x + w - 2, 44], x + w - 16, 76)}${sub(x + w - 22, 80, '그 밖의 기체 아주 조금', { anchor: 'end' })}`); },
  // ── 만들기
  make1: () => svg(150, 110, put.fit('make1', 14, 2, 122, 106).g), make2: () => svg(150, 110, put.fit('make2', 14, 2, 122, 106).g), make3: () => svg(150, 110, put.fit('make3', 14, 2, 122, 106).g), make4: () => svg(150, 110, put.fit('make4', 14, 2, 122, 106).g),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.2, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 172, 40)}${link(206, 96, 172, 96)}${link(206, 96, 172, 152)}${link(274, 96, 308, 40)}${link(274, 96, 308, 96)}${link(274, 96, 308, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '여러 가지', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '기체', { size: 12, w: 700, fill: '#fff' })}
      ${label(86, 14, '01 무게와 부피', { fill: C.soft, size: 11 })}${label(392, 14, '02 여러 가지 기체', { fill: C.soft, size: 11 })}
      ${node(0, 27, 172, '무게: 저울로 확인', B)}${node(0, 83, 172, '부피: 압력, 온도', { ...B, hide: true })}${node(0, 139, 172, '공기: 여러 기체의 혼합', B)}
      ${node(308, 27, 172, '산소: 타는 것을 도움')}${node(308, 83, 172, '이산화 탄소: 불을 끔', { hide: true })}${node(308, 139, 172, '질소: 과자 봉지', { hide: true })}`);
  },
};
