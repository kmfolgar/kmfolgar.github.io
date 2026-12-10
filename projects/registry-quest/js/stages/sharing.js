/* Stage 8: Data sharing. After the Director's presentation, Kevin from IARC asks to include
 * the registry dataset in the International Incidence of Childhood Cancer, Volume 4 (IICC-4). */
const Sharing = {
  START: { x: 14, y: 12 }, // Kevin walks up the south road...
  STEPS: 4,                // ...and stops at (14,8), just below the Town Hall door step

  /** Cutscene: called when the player walks out of Town Hall during the 'share' stage. */
  async arrive() {
    const ow = Maps.get('overworld');
    if (ow.npcs.some(n => n.id === 'kevin')) return; // already here (player postponed)
    const kevin = { id: 'kevin', x: this.START.x, y: this.START.y, dir: 'up', look: LOOKS.kevin };
    ow.npcs.push(kevin);
    await UI.say(t('kevin.call'), t('speakers.kevin'));
    await World.walkNpc(kevin, 'up', this.STEPS);
    World.player.dir = 'down';
    await this.run();
  },

  async run() {
    const sp = t('speakers.kevin');
    if (!Game.state.flags.kevinMet) { await UI.say(t('kevin.intro'), sp); Game.state.flags.kevinMet = true; }
    else await UI.say(t('kevin.again'), sp);

    const yes = await UI.ask(t('kevin.ask'), [{ value: 'yes', label: t('kevin.yes') }, { value: 'no', label: t('kevin.no') }], sp);
    if (yes !== 'yes') { await UI.say(t('kevin.later'), sp); return; }

    await UI.say(t('kevin.accepted'), sp);
    await Presentation.series('kevin', SHARE_QS, 'share', sp);
    await UI.say(t('kevin.end'), sp);
    await Game.setStage('done'); // ends the Data use chapter (final report card)
  }
};
