/* Procedural pixel art. Everything is drawn with fillRect, with no external image assets,
 * so all art is original to this project. */
const OUTLINE = '#2a2230';

function shade(hex, amt) {
  const c = parseInt(hex.slice(1), 16);
  const cl = v => Math.max(0, Math.min(255, v));
  const r = cl((c >> 16) + amt), g = cl(((c >> 8) & 255) + amt), b = cl((c & 255) + amt);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}
function hash2(x, y) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

const LOOKS = {
  player:    { skin: '#f1c7a0', hair: '#4a2f25', shirt: '#2f8f9d', pants: '#3b4466' },
  rosa:      { skin: '#c98d62', hair: '#2b2324', shirt: '#c0504d', pants: '#4b3b5c', style: 'bun' },
  imani:     { skin: '#7a4a32', hair: '#1e1414', shirt: '#5aa0c8', pants: '#5aa0c8', style: 'bun' },
  okafor:    { skin: '#6b4129', hair: '#1a1a1a', shirt: '#3c6e47', pants: '#33333d', coat: true },
  pell:      { skin: '#efc9a8', hair: '#b9b9b9', shirt: '#8a6d3b', pants: '#4a4a4a' },
  director:  { skin: '#e3b48c', hair: '#6b4a2a', shirt: '#3d4f8c', pants: '#2d3550', style: 'long' },
  gardener:  { skin: '#d9a477', hair: '#a0522d', shirt: '#6a8f3a', pants: '#6b5a3a' },
  kid:       { skin: '#f3cfa9', hair: '#e0a33a', shirt: '#e8605f', pants: '#3b4466' },
  elder:     { skin: '#e8c4a0', hair: '#e8e8e8', shirt: '#7a5aa6', pants: '#4a4a4a' },
  volunteer: { skin: '#b5835a', hair: '#3a2a1a', shirt: '#f3d14a', pants: '#3b4466', style: 'long' },
  tech:      { skin: '#f0c8a0', hair: '#2a2a2a', shirt: '#5aa0c8', pants: '#33333d', coat: true },
  kevin:     { skin: '#efc6a2', hair: '#8a5a2b', shirt: '#2f6fb0', pants: '#3b3b46' }
};

