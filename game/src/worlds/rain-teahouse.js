import { authorDifference } from '../difficulty-sets.js';
import {
  INK, seededBrush, paintFoliage, paintLeaf, paintPuddle, paintLantern, paintPropShadow,
} from '../scene-art.js';

/** A rooftop teahouse above the rain, with glazed stone, bonsai, and light from the city below. */
export function paintRainTeahouse(brush, changed) {
  const { rect, ellipse, path, poly, line, gradient, glow, at, text } = brush;
  const random = seededBrush(816);
  rect(0, 0, 600, 450, gradient(0, 18, 0, 425, '#435777', '#967f9d', '#d29d9c', '#466467'));
  ellipse(465, 103, 150, 98, glow(465, 105, 143, '#e3b3ac73', '#e5acb023', '#eb9ca900'));
  ellipse(464, 92, 31, 31, '#edbbab');
  for (let cloud = 0; cloud < 9; cloud++) {
    const x = random() * 620;
    const y = 28 + random() * 119;
    path(`M${x} ${y} q38 -13 75 -5 t73 6 q-38 11 -78 6 t-70 -7Z`, '#b3a1b2aa');
  }
  path(changed('moon-edge') ? 'M461 65 Q477 85 465 105 Q474 91 478 75 Z' : 'M465 65 Q449 85 461 105 Q452 91 448 75 Z', '#c8999d');
  for (let layer = 0; layer < 2; layer++) {
    for (let building = 0; building < 24; building++) {
      const x = building * 26 - 8 + layer * 8;
      const y = 140 + random() * 74 + layer * 17;
      const width = 12 + random() * 30;
      rect(x, y, width, 283 - y, layer ? '#4a6072' : '#77758b');
      if (building % 3 === 0) {
        poly([x - 4, y, x + width / 2, y - 10, x + width + 4, y], layer ? '#4a5c70' : '#746d85');
        line([x + width / 2, y - 10, x + width / 2, y - 21], '#626781', 1);
      }
      for (let floor = 0; floor < 5; floor++) {
        for (let unit = 0; unit < 3; unit++) {
          if (random() > .49) rect(x + 3 + unit * width / 3.5, y + 9 + floor * 9, 2.5, 3.5, layer ? '#edc19a' : '#ddad9a');
        }
      }
    }
  }
  poly([475, 164, 494, 146, 506, 146, 524, 164], '#4f596c', '#7c7180', 1);
  line([501, 146, 501, 131], '#5c6476', 2);
  rect(498, 127, 6, 5, changed('tower-light') ? '#a6dbca' : '#ffca9a', '#6f6579', 1);
  for (let drop = 0; drop < 162; drop++) {
    const x = random() * 608;
    const y = random() * 431;
    line([x, y, x - 8, y + 14], '#ecedee6f', .74);
  }
  rect(0, 251, 600, 199, gradient(0, 253, 0, 450, '#647873', '#60787c', '#304c5c'));
  for (let row = 0; row < 8; row++) {
    const y = 256 + row * row * 4;
    line([0, y, 600, y], '#344d5b', 2);
    line([0, y + 2, 600, y + 2], '#b1b5a087', 1);
  }
  for (let column = -4; column <= 12; column++) {
    const edge = column * 85;
    line([300 + (edge - 300) * .34, 251, edge, 450], '#344c5b', 2);
  }
  for (let glaze = 0; glaze < 65; glaze++) {
    const x = random() * 600;
    const y = 280 + random() * 170;
    ellipse(x, y, 2.6 + random() * 9, .8 + random() * .9, glaze % 4 ? '#b2ced175' : '#dcb49fa9');
  }
  rect(0, 221, 600, 8, '#455866', '#314658', 2, 2);
  rect(0, 250, 600, 8, '#75918a', '#344e5c', 2, 2);
  for (let rail = 0; rail < 17; rail++) {
    const x = rail * 38;
    line([x, 224, x, 253], '#435c67', 2.7);
    poly([x + 6, 237, x + 18, 230, x + 30, 237, x + 18, 246], null, '#667e82', 1);
  }
  rect(25, 87, 13, 250, '#6a515a', '#333c4e', 2.5);
  line([29, 95, 29, 333], '#bb8d7a', 2);
  rect(277, 77, 10, 233, '#675660', '#364354', 2);
  path('M-20 44 Q50 45 79 5 Q148 32 206 26 Q272 35 339 65 L314 104 Q203 76 6 98 L-18 94Z', '#596e7a', '#334252', 3);
  for (let tile = 0; tile < 22; tile++) {
    const x = tile * 15 - 8;
    const y = 64 - Math.sin(tile * .166) * 18 + tile * 1.1;
    path(`M${x - 7} ${y - 15} q13 15 13 27 l18 1 q-6 -17 -17 -30Z`, ['#768a8a','#65858a','#567280'][tile % 3], '#455d6b', 1.3);
  }
  path('M-10 92 Q166 63 331 92 L310 111 Q170 87 0 109Z', '#875b65', '#493d51', 2.7);
  path('M4 101 Q168 75 320 102', null, '#db9d86', 2);
  function paperLamp(x, y, variant = false) {
    line([x, 94, x, y - 29], '#3b4155', 2);
    ellipse(x, y, 49, 49, glow(x, y, 49, '#ffd29f49', '#ffc99800'));
    ellipse(x, y, 20, 26, '#ecaf88', '#6f5567', 2);
    ellipse(x, y, 11, 25, null, '#a36e74', 1.2);
    path(`M${x - 17} ${y - 11} Q${x} ${y - 5} ${x + 17} ${y - 11} M${x - 19} ${y + 5} Q${x} ${y + 12} ${x + 19} ${y + 5}`, null, variant ? '#a97080' : '#ffdec0', 2);
    rect(x - 9, y - 27, 18, 5, '#725560', '#443d53', 1.3, 2);
    rect(x - 8, y + 23, 16, 5, '#725560', '#443d53', 1.3, 2);
    line([x, y + 28, x, y + 37, x - 2, y + 42], '#cf947e', 2);
  }
  paperLamp(76, 135);
  paperLamp(221, 133, changed('lantern-trim'));
  at(136, 161, () => {
    rect(-20, -38, 40, 76, '#9c6869', '#4a485e', 2, 2);
    rect(-16, -34, 32, 68, '#e5ae88', '#b77971', 1);
    text(changed('sign') ? 'RAIN' : 'MIST', 0, -14, 11, '#604f63', 'bold Consolas');
    text('T E A', 0, 5, 11, '#604f63', 'bold Consolas');
    path('M-7 17 Q0 25 7 17 M0 14 L2 10', null, '#7d6068', 1.5);
  }, -.04);
  paintPuddle(brush, 175, 406, 57, 11, '#7f7e94', '#ecc19f', changed('puddle'));
  paintPuddle(brush, 402, 377, 53, 10, '#708d98', '#cce2d0', changed('far-puddle'));
  paintPuddle(brush, 332, 427, 65, 12, '#627b88', '#b8d3c8');
  rect(65, 310, 13, 90, '#634b58', '#344251', 2, 3);
  rect(265, 311, 13, 86, '#684f5a', '#344251', 2, 3);
  poly([47, 301, 89, 264, 251, 260, 309, 296, 301, 321, 53, 326], '#936963', '#433b4e', 3);
  poly([51, 301, 89, 266, 251, 262, 305, 298], '#c69980', '#8f6566', 1.5);
  line([60, 309, 296, 305], '#efc29d', 2.4);
  poly([98, 275, 152, 270, 159, 301, 101, 307], '#b87b7d', '#907079', 1);
  for (let stripe = 0; stripe < 7; stripe++) {
    const x = 101 + stripe * 8;
    line([x, 276, x + 6, 305], stripe === 4 && changed('linen') ? '#f9bd9b' : '#dfacb1', 1.5);
  }
  for (let stripe = 0; stripe < 5; stripe++) line([101, 279 + stripe * 6, 155, 275 + stripe * 6], '#f2c3ad', 1);
  paintPropShadow(brush, 203, 290, changed('pot-shadow') ? 43 : 36, changed('pot-shadow') ? 1 : -1, '#5d4d6486');
  path('M218 262 Q242 246 245 261 Q246 272 226 275 M177 266 Q160 265 158 251 Q167 252 174 261 H182', null, '#6b5b6d', 5);
  path('M179 259 Q195 243 215 254 Q232 259 230 276 Q222 287 194 287 Q171 282 179 259Z', gradient(175, 249, 232, 286, '#dca7a0', '#e8c3a3', '#a87989'), '#684f63', 2);
  ellipse(201, 251, 15, 4.5, '#a87787', '#674f65', 1.5);
  ellipse(202, 246, 5.5, 3, '#765a6c');
  path('M184 272 Q194 266 203 273 T225 271', null, '#816c91', 2.3);
  poly([204, 271, 207, changed('teapot-leaf') ? 264 : 277, 212, 270, 209, 273], '#7d7090');
  path('M198 242 Q188 232 207 227 Q217 223 207 215', null, '#f4dcce9d', 1.2);
  for (let cup = 0; cup < (changed('cups') ? 4 : 5); cup++) {
    const x = 245 + cup * 8;
    const y = 289 + cup % 2 * 7;
    path(`M${x - 4} ${y} h8 l-2 7 h-4Z`, '#cfc3ac', '#665b70', 1.1);
    ellipse(x, y, 4, 2, '#775c6b', '#dabca7', .8);
  }
  at(107, 361, () => {
    rect(-30, -9, 60, 16, '#916e68', '#424456', 2, 4);
    rect(-23, 8, 7, 25, '#625763', '#414257', 1, 2);
    rect(16, 8, 7, 25, '#625763', '#414257', 1, 2);
    line([-24, -2, 22, -2], changed('stool') ? '#afc3b0' : '#e5b791', 2);
  }, -.08);
  for (const [x, y, size, seed] of [[346, 287, 43, 1], [407, 299, 55, 3], [545, 289, 50, 5], [522, 362, 58, 7], [361, 355, 36, 9], [78, 427, 49, 12]]) {
    paintFoliage(brush, x, y - 14, size, ['#587f70','#79a28a','#a1b48b','#48756f'], seed,
      x === 522 && changed('leaf') ? { branch: 5, leaf: 3, color: '#bc9e82' } : null);
    ellipse(x, y + 4, size * .55, 8, '#2f465a69');
    poly([x - size * .4, y - 18, x + size * .4, y - 18, x + size * .28, y + 7, x - size * .28, y + 9], ['#b27f77','#91949b','#996f7e'][seed % 3], '#435265', 1.8);
    ellipse(x, y - 18, size * .41, 5.8, '#4f5c5d', '#d7aa96', 1.4);
    line([x - size * .3, y - 7, x + size * .31, y - 7], x === 346 && changed('planter') ? '#b6cdb9' : '#e2b498', 2.2);
  }
  for (let bud = 0; bud < (changed('buds') ? 4 : 5); bud++) {
    const x = 377 + bud * 9;
    const y = 236 - Math.sin(bud) * 8;
    paintLeaf(brush, x, y, -.85, 8, '#e2a5a0', '#f6ccb8');
  }
  at(572, 398, () => {
    ellipse(0, 0, 25, 16, '#728d91', '#394e65', 2);
    ellipse(0, -4, 18, 7, '#465d70', '#b3c7b9', 2);
    path('M17 -10 Q37 -22 32 -4 Q29 4 22 4', null, '#869e9b', 3);
    at(-16, -4, () => poly([0, -4, -30, -8, -36, -5, -32, 0, 0, 5], '#879f9d', '#3d5668', 1.7), changed('watering-spout') ? .38 : -.45);
  });
  paintLantern(brush, 460, 425, .69, changed('walk-light') ? '#f5bfa6' : '#e2d8a4');
  rect(0, 0, 600, 450, glow(130, 188, 246, '#ffd39f12', '#ffcba200'));
}

