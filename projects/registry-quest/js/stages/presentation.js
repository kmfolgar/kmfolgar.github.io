/* Stage 7: Present results to the Director (Town Hall), then the report card. */
const Presentation = {
  async run() {
    const sp = t('speakers.director');
    await UI.say(t('director.start'), sp);
    await this.series('director', DIRECTOR_QS, 'present', sp);
    await UI.say(t('director.end'), sp);
    await Game.setStage('share'); // Kevin from IARC appears when the player leaves Town Hall
  },

  /** Ask a series of dialogue questions. Text keys: <prefix>.<qid>.text / options / right / wrong */
  async series(prefix, qs, scoreKey, sp) {
    for (const q of qs) {
      const labels = t(`${prefix}.${q.id}.options`);
      const v = await UI.ask(t(`${prefix}.${q.id}.text`), shuffle(q.options.map(o => ({ value: o, label: labels[o] }))), sp);
      const ok = v === q.answer;
      Game.addScore(scoreKey, ok);
      await UI.say((ok ? '✔ ' : '✘ ') + t(`${prefix}.${q.id}.${ok ? 'right' : 'wrong'}`), sp);
    }
  },

  async reportCard() {
    const pick = await new Promise(res => {
      const L = {};
      L.el = UI.make(`<div class="box panel"><h2>${esc(t('end.title'))}</h2><div class="scroll">${Game.reportHtml()}</div><div class="actions"><button class="opt again">${esc(t('chapters.menu'))}</button><button class="opt explore" data-autofocus>${esc(t('end.explore'))} ▶</button></div></div>`);
      L.el.querySelector('.again').onclick = () => { UI.remove(L); res('menu'); };
      L.el.querySelector('.explore').onclick = () => { UI.remove(L); res(null); };
      L.onB = () => { UI.remove(L); res(null); };
      UI.push(L);
    });
    if (pick === 'menu') await Chapters.menu(true);
  }
};
