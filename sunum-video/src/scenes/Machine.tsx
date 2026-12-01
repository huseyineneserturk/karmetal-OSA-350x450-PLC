import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Background, Counter, Kicker, Rise, TopBar, useEnter, useProgress} from '../components/ui';
import {C, FONT} from '../theme';

const IMG_W = 1000;
const IMG_H = (IMG_W * 1296) / 1440;
const IMG_X = 820;
const IMG_Y = 130;

type Stat = {value: React.ReactNode; unit: string; label: string};

const StatCard: React.FC<{s: Stat; delay: number}> = ({s, delay}) => {
  const p = useEnter(delay);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateX(${(1 - p) * -40}px)`,
        background: 'rgba(21,26,33,0.85)',
        border: `1px solid ${C.line}`,
        borderTop: `3px solid ${C.red}`,
        padding: '20px 24px',
        width: 310,
      }}
    >
      <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 50, color: C.text, lineHeight: 1}}>
        {s.value}
        <span style={{fontSize: 24, color: C.red, marginLeft: 8}}>{s.unit}</span>
      </div>
      <div style={{fontFamily: FONT.body, fontSize: 22, color: C.dim, marginTop: 10}}>{s.label}</div>
    </div>
  );
};

const Callout: React.FC<{x: number; y: number; label: string; dx: number; dy: number; delay: number}> = ({
  x,
  y,
  label,
  dx,
  dy,
  delay,
}) => {
  const frame = useCurrentFrame();
  const p = useProgress(delay, delay + 14);
  const px = IMG_X + x * IMG_W;
  const py = IMG_Y + y * IMG_H;
  const pulse = 1 + 0.35 * Math.sin((frame - delay) / 5);
  return (
    <>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <line
          x1={px}
          y1={py}
          x2={px + dx * p}
          y2={py + dy * p}
          stroke={C.yellow}
          strokeWidth={2.5}
        />
        <circle cx={px} cy={py} r={9 * (p > 0 ? pulse : 0)} fill="none" stroke={C.yellow} strokeWidth={2} opacity={p} />
        <circle cx={px} cy={py} r={5} fill={C.yellow} opacity={p} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: px + dx + (dx < 0 ? -12 : 12),
          top: py + dy - 22,
          transform: dx < 0 ? 'translateX(-100%)' : undefined,
          opacity: useProgress(delay + 10, delay + 20),
          fontFamily: FONT.mono,
          fontSize: 22,
          fontWeight: 700,
          color: '#111',
          background: C.yellow,
          padding: '8px 14px',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </div>
    </>
  );
};

export const Machine: React.FC = () => {
  const frame = useCurrentFrame();
  const img = useEnter(0, 22);
  const stats: Stat[] = [
    {value: <Counter to={4} delay={14} dur={18} />, unit: 'kW', label: 'Ana motor gücü'},
    {value: <><Counter to={25} delay={22} />–<Counter to={90} delay={22} /></>, unit: 'm/dk', label: 'İnvertörlü kesme hızı'},
    {value: <Counter to={4300} delay={30} />, unit: 'mm', label: 'Şerit uzunluğu'},
    {value: <>Ø<Counter to={350} delay={38} /></>, unit: 'mm', label: 'Yuvarlak kesim kapasitesi'},
    {value: <><Counter to={20} delay={46} /> / <Counter to={50} delay={46} /></>, unit: '', label: 'Kesim ölçüsü / iş listesi'},
    {value: <>~<Counter to={995} delay={54} /></>, unit: 'kg', label: 'Makine ağırlığı'},
  ];

  return (
    <AbsoluteFill>
      <Background />
      <TopBar tag="MAKİNE · KARMETAL OSA 350x450 PLC" />

      <Img
        src={staticFile('machine.png')}
        style={{
          position: 'absolute',
          left: IMG_X,
          top: IMG_Y,
          width: IMG_W,
          opacity: img,
          transform: `scale(${1.02 + frame * 0.0004})`,
          transformOrigin: '40% 45%',
          filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.7))',
        }}
      />
      <Callout x={0.25} y={0.47} dx={-60} dy={320} label="PLC PANELİ + E-STOP" delay={70} />
      <Callout x={0.6} y={0.38} dx={150} dy={-250} label="ŞERİT · 4300×34×1,1 mm" delay={90} />
      <Callout x={0.48} y={0.43} dx={10} dy={270} label="HİDROLİK MENGENE" delay={110} />

      <div style={{position: 'absolute', left: 110, top: 150}}>
        <Rise delay={2}>
          <Kicker>TAM OTOMATİK ŞERİT TESTERE</Kicker>
        </Rise>
        <Rise delay={6}>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 78, color: C.text, marginTop: 14, lineHeight: 1}}>
            Makineyi tanıyalım
          </div>
        </Rise>
        <div style={{display: 'grid', gridTemplateColumns: '310px 310px', gap: 22, marginTop: 50}}>
          {stats.map((s, i) => (
            <StatCard key={i} s={s} delay={12 + i * 8} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
