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
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, path.join(outDir, 'entry.png'));
