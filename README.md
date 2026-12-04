# Warm Words

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/KKBerad/warm-words/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/KKBerad/warm-words/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Guess the secret word by the temperature of your guesses.**

Warm Words is a small, complete word game for the browser. Each of its six
secret words hides inside a hand-built *web* of related words, arranged in
five rings of closeness. You guess any word you like; the game rates it
against the web —

- **SCORCHING** — a near-neighbour of the secret word
- **HOT** — very close
- **WARM** — the same neighbourhood
- **COOL** — a faint link
- **COLD** — barely related
- **FREEZING** — not in the web at all… and *free*: a freezing guess never
  uses up one of your guesses, so bold probing costs nothing

You always know the secret word's category and how many letters it has.
You have 12 web guesses and 1,000 points per word: each web guess costs
60 points, a hint that whispers a hot word costs 150, and finding the word
banks what is left plus 40 points per unused guess. Six words make a set,
and the score carries across the set.

## Play it

The game is static files under `game/` with no build step and no network
needs. Serve the folder with any static server and open `index.html`:

```
node serve.ts        # then open http://localhost:8137/
```

Controls: type letters on the keyboard, Enter to guess; the mouse works
for the buttons. Sounds are synthesized live with WebAudio — there are no
audio files.

## How it is built

- `game/index.html` — the page, its three screens (how to play, the
  guessing board, the end of a word) and all styling
- `game/src/puzzles.js` — the six secret words and their hand-built webs
- `game/src/heat.js` — judging a guess against a web
- `game/src/config.js` — the scoring numbers and the temperature scale
- `game/src/render.js` — drawing the board, guess rows and thermometer
- `game/src/input.js` — the guess box, keyboard and buttons
- `game/src/audio.js` — synthesized sound effects
- `game/src/random.js` — the seeded generator behind embers and confetti
- `game/src/main.js` — the game state and the flow of a round
- `main.ts` — the hand-in program: it copies `game/` and `screenshots/`
  to the output directory and writes `dossier.json` with the house
  library in `vendor/`

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3ehdtd3g&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
