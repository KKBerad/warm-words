// Warm Words — the player's hands: the guess box, the keyboard, buttons.
//
// Typing letters fills the guess box (anything that is not a letter is
// quietly dropped), Enter or the Guess button submits, and the Hint
// button asks for a whisper. This module only cleans and forwards input;
// main.js decides what a guess is worth.

/** Keep just the letters of what was typed, as one lowercase word. */
export function cleanWord(raw) {
  return raw.toLowerCase().replace(/[^a-z]/g, "");
}

/**
 * Wire the guess form and hint button.
 * onGuess(word) receives each submitted, cleaned word.
 * Returns a small handle for focusing and clearing the box.
 */
export function attachGuessInput({ onGuess, onHint }) {
  const form = document.getElementById("guess-form");
  const input = document.getElementById("guess-input");
  const hintButton = document.getElementById("hint-button");

  input.addEventListener("input", () => {
    const cleaned = cleanWord(input.value);
    if (cleaned !== input.value) input.value = cleaned;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const word = cleanWord(input.value);
    if (word.length < 2) return;
    input.value = "";
    onGuess(word);
    input.focus();
  });

  hintButton.addEventListener("click", () => {
    onHint();
    input.focus();
  });

  return {
    focus: () => input.focus(),
    setEnabled: (enabled) => {
      input.disabled = !enabled;
      hintButton.disabled = !enabled;
    },
  };
}

/** Wire a plain click handler by element id (used for menu buttons). */
export function attachButton(id, onClick) {
  document.getElementById(id).addEventListener("click", onClick);
}
