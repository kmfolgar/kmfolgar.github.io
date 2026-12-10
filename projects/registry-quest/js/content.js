/* Helpers that join language-neutral data with the active language pack. */
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const Content = {
  /** Label for option value v of question qid in case caseId. */
  label(caseId, qid, v) {
    const opt = tRaw('opt.' + qid);
    if (typeof opt === 'string') return fmt(opt, { v });
    if (opt && opt[v] !== undefined) return opt[v];
    return codeLabel(v); // codes, dates, etc.
  },
  explain(caseId, qid) { return tRaw(`cases.${caseId}.explain.${qid}`) || ''; },
  patient(caseId) { return t(`cases.${caseId}.name`); },
  options(caseId, q) { return shuffle(q.options.map(v => ({ value: v, label: this.label(caseId, q.id, v) }))); },

  docHtml(id) {
    const d = t('docs.' + id);
    return `<div class="doc"><div class="doc-title">${esc(d.title)}</div><pre>${esc(d.body)}</pre></div>`;
  },
  cardHtml(id) {
    const c = t(`cases.${id}.cf`);
    const f = t('cf.fields');
    const rows = ['source', 'patient', 'age', 'residence', 'finding']
      .map(k => `<tr><th>${esc(f[k])}</th><td>${esc(c[k])}</td></tr>`).join('');
    return `<div class="doc card"><table class="kv">${rows}</table></div>`;
  }
};
