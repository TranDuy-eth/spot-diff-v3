import { authorDifferences } from '../difficulty-sets.js';
import { seededBrush, paintFloorboards, paintLantern, paintPropShadow, paintDistantPines, paintScatteredStrokes,
  paintTabletop, paintContactShadow, paintFramedStudy, paintGarland, paintBookshelfRow, paintRug, INK,
} from '../scene-art.js';

export function paintCloudLibrary(brush, changed) {
  const { rect, ellipse, path, poly, line, gradient, glow, at, clipped, repeat, backdrop, outline } = brush;
  const random = seededBrush(4107);
  backdrop('#cbb89e');
  rect(0,0,600,326, gradient(0,0,580,300,'#dfd0b5','#c8b395','#a98e75'));
  for (let x = 22; x < 600; x += 68) line([x,0, x,322],'#9b836c44',1.2);
  rect(0,260,600,64,'#8a624b','#4d3632',2);
  line([0,264,600,264],'#d7b086',1.5);
  paintFloorboards(brush,321, ['#7a5a4e','#a98064','#cba17b'],'#5e453f',230);

  // Stained-glass rose medallion & upper-left framed alpine/botanical studies + ivy garland.
  ellipse(153,18,22,16,'#5c453e', INK,1.5);
  ellipse(153,18,16,11, glow(153,18,16,'#fff0b3','#e89b5a','#4888b8'));
  paintFramedStudy(brush,6,98,40,54,'#f5ebd6','#6b4739', (x, y, w, h) => {
    rect(x, y, w, h,'#cde1ec');
    poly([x, y + h, x + w * .45, y + 8, x + w, y + h],'#58788a');
    poly([x + 6, y + 18, x + w * .45, y + 8, x + w * .72, y + 19],'#f7f1e3');
  });
  paintFramedStudy(brush,6,166,40,46,'#f5ebd6','#6b4739', (x, y, w, h) => {
    ellipse(x + w / 2, y + h / 2,7,11,'#588a68','#2a4638',1);
    line([x + w / 2, y + 4, x + w / 2, y + h - 4],'#d7c48e',1);
  });
  paintGarland(brush, [0,32,42,48,86,20],9, ['#4c8559','#6ba368','#3c6e4e'],5,'#3b5239');

  const arch = 'M71 245 V122 Q70 69 153 27 Q235 67 236 122 V245Z';
  path('M49 255 V119 Q50 57 153 6 Q257 57 257 118 V255Z','#d6b692','#695047',3.5);
  clipped(arch, () => {
    rect(63,19,182,231, gradient(70,25,226,235,'#3b84c4','#87c6eb','#ffe2ab','#c9e0ea'));
    ellipse(208,76,22,22,'#fff0b3');
    path('M68 62 Q92 48 118 59 Q136 52 152 63 Q115 70 68 66Z','#fff9ebe0');
    path('M162 46 Q186 35 215 47 Q230 43 240 53 Q198 58 162 52Z','#fff7e6d6');
    poly([56,168,97,114,113,127,146,81,190,128,215,101,248,145,249,218,56,218],'#6e8399');
    poly([84,132,97,114,113,127,146,81,177,116,159,111,151,118,144,100,129,133,116,135,107,133,93,126],'#f5efe2');
    poly(changed('mountain-shadow') ? [144,100,141,112,157,127,152,110] : [144,101,138,118,132,126,147,120],'#8d9cb0');
    path('M62 173 Q113 143 155 172 Q187 132 242 167 V243 H62Z','#93b0a6');
    path('M63 196 Q105 171 141 202 Q195 169 242 190 V245 H63Z','#5b8a7d');
    path('M60 230 Q118 202 160 219 Q213 186 241 207 V250H60Z','#426e69');
    paintDistantPines(brush, random,39, [68,215,168,33], [4,14], ['#2f5d58','#427366','#5e8872']);
    poly([91,195,108,184,123,195],'#9e5c58','#5b4852',1);
    rect(96,195,22,14,'#e3d0b5','#6c686e',1);
    rect(102,198,4,6, changed('chapel') ? '#6ea69e' : '#ffcf70');
    rect(110,198,4,6,'#ffd285');
    poly([159,145,175,147,181,160,164,157],'#c46a64');
    line([160,142,160,179],'#4a5c6b',1.8);
    if (changed('pass-flag')) poly([160,146,176,153,178,164,161,157],'#e6837a');
    path('M73 88 L94 71 99 243 H81Z','#fff6dc30');
  });
  outline(arch,'#75584e',3);
  rect(56,245,196,13,'#d7b793','#67504b',2.5,2);
  line([61,248,245,248],'#f3d5b2',1.4);

  // Standing brass celestial globe beside the bookcase.
  line([256,212,246,250],'#5a4339',2.5);
  line([256,212,266,250],'#5a4339',2.5);
  ellipse(256,198,16,16, null,'#cfa05e',2.2);
  ellipse(256,198,12,12, glow(252,194,13,'#fff0c4','#6393ad','#385d78'),'#503d3a',1.2);

  rect(278,31,294,287,'#75483f','#422c2e',3,8);
  rect(289,42,272,262, gradient(289,42,561,303,'#6b423c','#3d2c36'),'#b38368',2.5,3);
  rect(414,45,8,256,'#b07b5e','#5c4140',2);
  const books = ['#b85e6a','#4f8a82','#c78a4e','#d9b56c','#586ea0','#8c618a'];
  repeat(4, r => {
    const y = 103 + r * 61;
    rect(283, y,283,7,'#a8785d','#483439',2,2);
    line([291, y + 1,559, y + 1],'#d9af84',1);
    paintBookshelfRow(brush,294, y,9,13.9,900 + r * 17, i => (r === 1 && i >= 5 && i <= 7) || (r === 0 && i === 4 && changed('shelf-count')), books);
    paintBookshelfRow(brush,426, y,10,13.9,980 + r * 23, i => r === 2 && i > 2 && i < 8, books, i => r === 3 && i === 7 && changed('book-spine') ? '#d8c982' : null);
  });
  at(382,145, () => {
    poly([-15,9,-10,-22,12,-22,18,9],'#6da89e','#3c434d',2);
    ellipse(1,-22,12,5,'#594854','#e8d4aa',1.4);
    line(changed('vase') ? [-9,-14,5,0,10,-13] : [-9,-13,-3,0,10,-14],'#f5e8c8',2);
  });
  rect(473,195,47,9,'#b0826b','#4a3d42',1.4,2);
  repeat(changed('scroll-rack') ? 4 : 5, s => {
    const y = 165 + s * 5.8, x = 474 + s % 2 * 5;
    rect(x, y,40,5.3,'#e3c396','#6b585c',1,2.2);
    ellipse(x + 38, y + 2.7,2.6,2.6,'#8a7378');
  });
  line([31,0,31,58],'#5d4b4a',2.2);
  at(31,67, () => {
    path('M-13 12 Q-8 4 -8 -4 Q0 -14 8 -4 Q8 4 13 12Z','#d4a66a','#5f453e',2);
    ellipse(0,13,13,3.5,'#795b50','#f0bd7d',1.3);
    line([0,13, changed('bell') ? 8 : -4,24],'#d6b285',2.7);
  });
  paintLantern(brush,264,65,1.0, changed('reading-light') ? '#f8c2a2' : '#ffe8ab');
  line([264,0,264,47],'#6c5157',2);
  poly([126,270,201,267,235,302,131,325],'#ffe0b368');
  paintContactShadow(brush,345,411,177,23);
  poly([198,274,264,257,492,278,517,340,189,346],'#735049','#443238',3);
  paintTabletop(brush, [189,294,234,240,432,251,518,289], [321,312],
    ['#a8765c', gradient(200,241,359,302,'#b58468','#e6be90','#b88a6e'),'#6e4c49','#f0c898']);
  for (const x of [204,486]) {
    poly([x,336, x + 18,333, x + 13,411, x + 3,413],'#8a6255','#503b42',2.5);
    line([x + 5,344, x + 6,398],'#c9977b',1.2);
  }
  paintScatteredStrokes(brush, random,23, [215,262,270,29], [10, .3,14],'#795c635c');
  at(344,272, () => {
    path('M-75 -10 Q-37 -31 -2 -14 Q42 -27 79 -8 L70 18 Q28 12 0 25 Q-36 12 -72 18Z','#8c5e54','#5c4044',2);
    path('M-73 -13 Q-43 -32 -2 -14 Q41 -29 76 -11 L65 12 Q29 7 0 21 Q-38 7 -69 13Z','#f2dfc0','#97796a',1.5);
    line([-2,-13,0,20],'#9e7a71',2);
    repeat(7, r => {
      outline(`M-60 ${-8 + r * 3} Q-36 ${-17 + r * 3.5} -10 ${-9 + r * 3.5}`,'#7a6065aa', .8);
      if (!(r === 4 && changed('book-lines'))) line([15,-8 + r * 3,49 - r % 3 * 4,-14 + r * 3],'#7a6065',1);
    });
    path('M2 21 l9 8 3 -7 8 1 -9 -12Z', changed('bookmark') ? '#74a89d' : '#c46a72','#6b4d52',1);
  }, -.06);
  paintPropShadow(brush,249,275, changed('ink-shadow') ? -37 : 22,'#765d679a');
  rect(237,249,21,23,'#4e6385','#3d394c',2,5);
  ellipse(247,248,8,3.8,'#b5c0c4','#585263',1);
  at(450,267, () => {
    path('M-25 0 Q2 -18 26 -2 Q12 12 -25 0Z','#c99386','#5e4554',1.4);
    line([-31,3,19,-4],'#ffe0bd',1.6);
    repeat(6, b => line([-20 + b * 6,0,-12 + b * 6,-6 + b % 2 * 2],'#f5cfa8',1));
  }, changed('quill') ? .45 : -.44);
  poly([22,367,100,342,155,356,155,417,21,420],'#85655e','#4d3c44',2);
  poly([21,366,99,343,155,355,78,384],'#b38c76','#694e52',2);
  line([24,384,75,398,153,375],'#d4aa86',1.3);
  ellipse(91,352,34,12,'#a86772','#523b4a',1.7);
  ellipse(88,348,23,6.5, changed('cushion') ? '#8793b0' : '#c97a82');
  paintRug(brush, [237,391,435,374,470,430,218,447], [248,398,428,382,454,423,229,437],
    ['#5c8782','#3d4f54','#9ea68c','#ffe0ad'],
    [7,249,28,413,-1,11,14, changed('rug') ? 5 : -1,'#cf7e7a'],
    [changed('tassels') ? 10 : 12,225,442,19,-1.2,-2,6]);
  backdrop(glow(187,238,250,'#ffe8b824','#ebbb9600'));
}

