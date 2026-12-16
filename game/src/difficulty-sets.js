/** Each set adds a tier of hand-authored differences to the same reference illustration. */
export const DIFFICULTY_SETS = [
  { name: 'Set I', count: 10, seconds: 135 },
  { name: 'Set II', count: 13, seconds: 125 },
  { name: 'Set III', count: 16, seconds: 115 },
];

export const DIFFERENCE_FAMILIES = {
  reflection: 'Reflection shift',
  count: 'Count change',
  angle: 'Angle change',
  trim: 'Trim change',
  shadow: 'Shadow shift',
  camouflage: 'Camouflage',
};

function authorDifference(id, x, y, family, detail, radius = 19) {
  return { id, x, y, family, detail, radius, label: DIFFERENCE_FAMILIES[family] };
}

/** Read each clue as [id, x, y, family, detail, radius]. */
export function authorDifferences(clues) {
  return clues.map(clue => authorDifference(...clue));
}

export function selectSetDifferences(world, setIndex) {
  return world.differences.slice(0, DIFFICULTY_SETS[setIndex].count);
}
