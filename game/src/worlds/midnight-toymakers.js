import { authorDifferences } from '../difficulty-sets.js';
import { seededBrush, paintDistantStars, paintFloorboards, paintDial, paintLantern, paintPropShadow, paintDistantPines, paintScatteredStrokes,
  paintPaneling, paintParallelLines, paintTabletop, paintContactShadow,
} from '../scene-art.js';

export function paintMidnightToymakers(brush, changed) {
  const { rect, ellipse, line, path, poly, gradient, glow, text, at, clipped, repeat, backdrop, outline } = brush;
  const random = seededBrush(239);
  backdrop(gradient(0, 0, 600, 308, '#654961', '#a16773', '#604760'));
  paintPaneling(brush, 331, 19, '#d79b9930', '#48304535', '#e9b3aa42');
  paintFloorboards(brush, 327, ['#644952','#ad786c','#bf8b73'], '#694e60', 392);
  rect(0, 324, 600, 12, '#704e62', '#553a54', 2);
  const window = 'M368 185 V81 Q368 41 452 42 Q536 42 536 81 V185Z';
  path('M357 199 V82 Q357 30 452 30 Q548 30 548 82 V199Z', '#a57779', '#4d3a56', 3);
  clipped(window, () => {
    rect(365, 38, 174, 156, gradient(367, 36, 530, 191, '#293452', '#64678d', '#9f8ca5'));
    paintDistantStars(brush, 92, [367, 42, 172, 119], 52);
    ellipse(484, 73, 16, 16, '#e9c7ad');
    ellipse(490, 69, 14, 14, '#465478');
    repeat(3, hill => {
      path(`M361 ${144 + hill * 14} q31 -26 75 -1 q53 -30 110 -4 V190H361Z`, ['#838da8','#a0a9b7','#c1c3c3'][hill]);
    });
    paintDistantPines(brush, random, 26, [363, 160, 177, 31], [5, 18], ['#587785', '#597788', '#718693']);
    for (const [x, y] of [[402,93],[515,106]]) {
      const tilt = x === 402 && changed('firework') ? .49 : 0;
      at(x, y, () => {
        repeat(11, ray => {
          const a = ray * Math.PI * 2 / 11;
          const r = 11 + ray % 4 * 4;
          line([Math.cos(a) * 6, Math.sin(a) * 6, Math.cos(a) * r, Math.sin(a) * r], x === 402 ? '#f2bd9f' : '#b4d6d2', 1.4);
        });
        ellipse(0, 0, 2.7, 2.7, '#f4d2ae');
      }, tilt);
    }
    line([452, 40, 452, 189], '#6f526d', 6);
    line([365, 121, 539, 121], '#6f526d', 6);
    line([450, 42, 450, 185], '#c295a0', 1.2);
    poly([375, 73, 392, 57, 387, 185, 378, 185], '#e7e0cd31');
    outline(changed('pane') ? 'M511 155 q-7 7 -8 22' : 'M504 155 q8 8 8 22', '#f6e3cfb5', 2.4);
  });
  outline(window, '#d5a19a', 2.2);
  rect(350, 186, 204, 12, '#ba8a7e', '#5c425c', 2, 3);
  line([358, 190, 545, 190], '#edb9a0', 1);
  line([0, 37, 48, 54, 124, 70, 192, 60, 262, 45, 344, 21], '#4d3955', 2);
  function star(x, y, r, fill) {
    const tips = [];
    repeat(10, point => {
      const a = point * Math.PI / 5 - Math.PI / 2;
      const w = point % 2 ? r * .46 : r;
      tips.push(x + Math.cos(a) * w, y + Math.sin(a) * w);
    });
    poly(tips, fill, '#79566a', 1.15);
  }
  repeat(changed('stars') ? 7 : 8, paper => {
    const x = 27 + paper * 40;
    const y = 60 + Math.sin(paper * .5) * 22;
    line([x, y - 20, x, y - 8], '#ddaea0', 1);
    star(x, y, 11 + paper % 2 * 2, ['#dd9b8e','#d6b67f','#97b9ab'][paper % 3]);
  });
  rect(27, 169, 296, 14, '#b47c75', '#523d56', 2.5, 4);
  rect(31, 240, 292, 12, '#bd897a', '#583f59', 2.5, 3);
  function creature(x, y, color, scale, variant = false) {
    at(x, y, () => {
      ellipse(0, 1, 27, 6, '#593f5b72');
      path('M-19 -11 Q-28 -1 -21 4 H18 Q29 -3 22 -16 Q19 -20 12 -18 Q11 -39 -3 -37 Q-12 -35 -13 -23 Q-23 -23 -19 -11Z', color, '#5c4960', 2);
      ellipse(-2, -31, 3, 3, '#4c455b');
      poly([-13, -27, -25, -24, -13, -22], '#e1ab7f');
      path(variant ? 'M-4 -10 Q13 -25 20 -15 L8 -7Z' : 'M-4 -12 Q9 -22 20 -15 L9 -6Z', '#e1b2a2', '#78576a', 1.2);
      line([-10, 4, 13, 4], '#ae7b69', 3);
    }, 0, scale);
  }
  creature(68, 160, '#82a59d', 1.05, changed('duck-wing'));
  creature(124, 160, '#c78882', .83);
  creature(175, 160, changed('duck') ? '#a28da7' : '#b6a27d', .9);
  path('M244 158 Q233 123 248 103 Q266 122 256 160Z', '#a5b6b8', '#5a4d64', 2);
  path('M241 123 Q246 110 248 104 Q254 110 257 123Z', '#ca8f88');
  poly([241, 147, 231, 165, 242, 161, 248, 153, 254, 163, 266, 165, 256, 146], '#b5747b', '#6c4d63', 1.4);
  ellipse(249, 134, 6, 7, '#7c8ba1', '#f3d3b0', 1.6);
  line([244, 153, 254, 153], changed('rocket') ? '#b97486' : '#edc9a4', 2.8);
  paintDial(brush, 296, 129, 22, changed('clock') ? .72 : -.58, '#edceaa', '#c08583');
  repeat(changed('tops') ? 4 : 5, top => {
    const x = 43 + top * 15;
    path(`M${x} 223 v-7 m-7 10 q7 -6 14 0 l-7 10Z`, ['#c68c88','#9ab1a2','#c0aa7e'][top % 3], '#6a5366', 1.6);
  });
  repeat(8, block => {
    const x = 162 + block * 18;
    const y = 218 - block % 3 * 4;
    rect(x, y, 16, 20 + block % 3 * 4, ['#a77c92','#a5a78e','#ba817d'][block % 3], '#62485e', 1.45, 2);
    text(block === 4 && changed('block') ? 'P' : '12345678'[block], x + 8, y + 10, 10, '#f8d5ac');
  });
  paintContactShadow(brush, 290, 428, 247, 22);
  rect(61, 305, 453, 73, '#875c68', '#4e3d56', 3, 4);
  repeat(4, drawer => {
    const x = 72 + drawer * 108;
    rect(x, 326, 102, 37, ['#986773','#b17d76'][drawer % 2], '#62495e', 1.8, 3);
    rect(x + 5, 331, 92, 25, null, '#d4a18c', 1.2, 2);
    ellipse(x + 50, 343, 6, 4, '#d6ad8b', '#6c5063', 1.3);
  });
  for (const x of [73, 484]) rect(x, 371, 17, 57, '#815665', '#513f58', 2, 3);
  paintTabletop(brush, [47, 299, 83, 261, 494, 254, 543, 291], [322, 314],
    ['#ae7e75', gradient(0, 255, 0, 300, '#b18179', '#d5a88c'), '#765265', '#edbb9d']);
  paintScatteredStrokes(brush, random, 35, [69, 270, 435, 28], [8, 1.1, 16], '#875a6a73');
  at(384, 274, () => {
    path('M-67 13 Q-9 36 54 10 q-11 31 -61 33 q-42 5 -69 -23Z', '#b47e76', '#63495e', 2.7);
    path('M-49 -35 Q-35 -46 -9 -36 Q17 -34 25 -48 L30 -65 50 -70 56 -50 48 -39 35 -42 23 -17 13 -7 20 23 4 25 -4 -5 -25 -9 -36 20 -49 16 -39 -15 Q-58 -23 -58 -34Z',
      gradient(-50, -52, 54, 22, '#a3b0a0','#c0bd9e','#8ea4a1'), '#5d5266', 2.8);
    path('M-43 -39 Q-17 -41 -1 -35 L-8 -16 -36 -19Z', changed('saddle') ? '#b291a3' : '#b77b83', '#6e546b', 1.5);
    line([-38, -33, -4, -31], '#ecc5ac', 1.6);
    ellipse(45, -56, 2.8, 2.8, '#594b63');
    outline(changed('horse-glint') ? 'M42 -63 Q48 -60 50 -54' : 'M36 -62 Q41 -62 45 -63', '#f6e2bc', 2.2);
    outline('M-49 -33 Q-68 -43 -72 -20', '#8d8c98', 5);
    repeat(7, sprig => star(-58 + sprig * 16, 26 + Math.sin(sprig * .5) * 8, 4.5, '#e8b29a'));
  }, -.08, .9);
  paintPropShadow(brush, 466, 282, changed('spool-shadow') ? -34 : 22, '#674a658e');
  rect(452, 252, 23, 26, '#b78791', '#72576a', 1.6, 4);
  ellipse(463, 253, 14, 4, '#d8ac99', '#765a6c', 1.3);
  ellipse(463, 253, 4, 1.9, '#795c6d');
  ellipse(463, 278, 14, 4, '#ba8b8a', '#77596c', 1.3);
  repeat(5, pot => {
    const x = 80 + pot * 25;
    rect(x - 10, 268 - pot % 2 * 7, 20, 23, ['#b9838d','#86a5a0','#cdad8d','#a293aa','#8ea9a9'][pot], '#695568', 1.5, 5);
    ellipse(x, 268 - pot % 2 * 7, 10, 3.5, '#765e73', '#e5bfa6', 1);
    ellipse(x, 268 - pot % 2 * 7, 7, 2, pot === 3 && changed('paint') ? '#abb598' : ['#c48d9d','#8eb2a8','#e4bd94'][pot % 3]);
  });
  at(240, 286, () => {
    ellipse(-11, -5, 8, 5, null, '#976f83', 3);
    ellipse(-11, 5, 8, 5, null, '#976f83', 3);
    poly([-4,-2, 22,-9, 24,-7, 2,3, 24,7, 22,9, -4,3], '#9fa8ad', '#675b71', 1);
  }, changed('scissors') ? .6 : -.22);
  const crate = [15, 384, 53, 369, 144, 380, 150, 429, 24, 440];
  poly(crate, '#a27676', '#60465e', 2);
  poly([25, 389, 141, 381, 144, 429, 28, 437], '#b5837d', '#805b6e', 1);
  paintParallelLines(brush, 6, [28, 393, 116, -6], [0, 7], '#7d5a6e', 1.2);
  text(changed('crate') ? 'TINS' : 'TOYS', 80, 412, 17, '#efd1af', 'bold Consolas');
  repeat(changed('floor-tiles') ? 4 : 5, peg => {
    const x = 253 + peg * 17;
    poly([x, 409, x + 12, 405, x + 17, 413, x + 5, 417], ['#d39d93','#9da9a1','#d4b38f'][peg % 3], '#705768', 1.3);
  });
  line([573, 5, 573, 41], '#534258', 2);
  paintLantern(brush, 573, 52, .9);
  backdrop(glow(389, 166, 235, '#f6c7a41e', '#f7c8ab00'));
}

