import { authorDifferences } from '../difficulty-sets.js';
import {
  seededBrush, paintDistantStars, paintFloorboards, paintDial, paintPuddle, paintPropShadow, paintScatteredStrokes,
  paintPaneling, paintParallelLines, paintTabletop, paintMug, paintReflectedLight, paintContactShadow,
} from '../scene-art.js';

export function paintAuroraObservatory(brush, changed) {
  const { ctx, rect, ellipse, path, poly, line, gradient, text, clipped, at, repeat, backdrop, outline } = brush;
  const random = seededBrush(523);
  backdrop(gradient(0, 0, 600, 450, '#324351', '#526e72', '#293d4e'));
  paintPaneling(brush, 335, 16, '#adcac326', '#172b3e8f');
  paintFloorboards(brush, 335, ['#354655', '#6b7777', '#7e8e89'], '#354658');
  rect(0, 0, 600, 17, '#283549');
  rect(0, 16, 600, 5, '#899a98');
  rect(18, 36, 405, 235, '#233148', '#181e34', 3, 17);
  rect(24, 43, 393, 217, '#718f93', '#192b42', 2, 12);
  const glass = 'M39 51 H401 Q408 51 408 62 V247 H33 V62 Q33 51 39 51Z';
  clipped(glass, () => {
    rect(29, 48, 382, 205, gradient(35, 52, 346, 245, '#172949', '#252d59', '#386388', '#a0d0cc'));
    paintDistantStars(brush, 35, [35, 53, 372, 154], 75);
    ellipse(322, 95, 16, 16, '#e1e8ca');
    ellipse(327, 90, 14, 14, '#243a60');
    repeat(21, band => {
      const y = band * 2.15;
      ctx.globalAlpha = .17 + .83 * Math.sin((band + .5) * Math.PI / 21);
      outline(`M19 ${120 + y} C83 ${126 - y * .7} 135 ${41 + y} 181 ${77 + y} S249 ${137 + y} 299 ${107 + y * .4} S376 ${61 + y} 427 ${46 + y * 1.15}`,
        gradient(46, 40, 395, 138, '#b286f48c', '#a6f3c77c', '#5bdfc035', '#d6ffb29e'), 2.6);
    });
    ctx.globalAlpha = 1;
    poly([25,205, 86,166, 99,167, 137,145, 160,166, 191,151, 221,171, 254,154, 282,178, 315,148, 341,160, 361,150, 417,193, 419,243, 25,243], '#536a93');
    path('M31 198 Q104 182 173 205 Q240 192 310 193 Q367 183 419 210 V247 H31Z', '#8db4c2');
    path('M31 226 Q119 204 233 215 Q300 207 410 228 V249 H31Z', '#adced2');
    paintScatteredStrokes(brush, random, 30, [29, 209, 368, 42], [15, -1, 17], '#edfbeb99', 1.25);
    paintPuddle(brush, 320, 226, 30, 7, '#648eab', '#def7e0bb', changed('ice-glint'));
    poly([92, 218, 104, 200, 120, 218], '#d7a282', '#5f7892', 1.2);
    poly([104, 200, 120, 218, 126, 211, 111, 198], '#b87a73');
    repeat(changed('stakes') ? 4 : 5, stake => {
      const x = 91 + stake * 8;
      line([x, 226, x, 233 - stake], '#773e56', 1.6);
      rect(x, 223, 5, 4, '#e8ae83', '#9c606f', .75, 1);
    });
    line([214, 49, 214, 249], '#3c535e', 7);
    line([212, 49, 212, 249], '#a5b8b0', 2);
    line([31, 186, 411, 186], '#526678', 5);
  });
  outline(glass, '#26394e', 2.5);
  rect(19, 245, 405, 14, '#9aaba3', '#304456', 2, 3);
  for (const x of [34, 102, 172, 242, 312, 397]) ellipse(x, 252, 2.3, 2.3, '#4f6067');

  at(506, 99, () => {
    rect(-62, -58, 123, 115, '#d5c89f', '#2b394f', 3, 2);
    rect(-55, -51, 110, 101, '#b6c2ad', '#e9d6a9', 1);
    path('M-54 31 Q-45 13 -28 19 Q-30 4 -13 1 L-11 -13 7 -10 Q-3 -24 16 -28 L24 -43 39 -44 48 -31 43 -10 30 8 45 24 23 42 -12 37 -33 48Z', '#e5d8ac', '#749095', 1.8);
    outline('M-41 26 L-23 23 -15 15 2 25 12 11 27 8 31 -7 44 -18', '#9a6272', 1.6);
    ellipse(12, 11, 3.8, 3.8, changed('chart') ? '#ba8263' : '#905764', '#eee1be', 1);
    ellipse(-50, -49, 3, 3, '#775b63');
    ellipse(51, -47, 3, 3, '#775b63');
    text('ICE SURVEY', -13, -39, 10, '#3d5763', 'bold Consolas');
  }, .045);
  rect(445, 166, 124, 66, '#314550', '#1d2f43', 2, 3);
  line([452, 226, 564, 226], '#a5aea3', 2);
  repeat(changed('vials') ? 5 : 6, vial => {
    const x = 453 + vial * 18;
    const y = 194 - vial % 3 * 4;
    rect(x, y, 13, 27 + vial % 3 * 4, ['#79a7a7','#83a79c','#a69d9f'][vial % 3], '#202f44', 1.4, 3);
    rect(x + 2, y - 4, 9, 5, '#b59f85', '#624f5b', 1);
    rect(x + 3, 214, 7, 5, '#d6d9b4', null, 0, 1);
    line([x + 3, y + 4, x + 3, 211], '#c3e7d5', 1);
  });
  rect(441, 235, 135, 11, '#84908a', '#34454e', 2, 2);
  poly([123, 259, 134, 259, 102, 394, 92, 395], '#5a656b', '#253744', 2);
  poly([126, 258, 139, 258, 174, 388, 164, 393], '#75827e', '#253744', 2);
  poly([130, 261, 138, 262, 139, 407, 129, 408], '#a19787', '#253744', 2);
  ellipse(133, 251, 15, 15, '#adad96', '#303b46', 2.5);
  at(138, 244, () => {
    rect(-77, -15, 150, 28, gradient(0, -15, 0, 13, '#8aadae','#acc4b9','#527583'), '#293c51', 2.8, 6);
    rect(-42, -16, 12, 30, '#d9b68d', '#5c6871', 1.5);
    rect(24, -16, 9, 30, changed('scope-band') ? '#8c829b' : '#d1aa84', '#5c6871', 1.5);
    rect(60, -21, 16, 41, '#8fb5b4', '#253c50', 2, 4);
    ellipse(74, 0, 7, 18, '#31435f', '#bbc5af', 2);
    outline(changed('telescope-glass') ? 'M74 -11 Q68 -3 71 9' : 'M74 -11 Q79 -3 76 9', '#c6f6df', 2);
    line([-65, -8, 58, -8], '#e1ddd1c4', 1.4);
    rect(-88, -9, 13, 18, '#4e616b', '#2c3e4e', 2, 3);
  }, -.42);
  at(116, 258, () => line([-3, 0, 15, 0], '#3d4a55', 4), changed('tripod-lock') ? 1.6 : .12);

  paintContactShadow(brush, 420, 391, 169, 34);
  poly([216, 303, 541, 303, 541, 385, 521, 390, 515, 348, 242, 347, 231, 397, 216, 394], '#5d655e', '#283647', 3);
  paintTabletop(brush, [200, 301, 234, 268, 516, 268, 556, 298], [317, 317],
    ['#a48e73', '#c2a586', '#414a51', '#ded0a9']);
  paintReflectedLight(brush, 384, 391, 282, 105, 14, '#a9e3c47c');
  path('M229 268 V250 Q229 243 240 244 H329 Q339 244 340 253 V288H229Z', '#667e7d', '#303f4c', 2.5);
  rect(234, 253, 98, 28, '#323f4c', '#aeb49e', 1, 3);
  repeat(8, bar => {
    const x = 240 + bar * 4.7;
    rect(x, 272 - (bar * 5 % 17), 3, 5 + bar * 5 % 17, '#91cdb6');
  });
  paintDial(brush, 307, 267, 14, changed('receiver-dial') ? -.16 : -1.95, '#e2dfba', '#9a9b81');
  repeat(6, bolt => ellipse(235 + bolt * 18, 285, 1.8, 1.8, '#e2d3a5'));
  repeat(changed('buttons') ? 4 : 5, button => {
    rect(236 + button * 10.7, 291, 8, 5, '#6a969e', '#485760', 1, 1);
  });
  paintPropShadow(brush, 469, 290, changed('mug-shadow') ? 37 : -26, '#504d5c8e');
  paintMug(brush, 466, 250, 16, 34, ['#be806c', '#e7b79a', changed('mug-trim') ? '#b5c9b7' : '#efc097', '#4e4859'], true);
  poly([193, 368, 217, 349, 337, 347, 357, 363, 357, 428, 193, 430], '#657b80', '#293d50', 2.5);
  rect(200, 371, 148, 51, '#829697', '#4c6170', 2, 3);
  paintParallelLines(brush, 6, [203, 375, 142, -1], [0, 8], '#526473');
  rect(220, 374, 25, 13, changed('crate-tag') ? '#c39387' : '#d6c7a1', '#515e6d', 1, 2);
  text('ICE CORE', 289, 401, 16, '#dce1cb', 'bold Consolas');
  path('M396 390 Q430 379 467 386 L560 394 574 421 441 431 389 418Z', '#856c7c', '#4f5268', 2);
  repeat(9, pattern => {
    const x = 408 + pattern * 17;
    const y = 407 + pattern % 2 * 3;
    poly([x - 7, y, x, y - 7, x + 7, y, x, y + 7], null, pattern === 6 && changed('mat') ? '#b0d2bd' : '#d9b5a9', 1.6);
  });
  paintPropShadow(brush, 60, 370, changed('boot-shadow') ? -33 : 22);
  repeat(2, boot => {
    const x = 44 + boot * 25;
    path(`M${x} 316 l16 4 -1 31 q-6 5 -1 10 q15 2 14 12 l-37 3 -3 -7 q8 -20 3 -53Z`, '#537582', '#273b50', 2);
    line([x - 1, 322, x + 15, 326, x + 14, 333, x, 330], '#c0b28e', 2);
  });
  repeat(4, stud => {
    if (stud !== 2 || !changed('boot-studs')) ellipse(48 + stud * 8, 371, 3, 2.7, '#ead1a8', '#444e5e', 1);
    ellipse(77 + stud * 8, 370, 3, 2.7, '#ead1a8', '#444e5e', 1);
  });
  const flag = changed('strap') ? '#998297' : '#ba877d';
  path('M382 342 h44 l9 14 -11 10 -4 -10 -38 0Z', flag, '#494c60', 2);
}

