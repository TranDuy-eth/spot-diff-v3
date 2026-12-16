import { PLATE_WIDTH, PLATE_HEIGHT } from './scene-art.js';
import { HINT_DURATION } from './gameplay.js';

export function describeHintSector(hint) {
  const east = hint.target.x >= PLATE_WIDTH / 2;
  const south = hint.target.y >= PLATE_HEIGHT / 2;
  return { east, south, label: `${south ? 'S' : 'N'}${east ? 'E' : 'W'} quadrant · ${hint.target.label}` };
}

/** Wash a whole quadrant in amber. The sector depends only on its quadrant. */
export function drawHintSector(context, hint, age) {
  if (!hint || age - hint.at >= HINT_DURATION) return;
  const { east, south } = describeHintSector(hint);
  const width = PLATE_WIDTH / 2;
  const height = PLATE_HEIGHT / 2;
  const x = east ? width : 0;
  const y = south ? height : 0;
  const farX = east ? PLATE_WIDTH - 6 : 6;
  const farY = south ? PLATE_HEIGHT - 6 : 6;
  const fade = Math.min(1, (HINT_DURATION - (age - hint.at)) * 2);
  context.save();
  context.globalAlpha = fade;
  const wash = context.createLinearGradient(farX, farY, PLATE_WIDTH / 2, PLATE_HEIGHT / 2);
  wash.addColorStop(0, '#fbae3841');
  wash.addColorStop(1, '#ffda7819');
  context.fillStyle = wash;
  context.fillRect(x, y, width, height);
  context.strokeStyle = '#ffda86';
  context.lineWidth = 2;
  context.setLineDash([8, 6]);
  context.strokeRect(x + 3, y + 3, width - 6, height - 6);
  context.setLineDash([]);
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(farX, farY + (south ? -30 : 30));
  context.lineTo(farX, farY);
  context.lineTo(farX + (east ? -36 : 36), farY);
  context.stroke();
  context.restore();
}
