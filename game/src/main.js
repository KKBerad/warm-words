// Warm Words — the game itself: state, scoring and the flow of a round.
//
// A round is one secret word. The player guesses words; each guess that
// lives in the secret word's web is rated by temperature and costs points
// and one of the twelve guesses, while a word outside the web is FREEZING
// and costs nothing. Finding the word banks the points left on it plus a
// bonus for every unused guess. Six words make a set.

import {
  GUESS_COST,
  HINT_COST,
  MAX_GUESSES,
  MAX_HINTS,
  START_POINTS,
  WIN_BONUS_PER_UNUSED_GUESS,
} from "./config.js";
import { buildWebIndex, judgeGuess } from "./heat.js";
import { PUZZLES } from "./puzzles.js";
import { playClick, playHeat, playLose, playWin } from "./audio.js";
import {
  renderEmbers,
  renderEnd,
  renderGuesses,
  renderMessage,
  renderPuzzleHead,
  renderStats,
  renderWhisper,
  showScreen,
} from "./render.js";
import { attachButton, attachGuessInput } from "./input.js";

const state = {
  puzzleIndex: 0,
  puzzleCount: PUZZLES.length,
  puzzle: PUZZLES[0],
  webIndex: buildWebIndex(PUZZLES[0]),
  guesses: [],
  tried: new Set(),
  hintsUsed: 0,
  puzzlePoints: START_POINTS,
  totalScore: 0,
  over: false,
  finishedSet: false,
};

let guessInput = null;

function updateHintButton() {
  const button = document.getElementById("hint-button");
  const left = MAX_HINTS - state.hintsUsed;
  button.textContent = left > 0 ? `Hint · a hot word (−${HINT_COST}) · ${left} left` : "No hints left";
}

function startPuzzle(index) {
  state.puzzleIndex = index;
  state.puzzle = PUZZLES[index];
  state.webIndex = buildWebIndex(state.puzzle);
  state.guesses = [];
  state.tried = new Set();
  state.hintsUsed = 0;
  state.puzzlePoints = START_POINTS;
  state.over = false;
  state.finishedSet = false;
  renderStats(state);
  renderPuzzleHead(state);
  renderGuesses(state);
  renderWhisper("");
  renderMessage("Type any word and press Enter. How warm is it?");
  updateHintButton();
  guessInput.setEnabled(true);
  showScreen("screen-game");
  guessInput.focus();
}

function endPuzzle(won) {
  state.over = true;
  guessInput.setEnabled(false);
  const unused = MAX_GUESSES - state.guesses.length;
  const earned = won ? state.puzzlePoints + unused * WIN_BONUS_PER_UNUSED_GUESS : 0;
  if (won) state.totalScore += earned;
  renderStats(state);
  window.setTimeout(() => {
    renderEnd(state, { won, earned });
    showScreen("screen-end");
  }, won ? 1100 : 700);
}

function handleGuess(word) {
  if (state.over) return;
  if (state.tried.has(word)) {
    renderMessage(`You already tried ${word.toUpperCase()} — no charge.`, "repeat");
    return;
  }
  state.tried.add(word);

  const judged = judgeGuess(state.puzzle, state.webIndex, word);
  if (judged.isTarget) {
    state.guesses.push(judged);
    state.puzzlePoints = Math.max(0, state.puzzlePoints - GUESS_COST);
    renderGuesses(state);
    renderPuzzleHead(state);
    renderMessage(`${word.toUpperCase()} — that is the word!`, "win");
    playWin();
    endPuzzle(true);
    return;
  }
  if (judged.ring === 0) {
    renderMessage(`${word.toUpperCase()} is FREEZING — not in this word's web. It costs no guess.`, "freezing");
    playHeat(0);
    return;
  }

  state.guesses.push(judged);
  state.puzzlePoints = Math.max(0, state.puzzlePoints - GUESS_COST);
  renderGuesses(state);
  renderPuzzleHead(state);
  renderMessage(`${word.toUpperCase()} is ${judged.heat.name}.`, `ring-${judged.ring}`);
  playHeat(judged.ring);

  if (state.guesses.length >= MAX_GUESSES) {
    playLose();
    endPuzzle(false);
  }
}

function handleHint() {
  if (state.over) return;
  if (state.hintsUsed >= MAX_HINTS) {
    renderMessage("No whispers left for this word — trust your warmest guesses.", "info");
    return;
  }
  state.hintsUsed += 1;
  state.puzzlePoints = Math.max(0, state.puzzlePoints - HINT_COST);
  renderPuzzleHead(state);
  renderWhisper(
    `The web whispers: ${state.puzzle.whisper.toUpperCase()} is in the hot rings — the secret word lives near it.`,
  );
  updateHintButton();
  playClick();
}

function finishSet() {
  state.finishedSet = true;
  document.getElementById("end-kicker").textContent = "Set complete";
  document.getElementById("end-word").textContent = `${state.totalScore} POINTS`;
  document.getElementById("end-title").textContent = "You played all six secret words.";
  document.getElementById("end-points").textContent = "Every web was hand-built, so a hot guess always meant something.";
  document.getElementById("end-fact").textContent = "Thanks for playing Warm Words — the set reshuffles its secrets never; your memory is the high score.";
  document.getElementById("next-button").textContent = "Play the set again";
  showScreen("screen-end");
}

function handleNext() {
  playClick();
  if (state.finishedSet) {
    state.totalScore = 0;
    startPuzzle(0);
    return;
  }
  if (state.puzzleIndex + 1 < PUZZLES.length) startPuzzle(state.puzzleIndex + 1);
  else finishSet();
}

renderEmbers();
guessInput = attachGuessInput({ onGuess: handleGuess, onHint: handleHint });
attachButton("play-button", () => {
  playClick();
  state.totalScore = 0;
  startPuzzle(0);
});
attachButton("next-button", handleNext);
showScreen("screen-howto");
