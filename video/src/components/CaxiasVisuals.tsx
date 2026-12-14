import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND_COLORS, SERIES_PALETTES} from '../theme/tokens';
import {CLAMP} from './BrandChrome';

const P = SERIES_PALETTES.cidadeAbertaCaxias;

export const Cathedral: React.FC<{color?: string; scale?: number}> = ({
  color = BRAND_COLORS.cream,
  scale = 1,
}) => (
  <svg width={520 * scale} height={360 * scale} viewBox="0 0 520 360">
    <g fill={color}>
      <rect x="150" y="160" width="220" height="175" rx="4" />
      <polygon points="140,165 260,75 380,165" />
      <rect x="78" y="112" width="76" height="223" />
      <rect x="366" y="112" width="76" height="223" />
      <polygon points="70,115 116,25 162,115" />
      <polygon points="358,115 404,25 450,115" />
      <rect x="108" y="0" width="16" height="50" />
      <rect x="88" y="15" width="56" height="13" />
      <rect x="396" y="0" width="16" height="50" />
      <rect x="376" y="15" width="56" height="13" />
    </g>
    <g fill={BRAND_COLORS.gold}>
      <circle cx="116" cy="160" r="21" />
      <circle cx="404" cy="160" r="21" />
      <rect x="230" y="225" width="60" height="110" rx="30" />
    </g>
  </svg>
);

export const ImmigrantMonument: React.FC<{height?: number; ghost?: boolean}> = ({
  height = 700,
  ghost,
}) => (
  <svg
    width={300}
    height={height}
    viewBox="0 0 300 760"
    style={{opacity: ghost ? 0.28 : 1}}
  >
    <defs>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E9DFD0" />
        <stop offset="1" stopColor="#BDAF9D" />
      </linearGradient>
    </defs>
    <rect x="60" y="690" width="180" height="35" rx="5" fill={BRAND_COLORS.gold} />
    <polygon points="105,690 132,150 168,150 195,690" fill="url(#stone)" />
    <polygon points="132,150 150,45 168,150" fill={BRAND_COLORS.cream} />
    <g fill={P.primary}>
      <circle cx="85" cy="625" r="22" />
      <circle cx="130" cy="610" r="20" />
      <circle cx="175" cy="620" r="22" />
      <path d="M55 680 Q85 610 115 680Z" />
      <path d="M100 680 Q130 600 160 680Z" />
      <path d="M145 680 Q175 610 210 680Z" />
    </g>
  </svg>
);

export const Pavilions: React.FC = () => (
  <svg width="930" height="250" viewBox="0 0 930 250">
    <g fill={P.secondary}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${i * 225} 0)`}>
          <rect x="18" y="82" width="200" height="145" rx="8" />
          <polygon
            points="5,86 118,25 230,86"
            fill={i % 2 ? P.primary : P.secondary}
          />
          <rect
            x="55"
            y="132"
            width="44"
            height="95"
            fill={BRAND_COLORS.cream}
            opacity="0.65"
          />
          <rect
            x="135"
            y="132"
            width="44"
            height="95"
            fill={BRAND_COLORS.cream}
            opacity="0.65"
          />
        </g>
      ))}
    </g>
  </svg>
);

export const DotField: React.FC<{startSec: number}> = ({startSec}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const visible = Math.floor(
    interpolate(frame - Math.round(startSec * fps), [0, 75], [0, 96], CLAMP),
  );
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 16,
        width: 760,
      }}
    >
      {Array.from({length: 96}).map((_, i) => {
        const highlighted = i < 77;
        return (
          <div
            key={i}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              background: highlighted ? BRAND_COLORS.gold : P.primary,
              opacity: i < visible ? 1 : 0,
              transform: `scale(${i < visible ? 1 : 0.2})`,
              boxShadow: highlighted
                ? '0 0 18px rgba(217,154,50,0.25)'
                : undefined,
            }}
          />
        );
      })}
    </div>
  );
};

export const CoinTower: React.FC<{
  meters: number;
  maxMeters?: number;
  color?: string;
  delayFrames?: number;
}> = ({meters, maxMeters = 21, color = BRAND_COLORS.gold, delayFrames = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: {damping: 16, stiffness: 85},
  });
  const h = (meters / maxMeters) * 740 * progress;
  const discs = Math.max(2, Math.round((h / 740) * 27));

  return (
    <div
      style={{
        height: 760,
        width: 230,
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
    >
      <div style={{height: h, width: 190, position: 'relative'}}>
        {Array.from({length: discs}).map((_, i) => {
          const y = discs <= 1 ? 0 : (i / (discs - 1)) * Math.max(0, h - 24);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                bottom: y,
                width: 190,
                height: 24,
                borderRadius: '50%',
                background: `linear-gradient(180deg, #F4C55F 0%, ${color} 48%, #9F6519 100%)`,
                border: '2px solid rgba(255,250,220,0.6)',
                boxShadow: '0 5px 8px rgba(37,42,46,0.18)',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
