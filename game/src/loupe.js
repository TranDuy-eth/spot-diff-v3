import { PLATE_WIDTH, PLATE_HEIGHT } from './scene-art.js';
import { paintOverlayTag } from './overlay-art.js';

export const LOUPE_MAGNIFICATION = 2.2;
const LENS_RADIUS = 56;

/** Sample the same coordinates from each clean plate, synchronizing the two lenses. */
export function drawSynchronizedLoupe(context, art, point) {
  const r = LENS_RADIUS;
  const x = Math.max(r + 5, Math.min(PLATE_WIDTH - r - 5, point.x));
  const y = Math.max(r + 5, Math.min(PLATE_HEIGHT - r - 5, point.y));
  const zoom = LOUPE_MAGNIFICATION;
  context.save();
  if (x !== point.x || y !== point.y) {
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineTo(x, y);
    context.strokeStyle = '#ecfff2';
    context.lineWidth = 2;
    context.stroke();
  }
  context.beginPath();
  context.arc(x, y, r, 0, Math.PI * 2);
  context.fillStyle = '#152b34';
  context.shadowColor = '#091528bd';
  context.shadowBlur = 12;
  context.shadowOffsetY = 5;
  context.fill();
  context.shadowColor = 'transparent';
  context.clip();
  context.drawImage(art, x - point.x * zoom, y - point.y * zoom, PLATE_WIDTH * zoom, PLATE_HEIGHT * zoom);
  context.beginPath();
  context.moveTo(x - 12, y);
  context.lineTo(x - 4, y);
  context.moveTo(x + 4, y);
  context.lineTo(x + 12, y);
  context.moveTo(x, y - 12);
  context.lineTo(x, y - 4);
  context.moveTo(x, y + 4);
  context.lineTo(x, y + 12);
  context.strokeStyle = '#132d38';
  context.lineWidth = 4;
  context.stroke();
  context.strokeStyle = '#f4f8dc';
  context.lineWidth = 1.6;
  context.stroke();
  context.restore();
  context.beginPath();
  context.arc(x, y, r, 0, Math.PI * 2);
  context.lineWidth = 8.5;
  context.strokeStyle = '#17333b';
  context.stroke();
  context.lineWidth = 4;
  context.strokeStyle = '#c8f5de';
  context.stroke();

  paintOverlayTag(context, x, y - r + 8, 40, 18, '2.2×', '#c8f5de', 12, 'Consolas');
}

export function drawKeyboardReticle(context, x, y) {
  context.beginPath();
  for (const angle of [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2]) {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    context.moveTo(x + dx * 6, y + dy * 6);
    context.lineTo(x + dx * 17, y + dy * 17);
  }
  context.lineWidth = 5;
  context.strokeStyle = '#182c36';
  context.stroke();
  context.lineWidth = 2.3;
  context.strokeStyle = '#fff6cf';
  context.stroke();
}
