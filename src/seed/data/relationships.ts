// ── AVAILABLE_FROM ───────────────────────────────────────────────────────────
// Which techniques are available from which positions.
// setup_frequency: how often this technique is attempted from this position (1–100)

export const AVAILABLE_FROM: Array<{
  positionId: string
  techniqueId: string
  setup_frequency: number
}> = [
  // Standing
  { positionId: 'standing', techniqueId: 'guard-pull',            setup_frequency: 80 },
  { positionId: 'standing', techniqueId: 'double-leg-takedown',   setup_frequency: 72 },
  { positionId: 'standing', techniqueId: 'single-leg-takedown',   setup_frequency: 68 },
  { positionId: 'standing', techniqueId: 'hip-throw',             setup_frequency: 45 },
  { positionId: 'standing', techniqueId: 'ankle-pick',            setup_frequency: 40 },
  { positionId: 'standing', techniqueId: 'guillotine-choke',      setup_frequency: 35 },
  { positionId: 'standing', techniqueId: 'loop-choke',            setup_frequency: 22 },

  // Closed Guard
  { positionId: 'closed-guard', techniqueId: 'triangle-choke',    setup_frequency: 75 },
  { positionId: 'closed-guard', techniqueId: 'armbar',            setup_frequency: 70 },
  { positionId: 'closed-guard', techniqueId: 'guillotine-choke',  setup_frequency: 55 },
  { positionId: 'closed-guard', techniqueId: 'kimura',            setup_frequency: 60 },
  { positionId: 'closed-guard', techniqueId: 'omoplata',          setup_frequency: 45 },
  { positionId: 'closed-guard', techniqueId: 'scissor-sweep',     setup_frequency: 60 },
  { positionId: 'closed-guard', techniqueId: 'hip-bump-sweep',    setup_frequency: 55 },
  { positionId: 'closed-guard', techniqueId: 'flower-sweep',      setup_frequency: 45 },
  { positionId: 'closed-guard', techniqueId: 'cross-collar-choke',setup_frequency: 35 },

  // Open Guard
  { positionId: 'open-guard',   techniqueId: 'triangle-choke',    setup_frequency: 50 },
  { positionId: 'open-guard',   techniqueId: 'armbar',            setup_frequency: 45 },
  { positionId: 'open-guard',   techniqueId: 'omoplata',          setup_frequency: 40 },
  { positionId: 'open-guard',   techniqueId: 'x-guard-sweep',     setup_frequency: 50 },
  { positionId: 'open-guard',   techniqueId: 'torreando-pass',    setup_frequency: 65 },
  { positionId: 'open-guard',   techniqueId: 'ankle-lock',        setup_frequency: 40 },
  { positionId: 'open-guard',   techniqueId: 'knee-slice-pass',   setup_frequency: 60 },

  // Half Guard
  { positionId: 'half-guard',   techniqueId: 'kimura',            setup_frequency: 55 },
  { positionId: 'half-guard',   techniqueId: 'darce-choke',       setup_frequency: 45 },
  { positionId: 'half-guard',   techniqueId: 'headquarters-pass', setup_frequency: 55 },
  { positionId: 'half-guard',   techniqueId: 'double-under-pass', setup_frequency: 50 },
  { positionId: 'half-guard',   techniqueId: 'knee-slice-pass',   setup_frequency: 65 },
  { positionId: 'half-guard',   techniqueId: 'guillotine-choke',  setup_frequency: 40 },

  // Butterfly Guard
  { positionId: 'butterfly-guard', techniqueId: 'butterfly-sweep', setup_frequency: 65 },
  { positionId: 'butterfly-guard', techniqueId: 'guillotine-choke',setup_frequency: 50 },
  { positionId: 'butterfly-guard', techniqueId: 'kimura',          setup_frequency: 45 },
  { positionId: 'butterfly-guard', techniqueId: 'armbar',          setup_frequency: 35 },

  // De La Riva
  { positionId: 'de-la-riva', techniqueId: 'de-la-riva-sweep',    setup_frequency: 55 },
  { positionId: 'de-la-riva', techniqueId: 'berimbolo',           setup_frequency: 35 },
  { positionId: 'de-la-riva', techniqueId: 'leg-drag-pass',       setup_frequency: 50 },
  { positionId: 'de-la-riva', techniqueId: 'ankle-lock',          setup_frequency: 30 },

  // Ashi Garami
  { positionId: 'ashi-garami', techniqueId: 'heel-hook',          setup_frequency: 52 },
  { positionId: 'ashi-garami', techniqueId: 'ankle-lock',         setup_frequency: 48 },

  // Mount
  { positionId: 'mount', techniqueId: 'armbar',                   setup_frequency: 75 },
  { positionId: 'mount', techniqueId: 'triangle-choke',           setup_frequency: 40 },
  { positionId: 'mount', techniqueId: 'cross-collar-choke',       setup_frequency: 35 },
  { positionId: 'mount', techniqueId: 'americana',                setup_frequency: 55 },
  { positionId: 'mount', techniqueId: 'ezekiel-choke',            setup_frequency: 25 },
  { positionId: 'mount', techniqueId: 'elbow-knee-escape',        setup_frequency: 70 },
  { positionId: 'mount', techniqueId: 'bridge-and-roll',          setup_frequency: 65 },

  // Back Control
  { positionId: 'back-control', techniqueId: 'rear-naked-choke',  setup_frequency: 92 },
  { positionId: 'back-control', techniqueId: 'bow-and-arrow-choke',setup_frequency: 60 },
  { positionId: 'back-control', techniqueId: 'armbar',            setup_frequency: 25 },

  // Side Control
  { positionId: 'side-control', techniqueId: 'kimura',            setup_frequency: 60 },
  { positionId: 'side-control', techniqueId: 'americana',         setup_frequency: 50 },
  { positionId: 'side-control', techniqueId: 'darce-choke',       setup_frequency: 45 },
  { positionId: 'side-control', techniqueId: 'baseball-bat-choke',setup_frequency: 20 },
  { positionId: 'side-control', techniqueId: 'guard-recovery',    setup_frequency: 60 },

  // Knee on Belly
  { positionId: 'knee-on-belly', techniqueId: 'baseball-bat-choke',setup_frequency: 20 },
  { positionId: 'knee-on-belly', techniqueId: 'armbar',           setup_frequency: 35 },
  { positionId: 'knee-on-belly', techniqueId: 'kimura',           setup_frequency: 40 },

  // North-South
  { positionId: 'north-south', techniqueId: 'kimura',             setup_frequency: 45 },
  { positionId: 'north-south', techniqueId: 'darce-choke',        setup_frequency: 35 },

  // Turtle
  { positionId: 'turtle', techniqueId: 'bow-and-arrow-choke',     setup_frequency: 40 },
  { positionId: 'turtle', techniqueId: 'baseball-bat-choke',      setup_frequency: 20 },
  { positionId: 'turtle', techniqueId: 'loop-choke',              setup_frequency: 22 },
  { positionId: 'turtle', techniqueId: 'turtle-recovery',         setup_frequency: 50 },
]


