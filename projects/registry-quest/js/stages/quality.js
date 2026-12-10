/* Chapter 4: Data quality (Registry). Edit checks, duplicates, then registry-level quality indicators. */
const Quality = {
  async run() {
    const sp = t('speakers.rosa');
    await UI.say(t('quality.intro'), sp);

    // Part A: edit checks
    const checkOpts = QUALITY.checkOptions.map(v => ({ value: v, label: t('quality.a.options.' + v) }));
    for (let i = 0; i < QUALITY.checks.length; i++) {
      const c = QUALITY.checks[i];
      const ok = await UI.quiz({
        title: t('quality.a.title', { n: i + 1, total: QUALITY.checks.length }),
        html: this.recordHtml(c.rec),
        question: t('quality.a.question'),
        options: checkOpts, // same fixed list every time, like a real edit-check category
        answer: c.answer,
        explain: t('quality.a.explain.' + c.id)
      });
      Game.addScore('quality', ok);
    }

    // Part B: duplicates
    await UI.say(t('quality.b.intro'), sp);
    const dupOpts = QUALITY.dupOptions.map(v => ({ value: v, label: t('quality.b.options.' + v) }));
    for (let i = 0; i < QUALITY.dups.length; i++) {
      const d = QUALITY.dups[i];
      const ok = await UI.quiz({
        title: t('quality.b.title', { n: i + 1, total: QUALITY.dups.length }),
        html: this.pairHtml(d),
        question: t('quality.b.question'),
        options: dupOpts,
        answer: d.answer,
        explain: t('quality.b.explain.' + d.id)
      });
      Game.addScore('quality', ok);
    }

    // Part C: quality indicators
    await UI.say(t('quality.c.intro'), sp);
    const table = this.indicatorHtml();
    for (const q of QUALITY.qi) {
      const labels = t(`quality.c.${q.id}.options`);
      const ok = await UI.quiz({
        title: t('quality.c.title'),
        html: table,
        question: t(`quality.c.${q.id}.question`),
        options: shuffle(q.options.map(v => ({ value: v, label: labels[v] }))),
        answer: q.answer,
        explain: t(`quality.c.${q.id}.explain`)
      });
      Game.addScore('quality', ok);
    }

    const sc = Game.state.score.quality;
    await UI.say(t('quality.done', { correct: sc.correct, total: sc.total }), sp);
    await Game.setStage('analysis');
  },

  recordHtml(r) {
    const f = t('quality.fields');
    const rows = [
      ['id', r.id], ['sex', t('opt.sex.' + r.sex)], ['dob', r.dob], ['inc', r.inc], ['age', r.age || '—'],
      ['topo', codeLabel(r.topo)], ['morph', codeLabel(r.morph)], ['basis', t('opt.basis.' + r.basis)]
    ];
    return `<div class="doc card"><table class="kv">${rows.map(([k, v]) => `<tr><th>${esc(f[k])}</th><td>${esc(v)}</td></tr>`).join('')}</table></div>`;
  },

  pairHtml(d) {
    const f = t('quality.fields');
    const val = (r, k) => k === 'sex' ? t('opt.sex.' + r.sex)
      : (k === 'topo' || k === 'morph') ? codeLabel(r[k])
      : k === 'source' ? t('quality.b.source.' + r.source) : r[k];
    const rows = ['name', 'sex', 'dob', 'address', 'inc', 'topo', 'morph', 'source'].map(k => {
      const a = val(d.a, k), b = val(d.b, k), cls = a !== b ? ' class="diff"' : '';
      return `<tr><th>${esc(f[k])}</th><td${cls}>${esc(a)}</td><td${cls}>${esc(b)}</td></tr>`;
    }).join('');
    return `<div class="doc card"><table class="kv pair"><tr><th></th><th>${esc(t('quality.b.rec', { n: 1 }))}</th><th>${esc(t('quality.b.rec', { n: 2 }))}</th></tr>${rows}</table></div>`;
  },

  indicatorHtml() {
    const W = QUALITY.indicators.willowmere, S = QUALITY.indicators.stonebridge, y = QUALITY.years;
    const pct = (n, d) => Math.round(n / d * 100) + '%';
    const rate = r => Math.round(r.cases / (r.pop * y) * 1e6);
    const num = n => n.toLocaleString('en-US');
    const rows = [
      ['cases', W.cases, S.cases], ['pop', num(W.pop), num(S.pop)], ['rate', rate(W), rate(S)],
      ['mv', pct(W.mv, W.cases), pct(S.mv, S.cases)], ['dco', pct(W.dco, W.cases), pct(S.dco, S.cases)],
      ['sources', W.sources, S.sources]
    ];
    const c = t('quality.c.cols');
    return `<table class="tbl"><tr><th>${esc(c.indicator)}</th><th>${esc(c.willowmere)}</th><th>${esc(c.stonebridge)}</th></tr>` +
      rows.map(([k, a, b]) => `<tr><td>${esc(t('quality.c.rows.' + k))}</td><td>${a}</td><td>${b}</td></tr>`).join('') + '</table>';
  }
};
