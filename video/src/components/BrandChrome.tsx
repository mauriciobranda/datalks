import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BRAND_COLORS, BRAND_IDENTITY} from '../theme/tokens';

export const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

export interface CaptionItem {
  start: number;
  end: number;
  text: string;
}

export const Scene: React.FC<{
  start: number;
  end: number;
  children: React.ReactNode;
}> = ({start, end, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const startF = Math.round(start * fps);
  const endF = Math.round(end * fps);
  const opacity = Math.min(
    interpolate(frame, [startF, startF + 12], [0, 1], CLAMP),
    interpolate(frame, [endF - 12, endF], [1, 0], CLAMP),
  );
  if (frame < startF || frame > endF) return null;
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

export const Topography: React.FC<{
  dark?: boolean;
  strokeColor?: string;
  opacity?: number;
}> = ({dark, strokeColor, opacity = 0.13}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const shift = interpolate(frame, [0, durationInFrames], [0, 140]);
  const stroke = strokeColor ?? (dark ? BRAND_COLORS.cream : BRAND_COLORS.basalt);

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{position: 'absolute', inset: 0, opacity}}
    >
      <g
        fill="none"
        stroke={stroke}
        strokeWidth="3"
        transform={`translate(${(shift % 80) - 80} 0)`}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M ${-160 + i * 50} ${230 + i * 205} C 80 ${80 + i * 210}, 260 ${420 + i * 120}, 510 ${240 + i * 210} S 860 ${360 + i * 180}, 1240 ${170 + i * 230}`}
          />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <ellipse
            key={`e-${i}`}
            cx={840 - i * 120}
            cy={330 + i * 390}
            rx={250 - i * 32}
            ry={150 - i * 18}
          />
        ))}
      </g>
    </svg>
  );
};

export const SourceFooter: React.FC<{
  source: string;
  period: string;
  dark: boolean;
}> = ({source, period, dark}) => (
  <div
    style={{
      position: 'absolute',
      left: 74,
      right: 74,
      bottom: 58,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: 21,
      fontWeight: 600,
      letterSpacing: 0.2,
      color: dark ? 'rgba(255,253,248,0.82)' : 'rgba(37,42,46,0.76)',
      zIndex: 50,
    }}
  >
    <span>{source}</span>
    <span>{period}</span>
  </div>
);

export const Caption: React.FC<{items: readonly CaptionItem[]}> = ({items}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const item = items.find(({start, end}) => time >= start && time <= end);
  if (!item) return null;

  const opacity = Math.min(
    interpolate(time, [item.start, item.start + 0.14], [0, 1], CLAMP),
    interpolate(time, [item.end - 0.16, item.end], [1, 0], CLAMP),
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 72,
        right: 72,
        bottom: 148,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 60,
        opacity,
      }}
    >
      <div
        style={{
          maxWidth: 900,
          padding: '18px 26px 20px',
          borderRadius: 22,
          background: 'rgba(18,20,23,0.9)',
          color: BRAND_COLORS.white,
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.18,
          textAlign: 'center',
          boxShadow: '0 14px 44px rgba(0,0,0,0.22)',
        }}
      >
        {item.text}
      </div>
    </div>
  );
};

export const Kicker: React.FC<{
  children: React.ReactNode;
  dark?: boolean;
  lightAccent?: string;
}> = ({children, dark, lightAccent}) => (
  <div
    style={{
      fontSize: 25,
      fontWeight: 800,
      letterSpacing: 3.2,
      textTransform: 'uppercase',
      color: dark ? BRAND_COLORS.gold : (lightAccent ?? BRAND_COLORS.basalt),
      marginBottom: 24,
    }}
  >
    {children}
  </div>
);

export const CountUp: React.FC<{
  from?: number;
  to: number;
  startSec: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}> = ({
  from = 0,
  to,
  startSec,
  durationFrames = 42,
  prefix = '',
  suffix = '',
  decimals = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(startSec * fps));
  const value = interpolate(local, [0, durationFrames], [from, to], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <>
      {prefix}
      {value.toLocaleString('pt-BR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </>
  );
};

const SoundwaveBadge: React.FC<{localFrame: number}> = ({localFrame}) => {
  const bars = [0.35, 0.72, 1.0, 0.58, 0.86, 0.44, 0.76, 0.3];
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        height: 54,
        marginBottom: 28,
      }}
    >
      {bars.map((base, i) => {
        const wave = 0.55 + 0.45 * Math.sin(localFrame * 0.18 + i * 0.85);
        const h = Math.round(14 + base * wave * 40);
        return (
          <div
            key={i}
            style={{
              width: 9,
              height: h,
              borderRadius: 6,
              background: i % 2 === 0 ? BRAND_COLORS.gold : BRAND_COLORS.cream,
              opacity: 0.92,
            }}
          />
        );
      })}
    </div>
  );
};

export const BrandOutro: React.FC<{
  seriesLabel: string;
  ctaQuestion?: string;
  primaryColor: string;
  startSec: number;
  children?: React.ReactNode;
}> = ({seriesLabel, ctaQuestion, primaryColor, startSec, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(startSec * fps));
  const p = spring({frame: local, fps, config: {damping: 13, stiffness: 80}});

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${primaryColor} 0%, ${BRAND_COLORS.basalt} 76%)`,
        color: BRAND_COLORS.white,
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.2} />
      <div
        style={{
          position: 'absolute',
          left: 75,
          right: 75,
          top: 320,
          textAlign: 'center',
          transform: `scale(${0.86 + p * 0.14})`,
          opacity: p,
        }}
      >
        <SoundwaveBadge localFrame={local} />
        <div
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: BRAND_COLORS.gold,
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          {seriesLabel}
        </div>
        <div
          style={{
            fontSize: 122,
            fontWeight: 800,
            lineHeight: 0.92,
            letterSpacing: -5,
            marginTop: 22,
          }}
        >
          Da<span style={{color: BRAND_COLORS.gold}}>ta</span>lks
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            color: BRAND_COLORS.cream,
            marginTop: 34,
          }}
        >
          {BRAND_IDENTITY.tagline}
        </div>
      </div>

      {ctaQuestion ? (
        <div
          style={{
            position: 'absolute',
            left: 90,
            right: 90,
            top: 905,
            borderTop: `3px solid ${BRAND_COLORS.gold}`,
            paddingTop: 34,
            fontSize: 38,
            lineHeight: 1.2,
            textAlign: 'center',
            fontWeight: 700,
            zIndex: 10,
          }}
        >
          {ctaQuestion}
        </div>
      ) : null}

      {children}
    </AbsoluteFill>
  );
};