// ── TRANSITIONS_TO ───────────────────────────────────────────────────────────
// Where a technique lands you if it doesn't finish.
// frequency: how often this technique leads to this position (1–100)

export const TRANSITIONS_TO: Array<{
  techniqueId: string
  positionId: string
  frequency: number
}> = [
  // Takedowns → guard positions
  { techniqueId: 'guard-pull',          positionId: 'closed-guard',   frequency: 85 },
  { techniqueId: 'double-leg-takedown', positionId: 'side-control',   frequency: 70 },
  { techniqueId: 'double-leg-takedown', positionId: 'half-guard',     frequency: 30 },
  { techniqueId: 'single-leg-takedown', positionId: 'side-control',   frequency: 60 },
  { techniqueId: 'single-leg-takedown', positionId: 'ashi-garami',    frequency: 40 },
  { techniqueId: 'hip-throw',           positionId: 'side-control',   frequency: 75 },
  { techniqueId: 'ankle-pick',          positionId: 'side-control',   frequency: 65 },

  // Sweeps → top positions
  { techniqueId: 'butterfly-sweep',     positionId: 'mount',          frequency: 50 },
  { techniqueId: 'butterfly-sweep',     positionId: 'side-control',   frequency: 50 },
  { techniqueId: 'scissor-sweep',       positionId: 'mount',          frequency: 60 },
  { techniqueId: 'hip-bump-sweep',      positionId: 'mount',          frequency: 55 },
  { techniqueId: 'flower-sweep',        positionId: 'mount',          frequency: 65 },
  { techniqueId: 'de-la-riva-sweep',    positionId: 'back-control',   frequency: 45 },
  { techniqueId: 'de-la-riva-sweep',    positionId: 'side-control',   frequency: 55 },
  { techniqueId: 'x-guard-sweep',       positionId: 'side-control',   frequency: 70 },
  { techniqueId: 'berimbolo',           positionId: 'back-control',   frequency: 80 },

  // Passes → side control
  { techniqueId: 'knee-slice-pass',     positionId: 'side-control',   frequency: 80 },
  { techniqueId: 'torreando-pass',      positionId: 'side-control',   frequency: 80 },
  { techniqueId: 'double-under-pass',   positionId: 'side-control',   frequency: 75 },
  { techniqueId: 'over-under-pass',     positionId: 'side-control',   frequency: 75 },
  { techniqueId: 'leg-drag-pass',       positionId: 'side-control',   frequency: 70 },
  { techniqueId: 'headquarters-pass',   positionId: 'side-control',   frequency: 65 },
  { techniqueId: 'headquarters-pass',   positionId: 'mount',          frequency: 35 },

  // Escapes → recovered positions
  { techniqueId: 'elbow-knee-escape',   positionId: 'half-guard',     frequency: 60 },
  { techniqueId: 'elbow-knee-escape',   positionId: 'closed-guard',   frequency: 40 },
  { techniqueId: 'bridge-and-roll',     positionId: 'closed-guard',   frequency: 55 },
  { techniqueId: 'bridge-and-roll',     positionId: 'half-guard',     frequency: 45 },
  { techniqueId: 'guard-recovery',      positionId: 'closed-guard',   frequency: 55 },
  { techniqueId: 'guard-recovery',      positionId: 'open-guard',     frequency: 45 },
  { techniqueId: 'turtle-recovery',     positionId: 'closed-guard',   frequency: 60 },
  { techniqueId: 'turtle-recovery',     positionId: 'half-guard',     frequency: 40 },

  // Submissions attempted → positions if defended
  { techniqueId: 'kimura',             positionId: 'back-control',    frequency: 40 },
  { techniqueId: 'triangle-choke',     positionId: 'back-control',    frequency: 30 },
  { techniqueId: 'omoplata',           positionId: 'north-south',     frequency: 35 },
  { techniqueId: 'darce-choke',        positionId: 'side-control',    frequency: 50 },
]


