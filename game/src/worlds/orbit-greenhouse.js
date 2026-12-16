import { authorDifference } from '../difficulty-sets.js';
import { seededBrush, paintDistantStars, paintFoliage, paintLeaf, paintDial, paintPuddle, paintPropShadow } from '../scene-art.js';

/** The growing galley aboard a small orbital station, lit by the planet and horticulture lamps. */
export function paintOrbitGreenhouse(brush, changed) {
  const { rect, ellipse, line, path, poly, gradient, glow, text, at, clipped } = brush;
  const random = seededBrush(9302);
  rect(0, 0, 600, 450, gradient(0, 0, 600, 450, '#302b54', '#5d526e', '#263e4b'));
  for (let panel = 0; panel < 6; panel++) {
    const x = panel * 105 - 8;
    rect(x, 11, 100, 308, null, '#242c4c', 2.6, 15);
    for (const y of [23, 307]) {
      ellipse(x + 13, y, 3, 3, '#b0a4a6', '#413e5a', 1);
      ellipse(x + 88, y, 3, 3, '#b0a4a6', '#413e5a', 1);
    }
  }
  poly([0, 302, 600, 287, 600, 450, 0, 450], gradient(0, 292, 0, 450, '#3b435d', '#687b80'), '#292d48', 3);
  for (let panel = 0; panel < 10; panel++) {
    const x = panel * 72 - 30;
    line([295 + (x - 295) * .48, 307, x, 450], '#222e49', 2);
    line([300 + (x - 295) * .48, 306, x + 7, 450], '#93a7a380', 1);
  }
  line([0, 368, 600, 353], '#2e4056', 3);
  line([0, 372, 600, 356], '#91a4a6', 1);
  ellipse(166, 158, 152, 133, '#383450', '#1b2943', 4);
  ellipse(166, 158, 143, 124, '#9a8c9d', '#3c405d', 4);
  ellipse(166, 158, 134, 115, '#495268', '#c4a9ae', 3);
  const port = 'M40 158 A126 108 0 1 0 292 158 A126 108 0 1 0 40 158Z';
  clipped(port, () => {
    rect(40, 47, 255, 222, gradient(40, 58, 260, 252, '#1a2547', '#333861', '#7c627f'));
    paintDistantStars(brush, 21, [41, 54, 245, 157], 68);
    ellipse(195, 196, 75, 74, glow(195, 196, 75, '#d3b0a15e', '#ceb4bd11', '#ffcaab00'));
    ellipse(181, 207, 99, 78, gradient(115, 137, 211, 255, '#e7bea2', '#bd8b9a', '#675b87'));
    const disc = 'M82 207 A99 78 0 1 0 280 207 A99 78 0 1 0 82 207Z';
    clipped(disc, () => {
      for (let jet = 0; jet < 19; jet++) {
        const y = 141 + jet * 7;
        path(`M76 ${y + 19} Q122 ${y + 4} 181 ${y + 3} T286 ${y - 10}`, null,
          ['#f6ceab8e','#906e9b92','#eab1a087','#846d989a'][jet % 4], 3 + jet % 4);
      }
      ellipse(209, 181, 18, 6, changed('planet') ? '#c68e88' : '#e2a58b', '#f1bd9f', 1, -.18);
    });
    at(173, 198, () => {
      ellipse(0, 0, 144, 26, null, '#fdd0acbc', 5);
      ellipse(0, 3, 150, 31, null, '#d09bb5aa', 2.5);
      ellipse(0, 0, 157, 34, null, '#f3b6ae6e', 1);
    }, -.36);
    path('M72 116 Q128 61 187 67 L100 205 L83 193 L139 87 Q102 102 72 116Z', '#badfdb26');
    path(changed('port-glare') ? 'M243 90 Q267 105 272 128' : 'M243 89 Q261 91 269 110', null, '#cceae2be', 2.3);
    at(108, 116, () => {
      rect(-8, -6, 16, 12, '#ccb6b1', '#5b526e', 1.3, 2);
      for (const x of [-21, 12]) {
        rect(x, -5, 9, 10, '#79adc0', '#435476', 1, 1);
        line([x + 4, -4, x + 4, 4], '#cde2de', 1);
      }
      line([-12, 0, 13, 0], '#dbd8c2', 1);
    }, changed('satellite') ? .52 : -.44);
  });
  for (let bolt = 0; bolt < 20; bolt++) {
    const a = bolt * Math.PI / 10;
    ellipse(166 + Math.cos(a) * 139, 158 + Math.sin(a) * 119, 2.6, 2.6, '#d9c2b7', '#555873', 1);
  }
  rect(319, 28, 250, 273, '#35485b', '#202842', 4, 14);
  rect(330, 44, 226, 254, gradient(0, 44, 0, 298, '#625c83', '#4c6571', '#4a6261'), '#9989a7', 1.5, 7);
  for (const y of [53, 152, 251]) {
    rect(337, y, 210, 8, '#b9a8c4', '#394157', 1, 3);
    rect(365, y + 3, 159, 3.5, '#f3b6d1', null, 0, 1);
    ellipse(446, y + 28, 110, 45, glow(447, y + 10, 105, '#f6b8d55a', '#f6a7c500'));
  }
  for (let tray = 0; tray < 2; tray++) {
    const y = 132 + tray * 99;
    for (let pot = 0; pot < 5; pot++) {
      const x = 359 + pot * 43;
      paintFoliage(brush, x, y, 24 + ((pot + tray) * 7 % 16), ['#78a585','#acc38b','#c9c995','#5d967e'], 19 + pot + tray * 6);
      const color = tray === 1 && pot === 4 && changed('pot') ? '#c28f9c' : ['#778e9e','#899e94','#9ba687'][pot % 3];
      poly([x - 14, y - 3, x + 14, y - 3, x + 10, y + 14, x - 10, y + 14], color, '#384963', 1.4);
      ellipse(x, y - 3, 14, 3, '#607476', '#d0bea8', 1);
      line([x - 7, y + 6, x + 7, y + 6], '#e2cbb2', 1.2);
    }
    rect(338, y + 13, 212, 11, '#748597', '#273a53', 2, 2);
  }
  for (let bloom = 0; bloom < (changed('tomatoes') ? 4 : 5); bloom++) {
    const x = 428 + bloom * 7;
    const y = 109 + (bloom * 9 % 13);
    ellipse(x, y, 3.6, 3.6, '#de8f96', '#7e6469', 1);
    poly([x - 2, y - 3, x, y - 5, x + 2, y - 3], '#b7c299');
  }
  line([363, 199, 363, 176], '#bec997', 1.2);
  paintLeaf(brush, 363, 183, changed('sprout') ? -.85 : -2.56, 17, '#c5ce8d');
  for (let label = 0; label < 5; label++) {
    const x = 353 + label * 42;
    rect(x, 267, 30, 19, '#6c8391', '#314757', 1.4, 3);
    text(label === 1 && changed('label') ? 'S2' : `A${label + 1}`, x + 15, 277, 10, '#ded9b9', 'bold Consolas');
  }
  rect(560, 308, 29, 85, '#5b637f', '#344656', 2, 8);
  rect(563, 326, 22, 29, '#3b505f', '#8292a0', 1, 3);
  for (let status = 0; status < (changed('status-leds') ? 4 : 5); status++) {
    ellipse(568 + status % 2 * 12, 333 + Math.floor(status / 2) * 7, 2.5, 2.5, '#b5e0b0');
  }
  // Galley counter.
  poly([42, 309, 83, 281, 282, 282, 329, 311, 321, 401, 42, 403], '#687d83', '#28394c', 3);
  poly([42, 309, 83, 282, 281, 283, 327, 312], '#9da9aa', '#57677f', 2);
  rect(53, 322, 260, 71, '#655f7b', '#47536d', 2, 7);
  rect(68, 335, 115, 42, '#778398', '#3e4f6e', 2, 5);
  rect(191, 335, 109, 42, '#778398', '#3e4f6e', 2, 5);
  rect(91, 341, 66, 6, '#485970', '#a0aba9', 1, 3);
  rect(211, 341, 67, 6, '#485970', '#a0aba9', 1, 3);
  for (let vent = 0; vent < 11; vent++) line([212 + vent * 6, 357, 212 + vent * 6, 370], '#5b647e', 1.4);
  rect(96, 358, 42, 12, '#52677e', '#556781', 1, 3);
  text(changed('galley-code') ? 'V4' : 'V1', 117, 364, 10, '#e4dcbb', 'bold Consolas');
  ellipse(126, 296, 42, 10, '#394e65', '#c2c3b6', 2.4);
  ellipse(126, 297, 34, 6.5, '#5e8394');
  line(changed('sink-glint') ? [114, 297, 123, 295, 136, 297, 147, 295] : [114, 296, 124, 298, 136, 296, 147, 298], '#e0dccd', 1.7);
  path('M127 286 V273 Q128 258 142 264 Q147 266 144 275', null, '#485e76', 5.5);
  path('M128 282 V272 Q127 263 140 264', null, '#d3c7bc', 1.4);
  paintDial(brush, 192, 283, 12, changed('valve') ? 1.9 : -.57, '#b7c9b2', '#78899a');
  paintPropShadow(brush, 274, 303, changed('cup-shadow') ? 38 : 28, changed('cup-shadow') ? 1 : -1, '#4f536f88');
  path('M268 277 Q292 270 291 284 Q286 291 275 290', null, '#86728e', 4);
  path('M247 276 Q267 267 277 275 L277 300 Q263 308 248 298Z', '#ac91a8', '#4c536e', 2);
  ellipse(262, 275, 14, 4, '#62556e', '#d0b2b6', 1.4);
  path('M248 287 Q262 292 277 286', null, changed('cup-band') ? '#e1b99f' : '#bed5b5', 3);
  paintPuddle(brush, 392, 399, 42, 10, '#4a6176', '#abddc4', changed('floor-glint'));
  line([432, 373, 499, 367, 536, 387, 473, 396, 432, 373], '#c4ab9291', 1.5);
  const hatch = [453, 394, 515, 385, 551, 412, 487, 423];
  poly(hatch, '#687080', '#32435b', 2);
  for (let rib = 0; rib < 7; rib++) {
    const x = 463 + rib * 8;
    const a = 395 - rib;
    line([x, a, x + 27, a + 22], rib === 4 && changed('hatch') ? '#d4a7a1' : '#a0b9ae', 2.6);
  }
  ellipse(346, 341, 30, 8, '#2a3f5688');
  for (let flask = 0; flask < (changed('cartridges') ? 4 : 5); flask++) {
    const x = 333 + flask * 9;
    rect(x, 321 - flask % 2 * 4, 7, 18, '#9fb8a5', '#4f6377', 1, 2);
  }
  rect(0, 0, 600, 450, glow(452, 174, 280, '#e5a9dc20', '#f0c2ed00'));
}

