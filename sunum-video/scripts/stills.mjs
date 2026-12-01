import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const out = process.argv[2];
const frames = process.argv.slice(3).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'Sunum'});
console.log('total frames', composition.durationInFrames);
fs.mkdirSync(out, {recursive: true});
for (const f of frames) {
  await renderStill({composition, serveUrl, frame: f, output: path.join(out, `f${String(f).padStart(5,'0')}.jpg`), imageFormat: 'jpeg', jpegQuality: 80, scale: 0.5});
  console.log('ok', f);
}
