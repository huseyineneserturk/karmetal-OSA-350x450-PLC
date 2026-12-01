import React from 'react';
import {AbsoluteFill, Audio, Composition, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import timings from './timings.json';
import script from './script.json';
import {FPS, H, TRANSITION, W} from './theme';
import {Subtitles, buildCues} from './components/Subtitles';
import {Intro} from './scenes/Intro';
import {Machine} from './scenes/Machine';
import {TwoPaths} from './scenes/TwoPaths';
import {Threat1, Threat2, Threat3} from './scenes/Threats';
import {Defense} from './scenes/Defense';
import {Triple} from './scenes/Triple';
import {Outro} from './scenes/Outro';

const SCENES: React.FC<{dur?: number}>[] = [Intro, Machine, TwoPaths, Threat1, Threat2, Threat3, Defense, Triple, Outro];

/**
 * Scene i starts exactly when voice segment i starts.
 * Each scene (except the last) is lengthened by TRANSITION frames, because TransitionSeries overlaps neighbours.
 */
const sceneFrames = (): number[] => {
  const segs = timings.segments.map((s) => Math.round(s * FPS));
  return segs.map((f, i) => (i < segs.length - 1 ? f + TRANSITION : f + Math.round(timings.tail * FPS)));
};

const totalFrames = () => {
  const f = sceneFrames();
  return f.reduce((a, b) => a + b, 0) - TRANSITION * (f.length - 1);
};

const cues = buildCues(script as string[], timings.segments, (timings as {speech?: number[][]}).speech);

const Main: React.FC = () => {
  const frames = sceneFrames();
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {SCENES.map((Scene, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={frames[i]}>
              <Scene dur={frames[i]} />
            </TransitionSeries.Sequence>
            {i < SCENES.length - 1 ? (
              <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: TRANSITION})} />
            ) : null}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Subtitles cues={cues} />
      {timings.hasAudio ? <Audio src={staticFile('voiceover.mp3')} /> : null}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Sunum" component={Main} durationInFrames={totalFrames()} fps={FPS} width={W} height={H} />
);
