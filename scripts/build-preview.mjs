// Builds the fully static private preview (./out).
// The contact API route cannot exist in a static export, so it is moved into a Next.js
// "private folder" (_api, which is excluded from routing) for the duration of the build
// and moved straight back afterwards. The file itself is never modified.
import { rename, readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const LIVE = 'src/app/api';
const PARKED = 'src/app/_api';

async function restore() {
  if (existsSync(PARKED)) await rename(PARKED, LIVE);
}

process.on('exit', () => { if (existsSync(PARKED)) { try { require('node:fs').renameSync(PARKED, LIVE); } catch {} } });

try {
  if (existsSync(LIVE)) await rename(LIVE, PARKED);
  const r = spawnSync('npx', ['next', 'build'], {
    stdio: 'inherit',
    env: { ...process.env, STATIC_PREVIEW: '1' },
  });
  await restore();
  if (r.status === 0) await renameAssets();
  process.exit(r.status ?? 1);
} catch (e) {
  await restore();
  console.error(e);
  process.exit(1);
}

/**
 * Some static hosts reserve paths beginning with an underscore, so the exported
 * `out/_next` directory is renamed to `out/assets` and every reference to `/_next/`
 * in the exported text files is rewritten to `/assets/`. Running `next build` without
 * STATIC_PREVIEW (the Vercel path) is untouched by this.
 */
async function renameAssets() {
  const from = 'out/_next';
  const to = 'out/site-static';
  if (existsSync(from)) await rename(from, to);

  // Everything in the exported HTML/JS points at /_next/... from the domain root. The preview
  // may be served under a path prefix, where a root-absolute URL resolves above the prefix and
  // 404s. So: make those references relative, and give each page a <base> tag for its depth,
  // which is what the relative URLs are then resolved against.
  const TEXT = new Set(['.html', '.txt', '.js', '.css', '.json']);
  let pages = 0;
  async function walk(dir, depth) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) { await walk(p, depth + 1); continue; }
      const dot = e.name.lastIndexOf('.');
      if (dot < 0 || !TEXT.has(e.name.slice(dot))) continue;
      let src = await readFile(p, 'utf8');
      const before = src;
      src = src.split('/_next/').join('site-static/').split('/site-static/').join('site-static/');
      if (e.name.endsWith('.html')) {
        const base = depth === 0 ? './' : '../'.repeat(depth);
        if (!src.includes('<base ')) {
          src = src.replace(/<head([^>]*)>/i, `<head$1><base href="${base}">`);
          pages++;
        }
      }
      if (src !== before) await writeFile(p, src);
    }
  }
  await walk('out', 0);
  console.log(`Preview: assets at out/site-static, relative references, <base> added to ${pages} pages.`);
}
