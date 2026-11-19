// Builds a ready-to-upload copy of the site for normal Node.js hosting.
//   npm run package:hosting
// Output: ./hosting-package (upload this folder) and ./nextgen-site-hosting.zip (same content, zipped).
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "hosting-package");
const zip = join(root, "nextgen-site-hosting.zip");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const run = (cmd, opts = {}) => execSync(cmd, { stdio: "inherit", ...opts });

console.log("1/5  Building the site (standalone server)...");
rmSync(join(root, ".next"), { recursive: true, force: true });
run("npx next build", { env: { ...process.env, NEXT_OUTPUT: "standalone", NEXT_TELEMETRY_DISABLED: "1" } });
const standalone = join(root, ".next", "standalone");
if (!existsSync(join(standalone, "server.js"))) throw new Error("Build did not create .next/standalone/server.js");

console.log("2/5  Collecting files...");
rmSync(out, { recursive: true, force: true });
rmSync(zip, { force: true });
cpSync(standalone, out, { recursive: true });
cpSync(join(root, ".next", "static"), join(out, ".next", "static"), { recursive: true });
if (existsSync(join(root, "public"))) cpSync(join(root, "public"), join(out, "public"), { recursive: true });
cpSync(join(root, "migrations"), join(out, "migrations"), { recursive: true });
for (const f of ["start.js", "load-env.js", "migrate.js", "env.example", "README-HOSTING.md"]) cpSync(join(root, "hosting", f), join(out, f));
for (const f of [".env", ".env.local", ".env.production"]) rmSync(join(out, f), { force: true }); // never ship your local secrets

console.log("3/5  Adding Linux image-processing files (sharp)...");
// The build runs on this computer; the host runs Linux. Add sharp's Linux x64 binaries so uploads work there too.
const sharpVer = pkg.dependencies.sharp;
const tmp = join(tmpdir(), `sharp-linux-${Date.now()}`);
mkdirSync(tmp, { recursive: true });
writeFileSync(join(tmp, "package.json"), JSON.stringify({ name: "tmp", private: true }));
run(`npm install --no-save --no-audit --no-fund --os=linux --cpu=x64 --libc=glibc sharp@${sharpVer}`, { cwd: tmp });
for (const dir of ["@img/sharp-linux-x64", "@img/sharp-libvips-linux-x64"]) {
  const src = join(tmp, "node_modules", dir);
  if (!existsSync(src)) throw new Error(`Could not download ${dir}`);
  cpSync(src, join(out, "node_modules", dir), { recursive: true });
}
rmSync(tmp, { recursive: true, force: true });

console.log("4/5  Writing package.json for the host...");
// Exact runtime versions: if the host runs `npm install`, it gets the same versions, built for its own system.
writeFileSync(join(out, "package.json"), JSON.stringify({
  name: "nextgen-agency-site", version: pkg.version, private: true,
  scripts: { start: "node start.js", migrate: "node migrate.js" },
  engines: { node: ">=20" },
  dependencies: pkg.dependencies,
}, null, 2) + "\n");

console.log("5/5  Creating zip...");
// Windows' own tar.exe writes standard zip files and keeps hidden folders like .next (Git's tar cannot write zip).
if (process.platform === "win32") {
  const tar = join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe");
  run(`"${tar}" -a -c -f "${zip}" -C "${out}" .`, { shell: "cmd.exe" });
} else {
  run(`cd "${out}" && zip -qr "${zip}" .`, { shell: "/bin/sh" });
}

console.log(`\nDone.\n  Folder: ${out}\n  Zip:    ${zip}\nUpload either one. See README-HOSTING.md inside for the steps.`);
