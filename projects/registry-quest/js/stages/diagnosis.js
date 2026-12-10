/* Stage 2: Diagnosis (Pathology Lab). Confirm the diagnosis and the basis of diagnosis. */
const Diagnosis = {
  async run() {
    const sp = t('speakers.okafor');
    await UI.say(t('okafor.start'), sp);
    for (const id of CASES.workCases) {
      const c = CASES.cases[id];
      for (const q of c.diagnosis) {
        const ok = await UI.quiz({
          title: t('dx.title', { patient: Content.patient(id) }),
          html: Content.docHtml(c.dxDoc),
          question: t(`q.diagnosis.${q.id}`),
          options: Content.options(id, q),
          answer: q.answer,
          explain: Content.explain(id, q.id)
        });
        Game.addScore('diagnosis', ok);
      }
    }
    const sc = Game.state.score.diagnosis;
    await UI.say(t('okafor.done', { correct: sc.correct, total: sc.total }), sp);
    await Game.setStage('records');
  }
};
