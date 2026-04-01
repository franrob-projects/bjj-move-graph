export interface Position {
  id: string
  name: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  dominant: 'top' | 'bottom' | 'neutral'
}

export const POSITIONS: Position[] = [
  {
    id: 'standing',
    name: 'Standing',
    description: 'Both athletes on their feet. The match always begins here. Takedowns and guard pulls are initiated from this position.',
    difficulty: 'beginner',
    dominant: 'neutral',
  },
  {
    id: 'closed-guard',
    name: 'Closed Guard',
    description: 'Bottom player locks ankles behind the top player\'s back. One of the most common positions in BJJ — rich with submission and sweep options.',
    difficulty: 'beginner',
    dominant: 'bottom',
  },
  {
    id: 'open-guard',
    name: 'Open Guard',
    description: 'Bottom player keeps guard without locking ankles. Flexible and dynamic — many guard variants originate here.',
    difficulty: 'intermediate',
    dominant: 'bottom',
  },
  {
    id: 'half-guard',
    name: 'Half Guard',
    description: 'Bottom player traps one of the top player\'s legs between their own. A versatile transitional position with both offensive and defensive options.',
    difficulty: 'intermediate',
    dominant: 'neutral',
  },
  {
    id: 'butterfly-guard',
    name: 'Butterfly Guard',
    description: 'Both of the bottom player\'s feet are hooked inside the top player\'s thighs. Excellent for sweeps and upper-body attacks.',
    difficulty: 'intermediate',
    dominant: 'bottom',
  },
  {
    id: 'de-la-riva',
    name: 'De La Riva Guard',
    description: 'Bottom player wraps one leg around the outside of the opponent\'s lead leg with a hook. Foundation of modern open guard — leads to back takes and leg locks.',
    difficulty: 'advanced',
    dominant: 'bottom',
  },
  {
    id: 'ashi-garami',
    name: 'Ashi Garami (Leg Entanglement)',
    description: 'A leg entanglement system controlling one or both of the opponent\'s legs. The entry point for virtually all modern leg lock attacks.',
    difficulty: 'advanced',
    dominant: 'neutral',
  },
  {
    id: 'mount',
    name: 'Mount',
    description: 'Top player straddles the opponent with both knees on the mat. A highly dominant position — from here the top player has access to a wide range of submissions.',
    difficulty: 'beginner',
    dominant: 'top',
  },
  {
    id: 'back-control',
    name: 'Back Control',
    description: 'Attacker is behind the opponent with both hooks (feet) inserted. Widely considered the most dominant position in grappling — the rear naked choke is available immediately.',
    difficulty: 'intermediate',
    dominant: 'top',
  },
  {
    id: 'side-control',
    name: 'Side Control',
    description: 'Top player lies perpendicular across the opponent\'s chest. A stable dominant position from which the top player can work toward mount, back, or submissions.',
    difficulty: 'beginner',
    dominant: 'top',
  },
  {
    id: 'knee-on-belly',
    name: 'Knee on Belly',
    description: 'Top player places one knee on the opponent\'s abdomen while posting the other foot. Creates pressure and forces reactions — useful as a transitional position.',
    difficulty: 'intermediate',
    dominant: 'top',
  },
  {
    id: 'north-south',
    name: 'North-South',
    description: 'Top player\'s head points toward the opponent\'s legs. Good for transitions to back control and for certain chokes.',
    difficulty: 'intermediate',
    dominant: 'top',
  },
  {
    id: 'turtle',
    name: 'Turtle',
    description: 'Bottom player is on all fours, protecting their neck and hips. A defensive posture — the top player works to take the back or attack with chokes.',
    difficulty: 'beginner',
    dominant: 'top',
  },
]
