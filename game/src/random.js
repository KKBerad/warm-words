// Warm Words — a tiny seeded random number generator.
//
// The decorations (drifting embers behind the board, the confetti burst on
// a win) draw their positions from this generator with a fixed seed, so
// the page composes itself the same way on every load and every machine.

export function mulberry32(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random float in [min, max) drawn from the given generator. */
export function between(next, min, max) {
  return min + next() * (max - min);
}

/** Pick a whole number of ember motes with varied size, drift and delay. */
export function makeEmbers(count, seed) {
  const next = mulberry32(seed);
  const embers = [];
  for (let i = 0; i < count; i += 1) {
    embers.push({
      left: between(next, 2, 98),
      size: between(next, 3, 8),
      drift: between(next, -40, 40),
      duration: between(next, 9, 18),
      delay: between(next, -18, 0),
      opacity: between(next, 0.25, 0.7),
    });
  }
  return embers;
}

/** Confetti pieces for the win screen: position, colour, spin and fall. */
export function makeConfetti(count, seed, colors) {
  const next = mulberry32(seed);
  const pieces = [];
  for (let i = 0; i < count; i += 1) {
    pieces.push({
      left: between(next, 0, 100),
      delay: between(next, 0, 0.6),
      duration: between(next, 2.2, 3.6),
      rotation: between(next, 0, 360),
      color: colors[Math.floor(next() * colors.length)],
    });
  }
  return pieces;
}
