import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background, Kicker, Rise, TopBar, useEnter, useProgress} from '../components/ui';
import {C, FONT} from '../theme';

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const scan = useProgress(0, 26);
  const title = useProgress(8, 30);
  const machine = useEnter(14, 22);
  const card = useEnter(30);

  return (
    <AbsoluteFill>
      <Background />
      <TopBar tag="YAZILIM MÜHENDİSLİĞİNDE GÜNCEL KONULAR" />

      {/* machine silhouette on the right */}
      <Img
        src={staticFile('machine.png')}
        style={{
          position: 'absolute',
          right: -60,
          top: 150,
          width: 1000,
          opacity: machine * 0.92,
          transform: `translateX(${(1 - machine) * 120}px) scale(${1 + frame * 0.0006})`,
          filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.6))',
        }}
      />

      {/* red scan line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: interpolate(scan, [0, 1], [-20, 1940]),
          width: 4,
          background: C.red,
          boxShadow: `0 0 40px 10px ${C.red}88`,
          opacity: 1 - scan * 0.9,
        }}
      />

      <div style={{position: 'absolute', left: 120, top: 250, width: 1000}}>
        <Rise delay={6}>
          <Kicker>KARMETAL · OTOMATİK ŞERİT TESTERE</Kicker>
        </Rise>
        <div
          style={{
            marginTop: 28,
            fontFamily: FONT.display,
            fontWeight: 700,
            fontSize: 150,
            lineHeight: 0.95,
            color: C.text,
            letterSpacing: -3,
            clipPath: `inset(0 ${(1 - title) * 100}% 0 0)`,
          }}
        >
          OSA
          <br />
          350x450 <span style={{color: C.red}}>PLC</span>
        </div>
        <Rise delay={22}>
          <div style={{marginTop: 34, fontFamily: FONT.body, fontSize: 40, fontWeight: 500, color: C.dim}}>
            Safety 4.0 &amp; Endüstriyel Siber Güvenlik
          </div>
        </Rise>
      </div>

      {/* presenter card */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 760,
          display: 'flex',
          alignItems: 'stretch',
          opacity: card,
          transform: `translateY(${(1 - card) * 30}px)`,
        }}
      >
        <div style={{width: 8, background: C.red}} />
        <div style={{background: 'rgba(21,26,33,0.92)', padding: '22px 34px', border: `1px solid ${C.line}`}}>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 40, color: C.text}}>Hüseyin Enes Ertürk</div>
          <div style={{fontFamily: FONT.mono, fontSize: 24, color: C.dim, marginTop: 8, letterSpacing: 1}}>
            235541019 · Gece Şubesi
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
