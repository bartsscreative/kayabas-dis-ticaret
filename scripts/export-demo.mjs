import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join, relative, sep } from 'node:path';

const require = createRequire(import.meta.url);
const root = realpathSync('.');
const scratch = mkdtempSync(join(root, '.demo-build-'));
const result = join(scratch, 'out');
const output = join(root, 'out');

function normalizeWindowsSegments(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === '_next') continue;
    const target = join(directory, entry.name);
    if (!entry.name.startsWith('__next.')) {
      normalizeWindowsSegments(target);
      continue;
    }
    // The App Router requests flat segment filenames even when a Windows export
    // wrote their backslash-delimited components as directories.
    const copySegments = (from) => {
      for (const child of readdirSync(from, { withFileTypes: true })) {
        const source = join(from, child.name);
        if (child.isDirectory()) copySegments(source);
        else if (child.isFile() && child.name.endsWith('.txt')) {
          const file = relative(directory, source).split(sep).join('.');
          const flat = join(directory, file);
          if (!existsSync(flat)) cpSync(source, flat);
        }
      }
    };
    copySegments(target);
    if (dirname(realpathSync(target)) === directory) rmSync(target, { recursive: true, force: true });
  }
}

try {
  // Keep the export compiler and its generated types away from the running Node build.
  for (const file of ['src', 'public', 'package.json', 'next.config.ts', 'postcss.config.mjs', 'tsconfig.json']) {
    cpSync(join(root, file), join(scratch, file), { recursive: true });
  }
  const build = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], {
    cwd: scratch, stdio: 'inherit', env: { ...process.env, STATIC_DEMO: 'true' },
  });
  if (build.error) throw build.error;
  if (build.status !== 0) throw new Error('The static demo build failed.');
  if (process.platform === 'win32') normalizeWindowsSegments(result);

  // Relative URLs support project subdirectories on GitHub Pages and FTP-managed hosts.
  writeFileSync(join(result, 'index.html'), '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=./tr/"><title>Türkçe / English</title></head><body><a href="./tr/">Türkçe</a> · <a href="./en/">English</a></body></html>\n');
  writeFileSync(join(result, '.nojekyll'), '');
  if (dirname(output) !== root || basename(output) !== 'out' || (existsSync(output) && realpathSync(output) !== output)) {
    throw new Error('Unexpected export path.');
  }
  rmSync(output, { recursive: true, force: true });
  cpSync(result, output, { recursive: true });
} finally {
  if (dirname(realpathSync(scratch)) === root && basename(scratch).startsWith('.demo-build-')) rmSync(scratch, { recursive: true, force: true });
}
