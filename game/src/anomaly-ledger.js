export const ANOMALY_FAMILIES = ['Reflection', 'Count', 'Angle', 'Trim', 'Shadow', 'Camouflage'];

export function talliedAnomalies(differences, found) {
  return ANOMALY_FAMILIES.map(name => {
    const clues = differences.filter(clue => clue.family === name.toLowerCase());
    const logged = clues.filter(clue => found.has(clue.id)).length;
    return { name, logged, total: clues.length };
  });
}

export function caseVerdict(ledger) {
  const most = Math.max(...ledger.map(family => family.total));
  return ledger.filter(family => family.total === most).map(family => family.name).join(' + ');
}
