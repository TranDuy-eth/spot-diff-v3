import { createSceneBrush, paintPlateAtmosphere, PLATE_WIDTH, PLATE_HEIGHT } from './scene-art.js';
import { drawFindMarker, drawFindBurst, drawFindLabel, drawMissRipple } from './find-markers.js';
import { drawHintSector } from './hint-sector.js';
import { drawSynchronizedLoupe, drawKeyboardReticle } from './loupe.js';
import { drawAfterimageShutter } from './afterimage-shutter.js';

/** Render a deterministic plate from a world illustration and the selected changes. */
export function paintIllustratedPlate(canvas, world, differences = [], texture = true) {
  const context = canvas.getContext('2d');
  const scale = canvas.width / PLATE_WIDTH;
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  const brush = createSceneBrush(context);
  const active = new Set(differences.map(({ id }) => id));
  world.paint(brush, id => active.has(id));
  paintPlateAtmosphere(brush, world, texture);
}

export function createPlateRenderer(plates, reducedMotion) {
  const views = [...plates].map(plate => {
    const art = plate.querySelector('.art');
    const effects = plate.querySelector('.effects').getContext('2d');
    return { art, effects };
  });

  function loadHunt(hunt) {
    paintIllustratedPlate(views[0].art, hunt.world);
    paintIllustratedPlate(views[1].art, hunt.world, hunt.differences);
  }

  function renderFeedback(hunt, inspection) {
    views.forEach(({ art, effects }, side) => {
      effects.setTransform(1, 0, 0, 1, 0, 0);
      effects.clearRect(0, 0, effects.canvas.width, effects.canvas.height);
      effects.setTransform(2, 0, 0, 2, 0, 0);
      const exposing = drawAfterimageShutter(effects, views[1 - side].art, hunt, reducedMotion);
      drawHintSector(effects, hunt.hint, hunt.age);
      if (!reducedMotion) drawFindBurst(effects, hunt.lastFind, hunt.age);
      for (const find of hunt.found.values()) drawFindMarker(effects, find, find === hunt.lastFind);
      if (!exposing && (inspection.zoom || inspection.heldZoom)) {
        drawSynchronizedLoupe(effects, art, inspection.point, inspection.lens);
      }
      drawFindLabel(effects, hunt.lastFind, hunt.age, side);
      drawMissRipple(effects, hunt.miss, hunt.age, side);
      if (inspection.keyboard && !inspection.zoom && side === inspection.side) {
        drawKeyboardReticle(effects, inspection.point.x, inspection.point.y);
      }
    });
  }
  return { loadHunt, renderFeedback };
}
