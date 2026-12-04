// Hand-in program for the Echo Chain word game entry.
//
// Copies the repository's game/ and screenshots/ directories into the output
// directory and writes dossier.json there with the dossier house library.
// In the grader the output directory is /output; MAKEFUN_OUTPUT_DIR stands
// in for it when running anywhere else.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function copyEntryTree(name: string): void {
  // dereference stays off: the gate wants plain files, never symlinks.
  cpSync(join(repoRoot, name), join(outputDir, name), { recursive: true });
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyEntryTree("game");
  copyEntryTree("screenshots");
  const dossier = buildDossier(outputDir, DOSSIER_CAPS);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
}

main();
