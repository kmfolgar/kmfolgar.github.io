/* Map definitions: the town (generated) and building interiors (ASCII). */
const TILE_DEF = {
  grass: {}, path: {}, flower: {}, rug: {}, mat: {}, floor: {}, tilefloor: {},
  tree: { solid: 1 }, water: { solid: 1 }, sign: { solid: 1 },
  walltop: { solid: 1 }, wall: { solid: 1 }, wallwin: { solid: 1 }, wallposter: { solid: 1 }, wallflag: { solid: 1 },
  cabinet: { solid: 1 }, shelf: { solid: 1 }, plant: { solid: 1 }, pc: { solid: 1 }, bench: { solid: 1 }, microscope: { solid: 1 },
  desk: { solid: 1, through: 1 }, counter: { solid: 1, through: 1 } // talk across these
};

const BUILDINGS = [
  { id: 'registry', x: 3, y: 3, w: 6, h: 4, door: { x: 5, y: 6 }, roof: '#4f8a5f', wall: '#efe6d2', emblem: 'chart' },
  { id: 'townhall', x: 11, y: 2, w: 8, h: 5, door: { x: 14, y: 6 }, roof: '#4a5d9c', wall: '#ece5d3', emblem: 'star', columns: true },
  { id: 'hospital', x: 21, y: 2, w: 7, h: 5, door: { x: 24, y: 6 }, roof: '#3a97a0', wall: '#f6f6f2', emblem: 'plus' },
  { id: 'records', x: 3, y: 13, w: 6, h: 4, door: { x: 5, y: 16 }, roof: '#8a5a3c', wall: '#efe3cc', emblem: 'folder' },
  { id: 'pathlab', x: 21, y: 13, w: 6, h: 4, door: { x: 23, y: 16 }, roof: '#7a5aa6', wall: '#f1eef6', emblem: 'scope' }
];

function buildOverworld() {
  const w = 30, h = 22;
  const tiles = [];
  for (let y = 0; y < h; y++) tiles.push(new Array(w).fill('grass'));
  const set = (x, y, v) => { if (x >= 0 && y >= 0 && x < w && y < h) tiles[y][x] = v; };
  const rect = (x, y, ww, hh, v) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) set(x + i, y + j, v); };

  rect(0, 0, w, 1, 'tree'); rect(0, h - 1, w, 1, 'tree'); rect(0, 0, 1, h, 'tree'); rect(w - 1, 0, 1, h, 'tree');
  rect(2, 9, 26, 2, 'path');   // Main Street
  rect(5, 7, 1, 2, 'path');    // to Registry
  rect(14, 7, 2, 2, 'path');   // to Town Hall
  rect(24, 7, 1, 2, 'path');   // to Hospital
  rect(14, 11, 2, 8, 'path');  // south road
  rect(5, 18, 19, 1, 'path');  // lower street
  set(5, 17, 'path'); set(23, 17, 'path');
  rect(17, 12, 3, 4, 'water'); // duck pond

  [[10, 12], [11, 12], [12, 12], [10, 13], [12, 13], [11, 14], [2, 11], [26, 11], [27, 11], [19, 7], [20, 7], [9, 5], [9, 6], [18, 17], [19, 17], [3, 20], [4, 20]]
    .forEach(([x, y]) => set(x, y, 'flower'));
  [[9, 2], [10, 2], [19, 2], [20, 2], [19, 3], [20, 3], [1, 12], [1, 14], [1, 16], [28, 12], [28, 14], [28, 16], [10, 16], [11, 16], [26, 19], [27, 19], [2, 19], [12, 20], [13, 20]]
    .forEach(([x, y]) => set(x, y, 'tree'));

  const signs = { '13,11': 'sign_town', '7,7': 'sign_registry', '26,7': 'sign_hospital', '16,7': 'sign_townhall', '7,17': 'sign_records', '25,17': 'sign_pathlab' };
  Object.keys(signs).forEach(k => { const [x, y] = k.split(',').map(Number); set(x, y, 'sign'); });

  return {
    id: 'overworld', place: 'town', outdoor: true, w, h, tiles, floor: 'grass',
    buildings: BUILDINGS,
    interact: signs,
    npcs: [
      { id: 'gardener', x: 16, y: 13, dir: 'right', look: LOOKS.gardener },
      { id: 'kid', x: 9, y: 10, dir: 'down', look: LOOKS.kid, wander: true },
      { id: 'elder', x: 19, y: 8, dir: 'down', look: LOOKS.elder, wander: true }
    ]
  };
}

