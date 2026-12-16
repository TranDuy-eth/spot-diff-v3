/** Fixed plate geometry and the drawing vocabulary shared by the eight illustrations. */
export const PLATE_WIDTH = 600;
export const PLATE_HEIGHT = 450;
export const INK = '#1a242a';

export function seededBrush(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function createSceneBrush(ctx) {
  function finish(shape, fill, stroke, weight) {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = weight;
      ctx.stroke(shape);
    }
  }
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  function path(shape, fill, stroke, weight = 2) {
    finish(new Path2D(shape), fill, stroke, weight);
  }
  function rect(x, y, w, h, fill, stroke, weight = 2, radius = 0) {
    const shape = new Path2D();
    shape.roundRect(x, y, w, h, radius);
    finish(shape, fill, stroke, weight);
  }
  function ellipse(x, y, rx, ry, fill, stroke, weight = 2, angle = 0) {
    const shape = new Path2D();
    shape.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    finish(shape, fill, stroke, weight);
  }
  function points(pairs, fill, stroke, weight, closed) {
    const shape = new Path2D();
    shape.moveTo(pairs[0], pairs[1]);
    for (let index = 2; index < pairs.length; index += 2) shape.lineTo(pairs[index], pairs[index + 1]);
    if (closed) shape.closePath();
    finish(shape, fill, stroke, weight);
  }
  function poly(pairs, fill, stroke, weight = 2) { points(pairs, fill, stroke, weight, true); }
  function line(pairs, stroke, weight = 2) { points(pairs, null, stroke, weight, false); }
  function repeat(count, draw) {
    for (let index = 0; index < count; index++) draw(index);
  }
  function backdrop(fill) {
    rect(0, 0, PLATE_WIDTH, PLATE_HEIGHT, fill);
  }
  function outline(shape, stroke, weight) {
    path(shape, null, stroke, weight);
  }
  function gradient(x1, y1, x2, y2, ...colors) {
    return withStops(ctx.createLinearGradient(x1, y1, x2, y2), colors);
  }
  function glow(x, y, radius, ...colors) {
    return withStops(ctx.createRadialGradient(x, y, 0, x, y, radius), colors);
  }
  function withStops(gradient, colors) {
    colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color));
    return gradient;
  }
  function text(value, x, y, size, fill, font = 'bold Georgia', align = 'center') {
    ctx.fillStyle = fill;
    ctx.font = font.startsWith('bold ') ? `bold ${size}px ${font.slice(5)}` : `${size}px ${font}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y);
  }
  function at(x, y, draw, angle = 0, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    draw();
    ctx.restore();
  }
  function clipped(shape, draw) {
    ctx.save();
    ctx.clip(new Path2D(shape));
    draw();
    ctx.restore();
  }
  return { ctx, path, rect, ellipse, poly, line, gradient, glow, text, at, clipped, repeat, backdrop, outline };
}

function paintPaperTooth(brush, seed) {
  const { ctx, rect, glow } = brush;
  const random = seededBrush(seed);
  rect(0, 0, 600, 450, glow(300, 210, 375, '#0b182500', '#0b182500', '#0b182562'));
  for (let dot = 0; dot < 9700; dot++) {
    const x = random() * 600;
    const y = random() * 450;
    ctx.fillStyle = dot % 2 ? '#fff1cf17' : '#14212a20';
    ctx.fillRect(x, y, .6 + random() * 1.8, .5 + random() * 1.2);
  }
}

export function paintLightPool(brush, x, y, width, height, color) {
  const { ctx, ellipse, glow } = brush;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.translate(x, y);
  ctx.scale(1, height / width);
  ellipse(0, 0, width, width, glow(0, 0, width, color, color.slice(0, 7) + '24', color.slice(0, 7) + '00'));
  ctx.restore();
}

export function paintLightShaft(brush, [x, y, endX, endY, spread], tint) {
  const { ctx, poly, gradient } = brush;
  const clear = tint.slice(0, 7) + '00';
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const offset of [0, 14, -14]) {
    poly([x - 8, y, x + 8, y, endX + spread + offset, endY, endX - spread + offset, endY],
      gradient(x, y, endX, endY, tint, clear));
  }
  ctx.restore();
}

export function paintContactShadow(brush, x, y, width, height) {
  const { ctx, ellipse, glow } = brush;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, height / width);
  ellipse(0, 0, width, width, glow(0, 0, width, '#111925c9', '#14192568', '#15192500'));
  ctx.restore();
}

export function paintPlateAtmosphere(brush, world, texture) {
  const { pools, shaft } = world.lighting;
  if (shaft) paintLightShaft(brush, shaft[0], shaft[1]);
  for (const pool of pools) paintLightPool(brush, ...pool);
  if (texture) paintPaperTooth(brush, world.seed);
}

/** Broken glints spread across a damp or lacquered surface. */
export function paintReflectedLight(brush, seed, x, y, width, height, color) {
  const random = seededBrush(seed);
  paintLightPool(brush, x, y, width, height, color);
  brush.repeat(34, index => {
    const depth = random() - .5;
    const left = x + (random() - .5) * width * 1.5;
    const top = y + depth * height * 1.65;
    const length = (1 + random() * 21) * (1 - Math.abs(depth));
    brush.line([left, top, left + length, top - .7], color, index % 4 ? .7 : 1.5);
  });
}

export function paintBrickwork(brush, { top, bottom, width, height, seed, fill, mortar, offset = 0 }) {
  const { rect, line } = brush;
  const random = seededBrush(seed);
  for (let y = top, row = 0; y < bottom; y += height, row++) {
    for (let x = offset - (row % 2) * width / 2 - width; x < 600; x += width) {
      const color = fill[Math.floor(random() * fill.length)];
      rect(x + 1, y + 1, width - 2, height - 2, color, null, 0, 2);
      line([x + 4, y + height - 2, x + width - 4, y + height - 2], mortar, 1.3);
      const joint = x + 14 + random() * (width - 32);
      line([joint - 8, y + 7, joint + 9, y + 7], '#fff2d21e', 1);
    }
  }
}

export function paintFloorboards(brush, y, colors, seam = '#241e2b', horizon = 294) {
  const { rect, line } = brush;
  rect(0, y, 600, 450 - y, brush.gradient(0, y, 0, 450, ...colors));
  for (let board = -4; board <= 12; board++) {
    const edge = board * 86;
    line([horizon + (edge - horizon) * .36, y, edge, 450], seam, 2);
    line([horizon + (edge - horizon) * .36 + 4, y, edge + 6, 450], '#ffe4af30');
  }
  const random = seededBrush(1879);
  for (let knot = 0; knot < 40; knot++) {
    const x = random() * 600;
    const depth = random();
    const yy = y + (450 - y) * depth;
    line([x - 11 * depth, yy + 1, x, yy, x + 5 + 17 * depth, yy + .5], '#f7c48636', 1);
  }
}

export function paintDistantStars(brush, seed, region, count = 60) {
  const { ellipse, line } = brush;
  const random = seededBrush(seed);
  for (let star = 0; star < count; star++) {
    const x = region[0] + random() * region[2];
    const y = region[1] + random() * region[3];
    const r = .45 + random() * 1.3;
    ellipse(x, y, r, r, star % 3 ? '#dfeddeac' : '#f7bd88');
    if (star % 11 === 0) {
      line([x - 3.5, y, x + 3.5, y], '#fff0c2b5', .8);
      line([x, y - 4, x, y + 4], '#fff0c2b5', .8);
    }
  }
}

export function paintLeaf(brush, x, y, angle, length, color, vein = '#d7d98c88') {
  const { at, path, line } = brush;
  at(x, y, () => {
    path(`M 0 0 Q ${length * .52} ${-length * .48} ${length} -2 Q ${length * .66} ${length * .29} 0 0 Z`, color, '#183a36', 1);
    line([1, 0, length * .79, -2], vein, .9);
  }, angle);
}

export function paintFoliage(brush, x, y, size, colors, seed, alteredLeaf = null) {
  const { line } = brush;
  const random = seededBrush(seed);
  for (let branch = 0; branch < 7; branch++) {
    const tipX = x + (branch - 3) * size * .19;
    const tipY = y - size * (.64 + random() * .55);
    line([x, y, tipX, tipY], '#314a3b', 2);
    for (let leaf = 1; leaf <= 3; leaf++) {
      const reach = .18 + leaf * .24;
      const side = (leaf + branch) % 2 ? -1 : 1;
      const length = size * (.23 + random() * .19);
      const color = alteredLeaf?.branch === branch && alteredLeaf.leaf === leaf
        ? alteredLeaf.color : colors[(branch + leaf) % colors.length];
      paintLeaf(brush, x + (tipX - x) * reach, y + (tipY - y) * reach, side > 0 ? -.52 : -2.6, length, color);
    }
  }
}

export function paintLantern(brush, x, y, size, flame = '#ffe8a4', metal = '#684534') {
  const { at, rect, ellipse, poly, line, glow } = brush;
  at(x, y, () => {
    paintLightPool(brush, 0, 3, 65, 72, '#ffc46f7a');
    ellipse(0, -17, 4, 5, null, '#332a31', 2);
    poly([-12,-10, -6,-16, 6,-16, 12,-10], metal, INK);
    rect(-10, -9, 20, 22, brush.gradient(0, -10, 0, 13, '#fbab65', flame, '#fff1bd'), metal, 1.5, 3);
    poly([-4,9, -3,1, 1,-5, 5,4, 4,9], '#fff7d1');
    line([-6, -9, -6, 11, 6, 11, 6, -9], '#9b563c', 1);
    rect(-13, 12, 26, 4, metal, INK, 1, 2);
  }, 0, size);
}

export function paintDial(brush, x, y, radius, angle, face = '#eee2b5', rim = '#956142') {
  const { ellipse, line } = brush;
  ellipse(x + 2, y + 4, radius + 3, radius + 3, '#151f2777');
  ellipse(x, y, radius + 2, radius + 2, rim, INK, 2);
  ellipse(x, y, radius - 2, radius - 2, face, '#473c3b', 1);
  for (let lug = 0; lug < 12; lug++) {
    const a = lug * Math.PI / 6;
    const c = Math.cos(a);
    const s = Math.sin(a);
    line([x + c * (radius - 4), y + s * (radius - 4), x + c * (radius - 6), y + s * (radius - 6)], '#554437', 1);
  }
  line([x - Math.cos(angle) * 3, y - Math.sin(angle) * 3, x + Math.cos(angle) * (radius - 5), y + Math.sin(angle) * (radius - 5)], '#8f4138', 2.8);
  ellipse(x, y, 2.1, 2.1, '#403535');
}

export function paintPuddle(brush, x, y, rx, ry, color, reflection, flip = false) {
  const { ellipse, at, path, line } = brush;
  ellipse(x, y, rx, ry, color, '#1a293c8e', 1);
  at(x, y, () => {
    const direction = flip ? -1 : 1;
    path(`M ${-direction * 11} -5 Q ${direction * 11} -3 ${direction * 4} 0 L ${direction * 15} 4 L ${direction * 3} 6 L ${-direction * 10} 1 Z`, reflection);
    line([-rx * .8, 1, -rx * .43, 1, -rx * .27, .6], '#d2e5da8e', 1.1);
    line([rx * .31, -3, rx * .73, -3], '#d2e5da8e', 1.1);
  });
}

export function paintPropShadow(brush, x, y, length, tint = '#13223084') {
  const { path } = brush;
  path(`M ${x - 9} ${y - 3} Q ${x + length * .58} ${y - 3} ${x + length} ${y + 8} Q ${x + length * .58} ${y + 13} ${x - 8} ${y + 5} Z`, tint);
}

/** Scatter rain, scratches or surface glints across a bounded region. */
export function paintScatteredStrokes(brush, random, count, [x, y, width, height], [dx, dy, variation = 0], tint, weight = 1) {
  brush.repeat(count, () => {
    const left = x + random() * width;
    const top = y + random() * height;
    const length = dx + (variation ? random() * variation : 0);
    brush.line([left, top, left + length, top + dy], tint, weight);
  });
}

export function paintDistantPines(brush, random, count, [x, y, width, height], [base, span], colors) {
  brush.repeat(count, index => {
    const trunk = x + random() * width;
    const ground = y + random() * height;
    const crown = base + random() * span;
    brush.poly([trunk, ground - crown, trunk - 3, ground - 4, trunk - 6, ground,
      trunk + 6, ground, trunk + 2, ground - 5], colors[index % colors.length]);
  });
}

export function paintSkyline(brush, seed, top, bottom, colors, lamps, count = 26) {
  const random = seededBrush(seed);
  brush.repeat(count, index => {
    const x = index * 25 - 9;
    const y = top + random() * 62;
    const width = 17 + random() * 23;
    const color = colors[index % colors.length];
    brush.rect(x, y, width, bottom - y, color);
    if (index % 4 === 0) brush.ellipse(x + width / 2, y, width / 2, 10, color);
    for (let floor = y + 10; floor < bottom - 5; floor += 9) {
      for (let window = x + 4; window < x + width - 4; window += 8) {
        if (random() > .46) brush.rect(window, floor, 2.5, 4, lamps);
      }
    }
  });
}

export function paintPaneling(brush, bottom, spacing, light, dark, motif) {
  for (let x = 0; x < PLATE_WIDTH; x += spacing) {
    brush.line([x, 0, x, bottom], dark, 1.5);
    brush.line([x + 3, 0, x + 3, bottom], light, .8);
    if (motif) {
      for (let y = (x % 2) * 18; y < bottom; y += 38) {
        brush.poly([x + 5, y, x + 9, y + 5, x + 5, y + 11, x + 1, y + 5], null, motif, .9);
      }
    }
  }
}

export function paintParallelLines(brush, count, [x, y, dx, dy], [stepX, stepY], tint, weight = 1) {
  brush.repeat(count, index => {
    const left = x + stepX * index;
    const top = y + stepY * index;
    brush.line([left, top, left + dx, top + dy], tint, weight);
  });
}

export function paintTabletop(brush, corners, [leftFoot, rightFoot], [face, top, edge, gleam]) {
  const [x, y] = corners;
  const [endX, endY] = corners.slice(-2);
  brush.poly([...corners, endX - 10, rightFoot, x + 7, leftFoot], face, edge, 2.8);
  brush.poly(corners, top, edge, 1.2);
  brush.line([x + 7, y + 7, endX - 9, endY + 8], gleam, 1.9);
}

/** Each cup retains its own shape, glaze and location in plate coordinates. */
export function paintMug(brush, x, y, width, height, [body, rim, band, ink], doubleBand = false) {
  const { at, ellipse, path, outline, gradient } = brush;
  at(x, y, () => {
    path(`M${width * .85} 3 q22 -9 18 5 q-2 9 -18 9`, null, ink, 3.5);
    const edge = gradient(-width, 0, width, height, body, body, ink);
    path(`M${-width} 0 H${width} L${width * .92} ${height - 4} Q0 ${height + 6} ${-width * .92} ${height - 4}Z`, edge, ink, 2);
    ellipse(0, 0, width, width / 3, ink, rim, 1.5);
    const stripe = row => outline(`M${-width + 1} ${row} Q0 ${row + 8} ${width - 1} ${row - 1}`, band, doubleBand ? 2 : 3);
    stripe(height * .48);
    if (doubleBand) stripe(height * .65);
  });
}
