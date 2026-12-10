/* Turn-based "encounter" used for abstraction and coding & staging.
 * The opponent is an incomplete abstract; each question fills (or codes) one field.
 * Wrong answers cost Focus (cosmetic; training never fails) and always show the right answer + rationale. */
const Battle = {
  async run(kind, caseId) {
    const qs = CASES.cases[caseId][kind];
    const patient = Content.patient(caseId);
    const maxFocus = 3;
    let focus = maxFocus, left = qs.length;

    const L = {};
    L.el = UI.make(`
      <div class="battle">
        <div class="b-scene">
          <div class="pad pad-foe"></div><div class="pad pad-me"></div>
          <canvas class="b-foe" width="48" height="48"></canvas>
          <canvas class="b-me" width="16" height="24"></canvas>
          <div class="box b-info b-foe-info">
            <div class="b-name">${esc(patient)}</div>
            <div class="b-row"><span class="b-label">${esc(t('battle.hp.' + kind))}</span><span class="bar"><i></i></span></div>
            <div class="b-count"></div>
          </div>
          <div class="box b-info b-me-info">
            <div class="b-name">${esc(Game.state.name)}</div>
            <div class="b-row"><span class="b-label">${esc(t('battle.focus'))}</span><span class="hearts"></span></div>
          </div>
        </div>
        <div class="box b-bottom">
          <div class="b-text"></div>
          <div class="b-opts"></div>
          <div class="b-tools">
            <button class="opt t-files">${esc(t('ui.evidence'))}</button>
            <button class="opt t-code">${esc(t('ui.codebook'))}</button>
          </div>
        </div>
      </div>`);
    const $ = s => L.el.querySelector(s);
    const textEl = $('.b-text'), optsEl = $('.b-opts'), foe = $('.b-foe');

    const refresh = () => {
      $('.bar i').style.width = (left / qs.length * 100) + '%';
      $('.b-count').textContent = `${left}/${qs.length}`;
      $('.hearts').textContent = '♥'.repeat(focus) + '♡'.repeat(maxFocus - focus);
    };
    const drawFoe = mood => Sprites.monster(foe, kind === 'coding' ? '#7a5aa6' : '#a8743f', mood);
    const hit = () => { foe.classList.remove('hit'); void foe.offsetWidth; foe.classList.add('hit'); };

    const say = msg => new Promise(r => {
      textEl.textContent = msg; textEl.scrollTop = 0;
      optsEl.innerHTML = ''; optsEl.classList.add('one-col');
      const b = document.createElement('button');
      b.className = 'opt'; b.textContent = t('ui.continue') + ' ▶';
      b.onclick = () => r();
      optsEl.appendChild(b);
      UI.shrinkToFit(textEl, 8.5, 7);
      b.focus({ preventScroll: true });
    });
    const ask = q => new Promise(r => {
      textEl.textContent = t(`q.${kind}.${q.id}`);
      optsEl.innerHTML = '';
      const opts = Content.options(caseId, q);
      optsEl.classList.toggle('one-col', opts.some(o => o.label.length > 24));
      opts.forEach(o => {
        const b = document.createElement('button');
        b.className = 'opt'; b.textContent = o.label; b.onclick = () => r(o);
        optsEl.appendChild(b);
      });
      UI.shrinkToFit(textEl, 8.5, 7);
      optsEl.firstChild.focus({ preventScroll: true });
    });

    $('.t-files').onclick = () => UI.files(caseId);
    $('.t-code').onclick = () => UI.codebook();

    UI.push(L);
    refresh();
    drawFoe('angry');
    Sprites.person($('.b-me').getContext('2d'), 0, 6, 'up', 0, LOOKS.player);

    await say(t('battle.appear.' + kind, { patient }));
    for (const q of qs) {
      const o = await ask(q);
      const ok = o.value === q.answer;
      Game.addScore(kind, ok);
      left--; hit(); refresh();
      const right = Content.label(caseId, q.id, q.answer);
      const ex = Content.explain(caseId, q.id);
      if (ok) {
        await say(`✔ ${t('battle.right')} ${right}\n${ex}`);
      } else {
        focus--; refresh();
        await say(`✘ ${t('battle.wrong')} ${t('ui.answerWas', { answer: right })}\n${ex}`);
        if (focus <= 0) { focus = maxFocus; await say(t('battle.tired')); refresh(); }
      }
    }
    drawFoe('happy');
    await say(t('battle.win.' + kind, { patient }));
    UI.remove(L);
  }
};
