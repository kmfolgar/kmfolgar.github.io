/* Stage 1: Case finding (Children's Hospital). Decide reportability for each lead. */
const CaseFinding = {
  async run() {
    const sp = t('speakers.imani');
    await UI.say(t('imani.start'), sp);
    const list = CASES.candidates;
    const verdicts = ['reportable', 'age', 'behavior', 'residence'];
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      const ok = await UI.quiz({
        title: t('cf.title', { n: i + 1, total: list.length }),
        html: Content.cardHtml(c.id),
        question: t('cf.question'),
        options: verdicts.map(v => ({ value: v, label: t('cf.verdict.' + v) })),
        answer: c.verdict,
        explain: Content.explain(c.id, 'cf')
      });
      Game.addScore('casefinding', ok);
    }
    const sc = Game.state.score.casefinding;
    await UI.say(t('imani.done', { correct: sc.correct, total: sc.total }), sp);
    await Game.setStage('diagnosis');
  }
};
