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
import episode from '../../../../seasons/s01-cidade-aberta/ep01-caxias-do-sul/data.json';
import {BRAND_COLORS, BRAND_IDENTITY, SERIES_PALETTES} from '../../theme/tokens';
import {
  BrandOutro,
  CLAMP,
  Caption,
  CountUp,
  Kicker,
  Scene,
  SourceFooter,
  Topography,
} from '../../components/BrandChrome';
import {
  EditorialCollage,
  MinWageBlocks,
  StadiumSeatGrid,
} from '../../components/CaxiasVisuals';

const P = SERIES_PALETTES.cidadeAbertaCaxias;
const MEDIA = 'episodes/s01-ep01';

const formatBRL = (value: number) =>
  `R$ ${Math.round(value).toLocaleString('pt-BR')}`;

const OpeningScene: React.FC = () => (
  <AbsoluteFill
    style={{
      background: BRAND_COLORS.basalt,
      color: BRAND_COLORS.white,
      overflow: 'hidden',
    }}
  >
    <Topography dark opacity={0.14} />
    <div style={{position: 'absolute', left: 72, top: 185, right: 72, zIndex: 10}}>
      <Kicker dark>
        {BRAND_IDENTITY.name} · {episode.series}
      </Kicker>
      <div
        style={{
          fontSize: 88,
          lineHeight: 0.98,
          fontWeight: 800,
          letterSpacing: -3.6,
        }}
      >
        Quanto ganha
        <br />
        um <span style={{color: BRAND_COLORS.gold}}>servidor público?</span>
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: BRAND_COLORS.mutedDark,
          marginTop: 24,
        }}
      >
        {episode.episodeLabel} · Praça Dante Alighieri
      </div>
    </div>

    <div
      style={{
        position: 'absolute',
        left: 40,
        right: 40,
        bottom: 245,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <EditorialCollage
        src={`${MEDIA}/landmarks/praca-dante.jpg`}
        width={1000}
        height={760}
        startSec={0}
        durationSec={3.4}
        zoomFrom={1.0}
        zoomTo={1.07}
      />
    </div>
  </AbsoluteFill>
);

const StadiumScaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(3.0 * fps);
  const stadiumHighlight = spring({
    frame: Math.max(0, local - Math.round(7.8 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '150px 72px 270px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.12} />
      <Kicker dark>O tamanho da equipe</Kicker>
      <div style={{fontSize: 56, fontWeight: 800, lineHeight: 1.04}}>
        Mais de 1/3 do
        <br />
        <span style={{color: BRAND_COLORS.gold}}>Estádio Alfredo Jaconi.</span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 44,
          marginTop: 34,
          alignItems: 'baseline',
        }}
      >
        <div>
          <div style={{fontSize: 68, fontWeight: 800, color: BRAND_COLORS.gold}}>
            <CountUp to={episode.metrics.vinculos} startSec={3.2} durationFrames={48} />
          </div>
          <div style={{fontSize: 24, fontWeight: 700, color: BRAND_COLORS.cream}}>
            vínculos na folha
          </div>
        </div>
        <div style={{width: 2, height: 74, background: 'rgba(255,255,255,0.16)'}} />
        <div>
          <div style={{fontSize: 68, fontWeight: 800, color: BRAND_COLORS.white}}>
            <CountUp to={episode.metrics.cargosDistintos} startSec={4.4} durationFrames={38} />
          </div>
          <div style={{fontSize: 24, fontWeight: 700, color: BRAND_COLORS.cream}}>
            cargos distintos
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 22,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <EditorialCollage
          src={`${MEDIA}/landmarks/alfredo-jaconi.jpg`}
          width={936}
          height={640}
          startSec={3.0}
          durationSec={13.5}
          zoomFrom={1.0}
          zoomTo={1.08}
        />
      </div>

      <div
        style={{
          marginTop: 18,
          padding: '24px 28px',
          borderRadius: 24,
          background: 'rgba(255,253,248,0.06)',
          border: '1px solid rgba(255,253,248,0.12)',
          opacity: 0.35 + stadiumHighlight * 0.65,
          transform: `translateY(${(1 - stadiumHighlight) * 20}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 16,
          }}
        >
          <span style={{fontSize: 23, fontWeight: 800, color: BRAND_COLORS.gold}}>
            36,3% da lotação (CBF: 19.924 lugares)
          </span>
          <span style={{fontSize: 21, fontWeight: 600, color: BRAND_COLORS.mutedDark}}>
            1 bloco ≈ 200 lugares
          </span>
        </div>
        <StadiumSeatGrid
          filledCount={36}
          totalSeats={100}
          startSec={10.8}
          filledColor={BRAND_COLORS.gold}
        />
      </div>
    </AbsoluteFill>
  );
};

const MeanMedianScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(16.0 * fps);
  const outlier = spring({
    frame: Math.max(0, local - Math.round(6.3 * fps)),
    fps,
    config: {damping: 13, stiffness: 80},
  });
  const medianIn = spring({
    frame: Math.max(0, local - Math.round(11.1 * fps)),
    fps,
    config: {damping: 15, stiffness: 90},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '165px 80px 280px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.11} />
      <Kicker lightAccent={P.primary}>Por que a média engana</Kicker>
      <div style={{fontSize: 54, fontWeight: 800, lineHeight: 1.06, marginBottom: 70}}>
        Poucos valores no topo
        <br />
        puxam a média pra cima.
      </div>

      <div
        style={{
          height: 680,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          gap: 36,
        }}
      >
        <div style={{width: 360, textAlign: 'center'}}>
          <div
            style={{
              height: 520,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            {[0.54, 0.62, 0.58, 0.66, 0.61].map((h, i) => (
              <div
                key={i}
                style={{
                  height: h * 410,
                  width: 40,
                  borderRadius: 20,
                  background: P.primary,
                }}
              />
            ))}
            <div
              style={{
                height: 270 + outlier * 250,
                width: 40,
                borderRadius: 20,
                background: BRAND_COLORS.red,
                boxShadow: '0 10px 30px rgba(180,74,60,0.35)',
              }}
            />
          </div>
          <div style={{fontSize: 27, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 24}}>
            média bruta
          </div>
          <div style={{fontSize: 64, color: BRAND_COLORS.red, fontWeight: 800}}>
            {formatBRL(episode.metrics.mediaBruta)}
          </div>
        </div>

        <div style={{width: 2, height: 570, background: 'rgba(37,42,46,0.14)'}} />

        <div
          style={{
            width: 360,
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
                height: 390,
                width: 195,
                borderRadius: 96,
                background: `linear-gradient(180deg, ${P.secondary}, #1A4036)`,
                boxShadow: '0 22px 46px rgba(40,91,77,0.22)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                paddingBottom: 34,
              }}
            >
              <span style={{fontSize: 24, fontWeight: 800, color: BRAND_COLORS.cream}}>
                MEIO REAL
              </span>
            </div>
          </div>
          <div style={{fontSize: 27, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 24}}>
            mediana bruta
          </div>
          <div style={{fontSize: 64, color: P.secondary, fontWeight: 800}}>
            {formatBRL(episode.metrics.medianaBruta)}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 42,
          padding: '18px 28px',
          borderRadius: 18,
          background: 'rgba(40,91,77,0.11)',
          color: P.secondary,
          fontSize: 28,
          fontWeight: 800,
          textAlign: 'center',
          opacity: medianIn,
        }}
      >
        50% dos vínculos abaixo · 50% acima
      </div>
    </AbsoluteFill>
  );
};

const StadiumDistributionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(37.7 * fps));
  const badge = spring({frame: local, fps, config: {damping: 14, stiffness: 80}});

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '155px 72px 270px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.14} />
      <Kicker dark>A arquibancada dos dados</Kicker>
      <div style={{fontSize: 56, fontWeight: 800, lineHeight: 1.04}}>
        Quase <span style={{color: BRAND_COLORS.gold}}>2 em cada 3</span>
        <br />
        ganham entre R$ 5 mil e R$ 10 mil.
      </div>

      <div
        style={{
          marginTop: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 28,
          transform: `scale(${0.92 + badge * 0.08})`,
          opacity: badge,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: '28px 32px',
            borderRadius: 28,
            background: 'rgba(217,154,50,0.13)',
            border: `2px solid ${BRAND_COLORS.gold}`,
          }}
        >
          <div style={{fontSize: 96, fontWeight: 800, lineHeight: 0.95, color: BRAND_COLORS.gold}}>
            64%
          </div>
          <div style={{fontSize: 26, fontWeight: 700, color: BRAND_COLORS.cream, marginTop: 12}}>
            entre R$ 5 mil e R$ 10 mil brutos
          </div>
        </div>
        <div
          style={{
            width: 340,
            padding: '24px 26px',
            borderRadius: 28,
            background: 'rgba(255,253,248,0.06)',
            border: '1px solid rgba(255,253,248,0.12)',
          }}
        >
          <div style={{fontSize: 22, fontWeight: 700, color: BRAND_COLORS.mutedDark}}>
            Faixa central (50%)
          </div>
          <div style={{fontSize: 34, fontWeight: 800, color: BRAND_COLORS.white, marginTop: 10}}>
            {formatBRL(episode.metrics.q1Bruto)}
          </div>
          <div style={{fontSize: 22, fontWeight: 700, color: BRAND_COLORS.gold, margin: '4px 0'}}>
            até
          </div>
          <div style={{fontSize: 34, fontWeight: 800, color: BRAND_COLORS.white}}>
            {formatBRL(episode.metrics.q3Bruto)}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 34,
          padding: '28px 30px',
          borderRadius: 28,
          background: 'rgba(255,253,248,0.05)',
          border: '1px solid rgba(255,253,248,0.1)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 18,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          <span style={{color: BRAND_COLORS.gold}}>■ 64% (R$ 5 mil – R$ 10 mil)</span>
          <span style={{color: BRAND_COLORS.mutedDark}}>■ 36% (demais faixas)</span>
        </div>
        <StadiumSeatGrid
          filledCount={64}
          totalSeats={100}
          startSec={38.1}
          filledColor={BRAND_COLORS.gold}
          emptyColor="rgba(113,43,82,0.52)"
          columns={20}
        />
      </div>

      <div
        style={{
          marginTop: 14,
          display: 'flex',
          justifyContent: 'center',
          opacity: 0.85,
        }}
      >
        <EditorialCollage
          src={`${MEDIA}/landmarks/alfredo-jaconi.jpg`}
          width={900}
          height={430}
          startSec={37.7}
          durationSec={9}
          zoomFrom={1.0}
          zoomTo={1.06}
        />
      </div>
    </AbsoluteFill>
  );
};

const NetMinWageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(45.9 * fps);
  const split = interpolate(local, [12, 70], [0, 1], CLAMP);
  const minWageIn = spring({
    frame: Math.max(0, local - Math.round(7.1 * fps)),
    fps,
    config: {damping: 15, stiffness: 85},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '155px 76px 280px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.11} />
      <Kicker lightAccent={P.primary}>Quanto cai na conta</Kicker>
      <div style={{fontSize: 55, lineHeight: 1.05, fontWeight: 800}}>
        Do bruto ao líquido,
        <br />
        traduzido em salários mínimos.
      </div>

      <div
        style={{
          display: 'flex',
          gap: 28,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 64,
        }}
      >
        <div
          style={{
            flex: 1,
            background: BRAND_COLORS.white,
            borderRadius: 30,
            padding: '34px 28px',
            textAlign: 'center',
            boxShadow: '0 18px 40px rgba(37,42,46,0.09)',
            borderTop: `8px solid ${P.primary}`,
          }}
        >
          <div style={{fontSize: 24, fontWeight: 800, color: P.primary, letterSpacing: 2}}>
            MEDIANA BRUTA
          </div>
          <div style={{fontSize: 64, fontWeight: 800, color: BRAND_COLORS.basalt, marginTop: 14}}>
            {formatBRL(episode.metrics.medianaBruta)}
          </div>
          <div style={{fontSize: 21, fontWeight: 600, color: BRAND_COLORS.mutedLight, marginTop: 8}}>
            antes dos descontos
          </div>
        </div>

        <div style={{fontSize: 52, fontWeight: 800, color: BRAND_COLORS.red}}>→</div>

        <div
          style={{
            flex: 1,
            background: BRAND_COLORS.white,
            borderRadius: 30,
            padding: '34px 28px',
            textAlign: 'center',
            boxShadow: '0 18px 40px rgba(40,91,77,0.14)',
            borderTop: `8px solid ${P.secondary}`,
            opacity: split,
            transform: `translateX(${(1 - split) * 48}px)`,
          }}
        >
          <div style={{fontSize: 24, fontWeight: 800, color: P.secondary, letterSpacing: 2}}>
            MEDIANA LÍQUIDA
          </div>
          <div style={{fontSize: 64, fontWeight: 800, color: P.secondary, marginTop: 14}}>
            {formatBRL(episode.metrics.medianaLiquida)}
          </div>
          <div style={{fontSize: 21, fontWeight: 700, color: BRAND_COLORS.red, marginTop: 8}}>
            − {formatBRL(episode.metrics.diferencaBrutoLiquido)} em descontos
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 72,
          padding: '36px 34px',
          borderRadius: 32,
          background: BRAND_COLORS.white,
          boxShadow: '0 20px 50px rgba(37,42,46,0.1)',
          opacity: minWageIn,
          transform: `translateY(${(1 - minWageIn) * 45}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 28,
          }}
        >
          <div style={{fontSize: 44, fontWeight: 800, color: P.secondary}}>
            ≈ {episode.references.medianNetInMinWages.toLocaleString('pt-BR')} salários mínimos
          </div>
          <div style={{fontSize: 22, fontWeight: 700, color: BRAND_COLORS.mutedLight}}>
            mar/2026
          </div>
        </div>
        <MinWageBlocks
          count={episode.references.medianNetInMinWages}
          unitLabel={formatBRL(episode.references.minimumWageMar2026)}
          startSec={53.2}
        />
        <div
          style={{
            fontSize: 21,
            fontWeight: 600,
            color: BRAND_COLORS.mutedLight,
            marginTop: 22,
            textAlign: 'center',
          }}
        >
          Salário mínimo oficial em mar/2026: R$ 1.621 ({episode.references.minimumWageDecree})
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ProfessionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(58.0 * fps);

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '148px 66px 270px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.08} />
      <Kicker lightAccent={P.primary}>Pavilhões da Festa da Uva · Cargos</Kicker>
      <div style={{fontSize: 54, fontWeight: 800, lineHeight: 1.04}}>
        A cidade funciona
        <br />
        com realidades diferentes.
      </div>

      <div
        style={{
          marginTop: 18,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <EditorialCollage
          src={`${MEDIA}/landmarks/pavilhoes-festa-da-uva.jpg`}
          width={948}
          height={415}
          startSec={58.0}
          durationSec={14.5}
          zoomFrom={1.0}
          zoomTo={1.06}
          feather="radial"
          blendMultiply
        />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
          marginTop: 18,
        }}
      >
        {episode.roles.map((role, i) => {
          const p = spring({
            frame: Math.max(0, local - Math.round((1.4 + i * 2.4) * fps)),
            fps,
            config: {damping: 15, stiffness: 80},
          });
          const color = P[role.colorKey as keyof typeof P];
          return (
            <div
              key={role.officialName}
              style={{
                background: BRAND_COLORS.white,
                borderRadius: 26,
                padding: '24px 26px',
                boxShadow: '0 16px 38px rgba(37,42,46,0.1)',
                transform: `translateY(${(1 - p) * 54}px)`,
                opacity: p,
              }}
            >
              <div style={{fontSize: 27, fontWeight: 800, color: BRAND_COLORS.basalt}}>
                {role.label}
              </div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: BRAND_COLORS.mutedLight,
                  marginTop: 4,
                  minHeight: 34,
                  lineHeight: 1.2,
                }}
              >
                {role.officialName}
              </div>
              <div style={{fontSize: 44, fontWeight: 800, color, marginTop: 10}}>
                {formatBRL(role.medianGross)}
              </div>
              <div
                style={{
                  height: 9,
                  borderRadius: 5,
                  background: 'rgba(37,42,46,0.08)',
                  marginTop: 16,
                }}
              >
                <div
                  style={{
                    height: 9,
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
          fontSize: 22,
          color: 'rgba(37,42,46,0.68)',
          textAlign: 'center',
          marginTop: 22,
          fontWeight: 600,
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
  const local = frame - Math.round(72.5 * fps);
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
        padding: '160px 72px 270px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.13} />
      <Kicker dark>A ressalva importa</Kicker>
      <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.02}}>
        Folha do mês
        <br />
        <span style={{color: BRAND_COLORS.gold}}>não é salário-base.</span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 32,
          marginTop: 56,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {items.map(([label, color], i) => {
            const p = spring({
              frame: Math.max(0, local - Math.round((1.5 + i * 0.7) * fps)),
              fps,
              config: {damping: 14},
            });
            return (
              <div
                key={label}
                style={{
                  padding: '26px 28px',
                  borderRadius: 24,
                  background: 'rgba(255,255,255,0.07)',
                  border: '2px solid rgba(255,255,255,0.09)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  opacity: p,
                  transform: `translateX(${(1 - p) * -40}px)`,
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    background: color,
                    flexShrink: 0,
                    boxShadow: `0 0 18px ${color}88`,
                  }}
                />
                <div style={{fontSize: 32, fontWeight: 700}}>{label}</div>
              </div>
            );
          })}
        </div>

        <div style={{width: 440, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <EditorialCollage
            src={`${MEDIA}/landmarks/monumento-imigrante.jpg`}
            width={440}
            height={590}
            startSec={72.5}
            durationSec={9.5}
            zoomFrom={1.0}
            zoomTo={1.06}
          />
          <div style={{fontSize: 20, fontWeight: 600, color: BRAND_COLORS.mutedDark, marginTop: 8}}>
            Monumento Nacional ao Imigrante
          </div>
        </div>
      </div>

      <div
        style={{
          fontSize: 28,
          lineHeight: 1.35,
          color: BRAND_COLORS.cream,
          marginTop: 52,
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

  // Contraste adaptativo do rodapé (escuro nas cenas claras, claro nas cenas escuras)
  const isDarkFooter =
    time < 16.05 || (time >= 37.7 && time < 45.95) || time >= 72.55;

  return (
    <AbsoluteFill
      style={{
        fontFamily: BRAND_IDENTITY.fontFamily,
        background: BRAND_COLORS.basalt,
      }}
    >
      <Audio src={staticFile(`${MEDIA}/narration.mp3`)} volume={1} />
      <Scene start={0} end={3.05}>
        <OpeningScene />
      </Scene>
      <Scene start={2.75} end={16.25}>
        <StadiumScaleScene />
      </Scene>
      <Scene start={15.9} end={37.9}>
        <MeanMedianScene />
      </Scene>
      <Scene start={37.55} end={46.15}>
        <StadiumDistributionScene />
      </Scene>
      <Scene start={45.8} end={58.3}>
        <NetMinWageScene />
      </Scene>
      <Scene start={57.95} end={72.75}>
        <ProfessionScene />
      </Scene>
      <Scene start={72.4} end={81.85}>
        <CaveatScene />
      </Scene>
      <Scene start={81.5} end={durationInFrames / fps}>
        <BrandOutro
          seriesLabel={`Série ${episode.series}`}
          ctaQuestion={episode.ctaQuestion}
          primaryColor={P.primary}
          startSec={81.5}
        >
          <div style={{position: 'absolute', left: 26, bottom: 290, opacity: 0.68}}>
            <EditorialCollage
              src={`${MEDIA}/landmarks/praca-dante.jpg`}
              width={490}
              height={370}
              startSec={81.5}
              durationSec={5}
            />
          </div>
          <div style={{position: 'absolute', right: 32, bottom: 280, opacity: 0.72}}>
            <EditorialCollage
              src={`${MEDIA}/landmarks/monumento-imigrante.jpg`}
              width={320}
              height={425}
              startSec={81.5}
              durationSec={5}
            />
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
