import { createSceneBrush } from './scene-art.js';

const TAU = Math.PI * 2;

export function getPressureLevel(seconds) {
  if (seconds < 20) return 'crimson';
  if (seconds < 45) return 'amber';
  return 'teal';
}

export function formatRemainingTime(seconds) {
  const rounded = Math.ceil(seconds);
  return `${Math.floor(rounded / 60)}:${String(rounded % 60).padStart(2, '0')}`;
}

/** Analog dial with minute-style ticks, a shrinking arc and a moving needle. */
export function drawCountdownDial(canvas, seconds, duration) {
  const context = canvas.getContext('2d');
  const colors = { teal: '#a4eddd', amber: '#ffcb7f', crimson: '#ff8293' };
  const color = colors[getPressureLevel(seconds)];
  const fraction = Math.max(0, Math.min(1, seconds / duration));
  const end = -Math.PI / 2 + TAU * fraction;
  const { ellipse, line } = createSceneBrush(context);
  context.clearRect(0, 0, 64, 64);
  ellipse(32, 32, 29, 29, '#101f27', '#426267', 4);
  context.beginPath();
  context.arc(32, 32, 29, -Math.PI / 2, end);
  context.strokeStyle = color;
  context.stroke();
  for (let tick = 0; tick < 12; tick++) {
    const angle = tick * TAU / 12;
    const inner = tick % 3 ? 21 : 18.5;
    const x = Math.cos(angle);
    const y = Math.sin(angle);
    line([32 + x * inner, 32 + y * inner, 32 + x * 23, 32 + y * 23], '#a6c0b9', tick % 3 ? 1 : 2);
  }
  line([32, 32, 32 + Math.cos(end) * 16, 32 + Math.sin(end) * 16], color, 2.8);
  ellipse(32, 32, 3, 3, color);
}
