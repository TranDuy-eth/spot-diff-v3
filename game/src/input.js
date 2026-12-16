import { PLATE_WIDTH, PLATE_HEIGHT } from './scene-art.js';

const DIRECTIONS = {
  ArrowUp: [0, -1], KeyW: [0, -1],
  ArrowDown: [0, 1], KeyS: [0, 1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0],
  ArrowRight: [1, 0], KeyD: [1, 0],
};

export function createInspectionCursor() {
  return { point: { x: 300, y: 225 }, side: 1, lens: 0, keyboard: false, zoom: false, heldZoom: false };
}

/** Keep pointer, keyboard, and hold-to-magnify input in the same plate coordinates. */
export function bindInspectionInput(plates, cursor, actions) {
  const heldKeys = new Set();

  function movePointer(event, viewport, side) {
    const bounds = viewport.getBoundingClientRect();
    cursor.point.x = Math.max(0, Math.min(PLATE_WIDTH, (event.clientX - bounds.left) * PLATE_WIDTH / bounds.width));
    cursor.point.y = Math.max(0, Math.min(PLATE_HEIGHT, (event.clientY - bounds.top) * PLATE_HEIGHT / bounds.height));
    cursor.side = side;
    cursor.keyboard = false;
  }

  plates.forEach((plate, side) => {
    const viewport = plate.querySelector('.viewport');
    plate.addEventListener('focus', () => { cursor.side = side; });
    viewport.addEventListener('pointermove', event => movePointer(event, viewport, side));
    viewport.addEventListener('pointerdown', event => {
      if (event.button !== 0 && event.button !== 2) return;
      event.preventDefault();
      actions.unlock();
      movePointer(event, viewport, side);
      if (event.button === 2) {
        cursor.heldZoom = true;
      } else {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        actions.inspect();
      }
    });
    viewport.addEventListener('contextmenu', event => event.preventDefault());
  });
  window.addEventListener('pointerup', event => {
    if (event.button === 2) cursor.heldZoom = false;
  });
  window.addEventListener('pointercancel', () => { cursor.heldZoom = false; });
  window.addEventListener('blur', () => {
    heldKeys.clear();
    cursor.heldZoom = false;
  });
  window.addEventListener('keyup', event => heldKeys.delete(event.code));
  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const { code } = event;
    const worldKey = /^(?:Digit|Numpad)([1-8])$/.exec(code);
    if ((code === 'Space' || code === 'Enter') && (document.activeElement?.matches('button'))) return;
    const commands = {
      Space: actions.inspect, Enter: actions.inspect, KeyH: actions.hint, KeyZ: actions.zoom,
      KeyX: actions.lens, KeyF: actions.shutter,
      KeyM: actions.mute, KeyR: actions.restart, Tab: () => actions.cycleSet(event.shiftKey ? -1 : 1),
      KeyQ: () => { cursor.side = 1 - cursor.side; cursor.keyboard = true; },
    };
    if (!DIRECTIONS[code] && !commands[code] && !worldKey) return;
    event.preventDefault();
    actions.unlock();
    if (DIRECTIONS[code]) {
      if (document.activeElement?.matches('button')) document.activeElement.blur();
      heldKeys.add(code);
      cursor.keyboard = true;
      if (!event.repeat) moveReticle(.04);
    } else if (!event.repeat) {
      if (worldKey) actions.chooseWorld(Number(worldKey[1]) - 1);
      else commands[code]();
    }
  });

  function moveReticle(delta) {
    let x = 0;
    let y = 0;
    for (const code of heldKeys) {
      const [dx, dy] = DIRECTIONS[code];
      x += dx;
      y += dy;
    }
    const distance = Math.hypot(x, y);
    if (!distance) return;
    const speed = cursor.zoom ? 117 : 220;
    cursor.point.x = Math.max(6, Math.min(PLATE_WIDTH - 6, cursor.point.x + x / distance * speed * delta));
    cursor.point.y = Math.max(6, Math.min(PLATE_HEIGHT - 6, cursor.point.y + y / distance * speed * delta));
    cursor.keyboard = true;
  }
  return moveReticle;
}
