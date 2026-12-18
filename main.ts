// Titik masuk entri Duel Kartu Senja untuk grader make.fun.
//
// Tugasnya sederhana: salin folder game/ dan screenshots/ dari repo ini ke
// folder output, lalu susun dossier.json dari isi repo memakai buildDossier
// bawaan vendor. Kalau dossier gagal dibangun, program berhenti dengan pesan
// yang jelas dan kode keluar 1 supaya kegagalannya tidak diam-diam lolos.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Batas ukuran dossier sesuai aturan kompetisi game ini.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyIntoOutput(name: string): void {
  cpSync(join(BOT_DIR, name), join(OUTPUT_DIR, name), { recursive: true });
}

async function main(): Promise<void> {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyIntoOutput("game");
  copyIntoOutput("screenshots");

  const dossier = buildDossier(OUTPUT_DIR, CAPS);

  writeFileSync(join(OUTPUT_DIR, "dossier.json"), dossier);
  console.log(`Dossier Duel Kartu Senja tertulis di ${join(OUTPUT_DIR, "dossier.json")}`);
}

main().catch((err: unknown) => {
  if (err instanceof DossierError) {
    console.error(`Dossier gagal dibangun: ${err.message}`);
  } else {
    console.error(`Entri gagal disiapkan: ${(err as Error)?.message ?? String(err)}`);
  }
  process.exitCode = 1;
});
