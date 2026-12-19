// park-wide.webp(2560 × 1440)의 열린 수면과 꽃밭. 지도와 같은 좌표·시계를 써서
// 화면을 끌거나 확대해도 물결과 날갯짓이 끊기지 않는다.
const pools = [
  [1331, 592, 24], [1340, 668, 19], [1535, 632, 17], [1183, 669, 15],
  [1362, 616, 17], [1403, 687, 16], [1289, 598, 16], [2155, 798, 18],
];
const flowers = [
  [751, 573, '#ffe9a3'], [860, 594, '#fffbea'], [1656, 576, '#fffbea'], [1712, 651, '#ffbe57'],
];
const { PI, sin, cos } = Math;

function visible(b, x, y, r) {
  return x + r > b.x && y + r > b.y && x - r < b.x + b.w && y - r < b.y + b.h;
}

function water(ctx, t, x, y, radius, seed) {
  // 잔물결은 바깥으로 갈수록 느려지고 낮아진다. 볕을 받은 일부만 반짝인다.
  const age = (t + seed * 3.7) % (8.2 + seed * 0.43);
  ctx.strokeStyle = '#ddf7fd';
  ctx.lineWidth = 1.15;
  for (let j = 0; j < 2; j++) {
    const f = (age - j * 0.33) / 2.2;
    if (f <= 0 || f >= 1) continue;
    const r = radius * f * (1.8 - 0.8 * f);
    ctx.globalAlpha = (0.55 - 0.17 * j) * sin(PI * f) * (1 - f);
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.46, 0, seed + 0.15, seed + 4.9);
    ctx.stroke();
  }
  ctx.fillStyle = '#fffbe2';
  for (let j = 0; j < 6; j++) {
    const a = seed * 5 + j * 2.4;
    const pulse = cos(a + t * (2.2 + j * 0.4));
    if (pulse < 0.68) continue;
    ctx.globalAlpha = (pulse - 0.68) * 2.2;
    const u = x + 0.85 * radius * sin(a) + 1.5 * sin(t + a);
    const v = y + 0.32 * radius * cos(a * 0.68) + sin(2 * t + a);
    ctx.fillRect(u - 2, v, 2.5 + 2 * sin(a * 8), 0.9);
  }
}

function butterfly(ctx, t, x, y, color) {
  // 완만한 이동 중 짧은 날갯짓을 섞고, 꽃에 머물 때는 날개를 살짝 접는다.
  const phase = t * 0.87 + 0.75 * sin(t * 0.97);
  const flap = cos(28 * t + 2 * sin(t * 3));
  const lift = 1 + 0.87 * cos(t * 0.97);
  x += 39 * sin(phase) + 8 * sin(phase * 2.7);
  y += 15 * cos(phase * 1.8) + 3 * sin(phase * 4) + 0.45 * flap;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = 0.19;
  ctx.fillStyle = '#372412';
  ctx.beginPath();
  ctx.ellipse(2 + lift * 4, 1 + lift * 3, 3, 1.6, 0, 0, PI * 2);
  ctx.fill();
  ctx.rotate(0.7 * sin(phase * 3) - phase);
  ctx.scale(0.57 + 0.21 * flap + 0.17 * lift, 1);
  ctx.globalAlpha = 0.96;
  ctx.fillStyle = color;
  ctx.strokeStyle = '#533918';
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(6, -7, 6, 0, 3, 0.5);
    ctx.bezierCurveTo(5, 4, 1, 4, 0, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.scale(-1, 1);
  }
  ctx.restore();
}

