/* Keyboard input. When a UI layer is open, keys go to the UI; otherwise they drive the world. */
const Input = {
  held: {},     // direction -> timestamp of last press (most recent wins)
  pressed: {},  // edge-triggered actions for the world: A, B, MENU
  DIRS: { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' },

  init() {
    window.addEventListener('keydown', e => this.down(e));
    window.addEventListener('keyup', e => this.up(e));
    window.addEventListener('blur', () => { this.held = {}; });
  },
  /** Key press. Also called by the on-screen touch pad (touch.js) with a minimal event object. */
  down(e) {
    if (e.target && e.target.tagName === 'INPUT') { UI.handleKey(e); return; }
    const dir = this.DIRS[e.key];
    if (dir) { this.held[dir] = performance.now(); e.preventDefault(); }
    if (UI.handleKey(e)) return;
    const act = this.action(e.key);
    if (act && !e.repeat) { this.pressed[act] = true; e.preventDefault(); }
  },
  up(e) {
    const dir = this.DIRS[e.key];
    if (dir) delete this.held[dir];
    // Browsers "click" a focused button when Space is released; we already handled it on keydown.
    if (e.key === ' ' && !(e.target && e.target.tagName === 'INPUT')) e.preventDefault();
  },
  /** A synthetic key event (used by the touch pad). */
  fake(key, repeat = false) { return { key, repeat, target: document.activeElement, preventDefault() {} }; },
  action(k) {
    if (k === 'z' || k === 'Z' || k === 'Enter' || k === ' ') return 'A';
    if (k === 'x' || k === 'X' || k === 'Backspace') return 'B';
    if (k === 'Escape' || k === 'm' || k === 'M') return 'MENU';
    return null;
  },
  take(act) { const v = !!this.pressed[act]; this.pressed[act] = false; return v; },
  clear() { this.pressed = {}; },
  dir() {
    let best = null, ts = -1;
    for (const d in this.held) if (this.held[d] > ts) { ts = this.held[d]; best = d; }
    return best;
  }
};