export const cloudLibrary = {
  title: 'The Cloud Library', tab: 'Library', location: 'Alder Pass · 06:22', seed: 818,
  paint: paintCloudLibrary,
  lighting: { pools: [[179,188,205,216,'#ffd69a62']], shaft: [[177,101,331,323,77],'#ffefc22e'] },
  differences: authorDifferences([
    ['bell',31,81, 'angle', 'Bell clapper',16],
    ['vase',382,139, 'reflection', 'Vase glaze'],
    ['chapel',105,198, 'camouflage', 'Chapel window',16],
    ['shelf-count',353,84, 'count', 'Upper-shelf volumes',22],
    ['bookmark',358,296, 'trim', 'Ribbon bookmark',15],
    ['ink-shadow',223,279, 'shadow', 'Inkwell shadow',21],
    ['scroll-rack',496,181, 'count', 'Rolled maps',22],
    ['rug',401,408, 'trim', 'Floor runner',19],
    ['quill',450,267, 'angle', 'Writing quill',22],
    ['pass-flag',168,154, 'trim', 'Pass pennant',17],
    ['reading-light',264,65, 'camouflage', 'Reading lantern'],
    ['book-lines',380,263, 'count', 'Ink rules',18],
    ['book-spine',528,269, 'camouflage', 'Book spine',16],
    ['tassels',430,431, 'count', 'Runner tassels',16],
    ['cushion',90,348, 'camouflage', 'Reading cushion',20],
    ['mountain-shadow',146,110, 'shadow', 'Peak shadow',16],
  ]),
};
