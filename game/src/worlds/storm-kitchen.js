import { authorDifferences } from '../difficulty-sets.js';
import {
  INK, seededBrush, paintBrickwork, paintFloorboards, paintDial,
  paintLantern, paintLeaf, paintPropShadow, paintPuddle, paintScatteredStrokes, paintContactShadow,
  paintTabletop, paintMug,
} from '../scene-art.js';

export function paintStormKitchen(brush, changed) {
  const { rect, ellipse, path, poly, line, gradient, glow, at, text, clipped, repeat, backdrop, outline } = brush;
  const random = seededBrush(772);
  const wood = '#9f6548';
  const brass = '#efb96f';
  backdrop('#314750');
  paintBrickwork(brush, {
    top: -7, bottom: 324, width: 83, height: 25, seed: 15,
    fill: ['#536969', '#5b706e', '#587472', '#607773', '#637570'], mortar: '#394e53',
  });
  rect(0, 0, 600, 310, gradient(0, 0, 600, 289, '#152e556e', '#174e661e', '#2c1e3468'));
  paintFloorboards(brush, 316, ['#48383a', '#9a6955', '#bd8863']);
  rect(0, 311, 600, 12, '#363439', INK);
  line([0, 314, 600, 314], '#8d7461');

  const arch = 'M141 236 V123 C141 69 185 40 255 40 C324 40 374 69 374 123 V236 Z';
  path('M120 250 V126 C120 61 175 24 254 24 C331 24 395 57 395 126 V250 Z', '#253c46', '#263039', 4);
  path('M128 242 V124 C128 65 180 31 255 31 C333 31 385 67 385 124 V242 Z', '#b28964', '#553d38', 3);
  clipped(arch, () => {
    rect(130, 30, 260, 212, gradient(130, 50, 362, 223, '#253a6f', '#457891', '#dabe9a'));
    ellipse(300, 105, 100, 56, glow(292, 112, 100, '#fadcaa95', '#d9a07848', '#f4c29100'));
    path('M115 89 Q152 67 181 76 Q202 54 234 68 Q281 77 304 68 Q341 62 398 84 L398 105 Q342 99 291 113 Q237 107 188 116 Q149 106 115 119 Z', '#334f72c9');
    poly([242,72, 229,108, 244,104, 226,144, 258,93, 244,99, 253,72], '#ffe8ad');
    path('M131 164 L163 145 178 148 197 140 240 157 267 174 135 184Z', '#3b5667');
    rect(133, 169, 248, 75, gradient(0, 165, 0, 241, '#357887', '#1d6171', '#153748'));
    repeat(48, wave => {
      const x = 130 + random() * 250;
      const y = 173 + random() * 69;
      const width = 5 + random() * 28;
      outline(`M${x} ${y} q${width * .56} -3 ${width} .3`, wave % 4 ? '#93c1ba7d' : '#d6e5d2', 1 + (y - 168) / 68);
    });
    path('M149 196 Q181 176 198 188 Q228 172 251 182 Q274 178 293 190 Q265 183 243 201 Q223 197 197 208 Q170 199 140 211', '#77aea8', '#c0e1d0', 2);
    paintPuddle(brush, 310, 208, 27, 8, '#426d79', '#e4ba7fbd', changed('sea-glint'));
    path('M178 152 L180 123 190 123 193 152Z', '#c4b4a0', '#393c51', 1.5);
    rect(180, 119, 11, 6, changed('signal') ? '#ef8272' : '#f7df8b', '#343b4f', 1);
    poly([178,119, 185,112, 193,119], '#6b4b59');
    line([319, 142, 319, 113], '#293f4f', 2.5);
    at(320, 118, () => {
      path('M0 0 Q10 -5 25 -1 L22 6 Q8 3 0 4 Z', '#dfa15e', '#6e5355', 1);
      line([8, -1, 7, 4, 16, 4, 17, -2], '#f4cc99', 2);
    }, changed('windsock') ? .49 : -.3);
    paintScatteredStrokes(brush, random, 71, [132, 32, 240, 207], [-8, 15], '#def6ec47', .8);
    poly([145,84, 158,70, 157,235, 143,235], '#bdeddf24');
    poly([340,65, 349,74, 340,215, 332,227], '#c0f5e72b');
    line([256, 40, 256, 234], '#35484e', 7);
    line([254, 42, 254, 234], '#c39b76', 2);
    line([142, 161, 374, 161], '#31424a', 7);
    line([145, 159, 372, 159], '#ad9676', 2);
  });
  outline(arch, '#293e47', 4);
  rect(115, 236, 285, 11, wood, INK, 2, 2);
  line([121, 239, 394, 239], '#e4b589', 2);
  ellipse(146, 165, 6, 6, brass, INK);
  at(146, 165, () => {
    rect(-3, -3, 19, 6, '#ddb681', '#4a4342', 1, 2);
    ellipse(13, 0, 1.4, 1.4, '#fff0ad');
  }, changed('latch') ? 1.3 : -.47);

  rect(17, 49, 80, 6, '#a27953', INK, 2, 2);
  repeat(4, index => {
    const x = 24 + index * 21;
    line([x, 52, x - 3, 92 + index % 2 * 15], '#c19570', 3);
    ellipse(x - 3, 99 + index % 2 * 15, 6, 10, '#ad7753', INK, 1);
  });
  path('M18 142 Q58 132 102 138 L103 217 Q73 209 53 221 Q37 205 18 212Z', '#c3b182', '#49444a', 2);
  repeat(7, stripe => {
    const y = 147 + stripe * 9;
    outline(`M21 ${y} Q61 ${y - 8} 98 ${y - 3}`, stripe % 3 ? '#e6c897' : '#6f8a85', 2);
  });
  at(94, 187, () => {
    path('M-11 -23 Q-2 -30 9 -22 L12 -5 Q18 -9 21 -2 Q20 5 12 13 L7 28 -10 25 Q-15 0 -11 -23Z',
      changed('mitt') ? '#bd9a52' : '#c77b65', '#513f43', 2);
    rect(-12, 20, 20, 10, '#856957', '#513f43');
  }, -.14);
  rect(432, 71, 143, 13, wood, INK, 2, 3);
  rect(430, 124, 148, 9, wood, INK, 2, 2);
  rect(422, 192, 164, 12, wood, INK, 2, 2);
  repeat(changed('spices') ? 4 : 5, jar => {
    const x = 438 + jar * 10;
    rect(x, 105 + jar % 2, 8, 17, ['#bf8356', '#e0bc80', '#9c9f72'][jar % 3], '#534840', 1, 2);
    rect(x, 101 + jar % 2, 8, 5, '#ebc591', '#664838', 1, 1);
  });
  repeat(6, jar => {
    const x = 442 + jar * 22;
    const y = 168 - (jar * 7 % 15);
    const color = jar === 4 && changed('bottle') ? '#b98c5e' : ['#75998a','#a8785d','#8ca79b'][jar % 3];
    path(`M${x - 5} ${y} h10 v7 l4 6 v16 h-18 v-16 l4 -6 Z`, color, '#34464a', 1.5);
    rect(x - 4, y - 3, 8, 4, '#e0b787', '#614a42', 1);
    line([x - 4, 181, x + 4, 181], '#ebd3a1', 2.2);
  });
  rect(493, 95, 69, 27, '#aa7956', '#57473e', 1, 2);
  text('SEA SALT', 527, 109, 10, '#f5dcb1');
  line([360, 0, 360, 34], '#261f27', 3);
  paintLantern(brush, 360, 51, 1.06);
  line(changed('glass') ? [358, 47, 363, 53, 360, 58] : [362, 47, 357, 53, 360, 58], '#e18f56', 2.8);
  paintContactShadow(brush, 166, 416, 161, 29);
  path('M38 315 H298 V390 H38Z', gradient(0, 320, 0, 400, '#6b4c47', '#94654d'), INK, 4);
  rect(54, 338, 119, 43, '#8b5947', '#4d3737', 2, 4);
  rect(182, 338, 104, 43, '#865746', '#4d3737', 2, 4);
  rect(61, 343, 104, 31, '#a87555', '#c38c65', 1, 3);
  rect(190, 343, 88, 31, '#a16b51', '#c38c65', 1, 3);
  ellipse(123, 364, 7, 6, changed('knob') ? '#779f9a' : '#d6a879', '#584242', 1.5);
  ellipse(231, 364, 7, 6, '#d6a879', '#584242', 1.5);
  poly([43, 385, 62, 385, 59, 420, 47, 423], '#5e413d', INK, 2);
  poly([273, 385, 290, 384, 285, 423, 274, 422], '#5e413d', INK, 2);
  paintTabletop(brush, [24, 309, 49, 274, 285, 271, 314, 310], [326, 326],
    ['#ae7856', gradient(0, 265, 0, 313, '#8e5d48', '#d9a775'), '#6a4940', '#e4b389']);
  poly([85, 302, 109, 278, 184, 277, 201, 295, 184, 306], '#be8d53', '#76503d', 2);
  line([98, 300, 181, 302, 190, 295], '#e0ae71', 1);
  repeat(5, sprig => {
    if (sprig === 2 && changed('herbs')) return;
    const x = 115 + sprig * 13;
    paintLeaf(brush, x, 296, -.94 + sprig * .14, 17, ['#718c56', '#3f6c57', '#638859'][sprig % 3]);
  });
  ellipse(61, 289, 21, 8, '#d0ab86', '#76594e');
  ellipse(236, 294, 22, 6, '#63504a6e');
  paintMug(brush, 237, 270, 13, 22, ['#ede0b2', '#f5dcab', changed('mug') ? '#9b5a66' : '#588e85', '#644940']);
  outline('M232 263 C220 253 249 245 239 235 M242 263 C257 249 235 248 248 240', '#efdbc18c', 1.3);

  paintContactShadow(brush, 475, 411, 112, 27);
  rect(374, 275, 190, 132, gradient(373, 272, 552, 404, '#535b55', '#28373a', '#47504b'), '#1b2b31', 4, 10);
  poly([368, 274, 389, 245, 551, 244, 579, 275, 568, 285, 377, 285], '#666b5b', INK, 3);
  line([376, 277, 568, 277], '#b8a17a', 2.5);
  ellipse(435, 261, 34, 9, '#454d49', '#252d32', 2);
  ellipse(524, 259, 28, 8, '#383f3e', '#252d32', 2);
  paintPropShadow(brush, 512, 253, changed('kettle-shadow') ? 40 : -30, '#28232590');
  outline('M486 242 Q473 221 486 211 Q508 194 531 205 Q550 214 537 240', '#242c31', 5);
  path('M482 234 Q473 233 467 225 L460 224 Q466 243 484 246 M538 229 Q557 217 558 227 Q556 237 540 242', '#b97655', '#473b3c', 2);
  path('M485 222 Q505 214 534 224 Q547 235 541 251 Q524 267 489 256 Q472 244 485 222Z',
    gradient(478, 222, 544, 249, '#d99760', '#fee4a2', '#a85d48'), '#4a3b39', 2);
  ellipse(510, 223, 20, 6, '#c38960', '#5a4d43', 1.5);
  ellipse(509, 218, 6, 3.5, '#4b4647');
  rect(392, 309, 139, 51, '#323e3c', '#87917a', 2, 5);
  rect(399, 320, 125, 31, '#272d33', '#121e28', 2, 4);
  rect(405, 326, 110, 22, gradient(405, 326, 405, 348, '#663248', '#ce7255', '#e4a156'), null, 0, 3);
  repeat(11, bar => line([407 + bar * 10, 326, 411 + bar * 10, 348], '#442d3a', 2));
  paintDial(brush, 470, 298, 14, changed('stove-dial') ? -2.82 : -1.03);
  for (let x = 397; x <= 542; x += 29) {
    if (x === 455 || x === 484) continue;
    ellipse(x, 295, 5, 4, '#b9a783', '#252e31', 1);
  }
  rect(393, 369, 153, 26, '#202c32', '#647169', 1, 4);
  const logs = changed('woodpile') ? 4 : 5;
  repeat(logs, log => {
    const x = 496 + log * 10;
    line([x - 23, 387 - log % 2 * 5, x, 389 - log % 2 * 5], '#71503e', 7);
    ellipse(x, 389 - log % 2 * 5, 4.3, 3.5, '#c08d5e', '#573e40', 1);
  });
  text('P O I N T   0 7', 435, 382, 9, '#b7b9a4', 'Consolas');
  poly([242, 402, 346, 388, 383, 424, 254, 446], '#733e47', '#4f3440', 2);
  poly([255, 406, 342, 395, 366, 420, 264, 437], '#ad6c5b', '#d49a74', 2);
  repeat(changed('rug-fringe') ? 13 : 15, tuft => {
    const x = 251 + tuft * 8;
    const y = 448 - tuft * 1.6;
    line([x, y - 3, x + 2, y + 4], '#d2ab7c', 1);
  });
  poly([279, 416, 305, 400, 332, 407, 309, 421], null, changed('rug') ? '#99b3a0' : '#f7cc93', 2.5);
}

