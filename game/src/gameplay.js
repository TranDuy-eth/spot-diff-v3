import { DIFFICULTY_SETS, selectSetDifferences } from './difficulty-sets.js';
import { createAfterimageShutter } from './afterimage-shutter.js';
import { caseVerdict, talliedAnomalies } from './anomaly-ledger.js';

export const MISS_SECONDS = 4;
export const STARTING_HINTS = 3;
export const HINT_DURATION = 7;

export function createHunt(world, setIndex) {
  return {
    world,
    setIndex,
    differences: selectSetDifferences(world, setIndex),
    duration: DIFFICULTY_SETS[setIndex].seconds,
    time: DIFFICULTY_SETS[setIndex].seconds,
    age: 0,
    phase: 'ready',
    found: new Map(),
    lastFind: null,
    miss: null,
    hint: null,
    hints: STARTING_HINTS,
    shutter: createAfterimageShutter(),
    streak: 0,
    score: 0,
    clearBonus: 0,
  };
}

export function getStreakMultiplier(streak) {
  return Math.min(5, 1 + Math.floor(streak / 2));
}

export function advanceHuntClock(hunt, elapsed) {
  hunt.age += elapsed;
  if (hunt.phase !== 'live') return;
  const prior = Math.ceil(hunt.time);
  hunt.time = Math.max(0, hunt.time - elapsed);
  const next = Math.ceil(hunt.time);
  if (next === 0) {
    hunt.phase = 'expired';
    return 'expired';
  }
  if (next <= 15 && next !== prior) return 'tick';
}

export function inspectPlate(hunt, point, side) {
  if (hunt.phase === 'cleared' || hunt.phase === 'expired') return { type: 'finished' };
  hunt.phase = 'live';
  const target = hunt.differences.find(({ x, y, radius }) => Math.hypot(x - point.x, y - point.y) <= radius);
  if (!target) {
    hunt.miss = { ...point, side, at: hunt.age };
    hunt.time = Math.max(0, hunt.time - MISS_SECONDS);
    hunt.streak = 0;
    if (hunt.time === 0) hunt.phase = 'expired';
    return { type: 'miss' };
  }
  if (hunt.found.has(target.id)) return { type: 'duplicate' };
  const find = { ...target, number: hunt.found.size + 1, at: hunt.age, side };
  hunt.found.set(target.id, find);
  hunt.lastFind = find;
  if (hunt.hint?.target.id === target.id) hunt.hint = null;
  hunt.streak++;
  hunt.score += 100 * getStreakMultiplier(hunt.streak);
  const earnedHint = hunt.streak % 4 === 0;
  if (earnedHint) hunt.hints++;
  if (hunt.found.size === hunt.differences.length) {
    hunt.phase = 'cleared';
    hunt.clearBonus = Math.ceil(hunt.time) * 10;
    hunt.score += hunt.clearBonus;
    hunt.verdict = caseVerdict(talliedAnomalies(hunt.differences, hunt.found));
  }
  return { type: hunt.phase === 'cleared' ? 'clear' : 'find', find, earnedHint };
}

export function requestSearchHint(hunt) {
  if (!hunt.hints || hunt.phase === 'cleared' || hunt.phase === 'expired') return false;
  if (hunt.hint && hunt.age - hunt.hint.at < HINT_DURATION) return false;
  const remaining = hunt.differences.filter(difference => !hunt.found.has(difference.id));
  const target = remaining.find(difference => difference.family === 'count') ?? remaining[0];
  if (!target) return false;
  hunt.hints--;
  hunt.hint = { target, at: hunt.age };
  hunt.phase = 'live';
  return true;
}
