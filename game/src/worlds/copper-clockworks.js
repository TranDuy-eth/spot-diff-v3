import { authorDifference } from '../difficulty-sets.js';
import { INK, seededBrush, paintDial, paintFloorboards, paintPropShadow } from '../scene-art.js';

/** An amber-lit repair shop, where the individual clock faces and tools tell different times. */
export function paintCopperClockworks(brush, changed) {
  const { rect, ellipse, line, path, poly, gradient, glow, text, at, clipped } = brush;
  const random = seededBrush(74);
  rect(0, 0, 600, 450, gradient(10, 0, 582, 394, '#745061', '#9c6951', '#503747'));
  for (let stripe = 0; stripe < 48; stripe++) {
    const x = stripe * 13;
    line([x, 0, x, 344], stripe % 2 ? '#ecb78038' : '#49344375', 1.8);
    for (let ornament = 0; ornament < 5; ornament++) {
      const y = 18 + ornament * 62;
      path(`M${x - 4} ${y + 13} q-7 -11 3 -15 q10 5 3 15 l-3 6Z`, null, '#e3a77757', 1);
    }
  }
  paintFloorboards(brush, 337, ['#593c46','#865a4c','#aa7358'], '#4c3542', 355);
  rect(0, 328, 600, 12, '#5e3b44', '#453041', 2);
  rect(23, 47, 153, 185, '#583840', '#382b3d', 3, 48);
  const window = 'M33 222 V101 Q33 57 99 57 Q166 57 166 101 V222Z';
  clipped(window, () => {
    rect(31, 52, 140, 175, gradient(0, 53, 140, 222, '#496681', '#a0a1a3', '#edbd90'));
    path('M27 165 L42 141 55 141 72 121 87 132 102 131 118 142 145 124 167 145 V226H27Z', '#8c727d');
    for (let roof = 0; roof < 8; roof++) {
      const x = 33 + roof * 18;
      const y = 153 + (roof * 11 % 32);
      poly([x - 2,y, x + 8,y - 9, x + 19,y, x + 18,226, x,226], ['#685c71','#787082','#776371'][roof % 3], '#696975', 1);
      for (let window = 0; window < 4; window++) {
        if (roof === 5 && window === 1 && changed('window-roof')) continue;
        rect(x + window % 2 * 6 + 3, y + 9 + Math.floor(window / 2) * 8, 4.5, 5.5, '#e8bc8d');
      }
    }
    const flare = changed('glass') ? [42,91, 59,83, 79,209, 66,211] : [57,84, 71,80, 52,211, 40,211];
    poly(flare, '#fff2ba4d');
    line([99, 52, 99, 224], '#805958', 6);
    line([29, 152, 172, 152], '#804f51', 6);
    line([96, 53, 96, 223], '#c89879', 1);
  });
  path(window, null, '#c29a75', 3);
  rect(18, 220, 166, 12, '#aa7858', '#563744', 2, 3);
  line([24, 223, 177, 223], '#ecc395', 1.4);

  function gear(x, y, r, teeth, fill, angle = 0) {
    at(x, y, () => {
      const outline = [];
      for (let tooth = 0; tooth < teeth * 4; tooth++) {
        const a = tooth * Math.PI * 2 / (teeth * 4);
        const tip = tooth % 4 === 1 || tooth % 4 === 2 ? r : r * .79;
        outline.push(Math.cos(a) * tip, Math.sin(a) * tip);
      }
      poly(outline, fill, '#503b48', 1.5);
      ellipse(0, 0, r * .56, r * .56, '#5f4750', '#e8bc7c', 1.5);
      for (let arm = 0; arm < 5; arm++) {
        const a = arm * Math.PI * .4;
        line([0, 0, Math.cos(a) * r * .55, Math.sin(a) * r * .55], fill, 2);
      }
      ellipse(0, 0, r * .15, r * .15, '#eac185', '#5d414b', 1);
    }, angle);
  }
  path('M211 297 V86 Q207 55 244 51 Q280 49 286 31 Q292 48 322 50 Q356 52 367 82 V297Z', '#623f45', '#3a2c3e', 4);
  path('M221 287 V91 Q221 66 245 64 Q277 63 286 47 Q294 66 329 65 Q351 67 357 89 V287Z', gradient(223, 78, 360, 239, '#a57556','#754d49','#af7752'), '#c18d62', 2);
  ellipse(289, 115, 53, 52, '#835650', '#4a3442', 2.5);
  paintDial(brush, 289, 115, 45, changed('regulator-needle') ? -1.8 : -.72, '#f0d59d', '#c89c61');
  for (const [label, x, y] of [['XII',289,83],['III',319,116],['VI',288,147],['IX',258,114]]) {
    text(label, x, y, 11, '#644b4c');
  }
  line([289, 115, 276, 131], '#544149', 3);
  ellipse(289, 115, 4, 4, '#734b49', '#e1c483', 1);
  path('M248 181 Q289 154 331 181 V272 H248 Z', '#493746', '#d39d65', 3);
  rect(254, 188, 71, 76, gradient(253, 181, 323, 261, '#74858b', '#465361', '#5a5b68'), '#322d3f', 2, 3);
  for (let spring = 0; spring < 5; spring++) gear(263 + spring * 13, 201 + spring % 2 * 13, 9 + spring % 2 * 3, 9, '#bd9666', spring);
  at(288, 185, () => {
    line([0, 0, 0, 58], '#d5ad79', 3);
    ellipse(0, 58, 14, 14, '#d4a76f', '#6d5157', 2);
    ellipse(-3, 55, 7, 7, '#efcb8e');
  }, changed('pendulum') ? -.34 : .2);
  line([258, 190, 259, 247, 268, 254], '#e7d7b47e', 2);
  line([313, 189, 314, 264], '#e7d7b44b', 2);
  for (const [x, y, radius, color] of [[414, 52, 24, '#b6a37b'], [510, 61, 35, '#ad6d61'], [449, 132, 37, '#bd875d'], [554, 148, 24, '#896963']]) {
    ellipse(x, y + 4, radius + 8, radius + 8, '#58404b', '#4c3544', 2.8);
    paintDial(brush, x, y, radius, x === 449 && changed('small-needle') ? 2.6 : -(x % 7) * .45 - .2, '#e5ce9e', color);
    if (x === 510) {
      text(changed('clock-face') ? 'VI' : 'IV', x, y + 15, 12, '#644c4f');
    }
  }
  rect(388, 187, 187, 11, '#98694e', '#4e3746', 2, 3);
  for (let book = 0; book < (changed('manuals') ? 5 : 6); book++) {
    const x = 391 + book * 12;
    const h = 23 + book * 7 % 17;
    rect(x, 187 - h, 10, h, ['#986777','#787a73','#a97564','#bb8a5c'][book % 4], '#573e4e', 1.2, 2);
    line([x + 3, 182 - h, x + 8, 182 - h], '#e0b787', 1.4);
  }
  for (let pocket = 0; pocket < 4; pocket++) {
    const x = 493 + 22 * pocket;
    ellipse(x, 173, 9, 10, '#a57960', '#463743', 1.2);
    ellipse(x, 173, 6.4, 6.4, pocket === 1 && changed('pocket') ? '#bcc3a2' : '#ead1a0');
    line([x, 173, x + 3, 170], '#71535a', 1);
  }
  rect(113, 310, 459, 72, '#84554a', '#3b2f40', 3, 3);
  for (let drawer = 0; drawer < 7; drawer++) {
    const x = 120 + drawer * 64;
    rect(x, 328, 61, 34, ['#8f5d51','#a26d53'][drawer % 2], '#654448', 1.4, 3);
    rect(x + 5, 332, 50, 26, null, '#c18c65', 1.1, 2);
    ellipse(x + 30, 344, 6, 4, drawer === 4 && changed('drawer') ? '#93a59b' : '#d9b078', '#5d494b', 1.3);
  }
  for (const x of [120, 547]) rect(x, 376, 16, 58, '#674746', '#41323d', 2, 3);
  poly([87, 304, 124, 262, 557, 252, 590, 294, 578, 315, 99, 325], '#a87456', '#493640', 3);
  poly([90, 302, 126, 263, 556, 254, 588, 293], gradient(0, 253, 0, 307, '#986248','#d7a877'), '#986a52', 1.4);
  line([96, 311, 579, 305], '#e2af80', 2);
  for (let scratch = 0; scratch < 27; scratch++) {
    const x = 120 + random() * 434;
    const y = 268 + random() * 31;
    line([x, y, x + 8 + random() * 18, y + .4], '#704e4a62', 1);
  }
  paintPropShadow(brush, 180, 281, changed('lamp-shadow') ? 39 : 31, changed('lamp-shadow') ? -1 : 1, '#61474f9b');
  ellipse(178, 274, 23, 7, '#ba8c62', '#563e46', 2);
  path('M180 270 Q151 237 162 215 Q168 199 189 206', null, '#71524f', 5);
  path('M174 221 Q187 200 198 211 L224 238 Q202 253 177 241Z', '#a16e55', '#5f4149', 2.5);
  ellipse(202, 238, 22, 7, '#e6b781', '#8c6258', 2);
  ellipse(209, 239, 11, 4, '#ffe0a6');
  ellipse(217, 249, 90, 71, glow(209, 242, 95, '#ffc67b72','#f3b7701b','#f3b77000'));
  for (let cog = 0; cog < (changed('cogs') ? 4 : 5); cog++) {
    gear(251 + cog * 16, 287 - cog % 2 * 5, 7 + cog % 2 * 2, 8 + cog, ['#be9969','#b68665','#e3b97d'][cog % 3], cog / 3);
  }
  at(379, 272, () => {
    rect(-38, -15, 76, 29, '#d4c092', '#6d5c59', 1.5, 2);
    line([0,-14, 0,12], '#9e826f', 1);
    for (let rule = 0; rule < 5; rule++) {
      line([-33, -10 + rule * 4, -8 - rule % 2 * 6, -10 + rule * 4], '#8d7772', 1);
      line([6, -10 + rule * 4, 31 - rule % 2 * 5, -10 + rule * 4], '#8d7772', 1);
    }
  }, -.07);
  at(438, 282, () => {
    line([-20, 0, 10, 0], '#655966', 3);
    rect(4, -4, 21, 8, '#995a62', '#65484f', 1.2, 3);
    line([7, -1, 21, -1], '#e2a885', 1);
  }, changed('screwdriver') ? .6 : -.15);
  at(508, 273, () => {
    ellipse(0, 0, 19, 12, '#a68b72', '#604650', 2);
    ellipse(0, 0, 15, 8, '#6b929b', '#d5b88a', 1.4);
    path(changed('lens-glint') ? 'M-9 3 Q1 -5 7 1' : 'M-9 -2 Q1 6 7 -1', null, '#ecedd1', 1.8);
  }, .18);
  for (let screw = 0; screw < 5; screw++) {
    ellipse(527 + screw * 8, 289 - screw % 2 * 3, 3.3, 2.6,
      screw === 3 && changed('tool-grip') ? '#649f8a' : '#746377', '#e9ba84', 1);
  }
  rect(16, 346, 59, 14, '#956451', '#493643', 2, 3);
  poly([24, 359, 32, 359, 31, 413, 22, 414], '#684a49', INK, 2);
  poly([59, 357, 68, 357, 73, 405, 64, 406], '#684a49', INK, 2);
  ellipse(47, 346, 25, 6, changed('stool-cushion') ? '#936c81' : '#ab6c63', '#5d3c48', 1.8);
  poly([203, 398, 435, 390, 497, 448, 172, 447], '#794554', '#563949', 2);
  poly([215, 405, 430, 398, 470, 438, 188, 442], '#a76463', '#cb936d', 2);
  for (let element = 0; element < 6; element++) {
    const x = 225 + element * 36;
    poly([x, 420, x + 10, 406, x + 22, 419, x + 10, 433], null, x === 333 && changed('carpet-mark') ? '#b3b29a' : '#e7b282', 1.6);
  }
}