export const orbitGreenhouse = {
  title: 'The Orbital Greenhouse', tab: 'Orbit', location: 'Calyx Station · 04:11', seed: 539,
  paint: paintOrbitGreenhouse,
  differences: [
    authorDifference('satellite', 108, 116, 'angle', 'Relay satellite', 24),
    authorDifference('tomatoes', 450, 115, 'count', 'Vine fruit', 23),
    authorDifference('cup-band', 263, 286, 'trim', 'Galley mug', 17),
    authorDifference('planet', 209, 181, 'camouflage', 'Planetary storm'),
    authorDifference('sprout', 363, 181, 'angle', 'Seedling leaf', 20),
    authorDifference('floor-glint', 392, 399, 'reflection', 'Hull reflection'),
    authorDifference('label', 410, 277, 'trim', 'Grow tray label'),
    authorDifference('status-leds', 576, 340, 'count', 'Status lights', 17),
    authorDifference('sink-glint', 127, 297, 'reflection', 'Sink reflection'),
    authorDifference('galley-code', 117, 364, 'trim', 'Cabinet code'),
    authorDifference('hatch', 509, 401, 'trim', 'Hatch rib'),
    authorDifference('pot', 529, 232, 'camouflage', 'Plant pot'),
    authorDifference('port-glare', 261, 106, 'reflection', 'Porthole glare'),
    authorDifference('cup-shadow', 300, 314, 'shadow', 'Cup shadow', 20),
    authorDifference('cartridges', 356, 330, 'count', 'Cartridges', 20),
    authorDifference('valve', 192, 283, 'angle', 'Sink valve', 16),
  ],
};
