import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT, FPS} from '../theme';

type Cue = {start: number; end: number; text: string};

/** Split each segment into clauses and spread them over the spoken part of the segment by character count. */
export const buildCues = (script: string[], segments: number[], speech?: number[][], breakSec = 0.8): Cue[] => {
  const cues: Cue[] = [];
  let t = 0;
  script.forEach((text, i) => {
    const seg = segments[i];
    const span = speech?.[i];
    const speak = span ? span[1] - span[0] : Math.max(1, seg - (i < script.length - 1 ? breakSec : 0));
    const parts = text
      .split(/(?<=[.:;?!…])\s+/)
      .flatMap((p) => (p.length > 90 ? p.split(/(?<=,)\s+(?=\S)/).reduce<string[]>((acc, cur) => {
        const last = acc[acc.length - 1];
        if (last && (last + ' ' + cur).length <= 90) acc[acc.length - 1] = last + ' ' + cur;
        else acc.push(cur);
        return acc;
      }, []) : [p]));
    const total = parts.reduce((a, p) => a + p.length, 0);
    let s = span ? span[0] : t;
    parts.forEach((p) => {
      const d = (speak * p.length) / total;
      cues.push({start: s, end: s + d, text: p});
      s += d;
    });
    t += seg;
  });
  return cues;
};

export const Subtitles: React.FC<{cues: Cue[]}> = ({cues}) => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const cue = cues.find((c) => sec >= c.start && sec < c.end + 0.25);
  if (!cue) return null;
  const local = (sec - cue.start) * FPS;
  const opacity = interpolate(local, [0, 5], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 46, pointerEvents: 'none'}}>
      <div
        style={{
          opacity,
          maxWidth: 1500,
          textAlign: 'center',
          fontFamily: FONT.body,
          fontWeight: 500,
          fontSize: 32,
          lineHeight: 1.35,
          color: C.text,
          background: 'rgba(8,10,13,0.78)',
          padding: '10px 26px',
          borderRadius: 10,
          borderLeft: `4px solid ${C.red}`,
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
