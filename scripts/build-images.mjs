/**
 * Build responsive image variants for the commissioned plates.
 *
 * The four plates ship as a single large JPEG each. A phone downloading a
 * 1536 px decorative plate is pure waste, so this script derives WebP and JPEG
 * variants at the widths the design actually renders, and reports the weight
 * saved per plate.
 *
 *   node scripts/build-images.mjs           generate any missing variant
 *   node scripts/build-images.mjs --force   rebuild every variant
 *
 * Requires ImageMagick (`convert`). The generated files are committed, so a
 * build on a machine without ImageMagick still works; CI verifies that every
 * file the components reference exists.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'public/images';
const force = process.argv.includes('--force');

const PLATES = [
  { name: 'library-hero', webp: [640, 960, 1280, 1600], jpeg: [640, 1280], quality: 76 },
  { name: 'archive-desk', webp: [480, 800, 1200], jpeg: [800], quality: 76 },
  { name: 'reading-room', webp: [440, 660, 880], jpeg: [660], quality: 76 },
  { name: 'engraving', webp: [480, 800, 1200], jpeg: [800], quality: 76 },
];

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

const run = (args) => execFileSync('convert', args, { stdio: ['ignore', 'ignore', 'pipe'] });

mkdirSync(OUT, { recursive: true });

let generated = 0;
let skipped = 0;
let savedBytes = 0;

for (const plate of PLATES) {
  const source = join(OUT, `${plate.name}.jpg`);
  if (!existsSync(source)) {
    console.error(`Missing source plate: ${source}`);
    process.exitCode = 1;
    continue;
  }

  const original = statSync(source).size;

  for (const width of plate.jpeg) {
    const target = join(OUT, `${plate.name}-${width}.jpg`);
    if (existsSync(target) && !force) { skipped++; continue; }
    run([source, '-resize', `${width}x`, '-strip', '-sampling-factor', '4:2:0', '-interlace', 'JPEG', '-quality', String(plate.quality + 4), target]);
    generated++;
    savedBytes += Math.max(0, original - statSync(target).size);
  }

  for (const width of plate.webp) {
    const target = join(OUT, `${plate.name}-${width}.webp`);
    if (existsSync(target) && !force) { skipped++; continue; }
    run([source, '-resize', `${width}x`, '-strip', '-quality', String(plate.quality), '-define', 'webp:method=6', target]);
    generated++;
  }
}

console.log(`Responsive plates: ${generated} generated, ${skipped} already present.`);
if (savedBytes) {
  console.log(`Smallest JPEG per plate saves up to ${kb(savedBytes)} against the source files.`);
}
