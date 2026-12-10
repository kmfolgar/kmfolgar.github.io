/* Stage 3: Medical records (Health Records Office). Request only the documents you need. */
const Records = {
  async run() {
    const sp = t('speakers.pell');
    await UI.say(t('pell.start'), sp);
    for (const id of CASES.workCases) {
      const r = CASES.cases[id].records;
      const all = shuffle(r.required.concat(r.distractors));
      const picked = await this.pick(id, all);
      let missed = false;
      const items = all.map(doc => {
        const need = r.required.includes(doc), sel = picked.has(doc), ok = need === sel;
        Game.addScore('records', ok);
        if (need && !sel) missed = true;
        return `<li class="${ok ? 'ok' : 'bad'}">${ok ? '✔' : '✘'} <b>${esc(t(`docs.${doc}.title`))}</b> (${esc(sel ? t('rec.requested') : t('rec.notRequested'))})<br>${esc(t(`docs.${doc}.why`))}</li>`;
      });
      r.required.forEach(doc => Game.addDoc(id, doc));
      await UI.info({
        title: t('rec.reviewTitle', { patient: Content.patient(id) }),
        html: `<ul class="review">${items.join('')}</ul>` + (missed ? `<p class="hint">${esc(t('speakers.pell'))}: ${esc(t('pell.missed'))}</p>` : '')
      });
    }
    const sc = Game.state.score.records;
    await UI.say(t('pell.done', { correct: sc.correct, total: sc.total }), sp);
    await Game.setStage('abstraction');
  },

  pick(caseId, docs) {
    return new Promise(res => {
      const sel = new Set();
      const L = {};
      L.el = UI.make(`<div class="box panel"><h2>${esc(t('rec.title', { patient: Content.patient(caseId) }))}</h2><div class="hint">${esc(t('rec.instruction'))}</div><div class="scroll"></div><div class="actions"><button class="opt submit">${esc(t('rec.submit'))} ▶</button></div></div>`);
      const list = L.el.querySelector('.scroll');
      docs.forEach(id => {
        const b = document.createElement('button');
        b.className = 'opt';
        const render = () => { b.textContent = (sel.has(id) ? '☑ ' : '☐ ') + t(`docs.${id}.title`); };
        render();
        b.onclick = () => { sel.has(id) ? sel.delete(id) : sel.add(id); render(); };
        list.appendChild(b);
      });
      L.el.querySelector('.submit').onclick = () => { UI.remove(L); res(sel); };
      UI.push(L);
    });
  }
};
