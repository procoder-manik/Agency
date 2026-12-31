/* Runs "next build". The fonts come from Google during the build, and once in a while Google's answer cannot be used.
   Only then the build is tried again, three times at most. Every other mistake stops it at once, as before. */
import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const next = join(dirname(fileURLToPath(import.meta.url)), '..', 'node_modules', 'next', 'dist', 'bin', 'next');
const build = () => new Promise((done) => {
  let said = ''; const p = spawn(process.execPath, [next, 'build'], { stdio: ['inherit', 'pipe', 'pipe'] });
  for (const k of ['stdout', 'stderr']) p[k].on('data', (d) => { process[k].write(d); said = (said + d).slice(-20000); });
  p.on('error', (e) => { console.error(e.message); done({ code: 1, font: false }); });
  p.on('close', (code) => done({ code: code ?? 1, font: /An error occurred in `next\/font`|from Google Fonts/.test(said) }));
});
for (let n = 1; ; n += 1) {
  const { code, font } = await build();
  if (code === 0 || !font || n === 3) { process.exitCode = code; break; }
  console.log(`[build] the fonts did not arrive from Google, trying again (${n + 1} of 3)`); await new Promise((r) => setTimeout(r, 10000));
}
