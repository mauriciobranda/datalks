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
  fadeFrames?: number;
  transition?: 'blur' | 'fade' | 'cut';
  children: React.ReactNode;
}> = ({start, end, fadeFrames = 9, transition = 'blur', children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const startF = Math.round(start * fps);
  const endF = Math.round(end * fps);
  if (frame < startF || frame > endF) return null;
  if (transition === 'cut' || fadeFrames <= 0) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const enter = interpolate(frame, [startF, startF + fadeFrames], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(frame, [endF - fadeFrames, endF], [1, 0], {
    ...CLAMP,
    easing: Easing.in(Easing.cubic),
  });
  const opacity = Math.min(enter, exit);

  if (transition === 'fade') {
    return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
  }

  // Speed-Blur Seam: subtle directional blur + momentum across cuts
  const blurIn = (1 - enter) * 7;
  const blurOut = (1 - exit) * 7;
  const blur = Math.max(blurIn, blurOut);
  const shiftY = (1 - enter) * 24 - (1 - exit) * 20;
  const scale = 1 + (1 - enter) * 0.018;

  return (
    <AbsoluteFill
      style={{
        opacity,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
        transform: `translateY(${shiftY.toFixed(1)}px) scale(${scale.toFixed(4)})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const GRAIN_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E";

export const PaperGrainOverlay: React.FC<{opacity?: number}> = ({opacity = 0.045}) => (
  <AbsoluteFill
    style={{
      backgroundImage: `url("${GRAIN_SVG}")`,
      backgroundRepeat: 'repeat',
      opacity,
      mixBlendMode: 'overlay',
      pointerEvents: 'none',
      zIndex: 90,
    }}
  />
);

export const PhysicalEntrance: React.FC<{
  startSec: number;
  delaySec?: number;
  device?: 'riseSnap' | 'heavyDrop' | 'clipReveal';
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({startSec, delaySec = 0, device = 'riseSnap', children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round((startSec + delaySec) * fps));

  if (device === 'clipReveal') {
    const p = interpolate(local, [0, 14], [0, 1], {
      ...CLAMP,
      easing: Easing.out(Easing.exp),
    });
    return (
      <div
        style={{
          ...style,
          clipPath: `inset(0 ${((1 - p) * 100).toFixed(1)}% 0 0)`,
          opacity: Math.min(1, p * 2.5),
        }}
      >
        {children}
      </div>
    );
  }

  const p = spring({
    frame: local,
    fps,
    config:
      device === 'heavyDrop'
        ? {damping: 12, stiffness: 148}
        : {damping: 14, stiffness: 125},
  });

  const y = device === 'heavyDrop' ? (1 - p) * -72 : (1 - p) * 56;
  const scale = device === 'heavyDrop' ? 1 + (1 - p) * 0.08 : 0.96 + p * 0.04;

  return (
    <div
      style={{
        ...style,
        opacity: Math.min(1, p * 1.4),
        transform: `translateY(${y.toFixed(1)}px) scale(${scale.toFixed(4)})`,
      }}
    >
      {children}
    </div>
  );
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
    <span style={{fontVariantNumeric: 'lining-nums tabular-nums'}}>
      {prefix}
      {value.toLocaleString('pt-BR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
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

const BrandWordmark: React.FC<{fontSize?: number}> = ({fontSize = 114}) => (
  <div
    style={{
      fontSize,
      fontWeight: 800,
      lineHeight: 0.96,
      letterSpacing: -3.2,
      marginTop: 8,
    }}
  >
    Data<span style={{color: BRAND_COLORS.gold}}>Talks</span>
    <span style={{color: BRAND_COLORS.cream, fontWeight: 700}}>.ia</span>
  </div>
);

const ActionIconsRow: React.FC = () => {
  const iconBoxStyle: React.CSSProperties = {
    width: 102,
    height: 102,
    borderRadius: '50%',
    background: 'rgba(255,253,248,0.09)',
    border: `2px solid ${BRAND_COLORS.gold}88`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 14px 32px rgba(0,0,0,0.22)',
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 44,
        marginTop: 48,
      }}
    >
      {/* Curtir */}
      <div style={iconBoxStyle}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={BRAND_COLORS.gold} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      </div>
      {/* Salvar */}
      <div style={iconBoxStyle}>
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke={BRAND_COLORS.cream} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
        </svg>
      </div>
      {/* Compartilhar */}
      <div style={iconBoxStyle}>
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke={BRAND_COLORS.gold} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      </div>
    </div>
  );
};

export const BrandIntro: React.FC<{
  prompt?: string;
  primaryColor?: string;
  startSec?: number;
}> = ({
  prompt = 'Bora traduzir mais dados?',
  primaryColor = '#712B52',
  startSec = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(startSec * fps));
  const logoIn = spring({frame: local, fps, config: {damping: 13, stiffness: 95}});
  const promptIn = spring({
    frame: Math.max(0, local - 10),
    fps,
    config: {damping: 14, stiffness: 88},
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 34%, ${primaryColor}55 0%, ${BRAND_COLORS.basalt} 68%)`,
        color: BRAND_COLORS.white,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 64px 260px',
        textAlign: 'center',
      }}
    >
      <Topography dark opacity={0.18} />
      <div
        style={{
          transform: `scale(${0.86 + logoIn * 0.14})`,
          opacity: logoIn,
          zIndex: 10,
        }}
      >
        <SoundwaveBadge localFrame={local} />
        <BrandWordmark fontSize={114} />
        <div
          style={{
            fontSize: 34,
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
          marginTop: 72,
          padding: '24px 40px',
          borderRadius: 28,
          background: 'rgba(217,154,50,0.14)',
          border: `2px solid ${BRAND_COLORS.gold}`,
          opacity: promptIn,
          transform: `translateY(${(1 - promptIn) * 28}px)`,
          zIndex: 10,
        }}
      >
        <div style={{fontSize: 44, fontWeight: 800, color: BRAND_COLORS.white}}>
          {prompt}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 58,
          fontSize: 30,
          fontWeight: 800,
          color: BRAND_COLORS.gold,
          letterSpacing: 0.6,
          zIndex: 10,
        }}
      >
        {BRAND_IDENTITY.handle}
      </div>
    </AbsoluteFill>
  );
};

