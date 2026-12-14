import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BRAND_COLORS, SERIES_PALETTES} from '../theme/tokens';
import {CLAMP} from './BrandChrome';

const P = SERIES_PALETTES.cidadeAbertaCaxias;

export const EditorialCollage: React.FC<{
  src: string;
  width: number;
  height: number;
  startSec: number;
  durationSec?: number;
  zoomFrom?: number;
  zoomTo?: number;
  feather?: 'radial' | 'vertical' | 'none';
  fit?: 'cover' | 'contain';
  blendMultiply?: boolean;
  style?: React.CSSProperties;
}> = ({
  src,
  width,
  height,
  startSec,
  durationSec = 10,
  zoomFrom = 1.0,
  zoomTo = 1.06,
  feather = 'radial',
  fit = 'cover',
  blendMultiply = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(startSec * fps));
  const enter = spring({
    frame: local,
    fps,
    config: {damping: 16, stiffness: 70},
  });
  const zoom = interpolate(
    local,
    [0, Math.round(durationSec * fps)],
    [zoomFrom, zoomTo],
    CLAMP,
  );

  const maskImage =
    feather === 'radial'
      ? 'radial-gradient(ellipse 74% 74% at 50% 50%, black 48%, transparent 94%)'
      : feather === 'vertical'
        ? 'linear-gradient(180deg, transparent 0%, black 16%, black 84%, transparent 100%)'
        : undefined;

  return (
    <div
      style={{
        width,
        height,
        overflow: 'hidden',
        position: 'relative',
        opacity: enter,
        transform: `translateY(${(1 - enter) * 34}px)`,
        WebkitMaskImage: maskImage,
        maskImage,
        mixBlendMode: blendMultiply ? 'multiply' : undefined,
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: fit,
          transform: `scale(${zoom})`,
        }}
      />
    </div>
  );
};

export const StadiumSeatGrid: React.FC<{
  filledCount: number;
  totalSeats?: number;
  startSec: number;
  filledColor?: string;
  secondaryFilledCount?: number;
  secondaryColor?: string;
  emptyColor?: string;
  columns?: number;
}> = ({
  filledCount,
  totalSeats = 100,
  startSec,
  filledColor = BRAND_COLORS.gold,
  secondaryFilledCount = 0,
  secondaryColor = P.primary,
  emptyColor = 'rgba(255,253,248,0.14)',
  columns = 20,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(startSec * fps));
  const reveal = Math.floor(interpolate(local, [0, 55], [0, totalSeats], CLAMP));

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: 10,
        width: '100%',
      }}
    >
      {Array.from({length: totalSeats}).map((_, i) => {
        const isPrimary = i < filledCount;
        const isSecondary =
          !isPrimary && i < filledCount + secondaryFilledCount;
        const active = i < reveal;
        const bg = !active
          ? 'rgba(255,253,248,0.06)'
          : isPrimary
            ? filledColor
            : isSecondary
              ? secondaryColor
              : emptyColor;

        return (
          <div
            key={i}
            style={{
              height: 28,
              borderRadius: 8,
              background: bg,
              transform: `scale(${active ? 1 : 0.72})`,
              boxShadow:
                active && isPrimary
                  ? '0 0 14px rgba(217,154,50,0.32)'
                  : undefined,
            }}
          />
        );
      })}
    </div>
  );
};

export const MinWageBlocks: React.FC<{
  count: number;
  unitLabel: string;
  startSec: number;
}> = ({count, unitLabel, startSec}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(startSec * fps));
  const full = Math.floor(count);
  const frac = Number((count - full).toFixed(2));
  const items = [
    ...Array.from({length: full}).map(() => 1),
    ...(frac > 0 ? [frac] : []),
  ];

  return (
    <div style={{display: 'flex', gap: 16, alignItems: 'flex-end', width: '100%'}}>
      {items.map((portion, idx) => {
        const p = spring({
          frame: Math.max(0, local - idx * 10),
          fps,
          config: {damping: 14, stiffness: 90},
        });
        const isPartial = portion < 1;
        return (
          <div
            key={idx}
            style={{
              flex: isPartial ? 0.52 : 1,
              opacity: p,
              transform: `translateY(${(1 - p) * 28}px)`,
            }}
          >
            <div
              style={{
                height: 112,
                borderRadius: 20,
                background: 'rgba(37,42,46,0.08)',
                border: `2px solid ${isPartial ? BRAND_COLORS.gold : P.secondary}`,
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${Math.round(portion * 100)}%`,
                  background: isPartial
                    ? `linear-gradient(135deg, ${BRAND_COLORS.gold}, #C18322)`
                    : `linear-gradient(135deg, ${P.secondary}, #1E473C)`,
                }}
              />
              <span
                style={{
                  position: 'relative',
                  zIndex: 2,
                  fontSize: isPartial ? 24 : 26,
                  fontWeight: 800,
                  color: isPartial ? BRAND_COLORS.basalt : BRAND_COLORS.white,
                }}
              >
                {isPartial ? `+${portion.toLocaleString('pt-BR')}` : '1 SM'}
              </span>
            </div>
            <div
              style={{
                fontSize: 19,
                fontWeight: 700,
                color: BRAND_COLORS.mutedLight,
                textAlign: 'center',
                marginTop: 10,
              }}
            >
              {isPartial ? 'fração' : unitLabel}
            </div>
          </div>
        );
      })}
    </div>
  );
};
