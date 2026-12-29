// 3-1 4단원 「생물의 한살이」 교재 그림.
// 사진(ph-…)은 CC0 실물 사진(출처 science-lab-assets 저장소의 textbook/s31-u04/provenance.json), 나머지는 3D로 찍은 그림(tools/textbook-3d). 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s31-u04.shots.js';

const put = shots('s31-u04', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const left = (x, y, t, o = {}) => label(x, y, t, { anchor: 'start', ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.9" fill="${color}"/>`;
let uid = 0;
const photo = (name, x, y, w, h, r = 5) => { const id = `s31p${++uid}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="https://docssam1.github.io/science-lab-assets/textbook/s31-u04/${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; };
const pic = (n, x, y, w, h) => n.startsWith('ph-') ? photo(n, x, y, w, h) : put.fit(n, x, y, w, h).g;
const next = (x, y) => `<path d="M${x - 5} ${y - 5}L${x + 3} ${y}L${x - 5} ${y + 5}" fill="none" stroke="${G}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
// 차례가 있는 카드 줄. [[그림, 이름]] 사이에 화살표
const flow = (list, { w = 480, h = 110, gap = 16, size = 11.5, y0 = 0 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return list.map(([name, t], i) => { const x = i * (cw + gap), isP = name.startsWith('ph-'), fh = h - 21; return panel(x, y0, cw, h) + (isP ? photo(name, x, y0, cw, fh) : put.fit(name, x + 4, y0 + 5, cw - 8, fh - 8).g) + label(x + cw / 2, y0 + h - 6, t, { size }) + (i < n - 1 ? next(x + cw + gap / 2 + 1, y0 + fh / 2) : ''); }).join(''); };
const cards = (list, { w = 480, h = 112, gap = 9, size = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, t], i) => { const x = i * (cw + gap), foot = t ? 21 : 0; return panel(x, 0, cw, h) + (name.startsWith('ph-') ? photo(name, x, 0, cw, h - foot) : put.fit(name, x + 6, 6, cw - 12, h - foot - 10).g) + (t ? label(x + cw / 2, h - 6, t, { size }) : ''); }).join('')); };
// (가)(나) 두 칸
const two = (a, b, { w = 340, h = 150, ma = '(가)', mb = '(나)', ta = '', tb = '' } = {}) => { const cw = (w - 10) / 2; return svg(w, h, [[a, ma, ta, 0], [b, mb, tb, cw + 10]].map(([n, m, t, x]) => panel(x, 0, cw, h) + put.fit(n, x + 8, m ? 19 : 8, cw - 16, h - (m ? 19 : 8) - (t ? 22 : 8)).g + (m ? left(x + 8, 15, m) : '') + (t ? label(x + cw / 2, h - 7, t) : '')).join('')); };

export const FIG = {
  // ── 01 동물의 한살이
  observeFig: () => cards([['observe', '관찰하고 기록해요'], ['cage', '사육 상자']], { w: 360, h: 140, gap: 10 }),
  bflyCycle: () => svg(480, 116, flow([['egg', '알'], ['ph-larva', '애벌레'], ['ph-pupa', '번데기'], ['ph-adult', '어른벌레']], { h: 116, gap: 18 })),
  eggLarva: () => cards([['egg', '잎에 붙은 알'], ['ph-larva', '잎을 갉아 먹는 애벌레'], ['measure', '자로 몸길이 재기']], { w: 440, h: 118 }),
  lenGraph: () => { const d = [['처음', 2], ['5일 뒤', 8], ['10일 뒤', 18], ['15일 뒤', 26]], X = i => 92 + i * 104, Y = v => 108 - v * 3; return svg(480, 132, `${[0, 10, 20, 30].map(v => `<path d="M52 ${Y(v)}H452" stroke="#e2d9c6" stroke-width="1"/>${txt(44, Y(v) + 4, v, { size: 10.5, anchor: 'end', fill: C.soft })}`).join('')}${left(8, 11, '몸길이(mm)', { size: 10.5, fill: C.soft })}${d.map(([t, v], i) => `<rect x="${X(i) - 17}" y="${Y(v)}" width="34" height="${v * 3}" rx="3" fill="#8fb85a"/>${label(X(i), Y(v) - 5, '약 ' + v)}${label(X(i), 126, t, { size: 11 })}`).join('')}<path d="M52 108H452" stroke="${C.ink}" stroke-width="1.2"/>`); },
  withPupa: () => svg(480, 232, `${left(0, 12, '무당벌레')}${flow([['ph-lb-larva', '애벌레'], ['ph-lb-pupa', '번데기'], ['ph-lb-adult', '어른벌레']], { w: 480, h: 96, gap: 16, y0: 18, size: 11.5 })}${left(0, 130, '장수풍뎅이')}${flow([['ph-rb-larva', '애벌레'], ['rb-pupa', '번데기'], ['ph-rb-adult', '어른벌레']], { w: 480, h: 96, gap: 16, y0: 136, size: 11.5 })}`),
  noPupa: () => svg(480, 116, flow([['ph-mantis-egg', '사마귀 알집'], ['ph-mantis-nymph', '어린 사마귀'], ['ph-mantis', '어른 사마귀']], { h: 116, gap: 16 })),
  naiadFig: () => svg(340, 130, `${put.fit('naiad', 0, 2, 190, 126).g}${next(199, 65)}${photo('ph-dragonfly', 210, 8, 130, 112)}`),
  chickCycle: () => svg(480, 112, flow([['ph-eggshell', '알에서 깨어남'], ['ph-chicks', '병아리'], ['ph-hen', '다 자란 닭(암탉)']], { h: 112, gap: 20 })),
  frogCycle: () => svg(480, 108, flow([['frog-egg', '알'], ['tad1', '올챙이'], ['tad2', '뒷다리가 나요'], ['tad3', '앞다리가 나요'], ['frog', '개구리']], { h: 108, gap: 13, size: 11 })),
  dogFig: () => { const p = put.fit('dog-family', 66, 2, 330, 134); return svg(420, 138, `${p.g}${lead(p.at('mom'), 60, 30)}${label(56, 34, '어미 개', { anchor: 'end' })}${lead(p.at('pup'), 372, 40)}${label(376, 44, '강아지', { anchor: 'start' })}`); },
  stageQ: () => svg(340, 204, ['ph-larva', 'ph-adult', 'egg', 'ph-pupa'].map((n, i) => { const x = (i % 2) * 173, y = Math.floor(i / 2) * 105; return (n === 'egg' ? panel(x, y, 167, 99) + put.fit(n, x + 8, y + 6, 151, 87).g : photo(n, x, y, 167, 99)) + tag(x + 14, y + 14, '㉠㉡㉢㉣'[i]); }).join('')),
  youngQ: () => svg(340, 224, ['ph-lb-larva', 'ph-rb-larva', 'ph-mantis-nymph', 'ph-larva'].map((n, i) => { const x = (i % 2) * 173, y = Math.floor(i / 2) * 115; return photo(n, x, y, 167, 109) + tag(x + 14, y + 14, '㉠㉡㉢㉣'[i]); }).join('')),
  tadQ: () => svg(240, 140, panel(0, 0, 240, 140) + put.fit('tad1', 10, 6, 220, 128).g),
  compareQ: () => svg(330, 172, `${left(0, 12, '무당벌레')}${flow([['ph-lb-larva', '애벌레'], ['ph-lb-pupa', '번데기'], ['ph-lb-adult', '어른벌레']], { w: 330, h: 68, gap: 16, y0: 17, size: 11 })}${left(0, 101, '사마귀')}${flow([['ph-mantis-nymph', '애벌레'], ['ph-mantis', '어른벌레']], { w: 215, h: 66, gap: 16, y0: 106, size: 11 })}`),
  merianFig: () => svg(360, 188, put.fit('merian', 10, 2, 340, 184).g),

  // ── 02 식물의 한살이
  seedsFig: () => { const p = put.fit('seeds4', 4, 0, 472, 78); return svg(480, 98, p.g + [['bean', '강낭콩'], ['corn', '옥수수'], ['sun', '해바라기'], ['balsam', '봉선화']].map(([k, t]) => label(p.at(k)[0], 94, t)).join('')); },
  seedCutFig: () => { const p = put.fit('seed-cut', 58, 20, 364, 100); return svg(480, 146, `${p.g}${label(240, 12, '물에 불린 강낭콩 씨를 반으로 나눈 모습', { fill: C.soft, w: 600, size: 12.5 })}${lead(p.at('coat'), 66, 56)}${label(62, 61, '겉껍질', { anchor: 'end', size: 14 })}${lead(p.at('embryo'), 232, 126)}${label(240, 141, '싹과 뿌리가 될 부분', { size: 14 })}${lead(p.at('coty'), 424, 56)}${label(429, 61, '떡잎', { anchor: 'start', size: 14 })}`); },
  germFig: () => svg(480, 148, [['germ-dry', '(가) 마른 솜'], ['germ-water', '(나) 젖은 솜'], ['germ-cold', '(다) 젖은 솜, 냉장고']].map(([n, t], i) => { const x = i * 164; return panel(x, 0, 152, 148) + put.fit(n, x + 6, 6, 140, 112).g + label(x + 76, 139, t); }).join('')),
  germTempQ: () => two('germ-boxed', 'germ-cold', { w: 390, h: 140 }),
  germQ: () => two('germ-dry', 'germ-wet', { w: 390, h: 140 }),
  waterPots: () => two('pot-good', 'pot-dry', { w: 320, h: 150, ma: '', mb: '', ta: '물을 준 화분', tb: '물을 주지 않은 화분' }),
  sunPots: () => two('pot-good', 'pot-dark', { w: 320, h: 150, ma: '', mb: '', ta: '햇빛을 받음', tb: '상자로 가렸다가 꺼냄' }),
  sunQ: () => two('pot-good', 'pot-boxed', { w: 390, h: 156 }),
  planQ: () => two('pot-good', 'pot-good', { w: 340, h: 140 }),
  beanFlow: () => svg(480, 220, `${flow([['bean1', '씨'], ['bean2', '뿌리가 나와요'], ['bean3', '떡잎이 올라와요'], ['bean4', '본잎이 나와요']], { h: 106, gap: 16, size: 11 })}${flow([['bean5', '자라요'], ['bean6', '꽃이 피어요'], ['bean7', '꼬투리가 생겨요'], ['pod-open', '새 씨가 여물어요']], { h: 106, gap: 16, size: 11, y0: 114 })}`),
  podFig: () => { const p = put.fit('pod-open', 58, 2, 224, 90); return svg(340, 96, `${p.g}${lead(p.at('shell'), 58, 82)}${label(54, 87, '꼬투리', { anchor: 'end', size: 14 })}${lead(p.at('seed'), 290, 24)}${label(296, 29, '씨', { anchor: 'start', size: 14 })}`); },
  annualFig: () => cards([['ph-sf-flower', '해바라기'], ['ph-corn', '옥수수'], ['ph-balsam', '봉선화'], ['ph-foxtail', '강아지풀']], { h: 112 }),
  winterSpring: () => { const a = put.fit('winter', 4, 18, 232, 112), b = put.fit('spring', 244, 18, 232, 112);
    const pill = (p, k, dx, dy, t) => { const [x, y] = p.at(k), w = t.length * 9.6 + 12, cx = x + dx, cy = y + dy; return `<path d="M${x} ${y}L${cx} ${cy}" stroke="#fff" stroke-width="1.4" fill="none"/><circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/><rect x="${cx - w / 2}" y="${cy - 8}" width="${w}" height="16" rx="8" fill="#fff"/>${label(cx, cy + 4, t, { size: 11 })}`; };
    return svg(480, 136, `${panel(0, 0, 236, 136)}${panel(244, 0, 236, 136)}${a.g}${b.g}${label(118, 14, '겨울')}${label(362, 14, '봄')}${pill(a, 'seeds', 4, 24, '씨')}${pill(a, 'root', -54, 0, '살아 있는 뿌리')}${pill(b, 'sprout', 2, 26, '씨에서 난 싹')}${pill(b, 'root', -50, 8, '다시 자란 민들레')}`); },
  beanQ: () => svg(300, 240, ['bean4', 'bean7', 'bean2', 'bean6'].map((n, i) => { const x = (i % 2) * 153, y = Math.floor(i / 2) * 123; return panel(x, y, 147, 117) + put.fit(n, x + 6, y + 12, 135, 100).g + tag(x + 14, y + 14, '㉠㉡㉢㉣'[i]); }).join('')),
  beanMini: () => svg(480, 82, flow([['bean1', '씨'], ['bean2', '뿌리'], ['bean4', '본잎'], ['bean6', '꽃'], ['bean7', '꼬투리'], ['pod-open', '새 씨']], { h: 82, gap: 12, size: 11 })),
  lotusFig: () => svg(480, 150, flow([['dig', '흙 속의 연꽃 씨'], ['old-sprout', '싹이 튼 씨'], ['ph-lotus', '연꽃']], { h: 150, gap: 18 })),

  perennFig: () => cards([['ph-forsythia', '개나리'], ['ph-persimmon', '감나무'], ['ph-lotus', '연꽃'], ['ph-dandelion', '민들레']], { h: 100 }),

  // ── 문제 그림
  larvaQ: () => svg(300, 130, photo('ph-larva', 0, 0, 300, 130)),
  pupaQ: () => svg(220, 130, photo('ph-pupa', 40, 0, 140, 130)),
  henDogQ: () => svg(360, 130, `${photo('ph-hen-chicks', 0, 0, 176, 130)}${panel(184, 0, 176, 130)}${put.fit('dog-family', 188, 8, 168, 114).g}`),
  frogQ: () => svg(330, 112, `${panel(0, 0, 161, 112)}${put.fit('tad1', 4, 4, 153, 82).g}${label(80, 104, '올챙이')}${panel(169, 0, 161, 112)}${put.fit('frog', 173, 4, 153, 86).g}${label(249, 104, '개구리')}`),
  seedQ: () => svg(300, 120, put.fit('seeds4', 0, 20, 300, 80).g),
  recordQ: () => svg(200, 170, put.fit('pot-good', 20, 4, 160, 162).g),
  wiltQ: () => svg(180, 170, put.fit('pot-dry', 10, 4, 160, 162).g),
  dbQ: () => cards([['ph-dandelion', '민들레'], ['ph-balsam', '봉선화']], { w: 320, h: 116 }),

  sumCycle: () => svg(480, 100, flow([['egg', '알'], ['ph-larva', '애벌레'], ['ph-pupa', ''], ['ph-adult', '어른벌레']], { h: 100, gap: 18 })),
  sumBorn: () => svg(220, 78, `${photo('ph-eggshell', 0, 0, 104, 78)}${panel(116, 0, 104, 78)}${put.fit('dog-family', 118, 3, 100, 72).g}`),
  sumGrow: () => svg(220, 78, `${panel(0, 0, 104, 78)}${put.fit('germ-water', 4, 4, 96, 70).g}${panel(116, 0, 104, 78)}${put.fit('pot-good', 120, 3, 96, 73).g}`),

  // ── 창의 탐구·정리
  make1: () => svg(300, 190, put.fit('make1', 10, 6, 280, 178).g),
  make2: () => svg(300, 190, put.fit('make2', 10, 6, 280, 178).g),
  make3: () => svg(300, 190, put.fit('make3', 20, 4, 260, 182).g),
  wheel: () => svg(300, 190, put.fit('wheel', 20, 4, 260, 182).g),
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 182, 40)}${link(206, 96, 182, 96)}${link(206, 96, 182, 152)}${link(274, 96, 298, 40)}${link(274, 96, 298, 96)}${link(274, 96, 298, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '생물의', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '한살이', { size: 12, w: 700, fill: '#fff' })}
      ${label(91, 14, '01 동물의 한살이', { fill: C.soft, size: 11 })}${label(389, 14, '02 식물의 한살이', { fill: C.soft, size: 11 })}
      ${node(0, 27, 182, '번데기 있음: 나비, 무당벌레', { ...B, hide: true })}${node(0, 83, 182, '번데기 없음: 사마귀, 잠자리', B)}${node(0, 139, 182, '새끼를 낳음: 개', B)}
      ${node(298, 27, 182, '싹트기: 물, 알맞은 온도', { hide: true })}${node(298, 83, 182, '한해살이: 강낭콩, 벼')}${node(298, 139, 182, '여러해살이: 민들레, 개나리', { hide: true })}`);
  },
};
