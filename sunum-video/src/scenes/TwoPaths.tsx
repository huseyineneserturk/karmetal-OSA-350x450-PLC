import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Kicker, Rise, TopBar, useEnter, useProgress} from '../components/ui';
import {C, FONT} from '../theme';

const BW = 350;
const BH = 120;

const Box: React.FC<{x: number; y: number; title: string; sub: string; color: string; delay: number; fill?: string}> = ({
  x,
  y,
  title,
  sub,
  color,
  delay,
  fill = C.panel,
}) => {
  const p = useEnter(delay);
  return (
    <g opacity={p} transform={`translate(${x}, ${y + (1 - p) * 20})`}>
      <rect width={BW} height={BH} rx={10} fill={fill} stroke={color} strokeWidth={2.5} />
      <rect width={8} height={BH} rx={2} fill={color} />
      <text x={30} y={52} fill={C.text} fontFamily={FONT.display} fontWeight={700} fontSize={30}>
        {title}
      </text>
      <text x={30} y={90} fill={C.dim} fontFamily={FONT.body} fontSize={21}>
        {sub}
      </text>
    </g>
  );
};

const Draw: React.FC<{d: string; color: string; from: number; to: number; width?: number; marker?: boolean}> = ({
  d,
  color,
  from,
  to,
  width = 3,
  marker = true,
}) => {
  const p = useProgress(from, to);
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
        markerEnd={marker && p > 0.98 ? `url(#arrow-${color.replace('#', '')})` : undefined}
      />
    </g>
  );
};

