// Seslendirmeyi videoya senkronlar.
// Kullanım:  node scripts/sync.mjs [ses-dosyası.mp3]
// Dosya verilirse public/voiceover.mp3 olarak kopyalanır. Ardından sahne aralarındaki
// <break> sessizlikleri bulunur ve src/timings.json yazılır.
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = path.join(root, 'node_modules', '@remotion', 'compositor-win32-x64-msvc');
const ffmpeg = path.join(bin, 'ffmpeg.exe');
const ffprobe = path.join(bin, 'ffprobe.exe');
const audio = path.join(root, 'public', 'voiceover.mp3');
const script = JSON.parse(fs.readFileSync(path.join(root, 'src', 'script.json'), 'utf8'));
const N = script.length;

if (process.argv[2]) fs.copyFileSync(path.resolve(process.argv[2]), audio);
if (!fs.existsSync(audio)) {
  console.error('public/voiceover.mp3 bulunamadı.');
  process.exit(1);
}

const duration = parseFloat(
  execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', audio], {
    env: {...process.env, PATH: bin + path.delimiter + process.env.PATH},
  }).toString(),
);

const det = spawnSync(ffmpeg, ['-hide_banner', '-i', audio, '-af', 'silencedetect=noise=-38dB:d=0.45', '-f', 'null', '-'], {
  env: {...process.env, PATH: bin + path.delimiter + process.env.PATH},
}).stderr.toString();

const silences = [];
let cur = null;
for (const line of det.split(/\r?\n/)) {
  const s = line.match(/silence_start: ([\d.]+)/);
  const e = line.match(/silence_end: ([\d.]+)/);
  if (s) cur = parseFloat(s[1]);
  if (e && cur !== null) {
    silences.push({start: cur, end: parseFloat(e[1]), len: parseFloat(e[1]) - cur});
    cur = null;
  }
}

// Ignore leading/trailing silence; scene boundaries = the N-1 longest pauses inside the speech.
const inner = silences.filter((s) => s.start > 0.5 && s.end < duration - 0.3);
let starts;
let source;
if (inner.length >= N - 1) {
  const picked = [...inner].sort((a, b) => b.len - a.len).slice(0, N - 1).sort((a, b) => a.start - b.start);
  starts = [0, ...picked.map((s) => Math.max(0, s.end - 0.12))];
  source = 'silencedetect';
} else {
  // fallback: distribute by word count
  const words = script.map((t) => t.split(/\s+/).length);
  const total = words.reduce((a, b) => a + b, 0);
  starts = [0];
  words.slice(0, -1).forEach((w) => starts.push(starts[starts.length - 1] + (duration * w) / total));
  source = 'word-ratio (yeterli sessizlik bulunamadı)';
}

const segments = starts.map((s, i) => +((i < N - 1 ? starts[i + 1] : duration) - s).toFixed(3));
const out = {hasAudio: true, source, duration: +duration.toFixed(3), segments, tail: 1.0};
fs.writeFileSync(path.join(root, 'src', 'timings.json'), JSON.stringify(out, null, 2));

console.log(`Ses süresi: ${duration.toFixed(2)} sn · yöntem: ${source}`);
starts.forEach((s, i) => console.log(`  Sahne ${i + 1}: ${s.toFixed(2)} sn  (${segments[i].toFixed(2)} sn)`));