// 갈매기의 몸은 +x 방향. 지면과 나란한 날개 폭은 조감도의 원근에 맞춰 줄이고
// 위아래 날갯짓은 화면의 세로축에 투영한다. 활공 중에는 긴 날개 끝만 살짝 움직인다.
function gull(ctx, bounds, t, x, y, heading, size) {
  if (!visible(bounds, x, y, 90)) return;
  const beat = sin(t * 17) * Math.max(0, cos(t * 1.4)) ** 3;
  const bank = sin(t * 0.94) * 0.28;
  const span = 17 - 4 * beat * beat;
  ctx.save();
  ctx.translate(x, y - 1.1 * beat);
  ctx.scale(size, size);
  ctx.save();
  ctx.translate(39, 23);
  ctx.scale(0.9, 0.56);
  ctx.rotate(heading);
  ctx.globalAlpha = 0.17;
  ctx.fillStyle = '#142425';
  ctx.beginPath();
  ctx.moveTo(-6, -span);
  ctx.quadraticCurveTo(4, -12, 3, -2);
  ctx.quadraticCurveTo(13, 0, 3, 2);
  ctx.quadraticCurveTo(4, 12, -6, span);
  ctx.quadraticCurveTo(-1, 9, -3, 2);
  ctx.lineTo(-8, 2);
  ctx.lineTo(-8, -2);
  ctx.lineTo(-3, -2);
  ctx.quadraticCurveTo(-1, -9, -6, -span);
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
  for (let side = -1; side <= 1; side += 2) {
    // 날개의 안쪽 마디와 바깥 깃은 서로 다른 각도로 바뀐다.
    const tilt = bank + side * beat * 0.59;
    ctx.save();
    ctx.transform(cos(heading), sin(heading) * 0.62, -sin(heading), cos(heading) * 0.62 - tilt, 0, 0);
    ctx.scale(1, side);
    ctx.fillStyle = side === 1 ? '#ccd4db' : '#f3f3ec';
    ctx.beginPath();
    ctx.moveTo(1.75, 0);
    ctx.bezierCurveTo(4, 11, 3, 11, -6, span);
    ctx.quadraticCurveTo(-1.5, 10, -3, 0);
    ctx.fill();
    ctx.fillStyle = '#424850';
    ctx.beginPath();
    ctx.moveTo(-1.3, span - 3.5);
    ctx.lineTo(-6, span);
    ctx.lineTo(-3.6, span - 4);
    ctx.fill();
    ctx.restore();
  }
  ctx.rotate(Math.atan2(0.62 * sin(heading), cos(heading)));
  ctx.fillStyle = '#d8dfe3';
  ctx.beginPath();
  ctx.moveTo(-8, -2.2);
  ctx.lineTo(-1, 0);
  ctx.lineTo(-8, 2.2);
  ctx.fill();
  ctx.fillStyle = '#fffef2';
  ctx.beginPath();
  ctx.ellipse(-0.3, 0, 5.5, 1.9, 0, 0, PI * 2);
  ctx.ellipse(5.1, -0.2, 1.9, 1.35, 0, 0, PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e6a22b';
  ctx.fillRect(6.7, -0.45, 2.3, 0.9);
  ctx.restore();
}

export function drawNature(ctx, seconds, bounds) {
  ctx.save();
  for (let i = 0; i < pools.length; i++) {
    const [x, y, r] = pools[i];
    if (visible(bounds, x, y, r)) water(ctx, seconds, x, y, r, i);
  }
  for (let i = 0; i < flowers.length; i++) {
    const [x, y, color] = flowers[i];
    if (visible(bounds, x, y, 60)) butterfly(ctx, seconds + i * 5.37, x, y, color);
  }
  // 해변을 따라 한 쌍이 지나가고, 동쪽 해안에는 가끔 한 마리가 날아든다.
  const x = (seconds % 43) * 121 - 230;
  const y = 1248 - 114 * sin(x / 540);
  const heading = -0.34 * cos(x / 540);
  gull(ctx, bounds, seconds, x, y, heading, 1.12);
  gull(ctx, bounds, seconds + 3, x - 61, y + 44 + 13 * sin(seconds * 0.67), heading, 0.95);
  const v = ((seconds + 3) % 23) * 84 - 170;
  gull(ctx, bounds, seconds + 1, 2140 + v * 0.66, v, 1.18, 0.9);
  ctx.restore();
}
