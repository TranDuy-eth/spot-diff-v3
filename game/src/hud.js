import { DIFFICULTY_SETS } from './difficulty-sets.js';
import { getStreakMultiplier, HINT_DURATION } from './gameplay.js';
import { describeHintSector } from './hint-sector.js';
import { paintIllustratedPlate } from './renderer.js';
import { drawCountdownDial, formatRemainingTime, getPressureLevel } from './time-pressure.js';
import { shutterIsOpen } from './afterimage-shutter.js';
import { ANOMALY_FAMILIES, talliedAnomalies } from './anomaly-ledger.js';
import { LOUPE_LENSES } from './loupe.js';

/** Update the case file, live readout, tool states, and persistent dispatch bar. */
export function createHuntHud(document, worlds, actions) {
  const get = id => document.getElementById(id);
  const desk = get('desk');
  const dispatch = document.querySelector('.dispatch');
  const labels = {
    case: get('case-id'), title: get('world-name'), location: get('world-location'),
    time: get('time'), score: get('score'), streak: get('streak'), remaining: get('remaining'),
    found: get('found'), tally: get('tally'), charges: get('charges'), hint: get('hint'), zoom: get('zoom'),
    dispatchLabel: get('dispatch-label'), message: get('dispatch-message'), next: get('next'), dial: get('dial'),
  };
  let lastReadout = '';
  const shutter = get('shutter');
  const exposures = get('exposures');
  const lensName = get('lens-name');
  const families = ANOMALY_FAMILIES.map(name => {
    const item = document.createElement('li');
    const count = document.createElement('b');
    item.append(name, count);
    get('ledger-families').append(item);
    return { item, count };
  });
  const plateBuffer = document.createElement('canvas');
  plateBuffer.width = 600;
  plateBuffer.height = 450;

  function choice(parent, className, title, caption, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `choice ${className}`;
    const label = document.createElement('span');
    const small = document.createElement('small');
    const strong = document.createElement('strong');
    small.textContent = caption;
    strong.textContent = title;
    label.append(small, strong);
    button.append(label);
    button.addEventListener('click', action);
    parent.append(button);
    return button;
  }

  const cases = worlds.map((world, index) => {
    const button = choice(get('case-buttons'), 'case-choice', world.tab, String(index + 1).padStart(2, '0'), () => actions.chooseWorld(index));
    button.title = world.title;
    button.setAttribute('aria-label', `Case ${index + 1}, ${world.title}`);
    const thumbnail = document.createElement('canvas');
    thumbnail.width = 52;
    thumbnail.height = 56;
    thumbnail.setAttribute('aria-hidden', 'true');
    paintIllustratedPlate(plateBuffer, world, [], false);
    thumbnail.getContext('2d').drawImage(plateBuffer, 55, 24, 419, 395, 0, 0, 52, 56);
    button.prepend(thumbnail);
    return button;
  });
  const sets = DIFFICULTY_SETS.map((set, index) =>
    choice(get('set-buttons'), 'set-choice', set.name, `${set.count} TO FIND`, () => actions.chooseSet(index)));

  labels.hint.addEventListener('click', actions.hint);
  labels.zoom.addEventListener('click', actions.zoom);
  get('lens').addEventListener('click', actions.lens);
  shutter.addEventListener('click', actions.shutter);
  labels.next.addEventListener('click', actions.next);
  get('mute').addEventListener('click', actions.mute);

  function announce(label, message, tone = '') {
    dispatch.dataset.tone = tone;
    labels.dispatchLabel.textContent = label;
    labels.message.textContent = message;
  }

  function loadCase(hunt, worldIndex, clearedSets) {
    const { world, setIndex } = hunt;
    labels.case.textContent = `CASE ${String(worldIndex + 1).padStart(2, '0')}`;
    labels.title.textContent = world.title;
    labels.location.textContent = world.location;
    cases.forEach((button, index) => button.setAttribute('aria-pressed', String(index === worldIndex)));
    sets.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === setIndex));
      const complete = clearedSets.has(`${worldIndex}:${index}`);
      button.classList.toggle('cleared', complete);
      button.querySelector('small').textContent = complete ? '✓ CLEARED' : `${DIFFICULTY_SETS[index].count} TO FIND`;
    });
    labels.tally.replaceChildren(...hunt.differences.map(() => document.createElement('span')));
    lastReadout = '';
  }

  function reportHunt(hunt, outcome) {
    if (hunt.phase === 'expired') {
      announce('TIME UP', `Found ${hunt.found.size} of ${hunt.differences.length}. Press R to try this set again.`, 'miss');
    } else if (outcome?.type === 'clear') {
      announce('CASE VERDICT', `${hunt.verdict} pattern sealed · +${hunt.clearBonus} time bonus`, 'seal');
    } else if (outcome?.type === 'miss') {
      announce('TIME PENALTY', 'No difference here. −4 seconds and streak reset.', 'miss');
    } else if (outcome?.type === 'find') {
      const { detail, label } = outcome.find;
      announce(label.toUpperCase(), `${detail} matched on both plates.${outcome.earnedHint ? ' +1 hint earned.' : ''}`);
    } else if (outcome?.type === 'hint') {
      announce('QUADRANT HINT', describeHintSector(hunt.hint).label, 'hint');
    } else if (outcome?.type === 'duplicate') {
      announce('ALREADY LOGGED', 'That difference is already marked on both plates.');
    } else {
      announce('FIELD NOTE', 'Inspect a difference on either plate to start.');
    }
  }

  function updateReadout(hunt, cursor) {
    const found = hunt.found.size;
    const total = hunt.differences.length;
    const hintOpen = hunt.hint && hunt.age - hunt.hint.at < HINT_DURATION;
    const time = formatRemainingTime(hunt.time);
    const zoom = cursor.zoom || cursor.heldZoom;
    const exposing = shutterIsOpen(hunt);
    const key = [time, found, hunt.hints, hunt.streak, hunt.score, hunt.phase, !!hintOpen,
      zoom, cursor.lens, exposing, hunt.shutter.charges].join('|');
    if (lastReadout === key) return;
    lastReadout = key;
    labels.remaining.textContent = total - found;
    labels.found.textContent = `FOUND ${found} / ${total}`;
    [...labels.tally.children].forEach((pip, index) => pip.classList.toggle('filled', index < found));
    labels.time.textContent = time;
    labels.score.textContent = String(hunt.score).padStart(4, '0');
    labels.streak.textContent = `×${getStreakMultiplier(hunt.streak)} STREAK`;
    labels.charges.textContent = hunt.hints;
    labels.hint.disabled = !hunt.hints || hintOpen || hunt.phase === 'expired' || hunt.phase === 'cleared';
    labels.zoom.setAttribute('aria-pressed', String(zoom));
    lensName.textContent = LOUPE_LENSES[cursor.lens].name;
    exposures.textContent = hunt.shutter.charges;
    shutter.disabled = exposing || !hunt.shutter.charges || ['cleared', 'expired'].includes(hunt.phase);
    shutter.dataset.exposing = String(exposing);
    talliedAnomalies(hunt.differences, hunt.found).forEach(({ name, logged, total }, index) => {
      const { item, count } = families[index];
      count.textContent = `${logged}/${total}`;
      item.classList.toggle('sealed', logged === total);
      item.title = `${total - logged} ${name.toLowerCase()} remaining`;
    });
    labels.next.hidden = hunt.phase !== 'cleared' && hunt.phase !== 'expired';
    labels.next.textContent = hunt.phase === 'expired' ? 'Retry set ↻' : hunt.setIndex === 2 ? 'Next case →' : 'Next set →';
    desk.dataset.pressure = getPressureLevel(hunt.time);
    drawCountdownDial(labels.dial, Math.ceil(hunt.time), hunt.duration);
    if (!hintOpen && dispatch.dataset.tone === 'hint') {
      announce('FIELD NOTE', 'Search either plate. Each miss costs four seconds.');
    }
  }

  function showMute(muted) {
    const button = get('mute');
    button.setAttribute('aria-pressed', String(muted));
    button.lastChild.textContent = muted ? ' Sound off' : ' Sound on';
  }
  return { loadCase, reportHunt, updateReadout, showMute };
}
