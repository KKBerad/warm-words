// Warm Words — measuring the temperature of a guess.
//
// A puzzle's web is stored as rings of words; this module flattens it into
// a lookup once, then answers the only question the game ever asks: how
// hot is this word? Ring 1 is hottest, ring 5 coldest, and a word missing
// from the lookup is ring 0 — FREEZING, outside the web entirely.

import { heatForRing } from "./config.js";

/** Build a Map from word to ring number for one puzzle. */
export function buildWebIndex(puzzle) {
  const index = new Map();
  for (const [ring, words] of Object.entries(puzzle.web)) {
    for (const word of words) index.set(word, Number(ring));
  }
  return index;
}

/**
 * Judge one cleaned-up guess against a puzzle.
 * Returns { word, ring, heat, isTarget } — ring 0 means not in the web.
 */
export function judgeGuess(puzzle, webIndex, rawWord) {
  const word = rawWord.toLowerCase();
  const isTarget = word === puzzle.target;
  const ring = isTarget ? 1 : webIndex.get(word) ?? 0;
  return { word, ring, heat: heatForRing(ring), isTarget };
}

/** Sort judged guesses hottest first, keeping ties in the order played. */
export function sortByHeat(guesses) {
  return guesses
    .map((guess, order) => ({ guess, order }))
    .sort((a, b) => a.guess.ring - b.guess.ring || a.order - b.order)
    .map(({ guess }) => guess);
}

/** The hottest ring among a list of guesses, or 0 when there are none. */
export function bestRing(guesses) {
  if (guesses.length === 0) return 0;
  return Math.min(...guesses.map((guess) => guess.ring));
}