// ── CHAINS_INTO ──────────────────────────────────────────────────────────────
// One technique sets up or flows into another.
// frequency: how commonly this combination is used (1–100)

export const CHAINS_INTO: Array<{
  fromId: string
  toId: string
  frequency: number
  notes: string
}> = [
  // The classic guard triangle / armbar / omoplata triangle
  { fromId: 'triangle-choke', toId: 'armbar',         frequency: 72, notes: 'If opponent postures to defend triangle, straighten the arm for armbar' },
  { fromId: 'armbar',         toId: 'triangle-choke', frequency: 68, notes: 'If opponent tries to stack to defend armbar, transition back to triangle' },
  { fromId: 'triangle-choke', toId: 'omoplata',       frequency: 60, notes: 'Opponent postures up hard — switch to omoplata using the far arm' },
  { fromId: 'omoplata',       toId: 'triangle-choke', frequency: 50, notes: 'Opponent rolls out of omoplata — catch them in triangle as they scramble' },
  { fromId: 'armbar',         toId: 'omoplata',       frequency: 45, notes: 'Opponent pulls arm free — pivot to omoplata on the remaining arm' },

  // Hip bump → kimura / guillotine
  { fromId: 'hip-bump-sweep', toId: 'kimura',         frequency: 75, notes: 'Opponent posts hand to base — trap it and finish kimura from the sit-up position' },
  { fromId: 'hip-bump-sweep', toId: 'guillotine-choke',frequency: 55, notes: 'Opponent ducks head to stop the sweep — wrap the guillotine from the clinch' },

  // Kimura chains
  { fromId: 'kimura',         toId: 'guillotine-choke',frequency: 50, notes: 'From guard, if they hide the arm, use the grips to pull head into guillotine' },
  { fromId: 'kimura',         toId: 'rear-naked-choke', frequency: 40, notes: 'Kimura used as back-take control — finish with RNC once back secured' },

  // Leg lock chains
  { fromId: 'heel-hook',      toId: 'ankle-lock',      frequency: 58, notes: 'Opponent defends heel hook by straightening leg — ankle is exposed' },
  { fromId: 'ankle-lock',     toId: 'heel-hook',        frequency: 45, notes: 'Opponent turns to escape ankle lock — outside heel hook available on the turn' },
  { fromId: 'single-leg-takedown', toId: 'ankle-lock', frequency: 42, notes: 'Fail to finish single leg — drop to ashi garami and attack the ankle' },

  // Back control attacks
  { fromId: 'rear-naked-choke',    toId: 'bow-and-arrow-choke', frequency: 38, notes: 'Opponent defends RNC by tucking chin — switch grips to bow and arrow (gi)' },
  { fromId: 'bow-and-arrow-choke', toId: 'rear-naked-choke',    frequency: 42, notes: 'Can\'t get collar grip — default back to RNC mechanics' },

  // Guard passing chains
  { fromId: 'torreando-pass',  toId: 'knee-slice-pass',    frequency: 55, notes: 'Torreando disrupts guard — drop knee through as legs are displaced' },
  { fromId: 'knee-slice-pass', toId: 'over-under-pass',    frequency: 48, notes: 'Opponent re-guards — switch to over-under when hips escape' },
  { fromId: 'double-under-pass',toId: 'knee-slice-pass',   frequency: 50, notes: 'Opponent recovers half guard from double-under — transition to knee slice' },

  // De La Riva chains
  { fromId: 'de-la-riva-sweep', toId: 'berimbolo',        frequency: 45, notes: 'DLR sweep creates back exposure — invert into berimbolo for back take' },
  { fromId: 'berimbolo',        toId: 'de-la-riva-sweep', frequency: 40, notes: 'Opponent defends berimbolo — return to DLR sweep as fallback' },

  // Cross collar setup
  { fromId: 'scissor-sweep',   toId: 'cross-collar-choke', frequency: 40, notes: 'Scissor sweep lands mount — immediately attack collar for the choke' },
  { fromId: 'flower-sweep',    toId: 'armbar',              frequency: 55, notes: 'Flower sweep lands mount — straighten arm that was gripping collar' },
]


