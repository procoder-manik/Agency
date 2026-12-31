/* Builds a ready-to-upload copy of the site for normal Node.js hosting.
     npm run package:hosting      (on a small computer: LOW_MEMORY=1 npm run package:hosting)
   Output: ./hosting-package (the folder) and ./nextgen-site-hosting.zip (the same, zipped). */
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const out = join(root, 'hosting-package');
const zip = join(root, 'nextgen-site-hosting.zip');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const run = (cmd, opts = {}) => execSync(cmd, { stdio: 'inherit', ...opts });

console.log('1/4  Building the site...');
rmSync(join(root, '.next'), { recursive: true, force: true });
run('node scripts/build.mjs', { env: { ...process.env, NEXT_OUTPUT: 'standalone', NEXT_TELEMETRY_DISABLED: '1' } });
const standalone = join(root, '.next', 'standalone');
if (!existsSync(join(standalone, 'server.js'))) throw new Error('The build did not create .next/standalone/server.js');

console.log('2/4  Collecting files...');
rmSync(out, { recursive: true, force: true }); rmSync(zip, { force: true });
cpSync(standalone, out, { recursive: true });
cpSync(join(root, '.next', 'static'), join(out, '.next', 'static'), { recursive: true });
cpSync(join(root, 'public'), join(out, 'public'), { recursive: true });
cpSync(join(root, '.env.example'), join(out, 'env.example'));
for (const f of ['start.js', 'load-env.js', 'README-HOSTING.md']) cpSync(join(root, 'hosting', f), join(out, f));
for (const f of ['.env', '.env.local', '.env.production', 'storage']) rmSync(join(out, f), { recursive: true, force: true }); // never ship local secrets or uploads
// Images are served unoptimized (next.config images.unoptimized), so the ~16 MB sharp image library is never used.
for (const d of ['sharp', '@img']) rmSync(join(out, 'node_modules', d), { recursive: true, force: true });
mkdirSync(join(out, 'storage', 'uploads'), { recursive: true });
writeFileSync(join(out, 'storage', 'uploads', '.gitkeep'), '');

console.log('3/4  Writing package.json for the host...');
// Exact runtime versions: if the host runs `npm install`, it gets the same ones.
writeFileSync(join(out, 'package.json'), `${JSON.stringify({ name: pkg.name, version: pkg.version, private: true, scripts: { start: 'node start.js' }, engines: pkg.engines, dependencies: pkg.dependencies }, null, 2)}\n`);

console.log('4/4  Creating the zip...');
if (process.platform === 'win32') {
  const tar = join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe'); // writes zip and keeps hidden folders like .next
  run(`"${tar}" -a -c -f "${zip}" -C "${out}" .`, { shell: 'cmd.exe' });
} else run(`cd "${out}" && zip -qr "${zip}" .`, { shell: '/bin/sh' });
console.log(`\nDone.\n  Folder: ${out}\n  Zip:    ${zip}\nSee README-HOSTING.md inside for the upload steps.`);
