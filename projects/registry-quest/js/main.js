/* Boot: fit the 240x160 screen to the window, then run the main loop. */
(function () {
  function fit() {
    // While the phone keyboard is open (typing a name) the window shrinks; keep the current size.
    if (Touch.enabled && document.activeElement && document.activeElement.tagName === 'INPUT') return;
    const W = window.innerWidth, H = window.innerHeight, r = Touch.reserve(W, H);
    const s = Math.min((W - r.w) / 240, (H - r.h) / 160);
    const u = s >= 3 ? Math.floor(s) : Math.max(1, s);
    document.documentElement.style.setProperty('--u', u + 'px');
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 150));
  Touch.init();
  fit();

  document.documentElement.lang = I18N.lang;
  document.title = t('meta.title');
  UI.init();
  Input.init();
  World.init(document.getElementById('screen'));

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!Game.busy && !UI.top()) World.update(dt);
    World.render(now / 1000);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  Game.start();
})();
