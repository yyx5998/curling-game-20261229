// Aurora Curling entry hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file to /output (or MAKEFUN_OUTPUT_DIR),
// validates the entry's own files first, then writes dossier.json with buildDossier.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never { throw new Error(`aurora-curling: ${message}`); }

// Own validation: the playable page exists, is self-contained, and screenshots are real images.
const indexPath = join(here, 'game', 'index.html');
if (!existsSync(indexPath)) fail('game/index.html is missing');
const indexHtml = readFileSync(indexPath, 'utf8');
if (indexHtml.length > 1024 * 1024) fail('game/index.html is over 1 MiB');
if (/https?:\/\//.test(indexHtml)) fail('game/index.html references the network; it must play offline');
for (const needle of ['Aurora Curling', 'HOUSE', 'HAMMER', 'SWEEP']) {
  if (!indexHtml.includes(needle)) fail(`game/index.html is missing ${needle}`);
}
const shots = readdirSync(join(here, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
if (shots.length < 3 || shots.length > 4) fail(`screenshots/ holds ${shots.length} images, need 3 or 4`);
for (const name of shots) {
  const path = join(here, 'screenshots', name);
  const bytes = readFileSync(path);
  if (bytes.length > 256 * 1024) fail(`screenshots/${name} is over 256 KiB`);
  const isPng = bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!isPng && !isJpeg) fail(`screenshots/${name} is neither PNG nor JPEG`);
  if (statSync(path).size === 0) fail(`screenshots/${name} is empty`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log(`aurora-curling: handed in game/, ${shots.length} screenshots and dossier.json`);
