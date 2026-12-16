// The Midnight Bakery — entry program (Node 22, standard library only).
//
// The game itself is the static site under game/ (index.html plus three ES
// modules, all procedural canvas painting, no network and no assets). This
// program hands it in: it copies game/ and screenshots/ beside this file to
// the output directory (/output in the grader, $MAKEFUN_OUTPUT_DIR locally)
// and writes dossier.json there with the vendored make.fun library, so the
// judge reads the same screenshots and source outline a player would see.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: python3 -m http.server --directory game  (then open the page)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this competition: 3-4 screenshots of at most
// 256 KiB, a game/ tree of at most 993 entries and 48 MiB, paths of at
// most 1,000 UTF-8 bytes, and dossier text capped so the judge view fits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`The Midnight Bakery: game/, screenshots/ and dossier.json (${dossier.length} bytes) written to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    console.error('Fix the named file, then run again locally with MAKEFUN_OUTPUT_DIR set.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
