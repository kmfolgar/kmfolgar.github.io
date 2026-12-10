/* Tile world: grid movement, camera, doors, NPC interaction and rendering at 240x160. */
const SCREEN_W = 240, SCREEN_H = 160, TILE = 16, WALK_SPEED = 5.5; // tiles per second

const World = {
  ctx: null, map: null,
  player: { x: 0, y: 0, tx: 0, ty: 0, t: 0, dir: 'down', moving: false, steps: 0, turn: 0, wasMoving: false },
  DIRS: { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] },
  OPP: { up: 'down', down: 'up', left: 'right', right: 'left' },

  init(canvas) { this.ctx = canvas.getContext('2d'); this.ctx.imageSmoothingEnabled = false; },

  load(id, x, y, dir, silent) {
    this.map = Maps.get(id);
    Object.assign(this.player, { x, y, tx: x, ty: y, t: 0, dir, moving: false, turn: 0, wasMoving: false });
    if (!silent) UI.banner(t('places.' + this.map.place));
  },

  tileAt(x, y) { const m = this.map; return (x < 0 || y < 0 || x >= m.w || y >= m.h) ? null : m.tiles[y][x]; },
  npcAt(x, y) { return this.map.npcs.find(n => n.x === x && n.y === y); },
  buildingAt(x, y) { return this.map.buildings.find(b => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h); },
  isDoor(b, x, y) { return b && b.door.x === x && b.door.y === y; },
  blocked(x, y) {
    const tl = this.tileAt(x, y);
    if (!tl || (TILE_DEF[tl] && TILE_DEF[tl].solid)) return true;
    const b = this.buildingAt(x, y);
    if (b && !this.isDoor(b, x, y)) return true;
    return !!this.npcAt(x, y);
  },

  update(dt) {
    const p = this.player;
    // idle NPCs look around
    this.map.npcs.forEach(n => {
      if (!n.wander) return;
      n.tt = (n.tt == null ? 2 + Math.random() * 3 : n.tt) - dt;
      if (n.tt <= 0) { n.dir = ['up', 'down', 'left', 'right'][(Math.random() * 4) | 0]; n.tt = 2 + Math.random() * 3; }
    });

    if (p.moving) {
      p.t += dt * WALK_SPEED;
      if (p.t < 1) return;
      p.x = p.tx; p.y = p.ty; p.t = 0; p.moving = false; p.wasMoving = true;
      if (this.arrive()) return;
    }
    if (Input.take('MENU')) { Game.run(() => UI.menu()); return; }
    if (Input.take('A')) { this.interact(); return; }
    Input.take('B');

    const d = Input.dir();
    if (!d) { p.wasMoving = false; p.turn = 0; return; }
    if (d !== p.dir) {
      p.dir = d;
      if (!p.wasMoving) { p.turn = 0.09; return; } // tap to turn in place
    }
    if (p.turn > 0) { p.turn -= dt; return; }
    this.tryMove(d);
  },

  tryMove(d) {
    const p = this.player, m = this.map;
    if (m.exit && p.x === m.exit.x && p.y === m.exit.y && d === 'down') { this.leave(); return; }
    const [dx, dy] = this.DIRS[d];
    const nx = p.x + dx, ny = p.y + dy;
    if (this.blocked(nx, ny)) { p.wasMoving = false; return; }
    p.tx = nx; p.ty = ny; p.t = 0; p.moving = true; p.steps++;
  },

  /** Called when the player finishes a step. Returns true if a transition started. */
  arrive() {
    const p = this.player;
    if (this.map.outdoor) {
      const b = this.buildingAt(p.x, p.y);
      if (this.isDoor(b, p.x, p.y)) { this.enter(b); return true; }
    }
    return false;
  },

  enter(b) {
    Game.run(async () => {
      await UI.fade(true);
      this.load(b.id, 6, 8, 'up');
      await UI.fade(false);
    });
  },
  leave() {
    const from = this.map.id;
    const b = BUILDINGS.find(x => x.id === from);
    Game.run(async () => {
      await UI.fade(true);
      this.load('overworld', b.door.x, b.door.y + 1, 'down');
      await UI.fade(false);
      await Story.onLeave(from);
    });
  },

  /** Scripted NPC walk (used in cutscenes). Resolves when the NPC arrives. */
  walkNpc(n, dir, steps) {
    const [dx, dy] = this.DIRS[dir];
    n.dir = dir;
    return new Promise(res => {
      let i = 0;
      const next = () => {
        if (i >= steps) { n.ox = n.oy = 0; n.frame = 0; res(); return; }
        const start = performance.now();
        const tick = now => {
          const k = Math.min(1, (now - start) / 1000 * WALK_SPEED);
          n.ox = dx * k; n.oy = dy * k;
          n.frame = k < 0.5 ? (i % 2 ? 1 : 3) : 0;
          if (k < 1) { requestAnimationFrame(tick); return; }
          n.x += dx; n.y += dy; n.ox = n.oy = 0; i++;
          next();
        };
        requestAnimationFrame(tick);
      };
      next();
    });
  },

  interact() {
    const p = this.player;
    const [dx, dy] = this.DIRS[p.dir];
    const fx = p.x + dx, fy = p.y + dy;
    let n = this.npcAt(fx, fy);
    const tl = this.tileAt(fx, fy);
    if (!n && tl && TILE_DEF[tl] && TILE_DEF[tl].through) n = this.npcAt(fx + dx, fy + dy); // across a counter/desk
    if (n) { n.dir = this.OPP[p.dir]; Game.run(() => Story.talk(n.id)); return; }
    const it = this.map.interact[fx + ',' + fy];
    if (it) Game.run(() => Story.interact(it));
  },

  render(time) {
    const ctx = this.ctx, m = this.map;
    ctx.fillStyle = '#14141c';
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    if (!m) return;
    const p = this.player;
    const px = (p.moving ? p.x + (p.tx - p.x) * p.t : p.x) * TILE;
    const py = (p.moving ? p.y + (p.ty - p.y) * p.t : p.y) * TILE;
    const mw = m.w * TILE, mh = m.h * TILE;
    let camX = mw <= SCREEN_W ? (mw - SCREEN_W) / 2 : Math.max(0, Math.min(px + 8 - SCREEN_W / 2, mw - SCREEN_W));
    let camY = mh <= SCREEN_H ? (mh - SCREEN_H) / 2 : Math.max(0, Math.min(py + 8 - SCREEN_H / 2, mh - SCREEN_H));
    camX = Math.round(camX); camY = Math.round(camY);

    const x0 = Math.floor(camX / TILE), y0 = Math.floor(camY / TILE);
    for (let ty = y0; ty <= y0 + SCREEN_H / TILE + 1; ty++) {
      for (let tx = x0; tx <= x0 + SCREEN_W / TILE + 1; tx++) {
        const tl = this.tileAt(tx, ty);
        if (tl) Sprites.tile(ctx, tl, tx * TILE - camX, ty * TILE - camY, tx, ty, time, m.floor);
      }
    }
    m.buildings.forEach(b => Sprites.building(ctx, b, b.x * TILE - camX, b.y * TILE - camY));

    const frame = p.moving ? (p.t < 0.5 ? (p.steps % 2 ? 1 : 3) : 0) : 0;
    const actors = m.npcs.map(n => ({ x: (n.x + (n.ox || 0)) * TILE, y: (n.y + (n.oy || 0)) * TILE, dir: n.dir, frame: n.frame || 0, look: n.look }));
    actors.push({ x: px, y: py, dir: p.dir, frame, look: LOOKS.player });
    actors.sort((a, b) => a.y - b.y).forEach(a => Sprites.person(ctx, a.x - camX, a.y - camY, a.dir, a.frame, a.look));
  }
};
