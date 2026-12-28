// Build aset ringan untuk produksi: minify JS & CSS ke file *.min.* (sumber tetap utuh).
// Jalankan: bun tools/build-light.mjs
import { readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const jsDir = join(root, 'assets', 'js');
const cssDir = join(root, 'assets', 'css');

const jsFiles = readdirSync(jsDir).filter((f) => f.endsWith('.js') && !f.endsWith('.min.js'));
let inBytes = 0, outBytes = 0;

for (const file of jsFiles) {
  const src = join(jsDir, file);
  const out = join(jsDir, file.replace(/\.js$/, '.min.js'));
  const res = await Bun.build({ entrypoints: [src], minify: true, target: 'browser', naming: basename(out) });
  if (!res.success) { console.error('FAIL', file, res.logs); process.exitCode = 1; continue; }
  await Bun.write(out, res.outputs[0]);
  inBytes += statSync(src).size;
  outBytes += statSync(out).size;
}

const appCss = join(cssDir, 'app.css');
const cssRes = await Bun.build({ entrypoints: [appCss], minify: true });
if (cssRes.success) {
  await Bun.write(join(cssDir, 'app.min.css'), cssRes.outputs[0]);
  console.log(`app.css        ${(statSync(appCss).size / 1024).toFixed(1)} KB -> ${(statSync(join(cssDir, 'app.min.css')).size / 1024).toFixed(1)} KB`);
} else { console.error('FAIL app.css', cssRes.logs); process.exitCode = 1; }

console.log(`JS total       ${(inBytes / 1024).toFixed(1)} KB -> ${(outBytes / 1024).toFixed(1)} KB`);
