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
  handle: string;
  dark: boolean;
}> = ({source, handle, dark}) => (
  <div
    style={{
      position: 'absolute',
      left: 68,
      right: 68,
      bottom: 54,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: 24,
      fontWeight: 600,
      letterSpacing: 0.1,
      color: dark ? 'rgba(255,253,248,0.84)' : 'rgba(37,42,46,0.78)',
      zIndex: 50,
    }}
  >
    <span>{source}</span>
    <span
      style={{
        fontWeight: 800,
        color: dark ? BRAND_COLORS.gold : '#712B52',
      }}
    >
      {handle}
    </span>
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
        left: 64,
        right: 64,
        bottom: 142,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 60,
        opacity,
      }}
    >
      <div
        style={{
          maxWidth: 940,
          padding: '18px 28px 20px',
          borderRadius: 24,
          background: 'rgba(18,20,23,0.9)',
          color: BRAND_COLORS.white,
          fontSize: 36,
          fontWeight: 700,
          lineHeight: 1.2,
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
      fontSize: 28,
      fontWeight: 800,
      letterSpacing: 3.2,
      textTransform: 'uppercase',
      color: dark ? BRAND_COLORS.gold : (lightAccent ?? BRAND_COLORS.basalt),
      marginBottom: 18,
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
        height: 56,
        marginBottom: 24,
      }}
    >
      {bars.map((base, i) => {
        const wave = 0.55 + 0.45 * Math.sin(localFrame * 0.18 + i * 0.85);
        const h = Math.round(14 + base * wave * 42);
        return (
          <div
            key={i}
            style={{
              width: 10,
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
  ctaTitle: string;
  ctaSubtitle: string;
  sourceUrl: string;
  primaryColor: string;
  startSec: number;
  children?: React.ReactNode;
}> = ({ctaTitle, ctaSubtitle, sourceUrl, primaryColor, startSec, children}) => {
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
          left: 72,
          right: 72,
          top: 255,
          textAlign: 'center',
          transform: `scale(${0.86 + p * 0.14})`,
          opacity: p,
        }}
      >
        <SoundwaveBadge localFrame={local} />
        <div
          style={{
            fontSize: 134,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: -4,
            marginTop: 8,
          }}
        >
          Da<span style={{color: BRAND_COLORS.gold}}>ta</span>lks
        </div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 600,
            color: BRAND_COLORS.cream,
            marginTop: 22,
          }}
        >
          {BRAND_IDENTITY.tagline}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 76,
          right: 76,
          top: 725,
          borderTop: `3px solid ${BRAND_COLORS.gold}`,
          paddingTop: 34,
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        <div style={{fontSize: 48, fontWeight: 800, color: BRAND_COLORS.white, lineHeight: 1.1}}>
          {ctaTitle}
        </div>
        <div
          style={{
            fontSize: 31,
            fontWeight: 500,
            color: BRAND_COLORS.cream,
            marginTop: 18,
            lineHeight: 1.3,
          }}
        >
          {ctaSubtitle}
        </div>
        <div
          style={{
            marginTop: 38,
            padding: '18px 24px',
            borderRadius: 18,
            background: 'rgba(255,253,248,0.08)',
            border: '1px solid rgba(255,253,248,0.16)',
            fontSize: 25,
            fontWeight: 600,
            color: BRAND_COLORS.cream,
          }}
        >
          Fonte deste vídeo:{' '}
          <span style={{color: BRAND_COLORS.gold, fontWeight: 700}}>{sourceUrl}</span>
        </div>
      </div>

      {children}
    </AbsoluteFill>
  );
};
