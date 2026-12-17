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
    if (fill) { ctx.fillStyle = fill; ctx.fill(shape); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = weight; ctx.stroke(shape); }
  }
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const path = (shape, fill, stroke, weight = 2) => finish(new Path2D(shape), fill, stroke, weight);
  function rect(x, y, w, h, fill, stroke, weight = 2, radius = 0) {
    const s = new Path2D(); s.roundRect(x, y, w, h, radius); finish(s, fill, stroke, weight);
  }
  function ellipse(x, y, rx, ry, fill, stroke, weight = 2, angle = 0) {
    const s = new Path2D(); s.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2); finish(s, fill, stroke, weight);
  }
  function points(pairs, fill, stroke, weight, closed) {
    const s = new Path2D(); s.moveTo(pairs[0], pairs[1]);
    for (let i = 2; i < pairs.length; i += 2) s.lineTo(pairs[i], pairs[i + 1]);
    if (closed) s.closePath();
    finish(s, fill, stroke, weight);
  }
  const poly = (pairs, fill, stroke, weight = 2) => points(pairs, fill, stroke, weight, true);
  const line = (pairs, stroke, weight = 2) => points(pairs, null, stroke, weight, false);
  const repeat = (count, draw) => { for (let i = 0; i < count; i++) draw(i); };
  const backdrop = fill => rect(0, 0, PLATE_WIDTH, PLATE_HEIGHT, fill);
  const outline = (shape, stroke, weight) => path(shape, null, stroke, weight);
  const withStops = (g, colors) => { colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c)); return g; };
  const gradient = (x1, y1, x2, y2, ...colors) => withStops(ctx.createLinearGradient(x1, y1, x2, y2), colors);
  const glow = (x, y, r, ...colors) => withStops(ctx.createRadialGradient(x, y, 0, x, y, r), colors);
  function text(value, x, y, size, fill, font = 'bold Georgia', align = 'center') {
    ctx.fillStyle = fill;
    ctx.font = font.startsWith('bold ') ? `bold ${size}px ${font.slice(5)}` : `${size}px ${font}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y);
  }
  function at(x, y, draw, angle = 0, scale = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(scale, scale); draw(); ctx.restore();
  }
  function clipped(shape, draw) {
    ctx.save(); ctx.clip(new Path2D(shape)); draw(); ctx.restore();
  }
  return { ctx, path, rect, ellipse, poly, line, gradient, glow, text, at, clipped, repeat, backdrop, outline };
}

function paintPaperTooth(brush, seed) {
  const { ctx, rect, glow } = brush;
  const r = seededBrush(seed);
  rect(0, 0, 600, 450, glow(300, 210, 375, '#0b182500', '#0b182500', '#0b182552'));
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = i % 2 ? '#fff1cf18' : '#14212a1c';
    ctx.fillRect(r() * 600, r() * 450, .6 + r() * 1.6, .5 + r() * 1.1);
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
export function paintReflectedLight(brush, seed, x, y, w, h, color) {
  const r = seededBrush(seed);
  paintLightPool(brush, x, y, w, h, color);
  brush.repeat(34, i => {
    const d = r() - .5, lx = x + (r() - .5) * w * 1.5, ty = y + d * h * 1.65;
    brush.line([lx, ty, lx + (1 + r() * 21) * (1 - Math.abs(d)), ty - .7], color, i % 4 ? .7 : 1.5);
  });
}

export function paintBrickwork(brush, { top, bottom, width, height, seed, fill, mortar, offset = 0 }) {
  const { rect, line } = brush;
  const r = seededBrush(seed);
  for (let y = top, row = 0; y < bottom; y += height, row++) {
    for (let x = offset - (row % 2) * width / 2 - width; x < 600; x += width) {
      rect(x + 1, y + 1, width - 2, height - 2, fill[Math.floor(r() * fill.length)], null, 0, 2);
      line([x + 4, y + height - 2, x + width - 4, y + height - 2], mortar, 1.3);
      const j = x + 14 + r() * (width - 32);
      line([j - 8, y + 7, j + 9, y + 7], '#fff2d21e', 1);
    }
  }
}

export function paintFloorboards(brush, y, colors, seam = '#241e2b', horizon = 294) {
  const { rect, line } = brush;
  rect(0, y, 600, 450 - y, brush.gradient(0, y, 0, 450, ...colors));
  for (let b = -4; b <= 12; b++) {
    const e = b * 86, sx = horizon + (e - horizon) * .36;
    line([sx, y, e, 450], seam, 2);
    line([sx + 4, y, e + 6, 450], '#ffe4af30');
  }
  const r = seededBrush(1879);
  for (let k = 0; k < 40; k++) {
    const x = r() * 600, d = r(), yy = y + (450 - y) * d;
    line([x - 11 * d, yy + 1, x, yy, x + 5 + 17 * d, yy + .5], '#f7c48636', 1);
  }
}

export function paintDistantStars(brush, seed, [rx, ry, rw, rh], count = 60) {
  const { ellipse, line } = brush;
  const r = seededBrush(seed);
  for (let s = 0; s < count; s++) {
    const x = rx + r() * rw, y = ry + r() * rh, rad = .45 + r() * 1.3;
    ellipse(x, y, rad, rad, s % 3 ? '#dfeddeac' : '#f7bd88');
    if (s % 11 === 0) {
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

export function paintFoliage(brush, x, y, size, colors, seed, altered = null) {
  const r = seededBrush(seed);
  for (let b = 0; b < 7; b++) {
    const tx = x + (b - 3) * size * .19, ty = y - size * (.64 + r() * .55);
    brush.line([x, y, tx, ty], '#314a3b', 2);
    for (let l = 1; l <= 3; l++) {
      const reach = .18 + l * .24, side = (l + b) % 2 ? -1 : 1, len = size * (.23 + r() * .19);
      const c = altered?.branch === b && altered.leaf === l ? altered.color : colors[(b + l) % colors.length];
      paintLeaf(brush, x + (tx - x) * reach, y + (ty - y) * reach, side > 0 ? -.52 : -2.6, len, c);
    }
  }
}

export function paintLantern(brush, x, y, size, flame = '#ffe8a4', metal = '#684534') {
  const { at, rect, ellipse, poly, line } = brush;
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

export function paintDial(brush, x, y, rad, angle, face = '#eee2b5', rim = '#956142') {
  const { ellipse, line } = brush;
  ellipse(x + 2, y + 4, rad + 3, rad + 3, '#151f2777');
  ellipse(x, y, rad + 2, rad + 2, rim, INK, 2);
  ellipse(x, y, rad - 2, rad - 2, face, '#473c3b', 1);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
    line([x + c * (rad - 4), y + s * (rad - 4), x + c * (rad - 6), y + s * (rad - 6)], '#554437', 1);
  }
  line([x - Math.cos(angle) * 3, y - Math.sin(angle) * 3, x + Math.cos(angle) * (rad - 5), y + Math.sin(angle) * (rad - 5)], '#8f4138', 2.8);
  ellipse(x, y, 2.1, 2.1, '#403535');
}

export function paintPuddle(brush, x, y, rx, ry, color, reflection, flip = false) {
  const { ellipse, at, path, line } = brush;
  ellipse(x, y, rx, ry, color, '#1a293c8e', 1);
  at(x, y, () => {
    const d = flip ? -1 : 1;
    path(`M ${-d * 11} -5 Q ${d * 11} -3 ${d * 4} 0 L ${d * 15} 4 L ${d * 3} 6 L ${-d * 10} 1 Z`, reflection);
    line([-rx * .8, 1, -rx * .43, 1, -rx * .27, .6], '#d2e5da8e', 1.1);
    line([rx * .31, -3, rx * .73, -3], '#d2e5da8e', 1.1);
  });
}

export function paintPropShadow(brush, x, y, len, tint = '#13223084') {
  brush.path(`M ${x - 9} ${y - 3} Q ${x + len * .58} ${y - 3} ${x + len} ${y + 8} Q ${x + len * .58} ${y + 13} ${x - 8} ${y + 5} Z`, tint);
}

/** Scatter rain, scratches or surface glints across a bounded region. */
export function paintScatteredStrokes(brush, r, count, [x, y, w, h], [dx, dy, v = 0], tint, weight = 1) {
  brush.repeat(count, () => {
    const lx = x + r() * w, ty = y + r() * h, len = dx + (v ? r() * v : 0);
    brush.line([lx, ty, lx + len, ty + dy], tint, weight);
  });
}

export function paintDistantPines(brush, r, count, [x, y, w, h], [base, span], colors) {
  brush.repeat(count, i => {
    const tx = x + r() * w, gy = y + r() * h, c = base + r() * span;
    brush.poly([tx, gy - c, tx - 3, gy - 4, tx - 6, gy, tx + 6, gy, tx + 2, gy - 5], colors[i % colors.length]);
  });
}

export function paintSkyline(brush, seed, top, bottom, colors, lamps, count = 26) {
  const r = seededBrush(seed);
  brush.repeat(count, i => {
    const x = i * 25 - 9, y = top + r() * 62, w = 17 + r() * 23, c = colors[i % colors.length];
    brush.rect(x, y, w, bottom - y, c);
    if (i % 4 === 0) brush.ellipse(x + w / 2, y, w / 2, 10, c);
    for (let fl = y + 10; fl < bottom - 5; fl += 9) {
      for (let win = x + 4; win < x + w - 4; win += 8) if (r() > .46) brush.rect(win, fl, 2.5, 4, lamps);
    }
  });
}

export function paintPaneling(brush, bottom, spacing, light, dark, motif) {
  for (let x = 0; x < PLATE_WIDTH; x += spacing) {
    brush.line([x, 0, x, bottom], dark, 1.5);
    brush.line([x + 3, 0, x + 3, bottom], light, .8);
    if (motif) for (let y = (x % 2) * 18; y < bottom; y += 38) {
      brush.poly([x + 5,y, x + 9,y + 5, x + 5,y + 11, x + 1,y + 5], null, motif, .9);
    }
  }
}

export function paintParallelLines(brush, count, [x, y, dx, dy], [sx, sy], tint, weight = 1) {
  brush.repeat(count, i => brush.line([x + sx * i, y + sy * i, x + sx * i + dx, y + sy * i + dy], tint, weight));
}

export function paintTabletop(brush, corners, [lf, rf], [face, top, edge, gleam]) {
  const [x, y] = corners, [ex, ey] = corners.slice(-2);
  brush.poly([...corners, ex - 10, rf, x + 7, lf], face, edge, 2.8);
  brush.poly(corners, top, edge, 1.2);
  brush.line([x + 7, y + 7, ex - 9, ey + 8], gleam, 1.9);
}

/** Each cup retains its own shape, glaze and location in plate coordinates. */
export function paintMug(brush, x, y, w, h, [body, rim, band, ink], dbl = false) {
  const { at, ellipse, path, outline, gradient } = brush;
  at(x, y, () => {
    path(`M${w * .85} 3 q22 -9 18 5 q-2 9 -18 9`, null, ink, 3.5);
    path(`M${-w} 0 H${w} L${w * .92} ${h - 4} Q0 ${h + 6} ${-w * .92} ${h - 4}Z`, gradient(-w, 0, w, h, body, body, ink), ink, 2);
    ellipse(0, 0, w, w / 3, ink, rim, 1.5);
    const stripe = row => outline(`M${-w + 1} ${row} Q0 ${row + 8} ${w - 1} ${row - 1}`, band, dbl ? 2 : 3);
    stripe(h * .48);
    if (dbl) stripe(h * .65);
  });
}

export function paintGear(brush, x, y, r, teeth, fill, angle = 0, rim = '#e8bc7c', ink = '#503b48') {
  const { at, repeat, poly, ellipse } = brush;
  at(x, y, () => {
    const pts = [];
    repeat(teeth * 4, i => {
      const a = i * Math.PI * 2 / (teeth * 4), tip = i % 4 === 1 || i % 4 === 2 ? r : r * .79;
      pts.push(Math.cos(a) * tip, Math.sin(a) * tip);
    });
    poly(pts, fill, ink, 1.5);
    ellipse(0, 0, r * .56, r * .56, '#5f4750', rim, 1.5);
    ellipse(0, 0, r * .16, r * .16, rim, ink, 1);
  }, angle);
}

export function paintTiledWall(brush, [x, y, w, h], size, base, grout, accent) {
  const { rect, line, ellipse } = brush;
  rect(x, y, w, h, base, grout, 1.5);
  for (let r = 0, yy = y; yy < y + h - 2; yy += size, r++) {
    for (let c = 0, xx = x; xx < x + w - 2; xx += size, c++) {
      rect(xx + 1, yy + 1, size - 2, size - 2, (r + c) % 2 ? base : accent, grout, .8, 1);
      if ((r + c) % 3 === 0) ellipse(xx + size / 2, yy + size / 2, size * .18, size * .18, grout);
      line([xx + 3, yy + 3, xx + size - 4, yy + 3], '#fff9e848', .8);
    }
  }
}

export function paintFramedStudy(brush, x, y, w, h, mat, frame, drawArt) {
  brush.rect(x + 2, y + 3, w, h, '#10182044', null, 0, 2);
  brush.rect(x, y, w, h, frame, INK, 1.6, 2);
  brush.rect(x + 4, y + 4, w - 8, h - 8, mat, '#7c654b', 1, 1);
  if (drawArt) drawArt(x + 7, y + 7, w - 14, h - 14);
}

export function paintGarland(brush, [x1, y1, cx, cy, x2, y2], count, colors, size = 7, cord = '#3a4a3a') {
  brush.path(`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, null, cord, 1.6);
  for (let i = 0; i < count; i++) {
    const t = (i + .5) / count, u = 1 - t, px = u * u * x1 + 2 * u * t * cx + t * t * x2, py = u * u * y1 + 2 * u * t * cy + t * t * y2, c = colors[i % colors.length];
    if (size > 0) brush.ellipse(px, py + size * .4, size * .7, size, c, INK, 1);
    else brush.poly([px - 5, py, px + 5, py, px, py + 9], c, INK, .9);
  }
}

