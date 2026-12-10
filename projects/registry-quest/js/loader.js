/* Loads the language pack and game scripts in order (works from file:// — no modules, no build step).
 * Choose a language with ?lang=es (expects lang/es/*.js). Missing keys fall back to English. */
(function () {
  var params = new URLSearchParams(location.search);
  var lang = (params.get('lang') || 'en').replace(/[^a-z-]/gi, '');
  window.RQ_LANG = lang;

  var LANG_FILES = ['strings.js', 'cases.js', 'codebook.js', 'quality.js'];
  var files = ['js/i18n.js'];
  // English is always loaded as the fallback pack.
  LANG_FILES.forEach(function (f) { files.push('lang/en/' + f); });
  if (lang !== 'en') LANG_FILES.forEach(function (f) { files.push('lang/' + lang + '/' + f); });

  files = files.concat([
    'js/data/cases.js',
    'js/data/registry.js',
    'js/data/quality.js',
    'js/content.js',
    'js/input.js',
    'js/touch.js',
    'js/sprites.js',
    'js/maps.js',
    'js/ui.js',
    'js/world.js',
    'js/battle.js',
    'js/stages/casefinding.js',
    'js/stages/diagnosis.js',
    'js/stages/records.js',
    'js/stages/quality.js',
    'js/stages/analysis.js',
    'js/stages/presentation.js',
    'js/stages/sharing.js',
    'js/chapters.js',
    'js/game.js',
    'js/main.js'
  ]);

  files.forEach(function (src) {
    var s = document.createElement('script');
    s.src = src;
    s.async = false; // preserve execution order
    document.body.appendChild(s);
  });
})();
