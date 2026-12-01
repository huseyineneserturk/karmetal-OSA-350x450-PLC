import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Background, Kicker, Rise, useEnter} from '../components/ui';
import {C, FONT} from '../theme';

const Word: React.FC<{w: string; i: number; hot?: boolean; strike?: boolean}> = ({w, i, hot, strike}) => {
  const p = useEnter(6 + i * 3, 16);
  return (
    <span
      style={{
        display: 'inline-block',
        marginRight: 22,
        opacity: p,
        transform: `translateY(${(1 - p) * 30}px)`,
        color: hot ? C.red : strike ? C.faint : C.text,
        textDecoration: strike ? 'line-through' : undefined,
        textDecorationThickness: 5,
      }}
    >
      {w}
    </span>
  );
};

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const card = useEnter(60);
  const words: {w: string; hot?: boolean; strike?: boolean}[] = [
    {w: 'Burada'},
    {w: 'siber'},
    {w: 'güvenlik,'},
    {w: 'verinin', strike: true},
    {w: 'değil,'},
    {w: 'operatörün'},
    {w: 'elinin', hot: true},
    {w: 'güvenliğidir.'},
  ];
  return (
    <AbsoluteFill>
      <Background />
      <Img
        src={staticFile('machine.png')}
        style={{
          position: 'absolute',
          right: -200,
          top: 120,
          width: 1100,
          opacity: 0.16,
          filter: 'grayscale(1)',
          transform: `scale(${1 + frame * 0.0005})`,
        }}
      />
      <div style={{position: 'absolute', left: 140, top: 210, width: 1500}}>
        <Rise>
          <Kicker>SONUÇ</Kicker>
        </Rise>
        <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 92, lineHeight: 1.12, marginTop: 30, letterSpacing: -1}}>
          {words.map((x, i) => (
            <Word key={i} i={i} {...x} />
          ))}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 680,
          display: 'flex',
          alignItems: 'center',
          gap: 40,
          opacity: card,
          transform: `translateY(${(1 - card) * 30}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'stretch'}}>
          <div style={{width: 8, background: C.red}} />
          <div style={{background: 'rgba(21,26,33,0.92)', padding: '20px 32px', border: `1px solid ${C.line}`}}>
            <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 38, color: C.text}}>Hüseyin Enes Ertürk</div>
            <div style={{fontFamily: FONT.mono, fontSize: 23, color: C.dim, marginTop: 6}}>235541019 · Gece Şubesi</div>
          </div>
        </div>
        <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 56, color: C.teal}}>Teşekkürler.</div>
      </div>
    </AbsoluteFill>
  );
};