export function paintPotRack(brush, x, y, w, bar, items) {
  brush.rect(x, y, w, 6, bar, INK, 1.5, 2);
  for (const [off, len, r, fill] of items) {
    const px = x + off;
    brush.line([px, y + 3, px, y + len], '#cbb28c', 2.2);
    brush.ellipse(px, y + len + r * .8, r, r * 1.15, fill, INK, 1.4);
    brush.ellipse(px - r * .28, y + len + r * .4, r * .28, r * .45, '#fff3d455');
  }
}

export function paintBookshelfRow(brush, x, y, count, gap, seed, skip, colors, alt = null) {
  const r = seededBrush(seed);
  for (let i = 0; i < count; i++) {
    if (skip?.(i)) continue;
    const bx = x + i * gap, h = 22 + Math.floor(r() * 21), w = gap - 2.4;
    brush.rect(bx, y - h, w, h - 1, alt?.(i) || colors[i % colors.length], '#423648', 1.2, 1.5);
    brush.line([bx + 2, y - h + 5, bx + w - 2, y - h + 5], '#f3d4a2', 1.2);
    if (i % 3 === 0) brush.line([bx + 2, y - 7, bx + w - 2, y - 7], '#f3d4a288', 1);
  }
}

export function paintRug(brush, outer, inner, [fill, border, trim, accent], diamonds, fringe) {
  const { poly, line, repeat } = brush;
  poly(outer, fill, border, 2.2);
  poly(inner, trim, accent, 1.8);
  if (diamonds) {
    const [count, x0, step, y0, dy, rx, ry, altIdx, altColor] = diamonds;
    repeat(count, i => {
      const x = x0 + i * step, y = y0 + i * dy;
      poly([x, y, x + rx, y - ry, x + rx * 2, y, x + rx, y + ry], null, i === altIdx ? altColor : accent, 1.6);
    });
  }
  if (fringe) {
    const [count, x0, y0, stepX, stepY, dx, dy] = fringe;
    repeat(count, i => line([x0 + i * stepX, y0 + i * stepY, x0 + i * stepX + dx, y0 + i * stepY + dy], accent, 1.2));
  }
}

export function paintDrawerBank(brush, [x, y, w, h], count, gap, dw, dh, colors, rim, trim, knob, alt = -1, altKnob = knob) {
  const { rect, ellipse, repeat } = brush;
  rect(x, y, w, h, colors[0], rim, 3, 3);
  repeat(count, i => {
    const dx = x + 7 + i * gap, dy = y + 18;
    rect(dx, dy, dw, dh, colors[(i + 1) % colors.length], rim, 1.5, 3);
    rect(dx + 5, dy + 4, dw - 10, dh - 8, null, trim, 1.1, 2);
    ellipse(dx + dw / 2, dy + dh / 2, 6, 4, i === alt ? altKnob : knob, rim, 1.3);
  });
}
