import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {Background, Counter, HazardStripe, Kicker, Rise, TopBar, useEnter, useProgress} from '../components/ui';
import {C, FONT} from '../theme';

type Threat = {
  no: string;
  title: string;
  steps: [string, string, string, string, string];
  L: number;
  S: number;
  E: number;
  level: string;
  color: string;
  stamp?: boolean; // S=3 override (Lab 3 rule)
};

const STEP_LABELS = ['KİM', 'HANGİ KAPI', 'NE YAPAR', 'ZİNCİR', 'FİZİKSEL SONUÇ'];
const CARD_W = 318;
const GAP = 44;
const LEFT = 80;

const StepCard: React.FC<{i: number; text: string; delay: number; last: boolean}> = ({i, text, delay, last}) => {
  const frame = useCurrentFrame();
  const p = useEnter(delay, 16);
  const glitchOn = last && frame > delay + 6 && frame < delay + 26;
  const jx = glitchOn ? (random(`gx${frame}`) - 0.5) * 18 : 0;
  const color = last ? C.red : C.yellow;
  return (
    <div
      style={{
        position: 'absolute',
        left: LEFT + i * (CARD_W + GAP),
        top: 330,
        width: CARD_W,
        height: 230,
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px) translateX(${jx}px)`,
        background: last ? `${C.red}26` : 'rgba(21,26,33,0.92)',
        border: `2px solid ${last ? C.red : C.line}`,
        boxShadow: last ? `0 0 ${40 + 20 * Math.sin(frame / 5)}px ${C.red}66` : undefined,
        padding: '22px 24px',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
        <div
          style={{
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 18,
            color: '#111',
            background: color,
            padding: '3px 8px',
          }}
        >
          0{i + 1}
        </div>
        <div style={{fontFamily: FONT.mono, fontSize: 19, letterSpacing: 2, color, fontWeight: 700}}>{STEP_LABELS[i]}</div>
      </div>
      <div
        style={{
          marginTop: 22,
          fontFamily: last ? FONT.display : FONT.body,
          fontWeight: last ? 700 : 600,
          fontSize: last ? 36 : 28,
          lineHeight: 1.22,
          color: C.text,
          textShadow: glitchOn ? `3px 0 ${C.red}, -3px 0 #00E5FF` : undefined,
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Connector: React.FC<{i: number; delay: number}> = ({i, delay}) => {
  const p = useProgress(delay, delay + 8);
  const x = LEFT + (i + 1) * CARD_W + i * GAP;
  return (
    <svg style={{position: 'absolute', left: x, top: 430}} width={GAP} height={30}>
      <line x1={4} y1={15} x2={4 + (GAP - 14) * p} y2={15} stroke={C.yellow} strokeWidth={3} />
      {p > 0.95 ? <path d={`M${GAP - 14},6 L${GAP - 4},15 L${GAP - 14},24 z`} fill={C.yellow} /> : null}
    </svg>
  );
};

const Factor: React.FC<{k: string; label: string; v: number; delay: number; hot?: boolean}> = ({k, label, v, delay, hot}) => {
  const p = useEnter(delay);
  return (
    <div style={{opacity: p, textAlign: 'center', width: 150}}>
      <div style={{fontFamily: FONT.mono, fontSize: 22, color: hot ? C.red : C.dim, fontWeight: 700}}>{k}</div>
      <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 96, color: hot ? C.red : C.text, lineHeight: 1.05}}>
        <Counter to={v} delay={delay} dur={12} />
      </div>
      <div style={{fontFamily: FONT.body, fontSize: 20, color: C.dim}}>{label}</div>
    </div>
  );
};

const Op: React.FC<{c: string; delay: number}> = ({c, delay}) => (
  <div style={{opacity: useEnter(delay), fontFamily: FONT.mono, fontSize: 56, color: C.faint, marginTop: 18}}>{c}</div>
);

const ThreatScene: React.FC<{t: Threat; dur?: number}> = ({t, dur = 240}) => {
  const frame = useCurrentFrame();
  // animations are designed for ~8 s; compress them for shorter scenes so the stamp lands ~1.3 s before the end
  const k = Math.min(1, (dur - 40) / 190);
  const base = Math.round(14 * k);
  const stepDelay = (i: number) => base + Math.round(i * 16 * k);
  const scoreDelay = stepDelay(4) + Math.round(26 * k);
  const score = t.L * t.S * t.E;
  const bar = useProgress(scoreDelay + Math.round(36 * k), scoreDelay + Math.round(56 * k));
  const badge = useEnter(scoreDelay + Math.round(50 * k), 12);
  const stamp = useEnter(scoreDelay + Math.round(80 * k), 10);

  const zones = [
    {from: 1, to: 3, c: C.low, n: 'DÜŞÜK'},
    {from: 4, to: 8, c: C.medium, n: 'ORTA'},
    {from: 9, to: 17, c: C.high, n: 'YÜKSEK'},
    {from: 18, to: 27, c: C.critical, n: 'KRİTİK'},
  ];
  const BAR_W = 760;
  const markerX = ((score - 1) / 26) * BAR_W * bar;

  return (
    <AbsoluteFill>
      <Background tint={t.color} />
      <TopBar tag={`LAB 03 · THREAT & RISK · SENARYO ${t.no}`} color={C.yellow} />
      <HazardStripe height={14} offset={-frame * 2} style={{position: 'absolute', top: 96, left: 0, right: 0, opacity: 0.9}} />

      <div style={{position: 'absolute', left: LEFT, top: 150, display: 'flex', alignItems: 'baseline', gap: 28}}>
        <Rise delay={2}>
          <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 30, color: C.yellow, letterSpacing: 3}}>SENARYO {t.no}</div>
        </Rise>
        <Rise delay={6}>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 72, color: C.text, letterSpacing: -1}}>{t.title}</div>
        </Rise>
      </div>

      {t.steps.map((s, i) => (
        <StepCard key={i} i={i} text={s} delay={stepDelay(i)} last={i === 4} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Connector key={i} i={i} delay={stepDelay(i) + 10} />
      ))}

      {/* score row */}
      <div style={{position: 'absolute', left: LEFT, top: 620, display: 'flex', alignItems: 'flex-start', gap: 6}}>
        <Factor k="L" label="olasılık" v={t.L} delay={scoreDelay} />
        <Op c="×" delay={scoreDelay + 4} />
        <Factor k="S" label="şiddet" v={t.S} delay={scoreDelay + 8} hot={t.S === 3} />
        <Op c="×" delay={scoreDelay + 12} />
        <Factor k="E" label="maruziyet" v={t.E} delay={scoreDelay + 16} />
        <Op c="=" delay={scoreDelay + 22} />
        <div style={{opacity: useEnter(scoreDelay + 26), textAlign: 'center', width: 190}}>
          <div style={{fontFamily: FONT.mono, fontSize: 22, color: t.color, fontWeight: 700}}>SKOR</div>
          <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 120, color: t.color, lineHeight: 0.95}}>
            <Counter to={score} delay={scoreDelay + 26} dur={18} />
          </div>
        </div>
      </div>

      {/* risk scale */}
      <div style={{position: 'absolute', left: 1080, top: 660, width: BAR_W}}>
        <div style={{display: 'flex', height: 26, opacity: useEnter(scoreDelay + 30)}}>
          {zones.map((z) => (
            <div key={z.n} style={{flex: z.to - z.from + 1, background: z.c, opacity: 0.85, marginRight: 3}} />
          ))}
        </div>
        <div style={{display: 'flex', marginTop: 8, opacity: useEnter(scoreDelay + 30)}}>
          {zones.map((z) => (
            <div key={z.n} style={{flex: z.to - z.from + 1, fontFamily: FONT.mono, fontSize: 16, color: C.dim, whiteSpace: 'nowrap'}}>
              {z.n}
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: markerX - 12, top: -26, opacity: bar}}>
          <svg width={24} height={20}>
            <path d="M0,0 L24,0 L12,18 z" fill={C.text} />
          </svg>
        </div>
        <div
          style={{
            marginTop: 40,
            display: 'inline-block',
            transform: `scale(${0.7 + badge * 0.3})`,
            transformOrigin: 'left center',
            opacity: badge,
            fontFamily: FONT.display,
            fontWeight: 700,
            fontSize: 52,
            color: '#111',
            background: t.color,
            padding: '8px 28px',
          }}
        >
          {t.level}
        </div>
        {t.stamp ? (
          <div
            style={{
              position: 'absolute',
              left: 300,
              top: 92,
              opacity: stamp,
              transform: `rotate(-8deg) scale(${interpolate(stamp, [0, 1], [2.2, 1])})`,
              border: `6px solid ${C.red}`,
              color: C.red,
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 44,
              padding: '6px 22px',
              background: 'rgba(13,16,20,0.85)',
              letterSpacing: 2,
              whiteSpace: 'nowrap',
            }}
          >
            S=3 → ÖNE ALINIR
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const Threat1: React.FC<{dur?: number}> = ({dur}) => (
  <ThreatScene
    dur={dur}
    t={{
      no: '01',
      title: 'Kapak açık, şerit dönüyor',
      steps: [
        'Yetkisiz saldırgan',
        'Sürekli açık uzak servis bağlantısı',
        'Kapak emniyet kilidini yazılımdan kapatır',
        'Kapak açılır, 90 m/dk şerit durmaz',
        'El / kol kesilmesi',
      ],
      L: 2,
      S: 3,
      E: 3,
      level: 'KRİTİK',
      color: C.critical,
    }}
  />
);

export const Threat2: React.FC<{dur?: number}> = ({dur}) => (
  <ThreatScene
    dur={dur}
    t={{
      no: '02',
      title: 'Mengene aniden ilerliyor',
      steps: [
        'Zararlı yazılımlı bakım PC’si',
        'Yerel bakım portu / HMI ağı',
        'Besleme ve mengene sırasını değiştirir',
        'Operatör parçayı düzeltirken mengene ilerler',
        'El ezilmesi, sıkışma',
      ],
      L: 2,
      S: 3,
      E: 2,
      level: 'YÜKSEK',
      color: C.high,
    }}
  />
);

export const Threat3: React.FC<{dur?: number}> = ({dur}) => (
  <ThreatScene
    dur={dur}
    t={{
      no: '03',
      title: 'Düşük skor, en ağır sonuç',
      steps: [
        'Yetkisi kötüye kullanılan servis hesabı',
        'VPN bakım oturumu',
        'Hız limitini ve gerginlik duruş gecikmesini bozar',
        'Şerit kopar, motor geç durur',
        '4300 mm şerit fırlar',
      ],
      L: 1,
      S: 3,
      E: 1,
      level: 'DÜŞÜK*',
      color: C.low,
      stamp: true,
    }}
  />
);
