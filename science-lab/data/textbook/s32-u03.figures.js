// 3-2 3단원 「소리의 성질」 교재 그림. 3D로 찍은 그림(tools/textbook-3d) 위에 이름표와 글자만 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s32-u03.shots.js';

const put = shots('s32-u03', SHOTS);
const GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const lead = ([x, y], tx, ty) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${C.ink}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${C.ink}"/>`;
// 이름표: 그림 자리(k)에서 (x, y)의 글자까지 선을 긋는다
const side = (p, k, x, y, t) => { const a = x < p.at(k)[0] ? 'end' : 'start'; return lead(p.at(k), x + (a === 'end' ? 4 : -4), y - 4) + label(x, y, t, { anchor: a }); };
const sign = (p, k, x, y, t) => lead(p.at(k), x, y) + tag(x, y, t);
const fitS = (n, x, y, w, h) => put.fit(n, x, y, w, h).g;
// 카드 한 줄. [[그림, 이름]]
const row = (list, { w = 480, h = 122, gap = 8, size = 11.5 } = {}) => { const cw = (w - gap * (list.length - 1)) / list.length; return svg(w, h, list.map(([n, a], i) => { const x = i * (cw + gap); return panel(x, 0, cw, h) + fitS(n, x + 7, 7, cw - 14, h - 33) + label(x + cw / 2, h - 9, a, { size }); }).join('')); };
// 문제용: (가)(나) 두 칸
const pair = (a, b, { w = 300, h = 122, ma = '(가)', mb = '(나)' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + fitS(n, x + 6, 22, cw - 12, h - 28) + label(x + 8, 16, m, { anchor: 'start' })).join('')); };
// 위아래로 긴 (가)(나)(다)
const stack = (list, { w = 300, ch = 66, size = 11.5 } = {}) => svg(w, list.length * (ch + 6) - 6, list.map(([n, m], i) => { const y = i * (ch + 6); return panel(0, y, w, ch) + fitS(n, 46, y + 4, w - 54, ch - 8) + label(22, y + ch / 2 + 4, m, { size }); }).join(''));

// 자 그림은 책상 모서리(c)를 같은 자리에 두어 내민 길이를 견주기 쉽게 한다
const rulers = (list, { w = 300, ch = 78, k = 26 } = {}) => svg(w, list.length * (ch + 6) - 6, list.map(([n, m], i) => { const y = i * (ch + 6); const p = put(n, 122, y + ch - 7, k); return panel(0, y, w, ch) + p.g + swing(p.at('tip')) + label(22, y + ch / 2 + 4, m); }).join(''));

// 두 그림을 같은 배율로 놓아 크기를 견줄 수 있게 한다
const same = (list, { w, h, k, base }) => { const cw = (w - 8) / 2; return svg(w, h, list.map(([n, m], i) => { const x = i * (cw + 8); return panel(x, 0, cw, h) + put(n, x + cw / 2, h - base, k).g + label(x + 8, 16, m, { anchor: 'start' }); }).join('')); };
// 위아래로 흔들리는 자리를 나타내는 굽은 화살표
const swing = ([x, y]) => `<g stroke="${C.ink}" stroke-width="1.3" fill="none"><path d="M${x + 7} ${y - 14}Q${x + 19} ${y} ${x + 7} ${y + 14}"/><path d="M${x + 7} ${y - 8}V${y - 14}H${x + 13}M${x + 7} ${y + 8}V${y + 14}H${x + 13}"/></g>`;
// 바닷속 바탕
const sea = (w, h) => `<defs><linearGradient id="s3sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4eef8"/><stop offset="1" stop-color="#6fb2d6"/></linearGradient></defs><rect width="${w}" height="${h}" rx="7" fill="url(#s3sea)"/><path d="M60 0L20 ${h * 0.7}L60 ${h * 0.7}L96 0ZM300 0L268 ${h * 0.55}L296 ${h * 0.55}L326 0Z" fill="#fff" opacity=".22"/><path d="M0 ${h - 16}Q${w * 0.25} ${h - 28} ${w * 0.5} ${h - 14}T${w} ${h - 20}V${h - 7}Q${w} ${h} ${w - 7} ${h}H7Q0 ${h} 0 ${h - 7}Z" fill="#3f7f9e"/>` + [[30, 34], [52, 24], [w - 36, 40], [w - 58, 22]].map(([x, t]) => `<path d="M${x} ${h - 14}q-9 ${-t / 3} 0 ${-t * 2 / 3}t0 ${-t * 2 / 3}" stroke="#2f6b4a" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('') + [[w * 0.8, 40, 3], [w * 0.83, 26, 4], [w * 0.78, 14, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="1.1"/>`).join('');

