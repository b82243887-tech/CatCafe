// 喵喵咖啡廳 — pixel sprites. Every sprite is drawn once into an offscreen
// canvas at 1 art pixel = 1 canvas pixel; the game scales them up with
// image smoothing off. Replace any grid below to restyle a sprite.
(function(){
'use strict';

function canvas(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

// rows: array of equal-length strings; pal: {char: '#rrggbb'}; '.' = transparent
function fromRows(rows, pal){
  const h = rows.length, w = rows[0].length, c = canvas(w, h), g = c.getContext('2d');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++){
    const ch = rows[y][x], col = pal[ch];
    if (ch === '.' || !col) continue;
    g.fillStyle = col; g.fillRect(x, y, 1, 1);
  }
  return c;
}
function flip(src){ const c = canvas(src.width, src.height), g = c.getContext('2d'); g.translate(src.width, 0); g.scale(-1, 1); g.drawImage(src, 0, 0); return c; }

// ---------- cats (16x16) ----------
// K outline, B fur, S stripe/darker fur, W white, E eye, N nose, P inner ear,
// C collar, T tag
const CAT_FRONT_A = [ // 糖糖 shape: white muzzle, chest and paws
  '..KK........KK..',
  '.KPBK......KBPK.',
  '.KPBBKKKKKKBBPK.',
  '.KBBSBSBBSBSBBK.',
  'KBBBBSBBBBSBBBBK',
  'KBBHEBBBBBBHEBBK',
  'KBBEEBBWWBBEEBBK',
  'KBBRBBWNNWBBRBBK',
  '.KBBWWWWWWWWBBK.',
  '..KKCCCCCCCCKK..',
  '..KBBWWTTWWBBK..',
  '.KBSBWWWWWWBSBK.',
  '.KBBBWWOOWWBBBK.',
  '.KSBBBWOOWBBBSK.',
  '.KBWWKBBBBKWWBK.',
  '..KKK.KKKK.KKK..'
];
const CAT_FRONT_B = [ // 冰冰: tabby head with white lower face and a thin blaze, sleepy lids, white body with small tabby patches
  '..KK........KK..',
  '.KPBK......KBPK.',
  '.KPBBKKKKKKBBPK.',
  '.KBSBSBSSBSBSBK.',
  'KBBSBBBSSBBBSBBK',
  'KBBSSBBBBBBSSBBK',
  'KBBEHBBWWBBEHBBK',
  'KBBEEBWNNWBEEBBK',
  '.KBWWWWWWWWWWBK.',
  '.KKCCCCCCCCCCKK.',
  '.KWWWWWTTWWWWWK.',
  'KBWWWWWBBWWWWWSK',
  'KSBWWWWWWWWWWBBK',
  'KBSWWWWBBWWWWSBK',
  '.KWWWKWWWWKWWWK.',
  '..KKK.KKKK.KKK..'
];
const CAT_BACK_A = [
  '..KK........KK..',
  '.KBBK......KBBK.',
  '.KBBBKKKKKKBBBK.',
  '.KBSBBSBBSBBSBK.',
  'KBBBSBBSSBBSBBBK',
  'KBSBBBBBBBBBBSBK',
  'KBBBSBBSSBBSBBBK',
  'KBBBBBBBBBBBBBBK',
  '.KBBBBBBBBBBBBK.',
  '..KKCCCCCCCCKK..',
  '..KBSBBSSBBSBK..',
  '.KBBBSBBBBSBBBK.',
  '.KSBBBBSSBBBBSK.',
  '.KBBSBBSSBBSBBK.',
  '.KBBKBBSSBBKBBK.',
  '..KK.KKSSKK.KK..'
];
const CAT_BACK_B = [ // 冰冰 back: tabby with a dark spine stripe, white cheeks/shoulders/hind paws
  '..KK........KK..',
  '.KBBK......KBBK.',
  '.KBBBKKKKKKBBBK.',
  '.KBSBBSSSSBBSBK.',
  'KBBBSBBSSBBSBBBK',
  'KBSBBBBSSBBBBSBK',
  'KBBBSBBSSBBSBBBK',
  'KWBBBBBSSBBBBBWK',
  '.KWBBBBSSBBBBWK.',
  '.KKCCCCCCCCCCKK.',
  'KWWBBBBSSBBBBWWK',
  'KWBBSBBSSBBSBBWK',
  'KBBBBSBSSBSBBBBK',
  'KBSBBBBSSBBBBSBK',
  '.KWWKBBSSBBKWWK.',
  '..KKK.KSSK.KKK..'
];
// second walk frame: swap which paw is forward
function walkFrame(rows){
  // left paw lifted; the game mirrors it for the right paw
  const r = rows.slice();
  r[14] = r[14].slice(0, 2) + 'KKK' + r[14].slice(5);
  r[15] = r[15].slice(0, 2) + '...' + r[15].slice(5);
  return r;
}

const CATS = {
  tangtang: {name:'糖糖', shape:'A', pal:{K:'#2a1d14', B:'#8a6a48', S:'#3b2a1c', W:'#fbf7ef', E:'#7fb24a', N:'#f4a0a8', P:'#e9a7a0', C:'#ff5c8a', T:'#c9d2de', O:'#d99a5a'}},
  bingbing: {name:'冰冰', shape:'B', pal:{K:'#2a1d14', B:'#a8804f', S:'#5a4029', W:'#fbf8f2', E:'#b9c44a', H:'#ffffff', R:'#ff9fb0', N:'#c98a80', P:'#e0a39a', C:'#b5d334', T:'#c9d2de'}}
};
const CUSTOMER_PALS = [
  {B:'#f08a3c', S:'#c25f1c', W:'#fff4e6'},   // orange tabby
  {B:'#2e2e38', S:'#1d1d24', W:'#2e2e38'},   // black
  {B:'#2e2e38', S:'#1d1d24', W:'#f7f7f7'},   // tuxedo
  {B:'#9aa0a8', S:'#6e747c', W:'#e9ecef'},   // grey
  {B:'#f3ede2', S:'#d98b3a', W:'#ffffff'},   // calico-ish
  {B:'#efe2c8', S:'#6b4c3a', W:'#efe2c8'},   // siamese
  {B:'#d9c3a5', S:'#a88a68', W:'#fff8ee'},   // cream tabby
  {B:'#c9ced6', S:'#8a94a6', W:'#ffffff'}    // blue-grey
];
const COLLARS = ['#4aa3ff', '#ffb02e', '#9b6bff', '#3ec98a', '#ff6b6b'];
const STAFF_PAL = {B:'#ececec', S:'#cfcfcf', W:'#ffffff', C:'#3d7bd9'};

function catSet(pal, shape){
  const f = shape === 'B' ? CAT_FRONT_B : CAT_FRONT_A, b = shape === 'B' ? CAT_BACK_B : CAT_BACK_A;
  const full = Object.assign({K:'#2a1d14', E:'#4c8a3a', H:'#ffffff', R:'#ff9fb0', N:'#f4a0a8', P:'#e9a7a0', C:'#ff5c8a', T:'#c9d2de'}, pal);
  if (!full.O) full.O = full.W; // belly patch: only 糖糖 has an orange one
  const set = {front:[fromRows(f, full), fromRows(walkFrame(f), full)], back:[fromRows(b, full), fromRows(walkFrame(b), full)]};
  set.frontL = set.front.map(flip); set.backL = set.back.map(flip);
  return set;
}

// ---------- items (8x8) ----------
const ITEM_ROWS = {
  bean: [['........','..KKKK..','.KBBKBK.','.KBKBBK.','.KBBKBK.','.KBKBBK.','..KKKK..','........'], {K:'#2a1608', B:'#8b5a2b'}],
  milk: [['...KK...','..KWWK..','..KWWK..','.KWWWWK.','.KBBBBK.','.KWWWWK.','.KWWWWK.','..KKKK..'], {K:'#3a3a48', W:'#ffffff', B:'#5aa0e6'}],
  egg:  [['...KK...','..KEEK..','.KEEEHK.','.KEEEHK.','.KEEEEK.','.KEEEEK.','..KEEK..','...KK...'], {K:'#7a5a2a', E:'#f6dfb0', H:'#fffaf0'}],
  sugar:[['........','.KKKKKK.','.KWWWWK.','.KWHWWK.','.KWWWWK.','.KWWWPK.','.KKKKKK.','........'], {K:'#a06a80', W:'#fff4f8', H:'#ffffff', P:'#f7c0d4'}],
  coffee:[['........','.KKKKK..','.KDDDKKK','.KWWWK.K','.KWWWKKK','.KWWWK..','..KKK...','........'], {K:'#3a2414', D:'#4a2a14', W:'#f4f1e8'}],
  latte:[['........','.KKKKK..','.KLHLKKK','.KWWWK.K','.KWWWKKK','.KWWWK..','..KKK...','........'], {K:'#5a3a22', L:'#d9a873', H:'#fff6e6', W:'#f4f1e8'}],
  pudding:[['........','...KK...','..KCCK..','.KYYYYK.','.KYYYYK.','KYYYYYYK','KKKKKKKK','........'], {K:'#7a4a12', C:'#8a4a12', Y:'#ffd86a'}],
  cake: [['........','...RK...','..KWWK..','.KWWWWK.','.KPPPPK.','.KWWWWK.','.KPPPPK.','.KKKKKK.'], {K:'#7a3a4a', R:'#ff3355', W:'#fff8f2', P:'#ff9fbf'}]
};
const FANCY_ROWS = [ // 10x10 fancy cakes: strawberry, chocolate, matcha, star, snowman
  [['....RR....','...KRRK...','..KWWWWK..','.KWRWWRWK.','.KPPPPPPK.','KWWWWWWWWK','KPPPPPPPPK','KWWRWWRWWK','KKKKKKKKKK','.GGGGGGGG.'], {K:'#7a2a3a', R:'#ff2d4b', W:'#fff8f2', P:'#ff9fbf', G:'#ffd23f'}],
  [['....WW....','...KWWK...','..KCCCCK..','.KCWCCWCK.','.KDDDDDDK.','KCCCCCCCCK','KDDDDDDDDK','KCWCCWCCWK','KKKKKKKKKK','.GGGGGGGG.'], {K:'#2a1408', W:'#ffffff', C:'#6b3a1f', D:'#3a1e0c', G:'#ffd23f'}],
  [['....RR....','...KGGK...','..KMMMMK..','.KMWMMWMK.','.KLLLLLLK.','KMMMMMMMMK','KLLLLLLLLK','KMWMMWMMWK','KKKKKKKKKK','.YYYYYYYY.'], {K:'#2a4a1a', R:'#ff4d6d', G:'#3a8a2a', M:'#8fd16a', W:'#ffffff', L:'#cfeeb0', Y:'#ffd23f'}],
  [['....YY....','...YYYY...','.YYYYYYYY.','..YYYYYY..','.KYY..YYK.','KWWWWWWWWK','KPPPPPPPPK','KWWWWWWWWK','KKKKKKKKKK','.BBBBBBBB.'], {K:'#5a4a8a', Y:'#ffd23f', W:'#ffffff', P:'#b7a4ff', B:'#7fd4ff'}],
  [['...KKKK...','...KRRK...','..KWWWWK..','..KWKWKW..','..KWWWWK..','.KWWWWWWK.','KWWWOWWWWK','KWWWOWWWWK','.KWWWWWWK.','..KKKKKK..'], {K:'#4a5a7a', R:'#e03b3b', W:'#ffffff', O:'#ff8a3d'}]
];

// ---------- creatures ----------
const COW = [
  '................',
  '.KK..KKKKKK..KK.',
  'KWWKKWWWWWWKKWWK',
  '.KKKWWBBWWWWKKK.',
  '...KWBBBWWWWK...',
  '...KWEWWWWEWK...',
  '...KWWWWWWWWK...',
  '...KPPPPPPPPK...',
  '...KPNPPPPNPK...',
  '....KPPPPPPK....',
  '..KKKKKKKKKKKK..',
  '.KWWBBWWWWWBBWK.',
  '.KWBBBWWWWWWWWK.',
  '.KWWWWWWWBBWWWK.',
  '.KWKKWWWWWWKKWK.',
  '.KKK.KKKKKK.KKK.'
];
const HEN = [
  '....RR......',
  '...RRR......',
  '...KWWK.....',
  '..KWWEWK....',
  '..KWWWWYY...',
  '..KWWWWKR...',
  '.KWWWWWWK...',
  'KWWWWWWWWK..',
  'KWWKWWWWWWK.',
  '.KWWKKWWWWK.',
  '..KKWWWWKK..',
  '....Y..Y....'
];

// ---------- procedural pieces ----------
function seeded(s){ return () => (s = s * 16807 % 2147483647) / 2147483647; }

function coffeeTree(beans){ // 18x22
  const c = canvas(18, 22), g = c.getContext('2d'), r = seeded(7);
  g.fillStyle = '#5a3a22'; g.fillRect(8, 14, 3, 8); g.fillStyle = '#3e2716'; g.fillRect(8, 14, 1, 8);
  const blob = (cx, cy, rad, col) => { g.fillStyle = col; for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) if (x * x + y * y <= rad * rad + 1) g.fillRect(cx + x, cy + y, 1, 1); };
  blob(9, 9, 8, '#1f5e2a'); blob(8, 8, 7, '#2f7d32'); blob(7, 6, 4, '#4a9e3c');
  for (let i = 0; i < 14; i++){ const x = 2 + Math.floor(r() * 14), y = 2 + Math.floor(r() * 13); g.fillStyle = '#5fb348'; g.fillRect(x, y, 1, 1); }
  const spots = [[4, 9], [12, 7], [9, 12], [6, 4], [13, 12], [3, 12]];
  for (let i = 0; i < beans * 2 && i < spots.length; i++){ const [x, y] = spots[i]; g.fillStyle = '#c0281c'; g.fillRect(x, y, 2, 2); g.fillStyle = '#ff6a50'; g.fillRect(x, y, 1, 1); }
  return c;
}
function caneClump(n){ // 16x20
  const c = canvas(16, 20), g = c.getContext('2d');
  const stalks = [2, 5, 8, 11, 13];
  stalks.forEach((x, i) => {
    const h = n > 0 ? 12 + ((i * 5) % 6) : 4;
    g.fillStyle = '#5a9e2a'; g.fillRect(x, 20 - h, 2, h);
    g.fillStyle = '#8fd14a'; g.fillRect(x, 20 - h, 1, h);
    g.fillStyle = '#3d7a1a'; for (let y = 20 - h + 3; y < 20; y += 4) g.fillRect(x, y, 2, 1);
    if (n > 0){ g.fillStyle = '#4fbf3a'; g.fillRect(x - 2, 20 - h, 2, 1); g.fillRect(x + 2, 20 - h + 1, 2, 1); }
  });
  return c;
}
function xmasTree(lit){ // 26x34
  const c = canvas(26, 34), g = c.getContext('2d');
  g.fillStyle = '#6b4226'; g.fillRect(11, 28, 4, 5);
  g.fillStyle = '#b8463a'; g.fillRect(8, 31, 10, 3);
  const tri = (top, bottom, half, col) => { for (let y = top; y <= bottom; y++){ const w = Math.round(half * (y - top) / (bottom - top)); g.fillStyle = col; g.fillRect(13 - w, y, w * 2, 1); } };
  tri(3, 14, 7, '#1f6b3a'); tri(9, 21, 10, '#1f6b3a'); tri(15, 28, 12, '#1f6b3a');
  tri(3, 14, 5, '#2e8a4a'); tri(9, 21, 7, '#2e8a4a'); tri(15, 28, 9, '#2e8a4a');
  g.fillStyle = '#ffd23f'; g.fillRect(12, 0, 2, 4); g.fillRect(11, 1, 4, 2);
  if (lit){ const r = seeded(3); for (let i = 0; i < 14; i++){ g.fillStyle = ['#ff5c8a', '#ffd23f', '#7fd4ff'][i % 3]; g.fillRect(6 + Math.floor(r() * 14), 6 + Math.floor(r() * 22), 1, 1); } }
  return c;
}
function xmasTreeBig(lit){ // 40x52: the big tree in the café
  const c = canvas(40, 52), g = c.getContext('2d');
  const P = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  P(17, 42, 6, 6, '#6b4226'); P(18, 42, 2, 6, '#8a5a34');
  P(12, 46, 16, 6, '#8f2a30'); P(13, 46, 14, 5, '#c43a3a'); P(13, 48, 14, 1, '#ffd23f');
  const tri = (top, bottom, half, col) => { for (let y = top; y <= bottom; y++){ const w = Math.round(half * (y - top) / (bottom - top)); g.fillStyle = col; g.fillRect(20 - w, y, w * 2, 1); } };
  tri(4, 19, 10, '#17552e'); tri(12, 32, 15, '#17552e'); tri(22, 44, 19, '#17552e');
  tri(5, 19, 7, '#1f6b3a'); tri(13, 32, 12, '#1f6b3a'); tri(23, 44, 16, '#1f6b3a');
  tri(6, 18, 4, '#2e8a4a'); tri(14, 31, 8, '#2e8a4a'); tri(24, 43, 11, '#2e8a4a');
  // snow on the tier edges
  P(10, 19, 4, 1, '#f4faff'); P(26, 19, 4, 1, '#f4faff'); P(5, 32, 5, 1, '#f4faff'); P(30, 32, 5, 1, '#f4faff'); P(1, 44, 6, 1, '#f4faff'); P(33, 44, 6, 1, '#f4faff');
  // gold garland
  for (let i = 0; i < 16; i++){ P(9 + i, 26 + Math.round(i * 0.35), 1, 1, '#ffd23f'); P(6 + i * 1.6 | 0, 38 - Math.round(i * 0.3), 1, 1, '#ffd23f'); }
  // baubles
  for (const [x, y, col] of [[15, 15, '#e03b3b'], [24, 22, '#7fd4ff'], [12, 30, '#ffd23f'], [27, 31, '#e03b3b'], [9, 41, '#b98cff'], [21, 38, '#e03b3b'], [31, 41, '#ffd23f']]){ P(x, y, 2, 2, col); P(x, y, 1, 1, '#ffffff'); }
  // star
  P(19, 0, 2, 5, '#ffd23f'); P(17, 2, 6, 2, '#ffd23f'); P(18, 1, 4, 3, '#ffe98a'); P(19, 2, 1, 1, '#ffffff');
  if (lit){ const r = seeded(7); for (let i = 0; i < 26; i++){ const y = 7 + Math.floor(r() * 36), half = 3 + (y - 7) * 0.45; P(Math.round(20 - half + r() * half * 2), y, 1, 1, ['#ff5c8a', '#ffd23f', '#7fd4ff', '#ffffff'][i % 4]); } }
  return c;
}
function machine(kind){ // 18x20
  const c = canvas(18, 20), g = c.getContext('2d');
  const box = (x, y, w, h, col, edge) => { g.fillStyle = edge || '#2a1d14'; g.fillRect(x, y, w, h); g.fillStyle = col; g.fillRect(x + 1, y + 1, w - 2, h - 2); };
  if (kind === 'coffee'){
    box(2, 2, 14, 16, '#4a4f5a'); g.fillStyle = '#6c7380'; g.fillRect(3, 3, 12, 3);
    g.fillStyle = '#ff4d4d'; g.fillRect(12, 4, 2, 1); g.fillStyle = '#7fe07f'; g.fillRect(9, 4, 2, 1);
    box(6, 7, 6, 3, '#2b2f36'); g.fillStyle = '#c0c4cc'; g.fillRect(8, 10, 2, 2);
    box(6, 13, 6, 4, '#f4f1e8', '#3a2414'); g.fillStyle = '#4a2a14'; g.fillRect(7, 14, 4, 1);
  } else if (kind === 'latte'){
    box(2, 2, 14, 16, '#c9ced6'); g.fillStyle = '#eef1f5'; g.fillRect(3, 3, 12, 3);
    g.fillStyle = '#5aa0e6'; g.fillRect(4, 4, 3, 1);
    box(10, 7, 5, 8, '#ffffff', '#5a5a68'); g.fillStyle = '#5aa0e6'; g.fillRect(11, 10, 3, 2);
    box(3, 11, 6, 6, '#f4f1e8', '#5a3a22'); g.fillStyle = '#d9a873'; g.fillRect(4, 12, 4, 1); g.fillStyle = '#fff6e6'; g.fillRect(5, 12, 2, 1);
  } else if (kind === 'pudding'){
    box(2, 2, 14, 16, '#ffe9a8'); g.fillStyle = '#fff6d6'; g.fillRect(3, 3, 12, 2);
    box(4, 6, 10, 9, '#a8d8ff', '#6a4a2a'); g.fillStyle = '#ffd86a'; g.fillRect(6, 10, 3, 3); g.fillRect(10, 10, 3, 3);
    g.fillStyle = '#8a4a12'; g.fillRect(6, 10, 3, 1); g.fillRect(10, 10, 3, 1);
    g.fillStyle = '#ff8a3d'; g.fillRect(12, 16, 2, 1);
  } else {
    box(1, 2, 16, 16, '#ff9fbf'); g.fillStyle = '#ffd0e0'; g.fillRect(2, 3, 14, 2);
    box(4, 6, 10, 8, '#3a2a2a', '#7a3a4a'); g.fillStyle = '#ffb02e'; g.fillRect(5, 12, 8, 1);
    g.fillStyle = '#fff8f2'; g.fillRect(7, 9, 4, 3); g.fillStyle = '#ff3355'; g.fillRect(8, 8, 2, 1);
    g.fillStyle = '#ffffff'; g.fillRect(4, 15, 2, 2); g.fillRect(12, 15, 2, 2);
  }
  return c;
}
function flower(col){ const c = canvas(5, 5), g = c.getContext('2d'); g.fillStyle = '#3d8a2a'; g.fillRect(2, 3, 1, 2); g.fillStyle = col; g.fillRect(1, 0, 3, 3); g.fillRect(0, 1, 5, 1); g.fillStyle = '#ffd23f'; g.fillRect(2, 1, 1, 1); return c; }
function bush(){ const c = canvas(14, 10), g = c.getContext('2d'); const b = (x, y, r, col) => { g.fillStyle = col; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r) g.fillRect(x + i, y + j, 1, 1); }; b(4, 6, 4, '#2f6e2a'); b(9, 5, 5, '#2f6e2a'); b(4, 5, 3, '#43913a'); b(9, 4, 4, '#43913a'); g.fillStyle = '#ff6f9f'; g.fillRect(6, 3, 1, 1); g.fillRect(10, 6, 1, 1); return c; }
function lamp(){ const c = canvas(6, 20), g = c.getContext('2d'); g.fillStyle = '#2b2b33'; g.fillRect(2, 5, 2, 15); g.fillRect(0, 19, 6, 1); g.fillStyle = '#2b2b33'; g.fillRect(0, 0, 6, 6); g.fillStyle = '#ffe9a0'; g.fillRect(1, 1, 4, 4); return c; }

