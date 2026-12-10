/* Game state, quest progression and the story script (who says what, when). */
const STAGES = ['intro', 'casefinding', 'diagnosis', 'records', 'abstraction', 'coding', 'quality', 'analysis', 'present', 'share', 'done'];
const SCORED = ['casefinding', 'diagnosis', 'records', 'abstraction', 'coding', 'quality', 'analysis', 'present', 'share'];

const Game = {
  state: { name: '', stage: 'intro', score: {}, docs: {}, flags: {} },
  busy: 0,

  before(stage) { return STAGES.indexOf(this.state.stage) < STAGES.indexOf(stage); },
  /** Advance the story. If this ends the current chapter, shows the chapter-complete screen (await it). */
  setStage(s) {
    this.state.stage = s;
    const ch = Chapters.current;
    if (ch && s === ch.endStage) return Chapters.complete(ch);
    UI.objective(t('objective.' + s));
    return Promise.resolve();
  },
  addScore(stage, ok) {
    const sc = this.state.score[stage] || (this.state.score[stage] = { correct: 0, total: 0 });
    sc.total++; if (ok) sc.correct++;
  },
  addDoc(caseId, docId) {
    const a = this.state.docs[caseId] || (this.state.docs[caseId] = []);
    if (!a.includes(docId)) a.push(docId);
  },
  /** Scores from this session, falling back to results saved from earlier chapter plays. */
  allScores() {
    const out = {};
    SCORED.forEach(st => {
      const ch = Chapters.ofStage(st);
      const saved = ch && Save.data.chapters[ch.id] && Save.data.chapters[ch.id].score[st];
      if (this.state.score[st]) out[st] = this.state.score[st];
      else if (saved) out[st] = saved;
    });
    return out;
  },
  totals() {
    const all = this.allScores();
    return Object.values(all).reduce((acc, sc) => ({ correct: acc.correct + sc.correct, total: acc.total + sc.total }), { correct: 0, total: 0 });
  },
  reportHtml() {
    const { correct, total } = this.totals();
    const pct = total ? Math.round(correct / total * 100) : 0;
    const rank = pct >= 90 ? 'gold' : pct >= 75 ? 'senior' : pct >= 50 ? 'trainee' : 'junior';
    return this.progressHtml() +
      `<div class="rank">${esc(t('end.rank'))}: ${esc(t('end.ranks.' + rank))}</div>` +
      `<p class="hint" style="text-align:center">${esc(t('end.thanks'))}</p>` +
      `<div class="ack"><b>${esc(t('meta.ackTitle'))}</b><br>${esc(t('meta.ack'))}</div>`;
  },
  progressHtml() {
    const all = this.allScores();
    const rows = SCORED.map(k => {
      const sc = all[k];
      return `<tr><td>${esc(t('progress.stages.' + k))}</td><td>${sc ? `${sc.correct} / ${sc.total}` : esc(t('progress.notStarted'))}</td></tr>`;
    }).join('');
    const tot = this.totals();
    const pct = tot.total ? ` (${Math.round(tot.correct / tot.total * 100)}%)` : '';
    return `<table class="tbl"><tr><th>${esc(t('progress.stage'))}</th><th>${esc(t('progress.score'))}</th></tr>${rows}` +
      `<tr class="tot"><td>${esc(t('end.overall'))}</td><td>${tot.correct} / ${tot.total}${pct}</td></tr></table>`;
  },

  /** Run a scripted sequence; the world is frozen while it runs. */
  async run(fn) {
    this.busy++;
    Input.clear();
    try { return await fn(); }
    catch (e) { console.error(e); }
    finally { this.busy--; Input.clear(); }
  },

  start() {
    Save.load();
    World.load('overworld', 14, 12, 'down', true);
    this.run(async () => {
      await UI.disclaimer();
      await this.titleFlow();
    });
  },

  /** Title screen -> name (if none saved) -> chapter menu. Back from the chapter menu returns to the title. */
  async titleFlow() {
    World.load('overworld', 14, 12, 'down', true);
    Chapters.current = null;
    while (true) {
      await UI.title();
      if (!Save.data.name) { Save.data.name = await UI.nameEntry(); Save.write(); }
      this.state.name = Save.data.name;
      if (await Chapters.menu(false)) return;
    }
  }
};

const Story = {
  async intro() {
    const sp = t('speakers.rosa');
    await UI.say(t('rosa.intro'), sp);
    await UI.say(t('rosa.codebook'));
    await UI.say(t('rosa.menuHint'), sp);
    await UI.say(t('rosa.go'), sp);
    return Game.setStage('casefinding');
  },

  async talk(id) {
    const s = Game.state.stage, sp = t('speakers.' + id);
    switch (id) {
      case 'rosa':
        if (s === 'intro') return this.intro();
        if (s === 'quality') return Quality.run();
        return UI.say(t('rosa.hint.' + s), sp);
      case 'imani':
        if (s === 'casefinding') return CaseFinding.run();
        return UI.say(t(Game.before('casefinding') ? 'imani.early' : 'imani.after'), sp);
      case 'okafor':
        if (s === 'diagnosis') return Diagnosis.run();
        return UI.say(t(Game.before('diagnosis') ? 'okafor.wait' : 'okafor.after'), sp);
      case 'pell':
        if (s === 'records') return Records.run();
        return UI.say(t(Game.before('records') ? 'pell.wait' : 'pell.after'), sp);
      case 'director':
        if (s === 'present') return Presentation.run();
        if (s === 'share') return UI.say(t('director.share'), sp);
        if (s === 'done') { await UI.say(t('director.after'), sp); return Presentation.reportCard(); }
        return UI.say(t('director.wait'), sp);
      case 'kevin':
        if (s === 'share') return Sharing.run();
        await UI.say(t('kevin.after'), sp);
        return Presentation.reportCard();
      default:
        return UI.say(t('npc.' + id), sp);
    }
  },

  /** Hook after walking out of a building. */
  async onLeave(buildingId) {
    if (buildingId === 'townhall' && Game.state.stage === 'share') await Sharing.arrive();
  },

  async interact(id) {
    if (id === 'pc') return this.workstation();
    if (id.startsWith('sign_')) return UI.say(t('signs.' + id.slice(5)));
    return UI.say(t('flavor.' + id));
  },

  async workstation() {
    const s = Game.state.stage;
    if (Game.before('abstraction')) return UI.say(t('pc.notyet'));
    if (s === 'abstraction') {
      await UI.say(t('pc.abstraction'));
      for (const id of CASES.workCases) await Battle.run('abstraction', id);
      await UI.say(t('pc.abstractionDone'));
      return Game.setStage('coding');
    }
    if (s === 'coding') {
      await UI.say(t('pc.coding'));
      for (const id of CASES.workCases) await Battle.run('coding', id);
      await UI.say(t('pc.codingDone'));
      return Game.setStage('quality');
    }
    if (s === 'quality') return Quality.run();
    if (s === 'analysis') return Analysis.run();
    return UI.say(t('pc.after'));
  }
};
