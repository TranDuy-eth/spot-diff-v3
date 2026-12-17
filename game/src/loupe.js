import { PLATE_WIDTH, PLATE_HEIGHT } from './scene-art.js';

export const LOUPE_MAGNIFICATION = 2.5;
export const LOUPE_LENSES = [
  { name: 'Daylight', filter: 'none', tint: '#fff7de0a' },
  { name: 'Amber Raking', filter: 'contrast(1.22) sepia(.36) saturate(1.12)', tint: '#ffb55a29' },
  { name: 'Afterimage Cyan', filter: 'grayscale(.68) contrast(1.38)', tint: '#63dfff40' },
];
const LENS_RADIUS = 62;

/** Sample the same coordinates from each clean plate, synchronizing the two lenses. */
export function drawSynchronizedLoupe(context, art, point, lensIndex) {
  const r = LENS_RADIUS;
  const x = Math.max(r + 5, Math.min(PLATE_WIDTH - r - 5, point.x));
  const y = Math.max(r + 5, Math.min(PLATE_HEIGHT - r - 5, point.y));
  const zoom = LOUPE_MAGNIFICATION;
  const lens = LOUPE_LENSES[lensIndex];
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
  context.filter = lens.filter;
  context.drawImage(art, x - point.x * zoom, y - point.y * zoom, PLATE_WIDTH * zoom, PLATE_HEIGHT * zoom);
  context.filter = 'none';
  context.fillStyle = lens.tint;
  context.fillRect(x - r, y - r, r * 2, r * 2);
  const glass = context.createLinearGradient(x - r, y - r, x + r, y + r);
  glass.addColorStop(0, '#fffde699');
  glass.addColorStop(.33, '#fffde600');
  glass.addColorStop(.78, '#fffde600');
  glass.addColorStop(1, '#1a303b91');
  context.fillStyle = glass;
  context.fillRect(x - r, y - r, r * 2, r * 2);
  drawKeyboardReticle(context, x, y, true);
  context.restore();
  context.beginPath();
  context.arc(x, y, r, 0, Math.PI * 2);
  context.lineWidth = 7.5;
  context.strokeStyle = '#33251e';
  context.stroke();
  const brass = context.createLinearGradient(x - r, y - r, x + r, y + r);
  brass.addColorStop(0, '#fff5d0');
  brass.addColorStop(.28, '#f0c276');
  brass.addColorStop(.58, '#8c542e');
  brass.addColorStop(.82, '#ffe09c');
  brass.addColorStop(1, '#754e32');
  context.lineWidth = 4.2;
  context.strokeStyle = brass;
  context.stroke();
  context.beginPath();
  context.arc(x, y, r - 3.6, -2.5, -1.2);
  context.lineWidth = 1.4;
  context.strokeStyle = '#fffce6bb';
  context.stroke();
  context.beginPath();
  for (let tick = 0; tick < 24; tick++) {
    const a = tick * Math.PI / 12;
    const inner = r - (tick % 3 === 0 ? 5.5 : 3.2);
    context.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
    context.lineTo(x + Math.cos(a) * (r + 1.2), y + Math.sin(a) * (r + 1.2));
  }
  context.lineWidth = 1.1;
  context.strokeStyle = '#2d2018cc';
  context.stroke();
}

export function drawKeyboardReticle(context, x, y, precise = false) {
  context.beginPath();
  for (const angle of [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2]) {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    context.moveTo(x + dx * 6, y + dy * 6);
    context.lineTo(x + dx * 17, y + dy * 17);
  }
  context.lineWidth = precise ? 3 : 5;
  context.strokeStyle = '#182c36';
  context.stroke();
  context.lineWidth = precise ? 1.2 : 2.3;
  context.strokeStyle = '#fff6cf';
  context.stroke();
}
