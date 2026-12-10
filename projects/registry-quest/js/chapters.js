/* Chapters: short playable blocks that sit between course lectures (ChildGICR topics).
 * Each chapter can start on its own; results (score + time) are saved locally on this device. */
const CHAPTERS = [
  { id: 'intro', minutes: 5, stages: [], startStage: 'intro', endStage: 'casefinding',
    start: { map: 'registry', x: 3, y: 5, dir: 'up' }, autoIntro: true },
  { id: 'collection', minutes: 15, stages: ['casefinding', 'diagnosis', 'records'], startStage: 'casefinding', endStage: 'abstraction',
    start: { map: 'overworld', x: 5, y: 7, dir: 'down' } },
  { id: 'coding', minutes: 20, stages: ['abstraction', 'coding'], startStage: 'abstraction', endStage: 'quality',
    start: { map: 'registry', x: 10, y: 3, dir: 'up' }, preloadDocs: true },
  { id: 'quality', minutes: 10, stages: ['quality'], startStage: 'quality', endStage: 'analysis',
    start: { map: 'registry', x: 10, y: 3, dir: 'up' }, preloadDocs: true },
  { id: 'analysis', minutes: 6, stages: ['analysis'], startStage: 'analysis', endStage: 'present',
    start: { map: 'registry', x: 10, y: 3, dir: 'up' }, preloadDocs: true },
  { id: 'datause', minutes: 8, stages: ['present', 'share'], startStage: 'present', endStage: 'done',
    start: { map: 'townhall', x: 6, y: 4, dir: 'up' }, preloadDocs: true }
];

/* Local save (this browser only, nothing is sent anywhere). */
const Save = {
  KEY: 'registryQuest.v1',
  data: { name: '', chapters: {} },
  load() {
    try {
      const d = JSON.parse(localStorage.getItem(this.KEY));
      if (d && typeof d === 'object') this.data = { name: d.name || '', chapters: d.chapters || {} };
    } catch (e) { /* storage unavailable: play without saving */ }
  },
  write() { try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ } },
  clearAll() { this.data = { name: '', chapters: {} }; this.write(); }
};

function fmtTime(secs) { return t('chapters.time', { m: Math.floor(secs / 60), s: secs % 60 }); }

