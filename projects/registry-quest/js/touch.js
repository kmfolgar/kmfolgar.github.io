/* On-screen handheld controls for phones and tablets: a D-pad plus A, B and MENU buttons.
 * They feed the same code path as the keyboard (Input.down / Input.up), so the game itself does not change.
 * Shown on touch screens (coarse pointer) or after the first touch; force with ?touch=1 or hide with ?touch=0. */
const Touch = {
  enabled: false,
  KEYS: { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', a: 'Enter', b: 'x', menu: 'Escape' },

  init() {
    const q = new URLSearchParams(location.search).get('touch');
    if (q === '0') return;
    const coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    if (q === '1' || coarse) this.enable();
    else window.addEventListener('touchstart', () => this.enable(), { once: true, passive: true });
  },

  enable() {
    if (this.enabled) return;
    this.enabled = true;
    document.body.classList.add('touch');
    const pad = document.createElement('div');
    pad.id = 'pad';
    pad.innerHTML =
      `<div class="pad-tip">${esc(t('touch.rotate'))}</div>` +
      `<div class="dpad" aria-label="D-pad"><i class="arm up"></i><i class="arm down"></i><i class="arm left"></i><i class="arm right"></i><i class="hub"></i></div>` +
      `<div class="btns"><div class="pbtn b" data-k="b">B</div><div class="pbtn a" data-k="a">A</div>` +
      `<div class="pbtn menu" data-k="menu">${esc(t('touch.menu'))}</div></div>`;
    document.body.appendChild(pad);
    this.bindDpad(pad.querySelector('.dpad'));
    pad.querySelectorAll('.pbtn').forEach(b => this.bindButton(b));
    window.dispatchEvent(new Event('resize')); // re-fit the screen around the pad
  },

  buzz() { if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) { /* ignore */ } },

  /** A, B, MENU: one press per tap. */
  bindButton(el) {
    const key = this.KEYS[el.dataset.k];
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); // keep focus on the game's highlighted option
      el.classList.add('on'); this.buzz();
      Input.down(Input.fake(key));
    });
    const off = e => { el.classList.remove('on'); Input.up(Input.fake(key)); };
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => el.addEventListener(ev, off));
  },

  /** D-pad: hold to walk; slide the thumb to change direction. In menus, holding repeats like a held key. */
  bindDpad(el) {
    let cur = null, rep = null, pid = null;
    const set = dir => {
      if (dir === cur) return;
      if (cur) { Input.up(Input.fake(this.KEYS[cur])); el.classList.remove(cur); }
      clearTimeout(rep); clearInterval(rep);
      cur = dir;
      if (!dir) return;
      el.classList.add(dir); this.buzz();
      const key = this.KEYS[dir];
      Input.down(Input.fake(key));
      rep = setTimeout(() => { rep = setInterval(() => { if (UI.top()) Input.down(Input.fake(key, true)); }, 140); }, 380);
    };
    const dirAt = e => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      if (Math.hypot(dx, dy) < r.width * 0.12) return cur; // dead zone in the middle: keep current
      return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    };
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); pid = e.pointerId;
      try { el.setPointerCapture(pid); } catch (err) { /* ignore */ }
      set(dirAt(e) || 'up');
    });
    el.addEventListener('pointermove', e => { if (e.pointerId === pid) set(dirAt(e)); });
    const end = e => { if (e.pointerId === pid) { pid = null; set(null); } };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => el.addEventListener(ev, end));
  },

  /** Space (in CSS px) to keep free for the pad, given the window size. */
  reserve(W, H) {
    if (!this.enabled) return { w: 0, h: 0 };
    if (H >= W) return { w: 0, h: 260 };   // portrait: pad below the screen
    return { w: 2 * Math.max(150, Math.min(200, W * 0.2)), h: 0 };           // landscape: pad on both sides
  }
};
