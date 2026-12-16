const BADGE_INK = '#142e38';

/** Render a dark-backed label that remains readable over bright illustration details. */
export function paintOverlayTag(context, x, y, width, height, label, border, size, family = 'Segoe UI, sans-serif') {
  context.beginPath();
  context.roundRect(x - width / 2, y - height / 2, width, height, 5);
  context.fillStyle = BADGE_INK;
  context.fill();
  context.strokeStyle = border;
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = '#fff6e9';
  context.font = `bold ${size}px ${family}`;
  context.textBaseline = 'middle';
  context.textAlign = 'center';
  context.fillText(label, x, y + .5);
}
