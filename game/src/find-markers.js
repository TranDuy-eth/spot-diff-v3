import { PLATE_WIDTH, PLATE_HEIGHT } from './scene-art.js';
import { paintOverlayTag } from './overlay-art.js';

const MINT = '#a7ffe4';
const BRASS = '#ffe4a7';
const RING_RADIUS = 24;
const TAU = Math.PI * 2;

function circle(context, x, y, radius, fill, stroke, width = 1) {
  context.beginPath();
  context.arc(x, y, radius, 0, TAU);
  if (fill) {
    context.fillStyle = fill;
    context.fill();
  }
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = width;
    context.stroke();
  }
}

/** Paint the persistent dual-plate ring and its numbered check badge. */
export function drawFindMarker(context, find, latest) {
  const { x, y, number } = find;
  const color = latest ? MINT : BRASS;
  context.save();
  context.globalAlpha = latest ? 1 : .8;
  const glass = context.createRadialGradient(x, y, 7, x, y, RING_RADIUS);
  glass.addColorStop(0, '#dbffe900');
  glass.addColorStop(1, latest ? '#b1ffe627' : '#ffe6af19');
  circle(context, x, y, RING_RADIUS, glass, '#172329c9', 3.8);
  circle(context, x, y, RING_RADIUS, null, color, latest ? 2.3 : 1.55);
  const badgeX = x > PLATE_WIDTH - 38 ? x - 19 : x + 19;
  const badgeY = y < 34 ? y + 18 : y - 18;
  paintOverlayTag(context, badgeX, badgeY, 32, 15, `${number} ✓`, color, 11);
  context.restore();
}

export function drawFindBurst(context, find, age) {
  if (!find || age - find.at >= .75) return;
  const t = Math.max(0, (age - find.at) / .75);
  context.save();
  context.globalAlpha = (1 - t) * .76;
  circle(context, find.x, find.y, 26 + t * 23, null, '#e4ffdc', 1.8);
  context.restore();
}

export function drawFindLabel(context, find, age, side) {
  if (!find || find.side !== side || age - find.at > 1.9) return;
  const time = age - find.at;
  context.save();
  context.globalAlpha = Math.min(1, (1.9 - time) * 4);
  const label = find.label.toUpperCase();
  context.font = '850 14px Segoe UI, sans-serif';
  const width = Math.ceil(context.measureText(label).width) + 24;
  const left = Math.max(6, Math.min(find.x - width / 2, PLATE_WIDTH - width - 6));
  const top = find.y > 100 ? find.y - 67 - Math.min(12, time * 15) : find.y + 40;
  paintOverlayTag(context, left + width / 2, top + 13, width, 26, label, MINT, 14);
  context.restore();
}

export function drawMissRipple(context, miss, age, side) {
  if (!miss || side !== miss.side || age - miss.at >= 1.35) return;
  const t = (age - miss.at) / 1.35;
  const r = 11 + t * 52;
  const x = Math.max(26, Math.min(PLATE_WIDTH - 26, miss.x));
  const y = Math.max(16, Math.min(PLATE_HEIGHT - 18, miss.y - 24 - t * 13));
  context.save();
  context.globalAlpha = 1 - t * .76;
  circle(context, miss.x, miss.y, r, '#e8325833', '#4e182a', 8);
  circle(context, miss.x, miss.y, r, null, '#ff6b82', 4);
  circle(context, miss.x, miss.y, r + 11, null, '#fd96a9a4', 2);
  paintOverlayTag(context, x, y, 44, 26, '−4s', '#ff8a9d', 16);
  context.restore();
}
