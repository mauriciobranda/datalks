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
    <div style={{position: 'absolute', left: 72, top: 175, right: 72, zIndex: 10}}>
      <Kicker dark>
        {BRAND_IDENTITY.name} · {episode.series}
      </Kicker>
      <div
        style={{
          fontSize: 78,
          lineHeight: 1.0,
          fontWeight: 800,
          letterSpacing: -3.2,
        }}
      >
        Quanto ganha — e há
        <br />
        quanto tempo trabalha —
        <br />
        um <span style={{color: BRAND_COLORS.gold}}>servidor em Caxias?</span>
      </div>
      <div
        style={{
          fontSize: 27,
          fontWeight: 600,
          color: BRAND_COLORS.mutedDark,
          marginTop: 22,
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
        bottom: 240,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <EditorialCollage
        src={`${MEDIA}/landmarks/praca-dante.jpg`}
        width={980}
        height={720}
        startSec={0}
        durationSec={4.5}
        zoomFrom={1.0}
        zoomTo={1.07}
      />
    </div>
  </AbsoluteFill>
);

const StadiumScaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(4.4 * fps);
  const stadiumHighlight = spring({
    frame: Math.max(0, local - Math.round(6.6 * fps)),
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

      <div style={{display: 'flex', gap: 44, marginTop: 34, alignItems: 'baseline'}}>
        <div>
          <div style={{fontSize: 68, fontWeight: 800, color: BRAND_COLORS.gold}}>
            <CountUp to={episode.metrics.vinculos} startSec={4.5} durationFrames={46} />
          </div>
          <div style={{fontSize: 24, fontWeight: 700, color: BRAND_COLORS.cream}}>
            vínculos na folha
          </div>
        </div>
        <div style={{width: 2, height: 74, background: 'rgba(255,255,255,0.16)'}} />
        <div>
          <div style={{fontSize: 68, fontWeight: 800, color: BRAND_COLORS.white}}>
            <CountUp to={episode.metrics.cargosDistintos} startSec={5.6} durationFrames={36} />
          </div>
          <div style={{fontSize: 24, fontWeight: 700, color: BRAND_COLORS.cream}}>
            cargos distintos
          </div>
        </div>
      </div>

      <div style={{marginTop: 22, display: 'flex', justifyContent: 'center'}}>
        <EditorialCollage
          src={`${MEDIA}/landmarks/alfredo-jaconi.jpg`}
          width={936}
          height={640}
          startSec={4.4}
          durationSec={10.5}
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
          startSec={11.0}
          filledColor={BRAND_COLORS.gold}
        />
      </div>
    </AbsoluteFill>
  );
};

const MeanMedianScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(14.7 * fps);
  const outlier = spring({
    frame: Math.max(0, local - Math.round(3.4 * fps)),
    fps,
    config: {damping: 13, stiffness: 80},
  });
  const medianIn = spring({
    frame: Math.max(0, local - Math.round(7.9 * fps)),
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
  const local = Math.max(0, frame - Math.round(29.8 * fps));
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
          marginTop: 30,
          padding: '26px 30px',
          borderRadius: 28,
          background: 'rgba(255,253,248,0.05)',
          border: '1px solid rgba(255,253,248,0.1)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 16,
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
          startSec={30.0}
          filledColor={BRAND_COLORS.gold}
          emptyColor="rgba(113,43,82,0.52)"
          columns={20}
        />
      </div>

      <div style={{marginTop: 14, display: 'flex', justifyContent: 'center', opacity: 0.85}}>
        <EditorialCollage
          src={`${MEDIA}/landmarks/alfredo-jaconi.jpg`}
          width={900}
          height={430}
          startSec={29.8}
          durationSec={8}
          zoomFrom={1.0}
          zoomTo={1.06}
        />
      </div>
    </AbsoluteFill>
  );
};

const NetAndXisScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(37.6 * fps);
  const split = interpolate(local, [10, 48], [0, 1], CLAMP);
  const xisIn = spring({
    frame: Math.max(0, local - Math.round(8.6 * fps)),
    fps,
    config: {damping: 14, stiffness: 82},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '148px 70px 265px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.1} />
      <Kicker lightAccent={P.primary}>Quanto cai na conta</Kicker>
      <div style={{fontSize: 52, lineHeight: 1.04, fontWeight: 800}}>
        Em salários mínimos —
        <br />
        e na <span style={{color: P.primary}}>cotação caxiense do Xis.</span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 22,
          alignItems: 'stretch',
          marginTop: 34,
        }}
      >
        <div
          style={{
            flex: 1,
            background: BRAND_COLORS.white,
            borderRadius: 26,
            padding: '26px 24px',
            boxShadow: '0 14px 34px rgba(37,42,46,0.08)',
            borderTop: `7px solid ${P.primary}`,
          }}
        >
          <div style={{fontSize: 20, fontWeight: 800, color: P.primary, letterSpacing: 1.5}}>
            MEDIANA BRUTA
          </div>
          <div style={{fontSize: 54, fontWeight: 800, marginTop: 8}}>
            {formatBRL(episode.metrics.medianaBruta)}
          </div>
          <div style={{fontSize: 19, fontWeight: 600, color: BRAND_COLORS.mutedLight, marginTop: 4}}>
            − {formatBRL(episode.metrics.diferencaBrutoLiquido)} descontos
          </div>
        </div>

        <div
          style={{
            flex: 1.15,
            background: BRAND_COLORS.white,
            borderRadius: 26,
            padding: '26px 24px',
            boxShadow: '0 16px 38px rgba(40,91,77,0.13)',
            borderTop: `7px solid ${P.secondary}`,
            opacity: split,
            transform: `translateX(${(1 - split) * 32}px)`,
          }}
        >
          <div style={{fontSize: 20, fontWeight: 800, color: P.secondary, letterSpacing: 1.5}}>
            MEDIANA LÍQUIDA · ≈ 3,2 SM
          </div>
          <div style={{fontSize: 54, fontWeight: 800, color: P.secondary, marginTop: 8}}>
            {formatBRL(episode.metrics.medianaLiquida)}
          </div>
          <div style={{fontSize: 19, fontWeight: 600, color: BRAND_COLORS.mutedLight, marginTop: 4}}>
            SM mar/2026: R$ 1.621
          </div>
        </div>
      </div>

      <div style={{marginTop: 22}}>
        <MinWageBlocks
          count={episode.references.medianNetInMinWages}
          unitLabel={formatBRL(episode.references.minimumWageMar2026)}
          startSec={40.2}
        />
      </div>

      <div
        style={{
          marginTop: 28,
          background: BRAND_COLORS.white,
          borderRadius: 32,
          padding: '24px 28px',
          boxShadow: '0 22px 48px rgba(113,43,82,0.12)',
          border: `2px solid ${BRAND_COLORS.gold}`,
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: xisIn,
          transform: `translateY(${(1 - xisIn) * 44}px)`,
        }}
      >
        <div style={{width: 390, flexShrink: 0}}>
          <EditorialCollage
            src={`${MEDIA}/landmarks/xis-caxiense.jpg`}
            width={390}
            height={295}
            startSec={46.4}
            durationSec={9}
            zoomFrom={1.0}
            zoomTo={1.06}
            feather="radial"
            blendMultiply
          />
        </div>
        <div style={{flex: 1}}>
          <div
            style={{
              fontSize: 21,
              fontWeight: 800,
              color: BRAND_COLORS.red,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            Cotação {episode.references.xisPlace}
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 0.96,
              color: P.primary,
              marginTop: 10,
            }}
          >
            {episode.references.xisPerMonth} xis
          </div>
          <div style={{fontSize: 28, fontWeight: 800, color: BRAND_COLORS.basalt, marginTop: 6}}>
            por mês · quase 5 por dia
          </div>
          <div
            style={{
              fontSize: 19,
              fontWeight: 600,
              color: BRAND_COLORS.mutedLight,
              marginTop: 12,
              lineHeight: 1.25,
            }}
          >
            Paródia caxiense com xis da casa (~R$ 35)
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TenureJesusScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(55.6 * fps);
  const cutoffIn = spring({
    frame: Math.max(0, local - Math.round(5.6 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '150px 70px 265px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.14} />
      <Kicker dark>Tempo de casa · Jesus Terceiro Milênio</Kicker>
      <div style={{fontSize: 55, fontWeight: 800, lineHeight: 1.04}}>
        Quase <span style={{color: BRAND_COLORS.gold}}>1 em cada 10</span> já estava lá
        <br />
        antes de 2004.
      </div>

      <div style={{display: 'flex', gap: 28, marginTop: 42, alignItems: 'center'}}>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22}}>
          <div
            style={{
              padding: '26px 28px',
              borderRadius: 26,
              background: 'rgba(255,253,248,0.06)',
              border: '1px solid rgba(255,253,248,0.12)',
            }}
          >
            <div style={{fontSize: 21, fontWeight: 700, color: BRAND_COLORS.mutedDark}}>
              MEDIANA DE TEMPO DE CASA
            </div>
            <div style={{fontSize: 66, fontWeight: 800, color: BRAND_COLORS.white, marginTop: 6}}>
              10,1 anos
            </div>
            <div style={{fontSize: 21, fontWeight: 600, color: BRAND_COLORS.cream, marginTop: 4}}>
              na Prefeitura de Caxias
            </div>
          </div>

          <div
            style={{
              padding: '28px 28px',
              borderRadius: 26,
              background: 'rgba(217,154,50,0.14)',
              border: `2px solid ${BRAND_COLORS.gold}`,
              opacity: cutoffIn,
              transform: `translateY(${(1 - cutoffIn) * 34}px)`,
            }}
          >
            <div style={{fontSize: 21, fontWeight: 800, color: BRAND_COLORS.gold, letterSpacing: 1.5}}>
              ANTES DE 06/02/2004
            </div>
            <div style={{fontSize: 70, fontWeight: 800, color: BRAND_COLORS.gold, lineHeight: 1, marginTop: 8}}>
              {episode.tenure.beforeJesusCount}
            </div>
            <div style={{fontSize: 24, fontWeight: 700, color: BRAND_COLORS.white, marginTop: 8}}>
              vínculos (9,5%)
            </div>
            <div style={{fontSize: 20, fontWeight: 600, color: BRAND_COLORS.cream, marginTop: 8, lineHeight: 1.3}}>
              admitidos antes da inauguração do monumento
            </div>
          </div>

          <div
            style={{
              padding: '22px 26px',
              borderRadius: 24,
              background: 'rgba(113,43,82,0.34)',
              border: `1px solid ${P.primary}`,
              opacity: cutoffIn,
            }}
          >
            <div style={{fontSize: 22, fontWeight: 800, color: BRAND_COLORS.cream}}>
              Registro ativo mais antigo: <span style={{color: BRAND_COLORS.gold}}>1975</span>
            </div>
            <div style={{fontSize: 20, fontWeight: 600, color: BRAND_COLORS.mutedDark, marginTop: 4}}>
              50,8 anos de casa · 356 vínculos dos anos 70–90
            </div>
          </div>
        </div>

        <div style={{width: 450, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <EditorialCollage
            src={`${MEDIA}/landmarks/jesus-terceiro-milenio.jpg`}
            width={450}
            height={615}
            startSec={55.6}
            durationSec={18}
            zoomFrom={1.0}
            zoomTo={1.07}
          />
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: BRAND_COLORS.gold,
              marginTop: 8,
              textAlign: 'center',
            }}
          >
            Jesus Terceiro Milênio · Inaugurado em 06/02/2004
          </div>
        </div>
      </div>

      {/* Linha do tempo 1975 -> 2004 -> 2026 */}
      <div
        style={{
          marginTop: 38,
          padding: '22px 28px',
          borderRadius: 22,
          background: 'rgba(255,253,248,0.05)',
          border: '1px solid rgba(255,253,248,0.1)',
        }}
      >
        <div
          style={{
            height: 12,
            borderRadius: 6,
            background: 'rgba(255,253,248,0.12)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{width: '56%', height: '100%', background: P.primary}} />
          <div
            style={{
              position: 'absolute',
              left: '56%',
              top: 0,
              bottom: 0,
              width: 8,
              background: BRAND_COLORS.gold,
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 14,
            fontSize: 22,
            fontWeight: 800,
          }}
        >
          <span style={{color: BRAND_COLORS.mutedDark}}>1975 (mais antigo)</span>
          <span style={{color: BRAND_COLORS.gold}}>2004 · Jesus 3º Milênio</span>
          <span style={{color: BRAND_COLORS.cream}}>2026</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TenureWavesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(73.5 * fps);
  const retireIn = spring({
    frame: Math.max(0, local - Math.round(5.0 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '155px 72px 270px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.1} />
      <Kicker lightAccent={P.primary}>Gerações na prefeitura</Kicker>
      <div style={{fontSize: 54, fontWeight: 800, lineHeight: 1.05}}>
        Muita gente nova — e
        <br />
        <span style={{color: P.primary}}>aposentadoria no radar.</span>
      </div>

      <div style={{display: 'flex', gap: 26, marginTop: 42}}>
        <div
          style={{
            flex: 1,
            background: BRAND_COLORS.white,
            borderRadius: 28,
            padding: '30px 28px',
            boxShadow: '0 16px 38px rgba(40,91,77,0.1)',
            borderTop: `8px solid ${P.secondary}`,
          }}
        >
          <div style={{fontSize: 21, fontWeight: 800, color: P.secondary, letterSpacing: 1.5}}>
            GENTE NOVA (&lt; 5 ANOS)
          </div>
          <div style={{fontSize: 72, fontWeight: 800, color: P.secondary, marginTop: 10}}>
            29,8%
          </div>
          <div style={{fontSize: 25, fontWeight: 700, color: BRAND_COLORS.basalt, marginTop: 6}}>
            2.158 vínculos
          </div>
          <div style={{fontSize: 20, fontWeight: 600, color: BRAND_COLORS.mutedLight, marginTop: 8}}>
            1.187 entraram nos últimos 2 anos
          </div>
        </div>

        <div
          style={{
            flex: 1,
            background: BRAND_COLORS.white,
            borderRadius: 28,
            padding: '30px 28px',
            boxShadow: '0 16px 38px rgba(113,43,82,0.11)',
            borderTop: `8px solid ${P.primary}`,
            opacity: retireIn,
            transform: `translateY(${(1 - retireIn) * 36}px)`,
          }}
        >
          <div style={{fontSize: 21, fontWeight: 800, color: P.primary, letterSpacing: 1.5}}>
            PERTO DE APOSENTAR (20+ ANOS)
          </div>
          <div style={{fontSize: 72, fontWeight: 800, color: P.primary, marginTop: 10}}>
            913
          </div>
          <div style={{fontSize: 25, fontWeight: 700, color: BRAND_COLORS.basalt, marginTop: 6}}>
            12,6% da folha
          </div>
          <div style={{fontSize: 20, fontWeight: 700, color: BRAND_COLORS.red, marginTop: 8}}>
            447 já passaram dos 25 anos
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 40,
          background: BRAND_COLORS.white,
          borderRadius: 30,
          padding: '32px 34px',
          boxShadow: '0 18px 44px rgba(37,42,46,0.09)',
          opacity: retireIn,
        }}
      >
        <div style={{fontSize: 28, fontWeight: 800, color: BRAND_COLORS.basalt, marginBottom: 26}}>
          Como o tempo de casa impacta a mediana bruta
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
          {episode.tenure.careerProgression.map((tier, idx) => {
            const p = spring({
              frame: Math.max(0, local - Math.round((6.0 + idx * 0.55) * fps)),
              fps,
              config: {damping: 15, stiffness: 80},
            });
            const pctWidth = Math.round((tier.medianGross / 13000) * 100 * p);
            const barColor =
              idx === 3 ? P.primary : idx === 2 ? BRAND_COLORS.gold : P.secondary;
            return (
              <div key={tier.label}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  <span>
                    {tier.label}{' '}
                    <span style={{fontWeight: 600, color: BRAND_COLORS.mutedLight}}>
                      ({tier.pct.toLocaleString('pt-BR')}%)
                    </span>
                  </span>
                  <span style={{color: barColor}}>{formatBRL(tier.medianGross)}</span>
                </div>
                <div
                  style={{
                    height: 18,
                    borderRadius: 9,
                    background: 'rgba(37,42,46,0.08)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${pctWidth}%`,
                      height: '100%',
                      borderRadius: 9,
                      background: barColor,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ProfessionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(90.1 * fps);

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

      <div style={{marginTop: 18, display: 'flex', justifyContent: 'center'}}>
        <EditorialCollage
          src={`${MEDIA}/landmarks/pavilhoes-festa-da-uva.jpg`}
          width={948}
          height={415}
          startSec={90.1}
          durationSec={12.5}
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
            frame: Math.max(0, local - Math.round((0.8 + i * 2.1) * fps)),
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
  const local = frame - Math.round(102.0 * fps);
  const items = [
    ['benefícios e adicionais', P.secondary],
    ['férias e outras verbas', BRAND_COLORS.gold],
    ['não é salário-base', P.primary],
    ['não mostra idade / INSS prévio', BRAND_COLORS.red],
  ] as const;

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '158px 72px 270px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.13} />
      <Kicker dark>A ressalva importa</Kicker>
      <div style={{fontSize: 62, fontWeight: 800, lineHeight: 1.02}}>
        Folha do mês
        <br />
        <span style={{color: BRAND_COLORS.gold}}>não conta tudo sozinha.</span>
      </div>

      <div style={{display: 'flex', gap: 30, marginTop: 52, alignItems: 'center'}}>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22}}>
          {items.map(([label, color], i) => {
            const p = spring({
              frame: Math.max(0, local - Math.round((0.8 + i * 0.7) * fps)),
              fps,
              config: {damping: 14},
            });
            return (
              <div
                key={label}
                style={{
                  padding: '24px 26px',
                  borderRadius: 24,
                  background: 'rgba(255,255,255,0.07)',
                  border: '2px solid rgba(255,255,255,0.09)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  opacity: p,
                  transform: `translateX(${(1 - p) * -40}px)`,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    background: color,
                    flexShrink: 0,
                    boxShadow: `0 0 18px ${color}88`,
                  }}
                />
                <div style={{fontSize: 28, fontWeight: 700, lineHeight: 1.15}}>{label}</div>
              </div>
            );
          })}
        </div>

        <div style={{width: 420, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <EditorialCollage
            src={`${MEDIA}/landmarks/monumento-imigrante.jpg`}
            width={420}
            height={560}
            startSec={102.0}
            durationSec={9}
            zoomFrom={1.0}
            zoomTo={1.06}
          />
          <div style={{fontSize: 20, fontWeight: 600, color: BRAND_COLORS.mutedDark, marginTop: 8}}>
            Monumento Nacional ao Imigrante
          </div>
        </div>
      </div>

      <div style={{fontSize: 27, lineHeight: 1.35, color: BRAND_COLORS.cream, marginTop: 48}}>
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
    time < 14.65 ||
    (time >= 29.75 && time < 37.55) ||
    (time >= 55.55 && time < 73.45) ||
    time >= 102.0;

  return (
    <AbsoluteFill
      style={{
        fontFamily: BRAND_IDENTITY.fontFamily,
        background: BRAND_COLORS.basalt,
      }}
    >
      <Audio src={staticFile(`${MEDIA}/narration.mp3`)} volume={1} />
      <Scene start={0} end={4.5}>
        <OpeningScene />
      </Scene>
      <Scene start={4.22} end={14.8}>
        <StadiumScaleScene />
      </Scene>
      <Scene start={14.5} end={29.9}>
        <MeanMedianScene />
      </Scene>
      <Scene start={29.6} end={37.7}>
        <StadiumDistributionScene />
      </Scene>
      <Scene start={37.4} end={55.7}>
        <NetAndXisScene />
      </Scene>
      <Scene start={55.4} end={73.6}>
        <TenureJesusScene />
      </Scene>
      <Scene start={73.3} end={90.3}>
        <TenureWavesScene />
      </Scene>
      <Scene start={90.0} end={102.15}>
        <ProfessionScene />
      </Scene>
      <Scene start={101.85} end={110.7}>
        <CaveatScene />
      </Scene>
      <Scene start={110.4} end={durationInFrames / fps}>
        <BrandOutro
          seriesLabel={`Série ${episode.series}`}
          ctaQuestion={episode.ctaQuestion}
          primaryColor={P.primary}
          startSec={110.4}
        >
          <div style={{position: 'absolute', left: 26, bottom: 290, opacity: 0.68}}>
            <EditorialCollage
              src={`${MEDIA}/landmarks/praca-dante.jpg`}
              width={490}
              height={370}
              startSec={110.4}
              durationSec={5}
            />
          </div>
          <div style={{position: 'absolute', right: 32, bottom: 280, opacity: 0.72}}>
            <EditorialCollage
              src={`${MEDIA}/landmarks/monumento-imigrante.jpg`}
              width={320}
              height={425}
              startSec={110.4}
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
