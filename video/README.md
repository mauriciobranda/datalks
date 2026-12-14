# Datalks Vídeo — Episódio 01 (Série Cidade Aberta)

Animação vertical do episódio **“Quanto ganha um servidor público em Caxias do Sul?”**, produzida com Remotion, React, TypeScript e SVG.

## Estrutura do código

- `src/theme/tokens.ts`: paleta-base do **Datalks** + paletas temáticas/locais (ex.: Caxias do Sul);
- `src/data/episode01-caxias.json`: dados estruturados do episódio (sem nenhum nome de servidor), métricas, analogia e legendas;
- `src/components/BrandChrome.tsx`: componentes reutilizáveis da marca (`Scene`, `Topography`, `SourceFooter` com contraste adaptativo, `Caption`, `Kicker`, `CountUp`, `BrandOutro`);
- `src/components/CaxiasVisuals.tsx`: elementos vetoriais e visuais específicos de Caxias do Sul;
- `src/compositions/Episode01Caxias.tsx`: composição do Ep. 01;
- `public/narration.mp3`: faixa de narração atual (`pt-BR`);
- `public/narration.txt`: roteiro integral atualizado com o fechamento **Datalks**;
- `public/narration.vtt`: legendas com marcação de tempo atualizadas;
- `out/`: prévias e MP4 finais (ignorada no Git).

> **Nota sobre o áudio (`public/narration.mp3`):** o arquivo `narration.mp3` foi preservado da versão piloto e ainda pronuncia o nome antigo nos últimos 2 segundos (`01:19.93–01:21.75`). Ao regerar a narração via TTS a partir de `public/narration.txt`, o encerramento já sairá sincronizado com **“Datalks. Quanto ganha um servidor na sua cidade?”**.

## Executar

Requisitos: Node.js 20+, npm e FFmpeg.

```bash
cd video
npm ci
npm run typecheck
npm run studio
```

## Renderizar

```bash
npm run render:preview
npm run render
```

O render final é gerado em `out/datalks-ep01-caxias.mp4` (`1080 × 1920`, `30 fps`, H.264).

Para normalizar o áudio para Reels/Shorts/TikTok:

```bash
ffmpeg -y \
  -i out/datalks-ep01-caxias.mp4 \
  -map 0:v:0 -map 0:a:0 -c:v copy \
  -af loudnorm=I=-16:LRA=7:TP=-1.5 \
  -c:a aac -b:a 192k -movflags +faststart \
  out/datalks-ep01-caxias-social.mp4
```

## Melhorias aplicadas na migração para Datalks

- Marca e encerramento atualizados para **Datalks — Os números falam. A gente traduz.**;
- Rodapé de fonte (`SourceFooter`) com contraste adaptativo para fundos claros e escuros;
- Correção do contador (`CountUp`) para animar corretamente na entrada da cena;
- Separação dos dados em `src/data/episode01-caxias.json` (sem nomes individuais);
- Exibição das denominações oficiais dos cargos abaixo do rótulo amigável na cena de profissões.
