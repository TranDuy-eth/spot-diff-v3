import { authorDifference } from '../difficulty-sets.js';
import {
  INK, seededBrush, paintDistantStars, paintFloorboards, paintDial, paintPuddle, paintPropShadow,
} from '../scene-art.js';

/** An aurora research hut with ice charts, instruments, and a panorama of the ice field. */
export function paintAuroraObservatory(brush, changed) {
  const { rect, ellipse, path, poly, line, gradient, glow, text, clipped, at } = brush;
  const random = seededBrush(523);
  rect(0, 0, 600, 450, gradient(0, 0, 600, 450, '#324351', '#526e72', '#293d4e'));
  for (let column = 0; column < 38; column++) {
    const x = column * 16;
    line([x, 0, x, 335], column % 2 ? '#8ca09a48' : '#172b3e8f', 1.5);
    line([x + 4, 18 + column % 3 * 7, x + 3, 213], '#adcac326', 1);
  }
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
    for (let band = 0; band < 21; band++) {
      const y = band * 2.15;
      path(`M19 ${120 + y} C83 ${126 - y * .7} 135 ${41 + y} 181 ${77 + y} S249 ${137 + y} 299 ${107 + y * .4} S376 ${61 + y} 427 ${46 + y * 1.15}`, null,
        band % 4 ? '#60e3ba29' : '#b5efac66', 2.6);
    }
    for (let strand = 0; strand < 44; strand++) {
      const x = 41 + strand * 8.4;
      const y = 101 - Math.sin(strand * .174) * 30;
      line([x, y, x - 3, y + 12 + random() * 28], '#75d9ba1f', 1);
    }
    poly([25,205, 86,166, 99,167, 137,145, 160,166, 191,151, 221,171, 254,154, 282,178, 315,148, 341,160, 361,150, 417,193, 419,243, 25,243], '#536a93');
    poly([86,166, 137,145, 159,165, 139,162, 145,171, 124,162, 108,173], '#b0ccd5');
    poly([248,174, 254,154, 282,178, 315,148, 341,160, 361,150, 386,173, 359,160, 351,169, 328,164, 312,162, 291,187], '#c3dbd9');
    path('M31 198 Q104 182 173 205 Q240 192 310 193 Q367 183 419 210 V247 H31Z', '#8db4c2');
    path('M31 226 Q119 204 233 215 Q300 207 410 228 V249 H31Z', '#adced2');
    for (let patch = 0; patch < 30; patch++) {
      const x = 36 + random() * 368;
      const y = 209 + random() * 42;
      line([x - 7, y, x + 8 + random() * 17, y - 1], '#edfbeb99', 1.25);
    }
    paintPuddle(brush, 320, 226, 30, 7, '#648eab', '#def7e0bb', changed('ice-glint'));
    poly([92, 218, 104, 200, 120, 218], '#d7a282', '#5f7892', 1.2);
    poly([104, 200, 120, 218, 126, 211, 111, 198], '#b87a73');
    for (let stake = 0; stake < (changed('stakes') ? 4 : 5); stake++) {
      const x = 91 + stake * 8;
      line([x, 226, x, 233 - stake], '#773e56', 1.6);
      rect(x, 223, 5, 4, '#e8ae83', '#9c606f', .75, 1);
    }
    poly([65,51, 78,51, 48,247, 36,247], '#dffaff19');
    path('M277 51 L231 247 H238 L285 51 Z', '#dbf9e61d');
    line([214, 49, 214, 249], '#3c535e', 7);
    line([212, 49, 212, 249], '#a5b8b0', 2);
    line([31, 186, 411, 186], '#526678', 5);
  });
  path(glass, null, '#26394e', 2.5);
  rect(19, 245, 405, 14, '#9aaba3', '#304456', 2, 3);
  for (const x of [34, 102, 172, 242, 312, 397]) ellipse(x, 252, 2.3, 2.3, '#4f6067');

  at(506, 99, () => {
    rect(-62, -58, 123, 115, '#d5c89f', '#2b394f', 3, 2);
    rect(-55, -51, 110, 101, '#b6c2ad', '#e9d6a9', 1);
    for (let rule = -45; rule < 55; rule += 11) {
      line([-54, rule, 54, rule], '#617d8375', .8);
      line([rule, -51, rule, 51], '#617d8375', .8);
    }
    path('M-54 31 Q-45 13 -28 19 Q-30 4 -13 1 L-11 -13 7 -10 Q-3 -24 16 -28 L24 -43 39 -44 48 -31 43 -10 30 8 45 24 23 42 -12 37 -33 48Z', '#e5d8ac', '#749095', 1.8);
    path('M-41 26 L-23 23 -15 15 2 25 12 11 27 8 31 -7 44 -18', null, '#9a6272', 1.6);
    ellipse(12, 11, 3.8, 3.8, changed('chart') ? '#ba8263' : '#905764', '#eee1be', 1);
    ellipse(-50, -49, 3, 3, '#775b63');
    ellipse(51, -47, 3, 3, '#775b63');
    text('ICE SURVEY', -13, -39, 10, '#3d5763', 'bold Consolas');
  }, .045);
  rect(445, 166, 124, 66, '#314550', '#1d2f43', 2, 3);
  line([452, 226, 564, 226], '#a5aea3', 2);
  for (let vial = 0; vial < (changed('vials') ? 5 : 6); vial++) {
    const x = 453 + vial * 18;
    const y = 194 - vial % 3 * 4;
    rect(x, y, 13, 27 + vial % 3 * 4, ['#79a7a7','#83a79c','#a69d9f'][vial % 3], '#202f44', 1.4, 3);
    rect(x + 2, y - 4, 9, 5, '#b59f85', '#624f5b', 1);
    rect(x + 3, 214, 7, 5, '#d6d9b4', null, 0, 1);
    line([x + 3, y + 4, x + 3, 211], '#c3e7d5', 1);
  }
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
    path(changed('telescope-glass') ? 'M74 -11 Q68 -3 71 9' : 'M74 -11 Q79 -3 76 9', null, '#c6f6df', 2);
    line([-65, -8, 58, -8], '#e1ddd1c4', 1.4);
    rect(-88, -9, 13, 18, '#4e616b', '#2c3e4e', 2, 3);
  }, -.42);
  at(116, 258, () => line([-3, 0, 15, 0], '#3d4a55', 4), changed('tripod-lock') ? 1.6 : .12);

  poly([216, 303, 541, 303, 541, 385, 521, 390, 515, 348, 242, 347, 231, 397, 216, 394], '#5d655e', '#283647', 3);
  poly([197, 301, 233, 267, 519, 267, 560, 296, 549, 317, 204, 317], '#a48e73', '#2b394a', 2.8);
  poly([200, 301, 234, 268, 516, 268, 556, 298], '#c2a586', '#6e6662', 1);
  line([206, 306, 548, 305], '#ded0a9', 2);
  for (let seam = 0; seam < 5; seam++) {
    line([245 - seam * 5, 277 + seam * 4, 310 + seam * 28, 275 + seam * 4, 518 + seam * 5, 275 + seam * 4], '#5b61628b', 1);
  }
  path('M229 268 V250 Q229 243 240 244 H329 Q339 244 340 253 V288H229Z', '#667e7d', '#303f4c', 2.5);
  rect(234, 253, 98, 28, '#323f4c', '#aeb49e', 1, 3);
  for (let bar = 0; bar < 8; bar++) {
    const x = 240 + bar * 4.7;
    rect(x, 272 - (bar * 5 % 17), 3, 5 + bar * 5 % 17, '#91cdb6');
  }
  paintDial(brush, 307, 267, 14, changed('receiver-dial') ? -.16 : -1.95, '#e2dfba', '#9a9b81');
  for (let bolt = 0; bolt < 6; bolt++) ellipse(235 + bolt * 18, 285, 1.8, 1.8, '#e2d3a5');
  for (let button = 0; button < (changed('buttons') ? 4 : 5); button++) {
    rect(236 + button * 10.7, 291, 8, 5, '#6a969e', '#485760', 1, 1);
  }
  paintPropShadow(brush, 469, 290, changed('mug-shadow') ? 37 : 26, changed('mug-shadow') ? 1 : -1, '#504d5c8e');
  path('M476 253 Q500 245 496 261 Q492 272 482 272', null, '#7e5961', 3);
  path('M450 251 Q467 243 482 250 L483 280 Q469 293 451 281Z', '#be806c', '#4e4859', 2);
  ellipse(466, 250, 16, 5, '#413c49', '#e7b79a', 1.5);
  path('M451 262 Q466 270 483 261 M451 267 Q466 275 483 266', null, changed('mug-trim') ? '#b5c9b7' : '#efc097', 2);
  for (let book = 0; book < 4; book++) {
    const y = 281 - book * 5;
    poly([391, y - 7, 434, y - 3, 435, y + 2, 390, y, 376, y - 4], ['#87988e','#a48082','#6a8b9d','#b29c77'][book], '#4b5262', 1.3);
    line([395, y - 3, 431, y + 1], '#e2ceb1', 1);
  }
  poly([193, 368, 217, 349, 337, 347, 357, 363, 357, 428, 193, 430], '#657b80', '#293d50', 2.5);
  rect(200, 371, 148, 51, '#829697', '#4c6170', 2, 3);
  for (let slat = 0; slat < 6; slat++) line([203, 375 + slat * 8, 345, 374 + slat * 8], '#526473', 1);
  rect(220, 374, 25, 13, changed('crate-tag') ? '#c39387' : '#d6c7a1', '#515e6d', 1, 2);
  text('ICE CORE', 289, 401, 16, '#dce1cb', 'bold Consolas');
  for (let buckle = 0; buckle < 2; buckle++) {
    rect(212 + buckle * 111, 370, 10, 49, '#544f5e', '#384958', 1);
    rect(211 + buckle * 111, 389, 12, 12, null, '#beaa92', 2);
  }
  path('M396 390 Q430 379 467 386 L560 394 574 421 441 431 389 418Z', '#856c7c', '#4f5268', 2);
  for (let pattern = 0; pattern < 9; pattern++) {
    const x = 408 + pattern * 17;
    const y = 407 + pattern % 2 * 3;
    poly([x - 7, y, x, y - 7, x + 7, y, x, y + 7], null, pattern === 6 && changed('mat') ? '#b0d2bd' : '#d9b5a9', 1.6);
  }
  paintPropShadow(brush, 60, 370, changed('boot-shadow') ? 33 : 22, changed('boot-shadow') ? -1 : 1);
  for (let boot = 0; boot < 2; boot++) {
    const x = 44 + boot * 25;
    path(`M${x} 316 l16 4 -1 31 q-6 5 -1 10 q15 2 14 12 l-37 3 -3 -7 q8 -20 3 -53Z`, '#537582', '#273b50', 2);
    line([x - 1, 322, x + 15, 326, x + 14, 333, x, 330], '#c0b28e', 2);
  }
  for (let stud = 0; stud < 4; stud++) {
    if (stud !== 2 || !changed('boot-studs')) ellipse(48 + stud * 8, 371, 3, 2.7, '#ead1a8', '#444e5e', 1);
    ellipse(77 + stud * 8, 370, 3, 2.7, '#ead1a8', '#444e5e', 1);
  }
  const flag = changed('strap') ? '#998297' : '#ba877d';
  path('M382 342 h44 l9 14 -11 10 -4 -10 -38 0Z', flag, '#494c60', 2);
  rect(0, 0, 600, 450, glow(164, 138, 285, '#a4e9d523', '#b5e9cf00'));
}

