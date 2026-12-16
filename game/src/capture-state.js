import { inspectPlate, requestSearchHint } from './gameplay.js';
import { PLATE_WIDTH, PLATE_HEIGHT } from './scene-art.js';
import { LOUPE_LENSES } from './loupe.js';

function boundedNumber(parameters, key, min, max, fallback, round = true) {
  const raw = parameters.get(key);
  if (raw === null || raw.trim() === '') return fallback;
  const number = Number(raw);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(min, Math.min(max, round ? Math.trunc(number) : number));
}

export function readHuntQuery(search) {
  const parameters = new URLSearchParams(search);
  return {
    worldIndex: boundedNumber(parameters, 'world', 1, 8, 1) - 1,
    setIndex: boundedNumber(parameters, 'set', 1, 3, 1) - 1,
    capture: parameters.get('shot') === '1',
    parameters,
  };
}

/** Rehearse a sequence through the normal game rules, then hold the visual clock for capture. */
export function rehearseCaptureState(hunt, cursor, parameters) {
  const count = boundedNumber(parameters, 'found', 0, hunt.differences.length, 0);
  const side = boundedNumber(parameters, 'side', 0, 1, 1);
  const selection = (parameters.get('order') ?? '').split(',').map(value => hunt.differences[Number(value) - 1]);
  const ordered = [...new Set([...selection.filter(Boolean), ...hunt.differences])];
  let outcome;
  for (const difference of ordered.slice(0, count)) {
    outcome = inspectPlate(hunt, difference, side);
    hunt.age += .92;
  }
  if (hunt.lastFind) hunt.lastFind.at = hunt.age - (parameters.get('label') === '1' ? .23 : 3);
  if (parameters.get('hint') === '1' && requestSearchHint(hunt)) {
    hunt.hint.at = hunt.age - .45;
    outcome = { type: 'hint' };
  }
  if (parameters.get('miss') === '1' && hunt.phase !== 'cleared') {
    const desired = {
      x: boundedNumber(parameters, 'mx', 5, PLATE_WIDTH - 5, 342),
      y: boundedNumber(parameters, 'my', 5, PLATE_HEIGHT - 5, 326),
    };
    const valid = point => hunt.differences.every(difference =>
      Math.hypot(difference.x - point.x, difference.y - point.y) > difference.radius);
    const point = valid(desired) ? desired : { x: 7, y: 7 };
    outcome = inspectPlate(hunt, point, side);
    hunt.miss.at = hunt.age - .32;
  }
  hunt.time = boundedNumber(parameters, 'time', 0, hunt.duration, hunt.time, false);
  if (hunt.time === 0 && hunt.phase !== 'cleared') hunt.phase = 'expired';
  cursor.zoom = parameters.get('loupe') === '1';
  cursor.lens = boundedNumber(parameters, 'lens', 0, LOUPE_LENSES.length - 1, 0);
  cursor.side = side;
  cursor.point.x = boundedNumber(parameters, 'x', 0, PLATE_WIDTH, 470);
  cursor.point.y = boundedNumber(parameters, 'y', 0, PLATE_HEIGHT, 300);
  return outcome;
}
