/* Minimal i18n.
 * Language packs call I18N.register('xx', {...}). English is always loaded first as the fallback,
 * so a partial translation still works. Use t('dot.path', {vars}) for text and codeLabel(code) for codes. */
const I18N = {
  lang: window.RQ_LANG || 'en',
  fallback: 'en',
  packs: {},
  register(code, obj) { this.packs[code] = deepMerge(this.packs[code] || {}, obj); }
};

function deepMerge(a, b) {
  for (const k in b) {
    const v = b[k];
    if (v && typeof v === 'object' && !Array.isArray(v)) a[k] = deepMerge(a[k] && typeof a[k] === 'object' ? a[k] : {}, v);
    else a[k] = v;
  }
  return a;
}

function lookupKey(pack, key) {
  return key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), pack);
}

/** Raw value (string, array or object) with English fallback; undefined if missing. */
function tRaw(key) {
  let v = lookupKey(I18N.packs[I18N.lang] || {}, key);
  if (v === undefined && I18N.lang !== I18N.fallback) v = lookupKey(I18N.packs[I18N.fallback] || {}, key);
  return v;
}

function fmt(s, vars) {
  return s.replace(/\{(\w+)\}/g, (m, k) => {
    if (vars && vars[k] != null) return vars[k];
    if (k === 'name' && typeof Game !== 'undefined') return Game.state.name;
    return m;
  });
}

/** Translated text. Strings and arrays of strings get {var} substitution ({name} = player name). */
function t(key, vars) {
  const v = tRaw(key);
  if (v === undefined) { console.warn('[i18n] missing key:', key); return key; }
  if (typeof v === 'string') return fmt(v, vars);
  if (Array.isArray(v)) return v.map(x => (typeof x === 'string' ? fmt(x, vars) : x));
  return v;
}

/** Label for a classification code (ICD-O-3, ICCC-3...). Codes contain dots, so they live in a flat dict. */
function codeLabel(code) {
  const c = tRaw('codes');
  return (c && c[code]) || code;
}