export const midnightToymakers = {
  title: 'The Midnight Toymakers', tab: 'Toys', location: 'Yarrow Street · 23:59', seed: 617,
  paint: paintMidnightToymakers,
  lighting: { pools: [[456, 123, 152, 129, '#c8b7ff68'], [573, 74, 137, 116, '#ffbb715e']], shaft: [[486, 74, 360, 316, 75], '#deceff1e'] },
  differences: authorDifferences([
    ['duck-wing', 76, 147, 'trim', 'Painted wing'],
    ['firework', 402, 93, 'angle', 'Distant firework', 24],
    ['tops', 93, 228, 'count', 'Spinning tops', 22],
    ['pane', 508, 166, 'reflection', 'Window streak'],
    ['saddle', 361, 250, 'camouflage', 'Horse saddle', 22],
    ['rocket', 249, 153, 'trim', 'Rocket stripe', 17],
    ['scissors', 240, 286, 'angle', 'Bench scissors', 22],
    ['crate', 81, 412, 'trim', 'Crate stencil', 20],
    ['floor-tiles', 316, 412, 'count', 'Loose tiles', 21],
    ['duck', 175, 151, 'camouflage', 'Clockwork duck'],
    ['paint', 154, 260, 'camouflage', 'Paint pot', 16],
    ['spool-shadow', 476, 286, 'shadow', 'Spool shadow', 23],
    ['clock', 296, 129, 'angle', 'Shelf clock hand', 19],
    ['block', 242, 225, 'trim', 'Number block'],
    ['stars', 306, 53, 'count', 'Hanging paper stars', 19],
    ['horse-glint', 417, 213, 'reflection', 'Toy varnish', 16],
  ]),
};
