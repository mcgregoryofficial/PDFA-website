// Generates public/traces/<PDB>.json — the small backbone traces the 2D viewer and the
// home-page animation draw from. Run automatically before every build (npm "prebuild"), so
// the traces never need to live in the repository.
//
// If a structure cannot be fetched the build still succeeds: that one protein simply has no
// 2D trace, and the viewer says so. A failed download should not take the whole site down.
import { mkdir, writeFile, readFile } from 'node:fs/promises';

const OUT = new URL('../public/traces/', import.meta.url);
const SRC = new URL('../src/data/proteins.ts', import.meta.url);

const text = await readFile(SRC, 'utf8');
const ids = [...text.matchAll(/"pdb":\s*"([0-9A-Za-z]{4})"/g)].map((m) => m[1]);
if (ids.length === 0) {
  console.error('make-traces: no PDB ids found in proteins.ts');
  process.exit(1);
}
await mkdir(OUT, { recursive: true });

async function fetchWithRetry(url, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return await r.text();
      last = new Error(`HTTP ${r.status}`);
    } catch (e) {
      last = e;
    }
    await new Promise((r) => setTimeout(r, 400 * (i + 1)));
  }
  throw last;
}

let ok = 0;
let failed = 0;

await Promise.all(
  ids.map(async (pdb) => {
    try {
      const body = await fetchWithRetry(`https://files.rcsb.org/download/${pdb}.pdb`);
      const chains = new Map();
      for (const line of body.split('\n')) {
        if (line.startsWith('ENDMDL')) break;
        if (!line.startsWith('ATOM')) continue;
        if (line.slice(12, 16).trim() !== 'CA') continue;
        const alt = line[16];
        if (alt !== ' ' && alt !== 'A') continue;
        const id = line[21];
        if (!chains.has(id)) chains.set(id, []);
        chains.get(id).push(
          Math.round(parseFloat(line.slice(30, 38)) * 10) / 10,
          Math.round(parseFloat(line.slice(38, 46)) * 10) / 10,
          Math.round(parseFloat(line.slice(46, 54)) * 10) / 10,
        );
      }
      const out = {
        pdb,
        chains: [...chains].filter(([, xyz]) => xyz.length >= 6).map(([id, xyz]) => ({ id, xyz })),
      };
      await writeFile(new URL(`${pdb}.json`, OUT), JSON.stringify(out));
      ok++;
    } catch (e) {
      failed++;
      console.warn(`make-traces: could not build a trace for ${pdb} — ${e.message}`);
    }
  }),
);

console.log(`make-traces: ${ok} traces written${failed ? `, ${failed} skipped` : ''}`);
