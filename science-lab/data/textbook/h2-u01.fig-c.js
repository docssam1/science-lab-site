// h2-u01 개념 쪽 그림과 개념 지도.
import { C, svg, put, L, LS, LE, N, line, path, rect, dot, circ, tri, arw, curve, lead, chip, img, cover, atom, elec, tank, graph } from './h2-u01.figkit.js';

const G = '#2f6b4a', RED = '#c8352c', BLUE = '#1f5f9e';
const head = (x, y, w, t, fill = '#efe7d3') => rect(x, y, w, 20, fill, { rx: 4 }) + L(x + w / 2, y + 14.5, t, { size: 12.5, w: 800 });

// ── 개념 지도
const map = (o = {}) => {
  // 빈칸이 들어가는 말: 채운 지도는 한 줄 글, 빈칸 지도는 상자 + 뒤에 오는 말
  const word = (cx, y, key, val, pre = '', post = '', size = 12.5) => {
    if (!o.blank) return `<text x="${cx}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${C.ink}">${pre}<tspan fill="${G}" font-weight="800">${val}</tspan>${post}</text>`;
    const wp = pre ? 40 : 0, wq = post ? post.trim().length * 11 + 6 : 0, x = cx + (wp - wq) / 2;
    return (pre ? LE(x - 33, y, pre.trim(), N) : '') + rect(x - 29, y - 13, 58, 18, '#fff', { stroke: C.ink, sw: 1.1, rx: 3 }) + (o.answer ? L(x, y, val, { size: 12, w: 800, fill: RED }) : L(x, y, key, { size: 12.5, w: 800 })) + (post ? LS(x + 33, y, post.trim(), N) : '');
  };
  const box = (x, y, w, h, fill = '#fff') => rect(x, y, w, h, fill, { stroke: C.ink, sw: 1.1, rx: 7 });
  let s = '';
  // 윗줄: 지구와 생명
  s += box(4, 14, 100, 52, '#f6efdc') + L(54, 36, '지질시대', { size: 13, w: 800 }) + L(54, 54, '화석으로 안다', N);
  s += box(128, 14, 96, 52, '#f6efdc') + L(176, 36, '대멸종', { size: 13, w: 800 }) + L(176, 54, '환경의 큰 변화', N);
  s += box(248, 14, 112, 52, '#e6f0e2') + L(304, 33, '진화', { size: 13, w: 800 }) + word(304, 55, '㉠', '자연선택', '변이 + ', '', 12);
  s += box(384, 14, 92, 52, '#e6f0e2') + L(430, 36, '생물', { size: 13, w: 800 }) + L(430, 54, '다양성', { size: 13, w: 800 });
  s += arw(104, 40, 128, 40) + arw(224, 40, 248, 40) + arw(360, 40, 384, 40);
  // 가운데
  s += rect(176, 84, 128, 30, G, { rx: 15 }) + L(240, 104, '변화와 다양성', { size: 14, w: 800, fill: '#fff' });
  s += line(240, 84, 240, 66, { c: C.soft }) + line(206, 114, 90, 132, { c: C.soft }) + line(240, 114, 240, 132, { c: C.soft }) + line(274, 114, 390, 132, { c: C.soft });
  // 아랫줄: 물질의 변화
  s += box(4, 132, 150, 62, '#fbeee4') + L(79, 150, '산화·환원', { size: 13, w: 800 }) + L(79, 169, '산소의 이동', N) + word(79, 186, '㉡', '전자', '', '의 이동');
  s += box(166, 132, 148, 62, '#eef0fb') + L(240, 150, '산과 염기', { size: 13, w: 800 }) + L(240, 169, 'H⁺ + OH⁻ → H₂O', N) + word(240, 186, '㉢', '중화', '', ' 반응');
  s += box(326, 132, 150, 62, '#fdf3d8') + L(401, 150, '에너지의 출입', { size: 13, w: 800 }) + L(401, 169, '방출: 주위 온도 ↑', N) + L(401, 186, '흡수: 주위 온도 ↓', N);
  s += arw(314, 163, 326, 163, { head: 6 });
  s += curve(20, 132, 12, 100, 40, 68, { c: C.soft, dash: '4 3' }) + LS(24, 100, '광합성 → 대기의 산소', { size: 11.5, w: 600, fill: C.soft });
  return svg(480, 200, s);
};

