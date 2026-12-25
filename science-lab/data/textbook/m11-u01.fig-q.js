// 탐구·유형·문항·읽기 그림. 답이 그림에 드러나지 않게 이름표는 문제에 필요한 것만 쓴다.
import { C, svg, txt } from '../../textbook/figures.js';
import { fit, T, lead, r1 } from './m11-u01.fig-c.js';

// 그래프 틀: y축 눈금만 긋고, 가로 자리는 X(i)로 정한다.
const frame = ({ w = 300, h = 190, ym, ys, yname, xname = '', left = 40, bottom = 34 }) => {
  const x0 = left, x1 = w - 12, y0 = h - bottom, y1 = 30, Y = v => y0 - v / ym * (y0 - y1);
  let g = '';
  for (let v = 0; v <= ym; v += ys) g += `<path d="M${x0} ${r1(Y(v))}H${x1}" stroke="${C.line}" stroke-width=".8"/>` + txt(x0 - 6, r1(Y(v) + 4), v, { anchor: 'end', size: 11.5, fill: C.soft });
  g += `<path d="M${x0} ${y1 - 6}V${y0}H${x1}" fill="none" stroke="${C.ink}" stroke-width="1.3"/>` + txt(4, 16, yname, { anchor: 'start', size: 11.5 }) + (xname ? txt(x1, h - 5, xname, { anchor: 'end', size: 11.5 }) : '');
  return { g, x0, x1, y0, Y };
};
const bars = (o, rows, unit = '') => {
  const f = frame(o), step = (f.x1 - f.x0) / rows.length, bw = Math.min(38, step * 0.56);
  return f.g + rows.map(([name, v, fill], i) => { const x = f.x0 + step * (i + 0.5); return `<rect x="${r1(x - bw / 2)}" y="${r1(f.Y(v))}" width="${r1(bw)}" height="${r1(f.y0 - f.Y(v))}" fill="${fill || '#2f7a58'}"/>` + txt(r1(x), r1(f.Y(v) - 5), v + unit, { size: 11.5, w: 800 }) + txt(r1(x), f.y0 + 16, name, { size: 11.5 }); }).join('');
};

