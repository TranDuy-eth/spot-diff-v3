import { WORLDS } from './world-catalog.js';
import { createHunt, advanceHuntClock, inspectPlate, requestSearchHint } from './gameplay.js';
import { createPlateRenderer } from './renderer.js';
import { createHuntHud } from './hud.js';
import { bindInspectionInput, createInspectionCursor } from './input.js';
import { createSoundPalette } from './sound.js';
import { readHuntQuery, rehearseCaptureState } from './capture-state.js';
import { fireAfterimageShutter } from './afterimage-shutter.js';
import { LOUPE_LENSES } from './loupe.js';

/** Load an illustrated case, route player actions, and synchronize the two plates. */
function startAfterimage() {
  const query = readHuntQuery(location.search);
  let { worldIndex, setIndex } = query;
  let hunt = createHunt(WORLDS[worldIndex], setIndex);
  const plates = [...document.querySelectorAll('.plate')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = createPlateRenderer(plates, reducedMotion);
  const cursor = createInspectionCursor();
  const sound = createSoundPalette();
  const clearedSets = new Set();
  const actions = {
    unlock: sound.unlock,
    inspect,
    hint,
    zoom,
    lens: () => {
      if (query.capture) return;
      cursor.lens = (cursor.lens + 1) % LOUPE_LENSES.length;
      cursor.zoom = true;
    },
    shutter: () => {
      if (query.capture) return;
      sound.unlock();
      if (fireAfterimageShutter(hunt)) sound.play('shutter');
    },
    mute,
    restart: () => load(worldIndex, setIndex),
    chooseSet: index => { if (index !== setIndex) load(worldIndex, index); },
    chooseWorld: index => { if (index !== worldIndex) load(index, setIndex); },
    cycleSet: direction => load(worldIndex, (setIndex + direction + 3) % 3),
    next: () => {
      if (hunt.phase === 'expired') load(worldIndex, setIndex);
      else if (hunt.phase === 'cleared') {
        if (setIndex < 2) load(worldIndex, setIndex + 1);
        else load((worldIndex + 1) % WORLDS.length, 0);
      }
    },
  };
  const hud = createHuntHud(document, WORLDS, actions);

  function load(newWorldIndex, newSetIndex) {
    if (query.capture) return;
    worldIndex = newWorldIndex;
    setIndex = newSetIndex;
    hunt = createHunt(WORLDS[worldIndex], setIndex);
    cursor.heldZoom = false;
    hud.loadCase(hunt, worldIndex, clearedSets);
    hud.reportHunt(hunt);
    renderer.loadHunt(hunt);
  }

  function inspect() {
    if (query.capture) return;
    const outcome = inspectPlate(hunt, cursor.point, cursor.side);
    if (outcome.type === 'finished') return;
    sound.play(outcome.type, hunt.streak);
    if (outcome.type === 'clear') {
      clearedSets.add(`${worldIndex}:${setIndex}`);
      hud.loadCase(hunt, worldIndex, clearedSets);
    }
    hud.reportHunt(hunt, outcome);
  }

  function hint() {
    if (query.capture) return;
    sound.unlock();
    if (requestSearchHint(hunt)) {
      sound.play('hint');
      hud.reportHunt(hunt, { type: 'hint' });
    }
  }

  function zoom() {
    if (query.capture) return;
    cursor.zoom = !cursor.zoom;
  }

  function mute() {
    hud.showMute(sound.toggleMute());
  }

  function paint() {
    renderer.renderFeedback(hunt, cursor);
    hud.updateReadout(hunt, cursor);
  }

  if (query.capture) {
    document.getElementById('desk').dataset.shot = '';
    const outcome = rehearseCaptureState(hunt, cursor, query.parameters);
    hud.loadCase(hunt, worldIndex, clearedSets);
    hud.reportHunt(hunt, outcome);
    renderer.loadHunt(hunt);
    requestAnimationFrame(() => {
      paint();
      requestAnimationFrame(() => { window.__shotReady = true; });
    });
    return;
  }

  load(worldIndex, setIndex);
  const moveReticle = bindInspectionInput(plates, cursor, actions);
  let lastFrame = performance.now();
  document.addEventListener('visibilitychange', () => { lastFrame = performance.now(); });

  function frame(now) {
    const elapsed = Math.max(0, (now - lastFrame) / 1000);
    lastFrame = now;
    if (!document.hidden) {
      moveReticle(Math.min(elapsed, .05));
      const event = advanceHuntClock(hunt, elapsed);
      if (event) sound.play(event);
      if (event === 'expired') hud.reportHunt(hunt);
      paint();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

startAfterimage();