// ── COUNTERS ─────────────────────────────────────────────────────────────────
// One technique specifically defeats or neutralises another.
// frequency: how often this counter is applied (1–100)

export const COUNTERS: Array<{
  fromId: string
  toId: string
  frequency: number
}> = [
  { fromId: 'elbow-knee-escape', toId: 'americana',          frequency: 65 },
  { fromId: 'elbow-knee-escape', toId: 'cross-collar-choke', frequency: 55 },
  { fromId: 'bridge-and-roll',   toId: 'ezekiel-choke',      frequency: 60 },
  { fromId: 'bridge-and-roll',   toId: 'americana',          frequency: 55 },
  { fromId: 'guard-recovery',    toId: 'kimura',              frequency: 50 },
  { fromId: 'guard-recovery',    toId: 'darce-choke',         frequency: 45 },
  { fromId: 'triangle-choke',   toId: 'double-under-pass',   frequency: 55 },
  { fromId: 'omoplata',         toId: 'torreando-pass',       frequency: 40 },
  { fromId: 'guillotine-choke', toId: 'double-leg-takedown',  frequency: 62 },
  { fromId: 'loop-choke',       toId: 'double-leg-takedown',  frequency: 50 },
  { fromId: 'turtle-recovery',  toId: 'bow-and-arrow-choke',  frequency: 45 },
  { fromId: 'ankle-lock',       toId: 'torreando-pass',       frequency: 38 },
]
