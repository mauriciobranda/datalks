# DataTalks.ia — Engine de Vídeo (`video/`)

Aplicação Remotion + React + TypeScript que renderiza os episódios verticais (`1080 × 1920`, `30 fps`, H.264) do **DataTalks.ia**.

## Como se conecta às temporadas

- Os **dados validados**, **roteiros**, **prompts** e **legendas** moram na pasta do episódio em `seasons/sXX-<temporada>/epXX-<slug>/`.
- A composição em `src/compositions/sXX/` importa `data.json` diretamente da pasta do episódio (fonte única de verdade).
- Os arquivos de mídia servidos em runtime pelo Remotion ficam em `public/episodes/sXX-epXX/` (`narration.mp3` + `landmarks/*.jpg`).

## Executar e renderizar

Requisitos: Node.js 20+, npm e FFmpeg.

```bash
cd video
npm ci
npm run typecheck
npm run studio
```

Para renderizar o **S01 · EP01 (Caxias do Sul)**:

```bash
npm run render:preview
npm run render
```

Arquivo gerado: `out/datalks-s01-ep01-caxias.mp4` (`1080 × 1920`, `30 fps`, H.264, `86,5s`, áudio já normalizado em `-16 LUFS`).