export const BrandOutro: React.FC<{
  primaryColor?: string;
  startSec: number;
  children?: React.ReactNode;
}> = ({
  primaryColor = '#712B52',
  startSec,
  children,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(startSec * fps));
  const p = spring({frame: local, fps, config: {damping: 13, stiffness: 80}});
  const ctaIn = spring({
    frame: Math.max(0, local - 14),
    fps,
    config: {damping: 14, stiffness: 85},
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${primaryColor} 0%, ${BRAND_COLORS.basalt} 76%)`,
        color: BRAND_COLORS.white,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 68px 180px',
        textAlign: 'center',
      }}
    >
      <Topography dark opacity={0.2} />
      <div
        style={{
          transform: `scale(${0.86 + p * 0.14})`,
          opacity: p,
          zIndex: 10,
        }}
      >
        <SoundwaveBadge localFrame={local} />
        <BrandWordmark fontSize={120} />
        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            color: BRAND_COLORS.cream,
            marginTop: 26,
          }}
        >
          {BRAND_IDENTITY.tagline}
        </div>
      </div>

      <div
        style={{
          width: '100%',
          marginTop: 72,
          borderTop: `3px solid ${BRAND_COLORS.gold}`,
          paddingTop: 20,
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 28}px)`,
          zIndex: 10,
        }}
      >
        <ActionIconsRow />
        <div
          style={{
            display: 'inline-block',
            marginTop: 58,
            padding: '18px 48px',
            borderRadius: 999,
            background: 'rgba(217,154,50,0.18)',
            border: `2px solid ${BRAND_COLORS.gold}`,
            fontSize: 44,
            fontWeight: 800,
            color: BRAND_COLORS.gold,
            letterSpacing: 0.5,
          }}
        >
          {BRAND_IDENTITY.handle}
        </div>
      </div>

      {children}
    </AbsoluteFill>
  );
};
