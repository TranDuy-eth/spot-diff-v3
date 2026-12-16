import { authorDifference } from '../difficulty-sets.js';
import {
  INK, seededBrush, paintDistantStars, paintLantern, paintLeaf, paintPuddle, paintPropShadow,
} from '../scene-art.js';

/** A caravan night market built around woven shades, spice bowls, and lapis rooftops. */
export function paintMoonBazaar(brush, changed) {
  const { rect, ellipse, path, poly, line, gradient, glow, at, text } = brush;
  const random = seededBrush(2165);
  rect(0, 0, 600, 450, gradient(0, 0, 0, 450, '#24224d', '#61416e', '#eea16e', '#b76753'));
  ellipse(305, 76, 150, 115, glow(305, 76, 150, '#deb8aa4f', '#c9a5be20', '#b19cdb00'));
  paintDistantStars(brush, 14, [0, 5, 600, 156], 86);
  path('M309 28 A30 30 0 1 0 333 74 A25 25 0 0 1 309 28Z', '#ffe8ad');
  path('M311 30 A27 27 0 0 0 295 77 M295 61 q5 -4 7 -2', null, '#d39879', 1);
  path('M0 149 Q43 125 102 132 Q167 111 207 137 Q246 113 296 138 Q359 93 431 139 Q505 123 600 130 V263H0Z', '#785079');
  path('M0 177 Q88 142 140 170 Q206 132 253 165 Q304 147 367 167 Q447 133 600 159 V270H0Z', '#a36779');
  for (let house = 0; house < 26; house++) {
    const x = house * 25 + random() * 7 - 10;
    const y = 148 + random() * 61;
    const w = 18 + random() * 23;
    const fill = ['#4a496c', '#62536c', '#815869'][house % 3];
    rect(x, y, w, 267 - y, fill, '#533c60', 1);
    if (house % 4 === 0) ellipse(x + w / 2, y + 1, w / 2, 9, fill);
    for (let window = 0; window < 3; window++) {
      const wx = x + 4 + window * w / 3.6;
      rect(wx, y + 13 + window % 2 * 10, 3.2, 6, window % 2 ? '#d2a57c' : '#edbe83', null, 0, 1);
    }
  }
  ellipse(276, 141, 13, 8, '#6b4c70');
  rect(269, 140, 14, 46, '#655070');
  line([276, 121, 276, 135], '#564563', 2);
  rect(273, 146, 6, 12, changed('tower') ? '#a9d4d4' : '#ffc482', '#584560', 1, 2);
  path('M0 253 Q130 246 227 262 Q329 246 393 253 Q520 234 600 249 V450 H0Z', gradient(0, 250, 0, 450, '#9b5966', '#bc796e', '#c88262'));
  for (let cobble = 0; cobble < 86; cobble++) {
    const x = random() * 600;
    const y = 261 + random() * 189;
    ellipse(x, y, 1 + (y - 256) / 26 * random(), .65 + random() * 1.2, cobble % 3 ? '#f3b6806e' : '#79495995');
  }
  path('M0 34 Q199 104 384 56 Q477 36 600 47', null, '#301e3e', 2.2);
  for (let pennant = 0; pennant < (changed('pennants') ? 11 : 12); pennant++) {
    const x = 18 + pennant * 45;
    const y = x < 385 ? 42 + Math.sin(x / 385 * Math.PI) * 30 + x / 30 : 53 - (x - 385) * .052;
    poly([x, y, x + 14, y + 2, x + 8, y + 17], ['#e7957b','#c3a073','#789da1','#a87093'][pennant % 4], '#563b59', 1);
  }
  function camel(x, y, s) {
    at(x, y, () => {
      path('M-40 -19 Q-34 -29 -24 -25 Q-15 -42 -7 -22 Q2 -38 10 -23 Q16 -28 21 -23 L29 -46 Q39 -54 49 -46 L47 -40 38 -39 32 -17 Q27 -6 19 -4 L16 19 9 20 12 -2 -13 -5 -23 20 -29 19 -23 -4 -34 -8 -37 4 -42 3Z', '#6c4b60', '#52394f', 1.8);
      path('M-22 -24 Q-7 -16 12 -23 L8 -5 -18 -8Z', '#957880', '#543b53', 1);
      line([-17, -19, -16, -9, -5, -8, -5, -18, 7, -17, 6, -8], '#ecae83', 1.5);
      line([47, -43, 45, -19, 28, -23], '#be8c76', 1);
    }, 0, s);
  }
  camel(301, 241, .83);
  camel(316, 209, .51);
  paintPuddle(brush, 296, 315, 42, 10, '#7c5a78', '#f0b781bd', changed('water'));
  paintPuddle(brush, 323, 350, 24, 5.5, '#876784', '#e6ab7f82');
  // Saffron stall.
  rect(43, 129, 8, 185, '#694454', '#432f46', 2);
  rect(231, 127, 8, 175, '#825054', '#472f46', 2);
  rect(54, 147, 175, 122, '#8b4b60');
  rect(61, 157, 156, 104, gradient(61, 157, 235, 261, '#7f4b60', '#c46b61', '#834b65'), '#65425b', 2);
  for (let panel = 0; panel < 5; panel++) {
    const x = 64 + panel * 31;
    line([x, 184, x, 240], '#e3a37a67', 2);
    poly([x + 14, 193, x + 25, 209, x + 14, 225, x + 3, 209], null, '#edac79a4', 1.5);
  }
  poly([14, 153, 49, 99, 211, 91, 254, 143, 247, 162, 20, 169], '#b45462', '#563546', 2.5);
  for (let strip = 0; strip < 8; strip++) {
    const bottom = 15 + strip * 29.8;
    const top = 49 + strip * 20.25;
    const tint = strip === 2 && changed('canopy') ? '#c47e72' : ['#e4826e', '#b75365'][strip % 2];
    poly([top, 100 - strip, top + 20, 99 - strip, bottom + 30, 148 - strip, bottom, 151 - strip], tint, '#714354', 1);
    path(`M${bottom} ${151 - strip} q15 27 30 -2Z`, strip % 2 ? '#a54960' : '#d67568', '#6b3c51', 1);
  }
  line([53, 101, 207, 94], '#f0ae81', 2);
  ellipse(71, 181, 34, 27, glow(71, 181, 36, '#ffc27266', '#ffb76100'));
  for (let lamp = 0; lamp < 4; lamp++) {
    const x = 54 + lamp * 50;
    line([x, 161, x, 181 + lamp % 2 * 5], '#493346', 1.5);
    paintLantern(brush, x, 184 + lamp % 2 * 5, .56, lamp === 3 && changed('lantern') ? '#f6ad9a' : '#ffd18d');
  }
  poly([16, 266, 45, 237, 217, 236, 253, 263, 244, 289, 20, 293], '#a16b64', '#543a4b', 2);
  poly([20, 264, 44, 239, 218, 237, 249, 264], '#e0aa7c', '#724654', 2);
  rect(28, 283, 214, 35, '#934c64', '#633c50', 2);
  for (let diamond = 0; diamond < 12; diamond++) {
    const x = 36 + diamond * 18;
    poly([x, 292, x + 7, 298, x, 305, x - 7, 298], null, '#efb07f', 1);
  }
  function bowl(x, y, color, accent, pile = 48) {
    ellipse(x, y + 4, 27, 9, '#67475080');
    path(`M${x - 23} ${y - 4} q3 21 23 19 q20 -1 23 -19Z`, '#a75960', '#674252', 1.5);
    ellipse(x, y - 4, 24, 9, color, '#f1bf88', 2);
    for (let fleck = 0; fleck < pile; fleck++) {
      const dx = (random() - .5) * 38;
      const dy = (random() - .5) * 11 * (1 - Math.abs(dx) / 26);
      ellipse(x + dx, y - 5 + dy, .75 + random() * 1.1, .55, accent);
    }
  }
  bowl(54, 253, '#be634f', '#fac38c');
  bowl(105, 255, '#cb9d57', '#ffe1a6');
  bowl(160, 251, '#8f8b6a', '#c8b978');
  bowl(211, 253, '#9d586a', '#e6aa87');
  for (let pod = 0; pod < (changed('pods') ? 4 : 5); pod++) {
    paintLeaf(brush, 85 + pod * 8, 253, -.4, 8, '#ac6a49', '#efaf6b');
  }
  // Indigo stall.
  rect(376, 149, 8, 180, '#6f5160', '#472f4c', 2);
  rect(565, 141, 8, 185, '#765261', '#472f4c', 2);
  rect(382, 161, 181, 134, '#414264', '#3a3153', 2);
  poly([351, 155, 399, 111, 548, 104, 597, 148, 584, 174, 359, 179], '#5f7f92', '#393953', 2.5);
  for (let strip = 0; strip < 7; strip++) {
    const x = 356 + strip * 33.8;
    const top = 399 + strip * 21.3;
    poly([top, 110 - strip, top + 21, 109 - strip, x + 35, 155 - strip, x, 156 - strip], ['#70a2a4','#5e7890','#668e9e'][strip % 3], '#4f596f', 1);
    path(`M${x} ${155 - strip} q13 32 33 -1Z`, strip % 2 ? '#536f88' : '#6f9496', '#414a65', 1.4);
  }
  line([373, 162, 572, 151], '#c9b38c', 1);
  for (let rug = 0; rug < 3; rug++) {
    const x = 391 + rug * 57;
    const y = 188 + rug % 2 * 6;
    rect(x, y, 47, 79, ['#a55969','#ca8275','#78928b'][rug], '#231f3c', 2);
    rect(x + 5, y + 6, 37, 66, null, '#edb385', 1.5);
    for (let shape = 0; shape < 3; shape++) {
      const sy = y + 19 + shape * 19;
      if (rug === 2 && shape === 1 && changed('hanging-rug')) {
        ellipse(x + 23, sy, 12, 7, '#827588', '#f7ce9e', 1.2);
      } else {
        poly([x + 23, sy - 8, x + 36, sy, x + 23, sy + 8, x + 10, sy], '#6f576f', '#f7ce9e', 1.2);
      }
    }
    for (let knot = 0; knot < 8; knot++) line([x + 3 + knot * 5.5, y + 79, x + 3 + knot * 5.5, y + 85], '#e5b58a', 1);
  }
  ellipse(376, 213, 15, 15, '#75536a', '#dda77b', 2);
  ellipse(376, 213, 10, 10, null, '#e7b688', 1);
  at(376, 213, () => line([-10, 0, 10, 0], '#ffc987', 2.5), changed('astrolabe') ? 1.25 : -.65);
  line([376, 198, 376, 171], '#d0a884', 1);

  poly([359, 302, 386, 268, 565, 265, 600, 298, 593, 324, 365, 325], '#997478', '#563a51', 2.8);
  poly([360, 301, 384, 269, 566, 266, 597, 298], '#c49e84', '#694958', 1.5);
  function vessel(x, y, scale, color, decoration = '#efc292') {
    at(x, y, () => {
      ellipse(0, 1, 17, 4, '#583d5880');
      path('M-10 -35 H10 L8 -27 Q21 -19 18 -8 Q15 2 0 1 Q-14 2 -18 -8 Q-21 -20 -8 -27 Z', color, '#52394f', 2);
      ellipse(0, -35, 10, 3, '#6e4355', decoration, 1.4);
      path('M-16 -18 Q0 -12 16 -18 M-17 -12 Q0 -6 17 -12', null, decoration, 1.5);
      path('M-12 -23 Q-17 -14 -12 -8', null, '#f5cc9c8f', 1.2);
    }, 0, scale);
  }
  const vessels = [397, 427, 458, 490, 522, 554];
  for (let index = 0; index < vessels.length; index++) {
    const y = 291 + index % 2 * 1;
    const color = index === 3 && changed('clay') ? '#bd826a' : ['#ad6d74','#7ba4a1','#c59976'][index % 3];
    vessel(vessels[index], y, .7 + index % 2 * .1, color);
  }
  paintPropShadow(brush, 535, 357, changed('jar-shadow') ? 39 : 25, changed('jar-shadow') ? -1 : 1, '#6f44649c');
  vessel(535, 355, 1.08, '#778b9c');
  vessel(569, 378, 1.18, '#a76973');
  line(changed('jar-reflection') ? [562, 353, 558, 362, 563, 367] : [575, 353, 580, 362, 575, 367], '#f5cc9c', 1.9);
  vessel(52, 360, .95, changed('blue-jar') ? '#879097' : '#568d9d');
  vessel(88, 379, 1.2, '#bb796b');
  paintPropShadow(brush, 34, 406, changed('crate-shadow') ? 34 : 21, changed('crate-shadow') ? 1 : -1, '#643f5c91');
  poly([14, 387, 46, 385, 52, 405, 22, 411], '#986b64', '#643e53', 2);
  line([19, 392, 46, 390, 48, 395, 21, 398, 24, 404, 49, 401], '#e8a779', 1.4);
  const carpet = [162, 364, 426, 360, 504, 444, 100, 445];
  poly(carpet, '#995468', '#693d57', 3);
  poly([173, 372, 417, 367, 482, 433, 123, 436], '#bf766e', '#edac87', 2);
  poly([198, 379, 404, 375, 453, 424, 149, 428], '#765570', '#f3b88a', 1.5);
  for (let tassel = 0; tassel < 26; tassel++) {
    const x = 107 + tassel * 15;
    line([x, 444, x - 2, 449], '#e9b58e', 1.3);
  }
  for (let ornament = 0; ornament < 7; ornament++) {
    const x = 169 + ornament * 39;
    const fill = ornament === 4 && changed('carpet') ? '#a8a093' : '#db9980';
    poly([x - 10, 408, x + 8, 388, x + 28, 407, x + 8, 421], fill, '#eac092', 1);
    ellipse(x + 8, 405, 4, 3.2, '#705473');
  }
  for (let coin = 0; coin < (changed('coins') ? 4 : 5); coin++) {
    ellipse(208 + coin * 7, 347 + coin % 2 * 3, 3.5, 1.9, '#efc78d', '#956256', 1);
  }
  at(446, 340, () => {
    path('M-14 0 Q0 -10 14 0 Q1 11 -14 0Z', '#ac7276', '#765166', 1);
    line([-12, 0, 12, 0], '#f5b99a', 1.5);
  }, changed('fan') ? .55 : -.52);
  text('7', 206, 210, 14, '#f6c191');
}