export const copperClockworks = {
  title: 'Copper Clockworks', tab: 'Clocks', location: 'Juniper Lane · 19:54', seed: 1455,
  paint: paintCopperClockworks,
  differences: [
    authorDifference('regulator-needle', 289, 115, 'angle', 'Regulator hand', 24),
    authorDifference('glass', 57, 122, 'reflection', 'Window reflection', 25),
    authorDifference('small-needle', 449, 132, 'angle', 'Wall clock hand', 23),
    authorDifference('cogs', 315, 287, 'count', 'Bench cogs', 17),
    authorDifference('lens-glint', 508, 273, 'reflection', 'Loupe lens'),
    authorDifference('pendulum', 285, 233, 'angle', 'Regulator pendulum', 26),
    authorDifference('clock-face', 510, 75, 'trim', 'Roman numeral', 16),
    authorDifference('drawer', 406, 344, 'camouflage', 'Drawer pull'),
    authorDifference('stool-cushion', 47, 346, 'camouflage', 'Stool cushion', 22),
    authorDifference('lamp-shadow', 199, 288, 'shadow', 'Lamp shadow', 24),
    authorDifference('manuals', 446, 178, 'count', 'Service manuals', 18),
    authorDifference('screwdriver', 437, 282, 'angle', 'Bench screwdriver', 17),
    authorDifference('pocket', 515, 173, 'camouflage', 'Pocket watch face'),
    authorDifference('carpet-mark', 344, 422, 'trim', 'Rug border'),
    authorDifference('tool-grip', 553, 289, 'camouflage', 'Bench screw cap', 19),
    authorDifference('window-roof', 127, 186, 'count', 'Lit windows', 21),
  ],
};
