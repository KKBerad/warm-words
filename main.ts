// Warm Words — hand-in program for the make.fun word-game bounty.
//
// The game itself is a folder of static files (game/) plus the screenshots
// its maker took of it (screenshots/). This program copies both into the
// output directory and writes the dossier the judges read, built with the
// house dossier library in vendor/ so the bytes match the gate's own build
// of the same tree — the gate rebuilds it and compares, byte for byte.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's caps, exactly as the bounty rules state them: the dossier text
// is capped at 160 KiB, screenshots at 4 files of 256 KiB, and the game
// tree at 993 entries, 48 MiB and 1,000-byte paths.
const GATE_CAPS = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "game"), join(outputDir, "game"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), {
  recursive: true,
});

const dossier = buildDossier(outputDir, GATE_CAPS);
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(`Warm Words handed in: dossier.json is ${dossier.length} bytes.`);
