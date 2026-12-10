/* DOM-based UI drawn over the canvas. UI "layers" form a stack; the top layer gets keyboard input.
 * Each layer: { el, onA?, onB?, onNav?, onEnter? }. Most helpers return Promises so story scripts can await them. */
const UI = {
  root: null, fadeEl: null, stack: [],

  init() { this.root = document.getElementById('ui'); this.fadeEl = document.getElementById('fade'); },

  make(html, cls = 'layer') { const el = document.createElement('div'); el.className = cls; el.innerHTML = html; return el; },
  top() { return this.stack[this.stack.length - 1]; },
  push(L) {
    const below = this.top();
    if (below) below.lastFocus = document.activeElement;
    this.stack.push(L);
    this.root.appendChild(L.el);
    this.focusFirst(L);
    this.watchScroll(L.el);
    return L;
  },
  /** Show a bobbing ▼ on scroll areas while there is more content below. */
  watchScroll(root) {
    root.querySelectorAll('.scroll, .qa').forEach(sc => {
      const upd = () => sc.classList.toggle('more-below', sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2);
      sc.addEventListener('scroll', upd, { passive: true });
      new MutationObserver(upd).observe(sc, { childList: true, subtree: true });
      requestAnimationFrame(upd);
    });
  },
  remove(L) {
    const i = this.stack.indexOf(L);
    if (i >= 0) this.stack.splice(i, 1);
    L.el.remove();
    const top = this.top();
    if (top) {
      if (top.lastFocus && top.el.contains(top.lastFocus)) top.lastFocus.focus();
      else this.focusFirst(top);
    } else if (document.activeElement) document.activeElement.blur();
  },
  focusables(L) { return Array.from(L.el.querySelectorAll('button:not([disabled]), input')); },
  focusFirst(L) {
    const pref = L.el.querySelector('[data-autofocus]') || this.focusables(L)[0];
    if (pref) pref.focus({ preventScroll: true });
  },

  handleKey(e) {
    const L = this.top();
    if (!L) return false;
    const k = e.key;
    if (e.target && e.target.tagName === 'INPUT') {
      if (k === 'Enter') { e.preventDefault(); if (L.onEnter) L.onEnter(); }
      return true;
    }
    if (k === 'PageDown' || k === 'PageUp') {
      const all = [...L.el.querySelectorAll('.qa, .scroll, .b-text, .menu')];
      const sc = all.find(el => el.scrollHeight > el.clientHeight + 1) || all[0];
      if (sc) { e.preventDefault(); sc.scrollBy(0, (k === 'PageDown' ? 1 : -1) * sc.clientHeight * 0.8); }
      return true;
    }
    const nav = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1, w: -1, a: -1, s: 1, d: 1, W: -1, A: -1, S: 1, D: 1 }[k];
    if (nav) {
      e.preventDefault();
      if (L.onNav) { L.onNav(nav); return true; }
      const f = this.focusables(L);
      if (!f.length) return true;
      let i = f.indexOf(document.activeElement);
      i = i < 0 ? 0 : (i + nav + f.length) % f.length;
      f[i].focus();
      return true;
    }
    const isA = k === 'z' || k === 'Z' || k === 'Enter' || k === ' ';
    const isB = k === 'x' || k === 'X' || k === 'Escape' || k === 'Backspace';
    if (isA) {
      e.preventDefault();
      if (e.repeat) return true;
      if (L.onA) { L.onA(); return true; }
      const a = document.activeElement;
      if (a && L.el.contains(a) && a.tagName === 'BUTTON') a.click();
      else this.focusFirst(L);
      return true;
    }
    if (isB) { e.preventDefault(); if (!e.repeat && L.onB) L.onB(); return true; }
    return true; // swallow everything else while a layer is open
  },

  /* ---------- Dialogue ---------- */
  dialogHtml(speaker, text, extra = '') {
    return `<div class="dock">${extra}<div class="box dialog${speaker ? ' has-speaker' : ''}">` +
      (speaker ? `<div class="speaker">${esc(speaker)}</div>` : '') + `<div class="dtext">${text}</div></div></div>`;
  },

  /** Pick the largest font step at which `text` fits the standard 3-line box (the box grows only if even the smallest step overflows). */
  fitDialog(box, text) {
    const txt = box.querySelector('.dtext'), keep = txt.textContent;
    const base = parseFloat(getComputedStyle(box).minHeight) || 0;
    box.classList.remove('fit1', 'fit2', 'fit3');
    txt.textContent = text;
    for (const step of ['fit1', 'fit2', 'fit3']) {
      if (box.offsetHeight <= base + 1) break;
      box.classList.remove('fit1', 'fit2', 'fit3'); box.classList.add(step);
    }
    txt.textContent = keep;
  },

  /** Shrink an element's font in half-unit steps (down to minU GBA pixels) until its text no longer overflows. */
  shrinkToFit(el, maxU, minU) {
    const u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u')) || 1;
    let s = maxU;
    el.style.fontSize = '';
    while (el.scrollHeight > el.clientHeight + 1 && s > minU) { s -= 0.5; el.style.fontSize = (s * u) + 'px'; }
  },

  say(lines, speaker) {
    if (!Array.isArray(lines)) lines = [lines];
    return new Promise(res => {
      const L = {};
      L.el = this.make(this.dialogHtml(speaker, '').replace('<div class="dtext"></div>', '<div class="dtext"></div><div class="more">▼</div>'));
      const box = L.el.querySelector('.dialog'), txt = L.el.querySelector('.dtext'), more = L.el.querySelector('.more');
      let i = 0, shown = 0, full = '', timer = null;
      const show = () => {
        full = lines[i]; shown = 0; more.style.visibility = 'hidden';
        this.fitDialog(box, full);
        box.style.height = ''; txt.textContent = full; box.style.height = box.offsetHeight + 'px'; txt.textContent = ''; // no jump while typing
        clearInterval(timer);
        timer = setInterval(() => {
          shown += 2; txt.textContent = full.slice(0, shown);
          if (shown >= full.length) { clearInterval(timer); timer = null; more.style.visibility = 'visible'; }
        }, 22);
      };
      const adv = () => {
        if (timer) { clearInterval(timer); timer = null; txt.textContent = full; more.style.visibility = 'visible'; return; }
        i++;
        if (i >= lines.length) { this.remove(L); res(); } else show();
      };
      L.onA = adv;
      L.el.querySelector('.dialog').addEventListener('click', adv);
      this.push(L);
      show();
    });
  },

  /** Question in the dialogue box + a choice menu. Resolves with the chosen value. */
  ask(text, options, speaker) {
    return new Promise(res => {
      const L = {};
      L.el = this.make(this.dialogHtml(speaker, esc(text), '<div class="box menu"></div>'));
      const menu = L.el.querySelector('.menu');
      options.forEach(o => {
        const b = document.createElement('button');
        b.className = 'opt'; b.textContent = o.label;
        b.onclick = () => { this.remove(L); res(o.value); };
        menu.appendChild(b);
      });
      this.push(L);
      this.fitDialog(L.el.querySelector('.dialog'), text);
    });
  },

  /** Full-screen multiple-choice question with an optional document, then feedback. Resolves true/false. */
  quiz({ title, html, question, options, answer, explain }) {
    return new Promise(res => {
      const L = {};
      L.el = this.make(`<div class="box panel quiz"><h2>${esc(title)}</h2><div class="scroll">${html || ''}</div><div class="qa"><div class="q">${esc(question)}</div><div class="opts"></div></div></div>`);
      const panel = L.el.querySelector('.panel'), qa = L.el.querySelector('.qa'), opts = L.el.querySelector('.opts');
      const choose = o => {
        const ok = o.value === answer;
        const right = options.find(x => x.value === answer);
        qa.innerHTML =
          `<div class="q">${esc(question)}</div>` +
          `<div class="feedback ${ok ? 'ok' : 'bad'}"><b>${ok ? '✔ ' + esc(t('ui.correct')) : '✘ ' + esc(t('ui.incorrect'))}</b> ` +
          (ok ? esc(right.label) : esc(t('ui.youChose', { choice: o.label })) + ' <b>' + esc(t('ui.answerWas', { answer: right.label })) + '</b>') +
          (explain ? `<div class="explain">${esc(explain)}</div>` : '') + `</div>`;
        qa.scrollTop = 0;
        // Continue lives outside the scrolling area so it is always on screen.
        panel.insertAdjacentHTML('beforeend', `<div class="actions"><button class="opt cont">${esc(t('ui.continue'))} ▶</button></div>`);
        const c = panel.querySelector('.cont');
        c.onclick = () => { this.remove(L); res(ok); };
        c.focus({ preventScroll: true });
      };
      options.forEach(o => {
        const b = document.createElement('button');
        b.className = 'opt'; b.textContent = o.label; b.onclick = () => choose(o);
        opts.appendChild(b);
      });
      this.push(L);
    });
  },

  /** Read-only panel with a Continue/Close button. */
  info({ title, html, button }) {
    return new Promise(res => {
      const L = {};
      L.el = this.make(`<div class="box panel"><h2>${esc(title)}</h2><div class="scroll">${html}</div><div class="actions"><button class="opt cont">${esc(button || t('ui.continue'))} ▶</button></div></div>`);
      const sc = L.el.querySelector('.scroll');
      const close = () => { this.remove(L); res(); };
      L.el.querySelector('.cont').onclick = close;
      L.onB = close;
      L.onNav = d => sc.scrollBy(0, d * 40);
      this.push(L);
    });
  },

  /** Small selectable list (menus). Resolves with value, or null on Back. */
  list(title, items, wide) {
    return new Promise(res => {
      const L = {};
      L.el = this.make(`<div class="box list ${wide ? 'wide' : ''}"><div class="lt">${esc(title)}</div></div>`);
      const box = L.el.querySelector('.list');
      items.forEach(it => {
        const b = document.createElement('button');
        b.className = 'opt';
        b.innerHTML = esc(it.label) + (it.sub ? ` <span class="sub">${esc(it.sub)}</span>` : '');
        b.onclick = () => { this.remove(L); res(it.value); };
        box.appendChild(b);
      });
      L.onB = () => { this.remove(L); res(null); };
      this.push(L);
    });
  },

  /* ---------- Case files & codebook ---------- */
  async files(onlyCase) {
    while (true) {
      const items = [];
      CASES.workCases.forEach(cid => {
        if (onlyCase && cid !== onlyCase) return;
        (Game.state.docs[cid] || []).forEach(did => items.push({ label: t(`docs.${did}.title`), sub: Content.patient(cid), value: did }));
      });
      if (!items.length) { await this.say(t('ui.empty')); return; }
      items.push({ label: t('ui.back'), value: null });
      const pick = await this.list(t('menu.files'), items, true);
      if (!pick) return;
      await this.info({ title: t(`docs.${pick}.title`), html: Content.docHtml(pick), button: t('ui.back') });
    }
  },

  async codebook() {
    const secs = t('codebook.sections');
    while (true) {
      const items = secs.map((s, i) => ({ label: s.title, value: String(i) }));
      items.push({ label: t('ui.back'), value: null });
      const pick = await this.list(t('codebook.title') + ' · ' + t('codebook.note'), items, true);
      if (pick === null) return;
      const s = secs[+pick];
      await this.info({ title: s.title, html: `<div class="doc"><pre>${esc(s.body)}</pre></div>`, button: t('ui.back') });
    }
  },

  /* ---------- Start menu ---------- */
  async menu() {
    while (true) {
      const pick = await this.list(t('menu.title'), [
        { label: t('menu.objective'), value: 'objective' },
        { label: t('menu.chapters'), value: 'chapters' },
        { label: t('menu.files'), value: 'files' },
        { label: t('menu.codebook'), value: 'codebook' },
        { label: t('menu.progress'), value: 'progress' },
        { label: t('menu.controls'), value: 'controls' },
        { label: t('menu.close'), value: null }
      ]);
      if (!pick) return;
      if (pick === 'objective') await this.say(t('objective.' + Game.state.stage));
      if (pick === 'chapters' && await Chapters.menu(true)) return; // a chapter was (re)started
      if (pick === 'files') await this.files();
      if (pick === 'codebook') await this.codebook();
      if (pick === 'progress') await this.info({ title: t('progress.title'), html: Game.progressHtml(), button: t('ui.back') });
      if (pick === 'controls') await this.say(t(Touch.enabled ? 'controlsTouch' : 'controls'));
    }
  },

  /* ---------- Banners & transitions ---------- */
  banner(text) {
    if (this._banner) this._banner.remove();
    const el = this.make(esc(text), 'box banner');
    this.root.appendChild(el);
    this._banner = el;
    setTimeout(() => el.remove(), 2200);
  },
  objective(text) {
    if (this._obj) this._obj.remove();
    const el = this.make(`<b>${esc(t('objective.label'))}:</b> ${esc(text)}`, 'box banner obj');
    this.root.appendChild(el);
    this._obj = el;
    setTimeout(() => el.remove(), 5000);
  },
  fade(on) {
    this.fadeEl.style.opacity = on ? 1 : 0;
    return new Promise(r => setTimeout(r, 280));
  },

  /* ---------- Prototype disclaimer, title & name entry ---------- */
  disclaimer() {
    return new Promise(res => {
      const L = {};
      L.el = this.make(`<div class="disclaimer-screen"><div class="box panel disclaimer"><div class="proto">⚠ ${esc(t('meta.prototype'))}</div><p>${esc(t('meta.prototypeSub'))}</p><div class="actions"><button class="opt" data-autofocus>${esc(t('ui.continue'))} ▶</button></div></div></div>`);
      L.el.querySelector('button').onclick = () => { this.remove(L); res(); };
      this.push(L);
    });
  },
  title() {
    return new Promise(res => {
      const L = {};
      L.el = this.make(`<div class="title-screen"><div class="logo">${esc(t('meta.title'))}</div><div class="sub">${esc(t('meta.subtitle'))}</div><button class="opt" data-autofocus>${esc(t('meta.press'))}</button><div class="disc">${esc(t('meta.disclaimer'))}</div></div>`);
      L.el.querySelector('button').onclick = () => { this.remove(L); res(); };
      this.push(L);
    });
  },
  nameEntry() {
    return new Promise(res => {
      const L = {};
      L.el = this.make(`<div class="box panel name-panel"><h2>${esc(t('nameEntry.prompt'))}</h2><input maxlength="12" autocomplete="off" placeholder="${esc(t('nameEntry.placeholder'))}"><div class="actions"><button class="opt ok">${esc(t('nameEntry.ok'))} ▶</button></div></div>`);
      const inp = L.el.querySelector('input');
      const done = () => { const v = inp.value.trim() || t('nameEntry.fallback'); this.remove(L); res(v); };
      L.onEnter = done;
      L.el.querySelector('.ok').onclick = done;
      this.push(L);
      inp.focus();
    });
  }
};
