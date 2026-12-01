import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background, Chip, Kicker, Rise, TopBar, useEnter, useProgress} from '../components/ui';
import {C, FONT} from '../theme';

const ZW = 300;
const ZH = 230;
const ZG = 52;
const ZL = 110;
const ZT = 300;

const zones = [
  {n: 'Kurumsal', a: 'Ofis · ERP · e-posta'},
  {n: 'DMZ', a: 'Jump Server · VPN'},
  {n: 'Bakım & İzleme', a: 'Mühendislik PC · SCADA'},
  {n: 'Makine Kontrol', a: 'OSA PLC · HMI · İnvertör'},
  {n: 'Safety Zone', a: 'Safety PLC / Röle'},
];

const zx = (i: number) => ZL + i * (ZW + ZG);

const Lock: React.FC<{x: number; y: number; p: number; color: string}> = ({x, y, p, color}) => (
  <g transform={`translate(${x},${y}) scale(${p})`} opacity={p}>
    <rect x={-16} y={-4} width={32} height={26} rx={4} fill={color} />
    <path d="M-9,-4 L-9,-13 A9,9 0 0 1 9,-13 L9,-4" fill="none" stroke={color} strokeWidth={4} />
  </g>
);

export const Defense: React.FC<{dur?: number}> = ({dur = 376}) => {
  const frame = useCurrentFrame();
  const f = (x: number) => Math.round(x * dur); // timing as fraction of scene length
  const locks = useProgress(f(0.12), f(0.18));
  const atk1 = useProgress(f(0.18), f(0.28));
  const atk2 = useProgress(f(0.66), f(0.78));
  const shield = useEnter(f(0.76), 10);
  const chips = ['Jump Server', 'VPN', 'MFA', 'Kişisel Hesap', 'Tam Oturum Kaydı', 'Varsayılan Kapalı'];

  // attacker 1: comes from the left edge, blocked at gate Kurumsal→DMZ
  const gate1 = zx(1) - ZG / 2;
  const a1x = interpolate(atk1, [0, 1], [-40, gate1 - 14]);
  const blocked1 = atk1 >= 1 ? 1 : 0;
  const x1Fade = interpolate(frame, [f(0.28), f(0.36)], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // attacker 2: already inside Makine Kontrol, pushes toward Safety Zone, stopped by the shield
  const gate4 = zx(4) - ZG / 2;
  const a2x = interpolate(atk2, [0, 1], [zx(3) + 40, gate4 - 14]);
  const glow = 0.5 + 0.5 * Math.sin(frame / 5);

  return (
    <AbsoluteFill>
      <Background tint={C.teal} />
      <TopBar tag="LAB 02 + LAB 04 · ZONE / CONDUIT · SECURE REMOTE ACCESS" color={C.teal} />

      <div style={{position: 'absolute', left: ZL, top: 130}}>
        <Rise>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 64, color: C.text}}>
            Savunma: <span style={{color: C.teal}}>iki katman</span>
          </div>
        </Rise>
      </div>

      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {zones.map((z, i) => {
          const p = useEnter(4 + i * 6);
          const safety = i === 4;
          const col = safety ? C.teal : C.dim;
          return (
            <g key={z.n} opacity={p} transform={`translate(${zx(i)}, ${ZT + (1 - p) * 30})`}>
              <rect
                width={ZW}
                height={ZH}
                rx={12}
                fill={safety ? '#0f2421' : C.panel}
                stroke={col}
                strokeWidth={safety ? 3 : 2}
                style={safety ? {filter: `drop-shadow(0 0 ${12 + shield * 30 * glow}px ${C.teal})`} : undefined}
              />
              <text x={24} y={44} fill={col} fontFamily={FONT.mono} fontSize={18} fontWeight={700} letterSpacing={2}>
                ZONE {i + 1}
              </text>
              <text x={24} y={98} fill={C.text} fontFamily={FONT.display} fontWeight={700} fontSize={34}>
                {z.n}
              </text>
              <text x={24} y={140} fill={C.dim} fontFamily={FONT.body} fontSize={20}>
                {z.a}
              </text>
              {safety ? (
                <text x={24} y={200} fill={C.teal} fontFamily={FONT.mono} fontSize={18} fontWeight={700}>
                  DIŞARIDAN YAZMA YOK
                </text>
              ) : null}
            </g>
          );
        })}

        {/* conduits */}
        {[1, 2, 3, 4].map((i) => {
          const gx = zx(i) - ZG / 2;
          return (
            <g key={i}>
              <line x1={gx} y1={ZT + 20} x2={gx} y2={ZT + ZH - 20} stroke={C.teal} strokeWidth={3} strokeDasharray="6 8" opacity={locks} />
              <Lock x={gx} y={ZT + ZH / 2 - 8} p={locks} color={C.teal} />
            </g>
          );
        })}

        {/* attacker 1 */}
        <g opacity={x1Fade * (atk1 > 0 ? 1 : 0)}>
          <circle cx={a1x} cy={ZT + ZH + 40} r={14} fill={C.red} />
          <text x={a1x} y={ZT + ZH + 80} fill={C.red} textAnchor="middle" fontFamily={FONT.mono} fontSize={18} fontWeight={700}>
            {blocked1 ? 'ENGELLENDİ' : 'SALDIRGAN'}
          </text>
        </g>

        {/* attacker 2 inside, stopped by safety shield */}
        <g opacity={atk2 > 0 ? 1 : 0}>
          <circle cx={a2x} cy={ZT + ZH + 40} r={14} fill={C.red} />
          <text x={zx(3) + 40} y={ZT + ZH + 80} fill={C.red} fontFamily={FONT.mono} fontSize={18} fontWeight={700}>
            İÇERİ GİRSE BİLE…
          </text>
        </g>
        <g transform={`translate(${gate4}, ${ZT + ZH + 40}) scale(${shield})`} opacity={shield}>
          <path d="M0,-34 L28,-22 L28,4 C28,22 14,32 0,38 C-14,32 -28,22 -28,4 L-28,-22 Z" fill={C.teal} />
          <path d="M-11,2 L-3,10 L12,-8" fill="none" stroke="#0D1014" strokeWidth={5} />
        </g>
      </svg>

      {/* principles */}
      <div style={{position: 'absolute', left: ZL, top: 650}}>
        <Kicker color={C.teal} style={{opacity: useEnter(f(0.3))}}>
          KATMAN 1 · ERİŞİM GÜVENLİĞİ
        </Kicker>
        <div style={{display: 'flex', gap: 18, marginTop: 20, flexWrap: 'wrap', width: 1700}}>
          {chips.map((c, i) => (
            <Chip key={c} delay={f(0.32) + i * Math.round(f(0.3) / 6)}>
              {c}
            </Chip>
          ))}
        </div>
        <Kicker color={C.teal} style={{marginTop: 40, opacity: shield}}>
          KATMAN 2 · EMNİYET BAĞIMSIZLIĞI — saldırgan girse bile insan korunur
        </Kicker>
      </div>
    </AbsoluteFill>
  );
};