export const rainTeahouse = {
  title: 'The Rain Teahouse', tab: 'Rain', location: 'Fern Terrace · 18:32', seed: 773,
  paint: paintRainTeahouse,
  differences: [
    authorDifference('lantern-trim', 221, 133, 'trim', 'Lantern ribs', 23),
    authorDifference('sign', 136, 146, 'trim', 'Tea sign'),
    authorDifference('puddle', 175, 406, 'reflection', 'Pavilion reflection'),
    authorDifference('teapot-leaf', 208, 271, 'angle', 'Glaze motif', 16),
    authorDifference('buds', 402, 230, 'count', 'Pink buds', 22),
    authorDifference('tower-light', 501, 130, 'camouflage', 'Tower beacon', 17),
    authorDifference('stool', 106, 359, 'trim', 'Stool inlay'),
    authorDifference('planter', 346, 280, 'trim', 'Planter band'),
    authorDifference('cups', 272, 296, 'count', 'Tea cups', 21),
    authorDifference('leaf', 548, 305, 'camouflage', 'Bonsai leaf', 19),
    authorDifference('walk-light', 460, 422, 'camouflage', 'Step light'),
    authorDifference('watering-spout', 541, 383, 'angle', 'Watering spout', 22),
    authorDifference('pot-shadow', 220, 300, 'shadow', 'Teapot shadow', 15),
    authorDifference('linen', 136, 289, 'trim', 'Linen stripe'),
    authorDifference('far-puddle', 402, 377, 'reflection', 'Rainwater glint'),
    authorDifference('moon-edge', 463, 86, 'shadow', 'Moon silhouette', 19),
  ],
};
