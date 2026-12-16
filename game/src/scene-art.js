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
  return { ctx, path, rect, ellipse, poly, line, gradient, glow, text, at, clipped };
}

export function paintPaperTooth(brush, seed, darkness = .17) {
  const { ctx, rect, glow } = brush;
  const random = seededBrush(seed);
  rect(0, 0, 600, 450, glow(300, 207, 399, '#030e1500', '#030e1500', `rgba(8,15,24,${darkness})`));
  for (let dot = 0; dot < 8000; dot++) {
    const x = random() * 600;
    const y = random() * 450;
    ctx.fillStyle = dot % 2 ? '#fff1cf16' : '#14212a25';
    ctx.fillRect(x, y, .6 + random() * 1.8, .5 + random() * 1.2);
  }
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
    ellipse(0, 1, 39, 39, glow(0, 1, 39, '#ffcc6959', '#ffad311a', '#ff963100'));
    ellipse(0, -17, 4, 5, null, '#332a31', 2);
    poly([-12,-10, -6,-16, 6,-16, 12,-10], metal, INK);
    rect(-10, -9, 20, 22, flame, metal, 2, 3);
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

export function paintPropShadow(brush, x, y, length, direction = 1, tint = '#13223084') {
  const { path } = brush;
  path(`M ${x - 9} ${y - 3} Q ${x + direction * length * .58} ${y - 3} ${x + direction * length} ${y + 8} Q ${x + direction * length * .58} ${y + 13} ${x - 8} ${y + 5} Z`, tint);
}