const Arrow: React.FC<{color: string}> = ({color}) => (
  <marker id={`arrow-${color.replace('#', '')}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
    <path d="M0,0 L10,5 L0,10 z" fill={color} />
  </marker>
);

export const TwoPaths: React.FC = () => {
  const frame = useCurrentFrame();
  const frameIn = useProgress(40, 70);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 4);
  const node = useEnter(95, 12);
  const threat = useProgress(120, 160);

  const yTop = 300;
  const yBot = 640;
  const xs = [140, 600, 1060];
  const NX = 1455; // digital intersection x

  return (
    <AbsoluteFill>
      <Background tint={C.yellow} />
      <TopBar tag="LAB 01 · SAFETY ARCHITECTURE" />

      <div style={{position: 'absolute', left: 140, top: 120}}>
        <Rise>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 64, color: C.text}}>
            İki yol, <span style={{color: C.yellow}}>tek dijital kapı</span>
          </div>
        </Rise>
      </div>

      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs>
          <Arrow color={C.dim} />
          <Arrow color={C.red} />
          <Arrow color={C.teal} />
          <Arrow color={C.yellow} />
        </defs>

        {/* labels */}
        <text x={140} y={yTop - 22} fill={C.dim} fontFamily={FONT.mono} fontSize={22} letterSpacing={3} opacity={useEnter(4)}>
          NORMAL KONTROL YOLU · ÜRETİM
        </text>

        {/* safety dashed frame */}
        <rect
          x={110}
          y={yBot - 40}
          width={1340}
          height={BH + 80}
          rx={14}
          fill={`${C.red}10`}
          stroke={C.red}
          strokeWidth={3}
          strokeDasharray="14 10"
          opacity={frameIn}
        />
        <text x={140} y={yBot - 58} fill={C.red} fontFamily={FONT.mono} fontWeight={700} fontSize={22} letterSpacing={3} opacity={frameIn}>
          SAFETY YOLU · İNSANI KORUR · AYRI
        </text>

        <Box x={xs[0]} y={yTop} title="Enkoder / Sensör" sub="boy · adet ölçümü" color={C.dim} delay={6} />
        <Box x={xs[1]} y={yTop} title="Normal PLC" sub="20 ölçü · 50 iş" color={C.dim} delay={12} />
        <Box x={xs[2]} y={yTop} title="İnvertör & Hidrolik" sub="4 kW şerit · mengene" color={C.dim} delay={18} />
        <Box x={1500} y={yTop} title="IPC / Uzak Erişim" sub="bakım · güncelleme" color={C.yellow} delay={60} fill="#1f1c10" />

        <Draw d={`M${xs[0] + BW},${yTop + BH / 2} L${xs[1] - 6},${yTop + BH / 2}`} color={C.dim} from={14} to={24} />
        <Draw d={`M${xs[1] + BW},${yTop + BH / 2} L${xs[2] - 6},${yTop + BH / 2}`} color={C.dim} from={20} to={30} />

        <Box x={xs[0]} y={yBot} title="Kapak / Şerit / E-Stop" sub="açılma · kopma · basınç" color={C.red} delay={44} />
        <Box x={xs[1]} y={yBot} title="Safety PLC / Röle" sub="emniyet kumandası" color={C.red} delay={52} />
        <Box x={xs[2]} y={yBot} title="STO / Kontaktör" sub="güç & tork kesme" color={C.red} delay={60} />
        <Box x={1500} y={yBot} title="SAFE STATE" sub="şerit & besleme durdu" color={C.teal} delay={78} fill="#0f201e" />

        <Draw d={`M${xs[0] + BW},${yBot + BH / 2} L${xs[1] - 6},${yBot + BH / 2}`} color={C.red} from={52} to={62} />
        <Draw d={`M${xs[1] + BW},${yBot + BH / 2} L${xs[2] - 6},${yBot + BH / 2}`} color={C.red} from={60} to={70} />
        <Draw d={`M${xs[2] + BW},${yBot + BH / 2} L${1500 - 6},${yBot + BH / 2}`} color={C.teal} from={74} to={86} />

        {/* remote access → PLC over the top, passing the digital intersection */}
        <Draw
          d={`M${1500 + BW / 2},${yTop} L${1500 + BW / 2},${yTop - 50} L${xs[1] + BW / 2},${yTop - 50} L${xs[1] + BW / 2},${yTop - 6}`}
          color={C.yellow}
          from={70}
          to={95}
        />

        {/* threat leak: intersection → safety PLC */}
        <path
          d={`M${NX},${yTop - 50} L${NX},500 Q${NX},530 ${NX - 30},530 L${xs[1] + BW / 2 + 30},530 Q${xs[1] + BW / 2},530 ${xs[1] + BW / 2},560 L${xs[1] + BW / 2},${yBot - 6}`}
          fill="none"
          stroke={C.yellow}
          strokeWidth={3}
          strokeDasharray="10 9"
          strokeDashoffset={-frame * 1.5}
          opacity={threat}
        />
        <g opacity={threat}>
          <rect x={930} y={460} width={420} height={46} rx={6} fill="#111" stroke={C.yellow} strokeWidth={2} />
          <text x={1140} y={491} textAnchor="middle" fill={C.yellow} fontFamily={FONT.mono} fontWeight={700} fontSize={21}>
            yetkisiz giriş → emniyet ayarı?
          </text>
        </g>

        {/* digital intersection node */}
        <g transform={`translate(${NX}, ${yTop - 50}) scale(${node})`}>
          <circle r={34 + pulse * 14} fill={C.yellow} opacity={0.18} />
          <circle r={22} fill={C.yellow} />
          <text y={9} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={26} fill="#111">
            !
          </text>
        </g>
        <text x={NX} y={yTop - 112} textAnchor="middle" fill={C.yellow} fontFamily={FONT.mono} fontWeight={700} fontSize={22} letterSpacing={2} opacity={node}>
          DİJİTAL KESİŞİM NOKTASI
        </text>
      </svg>

      <div style={{position: 'absolute', left: 140, top: 880, opacity: useEnter(130)}}>
        <Kicker color={C.dim} style={{fontSize: 20}}>
          SAFETY FUNCTION: KAPAK · ŞERİT KOPMA · GERGİNLİK · E-STOP → MOTOR + BESLEME DURUR
        </Kicker>
      </div>
    </AbsoluteFill>
  );
};
