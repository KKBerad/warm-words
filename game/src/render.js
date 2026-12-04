// Warm Words — everything the player sees, drawn here.
//
// main.js owns the game state; this module turns a state into the page:
// the three screens (how to play, the guessing board, the end of a word),
// the guess rows sorted hottest first, and the thermometer that tracks
// the hottest guess so far. No game rules live here — only drawing.

import { HEAT_SCALE, MAX_GUESSES } from "./config.js";
import { bestRing, sortByHeat } from "./heat.js";
import { makeConfetti, makeEmbers } from "./random.js";

const el = (id) => document.getElementById(id);

const SCREENS = ["screen-howto", "screen-game", "screen-end"];

/** Show exactly one of the three screens. */
export function showScreen(id) {
  for (const screen of SCREENS) el(screen).hidden = screen !== id;
}

/** Scatter the fixed-seed ember motes that drift behind the board. */
export function renderEmbers() {
  const layer = el("embers");
  layer.textContent = "";
  for (const ember of makeEmbers(26, 20261203)) {
    const mote = document.createElement("span");
    mote.className = "ember";
    mote.style.left = `${ember.left}%`;
    mote.style.width = `${ember.size}px`;
    mote.style.height = `${ember.size}px`;
    mote.style.opacity = String(ember.opacity);
    mote.style.setProperty("--drift", `${ember.drift}px`);
    mote.style.animationDuration = `${ember.duration}s`;
    mote.style.animationDelay = `${ember.delay}s`;
    layer.appendChild(mote);
  }
}

/** The header line: which word of the set, and the running total. */
export function renderStats(state) {
  el("stat-word").textContent = `Word ${state.puzzleIndex + 1} of ${state.puzzleCount}`;
  el("stat-score").textContent = `Score ${state.totalScore}`;
}

/** The puzzle header: category, hidden letter tiles, guesses and points. */
export function renderPuzzleHead(state) {
  el("category-name").textContent = state.puzzle.category;
  const tiles = el("letter-tiles");
  tiles.textContent = "";
  for (const _letter of state.puzzle.target) {
    const tile = document.createElement("span");
    tile.className = "tile";
    tile.textContent = "?";
    tiles.appendChild(tile);
  }
  const used = state.guesses.length;
  el("guesses-left").textContent = `${MAX_GUESSES - used} guesses left`;
  el("puzzle-points").textContent = `${state.puzzlePoints} points on this word`;
}

/** One guess row: the word, its temperature chip and the heat's own line. */
function guessRow(guess, isNewest) {
  const row = document.createElement("li");
  row.className = "guess-row";
  if (isNewest) row.classList.add("guess-row-new");
  row.style.setProperty("--heat", guess.heat.color);
  row.style.setProperty("--glow", guess.heat.glow);

  const word = document.createElement("span");
  word.className = "guess-word";
  word.textContent = guess.word.toUpperCase();

  const chip = document.createElement("span");
  chip.className = "guess-chip";
  chip.textContent = guess.heat.name;

  const line = document.createElement("span");
  line.className = "guess-line";
  line.textContent = guess.heat.line;

  row.append(word, chip, line);
  return row;
}

/** The guess list, hottest first, plus the thermometer's marker. */
export function renderGuesses(state) {
  const list = el("guess-list");
  list.textContent = "";
  const sorted = sortByHeat(state.guesses);
  const newest = state.guesses[state.guesses.length - 1];
  for (const guess of sorted) list.appendChild(guessRow(guess, guess === newest));

  const best = bestRing(state.guesses);
  const marker = el("thermo-marker");
  if (best === 0) {
    marker.hidden = true;
  } else {
    marker.hidden = false;
    const heat = HEAT_SCALE.find((h) => h.ring === best);
    marker.style.bottom = `${8 + (5 - best) * 21}%`;
    marker.style.setProperty("--heat", heat.color);
    el("thermo-label").textContent = heat.name;
  }
}

/** The one-line message under the board (feedback that is not a guess). */
export function renderMessage(text, kind = "info") {
  const message = el("message");
  message.textContent = text;
  message.dataset.kind = kind;
}

/** The hint whisper line: a hot word from the web, once a hint is bought. */
export function renderWhisper(text) {
  const whisper = el("whisper");
  whisper.textContent = text;
  whisper.hidden = text === "";
}

/** Fill and show the end-of-word screen for a win or a loss. */
export function renderEnd(state, outcome) {
  const { puzzle } = state;
  el("end-kicker").textContent = outcome.won ? "You found the word" : "The word was";
  el("end-word").textContent = puzzle.target.toUpperCase();
  el("end-title").textContent = outcome.won
    ? `Found in ${state.guesses.length} ${state.guesses.length === 1 ? "guess" : "guesses"}!`
    : "Out of guesses this time.";
  el("end-points").textContent = outcome.won
    ? `This word earned ${outcome.earned} points. Total score: ${state.totalScore}.`
    : `No points for this word. Total score: ${state.totalScore}.`;
  el("end-fact").textContent = puzzle.fact;
  el("next-button").textContent = state.puzzleIndex + 1 < state.puzzleCount ? "Next word" : "Finish the set";

  const confettiLayer = el("confetti");
  confettiLayer.textContent = "";
  if (outcome.won) {
    const colors = HEAT_SCALE.slice(0, 4).map((heat) => heat.color);
    for (const piece of makeConfetti(42, 977 + state.puzzleIndex, colors)) {
      const bit = document.createElement("span");
      bit.className = "confetti-bit";
      bit.style.left = `${piece.left}%`;
      bit.style.background = piece.color;
      bit.style.animationDelay = `${piece.delay}s`;
      bit.style.animationDuration = `${piece.duration}s`;
      bit.style.setProperty("--spin", `${piece.rotation}deg`);
      confettiLayer.appendChild(bit);
    }
  }
}
