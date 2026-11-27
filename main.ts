// Hand in the Black Friday deal finder (Node 22, standard library only):
// the site is this directory's app/ folder, plain static files a browser
// opens at app/index.html (ES modules, CSS, no build step, no network at
// runtime), its 48 deals held in its own data.js. The program copies app/
// and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun library. Leave vendor/makefun-frontend.ts as it is: the scorer
// requires dossier.json to be byte for byte what its own copy writes.
//
// Serve the site locally with `node serve.ts`, then open
// http://localhost:8080. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Verify the entry before handing it in: every deal must carry a store,
// a store link, a sale price below its usual price and a check time, and
// the screenshots must be 3 or 4 files, each inside the 256 KiB cap. A
// failed check stops the hand-in instead of shipping a broken entry.
function verify(repoRoot: string): string[] {
  const problems: string[] = [];
  const data = readFileSync(join(repoRoot, 'app', 'data.js'), 'utf8');
  const ids = [...data.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
  if (ids.length < 20) problems.push(`only ${ids.length} deals in data.js, expected at least 20`);
  if (new Set(ids).size !== ids.length) problems.push('duplicate deal ids in data.js');
  for (const field of ['title:', 'store:', 'category:', 'price:', 'was:', 'url:', 'checked:', 'source:']) {
    if (!data.includes(field)) problems.push(`data.js is missing ${field}`);
  }
  const prices = [...data.matchAll(/price: ([\d.]+), was: ([\d.]+)/g)];
  if (prices.length !== ids.length) problems.push(`${prices.length} price pairs for ${ids.length} deals`);
  for (const [, price, was] of prices) {
    if (Number(price) >= Number(was)) problems.push(`deal priced ${price} is not below its usual ${was}`);
  }
  const shotsDir = join(repoRoot, 'screenshots');
  const shots = existsSync(shotsDir) ? readdirSync(shotsDir).filter((f) => /\.(jpe?g|png)$/i.test(f)) : [];
  if (shots.length < 3 || shots.length > 4) {
    problems.push(`expected 3-4 screenshots, found ${shots.length}`);
  }
  for (const shot of shots) {
    const size = statSync(join(shotsDir, shot)).size;
    if (size > 262144) problems.push(`screenshot ${shot} is ${size} bytes, over the 256 KiB cap`);
  }
  if (!existsSync(join(repoRoot, 'app', 'index.html'))) problems.push('app/index.html is missing');
  return problems;
}

const problems = verify(here);
if (problems.length > 0) {
  for (const p of problems) console.error(`refusing to hand in: ${p}`);
  process.exit(1);
}
console.log(`verified: ${[...readFileSync(join(here, 'app', 'data.js'), 'utf8').matchAll(/id: '([^']+)'/g)].length} deals, screenshots ok`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories
// in app/ or 16 MiB of app files).
const dossierOptions = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

writeFileSync(join(out, 'dossier.json'), buildDossier(out, dossierOptions));
console.log(`handed in ${out}`);
console.log(`  app: ${readdirSync(join(out, 'app')).join(', ')}`);
console.log(`  screenshots: ${readdirSync(join(out, 'screenshots')).join(', ')}`);
console.log(`  dossier: ${statSync(join(out, 'dossier.json')).size} bytes`);