/* Interiors are 13x9. Legend below; '.' is the building's floor type. Exit mat at (6,8). */
const LEGEND = {
  '#': 'walltop', '=': 'wall', 'W': 'wallwin', 'P': 'wallposter', 'F': 'wallflag', '.': null,
  'C': 'cabinet', 'S': 'shelf', 'p': 'plant', 'd': 'desk', 'K': 'pc', 'M': 'microscope', 'c': 'counter', 'r': 'rug', 'm': 'mat', 'b': 'bench'
};

const INTERIORS = {
  registry: {
    floor: 'floor',
    rows: [
      '#############',
      '=W==P===P==W=',
      'CC.......dK.p',
      '.............',
      '.............',
      '.....rrr.....',
      '.....rrr.....',
      'p...........p',
      '......m......'
    ],
    npcs: [{ id: 'rosa', x: 3, y: 4, dir: 'down', look: LOOKS.rosa }],
    interact: { '10,2': 'pc', '9,2': 'pc', '0,2': 'cabinet', '1,2': 'cabinet' }
  },
  hospital: {
    floor: 'tilefloor',
    rows: [
      '#############',
      '=W===P=P===W=',
      'p...........p',
      '..ccccccccc..',
      '.............',
      'bb.........bb',
      '.............',
      'p...........p',
      '......m......'
    ],
    npcs: [
      { id: 'imani', x: 6, y: 2, dir: 'down', look: LOOKS.imani },
      { id: 'volunteer', x: 10, y: 6, dir: 'left', look: LOOKS.volunteer, wander: true }
    ],
    interact: {}
  },
  pathlab: {
    floor: 'tilefloor',
    rows: [
      '#############',
      '=W==P===P==W=',
      'MMM.......MMM',
      '.............',
      '.............',
      '..dd.....dd..',
      '.............',
      'p...........p',
      '......m......'
    ],
    npcs: [
      { id: 'okafor', x: 6, y: 3, dir: 'down', look: LOOKS.okafor },
      { id: 'tech', x: 1, y: 3, dir: 'up', look: LOOKS.tech }
    ],
    interact: { '0,2': 'microscope', '1,2': 'microscope', '2,2': 'microscope', '10,2': 'microscope', '11,2': 'microscope', '12,2': 'microscope' }
  },
  records: {
    floor: 'floor',
    rows: [
      '#############',
      '=============',
      'SSSSSSSSSSSSS',
      '.............',
      '..ccccccccc..',
      '.............',
      'b...........b',
      'p...........p',
      '......m......'
    ],
    npcs: [{ id: 'pell', x: 6, y: 3, dir: 'down', look: LOOKS.pell }],
    interact: Object.fromEntries(Array.from({ length: 13 }, (_, i) => [i + ',2', 'shelf']))
  },
  townhall: {
    floor: 'floor',
    rows: [
      '#############',
      '=W=F==P==F=W=',
      'p.....r.....p',
      '....ddddd....',
      '......r......',
      'b.....r.....b',
      'b.....r.....b',
      'p.....r.....p',
      '......m......'
    ],
    npcs: [{ id: 'director', x: 6, y: 2, dir: 'down', look: LOOKS.director }],
    interact: {}
  }
};

function buildInterior(id) {
  const def = INTERIORS[id];
  const tiles = def.rows.map(row => row.split('').map(ch => LEGEND[ch] || def.floor));
  return {
    id, place: id, outdoor: false, w: tiles[0].length, h: tiles.length, tiles, floor: def.floor,
    buildings: [], interact: def.interact,
    npcs: def.npcs.map(n => Object.assign({}, n)),
    exit: { x: 6, y: 8 }
  };
}

const Maps = {
  cache: {},
  get(id) { return this.cache[id] || (this.cache[id] = id === 'overworld' ? buildOverworld() : buildInterior(id)); }
};
