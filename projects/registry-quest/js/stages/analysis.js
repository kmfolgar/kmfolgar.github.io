/* Stage 6: Analysis (Registry workstation). Pick a chart, read it, compute a rate, interpret a trend. */
const Charts = {
  /** Horizontal bar chart (categories). data: [{label, value}] */
  hbar(data, title) {
    const rowH = 10, labelW = 92, chartW = 104, W = labelW + chartW + 16, H = data.length * rowH + 6;
    const max = Math.max(...data.map(d => d.value), 1);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">`;
    data.forEach((d, i) => {
      const y = 3 + i * rowH, bw = d.value / max * chartW;
      s += `<text x="${labelW - 3}" y="${y + 7}" text-anchor="end">${esc(d.label)}</text>`;
      if (d.value) s += `<rect x="${labelW}" y="${y + 1.5}" width="${bw.toFixed(1)}" height="${rowH - 3}" rx="1" fill="#3a97a0"/>`;
      s += `<text x="${labelW + bw + 3}" y="${y + 7}">${d.value}</text>`;
    });
    return s + `<line x1="${labelW}" y1="2" x2="${labelW}" y2="${H - 2}" stroke="#2a2230" stroke-width=".5"/></svg>`;
  },
  /** Vertical bar chart (e.g. years). */
  vbar(data, title) {
    const W = 212, H = 96, padL = 16, padB = 12, padT = 8, n = data.length;
    const max = Math.max(...data.map(d => d.value), 1);
    const slot = (W - padL - 6) / n, bw = slot * 0.6, plotH = H - padB - padT;
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">`;
    s += `<line x1="${padL}" y1="${H - padB}" x2="${W - 4}" y2="${H - padB}" stroke="#2a2230" stroke-width=".5"/>`;
    data.forEach((d, i) => {
      const h = d.value / max * plotH, x = padL + i * slot + (slot - bw) / 2, y = H - padB - h;
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="#3a97a0"/>`;
      s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="middle">${d.value}</text>`;
      s += `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 3}" text-anchor="middle" class="ct">${esc(d.label)}</text>`;
    });
    return s + '</svg>';
  }
};

const Analysis = {
  async run() {
    await UI.say(t('an.intro'));
    const groups = Object.keys(REGISTRY.byGroup);
    const opt = (key, values) => { const labels = t(key); return values.map(v => ({ value: v, label: labels[v] })); };

    // Q1: choose a chart type for the frequency table
    const rows = groups.map(g => `<tr><td>${esc(t('iccc.' + g))}</td><td>${REGISTRY.byGroup[g]}</td></tr>`).join('');
    const table = `<table class="tbl"><tr><th>${esc(t('an.group'))}</th><th>${esc(t('an.cases'))}</th></tr>${rows}<tr class="tot"><td>${esc(t('an.total'))}</td><td>${REGISTRY.total}</td></tr></table>`;
    let ok = await UI.quiz({
      title: t('an.tableTitle'), html: table, question: t('an.q1.question'),
      options: shuffle(opt('an.q1.options', ['bar', 'line', 'pie', 'scatter'])), answer: 'bar', explain: t('an.q1.explain')
    });
    Game.addScore('analysis', ok);

    // Q2: read the bar chart
    const chart1 = Charts.hbar(groups.map(g => ({ label: t('iccc.' + g), value: REGISTRY.byGroup[g] })), t('an.chart1Title'));
    ok = await UI.quiz({
      title: t('an.chart1Title'), html: `<div class="chart-wrap">${chart1}</div>`, question: t('an.q2.question'),
      options: shuffle(['I', 'III', 'II', 'VIII'].map(v => ({ value: v, label: t('iccc.' + v) }))), answer: 'I', explain: t('an.q2.explain')
    });
    Game.addScore('analysis', ok);

    // Q3: crude incidence rate
    ok = await UI.quiz({
      title: t('an.q3.title'), html: `<div class="doc"><pre>${esc(t('an.q3.data'))}</pre></div>`, question: t('an.q3.question'),
      options: shuffle(opt('an.q3.options', ['188', '940', '18.8', '1880'])), answer: '188', explain: t('an.q3.explain')
    });
    Game.addScore('analysis', ok);

    // Q4: interpret small-number year-to-year variation
    const chart2 = Charts.vbar(REGISTRY.years.map(y => ({ label: String(y), value: REGISTRY.byYear[y] })), t('an.chart2Title'));
    ok = await UI.quiz({
      title: t('an.chart2Title'), html: `<div class="chart-wrap">${chart2}</div>`, question: t('an.q4.question'),
      options: shuffle(opt('an.q4.options', ['noise', 'alarm', 'falling', 'error'])), answer: 'noise', explain: t('an.q4.explain')
    });
    Game.addScore('analysis', ok);

    await UI.say(t('an.done'));
    await Game.setStage('present');
  }
};
