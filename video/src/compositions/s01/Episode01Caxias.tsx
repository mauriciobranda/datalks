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
          fontSize: 76,
          lineHeight: 1.0,
          fontWeight: 800,
          letterSpacing: -3.0,
        }}
      >
        Quanto ganha — e há
        <br />
        quanto tempo trabalha —
        <br />
        <span style={{color: BRAND_COLORS.gold}}>quem toca Caxias?</span>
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
        durationSec={4.6}
        zoomFrom={1.0}
        zoomTo={1.07}
      />
    </div>
  </AbsoluteFill>
);

const StadiumScaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(4.6 * fps);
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
        padding: '148px 72px 270px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.12} />
      <Kicker dark>O tamanho da equipe</Kicker>
      <div style={{fontSize: 55, fontWeight: 800, lineHeight: 1.04}}>
        Mais de 1/3 do
        <br />
        <span style={{color: BRAND_COLORS.gold}}>Estádio Alfredo Jaconi.</span>
      </div>

      <div style={{display: 'flex', gap: 38, marginTop: 30, alignItems: 'baseline'}}>
        <div>
          <div style={{fontSize: 64, fontWeight: 800, color: BRAND_COLORS.gold}}>
            <CountUp to={episode.metrics.nomesDistintos} startSec={4.7} durationFrames={46} />
          </div>
          <div style={{fontSize: 23, fontWeight: 700, color: BRAND_COLORS.cream}}>
            servidores (~7.238 contratos)
          </div>
        </div>
        <div style={{width: 2, height: 70, background: 'rgba(255,255,255,0.16)'}} />
        <div>
          <div style={{fontSize: 64, fontWeight: 800, color: BRAND_COLORS.white}}>
            <CountUp to={episode.metrics.cargosDistintos} startSec={6.0} durationFrames={36} />
          </div>
          <div style={{fontSize: 23, fontWeight: 700, color: BRAND_COLORS.cream}}>
            cargos distintos
          </div>
        </div>
      </div>

      <div style={{marginTop: 22, display: 'flex', justifyContent: 'center'}}>
        <EditorialCollage
          src={`${MEDIA}/landmarks/alfredo-jaconi.jpg`}
          width={936}
          height={640}
          startSec={4.6}
          durationSec={16.5}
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
            Mais de 1/3 da lotação (CBF: 19.924 lugares)
          </span>
          <span style={{fontSize: 21, fontWeight: 600, color: BRAND_COLORS.mutedDark}}>
            1 bloco ≈ 200 lugares
          </span>
        </div>
        <StadiumSeatGrid
          filledCount={36}
          totalSeats={100}
          startSec={16.3}
          filledColor={BRAND_COLORS.gold}
        />
      </div>
    </AbsoluteFill>
  );
};

const MeanMedianScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(21.1 * fps);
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
        padding: '155px 76px 270px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.11} />
      <Kicker lightAccent={P.primary}>Média vs. Mediana (em 10 segundos)</Kicker>
      <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.06, marginBottom: 46}}>
        Poucos salários no topo
        <br />
        puxam a média pra cima.
      </div>

      <div
        style={{
          height: 560,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          gap: 36,
        }}
      >
        <div style={{width: 360, textAlign: 'center'}}>
          <div
            style={{
              height: 410,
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
                  height: h * 340,
                  width: 38,
                  borderRadius: 19,
                  background: P.primary,
                }}
              />
            ))}
            <div
              style={{
                height: 210 + outlier * 200,
                width: 38,
                borderRadius: 19,
                background: BRAND_COLORS.red,
                boxShadow: '0 10px 30px rgba(180,74,60,0.35)',
              }}
            />
          </div>
          <div style={{fontSize: 26, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 20}}>
            média bruta
          </div>
          <div style={{fontSize: 60, color: BRAND_COLORS.red, fontWeight: 800}}>
            {formatBRL(episode.metrics.mediaBruta)}
          </div>
        </div>

        <div style={{width: 2, height: 470, background: 'rgba(37,42,46,0.14)'}} />

        <div
          style={{
            width: 360,
            textAlign: 'center',
            opacity: medianIn,
            transform: `translateY(${(1 - medianIn) * 50}px)`,
          }}
        >
          <div
            style={{
              height: 410,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                height: 315,
                width: 185,
                borderRadius: 92,
                background: `linear-gradient(180deg, ${P.secondary}, #1A4036)`,
                boxShadow: '0 22px 46px rgba(40,91,77,0.22)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                paddingBottom: 30,
              }}
            >
              <span style={{fontSize: 23, fontWeight: 800, color: BRAND_COLORS.cream}}>
                MEIO REAL
              </span>
            </div>
          </div>
          <div style={{fontSize: 26, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 20}}>
            mediana bruta
          </div>
          <div style={{fontSize: 60, color: P.secondary, fontWeight: 800}}>
            {formatBRL(episode.metrics.medianaBruta)}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 42,
          padding: '28px 32px',
          borderRadius: 28,
          background: BRAND_COLORS.white,
          boxShadow: '0 16px 38px rgba(37,42,46,0.08)',
          opacity: medianIn,
          transform: `translateY(${(1 - medianIn) * 30}px)`,
        }}
      >
        <div style={{fontSize: 23, fontWeight: 800, color: P.secondary, marginBottom: 18, textAlign: 'center'}}>
          O QUE É MEDIANA? COLOQUE TODOS EM FILA DO MENOR AO MAIOR:
        </div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px'}}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
            const isMid = idx === 4;
            return (
              <div
                key={idx}
                style={{
                  width: isMid ? 64 : 40,
                  height: isMid ? 64 : 40,
                  borderRadius: '50%',
                  background: isMid
                    ? P.secondary
                    : idx < 4
                      ? 'rgba(40,91,77,0.22)'
                      : 'rgba(113,43,82,0.25)',
                  border: isMid ? `4px solid ${BRAND_COLORS.gold}` : undefined,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: BRAND_COLORS.white,
                  fontSize: 19,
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
            marginTop: 14,
            fontSize: 21,
            fontWeight: 700,
            color: BRAND_COLORS.mutedLight,
          }}
        >
          <span>← metade ganha menos</span>
          <span style={{color: P.secondary}}>meio da fila</span>
          <span>metade ganha mais →</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const StadiumDistributionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = Math.max(0, frame - Math.round(42.7 * fps));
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
      <Kicker dark>A arquibancada dos salários</Kicker>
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
          startSec={42.9}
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
          startSec={42.7}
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
  const local = frame - Math.round(49.3 * fps);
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
        padding: '158px 74px 280px',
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
          <div style={{fontSize: 23, fontWeight: 800, color: P.primary, letterSpacing: 2}}>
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
            transform: `translateX(${(1 - split) * 44}px)`,
          }}
        >
          <div style={{fontSize: 23, fontWeight: 800, color: P.secondary, letterSpacing: 2}}>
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
          startSec={52.2}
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

const TopRankingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(58.3 * fps);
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
        padding: '148px 70px 265px',
        overflow: 'hidden',
      }}
    >
      <Topography dark opacity={0.13} />
      <Kicker dark>Ranking · Quem mais ganha</Kicker>
      <div style={{fontSize: 54, fontWeight: 800, lineHeight: 1.04}}>
        Os <span style={{color: BRAND_COLORS.gold}}>5 cargos no topo</span>
        <br />
        da folha municipal.
      </div>
      <div style={{fontSize: 22, fontWeight: 600, color: BRAND_COLORS.mutedDark, marginTop: 12}}>
        Cargos com pelo menos 10 servidores · mediana bruta (mar/2026)
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 32}}>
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
                padding: '20px 26px',
                opacity: p,
                transform: `translateX(${(1 - p) * -36}px)`,
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
                  <span style={{fontSize: 26, fontWeight: 800, color: BRAND_COLORS.gold}}>
                    #{role.rank}
                  </span>
                  <span style={{fontSize: 30, fontWeight: 800, color: BRAND_COLORS.white}}>
                    {role.label}
                  </span>
                  <span style={{fontSize: 19, fontWeight: 600, color: BRAND_COLORS.mutedDark}}>
                    ({role.count})
                  </span>
                </div>
                <div style={{textAlign: 'right'}}>
                  <span style={{fontSize: 34, fontWeight: 800, color: idx < 2 ? BRAND_COLORS.gold : BRAND_COLORS.cream}}>
                    {formatBRL(role.medianGross)}
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 6,
                  fontSize: 16,
                  fontWeight: 600,
                  color: BRAND_COLORS.mutedDark,
                }}
              >
                <span>{role.officialName}</span>
                <span>líq. mediano: {formatBRL(role.medianNet)}</span>
              </div>
              <div
                style={{
                  height: 10,
                  borderRadius: 5,
                  background: 'rgba(255,253,248,0.1)',
                  marginTop: 12,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: 5,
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
          marginTop: 26,
          padding: '22px 26px',
          borderRadius: 24,
          background: 'rgba(180,74,60,0.18)',
          border: `2px solid ${BRAND_COLORS.red}`,
          opacity: mayorIn,
          transform: `translateY(${(1 - mayorIn) * 28}px)`,
        }}
      >
        <div style={{fontSize: 19, fontWeight: 800, color: BRAND_COLORS.gold, letterSpacing: 1.5}}>
          REFERÊNCIA POLÍTICA
        </div>
        <div style={{fontSize: 25, fontWeight: 700, color: BRAND_COLORS.white, marginTop: 4}}>
          Prefeito: {formatBRL(episode.politicalReference.mayorGross)} · Secretários: {formatBRL(episode.politicalReference.secretariesMedianGross)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const HeadcountRankingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(83.2 * fps);

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '146px 68px 265px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.08} />
      <Kicker lightAccent={P.primary}>Pavilhões da Festa da Uva · Quantidade</Kicker>
      <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.04}}>
        Onde está a <span style={{color: P.primary}}>maioria</span>
        <br />
        dos servidores da cidade?
      </div>

      <div style={{marginTop: 12, display: 'flex', justifyContent: 'center'}}>
        <EditorialCollage
          src={`${MEDIA}/landmarks/pavilhoes-festa-da-uva.jpg`}
          width={944}
          height={335}
          startSec={83.2}
          durationSec={20.5}
          zoomFrom={1.0}
          zoomTo={1.05}
          feather="radial"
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
                padding: '18px 24px',
                boxShadow: '0 12px 30px rgba(37,42,46,0.08)',
                borderLeft: `8px solid ${color}`,
                opacity: p,
                transform: `translateY(${(1 - p) * 32}px)`,
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
                  <span style={{fontSize: 22, fontWeight: 800, color}}>#{role.rank}</span>
                  <span style={{fontSize: 28, fontWeight: 800, color: BRAND_COLORS.basalt}}>
                    {role.label}
                  </span>
                </div>
                <div style={{fontSize: 32, fontWeight: 800, color}}>
                  {role.count.toLocaleString('pt-BR')}{' '}
                  <span style={{fontSize: 22, fontWeight: 700, color: BRAND_COLORS.mutedLight}}>
                    ({role.pct.toLocaleString('pt-BR')}%)
                  </span>
                </div>
              </div>
              <div
                style={{
                  height: 10,
                  borderRadius: 5,
                  background: 'rgba(37,42,46,0.08)',
                  marginTop: 12,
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

      <div
        style={{
          fontSize: 20,
          color: 'rgba(37,42,46,0.68)',
          textAlign: 'center',
          marginTop: 18,
          fontWeight: 600,
        }}
      >
        total de registros somando níveis e planos de cada profissão (65% da folha)
      </div>
    </AbsoluteFill>
  );
};

const TenureJesusScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(104.0 * fps);
  const cutoffIn = spring({
    frame: Math.max(0, local - Math.round(1.4 * fps)),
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
              servidores (9,5%)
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
              50,8 anos de casa · antes do Parque do Sol (1976)
            </div>
          </div>
        </div>

        <div style={{width: 450, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <EditorialCollage
            src={`${MEDIA}/landmarks/jesus-terceiro-milenio.jpg`}
            width={450}
            height={615}
            startSec={104.0}
            durationSec={14}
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

const ParqueDoSolScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(117.8 * fps);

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
      years: '20+ anos de casa',
      color: P.primary,
      anim: topIn,
    },
    {
      label: 'MEIO DO PRÉDIO',
      count: episode.tenure.mid5to20Count,
      pct: episode.tenure.mid5to20Pct,
      years: '5 a 20 anos de casa',
      color: '#A66D1D',
      anim: midIn,
    },
    {
      label: 'BASE · RECÉM-CHEGADOS',
      count: episode.tenure.under5YearsCount,
      pct: episode.tenure.under5YearsPct,
      years: 'menos de 5 anos',
      color: P.secondary,
      anim: baseIn,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: BRAND_COLORS.cream,
        color: BRAND_COLORS.basalt,
        padding: '148px 62px 265px',
      }}
    >
      <Topography strokeColor={P.primary} opacity={0.09} />
      <Kicker lightAccent={P.primary}>Edifício Parque do Sol · 36 andares</Kicker>
      <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.04}}>
        A carreira distribuída
        <br />
        <span style={{color: P.primary}}>andar por andar.</span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 24,
          marginTop: 32,
          alignItems: 'center',
          height: 920,
        }}
      >
        <div
          style={{
            width: 470,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <EditorialCollage
            src={`${MEDIA}/landmarks/parque-do-sol.jpg`}
            width={470}
            height={780}
            startSec={117.8}
            durationSec={25}
            zoomFrom={1.0}
            zoomTo={1.05}
            feather="radial"
            blendMultiply
          />
          <div
            style={{
              fontSize: 19,
              fontWeight: 700,
              color: BRAND_COLORS.mutedLight,
              marginTop: 8,
              textAlign: 'center',
            }}
          >
            Edifício Parque do Sol · 36 andares (1976)
          </div>
        </div>

        {/* 3 cards padronizados e limpos: Pessoas (%) + Faixa de anos */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: 740,
            gap: 26,
          }}
        >
          {tiers.map((t) => (
            <div
              key={t.label}
              style={{
                background: BRAND_COLORS.white,
                borderRadius: 26,
                padding: '30px 28px',
                borderLeft: `10px solid ${t.color}`,
                boxShadow: '0 16px 36px rgba(37,42,46,0.1)',
                opacity: t.anim,
                transform: `translateX(${(1 - t.anim) * 40}px)`,
              }}
            >
              <div style={{fontSize: 19, fontWeight: 800, color: t.color, letterSpacing: 1.6}}>
                {t.label}
              </div>
              <div style={{fontSize: 50, fontWeight: 800, color: BRAND_COLORS.basalt, marginTop: 10, lineHeight: 1}}>
                {t.count.toLocaleString('pt-BR')}{' '}
                <span style={{fontSize: 28, fontWeight: 800, color: t.color}}>
                  ({t.pct.toLocaleString('pt-BR')}%)
                </span>
              </div>
              <div style={{fontSize: 24, fontWeight: 700, color: BRAND_COLORS.mutedLight, marginTop: 12}}>
                {t.years}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          fontSize: 21,
          fontWeight: 700,
          color: BRAND_COLORS.mutedLight,
          textAlign: 'center',
          marginTop: 8,
        }}
      >
        Analogia visual: 1 andar ≈ 1 ano de casa até a cobertura
      </div>
    </AbsoluteFill>
  );
};

const CaveatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - Math.round(143.2 * fps);
  const items = [
    ['benefícios e adicionais', P.secondary],
    ['férias e outras verbas', BRAND_COLORS.gold],
    ['não é salário-base', P.primary],
    ['não soma idade / INSS prévio', BRAND_COLORS.red],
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
            startSec={143.2}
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
    time < 21.05 ||
    (time >= 42.6 && time < 49.25) ||
    (time >= 58.15 && time < 83.15) ||
    (time >= 103.9 && time < 117.7) ||
    time >= 143.15;

  return (
    <AbsoluteFill
      style={{
        fontFamily: BRAND_IDENTITY.fontFamily,
        background: BRAND_COLORS.basalt,
      }}
    >
      <Audio src={staticFile(`${MEDIA}/narration.mp3`)} volume={1} />
      <Scene start={0} end={4.65}>
        <OpeningScene />
      </Scene>
      <Scene start={4.35} end={21.2}>
        <StadiumScaleScene />
      </Scene>
      <Scene start={20.9} end={42.75}>
        <MeanMedianScene />
      </Scene>
      <Scene start={42.45} end={49.4}>
        <StadiumDistributionScene />
      </Scene>
      <Scene start={49.1} end={58.35}>
        <NetMinWageScene />
      </Scene>
      <Scene start={58.05} end={83.3}>
        <TopRankingScene />
      </Scene>
      <Scene start={83.0} end={104.05}>
        <HeadcountRankingScene />
      </Scene>
      <Scene start={103.75} end={117.85}>
        <TenureJesusScene />
      </Scene>
      <Scene start={117.55} end={143.3}>
        <ParqueDoSolScene />
      </Scene>
      <Scene start={143.0} end={151.9}>
        <CaveatScene />
      </Scene>
      <Scene start={151.6} end={durationInFrames / fps}>
        <BrandOutro
          seriesLabel={`Série ${episode.series}`}
          ctaQuestion={episode.outroCredit}
          primaryColor={P.primary}
          startSec={151.6}
        >
          <div style={{position: 'absolute', left: 26, bottom: 290, opacity: 0.68}}>
            <EditorialCollage
              src={`${MEDIA}/landmarks/praca-dante.jpg`}
              width={490}
              height={370}
              startSec={151.6}
              durationSec={5}
            />
          </div>
          <div style={{position: 'absolute', right: 32, bottom: 280, opacity: 0.72}}>
            <EditorialCollage
              src={`${MEDIA}/landmarks/monumento-imigrante.jpg`}
              width={320}
              height={425}
              startSec={151.6}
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
