import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, FONT} from '../theme';

/** 0→1 spring that starts at `delay` frames. */
export const useEnter = (delay = 0, damping = 18, durationInFrames?: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, mass: 0.7}, durationInFrames});
};

/** Linear progress between two frames, clamped and eased. */
export const useProgress = (from: number, to: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.33, 0, 0.2, 1),
  });
};

export const Rise: React.FC<{delay?: number; y?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  delay = 0,
  y = 40,
  children,
  style,
}) => {
  const p = useEnter(delay);
  return (
    <div style={{opacity: p, transform: `translateY(${(1 - p) * y}px)`, ...style}}>{children}</div>
  );
};

export const Background: React.FC<{tint?: string}> = ({tint = C.red}) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.4) % 80;
  return (
    <AbsoluteFill style={{backgroundColor: C.bg}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          backgroundPosition: `${drift}px ${drift}px`,
          opacity: 0.55,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 60% at 70% 40%, ${tint}22 0%, transparent 60%)`,
        }}
      />
      <AbsoluteFill
        style={{background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.65) 100%)'}}
      />
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.07, mixBlendMode: 'overlay'}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 7} />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Top bar shown on every scene: lab tag left, machine name right. */
export const TopBar: React.FC<{tag: string; color?: string}> = ({tag, color = C.red}) => {
  const p = useEnter(2);
  return (
    <div
      style={{
        position: 'absolute',
        top: 48,
        left: 80,
        right: 80,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: FONT.mono,
        fontSize: 20,
        letterSpacing: 3,
        color: C.dim,
        opacity: p,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 14, height: 14, background: color, boxShadow: `0 0 16px ${color}`}} />
        <span style={{color: C.text}}>{tag}</span>
      </div>
      <span>KARMETAL OSA 350x450 PLC · SAFETY 4.0</span>
    </div>
  );
};

export const HazardStripe: React.FC<{height?: number; style?: React.CSSProperties; offset?: number}> = ({
  height = 18,
  style,
  offset = 0,
}) => (
  <div
    style={{
      height,
      backgroundImage: `repeating-linear-gradient(-45deg, ${C.yellow} 0 22px, #111 22px 44px)`,
      backgroundPosition: `${offset}px 0`,
      ...style,
    }}
  />
);

export const Counter: React.FC<{to: number; from?: number; delay?: number; dur?: number; decimals?: number}> = ({
  to,
  from = 0,
  delay = 0,
  dur = 24,
  decimals = 0,
}) => {
  const p = useProgress(delay, delay + dur);
  const v = from + (to - from) * p;
  return <>{v.toFixed(decimals)}</>;
};

export const Chip: React.FC<{children: React.ReactNode; color?: string; delay?: number}> = ({
  children,
  color = C.teal,
  delay = 0,
}) => {
  const p = useEnter(delay, 14);
  return (
    <div
      style={{
        transform: `scale(${0.6 + p * 0.4})`,
        opacity: p,
        padding: '14px 26px',
        borderRadius: 999,
        border: `2px solid ${color}`,
        background: `${color}1F`,
        color: C.text,
        fontFamily: FONT.body,
        fontWeight: 600,
        fontSize: 28,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  );
};

/** Small uppercase label. */
export const Kicker: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({
  children,
  color = C.red,
  style,
}) => (
  <div style={{fontFamily: FONT.mono, fontSize: 22, letterSpacing: 4, color, fontWeight: 700, ...style}}>
    {children}
  </div>
);
