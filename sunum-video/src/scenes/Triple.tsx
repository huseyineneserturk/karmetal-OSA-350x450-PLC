import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {Background, Counter, Rise, TopBar, useEnter, useProgress} from '../components/ui';
import {C, FONT} from '../theme';

const CW = 540;
const CL = 90;
const CG = 45;

const Card: React.FC<{i: number; delay: number; lab: string; title: string; color: string; children: React.ReactNode; footer: string}> = ({
  i,
  delay,
  lab,
  title,
  color,
  children,
  footer,
}) => {
  const p = useEnter(delay);
  const foot = useEnter(delay + 40);
  return (
    <div
      style={{
        position: 'absolute',
        left: CL + i * (CW + CG),
        top: 250,
        width: CW,
        height: 570,
        opacity: p,
        transform: `translateY(${(1 - p) * 60}px)`,
        background: 'rgba(21,26,33,0.92)',
        border: `1px solid ${C.line}`,
        borderTop: `4px solid ${color}`,
        padding: '28px 34px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{fontFamily: FONT.mono, fontSize: 20, letterSpacing: 3, color, fontWeight: 700}}>{lab}</div>
      <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 42, color: C.text, marginTop: 8}}>{title}</div>
      <div style={{marginTop: 26, height: 330}}>{children}</div>
      <div
        style={{
          opacity: foot,
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 31,
          color: '#111',
          background: color,
          padding: '12px 18px',
        }}
      >
        {footer}
      </div>
    </div>
  );
};

const Check: React.FC<{text: string; delay: number}> = ({text, delay}) => {
  const p = useEnter(delay, 14);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: p, marginTop: 16}}>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 6,
          border: `2px solid ${C.teal}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: C.teal,
          fontSize: 24,
          fontWeight: 700,
          transform: `scale(${p})`,
        }}
      >
        ✓
      </div>
      <div style={{fontFamily: FONT.body, fontSize: 26, color: C.text}}>{text}</div>
    </div>
  );
};

const Timeline: React.FC<{delay: number}> = ({delay}) => {
  const steps = [
    ['10:15', 'Tespit · operatör güvenli duruşa'],
    ['24 sa', 'CRA erken uyarı'],
    ['72 sa', 'Kök neden · etki · önlem'],
    ['14 gün', 'Son rapor · loglar korunur'],
  ];
  const line = useProgress(delay, delay + 40);
  return (
    <div style={{position: 'relative'}}>
      <div style={{position: 'absolute', left: 9, top: 14, width: 3, height: 240 * line, background: C.yellow}} />
      {steps.map(([t, d], i) => {
        const p = useEnter(delay + i * 10);
        return (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20, height: 80, opacity: p}}>
            <div style={{width: 21, height: 21, borderRadius: 99, background: C.yellow, zIndex: 1}} />
            <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 30, color: C.yellow, width: 120}}>{t}</div>
            <div style={{fontFamily: FONT.body, fontSize: 22, color: C.text, flex: 1}}>{d}</div>
          </div>
        );
      })}
    </div>
  );
};

const Gauge: React.FC<{delay: number}> = ({delay}) => {
  const drop = useProgress(delay + 10, delay + 40);
  const value = interpolate(drop, [0, 1], [97, 71]);
  const below = value < 90;
  const ang = (v: number) => Math.PI * (1 - v / 100); // 0..100 → left..right
  const R = 160;
  const cx = 230;
  const cy = 200;
  const pt = (v: number, r = R) => [cx + r * Math.cos(ang(v)), cy - r * Math.sin(ang(v))];
  const [tx1, ty1] = pt(90, R - 26);
  const [tx2, ty2] = pt(90, R + 26);
  const [nx, ny] = pt(value, R - 30);
  const [ax, ay] = pt(90);
  return (
    <div>
      <svg width={470} height={230} style={{overflow: 'visible'}}>
        <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${ax},${ay}`} fill="none" stroke={C.red} strokeWidth={22} opacity={0.6} />
        <path d={`M${ax},${ay} A${R},${R} 0 0 1 ${cx + R},${cy}`} fill="none" stroke={C.teal} strokeWidth={22} />
        <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke={C.text} strokeWidth={4} />
        <text x={tx2 - 10} y={ty2 - 14} textAnchor="middle" fill={C.text} fontFamily={FONT.mono} fontSize={20}>
          %90 eşik
        </text>
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={below ? C.red : C.text} strokeWidth={6} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={12} fill={C.text} />
      </svg>
      <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 36, color: below ? C.red : C.teal, marginTop: 6}}>
        güven %<Counter from={97} to={71} delay={delay + 10} dur={30} />
      </div>
      <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 26, color: C.red, marginTop: 6, opacity: below ? 1 : 0}}>
        → DUR · İNSANA SOR
      </div>
    </div>
  );
};

export const Triple: React.FC<{dur?: number}> = ({dur = 232}) => {
  const f = (x: number) => Math.round(x * dur);
  return (
    <AbsoluteFill>
      <Background tint={C.yellow} />
      <TopBar tag="LAB 05 · LAB 06 · LAB 07" color={C.yellow} />
      <div style={{position: 'absolute', left: CL, top: 130}}>
        <Rise>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 60, color: C.text}}>
            Zafiyet · Olay · Yapay zekâ
          </div>
        </Rise>
      </div>

      <Card i={0} delay={f(0.03)} lab="LAB 05 · SBOM / CVE / PATCH" title="CVSS 9.8 ≠ panik" color={C.teal} footer="Önce test, sonra yama">
        <div style={{fontFamily: FONT.body, fontSize: 24, color: C.dim}}>Etkiler mi? Üç şart:</div>
        <Check text="Bileşen PLC’de var" delay={f(0.08)} />
        <Check text="Sürüm etkileniyor" delay={f(0.12)} />
        <Check text="Açık ulaşılabilir" delay={f(0.16)} />
        <div style={{fontFamily: FONT.body, fontSize: 22, color: C.dim, marginTop: 26}}>
          Yama yoksa: uzak erişim kapalı + port engeli + izleme
        </div>
      </Card>

      <Card i={1} delay={f(0.3)} lab="LAB 06 · CRA INCIDENT" title="10:15 — yetkisiz erişim" color={C.yellow} footer="Önce emniyet, sonra kanıt">
        <Timeline delay={f(0.33)} />
      </Card>

      <Card i={2} delay={f(0.58)} lab="LAB 07 · AI FAIL-SAFE" title="Emin değilse kesmez" color={C.red} footer="Fail-safe · override · fallback">
        <Gauge delay={f(0.6)} />
      </Card>
    </AbsoluteFill>
  );
};