export const moonBazaar = {
  title: 'The Moon Bazaar', tab: 'Bazaar', location: 'Copper Dunes · 21:16', seed: 1515,
  paint: paintMoonBazaar,
  differences: [
    authorDifference('canopy', 104, 126, 'trim', 'Awning stripe', 23),
    authorDifference('water', 296, 315, 'reflection', 'Aisle puddle'),
    authorDifference('hanging-rug', 528, 226, 'trim', 'Woven medallion'),
    authorDifference('astrolabe', 376, 213, 'angle', 'Astrolabe arm'),
    authorDifference('pods', 107, 251, 'count', 'Spice pods'),
    authorDifference('carpet', 333, 406, 'camouflage', 'Carpet diamond'),
    authorDifference('jar-shadow', 535, 364, 'shadow', 'Pitcher shadow', 19),
    authorDifference('pennants', 519, 57, 'count', 'Last pennant'),
    authorDifference('blue-jar', 52, 340, 'camouflage', 'Glazed pitcher'),
    authorDifference('lantern', 204, 190, 'camouflage', 'Lantern flame'),
    authorDifference('coins', 230, 348, 'count', 'Scattered coins'),
    authorDifference('clay', 490, 276, 'camouflage', 'Clay flask'),
    authorDifference('fan', 446, 340, 'angle', 'Folded fan'),
    authorDifference('tower', 276, 152, 'camouflage', 'Tower window', 16),
    authorDifference('crate-shadow', 33, 411, 'shadow', 'Crate shadow', 22),
    authorDifference('jar-reflection', 569, 353, 'reflection', 'Pitcher glaze', 15),
  ],
};