export const auroraObservatory = {
  title: 'The Aurora Observatory', tab: 'Aurora', location: 'Northglass Station · 02:07', seed: 9301,
  paint: paintAuroraObservatory,
  lighting: {
    pools: [[149, 118, 170, 105, '#7de5ee62'], [339, 114, 115, 103, '#a7f97049'], [280, 279, 120, 66, '#8afee24c']],
    shaft: [[166, 119, 316, 356, 85], '#a1ffd62c'],
  },
  differences: authorDifferences([
    ['ice-glint', 320, 227, 'reflection', 'Ice-field glint'],
    ['chart', 518, 111, 'camouflage', 'Survey pin'],
    ['scope-band', 164, 232, 'trim', 'Telescope band'],
    ['receiver-dial', 307, 267, 'angle', 'Receiver needle'],
    ['boot-studs', 64, 371, 'count', 'Boot studs', 17],
    ['mug-trim', 466, 266, 'trim', 'Mug bands'],
    ['mat', 510, 407, 'trim', 'Mat stitching'],
    ['vials', 549, 207, 'count', 'Sample vials', 23],
    ['stakes', 112, 227, 'count', 'Camp stakes', 18],
    ['strap', 407, 352, 'camouflage', 'Loose strap', 22],
    ['tripod-lock', 122, 263, 'angle', 'Tripod clamp', 17],
    ['buttons', 280, 296, 'count', 'Receiver keys', 16],
    ['mug-shadow', 502, 297, 'shadow', 'Mug shadow', 19],
    ['crate-tag', 229, 381, 'camouflage', 'Ice-core label'],
    ['boot-shadow', 28, 369, 'shadow', 'Boot shadow', 16],
    ['telescope-glass', 207, 211, 'reflection', 'Scope glass', 16],
  ]),
};