const Chapters = {
  current: null,     // chapter being played (null = free exploration)
  startedAt: 0,

  index(ch) { return CHAPTERS.indexOf(ch); },
  nextPlayable(i) { for (let j = i + 1; j < CHAPTERS.length; j++) if (!CHAPTERS[j].comingSoon) return j; return -1; },
  ofStage(stage) { return CHAPTERS.find(c => c.stages.includes(stage)); },
  label(i) { return `${i + 1}. ${t('chapters.' + CHAPTERS[i].id + '.title')}`; },

  /** Chapter select. Returns true if a chapter was started. cancellable=false at game start. */
  async menu(cancellable) {
    while (true) {
      const items = CHAPTERS.map((ch, i) => {
        const res = Save.data.chapters[ch.id];
        let sub;
        if (ch.comingSoon) sub = t('chapters.soon');
        else if (res) sub = '✔ ' + this.scoreText(res.score) + ' · ' + fmtTime(res.seconds);
        else sub = t('chapters.minutes', { n: ch.minutes });
        return { label: this.label(i), sub, value: ch.comingSoon ? 'soon' : String(i) };
      });
      items.push({ label: t('chapters.reset'), value: 'reset' });
      items.push({ label: cancellable ? t('ui.back') : t('chapters.toTitle'), value: null });
      const v = await UI.list(t('chapters.title'), items, true);
      if (v === null) return false; // in-game: close the menu; at start: back to the title screen
      if (v === 'soon') { await UI.say(t('chapters.soonMsg')); continue; }
      if (v === 'reset') {
        const ok = await UI.ask(t('chapters.resetAsk'), [{ value: 'no', label: t('chapters.no') }, { value: 'yes', label: t('chapters.yes') }]);
        if (ok !== 'yes') continue;
        Save.clearAll(); Game.state.score = {}; Game.state.name = '';
        await UI.say(t('chapters.resetDone'));
        if (!cancellable) return false;          // start-up loop shows the title, then asks for a name
        await Game.titleFlow();                  // opened in-game: restart from the title screen
        return true;
      }
      await this.start(+v);
      return true;
    }
  },

  /** Set up the world and state for chapter i, show its title card, then hand control to the player. */
  async start(i) {
    const ch = CHAPTERS[i];
    await UI.fade(true);
    const s = Game.state;
    s.stage = ch.startStage;
    s.flags = {};
    ch.stages.forEach(st => delete s.score[st]);
    s.docs = {};
    if (ch.preloadDocs) CASES.workCases.forEach(id => CASES.cases[id].records.required.forEach(d => Game.addDoc(id, d)));
    const ow = Maps.get('overworld');
    ow.npcs = ow.npcs.filter(n => n.id !== 'kevin');
    World.load(ch.start.map, ch.start.x, ch.start.y, ch.start.dir, true);
    await UI.fade(false);
    await this.card(i);
    this.current = ch;
    this.startedAt = performance.now();
    UI.banner(t('places.' + World.map.place));
    if (ch.autoIntro) await Story.intro();
    else UI.objective(t('objective.' + ch.startStage));
  },

  /** Called by Game.setStage when the current chapter's end stage is reached. */
  async complete(ch) {
    const i = this.index(ch);
    const seconds = Math.round((performance.now() - this.startedAt) / 1000);
    const score = {};
    ch.stages.forEach(st => { if (Game.state.score[st]) score[st] = Object.assign({}, Game.state.score[st]); });
    Save.data.chapters[ch.id] = { score, seconds, date: new Date().toISOString().slice(0, 10) };
    Save.write();
    this.current = null;

    const next = this.nextPlayable(i);
    const choice = await this.doneScreen(i, score, seconds, next);
    if (choice === 'next') return this.start(next);
    if (choice === 'menu') return this.menu(false);
    // Keep exploring: continue straight into the next chapter's content, still timed and saved.
    if (next >= 0 && CHAPTERS[next].startStage === Game.state.stage) { this.current = CHAPTERS[next]; this.startedAt = performance.now(); }
    UI.objective(t('objective.' + Game.state.stage));
  },

  scoreText(score) {
    const tot = Object.values(score || {}).reduce((a, x) => ({ c: a.c + x.correct, n: a.n + x.total }), { c: 0, n: 0 });
    return tot.n ? `${tot.c}/${tot.n}` : t('chapters.noScoreShort');
  },

  card(i) {
    const ch = CHAPTERS[i];
    return new Promise(res => {
      const L = {};
      L.el = UI.make(`<div class="box panel chapter-card">
        <div class="ch-num">${esc(t('chapters.chapter', { n: i + 1 }))}</div>
        <h2>${esc(t('chapters.' + ch.id + '.title'))}</h2>
        <div class="scroll"><p>${esc(t('chapters.' + ch.id + '.desc'))}</p><p class="hint">${esc(t('chapters.minutes', { n: ch.minutes }))}</p></div>
        <div class="actions"><button class="opt" data-autofocus>${esc(t('chapters.start'))} ▶</button></div></div>`);
      L.el.querySelector('button').onclick = () => { UI.remove(L); res(); };
      UI.push(L);
    });
  },

  doneScreen(i, score, seconds, next) {
    const ch = CHAPTERS[i];
    const rows = ch.stages.map(st => {
      const sc = score[st];
      return `<tr><td>${esc(t('progress.stages.' + st))}</td><td>${sc ? `${sc.correct} / ${sc.total}` : '—'}</td></tr>`;
    }).join('');
    const table = ch.stages.length
      ? `<table class="tbl"><tr><th>${esc(t('progress.stage'))}</th><th>${esc(t('progress.score'))}</th></tr>${rows}<tr class="tot"><td>${esc(t('chapters.timeLabel'))}</td><td>${esc(fmtTime(seconds))}</td></tr></table>`
      : `<p>${esc(t('chapters.noScore'))} ${esc(t('chapters.timeLabel'))}: ${esc(fmtTime(seconds))}</p>`;
    const lectureCh = CHAPTERS[i + 1];
    const course = lectureCh
      ? `<p class="course-note">${esc(t('chapters.returnCourse', { lecture: t('chapters.' + lectureCh.id + '.lecture') }))}</p>`
      : `<p class="course-note">${esc(t('chapters.allDone'))}</p>${Game.reportHtml()}`;
    return new Promise(res => {
      const L = {};
      const btn = (v, label, auto) => `<button class="opt" data-v="${v}" ${auto ? 'data-autofocus' : ''}>${esc(label)}</button>`;
      L.el = UI.make(`<div class="box panel">
        <h2>${esc(t('chapters.complete', { title: t('chapters.' + ch.id + '.title') }))}</h2>
        <div class="scroll">${table}${course}</div>
        <div class="actions">${btn('menu', t('chapters.menu'))}${btn('explore', t('chapters.explore'), next < 0)}${next >= 0 ? btn('next', t('chapters.next') + ' ▶', true) : ''}</div></div>`);
      L.el.querySelectorAll('button[data-v]').forEach(b => { b.onclick = () => { UI.remove(L); res(b.dataset.v); }; });
      UI.push(L);
    });
  }
};