export const FIG = {
  // ── 소리와 떨림
  soundLab: () => row([['neck', '목에 손 대기'], ['drum-paper', '작은북 치기'], ['fork-water', '물에 소리굽쇠'], ['speaker-on', '스피커와 좁쌀']]),
  forkTwo: () => pair('fork-still', 'fork-water', { w: 480, h: 132, ma: '가만히 둔 소리굽쇠', mb: '소리가 나는 소리굽쇠' }),
  speakerTwo: () => pair('speaker-off', 'speaker-on', { w: 480, h: 130, ma: '소리를 끈 스피커', mb: '소리를 켠 스피커' }),
  triTwo: () => same([['tri-ring', '치고 그대로 두었을 때'], ['tri-hold', '손으로 잡았을 때']], { w: 480, h: 164, k: 30, base: 8 }),
  rubber: () => { const p = put.fit('rubber', 62, 2, 176, 118); return svg(300, 124, `${p.g}${side(p, 'band', 244, 24, '고무줄')}${side(p, 'box', 250, 108, '빈 상자')}`); },
  // ── 세기와 높낮이
  drumTwo: () => same([['drum-soft', '살살 칠 때'], ['drum-hard', '세게 칠 때']], { w: 480, h: 178, k: 39, base: 26 }),
  rulerTwo: () => rulers([['ruler-long', '길게'], ['ruler-short', '짧게']]),
  // 두 단으로 놓는 그림은 폭을 좁게 짜서 이름표가 작아지지 않게 한다
  xylo: () => { const p = put.fit('xylo', 4, 10, 212, 92); const a = p.at('long'), b = p.at('short'); return svg(220, 126, `${p.g}<path d="M${a[0]} 108V${a[1] + 26}M${b[0]} 108V${b[1] + 18}" stroke="${C.ink}" stroke-width=".9"/>${label(a[0] + 8, 121, '긴 음판')}${label(b[0] - 8, 121, '짧은 음판')}`); },
  pipes: () => { const p = put.fit('pipes', 50, 4, 118, 122); return svg(220, 130, `${p.g}${side(p, 'long', 38, 66, '긴 관')}${side(p, 'short', 174, 34, '짧은 관')}`); },
  // ── 전달
  talk: () => { const p = put.fit('talk', 50, 14, 380, 124); return svg(480, 146, `${p.g}${label(p.at('mouth')[0] - 34, 12, '말하는 사람')}${label(p.at('ear')[0] + 30, 12, '듣는 사람')}${label(p.at('air')[0], p.at('air')[1] + 46, '공기')}`); },
  vac: () => { const p = put.fit('vac-full', 46, 2, 84, 128); return svg(216, 134, `${p.g}${side(p, 'pump', 140, 26, '공기 빼는 손잡이')}${side(p, 'buzzer', 140, 104, '소리 상자')}`); },
  deskEar: () => { const p = put.fit('desk-ear', 40, 22, 400, 128); return svg(480, 158, `${p.g}${side(p, 'ear', 150, 14, '책상에 댄 귀')}${side(p, 'tap', 380, 14, '손톱으로 살살 긁기')}`); },
  tank: () => { const p = put.fit('tank', 40, 18, 400, 148); return svg(480, 170, `${p.g}${side(p, 'speaker', 132, 13, '물속 방수 소리 장치')}${side(p, 'water', 268, 13, '물')}${side(p, 'ear', 396, 13, '듣는 사람')}`); },
  phone: () => { const p = put.fit('phone', 30, 22, 420, 108); return svg(480, 150, `${p.g}${side(p, 'cup', 120, 14, '종이컵')}${side(p, 'string', 250, 14, '실')}${label(p.at('mouth')[0] - 14, 146, '말하기')}${label(p.at('ear')[0] + 14, 146, '듣기')}`); },
  phoneStates: () => stack([['ph-tight', '팽팽함'], ['ph-loose', '느슨함'], ['ph-pinch', '붙잡음']], { w: 240, ch: 78 }),
  cups: () => { const p = put.fit('cups', 62, 6, 190, 98); return svg(330, 112, `${p.g}${side(p, 'cup', 48, 30, '종이컵 2개')}${side(p, 'string', 270, 30, '실')}${side(p, 'clip', 270, 100, '클립 2개')}`); },
  // ── 소음
  roadWall: () => { const p = put.fit('road-wall', 56, 4, 290, 170); return svg(400, 178, `${p.g}${side(p, 'house', 354, 30, '집')}${side(p, 'wall', 354, 78, '방음벽')}${side(p, 'car', 62, 128, '자동차')}`); },
  noiseWays: () => row([['chair-cap', '의자 다리 덮개'], ['mat', '바닥 매트'], ['window-curtain', '두꺼운 커튼']], { h: 134 }),
  boxTwo: () => pair('box-open', 'box-cloth', { w: 300, h: 118, ma: '그대로', mb: '헝겊을 채움' }),
  // ── 문제 그림
  forkQ: () => pair('fork-water', 'fork-still', { h: 108 }),
  drumQ: () => same([['drum-hard', '(가)'], ['drum-soft', '(나)']], { w: 300, h: 126, k: 25, base: 17 }),
  spkQ: () => pair('speaker-off', 'speaker-on', { h: 122 }),
  triQ: () => same([['tri-ring', '(가)'], ['tri-hold', '(나)']], { w: 300, h: 134, k: 23.5, base: 6 }),
  rubberQ: () => svg(300, 130, fitS('rubber', 40, 4, 220, 122)),
  xyloQ: () => { const p = put.fit('xylo', 20, 26, 260, 106); return svg(300, 140, `${p.g}${[['long', '㉠'], ['b2', '㉡'], ['short', '㉢']].map(([k, t]) => { const [x] = p.at(k); return `<path d="M${x} ${p.at(k)[1] - 24}V20" stroke="${C.ink}" stroke-width=".9"/>` + tag(x, 12, t); }).join('')}`); },
  pipeQ: () => { const p = put.fit('pipes', 70, 4, 160, 140); const q = k => p.at(k); return svg(300, 150, `${p.g}${sign(p, 'long', 46, q('long')[1], '㉠')}${sign(p, 'short', 254, q('short')[1], '㉡')}`); },
  rulerQ: () => rulers([['ruler-short', '(가)'], ['ruler-long', '(나)'], ['ruler-mid', '(다)']]),
  talkQ: () => svg(300, 110, fitS('talk', 6, 4, 288, 102)),
  deskQ: () => svg(300, 110, fitS('desk-ear', 4, 4, 292, 102)),
  tankQ: () => { const p = put.fit('tank', 6, 4, 288, 122); return svg(300, 130, p.g); },
  phoneQ: () => { const p = put.fit('phone', 6, 30, 288, 84); return svg(300, 120, `${p.g}${sign(p, 'cup', p.at('cup')[0] + 10, 16, '㉠')}${sign(p, 'string', 150, 16, '㉡')}`); },
  phoneThreeQ: () => stack([['ph-loose', '㉠'], ['ph-tight', '㉡'], ['ph-pinch', '㉢']], { w: 260, ch: 78, size: 13 }),
  phoneWallQ: () => { const p = put.fit('phone-wall', 40, 4, 400, 210); return svg(480, 218, `${p.g}${side(p, 'wall', 370, 26, '벽 모서리')}`); },
  matQ: () => svg(300, 150, fitS('mat', 40, 2, 220, 146)),
  soundsQ: () => row([['xylo', ''], ['pipes', ''], ['drum-paper', '']], { w: 300, h: 92, gap: 6 }),
  optionsQ: () => row([['xylo', ''], ['drum-paper', ''], ['pipes', ''], ['ruler-mid', '']], { w: 300, h: 80, gap: 5 }),
  xyloKidQ: () => svg(300, 140, fitS('xylo-kid', 20, 2, 260, 136)),
  speakerQ: () => svg(300, 120, fitS('speaker-off', 50, 2, 200, 116)),
  roadQ: () => svg(300, 128, fitS('road-nowall', 2, 2, 296, 124)),
  noiseQ: () => svg(300, 196, [['road-wall', 0, 0, '㉠'], ['chair-cap', 153, 0, '㉡'], ['drum-hard', 0, 101, '㉢'], ['window-curtain', 153, 101, '㉣']].map(([n, x, y, t]) => panel(x, y, 147, 95) + fitS(n, x + 22, y + 5, 119, 85) + tag(x + 13, y + 13, t)).join('')),
  vacQ: () => svg(300, 140, fitS('vac-full', 100, 2, 100, 136)),
  chairQ: () => svg(300, 140, fitS('chair-cap', 60, 2, 180, 136)),
  // ── 융합 읽기
  bell: () => { const p = put.fit('bell', 118, 2, 244, 206); return svg(480, 212, `${p.g}${side(p, 'pipe', 118, 34, '소리 대롱')}${side(p, 'picture', 370, 92, '하늘 사람 무늬')}${side(p, 'spot', 370, 140, '치는 자리(연꽃 무늬)')}${side(p, 'log', 370, 188, '나무 막대')}${side(p, 'body', 118, 120, '청동 몸통')}`); },
  whale: () => { const p = put.fit('whale', 96, 16, 290, 180); return svg(480, 224, `${sea(480, 224)}${p.g}${side(p, 'head', 408, 24, '머리의 혹')}${side(p, 'belly', 408, 138, '배의 주름')}${side(p, 'fin', 122, 174, '긴 가슴지느러미')}`); },
  // ── 만들기
  make1: () => svg(150, 92, fitS('make1', 6, 2, 138, 88)), make2: () => svg(150, 92, fitS('make2', 6, 2, 138, 88)), make3: () => svg(150, 92, fitS('make3', 6, 2, 138, 88)), make4: () => svg(150, 92, fitS('make4', 20, 2, 110, 88)),
  drumDraw: () => svg(480, 182, [['살살 칠 때', 0], ['세게 칠 때', 244]].map(([t, x]) => `<rect x="${x + 1}" y="1" width="234" height="180" rx="7" fill="#fff" stroke="${C.ink}" stroke-width=".9" stroke-dasharray="4 3"/>` + label(x + 12, 20, t, { anchor: 'start' })).join('')),
  // ── 단원 정리
  sumShake: () => svg(160, 80, fitS('fork-water', 4, 2, 152, 76)),
  sumPitch: () => svg(160, 80, fitS('pipes', 20, 2, 120, 76)),
  sumDeliver: () => svg(220, 66, fitS('phone', 2, 2, 216, 62)),
  sumNoise: () => svg(160, 80, fitS('chair-cap', 24, 2, 112, 76)),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, [
      link(198, 88, 170, 30), link(198, 88, 170, 146), link(282, 88, 310, 30), link(282, 88, 310, 146),
      link(100, 30, 88, 30), link(100, 146, 88, 146), link(380, 30, 392, 30), link(380, 146, 392, 146),
      `<circle cx="240" cy="88" r="42" fill="#2f6b4a"/>`, txt(240, 92, '소리', { size: 15, w: 700, fill: '#fff' }),
      node(100, 17, 70, '떨림', { hide: true }), node(4, 17, 84, '떨면 남', B), node(4, 49, 84, '멈추면 그침', B),
      node(100, 133, 70, '성질', {}), node(4, 118, 84, '세기', B), node(4, 148, 84, '높낮이', { ...B, hide: true }),
      node(310, 17, 70, '전달', {}), node(392, 17, 84, '공기·물', B), node(392, 49, 84, '나무·실', { ...B, hide: true }),
      node(310, 133, 70, '소음', {}), node(392, 118, 84, '약하게 내기', B), node(392, 148, 84, '막아 주기', B),
    ].join(''));
  },
};
