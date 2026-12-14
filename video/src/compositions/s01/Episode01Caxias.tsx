import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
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
    <div style={{position: 'absolute', left: 68, top: 176, right: 68, zIndex: 10}}>
      <Kicker dark>{BRAND_IDENTITY.name}</Kicker>
      <div
        style={{
          fontSize: 78,
          lineHeight: 1.03,
          fontWeight: 800,
          letterSpacing: -2.2,
        }}
      >
        Mapa de cargos
        <br />
        e remunerações
      </div>
      <div
        style={{
          fontSize: 54,
          lineHeight: 1.1,
          fontWeight: 800,
          color: BRAND_COLORS.gold,
          marginTop: 22,
          letterSpacing: -1.1,
        }}
      >
        Prefeitura de
        <br />
        Caxias do Sul-RS
      </div>
      <div
        style={{
          fontSize: 32,
          fontWeight: 600,
          color: BRAND_COLORS.mutedDark,
          marginTop: 20,
        }}
      >
        {episode.source.period}
      </div>
    </div>

    <div
      style={{
        position: 'absolute',
        left: 30,
        right: 30,
        bottom: 295,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <EditorialCollage
        src={`${MEDIA}/landmarks/prefeitura-caxias.jpg`}
        width={1000}
        height={750}
        startSec={0}
        durationSec={3.7}
        zoomFrom={1.0}
        zoomTo={1.06}
      />
    </div>
  </AbsoluteFill>
);

const StadiumScaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(3.65 * fps);
  const stadiumHighlight = spring({
    frame: Math.max(0, local - Math.round(11.6 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '142px 68px 265px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.12} />
      <Kicker dark>O tamanho da equipe</Kicker>
      <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.04}}>
        + de 1/3 do
        <br />
        <span style={{color: BRAND_COLORS.gold}}>Estádio Alfredo Jaconi</span>
      </div>

      <div style={{display: 'flex', gap: 46, marginTop: 28, alignItems: 'baseline'}}>
        <div>
          <div style={{fontSize: 78, fontWeight: 800, color: BRAND_COLORS.gold, lineHeight: 1}}>
            <CountUp to={episode.metrics.nomesDistintos} startSec={3.75} durationFrames={46} />
          </div>
          <div style={{fontSize: 28, fontWeight: 700, color: BRAND_COLORS.cream, marginTop: 6}}>
            servidores
          </div>
        </div>
        <div style={{width: 2, height: 78, background: 'rgba(255,255,255,0.18)'}} />
        <div>
          <div style={{fontSize: 78, fontWeight: 800, color: BRAND_COLORS.white, lineHeight: 1}}>
            <CountUp to={episode.metrics.cargosDistintos} startSec={5.0} durationFrames={36} />
          </div>
          <div style={{fontSize: 28, fontWeight: 700, color: BRAND_COLORS.cream, marginTop: 6}}>
            cargos
          </div>
        </div>
      </div>

      <div style={{marginTop: 18, display: 'flex', justifyContent: 'center'}}>
        <EditorialCollage
          src={`${MEDIA}/landmarks/alfredo-jaconi.jpg`}
          width={944}
          height={620}
          startSec={3.65}
          durationSec={16.6}
          zoomFrom={1.0}
          zoomTo={1.08}
        />
      </div>

      <div
        style={{
          marginTop: 16,
          padding: '22px 26px',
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
            marginBottom: 14,
          }}
        >
          <span style={{fontSize: 28, fontWeight: 800, color: BRAND_COLORS.gold}}>
            36% da lotação
          </span>
          <span style={{fontSize: 24, fontWeight: 600, color: BRAND_COLORS.mutedDark}}>
            19.924 lugares (CBF)
          </span>
        </div>
        <StadiumSeatGrid
          filledCount={36}
          totalSeats={100}
          startSec={15.3}
          filledColor={BRAND_COLORS.gold}
        />
      </div>
    </AbsoluteFill>
  );
};

const MeanMedianScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(20.15 * fps);
  const outlier = spring({
    frame: Math.max(0, local - Math.round(3.8 * fps)),
    fps,
    config: {damping: 13, stiffness: 80},
  });
  const medianIn = spring({
    frame: Math.max(0, local - Math.round(8.6 * fps)),
    fps,
    config: {damping: 15, stiffness: 90},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '150px 70px 265px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.11} />
      <Kicker lightAccent={P.primary}>Média vs. Mediana</Kicker>
      <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.05, marginBottom: 42}}>
        Média engana.
        <br />
        <span style={{color: P.secondary}}>Mediana mostra o meio.</span>
      </div>

      <div
        style={{
          height: 560,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          gap: 32,
        }}
      >
        <div style={{width: 390, textAlign: 'center'}}>
          <div
            style={{
              height: 390,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: 16,
            }}
          >
            {[0.52, 0.6, 0.56, 0.64, 0.59].map((h, i) => (
              <div
                key={i}
                style={{
                  height: h * 320,
                  width: 40,
                  borderRadius: 20,
                  background: P.primary,
                }}
              />
            ))}
            <div
              style={{
                height: 200 + outlier * 190,
                width: 40,
                borderRadius: 20,
                background: BRAND_COLORS.red,
                boxShadow: '0 10px 30px rgba(180,74,60,0.35)',
              }}
            />
          </div>
          <div style={{fontSize: 30, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 18}}>
            Média bruta
          </div>
          <div style={{fontSize: 68, color: BRAND_COLORS.red, fontWeight: 800, lineHeight: 1.05}}>
            {formatBRL(episode.metrics.mediaBruta)}
          </div>
        </div>

        <div style={{width: 2, height: 470, background: 'rgba(37,42,46,0.14)'}} />

        <div
          style={{
            width: 390,
            textAlign: 'center',
            opacity: medianIn,
            transform: `translateY(${(1 - medianIn) * 50}px)`,
          }}
        >
          <div
            style={{
              height: 390,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                height: 305,
                width: 195,
                borderRadius: 96,
                background: `linear-gradient(180deg, ${P.secondary}, #1A4036)`,
                boxShadow: '0 22px 46px rgba(40,91,77,0.22)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                paddingBottom: 32,
              }}
            >
              <span style={{fontSize: 28, fontWeight: 800, color: BRAND_COLORS.cream}}>
                MEIO
              </span>
            </div>
          </div>
          <div style={{fontSize: 30, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 18}}>
            Mediana bruta
          </div>
          <div style={{fontSize: 68, color: P.secondary, fontWeight: 800, lineHeight: 1.05}}>
            {formatBRL(episode.metrics.medianaBruta)}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 42,
          padding: '28px 30px',
          borderRadius: 28,
          background: BRAND_COLORS.white,
          boxShadow: '0 16px 38px rgba(37,42,46,0.08)',
          opacity: medianIn,
          transform: `translateY(${(1 - medianIn) * 30}px)`,
        }}
      >
        <div style={{fontSize: 28, fontWeight: 800, color: P.secondary, marginBottom: 18, textAlign: 'center'}}>
          MEDIANA = MEIO DA FILA
        </div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px'}}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
            const isMid = idx === 4;
            return (
              <div
                key={idx}
                style={{
                  width: isMid ? 72 : 42,
                  height: isMid ? 72 : 42,
                  borderRadius: '50%',
                  background: isMid
                    ? P.secondary
                    : idx < 4
                      ? 'rgba(40,91,77,0.24)'
                      : 'rgba(113,43,82,0.26)',
                  border: isMid ? `4px solid ${BRAND_COLORS.gold}` : undefined,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: BRAND_COLORS.white,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                {isMid ? '50%' : ''}
              </div>
            );
          })}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 16,
            fontSize: 26,
            fontWeight: 700,
            color: BRAND_COLORS.mutedLight,
          }}
        >
          <span>← metade menos</span>
          <span>metade mais →</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const StadiumDistributionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(41.75 * fps));
  const badge = spring({frame: local, fps, config: {damping: 14, stiffness: 80}});

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '148px 68px 265px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.14} />
      <Kicker dark>Faixa principal</Kicker>
      <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.04}}>
        <span style={{color: BRAND_COLORS.gold}}>64%</span> ganham entre
        <br />
        R$ 5 mil e R$ 10 mil
      </div>

      <div
        style={{
          marginTop: 28,
          display: 'flex',
          alignItems: 'stretch',
          gap: 24,
          transform: `scale(${0.92 + badge * 0.08})`,
          opacity: badge,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: '26px 30px',
            borderRadius: 28,
            background: 'rgba(217,154,50,0.14)',
            border: `2px solid ${BRAND_COLORS.gold}`,
          }}
        >
          <div style={{fontSize: 104, fontWeight: 800, lineHeight: 0.95, color: BRAND_COLORS.gold}}>
            64%
          </div>
          <div style={{fontSize: 30, fontWeight: 700, color: BRAND_COLORS.cream, marginTop: 10}}>
            quase 2 em cada 3
          </div>
        </div>
        <div
          style={{
            width: 370,
            padding: '26px 28px',
            borderRadius: 28,
            background: 'rgba(255,253,248,0.06)',
            border: '1px solid rgba(255,253,248,0.12)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div style={{fontSize: 25, fontWeight: 700, color: BRAND_COLORS.mutedDark}}>
            50% centrais
          </div>
          <div style={{fontSize: 40, fontWeight: 800, color: BRAND_COLORS.white, marginTop: 8, lineHeight: 1.15}}>
            R$ 6 mil a<br />R$ 10,6 mil
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 28,
          padding: '24px 28px',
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
            fontSize: 25,
            fontWeight: 700,
          }}
        >
          <span style={{color: BRAND_COLORS.gold}}>■ 64% (R$ 5k–10k)</span>
          <span style={{color: BRAND_COLORS.mutedDark}}>■ 36% outros</span>
        </div>
        <StadiumSeatGrid
          filledCount={64}
          totalSeats={100}
          startSec={41.9}
          filledColor={BRAND_COLORS.gold}
          emptyColor="rgba(113,43,82,0.52)"
          columns={20}
        />
      </div>

      <div style={{marginTop: 14, display: 'flex', justifyContent: 'center', opacity: 0.85}}>
        <EditorialCollage
          src={`${MEDIA}/landmarks/alfredo-jaconi.jpg`}
          width={900}
          height={415}
          startSec={41.75}
          durationSec={7}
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
  const local = frame - Math.round(48.4 * fps);
  const split = interpolate(local, [10, 48], [0, 1], CLAMP);
  const minWageIn = spring({
    frame: Math.max(0, local - Math.round(2.8 * fps)),
    fps,
    config: {damping: 15, stiffness: 85},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '154px 68px 270px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.11} />
      <Kicker lightAccent={P.primary}>Quanto cai na conta</Kicker>
      <div style={{fontSize: 64, lineHeight: 1.04, fontWeight: 800}}>
        Na conta:
        <br />
        <span style={{color: P.secondary}}>≈ 3,2 salários mínimos</span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 24,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 58,
        }}
      >
        <div
          style={{
            flex: 1,
            background: BRAND_COLORS.white,
            borderRadius: 30,
            padding: '34px 24px',
            textAlign: 'center',
            boxShadow: '0 18px 40px rgba(37,42,46,0.09)',
            borderTop: `8px solid ${P.primary}`,
          }}
        >
          <div style={{fontSize: 28, fontWeight: 800, color: P.primary, letterSpacing: 1.5}}>
            BRUTO
          </div>
          <div style={{fontSize: 70, fontWeight: 800, color: BRAND_COLORS.basalt, marginTop: 10, lineHeight: 1}}>
            {formatBRL(episode.metrics.medianaBruta)}
          </div>
        </div>

        <div style={{fontSize: 56, fontWeight: 800, color: BRAND_COLORS.red}}>→</div>

        <div
          style={{
            flex: 1,
            background: BRAND_COLORS.white,
            borderRadius: 30,
            padding: '34px 24px',
            textAlign: 'center',
            boxShadow: '0 18px 40px rgba(40,91,77,0.14)',
            borderTop: `8px solid ${P.secondary}`,
            opacity: split,
            transform: `translateX(${(1 - split) * 44}px)`,
          }}
        >
          <div style={{fontSize: 28, fontWeight: 800, color: P.secondary, letterSpacing: 1.5}}>
            LÍQUIDO
          </div>
          <div style={{fontSize: 70, fontWeight: 800, color: P.secondary, marginTop: 10, lineHeight: 1}}>
            {formatBRL(episode.metrics.medianaLiquida)}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 68,
          padding: '38px 34px',
          borderRadius: 32,
          background: BRAND_COLORS.white,
          boxShadow: '0 20px 50px rgba(37,42,46,0.1)',
          opacity: minWageIn,
          transform: `translateY(${(1 - minWageIn) * 40}px)`,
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
          <div style={{fontSize: 48, fontWeight: 800, color: P.secondary}}>
            ≈ 3,2 salários mínimos
          </div>
          <div style={{fontSize: 26, fontWeight: 700, color: BRAND_COLORS.mutedLight}}>
            R$ 1.621
          </div>
        </div>
        <MinWageBlocks
          count={episode.references.medianNetInMinWages}
          unitLabel={formatBRL(episode.references.minimumWageMar2026)}
          startSec={51.2}
        />
      </div>
    </AbsoluteFill>
  );
};

const TopRankingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(57.3 * fps);
  const mayorIn = spring({
    frame: Math.max(0, local - Math.round(18.6 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '144px 66px 265px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.13} />
      <Kicker dark>Quem mais ganha · ≥10 servidores</Kicker>
      <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.04}}>
        <span style={{color: BRAND_COLORS.gold}}>Top 5</span> salários brutos
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 34}}>
        {episode.topRoles.map((role, idx) => {
          const p = spring({
            frame: Math.max(0, local - Math.round((2.6 + idx * 2.5) * fps)),
            fps,
            config: {damping: 15, stiffness: 82},
          });
          const pct = Math.round((role.medianGross / 35000) * 100 * p);
          const barColor = idx < 2 ? BRAND_COLORS.gold : P.primary;

          return (
            <div
              key={role.officialName}
              style={{
                background: 'rgba(255,253,248,0.06)',
                border: idx === 0 ? `2px solid ${BRAND_COLORS.gold}` : '1px solid rgba(255,253,248,0.1)',
                borderRadius: 24,
                padding: '22px 26px',
                opacity: p,
                transform: `translateX(${(1 - p) * -36}px)`,
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
                  <span style={{fontSize: 30, fontWeight: 800, color: BRAND_COLORS.gold}}>
                    #{role.rank}
                  </span>
                  <span style={{fontSize: 36, fontWeight: 800, color: BRAND_COLORS.white}}>
                    {role.label}
                  </span>
                </div>
                <span style={{fontSize: 40, fontWeight: 800, color: idx < 2 ? BRAND_COLORS.gold : BRAND_COLORS.cream}}>
                  {formatBRL(role.medianGross)}
                </span>
              </div>
              <div
                style={{
                  height: 11,
                  borderRadius: 6,
                  background: 'rgba(255,253,248,0.1)',
                  marginTop: 14,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: 6,
                    background: barColor,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 28,
          padding: '24px 28px',
          borderRadius: 24,
          background: 'rgba(180,74,60,0.2)',
          border: `2px solid ${BRAND_COLORS.red}`,
          opacity: mayorIn,
          transform: `translateY(${(1 - mayorIn) * 28}px)`,
        }}
      >
        <div style={{fontSize: 30, fontWeight: 800, color: BRAND_COLORS.white, textAlign: 'center'}}>
          Prefeito: <span style={{color: BRAND_COLORS.gold}}>{formatBRL(episode.politicalReference.mayorGross)}</span> · Secretários: {formatBRL(episode.politicalReference.secretariesMedianGross)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const HeadcountRankingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(82.25 * fps);

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '142px 66px 265px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.08} />
      <Kicker lightAccent={P.primary}>Quantidade por cargo</Kicker>
      <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.04}}>
        Onde está a <span style={{color: P.primary}}>maioria?</span>
      </div>

      <div style={{marginTop: 10, display: 'flex', justifyContent: 'center'}}>
        <EditorialCollage
          src={`${MEDIA}/landmarks/servidores-faceless.jpg`}
          width={948}
          height={420}
          startSec={82.25}
          durationSec={20.8}
          zoomFrom={1.0}
          zoomTo={1.04}
          feather="radial"
          fit="contain"
          blendMultiply
        />
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 12}}>
        {episode.headcountRoles.map((role, idx) => {
          const p = spring({
            frame: Math.max(0, local - Math.round((2.6 + idx * 2.4) * fps)),
            fps,
            config: {damping: 15, stiffness: 82},
          });
          const color = P[role.colorKey as keyof typeof P];
          const barWidth = Math.max(10, Math.round((role.count / 3212) * 100 * p));

          return (
            <div
              key={role.label}
              style={{
                background: BRAND_COLORS.white,
                borderRadius: 22,
                padding: '18px 26px',
                boxShadow: '0 12px 30px rgba(37,42,46,0.08)',
                borderLeft: `9px solid ${color}`,
                opacity: p,
                transform: `translateY(${(1 - p) * 32}px)`,
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
                  <span style={{fontSize: 28, fontWeight: 800, color}}>#{role.rank}</span>
                  <span style={{fontSize: 34, fontWeight: 800, color: BRAND_COLORS.basalt}}>
                    {role.label}
                  </span>
                </div>
                <div style={{fontSize: 36, fontWeight: 800, color}}>
                  {role.count.toLocaleString('pt-BR')}{' '}
                  <span style={{fontSize: 26, fontWeight: 700, color: BRAND_COLORS.mutedLight}}>
                    ({role.pct.toLocaleString('pt-BR')}%)
                  </span>
                </div>
              </div>
              <div
                style={{
                  height: 10,
                  borderRadius: 5,
                  background: 'rgba(37,42,46,0.08)',
                  marginTop: 10,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${barWidth}%`,
                    height: '100%',
                    borderRadius: 5,
                    background: color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const TenureJesusScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(103.0 * fps);
  const cutoffIn = spring({
    frame: Math.max(0, local - Math.round(1.2 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '150px 68px 265px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.14} />
      <Kicker dark>Tempo de casa</Kicker>
      <div style={{fontSize: 68, fontWeight: 800, lineHeight: 1.02}}>
        Antes de <span style={{color: BRAND_COLORS.gold}}>2004</span>
      </div>

      <div style={{display: 'flex', gap: 28, marginTop: 48, alignItems: 'center'}}>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 32}}>
          <div
            style={{
              padding: '34px 30px',
              borderRadius: 28,
              background: 'rgba(217,154,50,0.14)',
              border: `2px solid ${BRAND_COLORS.gold}`,
              opacity: cutoffIn,
              transform: `translateY(${(1 - cutoffIn) * 30}px)`,
            }}
          >
            <div style={{fontSize: 82, fontWeight: 800, color: BRAND_COLORS.gold, lineHeight: 0.95}}>
              {episode.tenure.beforeJesusCount}
            </div>
            <div style={{fontSize: 34, fontWeight: 800, color: BRAND_COLORS.white, marginTop: 10}}>
              (9,5%)
            </div>
            <div style={{fontSize: 26, fontWeight: 600, color: BRAND_COLORS.cream, marginTop: 8}}>
              antes do monumento
            </div>
          </div>

          <div
            style={{
              padding: '28px 30px',
              borderRadius: 26,
              background: 'rgba(255,253,248,0.06)',
              border: '1px solid rgba(255,253,248,0.12)',
              opacity: cutoffIn,
            }}
          >
            <div style={{fontSize: 64, fontWeight: 800, color: BRAND_COLORS.white, lineHeight: 1}}>
              1975
            </div>
            <div style={{fontSize: 26, fontWeight: 600, color: BRAND_COLORS.mutedDark, marginTop: 8}}>
              mais antigo na ativa
            </div>
          </div>
        </div>

        <div style={{width: 470, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <EditorialCollage
            src={`${MEDIA}/landmarks/jesus-terceiro-milenio.jpg`}
            width={470}
            height={650}
            startSec={103.0}
            durationSec={14}
            zoomFrom={1.0}
            zoomTo={1.07}
          />
          <div style={{fontSize: 24, fontWeight: 700, color: BRAND_COLORS.gold, marginTop: 10}}>
            Jesus Terceiro Milênio · 2004
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 48,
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
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          <span style={{color: BRAND_COLORS.mutedDark}}>1975</span>
          <span style={{color: BRAND_COLORS.gold}}>2004</span>
          <span style={{color: BRAND_COLORS.cream}}>2026</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ParqueDoSolScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(116.85 * fps);

  const baseIn = spring({
    frame: Math.max(0, local - Math.round(7.4 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });
  const midIn = spring({
    frame: Math.max(0, local - Math.round(12.2 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });
  const topIn = spring({
    frame: Math.max(0, local - Math.round(17.5 * fps)),
    fps,
    config: {damping: 14, stiffness: 80},
  });

  const tiers = [
    {
      label: 'TOPO · APOSENTADORIA',
      count: episode.tenure.over20YearsCount,
      pct: episode.tenure.over20YearsPct,
      years: '20+ anos',
      color: P.primary,
      anim: topIn,
    },
    {
      label: 'MEIO',
      count: episode.tenure.mid5to20Count,
      pct: episode.tenure.mid5to20Pct,
      years: '5 a 20 anos',
      color: '#A66D1D',
      anim: midIn,
    },
    {
      label: 'BASE · NOVOS',
      count: episode.tenure.under5YearsCount,
      pct: episode.tenure.under5YearsPct,
      years: '< 5 anos',
      color: P.secondary,
      anim: baseIn,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '146px 60px 265px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.09} />
      <Kicker lightAccent={P.primary}>Edifício Parque do Sol · 36 andares</Kicker>
      <div style={{fontSize: 62, fontWeight: 800, lineHeight: 1.04}}>
        Carreira <span style={{color: P.primary}}>andar por andar</span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 24,
          marginTop: 34,
          alignItems: 'center',
          height: 920,
        }}
      >
        <div
          style={{
            width: 455,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <EditorialCollage
            src={`${MEDIA}/landmarks/parque-do-sol.jpg`}
            width={455}
            height={775}
            startSec={116.85}
            durationSec={25.5}
            zoomFrom={1.0}
            zoomTo={1.05}
            feather="radial"
            blendMultiply
          />
          <div style={{fontSize: 23, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 8}}>
            1 andar ≈ 1 ano
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: 750,
            gap: 24,
          }}
        >
          {tiers.map((t) => (
            <div
              key={t.label}
              style={{
                background: BRAND_COLORS.white,
                borderRadius: 26,
                padding: '30px 26px',
                borderLeft: `10px solid ${t.color}`,
                boxShadow: '0 16px 36px rgba(37,42,46,0.1)',
                opacity: t.anim,
                transform: `translateX(${(1 - t.anim) * 40}px)`,
              }}
            >
              <div style={{fontSize: 22, fontWeight: 800, color: t.color, letterSpacing: 1.4}}>
                {t.label}
              </div>
              <div style={{fontSize: 54, fontWeight: 800, color: BRAND_COLORS.basalt, marginTop: 10, lineHeight: 1}}>
                {t.count.toLocaleString('pt-BR')}{' '}
                <span style={{fontSize: 30, fontWeight: 800, color: t.color}}>
                  ({t.pct.toLocaleString('pt-BR')}%)
                </span>
              </div>
              <div style={{fontSize: 28, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 10}}>
                {t.years}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CaveatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(142.3 * fps);
  const cards = [
    {
      big: episode.payrollTotals.vacationAdvanceCount.toLocaleString('pt-BR'),
      label: 'férias em mar/2026',
      color: BRAND_COLORS.gold,
      delaySec: 3.0,
    },
    {
      big: '35%',
      label: 'descontos (R$ 69 mi)',
      color: '#E56B5B',
      delaySec: 7.4,
    },
    {
      big: 'Folha ≠ base',
      label: 'tempo ≠ idade/INSS',
      color: '#5EC6A8',
      delaySec: 11.8,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.basalt,
        color: BRAND_COLORS.white,
        padding: '154px 66px 265px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.13} />
      <Kicker dark>Monumento ao Imigrante · 1954</Kicker>
      <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.04}}>
        Sem férias desde 1954.
        <br />
        <span style={{color: BRAND_COLORS.gold}}>Na folha, é diferente.</span>
      </div>

      <div style={{display: 'flex', gap: 26, marginTop: 96, alignItems: 'center'}}>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 30}}>
          {cards.map((card) => {
            const p = spring({
              frame: Math.max(0, local - Math.round(card.delaySec * fps)),
              fps,
              config: {damping: 14, stiffness: 80},
            });
            return (
              <div
                key={card.big}
                style={{
                  padding: '32px 30px',
                  borderRadius: 26,
                  background: 'rgba(255,255,255,0.08)',
                  borderLeft: `10px solid ${card.color}`,
                  opacity: p,
                  transform: `translateX(${(1 - p) * -40}px)`,
                }}
              >
                <div style={{fontSize: 54, fontWeight: 800, color: card.color, lineHeight: 1}}>
                  {card.big}
                </div>
                <div style={{fontSize: 28, fontWeight: 700, color: BRAND_COLORS.cream, marginTop: 12}}>
                  {card.label}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{width: 450, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <EditorialCollage
            src={`${MEDIA}/landmarks/monumento-imigrante.jpg`}
            width={450}
            height={680}
            startSec={142.3}
            durationSec={18.3}
            zoomFrom={1.0}
            zoomTo={1.07}
          />
          <div style={{fontSize: 24, fontWeight: 700, color: BRAND_COLORS.mutedDark, marginTop: 10}}>
            Monumento ao Imigrante · 1954
          </div>
        </div>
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
    time < 20.05 ||
    (time >= 41.63 && time < 48.3) ||
    (time >= 57.2 && time < 82.15) ||
    (time >= 102.9 && time < 116.73) ||
    time >= 142.18;

  return (
    <AbsoluteFill
      style={{
        fontFamily: BRAND_IDENTITY.fontFamily,
        background: BRAND_COLORS.basalt,
      }}
    >
      <Audio src={staticFile(`${MEDIA}/narration.mp3`)} volume={1} />
      <Scene start={0} end={3.65}>
        <OpeningScene />
      </Scene>
      <Scene start={3.35} end={20.2}>
        <StadiumScaleScene />
      </Scene>
      <Scene start={19.9} end={41.78}>
        <MeanMedianScene />
      </Scene>
      <Scene start={41.48} end={48.45}>
        <StadiumDistributionScene />
      </Scene>
      <Scene start={48.15} end={57.35}>
        <NetMinWageScene />
      </Scene>
      <Scene start={57.05} end={82.3}>
        <TopRankingScene />
      </Scene>
      <Scene start={82.0} end={103.05}>
        <HeadcountRankingScene />
      </Scene>
      <Scene start={102.75} end={116.88}>
        <TenureJesusScene />
      </Scene>
      <Scene start={116.58} end={142.33}>
        <ParqueDoSolScene />
      </Scene>
      <Scene start={142.03} end={160.55}>
        <CaveatScene />
      </Scene>
      <Scene start={160.25} end={durationInFrames / fps}>
        <BrandOutro
          ctaTitle="Curte e compartilha"
          ctaSubtitle="Dados e informações de forma lúdica sobre o que vivemos."
          sourceUrl={episode.source.url}
          primaryColor={P.primary}
          startSec={160.25}
        >
          <div style={{position: 'absolute', left: 26, bottom: 265, opacity: 0.68}}>
            <EditorialCollage
              src={`${MEDIA}/landmarks/prefeitura-caxias.jpg`}
              width={460}
              height={345}
              startSec={160.25}
              durationSec={11}
            />
          </div>
          <div style={{position: 'absolute', right: 32, bottom: 260, opacity: 0.68}}>
            <EditorialCollage
              src={`${MEDIA}/landmarks/monumento-imigrante.jpg`}
              width={300}
              height={400}
              startSec={160.25}
              durationSec={11}
            />
          </div>
        </BrandOutro>
      </Scene>
      <Caption items={episode.captions} />
      <SourceFooter
        source={episode.source.display}
        handle={BRAND_IDENTITY.handle}
        dark={isDarkFooter}
      />
    </AbsoluteFill>
  );
};
