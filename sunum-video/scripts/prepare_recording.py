"""Kendi kaydınızı videoya hazırlar.

Kullanım (sunum-video klasöründe):
  python -I scripts/prepare_recording.py "C:\\...\\Recording.m4a" [--tempo 1.07]

Yapılanlar:
  1. Kayıttaki 8 uzun duraklamayı (paragraf araları) bulur -> 9 konuşma parçası.
  2. Her parçanın içindeki uzun duraklamaları kısaltır, parçaları sabit kısa aralarla birleştirir.
  3. 80 Hz high-pass, hafif hızlandırma (ton değişmez), -16 LUFS ses seviyesi.
  4. public/voiceover.mp3 ve src/timings.json (sahne süreleri + altyazı için konuşma aralıkları) yazar.
"""
import argparse
import json
import os
import subprocess
import sys
import wave

import numpy as np
from scipy.signal import butter, sosfiltfilt

sys.stdout.reconfigure(encoding='utf-8')
ap = argparse.ArgumentParser()
ap.add_argument('src')
ap.add_argument('--tempo', type=float, default=1.07)
ap.add_argument('--gap', type=float, default=0.55, help='parçalar arası sessizlik (sn, hızlandırma öncesi)')
args = ap.parse_args()

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BIN = os.path.join(ROOT, 'node_modules', '@remotion', 'compositor-win32-x64-msvc')
FF = os.path.join(BIN, 'ffmpeg.exe')
ENV = {**os.environ, 'PATH': BIN + os.pathsep + os.environ['PATH']}
WORK = os.path.join(ROOT, 'work')
os.makedirs(WORK, exist_ok=True)
N = len(json.load(open(os.path.join(ROOT, 'src', 'script.json'), encoding='utf8')))

src_wav = os.path.join(WORK, 'src48.wav')
subprocess.run([FF, '-hide_banner', '-loglevel', 'error', '-y', '-i', args.src, '-ac', '1', '-ar', '48000',
                '-c:a', 'pcm_s16le', src_wav], check=True, env=ENV)
wf = wave.open(src_wav)
sr = wf.getframerate()
x = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
x = sosfiltfilt(butter(4, 80, 'highpass', fs=sr, output='sos'), x).astype(np.float32)

HOP = 0.02
w = int(sr * HOP)
n = len(x) // w
db = 20 * np.log10(np.sqrt((x[:n * w].reshape(n, w) ** 2).mean(1) + 1e-12))
speech_level = np.percentile(db, 70)
THR = min(-42.0, speech_level - 22)
sil = db < THR


def runs(mask):
    out, i = [], 0
    while i < len(mask):
        if mask[i]:
            j = i
            while j < len(mask) and mask[j]:
                j += 1
            out.append((i, j))
            i = j
        else:
            i += 1
    return out


# 60 ms'den kısa ses kırıntılarını (tık, nefes) sessizlik say
for a, b in runs(~sil):
    if (b - a) * HOP < 0.06:
        sil[a:b] = True

# speech span overall
voiced = np.where(~sil)[0]
first, last = voiced[0], voiced[-1] + 1
inner = [(a, b) for a, b in runs(sil) if a > first and b < last]
picked = sorted(sorted(inner, key=lambda r: r[1] - r[0], reverse=True)[:N - 1])
if len(picked) < N - 1:
    sys.exit(f'Yalnızca {len(picked)} uzun duraklama bulundu, {N - 1} gerekiyor.')
bounds = [first] + [p for ab in picked for p in ab] + [last]
parts = [(bounds[2 * k], bounds[2 * k + 1]) for k in range(N)]
print(f'Kayıt {len(x) / sr:.1f} sn · eşik {THR:.0f} dB · en kısa paragraf arası {min(b - a for a, b in picked) * HOP:.2f} sn')

PRE, POST, CAP = 0.10, 0.22, 0.38  # sn
fade = int(sr * 0.012)
out = []
spans = []  # konuşma aralıkları (çıkış zamanında, hızlandırma öncesi)
t = 0.0
for k, (a, b) in enumerate(parts):
    s0 = max(0, int((a * HOP - PRE) * sr))
    s1 = min(len(x), int((b * HOP + POST) * sr))
    seg_sil = sil[int(s0 / w):int(s1 / w)]
    # iç duraklamaları CAP'e indir
    keep = np.ones(len(seg_sil), bool)
    for ra, rb in runs(seg_sil):
        if ra > 0 and rb < len(seg_sil) and (rb - ra) * HOP > CAP:
            half = int(CAP / HOP / 2)
            keep[ra + half:rb - half] = False
    chunks = [x[s0 + ra * w: s0 + rb * w] for ra, rb in runs(keep)]
    seg = chunks[0]
    for c in chunks[1:]:
        r = np.linspace(0, 1, fade, dtype=np.float32)
        seg = np.concatenate([seg[:-fade], seg[-fade:] * (1 - r) + c[:fade] * r, c[fade:]])
    seg = seg.copy()
    seg[:fade] *= np.linspace(0, 1, fade)
    seg[-fade:] *= np.linspace(1, 0, fade)
    if k == 0:
        out.append(np.zeros(int(0.3 * sr), np.float32)); t += 0.3
    spans.append([t + PRE, t + len(seg) / sr - POST])
    out.append(seg); t += len(seg) / sr
    gap = args.gap if k < N - 1 else 0.6
    out.append(np.zeros(int(gap * sr), np.float32)); t += gap

y = np.concatenate(out)
clean = os.path.join(WORK, 'clean48.wav')
o = wave.open(clean, 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()

mp3 = os.path.join(ROOT, 'public', 'voiceover.mp3')
subprocess.run([FF, '-hide_banner', '-loglevel', 'error', '-y', '-i', clean, '-af',
                f'atempo={args.tempo},loudnorm=I=-16:TP=-1.5:LRA=9,aresample=44100',
                '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '192k', mp3], check=True, env=ENV)

tempo = args.tempo
dur = len(y) / sr / tempo
spans = [[round(a / tempo, 3), round(b / tempo, 3)] for a, b in spans]
# sahne i, konuşmasından 0.25 sn önce başlar
starts = [0.0] + [max(0.0, spans[k][0] - 0.25) for k in range(1, N)]
segments = [round((starts[k + 1] if k + 1 < N else dur) - starts[k], 3) for k in range(N)]
json.dump({'hasAudio': True, 'source': 'prepare_recording.py', 'duration': round(dur, 3), 'tempo': tempo,
           'segments': segments, 'speech': spans, 'tail': 0.8},
          open(os.path.join(ROOT, 'src', 'timings.json'), 'w', encoding='utf8'), indent=2)

print(f'Çıkış sesi {dur:.1f} sn (hız x{tempo})')
for k in range(N):
    print(f'  Sahne {k + 1}: {starts[k]:6.2f} sn  konuşma {spans[k][0]:6.2f}–{spans[k][1]:6.2f}')