// ---------- build everything ----------
function build(){
  const S = {cats:{}, customers:[], items:{}, fancy:[], cow:null, hen:null, tree:[], cane:[], xmas:null, xmasLit:null, mach:{}, flowers:[], bush:null, lamp:null};
  for (const k in CATS) S.cats[k] = catSet(CATS[k].pal, CATS[k].shape);
  S.customers = CUSTOMER_PALS.map((p, i) => catSet(Object.assign({}, p, {C: COLLARS[i % COLLARS.length]}), 'A'));
  S.staff = catSet(STAFF_PAL, 'A');
  S.worker = catSet({B:'#d9c3a5', S:'#a88a68', W:'#fff8ee', C:'#3ec98a'}, 'A'); // gatherer cats
  for (const k in ITEM_ROWS) S.items[k] = fromRows(ITEM_ROWS[k][0], ITEM_ROWS[k][1]);
  S.fancy = FANCY_ROWS.map(([r, p]) => fromRows(r, p));
  S.cow = fromRows(COW, {K:'#2a2a2a', W:'#ffffff', B:'#2b2b2b', E:'#1a1a1a', P:'#ffb7c5', N:'#a85a6a'});
  S.hen = fromRows(HEN, {K:'#5a4a3a', W:'#ffffff', E:'#1a1a1a', Y:'#f2a43a', R:'#e03b3b'});
  S.henL = flip(S.hen);
  for (let i = 0; i <= 3; i++){ S.tree.push(coffeeTree(i)); S.cane.push(caneClump(i)); }
  S.xmas = xmasTree(false); S.xmasLit = xmasTree(true); S.xmasBig = xmasTreeBig(false); S.xmasBigLit = xmasTreeBig(true);
  for (const k of ['coffee', 'latte', 'pudding', 'cake']) S.mach[k] = machine(k);
  S.flowers = ['#ff6f9f', '#ffd23f', '#ffffff', '#b98cff'].map(flower);
  S.bush = bush(); S.lamp = lamp();
  S.catNames = {tangtang: CATS.tangtang.name, bingbing: CATS.bingbing.name};
  return S;
}
window.CatSprites = {build, fromRows};
})();