export const stormKitchen = {
  title: 'The Storm Kitchen', tab: 'Storm', location: 'Lantern Point · 23:48', seed: 741,
  paint: paintStormKitchen,
  lighting: {
    pools: [[360, 62, 120, 154, '#ffb46465'], [465, 333, 155, 97, '#ffa34d51'], [228, 162, 198, 190, '#6bd6e449']],
    shaft: [[232, 111, 356, 338, 76], '#a6e5fd24'],
  },
  differences: authorDifferences([
    ['latch', 148, 168, 'angle', 'Window latch'],
    ['spices', 461, 111, 'count', 'Spice tins'],
    ['mug', 239, 281, 'trim', 'Enamel stripe'],
    ['mitt', 93, 186, 'camouflage', 'Oven mitt'],
    ['sea-glint', 310, 209, 'reflection', 'Wave glint'],
    ['stove-dial', 470, 298, 'angle', 'Range dial'],
    ['herbs', 148, 290, 'count', 'Chopped herbs', 22],
    ['windsock', 332, 119, 'angle', 'Jetty windsock'],
    ['rug', 306, 411, 'trim', 'Woven diamond', 23],
    ['knob', 123, 364, 'camouflage', 'Drawer knob'],
    ['signal', 185, 122, 'camouflage', 'Harbor signal'],
    ['kettle-shadow', 531, 258, 'shadow', 'Kettle shadow', 26],
    ['bottle', 530, 174, 'camouflage', 'Spice bottle'],
    ['glass', 360, 53, 'reflection', 'Lantern glass', 17],
    ['woodpile', 520, 385, 'count', 'Firebox logs', 22],
    ['rug-fringe', 359, 431, 'count', 'Rug fringe', 16],
  ]),
};
