// main.ts — entrypoint program untuk bounty make.fun
// "Make the best household budget site" (Node 22, standard library saja).
//
// Tugas program ini cuma satu: menyerahkan situs. Ia menyalin folder app/
// dan screenshots/ dari repo ini ke direktori output, lalu menulis
// dossier.json di sana dengan buildDossier dari vendor/makefun-frontend.ts
// (file vendor itu disalin dari kit apa adanya dan tidak boleh diubah).
//
// Di dalam grader, output ditulis ke /output. Di luar grader, variabel
// lingkungan MAKEFUN_OUTPUT_DIR menggantikannya:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Program ini tidak mengambil apa pun dari network dan tidak menulis apa
// pun di luar direktori output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const appSource = join(repoRoot, 'app');
const shotsSource = join(repoRoot, 'screenshots');

mkdirSync(outputDir, { recursive: true });
cpSync(appSource, join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsSource)) {
  cpSync(shotsSource, join(outputDir, 'screenshots'), { recursive: true });
}

// Batas yang dipakai buildDossier mengikuti batas gate: teks dossier
// maksimal 160 KiB, maksimal 4 screenshot @ 256 KiB, app/ maksimal
// 993 file dan 16 MiB. Kalau ada yang melewati batas, buildDossier
// menolak dan program ini gagal — itu yang diinginkan, supaya entry
// yang tidak lolos gate tidak sampai terkirim.
const dossierText = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossierText);
