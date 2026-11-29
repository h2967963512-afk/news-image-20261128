// A working news-image-daily entry (Node 22, standard library only): its image is the entry.png beside this file, and
// the program copies it to /output/entry.png. The gate takes a whole PNG or JPEG of at most 1 MiB and 1024 by 1024
// pixels, and the judge sees exactly the bytes copied.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
if (!existsSync(source)) throw new Error('news-image entry: entry.png missing beside main.ts');
// Guard the gate before copying: the entry must stay within 1 MiB and 1024 by 1024 pixels.
const png = readFileSync(source);
if (png.length > 1048576) throw new Error('news-image entry: entry.png exceeds 1 MiB');
if (png.readUInt32BE(16) > 1024 || png.readUInt32BE(20) > 1024) throw new Error('news-image entry: entry.png exceeds 1024 by 1024 pixels');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(source, dest);
if (statSync(dest).size !== statSync(source).size) throw new Error('news-image entry: copied entry.png size mismatch');
