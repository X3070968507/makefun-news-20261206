// News-image entry for make.fun (program/v1).
// Copies the front-page image shipped in this repository to
// /output/entry.png. Deterministic: the same bytes on every run.
// No network, no other input.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const scriptDir = path.dirname(process.argv[1] || '.');
const src = path.join(scriptDir, 'entry.png');
const outDir = '/output';
const stat = fs.statSync(src);
if (stat.size > 1048576) throw new Error('entry.png exceeds 1 MiB: ' + stat.size + ' bytes');
const buf = fs.readFileSync(src);
const isPng = buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
const isJpeg = buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
if (!isPng && !isJpeg) throw new Error('entry.png is neither PNG nor JPEG');
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, 'entry.png');
fs.copyFileSync(src, out);
if (!fs.readFileSync(out).equals(buf)) throw new Error('entry.png copy mismatch');
