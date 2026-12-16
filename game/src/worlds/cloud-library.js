import { authorDifference } from '../difficulty-sets.js';
import { seededBrush, paintBrickwork, paintFloorboards, paintLantern, paintPropShadow } from '../scene-art.js';

/** The Cloud Library, a stone scriptorium looking down on a mountain pass. */
export function paintCloudLibrary(brush, changed) {
  const { rect, ellipse, path, poly, line, gradient, glow, text, at, clipped } = brush;
  const random = seededBrush(4107);
  rect(0, 0, 600, 450, '#7e7774');
  paintBrickwork(brush, {
    top: -4, bottom: 329, width: 76, height: 27, seed: 674,
    fill: ['#9b8780','#b09782','#a78d83','#997f78','#a98e79'], mortar: '#735e65',
  });
  rect(0, 0, 600, 351, gradient(0, 0, 600, 100, '#3c415660', '#d9a87c13', '#57424c6e'));
  paintFloorboards(brush, 321, ['#6d5758','#9a7763','#b99372'], '#5e4d54', 230);
  const arch = 'M71 245 V122 Q70 69 153 27 Q235 67 236 122 V245Z';
  path('M49 255 V119 Q50 57 153 6 Q257 57 257 118 V255Z', '#bc9e85', '#69545b', 3.5);
  for (let block = 0; block < 8; block++) {
    const a = Math.PI * (1 + block / 7);
    const x = 153 + Math.cos(a) * 102;
    const y = 124 + Math.sin(a) * (114 - Math.abs(block - 3.5) * 8);
    line([x, y, 153 + (x - 153) * .81, 124 + (y - 124) * .84], '#74606a', 2);
  }
  clipped(arch, () => {
    rect(63, 19, 182, 231, gradient(70, 25, 226, 235, '#7e929c', '#c0b2a0', '#f8cea0', '#9ca7a6'));
    ellipse(208, 80, 22, 22, '#f5d39f');
    for (let mist = 0; mist < 20; mist++) {
      const x = 57 + random() * 179;
      const y = 52 + random() * 169;
      path(`M${x - 17} ${y} q19 -5 57 -3 q-15 6 -57 3Z`, '#f3d4b591');
    }
    poly([56,168, 97,114, 113,127, 146,81, 190,128, 215,101, 248,145, 249,218, 56,218], '#7d8491');
    poly([84,132, 97,114, 113,127, 146,81, 177,116, 159,111, 151,118, 144,100, 129,133, 116,135, 107,133, 93,126], '#ddd1c0');
    poly(changed('mountain-shadow') ? [144, 100, 141, 112, 157, 127, 152, 110] : [144, 101, 138, 118, 132, 126, 147, 120], '#a39da1');
    poly([185,142, 215,101, 234,128, 218,118, 208,127, 206,118], '#e3d7c2');
    path('M62 173 Q113 143 155 172 Q187 132 242 167 V243 H62Z', '#a2a7a2');
    path('M63 196 Q105 171 141 202 Q195 169 242 190 V245 H63Z', '#718b86');
    path('M60 230 Q118 202 160 219 Q213 186 241 207 V250H60Z', '#58777a');
    path('M94 240 Q146 210 167 213 Q182 216 200 207 T240 197 L239 203 Q210 211 204 217 Q190 219 166 220 Q135 226 123 242Z', '#bec5b0');
    for (let pine = 0; pine < 39; pine++) {
      const x = 68 + random() * 168;
      const y = 215 + random() * 33;
      const h = 4 + random() * 14;
      poly([x, y - h, x-3, y-3, x-5, y, x+5, y, x+2, y-4], ['#40666a','#4e7673','#6f8980'][pine % 3]);
    }
    poly([91, 195, 108, 184, 123, 195], '#845f64', '#5b6878', 1);
    rect(96, 195, 22, 14, '#bfaa92', '#6c777e', 1);
    rect(102, 198, 4, 6, changed('chapel') ? '#88a69d' : '#f2c787');
    rect(110, 198, 4, 6, '#eec596');
    poly([159, 145, 175, 147, 181, 160, 164, 157], '#ae7b79');
    line([160, 142, 160, 179], '#576978', 1.8);
    if (changed('pass-flag')) poly([160, 146, 176, 153, 178, 164, 161, 157], '#cf9692');
    path('M73 88 L94 71 99 243 H81Z', '#e3e6ce27');
  });
  path(arch, null, '#755c62', 3);
  rect(56, 245, 196, 13, '#c5a989', '#67555f', 2.5, 2);
  line([61, 248, 245, 248], '#e4c1a0', 1.4);
  rect(278, 31, 294, 287, '#734d55', '#483c51', 3, 8);
  rect(289, 42, 272, 262, gradient(289, 42, 561, 303, '#6e4c55', '#443f53'), '#a17a70', 2.5, 3);
  rect(414, 45, 8, 256, '#a47765', '#624d58', 2);
  for (let row = 0; row < 4; row++) {
    const y = 103 + row * 61;
    rect(283, y, 283, 7, '#9d7469', '#503f50', 2, 2);
    line([291, y + 1, 559, y + 1], '#c2997c', 1);
    for (let book = 0; book < 19; book++) {
      if (row === 1 && book >= 5 && book <= 7) continue;
      if (row === 2 && book > 11 && book < 17) continue;
      if (row === 0 && book === 4 && changed('shelf-count')) continue;
      const x = 294 + book * 13.9 + (book >= 9 ? 7 : 0);
      const height = 23 + ((row + 7) * book * 3 % 21);
      const color = row === 3 && book === 16 && changed('book-spine') ? '#b4a479' : ['#9e737f','#81958c','#a78070','#bf9d7b','#7c7e96'][(book + row * 2) % 5];
      rect(x, y - height, 10.3, height - 1, color, '#51465a', 1.3, 1.6);
      line([x + 2, y - height + 5, x + 8, y - height + 5], '#e3c29c', 1.2);
      line([x + 2, y - 7, x + 8, y - 7], '#e3c29c', 1);
      if (book % 3 === 0) rect(x + 2.8, y - height / 2 - 4, 4.7, 7.5, '#e2bd9a', null, 0, 1);
    }
  }
  at(382, 145, () => {
    poly([-15, 9, -10,-22, 12,-22, 18,9], '#93a5a0', '#514c5e', 2);
    ellipse(1, -22, 12, 5, '#685668', '#d5c39f', 1.4);
    line(changed('vase') ? [-9, -14, 5, 0, 10, -13] : [-9, -13, -3, 0, 10, -14], '#e0cfb0', 1.8);
  });
  rect(473, 195, 47, 9, '#a2796c', '#4a4154', 1.4, 2);
  for (let scroll = 0; scroll < (changed('scroll-rack') ? 4 : 5); scroll++) {
    const y = 165 + scroll * 5.8;
    const x = 474 + scroll % 2 * 5;
    rect(x, y, 40, 5.3, '#d1b28c', '#726071', 1, 2.2);
    ellipse(x + 38, y + 2.7, 2.6, 2.6, '#887484');
  }
  line([31, 0, 31, 58], '#5d5361', 2.2);
  at(31, 67, () => {
    path('M-13 12 Q-8 4 -8 -4 Q0 -14 8 -4 Q8 4 13 12Z', '#bd9671', '#674e57', 2);
    ellipse(0, 13, 13, 3.5, '#795e60', '#dfac78', 1.3);
    line([0, 13, changed('bell') ? 8 : -4, 24], '#c5a381', 2.7);
  });
  paintLantern(brush, 264, 65, 1.0, changed('reading-light') ? '#f8c2a2' : '#ffe3ab');
  line([264, 0, 264, 47], '#6c5157', 2);
  poly([126, 270, 201, 267, 235, 302, 131, 325], '#e8bd9854');
  poly([198, 274, 264, 257, 492, 278, 517, 340, 189, 346], '#6c5356', '#443848', 3);
  poly([184, 295, 233, 237, 433, 249, 521, 290, 506, 312, 185, 321], '#a17462', '#4b3e4b', 3);
  poly([189, 294, 234, 240, 432, 251, 518, 289], gradient(200, 241, 359, 302, '#a77b68','#d3ad87','#ae846f'), '#8f6a66', 1.6);
  line([190, 302, 509, 299], '#dfb790', 2.2);
  for (const x of [204, 486]) {
    poly([x, 336, x + 18, 333, x + 13, 411, x + 3, 413], '#846059', '#503d50', 2.5);
    line([x + 5, 344, x + 6, 398], '#bc8c76', 1.2);
  }
  for (let knot = 0; knot < 23; knot++) {
    const x = 215 + random() * 270;
    const y = 262 + random() * 29;
    line([x, y, x + 10 + random() * 14, y + .3], '#795c635c', 1);
  }
  at(344, 272, () => {
    path('M-75 -10 Q-37 -31 -2 -14 Q42 -27 79 -8 L70 18 Q28 12 0 25 Q-36 12 -72 18Z', '#8c625f', '#644854', 2);
    path('M-73 -13 Q-43 -32 -2 -14 Q41 -29 76 -11 L65 12 Q29 7 0 21 Q-38 7 -69 13Z', '#e3cbab', '#97797a', 1.5);
    path('M-67 -10 Q-39 -23 -2 -13 L0 20 Q-39 9 -66 10Z', '#f2dbb9');
    line([-2, -13, 0, 20], '#9e7a71', 2);
    for (let rule = 0; rule < 7; rule++) {
      path(`M-60 ${-8 + rule * 3} Q-36 ${-17 + rule * 3.5} -10 ${-9 + rule * 3.5}`, null, '#846c71aa', .8);
      if (!(rule === 4 && changed('book-lines'))) line([15, -8 + rule * 3, 49 - rule % 3 * 4, -14 + rule * 3], '#856e73', 1);
    }
    path('M2 21 l9 8 3 -7 8 1 -9 -12Z', changed('bookmark') ? '#8da99d' : '#b5787c', '#796269', 1);
  }, -.06);
  paintPropShadow(brush, 249, 275, changed('ink-shadow') ? 37 : 22, changed('ink-shadow') ? -1 : 1, '#765d679a');
  rect(237, 249, 21, 23, '#626b81', '#594f65', 2, 5);
  ellipse(247, 248, 8, 3.8, '#9ba4a8', '#60586e', 1);
  at(450, 267, () => {
    path('M-25 0 Q2 -18 26 -2 Q12 12 -25 0Z', '#ae8885', '#6c5a70', 1.4);
    line([-31, 3, 19, -4], '#f0c4a5', 1.5);
    for (let barb = 0; barb < 6; barb++) line([-20 + barb * 6, 0, -12 + barb * 6, -6 + barb % 2 * 2], '#e7bca1', 1);
  }, changed('quill') ? .45 : -.44);
  poly([22, 367, 100, 342, 155, 356, 155, 417, 21, 420], '#816969', '#554858', 2);
  poly([21, 366, 99, 343, 155, 355, 78, 384], '#a98979', '#695360', 2);
  line([24, 384, 75, 398, 153, 375], '#c59d81', 1.3);
  ellipse(91, 352, 34, 12, '#986b78', '#5e4b5e', 1.7);
  ellipse(88, 348, 23, 6.5, changed('cushion') ? '#9893ab' : '#b67e85');
  poly([237, 391, 435, 374, 470, 430, 218, 447], '#728c88', '#4e5e65', 2);
  poly([248, 398, 428, 382, 454, 423, 229, 437], '#a2a18e', '#d7bb98', 2);
  for (let diamond = 0; diamond < 7; diamond++) {
    const x = 249 + diamond * 28;
    poly([x, 413, x + 11, 399 - diamond, x + 22, 411 - diamond, x + 11, 425 - diamond], null,
      diamond === 5 && changed('rug') ? '#c98986' : '#f1d1a7', 1.7);
  }
  for (let tassel = 0; tassel < (changed('tassels') ? 10 : 12); tassel++) {
    const x = 225 + tassel * 19;
    line([x, 442 - tassel * 1.2, x - 2, 448 - tassel * 1.2], '#d4b597', 1.2);
  }
  rect(0, 0, 600, 450, glow(187, 238, 250, '#fde1af1b', '#ebbb9600'));
}