export const auroraObservatory = {
  title: 'The Aurora Observatory', tab: 'Aurora', location: 'Northglass Station · 02:07', seed: 9301,
  paint: paintAuroraObservatory,
  differences: [
    authorDifference('ice-glint', 320, 227, 'reflection', 'Ice-field glint'),
    authorDifference('chart', 518, 111, 'camouflage', 'Survey pin'),
    authorDifference('scope-band', 164, 232, 'trim', 'Telescope band'),
    authorDifference('receiver-dial', 307, 267, 'angle', 'Receiver needle'),
    authorDifference('boot-studs', 64, 371, 'count', 'Boot studs', 17),
    authorDifference('mug-trim', 466, 266, 'trim', 'Mug bands'),
    authorDifference('mat', 510, 407, 'trim', 'Mat stitching'),
    authorDifference('vials', 549, 207, 'count', 'Sample vials', 23),
    authorDifference('stakes', 112, 227, 'count', 'Camp stakes', 18),
    authorDifference('strap', 407, 352, 'camouflage', 'Loose strap', 22),
    authorDifference('tripod-lock', 122, 263, 'angle', 'Tripod clamp', 17),
    authorDifference('buttons', 280, 296, 'count', 'Receiver keys', 16),
    authorDifference('mug-shadow', 502, 297, 'shadow', 'Mug shadow', 19),
    authorDifference('crate-tag', 229, 381, 'camouflage', 'Ice-core label'),
    authorDifference('boot-shadow', 28, 369, 'shadow', 'Boot shadow', 16),
    authorDifference('telescope-glass', 207, 211, 'reflection', 'Scope glass', 16),
  ],
};