const i1Wrap = () => {
  const a = fit('wraps', 2, 4, 296, 96), n = ['감싸지 않음', '알루미늄 포일', '신문지', '공기 방울 비닐'], k = ['none', 'foil', 'paper', 'bubble'];
  return svg(300, 128, a.g + k.map((key, i) => T(a.at(key)[0], i % 2 ? 122 : 108, n[i])).join(''));
};
const i1Graph = () => svg(300, 196, bars({ w: 300, h: 196, ym: 20, ys: 5, yname: '녹은 물의 질량(g)', bottom: 40 }, [['감싸지 않음', 18, '#8a9a90'], ['포일', 14], ['신문지', 10], ['공기 방울', 6]]));
const t1Ramp = () => {
  const a = fit('ramp', 8, 26, 284, 70), top = a.at('top'), base = a.at('base'), s = a.at('start'), e = a.at('stop'), y = s[1] + 12;
  return svg(300, 128, a.g + `<path d="M${top[0] - 22} ${top[1]}V${base[1]}M${top[0] - 27} ${top[1]}h10M${top[0] - 27} ${base[1]}h10M${s[0]} ${y - 5}v10M${e[0]} ${y - 5}v10M${s[0]} ${y}H${e[0]}" stroke="${C.ink}" stroke-width="1.1" fill="none"/>`
    + T((s[0] + e[0]) / 2, y + 16, '바닥에서 간 거리') + T(top[0] - 16, top[1] - 24, '빗면의 높이', { anchor: 'start' }) + lead(top[0] - 4, top[1] - 20, top[0] - 22, (top[1] + base[1]) / 2));
};
const t1Pots = () => {
  const a = fit('pots', 4, 18, 292, 106);
  return svg(300, 162, a.g + [['a', '(가)', '화단 흙', '물 200 mL'], ['b', '(나)', '모래', '물 100 mL']].map(([k, n, s, w]) => { const x = (a.at(k)[0] + a.at(k + 'water')[0]) / 2; return T(x, 14, n, { size: 13 }) + T(x, 140, s) + T(x, 156, w); }).join(''));
};
const dFan = () => {
  const a = fit('fan', 4, 20, 292, 74), p = a.at('a'), q = a.at('b'), f = a.at('fan');
  return svg(300, 112, a.g + T(p[0], 16, '(가)', { size: 13 }) + T(q[0], 16, '(나)', { size: 13 }) + T(f[0] + 4, 108, '선풍기') + T(q[0], 108, '젖은 손수건'));
};
const dSugarGraph = () => svg(300, 152, bars({ w: 300, h: 152, ym: 100, ys: 20, yname: '모두 녹는 데 걸린 시간(초)', xname: '물의 온도(℃)', bottom: 40 }, [['20', 80], ['40', 50], ['60', 30]], '초'));
const qCool = () => {
  const f = frame({ w: 300, h: 210, ym: 80, ys: 20, yname: '물의 온도(℃)', xname: '시간(분)', bottom: 40 }), X = m => f.x0 + 12 + m * 7;
  const line = (v, dash, color) => `<path d="M${v.map((t, i) => `${X(i * 10)} ${r1(f.Y(t))}`).join('L')}" fill="none" stroke="${color}" stroke-width="2.2" ${dash ? `stroke-dasharray="${dash}"` : ''}/>` + v.map((t, i) => `<circle cx="${X(i * 10)}" cy="${r1(f.Y(t))}" r="3" fill="${color}"/>`).join('');
  return svg(300, 210, f.g + [0, 10, 20, 30].map(m => txt(X(m), f.y0 + 16, m, { size: 11.5 })).join('') + line([70, 63, 58.5, 55], '', '#1f7a52') + line([70, 56, 46.5, 40], '6 4', '#b4512e')
    + T(X(30) + 8, f.Y(55) + 4, '(가)', { anchor: 'start' }) + T(X(30) + 8, f.Y(40) + 4, '(나)', { anchor: 'start' }) + T(X(30) - 2, f.Y(55) - 9, '55') + T(X(30) - 2, f.Y(40) + 18, '40') + T(X(0) + 10, f.Y(70) - 8, '70'));
};
const i2Waste = () => {
  const a = fit('waste', 4, 4, 292, 96), s = a.at('scale'), b = a.at('bucket'), n = a.at('note');
  return svg(300, 126, a.g + T(s[0], 118, '저울') + lead(b[0] + 40, 16, b[0] + 6, b[1]) + T(b[0] + 44, 18, '잔반 통', { anchor: 'start' }) + T(n[0] + 14, 118, '기록장'));
};
const i2Graph = () => svg(300, 196, bars({ w: 300, h: 196, ym: 50, ys: 10, yname: '1주일 잔반의 질량(kg)', bottom: 40 }, [['실천하기 전', 42, '#8a9a90'], ['실천한 주', 27]], ' kg'));
const t3Farm = () => {
  const a = fit('farm', 8, 20, 284, 124), s = a.at('sensor'), w = a.at('water'), p = a.at('phone');
  return svg(300, 168, a.g + lead(w[0], 16, w[0], w[1] - 6) + T(w[0], 12, '물 주는 장치') + lead(s[0] - 40, 152, s[0], s[1] + 6) + T(s[0] - 50, 164, '흙의 습도 감지기') + lead(p[0], 18, p[0], p[1] - 14) + T(p[0], 14, '휴대 전화'));
};
const qMix = () => {
  const bar = (y, name, re) => txt(8, y + 20, name, { anchor: 'start', size: 12, w: 800 })
    + `<rect x="56" y="${y}" width="${re * 2.3}" height="30" fill="#cfe5d6" stroke="${C.ink}" stroke-width="1.1"/><rect x="${56 + re * 2.3}" y="${y}" width="${(100 - re) * 2.3}" height="30" fill="#8a847a" stroke="${C.ink}" stroke-width="1.1"/>`
    + T(56 + re * 1.15, y + 20, re + ' %') + T(56 + re * 2.3 + (100 - re) * 1.15, y + 20, (100 - re) + ' %');
  const key = (x, fill, s) => `<rect x="${x}" y="8" width="12" height="12" fill="${fill}" stroke="${C.ink}" stroke-width="1"/>` + txt(x + 17, 19, s, { anchor: 'start', size: 11.5 });
  return svg(300, 118, key(56, '#cfe5d6', '재생 에너지') + key(170, '#8a847a', '화석 연료') + bar(34, '2014년', 20) + bar(78, '2024년', 60));
};
const qScope = () => { const a = fit('scope', 40, 4, 140, 150); return svg(220, 158, a.g); };
const qCar = () => svg(300, 200, bars({ w: 300, h: 200, ym: 120, ys: 20, yname: '이산화 탄소의 양(승용차를 100으로 할 때)', bottom: 40 }, [['승용차', 100, '#8a847a'], ['버스', 35], ['지하철', 20], ['자전거', 0]]));
const steamChick = () => {
  const a = fit('chickens', 30, 0, 420, 112), w = a.at('white'), b = a.at('brown');
  let g = a.g + T(w[0], 126, '흰쌀 모이 무리') + T(b[0], 126, '현미 모이 무리');
  const cols = [8, 118, 244, 360, 472], rows = [['닭 무리', '다르게 한 것', '같게 한 것', '나타난 결과'], ['첫째 무리', '흰쌀 모이', '기르는 곳, 돌보기', '병의 증상이 나타남'], ['둘째 무리', '현미 모이', '기르는 곳, 돌보기', '증상이 거의 없음']];
  g += `<rect x="8" y="138" width="464" height="24" fill="#e3eee6"/>` + rows.map((r, i) => `<path d="M8 ${138 + i * 24}H472" stroke="${C.line}" stroke-width="1"/>` + r.map((t, k) => txt((cols[k] + cols[k + 1]) / 2, 154 + i * 24, t, { size: 11.5, w: i && k ? 600 : 800 })).join('')).join('')
    + `<path d="M8 210H472M8 138V210M118 138V210M244 138V210M360 138V210M472 138V210" stroke="${C.line}" stroke-width="1" fill="none"/>`;
  const steps = [['1890년대', '에이크만', '닭의 모이 비교'], ['1901년', '흐레인스', '모자라서 병'], ['1912년', '풍크 · 홉킨스', '비타민 연구'], ['1926년', '쌀겨에서', '결정을 얻음'], ['1929년', '노벨상', '생리·의학']];
  g += txt(8, 232, '연구가 이어진 차례', { anchor: 'start', size: 12, w: 800, fill: '#1f7a52' }) + `<path d="M48 250H432" stroke="#1f7a52" stroke-width="2"/>`
    + steps.map(([y, n, m], i) => { const x = 48 + i * 96; return `<circle cx="${x}" cy="250" r="5" fill="#1f7a52" stroke="#fff" stroke-width="1.5"/>` + txt(x, 270, y, { size: 12, w: 800 }) + txt(x, 286, n, { size: 11.5 }) + txt(x, 302, m, { size: 11.5, fill: C.soft }); }).join('');
  return svg(480, 310, g);
};
const qSeed = () => svg(300, 196, bars({ w: 300, h: 196, ym: 20, ys: 5, yname: '싹튼 씨앗 수(개, 20개 중)', xname: '온도(℃)', bottom: 40 }, [['10', 3], ['20', 15], ['30', 18], ['40', 2]]));
const qPower = () => svg(300, 230, bars({ w: 300, h: 230, ym: 5000, ys: 1000, left: 44, yname: '한 달에 쓴 전기의 양(kWh)', bottom: 40 }, [['1월', 4500, '#8a9a90'], ['2월', 4200, '#8a9a90'], ['3월', 3600], ['4월', 3300]]));
const qPower2 = () => svg(300, 230, bars({ w: 300, h: 230, ym: 6000, ys: 1000, left: 44, yname: '한 달에 쓴 전기의 양(kWh)', bottom: 40 }, [['1월', 5200, '#8a9a90'], ['2월', 4800, '#8a9a90'], ['3월', 3900], ['4월', 3500]]));
const eSteps = () => {
  const card = (y, mark, lines) => `<rect x="4" y="${y}" width="292" height="44" rx="8" fill="${C.tint}" stroke="${C.line}" stroke-width="1.2"/>`
    + txt(14, y + 27, mark, { anchor: 'start', size: 13, w: 800, fill: '#1f7a52' }) + lines.map((s, i) => txt(48, y + 19 + i * 17, s, { anchor: 'start', size: 12 })).join('');
  return svg(300, 204, card(4, '(가)', ['화분 하나는 창가에, 하나는 그늘에', '두고 2주 뒤 키를 잰다.']) + card(54, '(나)', ['창가의 화분이 더 잘 자란 것 같다.', '왜 그럴까?'])
    + card(104, '(다)', ['햇빛을 받은 식물이 더 크게 자란다.']) + card(154, '(라)', ['햇빛을 많이 받으면 더 크게 자랄', '것이다.']));
};
const eEgg = () => {
  const a = fit('eggs', 30, 4, 240, 108);
  return svg(300, 134, a.g + T(a.at('af')[0], 129, '(가) 식초') + T(a.at('bf')[0], 129, '(나) 물'));
};
const eBean = () => {
  const f = frame({ w: 300, h: 200, ym: 12, ys: 2, yname: '콩나물의 평균 길이(cm)', xname: '하루에 준 물의 양(mL)', bottom: 40 }), X = i => f.x0 + 34 + i * 62, v = [6, 10, 10, 10];
  return svg(300, 200, f.g + `<path d="M${v.map((t, i) => `${X(i)} ${r1(f.Y(t))}`).join('L')}" fill="none" stroke="#1f7a52" stroke-width="2.2"/>`
    + v.map((t, i) => `<circle cx="${X(i)}" cy="${r1(f.Y(t))}" r="3.4" fill="#1f7a52"/>` + T(X(i), f.Y(t) - 8, t) + txt(X(i), f.y0 + 16, [50, 100, 150, 200][i], { size: 11.5 })).join(''));
};
const x1Straw = () => {
  const a = fit('straws', 4, 4, 292, 84), rows = [['(가)', '길이 10 cm, 지름 6 mm'], ['(나)', '길이 16 cm, 지름 6 mm'], ['(다)', '길이 24 cm, 지름 12 mm']];
  const l = ['a', 'b', 'c'].map(k => a.at(k));
  return svg(300, 148, a.g + l.map((p, i) => T(p[0] - 4, p[1] + 4, rows[i][0], { anchor: 'end' })).join('') + rows.map(([n, s], i) => txt(60, 104 + i * 18, n + ' ' + s, { anchor: 'start', size: 12 })).join(''));
};

export const FIGQ = { i1Wrap, i1Graph, t1Ramp, t1Pots, dFan, dSugarGraph, qCool, i2Waste, i2Graph, t3Farm, qMix, qScope, qCar, steamChick, qSeed, qPower, qPower2, eSteps, eEgg, eBean, x1Straw };
