// Echo Ladder hand-in program for make.fun's word-game bounty.
// The playable game is the static app under game/; this program copies that
// app and the maker's screenshots to the grader output directory, then writes
// dossier.json with the vendored make.fun dossier library. It uses only the
// Node standard library and reads nothing outside this repository.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });

// Clear only this hand-in's own outputs so a repeated local run matches the
// fresh /output directory the grader provides.
for (const name of ['game', 'screenshots', 'dossier.json']) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), {
  recursive: true,
});

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
console.log(`Echo Ladder hand-in written to ${outputDir}`);