export const cloudLibrary = {
  title: 'The Cloud Library', tab: 'Library', location: 'Alder Pass · 06:22', seed: 818,
  paint: paintCloudLibrary,
  differences: [
    authorDifference('bell', 31, 81, 'angle', 'Bell clapper', 16),
    authorDifference('vase', 382, 139, 'reflection', 'Vase glaze'),
    authorDifference('chapel', 105, 198, 'camouflage', 'Chapel window', 16),
    authorDifference('shelf-count', 353, 84, 'count', 'Upper-shelf volumes', 22),
    authorDifference('bookmark', 358, 296, 'trim', 'Ribbon bookmark', 15),
    authorDifference('ink-shadow', 223, 279, 'shadow', 'Inkwell shadow', 21),
    authorDifference('scroll-rack', 496, 181, 'count', 'Rolled maps', 22),
    authorDifference('rug', 401, 408, 'trim', 'Floor runner', 19),
    authorDifference('quill', 450, 267, 'angle', 'Writing quill', 22),
    authorDifference('pass-flag', 168, 154, 'trim', 'Pass pennant', 17),
    authorDifference('reading-light', 264, 65, 'camouflage', 'Reading lantern'),
    authorDifference('book-lines', 380, 263, 'count', 'Ink rules', 18),
    authorDifference('book-spine', 528, 269, 'camouflage', 'Book spine', 16),
    authorDifference('tassels', 430, 431, 'count', 'Runner tassels', 16),
    authorDifference('cushion', 90, 348, 'camouflage', 'Reading cushion', 20),
    authorDifference('mountain-shadow', 146, 110, 'shadow', 'Peak shadow', 16),
  ],
};
