import { PLATE_WIDTH, PLATE_HEIGHT } from './scene-art.js';

export const SHUTTER_DURATION = .65;

export function createAfterimageShutter() {
  return { charges: 3, firedAt: -Infinity };
}

export function shutterIsOpen(hunt) {
  return hunt.age - hunt.shutter.firedAt < SHUTTER_DURATION;
}

export function fireAfterimageShutter(hunt) {
  const shutter = hunt.shutter;
  if (!shutter.charges || shutterIsOpen(hunt) || !['ready', 'live'].includes(hunt.phase)) return false;
  shutter.charges--;
  shutter.firedAt = hunt.age;
  hunt.phase = 'live';
  return true;
}

/** Register the opposite exposure in place, then fade back to the current plate. */
export function drawAfterimageShutter(context, opposite, hunt, reducedMotion) {
  if (!shutterIsOpen(hunt)) return false;
  const t = (hunt.age - hunt.shutter.firedAt) / SHUTTER_DURATION;
  context.save();
  context.globalAlpha = reducedMotion ? .72 : Math.min(1, (1 - t) * 3.4, t * 28);
  context.drawImage(opposite, 0, 0, PLATE_WIDTH, PLATE_HEIGHT);
  if (!reducedMotion) {
    const blade = Math.max(0, 1 - t * 8);
    context.globalAlpha = blade * .25;
    context.fillStyle = '#ffdb9b';
    context.fillRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    context.globalAlpha = .88;
    context.fillStyle = '#17191e';
    const height = blade * 78;
    context.fillRect(0, 0, PLATE_WIDTH, height);
    context.fillRect(0, PLATE_HEIGHT - height, PLATE_WIDTH, height);
  }
  context.restore();
  return true;
}
