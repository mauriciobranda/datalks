import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import episode from '../data/episode01-caxias.json';
import {BRAND_COLORS, BRAND_IDENTITY, SERIES_PALETTES} from '../theme/tokens';
import {
  BrandOutro,
  CLAMP,
  Caption,
  CountUp,
  Kicker,
  Scene,
  SourceFooter,
  Topography,
} from '../components/BrandChrome';
import {
  Cathedral,
  CoinTower,
  DotField,
  ImmigrantMonument,
  Pavilions,
} from '../components/CaxiasVisuals';

const P = SERIES_PALETTES.cidadeAbertaCaxias;

const formatBRL = (value: number) =>
  `R$ ${Math.round(value).toLocaleString('pt-BR')}`;

const formatMeters = (value: number) =>
  `${value.toLocaleString('pt-BR', {minimumFractionDigits: 1, maximumFractionDigits: 1})} m`;

const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 14, stiffness: 80}});

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.18} />
      <div style={{position: 'absolute', left: 72, top: 210, right: 72}}>
        <Kicker dark>
          {BRAND_IDENTITY.name} · {episode.series}
        </Kicker>
        <div
          style={{
            fontSize: 90,
            lineHeight: 0.98,
            fontWeight: 800,
            letterSpacing: -4,
          }}
        >
          Quanto ganha
          <br />
          um <span style={{color: BRAND_COLORS.gold}}>servidor público?</span>
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: BRAND_COLORS.mutedDark,
            marginTop: 28,
          }}
        >
          {episode.episodeLabel}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 280,
          bottom: 280,
          transform: `translateY(${(1 - p) * 150}px) scale(${0.92 + p * 0.08})`,
        }}
      >
        <Cathedral />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 250,
          height: 8,
          background: P.primary,
        }}
      />
    </AbsoluteFill>
  );
};

const BaseScene: React.FC = () => (
  <AbsoluteFill
    style={{
      background: BRAND_COLORS.cream,
      color: BRAND_COLORS.basalt,
      padding: '165px 90px 280px',
    }}
  >
    <Topography strokeColor={P.primary} />
    <Kicker lightAccent={P.primary}>A base pública</Kicker>
    <div style={{fontSize: 60, fontWeight: 800, lineHeight: 1.04, marginBottom: 65}}>
      Uma cidade.
      <br />
      Milhares de vínculos.
    </div>
    <DotField startSec={3.3} />
    <div style={{display: 'flex', gap: 48, marginTop: 70}}>
      <div>
        <div style={{fontSize: 72, fontWeight: 800, color: P.primary}}>
          <CountUp to={episode.metrics.vinculos} startSec={3.6} />
        </div>
        <div style={{fontSize: 28, fontWeight: 700}}>vínculos</div>
      </div>
      <div style={{width: 2, background: 'rgba(37,42,46,0.18)'}} />
      <div>
        <div style={{fontSize: 72, fontWeight: 800, color: P.secondary}}>
          <CountUp to={episode.metrics.cargosDistintos} startSec={4.2} />
        </div>
        <div style={{fontSize: 28, fontWeight: 700}}>cargos distintos</div>
      </div>
    </div>
    <div
      style={{
        position: 'absolute',
        right: 45,
        bottom: 260,
        opacity: 0.1,
        transform: 'scale(0.85)',
      }}
    >
      <Cathedral color={P.primary} />
    </div>
  </AbsoluteFill>
);

const MeanMedianScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(11.4 * fps);
  const outlier = spring({
    frame: Math.max(0, local - 150),
    fps,
    config: {damping: 13, stiffness: 80},
  });
  const medianIn = spring({
    frame: Math.max(0, local - 330),
    fps,
    config: {damping: 15, stiffness: 90},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '170px 84px 280px',
      }}
    >
      <Topography dark opacity={0.1} />
      <Kicker dark>Média não é “o normal”</Kicker>
      <div style={{fontSize: 52, fontWeight: 700, lineHeight: 1.1, marginBottom: 85}}>
        Quando poucos valores sobem,
        <br />a média sobe junto.
      </div>
      <div
        style={{
          height: 640,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          gap: 36,
        }}
      >
        <div style={{width: 330, textAlign: 'center'}}>
          <div
            style={{
              height: 520,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            {[0.58, 0.67, 0.62, 0.7, 0.65].map((h, i) => (
              <div
                key={i}
                style={{
                  height: h * 420,
                  width: 38,
                  borderRadius: 22,
                  background: P.primary,
                }}
              />
            ))}
            <div
              style={{
                height: 300 + outlier * 250,
                width: 38,
                borderRadius: 22,
                background: BRAND_COLORS.red,
                boxShadow: '0 0 30px rgba(180,74,60,0.35)',
              }}
            />
          </div>
          <div style={{fontSize: 28, color: BRAND_COLORS.mutedDark, marginTop: 24}}>
            média bruta
          </div>
          <div style={{fontSize: 64, color: BRAND_COLORS.gold, fontWeight: 800}}>
            {formatBRL(episode.metrics.mediaBruta)}
          </div>
        </div>
        <div style={{width: 2, height: 560, background: 'rgba(255,255,255,0.12)'}} />
        <div
          style={{
            width: 350,
            textAlign: 'center',
            opacity: medianIn,
            transform: `translateY(${(1 - medianIn) * 60}px)`,
          }}
        >
          <div
            style={{
              height: 520,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                height: 385,
                width: 180,
                borderRadius: 90,
                background: `linear-gradient(180deg, ${BRAND_COLORS.gold}, #A66D1D)`,
                boxShadow: '0 18px 50px rgba(217,154,50,0.2)',
              }}
            />
          </div>
          <div style={{fontSize: 28, color: BRAND_COLORS.mutedDark, marginTop: 24}}>
            mediana bruta
          </div>
          <div style={{fontSize: 64, color: BRAND_COLORS.white, fontWeight: 800}}>
            {formatBRL(episode.metrics.medianaBruta)}
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: 38,
          fontSize: 30,
          fontWeight: 600,
          color: BRAND_COLORS.cream,
          textAlign: 'center',
        }}
      >
        metade abaixo · metade acima
      </div>
    </AbsoluteFill>
  );
};

const MedianScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(26.3 * fps);
  const split = interpolate(local, [30, 180], [0, 1], CLAMP);

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '160px 80px 280px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.12} />
      <Kicker lightAccent={P.primary}>O centro da distribuição</Kicker>
      <div style={{fontSize: 57, lineHeight: 1.05, fontWeight: 800}}>
        Do bruto ao líquido,
        <br />
        sem esconder os descontos.
      </div>
      <div
        style={{
          display: 'flex',
          gap: 54,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 110,
        }}
      >
        <div style={{width: 400, textAlign: 'center'}}>
          <div
            style={{
              height: 510,
              width: 220,
              margin: '0 auto',
              borderRadius: 112,
              background: P.primary,
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 25px 50px rgba(113,43,82,0.18)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(180deg, ${BRAND_COLORS.gold} 0%, ${P.primary} 75%)`,
                opacity: 0.32,
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 34,
                left: 0,
                right: 0,
                fontSize: 30,
                fontWeight: 800,
                color: BRAND_COLORS.white,
              }}
            >
              BRUTO
            </div>
          </div>
          <div style={{fontSize: 68, fontWeight: 800, color: P.primary, marginTop: 30}}>
            {formatBRL(episode.metrics.medianaBruta)}
          </div>
        </div>
        <div
          style={{
            fontSize: 58,
            color: BRAND_COLORS.red,
            transform: `translateX(${split * 4}px)`,
          }}
        >
          −
        </div>
        <div
          style={{
            width: 400,
            textAlign: 'center',
            opacity: split,
            transform: `translateX(${(1 - split) * 90}px)`,
          }}
        >
          <div
            style={{
              height: 340,
              width: 220,
              margin: '170px auto 0',
              borderRadius: 112,
              background: P.secondary,
              position: 'relative',
              boxShadow: '0 25px 50px rgba(40,91,77,0.18)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                bottom: 34,
                left: 0,
                right: 0,
                fontSize: 30,
                fontWeight: 800,
                color: BRAND_COLORS.white,
              }}
            >
              LÍQUIDO
            </div>
          </div>
          <div style={{fontSize: 68, fontWeight: 800, color: P.secondary, marginTop: 30}}>
            {formatBRL(episode.metrics.medianaLiquida)}
          </div>
        </div>
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: BRAND_COLORS.red,
          marginTop: 50,
          textAlign: 'center',
        }}
      >
        descontos variam por vínculo
      </div>
    </AbsoluteFill>
  );
};

const MonumentScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(40.2 * fps);
  const showRange = interpolate(local, [170, 260], [0, 1], CLAMP);

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '145px 64px 275px',
      }}
    >
      <Topography dark opacity={0.17} />
      <Kicker dark>A cidade como régua</Kicker>
      <div style={{fontSize: 53, fontWeight: 800, lineHeight: 1.03}}>
        E se o salário
        <br />
        virasse uma pilha de moedas?
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: 5,
          height: 870,
          marginTop: 30,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <CoinTower
            meters={episode.analogy.q1Meters}
            delayFrames={Math.round(40.5 * fps)}
          />
          <div style={{fontSize: 34, fontWeight: 800, color: BRAND_COLORS.gold}}>
            {formatBRL(episode.metrics.q1Bruto)}
          </div>
          <div style={{fontSize: 23, color: BRAND_COLORS.mutedDark}}>
            ≈ {formatMeters(episode.analogy.q1Meters)}
          </div>
        </div>
        <div style={{textAlign: 'center', opacity: showRange}}>
          <CoinTower
            meters={episode.analogy.q3Meters}
            color="#F0B942"
            delayFrames={Math.round(46.2 * fps)}
          />
          <div style={{fontSize: 34, fontWeight: 800, color: BRAND_COLORS.gold}}>
            {formatBRL(episode.metrics.q3Bruto)}
          </div>
          <div style={{fontSize: 23, color: BRAND_COLORS.mutedDark}}>
            ≈ {formatMeters(episode.analogy.q3Meters)}
          </div>
        </div>
        <div style={{textAlign: 'center', width: 300}}>
          <ImmigrantMonument height={760} />
          <div style={{fontSize: 30, fontWeight: 800, color: BRAND_COLORS.cream}}>
            {episode.analogy.monumentName}
          </div>
          <div style={{fontSize: 23, color: BRAND_COLORS.mutedDark}}>
            {episode.analogy.monumentMeters.toLocaleString('pt-BR')} m
          </div>
        </div>
      </div>
      <div
        style={{
          fontSize: 27,
          fontWeight: 700,
          textAlign: 'center',
          color: BRAND_COLORS.cream,
          marginTop: 26,
        }}
      >
        aproximação visual · moedas de R$ 1 ({episode.analogy.coinThicknessMm.toLocaleString('pt-BR')} mm)
      </div>
    </AbsoluteFill>
  );
};

const ProfessionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(56.9 * fps);

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '155px 66px 275px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.09} />
      <Kicker lightAccent={P.primary}>Alguns cargos frequentes</Kicker>
      <div style={{fontSize: 55, fontWeight: 800, lineHeight: 1.04}}>
        A cidade funciona
        <br />
        com realidades diferentes.
      </div>
      <div style={{position: 'absolute', left: 75, right: 75, top: 500}}>
        <Pavilions />
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          marginTop: 350,
        }}
      >
        {episode.roles.map((role, i) => {
          const p = spring({
            frame: Math.max(0, local - i * 28),
            fps,
            config: {damping: 15, stiffness: 80},
          });
          const color = P[role.colorKey as keyof typeof P];
          return (
            <div
              key={role.officialName}
              style={{
                background: BRAND_COLORS.white,
                borderRadius: 28,
                padding: '28px 28px 26px',
                boxShadow: '0 18px 45px rgba(37,42,46,0.11)',
                transform: `translateY(${(1 - p) * 70}px)`,
                opacity: p,
              }}
            >
              <div style={{fontSize: 27, fontWeight: 800, color: BRAND_COLORS.basalt}}>
                {role.label}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: BRAND_COLORS.mutedLight,
                  marginTop: 6,
                  minHeight: 38,
                  lineHeight: 1.2,
                }}
              >
                {role.officialName}
              </div>
              <div style={{fontSize: 46, fontWeight: 800, color, marginTop: 12}}>
                {formatBRL(role.medianGross)}
              </div>
              <div
                style={{
                  height: 10,
                  borderRadius: 5,
                  background: 'rgba(37,42,46,0.08)',
                  marginTop: 20,
                }}
              >
                <div
                  style={{
                    height: 10,
                    width: `${(role.medianGross / 9500) * 100}%`,
                    maxWidth: '100%',
                    borderRadius: 5,
                    background: color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          fontSize: 23,
          color: 'rgba(37,42,46,0.68)',
          textAlign: 'center',
          marginTop: 32,
        }}
      >
        mediana bruta · denominações exatas da base oficial
      </div>
    </AbsoluteFill>
  );
};

const CaveatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(70.6 * fps);
  const items = [
    ['benefícios', P.secondary],
    ['adicionais', BRAND_COLORS.gold],
    ['férias', P.primary],
    ['outras verbas', BRAND_COLORS.red],
  ] as const;

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '170px 78px 280px',
      }}
    >
      <Topography dark opacity={0.13} />
      <Kicker dark>A ressalva importa</Kicker>
      <div style={{fontSize: 65, fontWeight: 800, lineHeight: 1.02}}>
        Remuneração do mês
        <br />
        <span style={{color: BRAND_COLORS.gold}}>não é salário-base.</span>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 30,
          marginTop: 120,
        }}
      >
        {items.map(([label, color], i) => {
          const p = spring({
            frame: Math.max(0, local - 60 - i * 22),
            fps,
            config: {damping: 14},
          });
          return (
            <div
              key={label}
              style={{
                height: 230,
                borderRadius: 34,
                background: 'rgba(255,255,255,0.07)',
                border: '2px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                opacity: p,
                transform: `scale(${0.86 + p * 0.14})`,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 29,
                  background: color,
                  marginBottom: 22,
                  boxShadow: `0 0 24px ${color}55`,
                }}
              />
              <div style={{fontSize: 34, fontWeight: 700}}>{label}</div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          fontSize: 31,
          lineHeight: 1.35,
          color: BRAND_COLORS.cream,
          marginTop: 80,
          maxWidth: 850,
        }}
      >
        Comparar cidades exige o mesmo período, a mesma unidade e a mesma metodologia.
      </div>
    </AbsoluteFill>
  );
};

export const Episode01Caxias: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const time = frame / fps;

  // Adapta o contraste do rodapé ao fundo ativo (claro vs. escuro)
  const isDarkFooter =
    time < 3.5 ||
    (time >= 11.8 && time < 26.75) ||
    (time >= 40.55 && time < 57.35) ||
    time >= 70.9;

  return (
    <AbsoluteFill
      style={{
        fontFamily: BRAND_IDENTITY.fontFamily,
        background: BRAND_COLORS.basalt,
      }}
    >
      <Audio src={staticFile('narration.mp3')} volume={1} />
      <Scene start={0} end={3.7}>
        <OpeningScene />
      </Scene>
      <Scene start={3.3} end={12.1}>
        <BaseScene />
      </Scene>
      <Scene start={11.5} end={27.0}>
        <MeanMedianScene />
      </Scene>
      <Scene start={26.5} end={40.8}>
        <MedianScene />
      </Scene>
      <Scene start={40.3} end={57.6}>
        <MonumentScene />
      </Scene>
      <Scene start={57.1} end={71.1}>
        <ProfessionScene />
      </Scene>
      <Scene start={70.7} end={80.2}>
        <CaveatScene />
      </Scene>
      <Scene start={79.7} end={durationInFrames / fps}>
        <BrandOutro
          seriesLabel={`Série ${episode.series}`}
          ctaQuestion={episode.ctaQuestion}
          primaryColor={P.primary}
          startSec={79.7}
        >
          <div
            style={{
              position: 'absolute',
              left: 70,
              bottom: 250,
              opacity: 0.45,
              transform: 'scale(0.68)',
              transformOrigin: 'bottom left',
            }}
          >
            <Cathedral />
          </div>
          <div
            style={{
              position: 'absolute',
              right: 55,
              bottom: 245,
              transform: 'scale(0.46)',
              transformOrigin: 'bottom right',
            }}
          >
            <ImmigrantMonument />
          </div>
        </BrandOutro>
      </Scene>
      <Caption items={episode.captions} />
      <SourceFooter
        source={episode.source.display}
        period={episode.source.period}
        dark={isDarkFooter}
      />
    </AbsoluteFill>
  );
};
