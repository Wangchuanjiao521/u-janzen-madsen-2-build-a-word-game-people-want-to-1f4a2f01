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

const outputNames = ['game', 'screenshots', 'dossier.json'] as const;

function outputPath(name: string): string {
  return join(outputDir, name);
}

function copyRepoDirectory(name: 'game' | 'screenshots'): void {
  cpSync(join(repoRoot, name), outputPath(name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });

// Clear only this hand-in's own outputs so a repeated local run matches the
// fresh /output directory the grader provides.
for (const name of outputNames) {
  rmSync(outputPath(name), { recursive: true, force: true });
}

copyRepoDirectory('game');
copyRepoDirectory('screenshots');

const dossier = buildDossier(outputDir, caps);
writeFileSync(outputPath('dossier.json'), dossier);
console.log(`Echo Ladder hand-in written to ${outputDir}`);
