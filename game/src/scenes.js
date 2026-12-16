// The Midnight Bakery — six counters, eight fair differences each (48 total).
// Panel space is 616 x 648. Objects are painted back-to-front in list order.
// A difference either mutates one object on the right-hand panel (colour,
// variant, hidden, moved, flipped) or adds an object that only exists there.
// Every difference is large: a colour swap, a missing or extra object, a
// moved object, or a readable state change (clock, sign, menu price, fire).

const o = (kind, x, y, s, col, v = 0, extra = {}) => ({ kind, x, y, s, col, v, ...extra });
const d = (i, r, label, mut) => ({ i, r, label, mut });
const add = (obj, r, label) => ({ add: obj, r, label });

export const PANEL_W = 616;
export const PANEL_H = 648;

export const SCENES = [
  {
    name: 'Counter 1 · The Bread Shelf',
    sub: 'Loaves still warm from the last bake',
    wall: ['#f0d9b5', '#e2bd8a'], wainscot: '#8a5a34', shelf: '#7a4a2b',
    shelves: [196, 326, 456], counterY: 560,
    objects: [
      o('bunting', 308, 52, 560, '#b8433a'),
      o('window', 96, 128, 118, '#5d3a22'),
      o('clock', 516, 116, 104, '#7a4a2b'),
      o('picture', 308, 122, 92, '#8a6428'),
      o('loaf', 84, 158, 104, '#d99a4e'),
      o('braid', 196, 166, 110, '#c9853e'),
      o('croissant', 306, 164, 104, '#e0a458'),
      o('pretzel', 414, 158, 88, '#b97a34'),
      o('loaf', 522, 158, 100, '#c9853e'),
      o('basket', 92, 282, 116, '#a87c3f'),
      o('loaf', 208, 290, 96, '#e3ac60'),
      o('muffin', 308, 288, 92, '#a86a3a'),
      o('braid', 416, 294, 104, '#d99a4e'),
      o('croissant', 524, 292, 98, '#d1923f'),
      o('pretzel', 86, 418, 84, '#c9853e'),
      o('loaf', 192, 420, 108, '#b97a34'),
      o('basket', 308, 412, 112, '#966f36'),
      o('muffin', 418, 418, 90, '#8a5a34', 1),
      o('loaf', 524, 420, 102, '#d99a4e'),
      o('sack', 86, 522, 92, '#e3d3ae'),
      o('scale', 228, 516, 118, '#8a6428'),
      o('candle', 356, 520, 74, '#f3e5c3'),
      o('loaf', 452, 528, 96, '#e0a458'),
      o('jar', 548, 514, 84, '#c96f9a'),
    ],
    diffs: [
      d(1, 52, 'the moon is full', { v: 1 }),
      d(2, 48, 'the clock tells another time', { v: 1 }),
      d(5, 50, 'the braid turned chocolate-dark', { col: '#6d4426' }),
      d(7, 44, 'the pretzel is missing', { hide: true }),
      d(11, 46, 'the muffin grew a cherry', { v: 1 }),
      d(13, 48, 'the croissant slid along the shelf', { move: [-46, 4] }),
      d(19, 46, 'the sack says SUGAR now', { v: 1 }),
      d(21, 40, 'the candle went out', { v: 1 }),
    ],
  },
  {
    name: 'Counter 2 · The Cake Case',
    sub: 'Icing, cherries and a little midnight pink',
    wall: ['#f3dcc0', '#e6c096'], wainscot: '#96603a', shelf: '#7a4a2b',
    shelves: [210, 344, 472], counterY: 572,
    objects: [
      o('lamp', 104, 96, 96, '#b8433a'),
      o('lamp', 512, 96, 96, '#3e6d8e'),
      o('garland', 308, 62, 520, '#5d9247'),
      o('picture', 308, 138, 96, '#8a6428'),
      o('cake', 100, 158, 118, '#c96f9a'),
      o('tart', 224, 176, 104, '#b8433a'),
      o('cake', 340, 158, 112, '#8a5aa0'),
      o('muffin', 452, 172, 90, '#a86a3a', 1),
      o('donuts', 548, 178, 96, '#c96f9a'),
      o('cookies', 98, 308, 108, '#c9853e'),
      o('cake', 222, 292, 122, '#3e8e7a'),
      o('tart', 344, 310, 100, '#e0a458'),
      o('donuts', 456, 310, 100, '#b8433a'),
      o('muffin', 552, 306, 88, '#7a4a2b'),
      o('tart', 96, 438, 102, '#7a5aa0'),
      o('muffin', 210, 434, 92, '#c96f9a', 1),
      o('cake', 326, 420, 120, '#b8433a'),
      o('cookies', 448, 438, 104, '#b97a34'),
      o('tart', 550, 438, 96, '#5d9247'),
      o('candle', 84, 530, 70, '#e8a7a0'),
      o('cake', 196, 522, 116, '#e0a458'),
      o('cup', 318, 534, 80, '#3e6d8e'),
      o('donuts', 428, 536, 100, '#8a5aa0'),
      o('jar', 540, 524, 86, '#b8433a'),
    ],
    diffs: [
      d(0, 46, 'the left lamp is dark', { v: 1 }),
      d(3, 46, 'the picture shows the night sky', { v: 1 }),
      d(4, 52, 'two cherries are missing', { v: 1 }),
      d(6, 50, 'the purple cake turned teal', { col: '#3e8e7a' }),
      d(8, 46, 'a doughnut is missing', { v: 1 }),
      d(9, 48, 'three cookies are missing', { v: 1 }),
      d(15, 44, 'the pink muffin lost its cherry', { v: 0 }),
      d(21, 42, 'the tea stopped steaming', { v: 1 }),
    ],
  },
  {
    name: 'Counter 3 · The Oven Corner',
    sub: 'Firelight, flour dust and tomorrow\'s pies',
    wall: ['#ecd2ac', '#dcb27e'], wainscot: '#7c4c2a', shelf: '#6d4426',
    shelves: [196, 330], counterY: 560,
    objects: [
      o('garland', 308, 54, 540, '#5d9247'),
      o('clock', 84, 122, 96, '#5d3a22'),
      o('window', 528, 128, 112, '#5d3a22'),
      o('pie', 196, 168, 104, '#d99a4e'),
      o('jar', 308, 150, 84, '#e0a458'),
      o('cheese', 420, 166, 104, '#f2c230'),
      o('oven', 150, 442, 196, '#9c4a38'),
      o('sack', 316, 296, 92, '#e3d3ae'),
      o('bowl', 428, 298, 116, '#3e6d8e'),
      o('eggs', 538, 300, 104, '#c9b18a'),
      o('rollingpin', 420, 408, 150, '#c9a15e'),
      o('pie', 540, 402, 100, '#b97a34'),
      o('candle', 316, 412, 72, '#f3e5c3'),
      o('stool', 316, 520, 104, '#96603a'),
      o('basket', 440, 514, 112, '#a87c3f'),
      o('muffin', 548, 520, 88, '#a86a3a'),
      o('key', 196, 300, 84, '#c9a15e'),
      o('spoon', 252, 396, 84, '#b98a4e'),
    ],
    diffs: [
      d(1, 44, 'the clock tells another time', { v: 1 }),
      d(3, 48, 'the pie lost two lattice strips', { v: 1 }),
      d(5, 48, 'the cheese is missing', { hide: true }),
      d(6, 66, 'the oven fire went out', { v: 1 }),
      d(8, 52, 'the whisk is missing', { v: 1 }),
      d(9, 46, 'an egg is missing', { v: 1 }),
      d(10, 52, 'the rolling pin rolled away', { move: [0, 44], rot: 0.35 }),
      d(12, 40, 'the candle turned red', { col: '#b8433a' }),
    ],
  },
  {
    name: 'Counter 4 · The Candy Jars',
    sub: 'Sugar in every colour the night allows',
    wall: ['#f0dcbc', '#e4c08e'], wainscot: '#8a5a34', shelf: '#7a4a2b',
    shelves: [204, 338, 468], counterY: 572,
    objects: [
      o('sign', 308, 92, 150, '#3e6d5a'),
      o('bunting', 308, 158, 540, '#b8433a'),
      o('jar', 76, 158, 88, '#c2263b'),
      o('jar', 182, 158, 88, '#3e8e7a'),
      o('jar', 434, 158, 88, '#e0a458'),
      o('jar', 540, 158, 88, '#7a5aa0'),
      o('honey', 82, 292, 92, '#e8a81c'),
      o('bottle', 186, 290, 88, '#5d9247'),
      o('jar', 292, 292, 92, '#c96f9a'),
      o('teabox', 398, 292, 96, '#3e6d8e'),
      o('jar', 504, 292, 92, '#3e6d8e'),
      o('book', 84, 422, 92, '#b8433a'),
      o('jar', 190, 422, 92, '#e8a81c'),
      o('bottle', 296, 420, 88, '#b8433a'),
      o('honey', 402, 422, 92, '#d98a1c'),
      o('jar', 508, 422, 92, '#5d9247'),
      o('cookies', 96, 538, 104, '#c9853e'),
      o('jar', 220, 526, 90, '#7a5aa0'),
      o('scale', 348, 520, 116, '#8a6428'),
      o('candle', 470, 532, 72, '#f3e5c3'),
      o('donuts', 556, 540, 92, '#c96f9a'),
    ],
    diffs: [
      d(0, 56, 'the sign says CLOSED', { v: 1 }),
      d(1, 48, 'the middle flag turned gold', { v: 1 }),
      d(3, 44, 'the teal sweets turned red', { col: '#c2263b' }),
      d(6, 46, 'the honey dipper is missing', { v: 1 }),
      d(9, 46, 'the tea box is missing', { hide: true }),
      d(11, 44, 'the recipe book became poems', { v: 1 }),
      d(13, 44, 'the red bottle turned green', { col: '#5d9247' }),
      d(10, 44, 'the blue jar got a wooden lid', { v: 1 }),
    ],
  },
  {
    name: 'Counter 5 · Menu & Till',
    sub: 'Prices chalked by lamplight',
    wall: ['#eed6b2', '#e0ba88'], wainscot: '#8a5a34', shelf: '#7a4a2b',
    shelves: [330, 464], counterY: 572,
    objects: [
      o('menuboard', 150, 160, 156, '#2e3a34'),
      o('clock', 352, 116, 100, '#7a4a2b'),
      o('sign', 500, 110, 138, '#b8433a'),
      o('lamp', 352, 228, 92, '#e0a458'),
      o('plant', 492, 262, 100, '#b85c38'),
      o('teapot', 92, 296, 104, '#3e6d8e'),
      o('cup', 208, 302, 80, '#b8433a'),
      o('cup', 300, 302, 80, '#5d9247'),
      o('cookies', 420, 300, 104, '#c9853e'),
      o('milk', 560, 294, 76, '#3e6d8e'),
      o('book', 88, 420, 92, '#3e6d5a'),
      o('jar', 196, 420, 90, '#c96f9a'),
      o('honey', 300, 420, 92, '#e8a81c'),
      o('teabox', 408, 420, 96, '#b8433a'),
      o('bottle', 516, 418, 88, '#7a5aa0'),
      o('till', 140, 522, 136, '#5d7a6a'),
      o('scale', 320, 520, 118, '#8a6428'),
      o('candle', 448, 530, 72, '#f3e5c3'),
      o('cake', 544, 526, 104, '#c96f9a'),
    ],
    diffs: [
      d(0, 62, 'the tart costs 9 now', { v: 1 }),
      d(2, 52, 'the sign says CLOSED', { v: 1 }),
      d(4, 48, 'the plant lost half its leaves', { v: 1 }),
      d(5, 50, 'the teapot turned red', { col: '#b8433a' }),
      d(7, 42, 'the green tea stopped steaming', { v: 1 }),
      d(9, 44, 'the milk carton is missing', { hide: true }),
      d(15, 56, 'the till shows 12', { v: 1 }),
      d(16, 52, 'the scales tipped the other way', { v: 1 }),
    ],
  },
  {
    name: 'Counter 6 · The Cat\'s Nook',
    sub: 'Miso sleeps through the night shift',
    wall: ['#ecd8ba', '#deb98c'], wainscot: '#7c4c2a', shelf: '#6d4426',
    shelves: [210, 340], counterY: 572, floor: true,
    objects: [
      o('window', 104, 136, 124, '#5d3a22'),
      o('garland', 360, 58, 460, '#5d9247'),
      o('picture', 308, 140, 96, '#8a6428'),
      o('lamp', 512, 108, 96, '#b8433a'),
      o('plant', 452, 176, 100, '#b85c38'),
      o('book', 84, 300, 92, '#7a5aa0'),
      o('cup', 188, 306, 80, '#3e6d8e'),
      o('jar', 288, 300, 90, '#e0a458'),
      o('candle', 392, 304, 74, '#f3e5c3'),
      o('basket', 500, 296, 110, '#a87c3f'),
      o('rug', 308, 616, 430, '#b8433a'),
      o('cushion', 308, 512, 300, '#3e6d8e'),
      o('cat', 308, 486, 250, '#e08a3c'),
      o('stool', 84, 514, 104, '#96603a'),
      o('cake', 84, 452, 96, '#c96f9a'),
      o('teapot', 532, 520, 100, '#5d9247'),
      o('cookies', 532, 446, 100, '#c9853e'),
      o('key', 452, 392, 80, '#c9a15e'),
    ],
    diffs: [
      d(0, 54, 'the moon is full', { v: 1 }),
      d(3, 46, 'the lamp is dark', { v: 1 }),
      d(5, 44, 'the book became poems', { v: 1 }),
      d(8, 40, 'the candle went out', { v: 1 }),
      d(10, 58, 'the rug turned teal', { col: '#3e8e7a' }),
      d(11, 62, 'the cushion turned plum', { col: '#7a5aa0' }),
      d(12, 70, 'Miso opened her eyes', { v: 1 }),
      add(o('cup', 150, 548, 66, '#b8433a'), 40, 'an extra cup appeared'),
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);

/** Objects for one panel: side 0 = original, side 1 = with differences. */
export function panelObjects(scene, side) {
  if (side === 0) return scene.objects;
  const hidden = new Set();
  const mutated = new Map();
  const extra = [];
  for (const diff of scene.diffs) {
    if (diff.add) { extra.push(diff.add); continue; }
    const mut = diff.mut || {};
    if (mut.hide) { hidden.add(diff.i); continue; }
    const base = { ...scene.objects[diff.i] };
    if (mut.col) base.col = mut.col;
    if (mut.v !== undefined) base.v = mut.v;
    if (mut.move) { base.x += mut.move[0]; base.y += mut.move[1]; }
    if (mut.rot) base.rot = (base.rot || 0) + mut.rot;
    if (mut.flip) base.flip = !base.flip;
    mutated.set(diff.i, base);
  }
  const out = [];
  scene.objects.forEach((obj, i) => {
    if (hidden.has(i)) return;
    out.push(mutated.get(i) || obj);
  });
  return out.concat(extra);
}

/** Centre + radius of a difference in panel space (for clicks and markers). */
export function diffSpot(scene, diff) {
  if (diff.add) return { x: diff.add.x, y: diff.add.y, r: diff.r };
  const obj = scene.objects[diff.i];
  const mut = diff.mut || {};
  const dx = mut.move ? mut.move[0] / 2 : 0;
  const dy = mut.move ? mut.move[1] / 2 : 0;
  return { x: obj.x + dx, y: obj.y + dy, r: diff.r };
}
