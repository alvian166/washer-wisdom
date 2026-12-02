// The funniest thing my washing machine would say.
//
// One short first-person line in the machine's voice, written to
// /output/entry.txt exactly as the judge reads it: no trailing newline,
// plain ASCII, every byte deliberate (an exact tie on win rate goes to the
// smaller text).
//
// The joke: the machine beeps the moment it finishes, the owner ignores it
// for hours, the wet laundry ferments in the drum — and then the owner has
// the nerve to say the machine smells musty. Blame, reversed. It could only
// be said by a washing machine: the beep, the drum, the forgotten wet load
// and the musty smell are its whole world.

import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "I beeped four hours ago. Your wet shirts are still sitting in my drum, fermenting, and somehow I'm the one who 'smells musty.'";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE);
