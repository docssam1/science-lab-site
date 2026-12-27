// 4-2 4단원 「기후변화와 우리 생활」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s42-u04/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d). 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s42-u04.shots.js';

const put = shots('s42-u04', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
let uid = 0;
const photo = (name, x, y, w, h, r = 5) => { const id = `c4p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="https://docssam1.github.io/science-lab-assets/textbook/s42-u04/${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5, sub = 10.4, cols = list.length } = {}) => {
  const rows = Math.ceil(list.length / cols), cw = (w - gap * (cols - 1)) / cols;
  return svg(w, rows * h + (rows - 1) * gap, list.map(([name, a, b], i) => {
    const x = (i % cols) * (cw + gap), y = Math.floor(i / cols) * (h + gap), foot = b ? 34 : a ? 21 : 0, isP = name.startsWith('ph-');
    return panel(x, y, cw, h) + (isP ? photo(name, x, y, cw, h - foot, 5) : put.fit(name, x + 6, y + 6, cw - 12, h - foot - 9).g)
      + (a ? txt(x + cw / 2, y + h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) : '') + (b ? txt(x + cw / 2, y + h - 6, b, { size: sub, w: 500, fill: C.soft }) : '');
  }).join(''));
};
// 기호가 붙은 문제용 그림
const marked = (names, marks, { w = 300, h = 130, cols = names.length } = {}) => {
  const rows = Math.ceil(names.length / cols), cw = (w - 6 * (cols - 1)) / cols, ch = (h - 6 * (rows - 1)) / rows;
  return svg(w, h, names.map((n, i) => { const x = (i % cols) * (cw + 6), y = Math.floor(i / cols) * (ch + 6); return panel(x, y, cw, ch) + put.fit(n, x + 5, y + 17, cw - 10, ch - 22).g + mark(x + 6, y + 14, marks[i]); }).join(''));
};
const side = (p, k, x, y, t, d) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }) + (d ? txt(x, y + 14, d, { size: 10.4, w: 500, fill: C.soft, anchor: a }) : ''); };
const one = (name, w, h, pw = w - 8) => svg(w, h, put.fit(name, (w - pw) / 2, 2, pw, h - 4).g);

export const FIG = {
  // ── 날씨와 기후
  clothes: () => row([['cl-day', '오늘 날씨에 맞춰 준비한 것', '비옷, 우산, 장화'], ['cl-year', '한 지역의 기후에 맞춰 준비한 것', '계절마다 다른 옷']], { h: 150 }),
  clothesQ: () => marked(['cl-day', 'cl-year'], ['(가)', '(나)'], { h: 128 }),
  normal: () => {
    const base = 130, H = v => v * 7, bar = (x, v, t, fill) => `<rect x="${x}" y="${base - H(v)}" width="54" height="${H(v)}" rx="3" fill="${fill}"/>${label(x + 27, base - H(v) - 6, v + ' ℃')}${label(x + 27, base + 15, t)}`;
    return svg(300, 150, `${panel(0, 0, 300, 150)}<path d="M40 ${base}H260" stroke="${C.ink}" stroke-width="1"/>${bar(78, 12.5, '평년', '#c9bda2')}${bar(172, 14.5, '2024년', '#c8622e')}`);
  },
  // ── 기후변화 현상
  events: () => row([['ev-heat', '폭염', '아주 심한 더위'], ['ev-flood', '홍수', '물이 넘쳐 잠김'], ['ev-drought', '가뭄', '오래 비가 안 옴'], ['ev-snow', '폭설', '큰눈']], { h: 130 }),
  eventsQ: () => marked(['ev-flood', 'ev-drought'], ['(가)', '(나)'], { h: 134 }),
  heatQ: () => one('ev-heat', 300, 150, 190),
  // ── 바닷물 높이 실험
  seaKit: () => {
    const p = put.fit('sea-kit', 82, 8, 316, 118);
    return svg(480, 140, `${p.g}${side(p, 'box', 70, 52, '투명한 통', '')}${side(p, 'cup', 204, 14, '눈금이 있는 물컵', '')}${side(p, 'clay', 416, 40, '흙이나 점토', '')}${side(p, 'homes', 290, 132, '작은 집', '')}${side(p, 'ruler', 416, 112, '자', '')}`);
  },
  seaStart: () => { const p = put.fit('sea-0', 84, 2, 312, 184); return svg(480, 190, `${p.g}${side(p, 'low', 64, 40, '낮은 곳의 집', '')}${side(p, 'road', 404, 100, '길', '')}${side(p, 'high', 414, 24, '높은 곳의 집', '')}${side(p, 'level', 70, 170, '자', '물의 높이를 재요')}`); },
  seaSteps: () => marked(['sea-2', 'sea-4', 'sea-6'], ['2 cm', '4 cm', '6 cm'], { w: 480, h: 112 }),
  seaQ: () => marked(['sea-6', 'sea-2', 'sea-4'], ['(가)', '(나)', '(다)'], { w: 220, h: 330, cols: 1 }),
  sea4Q: () => one('sea-4', 300, 164, 270),
  seaWallQ: () => marked(['sea-4', 'sea-wall'], ['(가) 둑이 없을 때', '(나) 둑을 세웠을 때'], { w: 220, h: 236, cols: 1 }),
  sea2Q: () => one('sea-2', 300, 164, 270),
  // ── 영향
  effects: () => row([['ph-bear', '북극곰', '바다 얼음이 줄어요'], ['ph-coral', '산호', '하얗게 변해요'], ['ph-abies', '구상나무의 솔방울', '높은 산의 나무'], ['ph-apple', '사과', '기르는 곳이 달라져요']], { h: 142 }),
  places: () => row([['im-coast', '바닷가 마을', '땅과 집이 잠겨요'], ['im-field', '논밭', '작물이 말라요']], { h: 128 }),
  bearQ: () => svg(300, 170, photo('ph-bear', 0, 0, 300, 170)),
  // ── 사람의 활동
  human: () => row([['hu-plant', '공장과 발전소', '석탄 등을 태워요'], ['hu-cars', '자동차', '기름을 태워요'], ['hu-home', '집의 전기 기구', '전기를 써요'], ['hu-cut', '숲 베기', '나무가 줄어요']], { h: 138 }),
  causeSum: () => row([['hu-plant', '석탄 태우기'], ['hu-cars', '자동차 타기'], ['do-walk', '걷기'], ['en-solar', '햇빛 이용하기']]),
  humanQ: () => marked(['hu-plant', 'hu-cars', 'hu-home', 'hu-cut'], ['(가)', '(나)', '(다)', '(라)'], { cols: 2, h: 210 }),
  cutQ: () => one('hu-cut', 300, 130, 230),
  // ── 줄이는 생활
  actions: () => row([['do-light', '불 끄기'], ['do-walk', '걸어 다니기'], ['do-bus', '버스 타기'], ['do-bike', '자전거 타기'], ['do-cup', '물병과 장바구니'], ['do-plate', '남김없이 먹기'], ['do-sort', '나누어 버리기'], ['do-plant', '나무 심기']], { cols: 4, h: 104, size: 11.5 }),
  actionsQ: () => marked(['do-walk', 'do-cup', 'do-light', 'do-bus'], ['(가)', '(나)', '(다)', '(라)'], { cols: 2, h: 196 }),
  // ── 재생 에너지
  energy: () => row([['en-solar', '태양광 발전', '햇빛으로 전기를 만들어요'], ['en-wind', '풍력 발전', '바람으로 전기를 만들어요']], { h: 160 }),
  energyQ: () => marked(['en-solar', 'en-wind'], ['(가)', '(나)'], { h: 134 }),
  // ── 대비
  adapt: () => row([['ad-shade', '그늘막', '폭염'], ['ad-drink', '물 자주 마시기', '폭염'], ['ad-tank', '빗물 저장 통', '가뭄'], ['ad-barrier', '물막이판, 모래주머니', '홍수'], ['ad-high', '높은 곳으로 피하기', '홍수'], ['ad-seawall', '둑과 방파제', '바닷물']], { cols: 3, h: 122, size: 11.5 }),
  adaptQ: () => marked(['ad-shade', 'ad-barrier', 'ad-tank', 'ad-drink'], ['(가)', '(나)', '(다)', '(라)'], { cols: 2, h: 200 }),
  alert: () => {
    const p = put.fit('ad-alert', 96, 4, 108, 196), [ax, ay] = p.at('a'), [bx, by] = p.at('b'), cx = (ax + bx) / 2;
    return svg(300, 204, `${p.g}${label(cx, ay + 40, '안전 안내 문자', { size: 11.5, fill: '#b9352e' })}${['오늘 낮', '폭염경보', '한낮에는', '바깥 활동을', '줄여 주세요'].map((t, i) => label(cx, ay + 66 + i * 19, t, { size: 11.5 })).join('')}`);
  },
  // ── 융합 읽기
  seville: () => { const p = put.fit('seville', 130, 2, 220, 268); return svg(480, 272, `${p.g}${side(p, 'cloth', 372, 60, '골목 위에 친 천', '')}${side(p, 'shade', 118, 170, '천이 만든 그늘', '')}`); },
  floatPair: () => svg(480, 188, [['float-low', 0, '평소'], ['float-high', 244, '강물이 불었을 때']].map(([n, x, t]) => { const p = put.fit(n, x + 4, 4, 228, 160); return panel(x, 0, 236, 188) + p.g + lead(p.at('pole'), x + 196, 16) + label(x + 200, 20, '기둥', { anchor: 'start' }) + label(x + 118, 180, t); }).join('')),
  // ── 창의 탐구
  make1: () => one('make1', 150, 92, 110), make2: () => one('make2', 150, 92, 110), make3: () => one('make3', 150, 92, 130), make4: () => one('make4', 150, 92, 140),
  testPair: () => row([['test-a', '바닥에 붙인 집'], ['test-b', '물에 뜨는 집']], { h: 120 }),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 100, '기후변화', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 기후변화와 영향', { fill: C.soft, size: 11 })}${label(393, 14, '02 기후변화에 대응', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '현상: 폭염, 가뭄, 홍수', { ...B, hide: true })}${node(0, 83, 168, '바닷물 높이 상승: 침수', B)}${node(0, 139, 168, '영향: 생물, 농사, 건강', B)}
      ${node(306, 27, 174, '온실가스 줄이기')}${node(306, 83, 174, '재생 에너지: 햇빛, 바람', { hide: true })}${node(306, 139, 174, '대비: 그늘막, 둑', { hide: true })}`);
  },
};