// ── 1차시
const l1Fossils = () => {
  let s = head(4, 2, 288, '표준 화석 → 지층의 시대', '#f3e3c8') + head(304, 2, 172, '시상 화석 → 지층의 환경', '#dcecdc');
  [['fos-trilo', '삼엽충', 4], ['fos-ammo', '암모나이트', 100], ['fos-numm', '화폐석', 196], ['fos-coral', '산호', 304], ['fos-fern', '고사리', 392]].forEach(([n, t, x]) => {
    const w = x < 300 ? 96 : 84;
    s += img(n, x, 26, w, 64).g + L(x + w / 2, 104, t);
  });
  // 생존 기간
  const axis = (x0, x1, y) => arw(x0, y, x1, y, { w: 1.2, head: 6, half: 3 }) + LS(x0, y + 14, '과거', { size: 11.5, w: 600, fill: C.soft }) + LE(x1, y + 14, '현재', { size: 11.5, w: 600, fill: C.soft });
  s += LS(8, 122, '생존 기간', { size: 12, w: 800 }) + rect(132, 128, 40, 11, '#c9862f', { rx: 2 }) + axis(80, 288, 143) + L(152, 122, '짧다', { size: 12, w: 800 });
  s += rect(318, 128, 140, 11, '#4f9a63', { rx: 2 }) + axis(310, 474, 143) + L(388, 122, '길다', { size: 12, w: 800 });
  s += line(298, 26, 298, 216, { c: C.line, dash: '4 3' });
  // 분포(모식 지도: 둥근 지구와 화석이 나는 곳)
  const globe = (cx, cy, pts, color) => {
    let g = circ(cx, cy, 27, '#d6ebf7', { sw: 1.1 });
    g += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="27" fill="none" stroke="#a9c9de" stroke-width=".8"/>` + line(cx - 27, cy, cx + 27, cy, { c: '#a9c9de', w: .8 });
    g += `<path d="M${cx - 18} ${cy - 14}q10 -7 16 0t-4 10q-10 2 -12 -10z M${cx + 2} ${cy + 3}q12 -6 17 4t-10 14q-7 -6 -7 -18z M${cx + 6} ${cy - 19}q9 1 12 8t-9 4z" fill="#d9c79b" stroke="#a98f58" stroke-width=".7"/>`;
    for (const [dx, dy] of pts) g += circ(cx + dx, cy + dy, 2.6, color, { stroke: '#fff', sw: .6 });
    return g;
  };
  s += LS(8, 172, '분포 면적', { size: 12, w: 800 });
  s += globe(128, 186, [[-16, -11], [-8, -18], [-19, 4], [-9, 14], [1, -8], [3, 16], [12, -16], [17, 7], [11, 17], [-3, 2], [21, -4]], '#b5661f') + LS(162, 182, '넓다', { size: 12.5, w: 800 }) + LS(162, 199, '여러 곳에서 발견', N);
  s += globe(334, 186, [[-6, 0], [1, 2], [8, -1], [-12, 2], [4, -3]], '#2f7a45') + LS(368, 182, '좁다', { size: 12.5, w: 800 }) + LS(368, 199, '특정 환경에만', N);
  return svg(480, 220, s);
};
const l1Scale = () => {
  const x0 = 12, x1 = 468, X = v => x0 + (46 - v) / 46 * (x1 - x0), Z = v => 40 + (5.4 - v) / 5.4 * 400;
  const fill = ['#d9cfb8', '#9fc48a', '#f1c66a', '#e98f7a'];
  let s = LS(x0, 14, '지구의 역사 46억 년을 길이에 맞춰 나타낸 띠', { size: 12.5, w: 800 });
  const segs = [[46, 5.4], [5.4, 2.5], [2.5, 0.66], [0.66, 0]];
  segs.forEach(([a, b], i) => { s += rect(X(a), 40, X(b) - X(a), 30, fill[i], { stroke: C.ink, sw: .9 }); });
  s += L((X(46) + X(5.4)) / 2, 60, '선캄브리아 시대  88 %', { size: 13, w: 800 });
  s += LS(x0, 34, '46억 년 전', N) + L(X(5.4) - 6, 34, '5억 4천만', N) + LE(x1, 34, '현재', N) + line(X(5.4), 36, X(5.4), 40);
  // 마지막 5억 4천만 년을 크게
  s += line(X(5.4), 70, Z(5.4), 122, { c: C.soft, dash: '4 3' }) + line(X(0), 70, Z(0), 122, { c: C.soft, dash: '4 3' });
  s += L(306, 108, '마지막 5억 4천만 년을 늘려 보면', { size: 11.5, w: 600, fill: C.soft });
  [[5.4, 2.5, '고생대', '6 %', 1], [2.5, 0.66, '중생대', '4 %', 2], [0.66, 0, '신생대', '1 %', 3]].forEach(([a, b, n, p, i]) => {
    s += rect(Z(a), 122, Z(b) - Z(a), 46, fill[i], { stroke: C.ink, sw: 1 });
    const cx = (Z(a) + Z(b)) / 2;
    s += L(cx, 141, n, { size: 13, w: 800 }) + L(cx, 159, p, { size: 12.5, w: 700 });
  });
  for (const [v, t] of [[5.4, '5억 4천만 년 전'], [2.5, '2억 5천만 년 전'], [0.66, '6600만 년 전']]) s += line(Z(v), 168, Z(v), 180) + L(v === 0.66 ? Z(v) - 22 : Math.max(58, Z(v)), 194, t, N);
  s += line(Z(0), 168, Z(0), 180) + L(Z(0), 194, '현재', N);
  s += L(240, 214, '선캄브리아 88 %  ·  고생대 6 %  ·  중생대 4 %  ·  신생대 1 %', { size: 12, w: 700, fill: C.soft });
  return svg(480, 220, s);
};
const l1Eras = () => {
  const panel = (x, y, shot, era, lines, col, fx = 0.5) => {
    let g = rect(x, y, 236, 108, '#fbf7ec', { stroke: C.line, sw: 1, rx: 4 });
    g += cover(shot, x + 3, y + 3, 138, 102, fx, 0.6).g;
    g += rect(x + 146, y + 5, 86, 20, col, { rx: 4 }) + L(x + 189, y + 19.5, era, { size: 12.5, w: 800 });
    lines.forEach((t, i) => { g += L(x + 189, y + 43 + i * 17, t, N); });
    return g;
  };
  return svg(480, 220,
    panel(2, 1, 'era-pre', '선캄브리아', ['스트로마톨라이트', '에디아카라 생물', '산소가 늘기', '시작함'], '#d9cfb8') +
    panel(242, 1, 'era-paleo', '고생대', ['삼엽충·어류', '양치식물 숲', '오존층 형성', '말기 판게아'], '#bcd8ad') +
    panel(2, 111, 'era-meso', '중생대', ['공룡(파충류)', '암모나이트', '겉씨식물', '따뜻한 기후'], '#f3d491') +
    panel(242, 111, 'era-ceno', '신생대', ['매머드(포유류)', '속씨식물', '빙하기·간빙기', '인류 출현'], '#f0b3a3'));
};
const EXT = [[540, 60], [510, 170], [485, 200], [460, 440], [445, 450], [440, 330], [430, 360], [400, 420], [380, 430], [372, 330], [360, 340], [320, 380], [290, 390], [265, 420], [255, 410], [251, 190], [240, 220], [220, 300], [202, 310], [200, 230], [180, 330], [140, 420], [100, 520], [67, 620], [66, 520], [50, 650], [20, 780], [0, 880]];
const l1Extinct = () => {
  const l = 34, r = 14, t = 30, b = 34, W = 480, H = 220;
  const X = ma => l + (540 - ma) / 540 * (W - l - r), Y = n => H - b - n / 950 * (H - t - b);
  let s = '';
  [[540, 251, '고생대', '#e4f0dc'], [251, 66, '중생대', '#fbeccb'], [66, 0, '신생대', '#f8ded7']].forEach(([a, c, n, f]) => { s += rect(X(a), t - 6, X(c) - X(a), H - b - t + 6, f) + L((X(a) + X(c)) / 2, 17, n, { size: 12.5, w: 800 }); });
  s += arw(l, Y(0), W - 4, Y(0), { w: 1.4 }) + arw(l, Y(0), l, t - 14, { w: 1.4 }) + LS(4, 12, '과의 수', N);
  s += path(EXT.map(([m, n]) => [X(m), Y(n)]), { c: '#1f5f9e', w: 2.6 });
  [[440, 330, '㉠'], [372, 330, '㉡'], [251, 190, '㉢'], [200, 230, '㉣'], [66, 520, '㉤']].forEach(([m, n, k]) => { s += line(X(m), Y(n) + 4, X(m), Y(0), { c: RED, dash: '3 3', w: 1 }) + circ(X(m), Y(n) + 16, 9, '#fff', { stroke: RED, sw: 1.3 }) + L(X(m), Y(n) + 20, k, { size: 12, w: 800, fill: RED }); });
  [[440, '4.4억'], [372, '3.7억'], [251, '2.5억'], [200, '2억'], [66, '6600만']].forEach(([m, k]) => { s += line(X(m), Y(0), X(m), Y(0) + 4) + L(X(m), Y(0) + 16, k, N); });
  s += LE(W - 2, H - 4, '시간(년 전)', N) + LS(l, H - 4, '5.4억', N);
  return svg(W, H, s);
};

// ── 2차시
const l2Variation = () => {
  let s = head(4, 2, 252, '유전 변이 — 자손에게 전해진다', '#e2eedd') + head(264, 2, 212, '환경 변이 — 전해지지 않는다', '#f5e5d2');
  s += img('var-ladybugs', 6, 26, 248, 110).g + L(130, 148, '무당벌레: 개체마다 다른 색과 점 무늬', N);
  s += img('var-eyes', 16, 156, 228, 46).g + L(130, 215, '사람: 저마다 다른 눈동자 색', N);
  s += img('var-tan', 268, 32, 204, 52).g + L(370, 98, '햇볕에 탄 팔(가려진 곳은 그대로)', N);
  s += img('var-pruned', 300, 108, 140, 92).g + L(370, 215, '가지를 쳐서 달라진 나무 모양', N);
  s += line(260, 28, 260, 216, { c: C.line, dash: '4 3' });
  return svg(480, 220, s);
};
const bug = (n, x, y, s = 1) => img(n, x - 9 * s, y - 13 * s, 18 * s, 26 * s).g;
const l2Select = () => {
  const P = i => 2 + i * 121;
  let s = '';
  const titles = ['① 과잉 생산', '② 변이', '③ 생존 경쟁', '④ 자연선택'];
  const caps = [['살 수 있는 수보다', '많은 자손'], ['개체마다', '몸 색이 다름'], ['먹이와 살 자리를', '두고 다툼'], ['유리한 개체가', '자손을 더 남김']];
  for (let i = 0; i < 4; i++) {
    s += rect(P(i), 2, 112, 216, '#fbf7ec', { stroke: C.line, sw: 1, rx: 6 });
    s += rect(P(i) + 4, 6, 104, 20, '#e6f0e2', { rx: 4 }) + L(P(i) + 56, 20.5, titles[i], { size: 12.5, w: 800 });
    s += L(P(i) + 56, 193, caps[i][0], N) + L(P(i) + 56, 209, caps[i][1], N);
    if (i < 3) s += arw(P(i) + 113, 104, P(i) + 120.5, 104, { w: 2.4, head: 7, half: 4.5, c: G });
  }
  const cols = ['bug-green', 'bug-brown', 'bug-green', 'bug-orange', 'bug-green', 'bug-gray', 'bug-brown', 'bug-green', 'bug-orange', 'bug-green', 'bug-brown', 'bug-gray', 'bug-green', 'bug-green', 'bug-brown'];
  for (let k = 0; k < 15; k++) s += bug(cols[k], P(0) + 20 + (k % 4) * 24 + (Math.floor(k / 4) % 2) * 6, 46 + Math.floor(k / 4) * 36, 1.05);
  [['bug-green', '초록'], ['bug-brown', '갈색'], ['bug-orange', '주황'], ['bug-gray', '회색']].forEach(([n, t], k) => { const x = P(1) + 32 + (k % 2) * 50, y = 62 + Math.floor(k / 2) * 72; s += bug(n, x, y, 2) + L(x, y + 40, t, N); });
  s += img('seed-small', P(2) + 32, 88, 48, 30).g;
  [['bug-green', 56, 50], ['bug-brown', 24, 70], ['bug-gray', 90, 72], ['bug-orange', 22, 124], ['bug-green', 56, 150], ['bug-brown', 90, 126]].forEach(([n, x, y]) => { s += bug(n, P(2) + x, y, 1.5); });
  s += L(P(2) + 56, 176, '먹이가 모자람', { size: 11.5, w: 700, fill: RED });
  const c4 = ['bug-green', 'bug-green', 'bug-brown', 'bug-green', 'bug-green', 'bug-green', 'bug-orange', 'bug-green', 'bug-green', 'bug-green', 'bug-brown', 'bug-green'];
  c4.forEach((n, k) => { s += bug(n, P(3) + 24 + (k % 3) * 32, 46 + Math.floor(k / 3) * 33, 1.2); });
  s += L(P(3) + 56, 176, '초록 잎에서 유리', { size: 11.5, w: 600, fill: C.soft });
  return svg(480, 220, s);
};
const l2Finch = () => {
  let s = L(240, 15, '먹는 먹이에 따라 알맞은 부리 모양이 다르다', { size: 12.5, w: 800 });
  const items = [['finch-a', '굵고 짧은 부리', 'seed-big', '크고 단단한 씨앗'], ['finch-b', '가늘고 뾰족한 부리', 'insect', '벌레'], ['finch-c', '중간 크기 부리', 'seed-small', '작은 씨앗'], ['finch-d', '길고 가는 부리', 'cactus', '선인장(꽃꿀·열매)']];
  items.forEach(([f, t, food, ft], i) => {
    const x = 2 + i * 120;
    s += rect(x, 24, 116, 194, '#fbf7ec', { stroke: C.line, sw: 1, rx: 6 });
    s += img(f, x + 9, 30, 98, 84).g + L(x + 58, 130, t, { size: 11.5, w: 800 });
    s += arw(x + 58, 136, x + 58, 152, { w: 2.2, c: G, head: 7, half: 4 });
    s += img(food, x + 14, 155, 88, 42).g + L(x + 58, 212, ft, N);
  });
  return svg(480, 220, s);
};
const l2Levels = () => {
  let s = head(4, 2, 144, '유전적 다양성', '#e2eedd') + head(156, 2, 150, '종 다양성', '#f5e5d2') + head(314, 2, 162, '생태계 다양성', '#dde9f5');
  s += img('clams', 6, 40, 140, 100).g + L(76, 172, '한 종(바지락)의', N) + L(76, 189, '여러 껍데기 무늬', N) + L(76, 214, '유전자가 다양하다', { size: 11.5, w: 800, fill: G });
  s += cover('eco-forest', 156, 28, 150, 128, 0.5, 0.6).g + L(231, 172, '한 숲에 사는', N) + L(231, 189, '여러 종', N) + L(231, 214, '종이 많고 고르다', { size: 11.5, w: 800, fill: '#9a5a1c' });
  s += cover('eco-forest', 314, 28, 80, 62, 0.5, 0.6).g + cover('eco-mudflat', 396, 28, 80, 62, 0.5, 0.6).g + cover('eco-river', 355, 94, 80, 62, 0.5, 0.6).g;
  s += chip(328, 82, '숲', { size: 11 }) + chip(415, 82, '갯벌', { size: 11 }) + chip(372, 148, '하천', { size: 11 });
  s += L(395, 172, '숲·갯벌·하천 등', N) + L(395, 189, '여러 생태계', N) + L(395, 214, '생태계가 다양하다', { size: 11.5, w: 800, fill: BLUE });
  return svg(480, 220, s);
};
const l2Protect = () => {
  let s = '';
  s += img('wildbridge', 4, 2, 214, 110).g + L(111, 124, '생태 통로: 잘린 서식지 잇기', N);
  s += img('seedbank', 250, 4, 226, 108).g + L(363, 124, '종자 은행: 씨앗 보관', N);
  const p = img('signs', 22, 128, 436, 90), a = p.at('a'), b = p.at('b');
  s += p.g + L(a[0], a[1] - 2, '보호 구역', { size: 13, w: 800, fill: G }) + L(a[0], a[1] + 15, '국립공원 지정', N);
  s += L(b[0], b[1] - 2, '방생 금지', { size: 13, w: 800, fill: RED }) + L(b[0], b[1] + 15, '외래종 관리', N);
  return svg(480, 220, s);
};

// ── 3차시
const l3Oxygen = () => {
  let s = '';
  const cuo = (x, y) => atom(x, y, 'Cu', 17) + atom(x + 24, y, 'O', 12);
  const co2 = (x, y) => atom(x, y, 'C', 13) + atom(x - 23, y, 'O', 12) + atom(x + 23, y, 'O', 12);
  s += rect(4, 26, 208, 132, '#fbf7ec', { stroke: C.line, rx: 8 }) + rect(268, 26, 208, 132, '#fbf7ec', { stroke: C.line, rx: 8 });
  s += L(108, 20, '반응 전', { size: 12.5, w: 800 }) + L(372, 20, '반응 후', { size: 12.5, w: 800 });
  s += cuo(34, 62) + cuo(34, 122) + L(56, 150, '산화 구리(Ⅱ)', N) + L(92, 96, '+', { size: 18 }) + atom(152, 92, 'C', 13) + L(152, 126, '탄소', N);
  s += arw(216, 92, 262, 92, { w: 3, head: 10, half: 6 }) + L(239, 82, '가열', N);
  s += atom(302, 62, 'Cu', 17) + atom(302, 122, 'Cu', 17) + L(302, 150, '구리', N) + L(346, 96, '+', { size: 18 }) + co2(416, 92) + L(416, 126, '이산화 탄소', N);
  s += curve(64, 52, 108, 30, 144, 80, { c: RED, w: 2.2, head: 9, half: 5 }) + curve(68, 115, 112, 122, 142, 101, { c: RED, w: 2.2, head: 9, half: 5 }) + L(112, 36, '산소 이동', { size: 12, w: 800, fill: RED });
  s += rect(4, 166, 232, 26, '#fbeee4', { rx: 6 }) + L(120, 184, '탄소: 산소를 얻음 → 산화', { size: 12.5, w: 800, fill: RED });
  s += rect(244, 166, 232, 26, '#e6eef8', { rx: 6 }) + L(360, 184, '산화 구리: 산소를 잃음 → 환원', { size: 12.5, w: 800, fill: BLUE });
  s += L(240, 213, '2CuO + C → 2Cu + CO₂', { size: 14, w: 800 });
  return svg(480, 220, s);
};
const l3Silver = () => {
  let s = img('silver-before', 2, 4, 108, 98).g + L(56, 114, '처음: 무색', N) + arw(56, 118, 56, 130, { w: 2, head: 6 }) + img('silver-after', 2, 132, 108, 72).g + L(56, 216, '나중: 푸른색·은', N);
  s += rect(120, 2, 358, 216, '#fbf7ec', { stroke: C.line, rx: 8 }) + L(299, 18, '구리줄 겉을 크게 본 모형', { size: 12, w: 800 });
  for (let i = 0; i < 2; i++) for (let j = 0; j < 7; j++) if (!(i === 1 && j === 1)) s += atom(140 + i * 24, 44 + j * 24, 'Cu', 12);
  s += rect(128, 30, 48, 170, 'none', { stroke: C.soft, sw: .8, rx: 6, dash: '3 3' }) + L(152, 214, '구리줄', N);
  s += circ(164, 68, 12, 'none', { stroke: C.soft, dash: '3 2' });
  s += curve(176, 62, 214, 40, 244, 48, { c: RED, w: 2 }) + atom(262, 50, 'Cu²⁺', 17) + LS(284, 44, 'Cu → Cu²⁺ + 2e⁻', { size: 12, w: 800, fill: RED }) + LS(284, 62, '전자를 잃음(산화)', N);
  s += atom(268, 112, 'Ag⁺', 15) + atom(268, 160, 'Ag⁺', 15);
  s += curve(178, 112, 215, 96, 248, 110, { c: BLUE, w: 2 }) + curve(178, 160, 215, 176, 248, 162, { c: BLUE, w: 2 }) + elec(206, 102) + elec(206, 170) + L(212, 91, 'e⁻', { size: 12, w: 800, fill: BLUE }) + L(212, 191, 'e⁻', { size: 12, w: 800, fill: BLUE });
  s += arw(288, 136, 320, 136, { w: 2.4, head: 8, half: 5 }) + atom(344, 122, 'Ag', 15) + atom(344, 152, 'Ag', 15) + L(344, 186, '은으로 붙음', N);
  s += LS(366, 112, '2Ag⁺ + 2e⁻', { size: 12, w: 800, fill: BLUE }) + LS(366, 129, '→ 2Ag', { size: 12, w: 800, fill: BLUE }) + LS(366, 150, '전자를 얻음', N) + LS(366, 166, '(환원)', N);
  s += L(299, 211, '전체: Cu + 2Ag⁺ → Cu²⁺ + 2Ag', { size: 13, w: 800 });
  return svg(480, 220, s);
};
const l3Furnace = () => {
  const p = img('furnace', 92, 2, 190, 216);
  const at = k => p.at(k);
  let s = p.g;
  const tagL = (k, y, t) => { const [x, yy] = at(k); return LE(84, y + 4, t, { size: 12, w: 700 }) + lead(x, yy, 88, y); };
  s += tagL('lime', 44, '석회석') + tagL('ore', 78, '철광석') + tagL('coke', 112, '코크스');
  const a = at('air'), aR = at('airR');
  s += arw(46, a[1], a[0] - 2, a[1], { c: RED, w: 2.6, head: 9, half: 5 }) + LE(84, a[1] + 18, '뜨거운 공기', N) + arw(316, aR[1], aR[0] + 2, aR[1], { c: RED, w: 2.6, head: 9, half: 5 });
  const [ix, iy] = at('tap'), [gx, gy] = at('gas');
  s += lead(ix, iy, 296, iy + 8) + LS(300, iy + 12, '녹은 철(쇳물)', { size: 12, w: 700 });
  s += arw(gx + 8, gy + 2, gx + 56, 12, { w: 2, head: 8 }) + LS(gx + 62, 16, '배기가스', N);
  s += rect(296, 30, 182, 54, '#fbeee4', { rx: 6 }) + L(387, 47, '① 코크스가 탄다', { size: 12, w: 800 }) + L(387, 63, '2C + O₂ → 2CO', { size: 12.5 }) + L(387, 78, 'C가 산소를 얻음', N);
  s += arw(387, 86, 387, 98, { w: 2.2, head: 7 });
  s += rect(296, 101, 182, 72, '#e6eef8', { rx: 6 }) + L(387, 118, '② CO가 산소를 빼앗음', { size: 12, w: 800 }) + L(387, 137, 'Fe₂O₃ + 3CO', { size: 12.5 }) + L(387, 153, '→ 2Fe + 3CO₂', { size: 12.5 }) + L(387, 168, '산화 철은 환원', N);
  return svg(480, 220, s);
};
const l3Protect = () => {
  let s = '';
  const tag = (x, y, t, col) => rect(x, y, 228, 18, col, { rx: 4 }) + L(x + 114, y + 13, t, N);
  s += img('nail-rust', 8, 6, 100, 30).g + img('nail-paint', 124, 6, 100, 30).g + L(58, 52, '그대로 두면 녹', N) + L(174, 52, '페인트 칠', N);
  s += tag(4, 60, '칠·기름: 산소와 물을 막는다', '#f5e5d2');
  s += img('plated', 30, 86, 176, 74).g + L(74, 176, '도금한 수도꼭지', N) + L(170, 176, '스테인리스 냄비', N) + tag(4, 196, '도금·합금: 산화에 강한 겉면', '#e2eedd');
  const p = img('ship-zinc', 244, 4, 232, 158), z = ['zinc1', 'zinc2', 'zinc3', 'zinc4'].map(k => p.at(k));
  s += p.g;
  for (const [x, y] of z) s += line(x, y + 4, 360, 176, { c: C.ink, w: .9 }) + dot(x, y + 4, 1.8);
  s += chip(360, 177, '아연 덩어리', { size: 11.5 });
  s += tag(248, 196, '아연이 먼저 산화되어 철을 지킨다', '#e6eef8');
  s += line(238, 6, 238, 214, { c: C.line, dash: '4 3' });
  return svg(480, 220, s);
};

// ── 4차시
const ions = (list, r = 13) => list.map(([x, y, k]) => atom(x, y, k, r)).join('');
const l4Ions = () => {
  let s = head(4, 2, 232, '산: 물에 녹아 H⁺를 내놓음', '#fbe3da') + head(244, 2, 232, '염기: 물에 녹아 OH⁻를 내놓음', '#dfe8fa');
  s += tank(30, 34, 180, 132) + tank(270, 34, 180, 132);
  s += ions([[62, 72, 'H⁺'], [118, 66, 'Cl⁻'], [170, 80, 'H⁺'], [82, 112, 'Cl⁻'], [134, 112, 'H⁺'], [186, 126, 'Cl⁻'], [58, 146, 'H⁺'], [128, 148, 'Cl⁻']], 14);
  s += ions([[300, 72, 'Na⁺'], [356, 64, 'OH⁻'], [414, 82, 'Na⁺'], [322, 114, 'OH⁻'], [374, 110, 'Na⁺'], [426, 126, 'OH⁻'], [300, 146, 'Na⁺'], [368, 148, 'OH⁻']], 14);
  s += L(120, 184, '묽은 염산  HCl → H⁺ + Cl⁻', { size: 12.5 }) + L(360, 184, '수산화 나트륨  NaOH → Na⁺ + OH⁻', { size: 12.5 });
  s += L(120, 206, '산의 공통 성질은 H⁺ 때문', { size: 12.5, w: 800, fill: RED }) + L(360, 206, '염기의 공통 성질은 OH⁻ 때문', { size: 12.5, w: 800, fill: BLUE });
  return svg(480, 220, s);
};
const PH = [[2, 'i1', '레몬즙'], [3, 'i2', '식초'], [5, 'i3', '커피'], [7, 'i4', '증류수'], [10, 'i5', '비눗물'], [12.5, 'i6', '표백제']];
const l4pH = () => {
  const p = img('ph-items', 4, 2, 472, 108), X = v => 22 + v / 14 * 436;
  let s = p.g;
  const cols = ['#d7301f', '#e8601c', '#f1932d', '#f6c141', '#f7e14c', '#cae150', '#90cf5b', '#4eb265', '#2f9e8f', '#2b83ba', '#3766b5', '#4a4fa8', '#5b3f99', '#5e2f86'];
  for (let i = 0; i < 14; i++) s += rect(X(i), 150, X(i + 1) - X(i), 26, cols[i]);
  s += rect(X(0), 150, X(14) - X(0), 26, 'none', { stroke: C.ink, sw: 1 });
  for (let v = 0; v <= 14; v++) s += line(X(v), 176, X(v), 180) + L(X(v), 192, String(v), N);
  for (const [v, k, t] of PH) { const [ix] = p.at(k), dx = X(v) - ix, n = Math.hypot(dx, 21); s += L(ix, 122, t, { size: 12, w: 800 }) + line(ix, 128, X(v), 149, { c: C.ink, w: 1 }) + tri(X(v), 150, dx / n, 21 / n, 7, 3.6, C.ink); }
  s += L(X(2.8), 213, '← 산성이 강함', { size: 12, w: 800, fill: RED }) + L(X(7), 213, 'pH 7 중성', { size: 12.5, w: 800, fill: G }) + L(X(11.2), 213, '염기성이 강함 →', { size: 12, w: 800, fill: BLUE });
  return svg(480, 220, s);
};
const water = (x, y, r = 11) => circ(x, y, r, '#cfe6f5') + L(x, y + 3, 'H₂O', { size: 9.2, w: 800 });
const beakerIons = (x, y, w, h, nH, nOH, nCl, nNa, nW) => {
  const list = [...Array(nH).fill('H⁺'), ...Array(nOH).fill('OH⁻'), ...Array(nCl).fill('Cl⁻'), ...Array(nNa).fill('Na⁺'), ...Array(nW).fill('H₂O')];
  const order = [[0, 0], [2, 0], [1, 1], [3, 1], [0, 2], [2, 2], [1, 3], [3, 3], [0, 4], [2, 4], [1, 0], [3, 0], [0, 1], [2, 1], [1, 2], [3, 2], [0, 3], [2, 3]];
  // 종류가 섞이도록 건너뛰며 놓는다
  const n = list.length, used = new Set(), mixed = [];
  for (let i = 0, k = 0; i < n; i++) { while (used.has(k)) k = (k + 1) % n; used.add(k); mixed.push(list[k]); k = (k + 3) % n; }
  let o = tank(x, y, w, h, { water: 0.93 });
  mixed.forEach((t, i) => { const [c, r] = order[i]; const cx = x + 14 + c * (w - 28) / 3, cy = y + 24 + r * (h - 38) / 4; o += t === 'H₂O' ? water(cx, cy) : atom(cx, cy, t, 11, { size: 9.2 }); });
  return o;
};
const l4Neutral = () => {
  let s = '';
  const data = [[3, 0, 3, 0, 0, '넣은 OH⁻ 0개', '산성'], [1, 0, 3, 2, 2, '넣은 OH⁻ 2개', '산성'], [0, 0, 3, 3, 3, '넣은 OH⁻ 3개', '중성'], [0, 2, 3, 5, 3, '넣은 OH⁻ 5개', '염기성']];
  data.forEach(([h, oh, cl, na, w, t, kind], i) => {
    const x = 6 + i * 120;
    s += L(x + 54, 16, t, { size: 12, w: 800 }) + beakerIons(x, 24, 108, 152, h, oh, cl, na, w);
    s += rect(x + 18, 182, 72, 20, kind === '산성' ? '#fbe3da' : kind === '중성' ? '#e2eedd' : '#dfe8fa', { rx: 4 }) + L(x + 54, 196.5, kind, { size: 12.5, w: 800 });
    if (i < 3) s += arw(x + 109, 100, x + 119, 100, { w: 2.4, head: 7, half: 4.5 });
  });
  s += L(240, 217, 'H⁺ 3개가 든 염산에 NaOH 수용액을 넣을 때 — H⁺와 OH⁻는 1 : 1로 만나 물(H₂O)이 된다', { size: 11.5, w: 600, fill: C.soft });
  return svg(480, 220, s);
};
const l4Temp = () => {
  const g = graph({ w: 480, h: 220, l: 70, r: 30, t: 26, b: 52, x0: 2, x1: 18, y0: 20, y1: 28, yname: '최고 온도(℃)', nums: false });
  const { X, Y } = g;
  let s = g.g;
  for (const v of [20, 22, 24, 26, 28]) s += line(X(2) - 3, Y(v), X(2), Y(v)) + LE(X(2) - 6, Y(v) + 4, String(v), N);
  const pts = [[4, 22.6], [8, 25.2], [10, 26.5], [12, 25.2], [16, 22.6]];
  s += path([[X(4), Y(22.6)], [X(10), Y(26.5)], [X(16), Y(22.6)]], { c: RED, w: 2.4 });
  for (const [v, t] of pts) { s += line(X(v), Y(20), X(v), Y(t), { c: '#b9ad90', dash: '3 3', w: 1 }) + circ(X(v), Y(t), 4.5, RED, { stroke: '#fff', sw: 1 }) + L(X(v) + (v < 10 ? -10 : v > 10 ? 10 : 0), Y(t) - 9, t.toFixed(1), { size: 12, w: 800 }); s += line(X(v), Y(20), X(v), Y(20) + 4) + L(X(v), Y(20) + 17, String(20 - v), { size: 12, w: 700 }) + L(X(v), Y(20) + 33, String(v), { size: 12, w: 700 }); }
  s += LS(8, Y(20) + 17, 'HCl(mL)', N) + LS(8, Y(20) + 33, 'NaOH(mL)', N);
  s += chip(X(14.7), Y(27), '중화점: 물이 가장 많이 생김', { size: 11.5 }) + lead(X(10) + 6, Y(26.7), X(12.4), Y(27));
  return svg(480, 220, s);
};
const l4Life = () => {
  let s = '';
  const cell = (x, y, name, title, how, col) => {
    s += rect(x, y, 236, 108, '#fbf7ec', { stroke: C.line, rx: 6 }) + img(name, x + 4, y + 6, 122, 96).g;
    s += rect(x + 128, y + 8, 104, 20, col, { rx: 4 }) + L(x + 180, y + 22, title, { size: 12, w: 800 });
    how.forEach((t, i) => { s += L(x + 180, y + 48 + i * 18, t, N); });
  };
  cell(2, 1, 'pills', '제산제', ['약한 염기로', '위산(산)의', '일부를 중화'], '#dfe8fa');
  cell(242, 1, 'lime-field', '밭에 석회', ['산성이 된 흙에', '염기인 석회를', '뿌린다'], '#dfe8fa');
  cell(2, 111, 'fish-lemon', '생선에 레몬즙', ['레몬즙(산)이', '비린내(염기성)를', '줄인다'], '#fbe3da');
  cell(242, 111, 'chimney', '배기가스 거르기', ['석회 성분(염기)이', '산성 물질을', '없앤다'], '#dfe8fa');
  return svg(480, 220, s);
};
const l4Energy = () => {
  let s = head(4, 2, 232, '열을 내놓는 변화(주위 온도 ↑)', '#fbe3da') + head(244, 2, 232, '열을 흡수하는 변화(주위 온도 ↓)', '#dfe8fa');
  const rays = (cx, cy, out, c) => [[-1, -1], [1, -1]].map(([a, b]) => { const p0 = [cx + a * 20, cy + b * 4], p1 = [cx + a * 32, cy + b * 16]; return out ? arw(p0[0], p0[1], p1[0], p1[1], { c, w: 2.4, head: 7, half: 4 }) : arw(p1[0], p1[1], p0[0], p0[1], { c, w: 2.4, head: 7, half: 4 }); }).join('');
  const cell = (x, name, t, t2, out) => {
    s += img(name, x + 3, 64, 72, 96).g + rays(x + 39, 54, out, out ? RED : BLUE) + L(x + 39, 183, t, { size: 12, w: 800 }) + L(x + 39, 201, t2, { size: 11.5, w: 600 });
  };
  cell(2, 'campfire', '연소', '나무가 탐', true);
  cell(80, 'cylinders', '중화', '산 + 염기', true);
  cell(158, 'heatbox', '산화 칼슘', '+ 물', true);
  cell(242, 'icepack', '냉찜질 팩', '물에 녹음', false);
  cell(320, 'sweat', '땀의 증발', '물 → 수증기', false);
  cell(398, 'leaf-sun', '광합성', '빛에너지', false);
  s += line(240, 26, 240, 216, { c: C.line, dash: '4 3' });
  return svg(480, 220, s);
};

export const FIGC = { map, l1Fossils, l1Scale, l1Eras, l1Extinct, l2Variation, l2Select, l2Finch, l2Levels, l2Protect, l3Oxygen, l3Silver, l3Furnace, l3Protect, l4Ions, l4pH, l4Neutral, l4Temp, l4Life, l4Energy };