const Sprites = {
  /* ---------- Tiles (16x16) ---------- */
  tile(ctx, name, x, y, tx, ty, time, floor) {
    const R = (a, b, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x + a, y + b, w, h); };
    const base = n => this.tile(ctx, n, x, y, tx, ty, time, floor);
    const o = OUTLINE;
    const r = hash2(tx, ty);
    switch (name) {
      case 'grass':
        R(0, 0, 16, 16, '#86c96e');
        if (r < 0.55) { const a = ((r * 97) | 0) % 11 + 2, b = ((r * 331) | 0) % 10 + 2; R(a, b, 1, 2, '#6db257'); R(a + 2, b + 1, 1, 2, '#6db257'); }
        if (r > 0.8) R(((r * 53) | 0) % 12 + 2, ((r * 71) | 0) % 12 + 2, 1, 1, '#a9dc90');
        break;
      case 'path':
        R(0, 0, 16, 16, '#e6d39f');
        R(((r * 13) | 0) % 13 + 1, ((r * 29) | 0) % 14 + 1, 2, 1, '#d1bb82');
        R(((r * 41) | 0) % 14 + 1, ((r * 7) | 0) % 14 + 1, 1, 1, '#f2e4bb');
        break;
      case 'flower': {
        base('grass');
        const col = hash2(ty, tx) < 0.5 ? '#e8605f' : '#f3d14a';
        [[3, 3], [10, 9]].forEach(([a, b]) => {
          R(a + 1, b + 2, 1, 3, '#4f9a45');
          R(a, b - 1, 2, 1, col); R(a - 1, b, 4, 2, col); R(a, b + 2, 2, 0, col);
          R(a, b, 2, 1, '#fff6c8');
        });
        break;
      }
      case 'tree':
        base('grass');
        R(6, 11, 4, 5, o); R(7, 11, 2, 4, '#7b5233');
        R(3, 0, 10, 13, '#24502f'); R(1, 2, 14, 9, '#24502f'); R(2, 1, 12, 11, '#24502f');
        R(4, 1, 8, 10, '#3d8a49'); R(3, 2, 10, 8, '#3d8a49'); R(2, 3, 12, 6, '#3d8a49');
        R(4, 2, 4, 3, '#5fb062'); R(5, 6, 2, 1, '#5fb062'); R(9, 3, 2, 2, '#5fb062');
        break;
      case 'water': {
        R(0, 0, 16, 16, '#4c9be0');
        const off = (((time * 6) | 0) + tx * 3 + ty * 5) % 16;
        const wave = (px, py) => { const w = Math.min(5, 16 - px); R(px, py, w, 1, '#8cc6f2'); };
        wave(off % 16, 4); wave((off + 8) % 16, 11);
        break;
      }
      case 'sign':
        base('grass');
        R(7, 10, 2, 6, '#5a3b22');
        R(2, 3, 12, 8, o); R(3, 4, 10, 6, '#c08a4e'); R(4, 5, 8, 1, '#8a5f33'); R(4, 7, 6, 1, '#8a5f33');
        break;

      /* interiors */
      case 'floor':
        R(0, 0, 16, 16, '#d8b07a'); R(0, 7, 16, 1, '#c49a63'); R(0, 15, 16, 1, '#c49a63');
        R((tx % 2) * 8 + 3, 0, 1, 7, '#c49a63'); R(((tx + 1) % 2) * 8 + 3, 8, 1, 7, '#c49a63');
        break;
      case 'tilefloor':
        R(0, 0, 16, 16, '#e7edf0'); R(0, 0, 16, 1, '#cfd9de'); R(0, 0, 1, 16, '#cfd9de'); R(2, 2, 3, 1, '#f7fafb');
        break;
      case 'walltop':
        R(0, 0, 16, 16, '#4b3d52'); R(0, 13, 16, 3, '#3a2f40');
        break;
      case 'wall':
        R(0, 0, 16, 16, '#efe4cf'); R(0, 12, 16, 4, '#b89f7c'); R(0, 12, 16, 1, '#8f7759');
        break;
      case 'wallwin':
        base('wall');
        R(3, 2, 10, 8, '#5a6a8a'); R(4, 3, 8, 6, '#a8d8f0'); R(7, 3, 1, 6, '#5a6a8a'); R(4, 6, 8, 1, '#5a6a8a'); R(5, 4, 2, 1, '#e8f6ff');
        break;
      case 'wallposter':
        base('wall');
        R(3, 2, 10, 9, o); R(4, 3, 8, 7, '#ffffff');
        R(5, 7, 1, 2, '#c0504d'); R(7, 5, 1, 4, '#3a97a0'); R(9, 6, 1, 3, '#e0a33a');
        break;
      case 'wallflag':
        base('wall');
        R(4, 1, 1, 11, '#6b5a3a'); R(5, 2, 8, 6, '#3d4f8c'); R(7, 4, 3, 2, '#f3d14a');
        break;
      case 'cabinet':
        base(floor);
        R(2, 0, 12, 15, o); R(3, 1, 10, 13, '#9aa3ad');
        R(4, 4, 8, 1, '#6f7882'); R(4, 9, 8, 1, '#6f7882'); R(7, 2, 2, 1, '#3d434a'); R(7, 6, 2, 1, '#3d434a'); R(7, 11, 2, 1, '#3d434a');
        break;
      case 'shelf': {
        base(floor);
        R(0, 0, 16, 15, '#5a3b22');
        const cols = ['#c0504d', '#3a97a0', '#e0a33a', '#7a5aa6', '#4f8a5f', '#e8e2d0'];
        [1, 7].forEach((row, ri) => {
          R(1, row, 14, 5, '#3a2716');
          for (let i = 0; i < 6; i++) R(2 + i * 2, row + 1 + ((i + ri + tx) % 2), 2, 4 - ((i + ri + tx) % 2), cols[(i + tx + ri * 2) % cols.length]);
        });
        R(0, 13, 16, 2, '#3a2716');
        break;
      }
      case 'plant':
        base(floor);
        R(5, 10, 6, 5, o); R(6, 10, 4, 4, '#c06a3c');
        R(3, 2, 10, 8, '#2f6b3a'); R(4, 3, 8, 6, '#4caf50'); R(6, 1, 4, 3, '#4caf50'); R(5, 4, 2, 1, '#7fd27f');
        break;
      case 'desk':
        base(floor);
        R(0, 3, 16, 11, o); R(0, 4, 16, 5, '#b37c47'); R(0, 9, 16, 4, '#7a5230'); R(0, 4, 16, 1, '#c99760');
        break;
      case 'pc':
        base('desk');
        R(3, 0, 10, 8, o); R(4, 1, 8, 5, (Math.floor(time * 2) % 2) ? '#64d0dc' : '#5cc4d0'); R(5, 2, 4, 1, '#d6fbff');
        R(7, 8, 2, 1, o); R(5, 9, 6, 1, '#3d434a');
        break;
      case 'counter':
        base(floor);
        R(0, 2, 16, 12, o); R(0, 3, 16, 4, '#d49a62'); R(0, 7, 16, 6, '#a8743f'); R(0, 7, 16, 1, '#7a5230');
        break;
      case 'microscope':
        base(floor);
        R(0, 6, 16, 8, o); R(0, 7, 16, 3, '#e0e4ea'); R(0, 10, 16, 3, '#a9b2bd');
        R(6, 0, 4, 7, o); R(7, 1, 2, 5, '#3d434a'); R(5, 6, 6, 1, '#3d434a'); R(9, 3, 2, 1, '#3d434a');
        break;
      case 'rug':
        R(0, 0, 16, 16, '#b5524f'); R(0, 3, 16, 1, '#d17a6e'); R(0, 12, 16, 1, '#d17a6e'); R(7, 7, 2, 2, '#f3d14a');
        break;
      case 'mat':
        base(floor);
        R(2, 5, 12, 10, '#2a6f75'); R(3, 6, 10, 8, '#3a97a0'); R(7, 8, 2, 4, '#bfe7ea'); R(6, 11, 4, 1, '#bfe7ea');
        break;
      case 'bench':
        base(floor);
        R(1, 5, 14, 8, o); R(2, 6, 12, 3, '#c0504d'); R(2, 9, 12, 3, '#8e3a38');
        break;
      default:
        R(0, 0, 16, 16, '#ff00ff');
    }
  },

  /* ---------- Buildings ---------- */
  building(ctx, b, ox, oy) {
    const R = (a, c, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(ox + a, oy + c, w, h); };
    const o = OUTLINE;
    const W = b.w * 16, H = b.h * 16, roofH = (b.h - 2) * 16;
    const doorCol = b.door.x - b.x;
    // shadow + walls
    ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(ox + 3, oy + H - 1, W, 2);
    R(0, roofH, W, H - roofH, o);
    R(1, roofH, W - 2, H - roofH - 1, b.wall);
    R(1, H - 5, W - 2, 4, shade(b.wall, -30));
    for (let i = 0; i < b.w; i++) {
      if (i === doorCol) continue;
      const x = i * 16;
      if (b.columns) {
        if (i === 0 || i === b.w - 1) continue;
        R(x + 5, roofH + 1, 6, 31, o); R(x + 6, roofH + 1, 4, 30, '#ffffff'); R(x + 9, roofH + 1, 1, 30, '#d6d6de');
      } else if (i > 0 && i < b.w - 1) {
        R(x + 3, roofH + 6, 10, 10, o); R(x + 4, roofH + 7, 8, 8, '#9fd3ec');
        R(x + 4, roofH + 11, 8, 1, o); R(x + 8, roofH + 7, 1, 8, o); R(x + 5, roofH + 8, 2, 1, '#e8f8ff');
      }
    }
    // door
    const dx = doorCol * 16;
    R(dx + 2, H - 23, 12, 23, o); R(dx + 3, H - 22, 10, 22, '#7a5230'); R(dx + 3, H - 22, 10, 2, '#5d3d22');
    R(dx + 7, H - 22, 1, 22, '#5d3d22'); R(dx + 11, H - 11, 1, 2, '#f3d14a');
    // roof
    R(-2, -1, W + 4, roofH + 2, o);
    R(-1, 0, W + 2, roofH, b.roof);
    for (let yy = 5; yy < roofH - 2; yy += 4) R(-1, yy, W + 2, 1, shade(b.roof, -22));
    R(-1, 0, W + 2, 2, shade(b.roof, 30));
    R(-2, roofH - 1, W + 4, 2, shade(b.roof, -50));
    // emblem plate above the door
    this.emblem(ctx, b.emblem, ox + dx + 2, oy + roofH - 13);
  },

  emblem(ctx, kind, x, y) {
    const R = (a, b, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x + a, y + b, w, h); };
    R(0, 0, 12, 10, OUTLINE); R(1, 1, 10, 8, '#fbf8ef');
    switch (kind) {
      case 'plus': R(5, 2, 2, 6, '#3a97a0'); R(3, 4, 6, 2, '#3a97a0'); break;
      case 'chart': R(3, 5, 1, 3, '#c0504d'); R(5, 3, 1, 5, '#3a97a0'); R(7, 4, 1, 4, '#e0a33a'); R(2, 8, 8, 0.5, OUTLINE); break;
      case 'star': R(5, 2, 2, 6, '#e0a33a'); R(3, 4, 6, 2, '#e0a33a'); R(4, 3, 4, 4, '#e0a33a'); break;
      case 'folder': R(2, 3, 4, 1, '#c08a4e'); R(2, 4, 8, 4, '#e0a33a'); break;
      case 'scope': R(3, 2, 4, 4, '#7a5aa6'); R(4, 3, 2, 2, '#fbf8ef'); R(7, 6, 2, 2, '#7a5aa6'); break;
    }
  },

  /* ---------- People (16x22, drawn with feet on the tile) ---------- */
  person(ctx, x, y, dir, frame, look) {
    const o = OUTLINE;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y) - 6);
    if (dir === 'right') { ctx.translate(16, 0); ctx.scale(-1, 1); dir = 'left'; }
    const R = (a, b, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(a, b, w, h); };
    const P = (a, b, w, h, c) => { R(a - 1, b - 1, w + 2, h + 2, o); R(a, b, w, h, c); };
    const { skin, hair, shirt } = look;
    const pants = look.pants || '#3b4466', shoe = '#3a2a2a';
    const body = look.coat ? '#f6f6f6' : shirt;
    const step = frame === 1 ? 1 : frame === 3 ? -1 : 0;

    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(3, 20, 10, 2);

    if (dir === 'down' || dir === 'up') {
      P(5, 16, 2, step === 1 ? 2 : 3, pants); P(9, 16, 2, step === -1 ? 2 : 3, pants);
      R(5, step === 1 ? 17 : 18, 2, 1, shoe); R(9, step === -1 ? 17 : 18, 2, 1, shoe);
      P(4, 10, 8, 6, body);
      if (look.coat) R(7, 10, 2, 6, shirt);
      const la = step === 1 ? 1 : 0, ra = step === -1 ? 1 : 0;
      P(2, 11 + la, 2, 4, body); P(12, 11 + ra, 2, 4, body);
      R(2, 14 + la, 2, 1, skin); R(12, 14 + ra, 2, 1, skin);
      if (look.style === 'long' && dir === 'up') P(3, 6, 10, 6, hair);
      if (dir === 'down') {
        P(3, 1, 10, 9, skin);
        R(3, 1, 10, 3, hair); R(3, 4, 1, 3, hair); R(12, 4, 1, 3, hair); R(4, 4, 2, 1, hair); R(10, 4, 2, 1, hair);
        if (look.style === 'long') { R(3, 4, 1, 6, hair); R(12, 4, 1, 6, hair); }
        R(5, 6, 1, 2, o); R(10, 6, 1, 2, o);
      } else {
        P(3, 1, 10, 9, hair);
        R(4, 2, 8, 1, shade(hair, 25));
      }
      if (look.style === 'bun') P(6, -2, 4, 3, hair);
    } else { // left (right is mirrored)
      if (step) { P(5, 16, 2, 3, pants); P(9, 16, 2, 3, pants); R(5, 18, 2, 1, shoe); R(9, 18, 2, 1, shoe); }
      else { P(6, 16, 4, 3, pants); R(6, 18, 4, 1, shoe); }
      if (look.style === 'long') P(8, 6, 5, 6, hair);
      P(5, 10, 6, 6, body);
      if (look.coat) R(5, 11, 1, 5, shirt);
      P(7, 11 + (step ? 1 : 0), 2, 4, body); R(7, 14 + (step ? 1 : 0), 2, 1, skin);
      P(3, 1, 10, 9, skin);
      R(3, 1, 10, 3, hair); R(7, 4, 6, 4, hair); R(12, 4, 1, 5, hair); R(3, 4, 2, 1, hair);
      R(5, 6, 1, 2, o);
      if (look.style === 'bun') P(10, -1, 3, 3, hair);
    }
    ctx.restore();
  },

  /* ---------- Battle opponent: a living clipboard (48x48) ---------- */
  monster(canvas, color, mood) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 48, 48);
    const R = (a, b, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(a, b, w, h); };
    const o = OUTLINE;
    R(13, 44, 6, 3, o); R(29, 44, 6, 3, o);               // feet
    R(8, 6, 32, 39, o); R(9, 7, 30, 37, color);           // board
    R(9, 7, 30, 2, shade(color, 30));
    R(12, 11, 24, 30, '#fdfbf3');                         // paper
    for (let i = 0; i < 5; i++) R(15, 30 + i * 2, i % 2 ? 12 : 18, 1, '#c9c3b0');
    R(18, 3, 12, 7, o); R(19, 4, 10, 5, '#b9c0c8'); R(22, 2, 4, 2, o); // clip
    if (mood === 'happy') {
      [[17, 19], [28, 19]].forEach(([a, b]) => { R(a, b + 1, 1, 1, o); R(a + 1, b, 1, 1, o); R(a + 2, b + 1, 1, 1, o); });
      R(20, 24, 1, 1, o); R(21, 25, 6, 1, o); R(27, 24, 1, 1, o);
      R(15, 22, 2, 1, '#f0a0a0'); R(31, 22, 2, 1, '#f0a0a0');
    } else {
      R(16, 16, 3, 1, o); R(19, 17, 1, 1, o); R(29, 16, 3, 1, o); R(28, 17, 1, 1, o); // brows
      R(17, 18, 3, 3, o); R(28, 18, 3, 3, o); R(18, 18, 1, 1, '#fff'); R(29, 18, 1, 1, '#fff');
      R(21, 24, 6, 1, o); R(20, 25, 1, 1, o); R(27, 25, 1, 1, o);
      R(13, 13, 3, 1, '#c0504d'); R(13, 14, 1, 2, '#c0504d'); // "missing field" marks
    }
  }
};
