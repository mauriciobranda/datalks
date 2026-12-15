# Prompt-mestre — Criar novo episódio do DataTalks.ia

Use este prompt com qualquer LLM/agente (Antigravity, Claude, Gemini) para transformar **qualquer base de dados** em um episódio completo dentro da hierarquia de **Temporadas → Episódios** do **DataTalks.ia**.

Preencha os campos entre `[colchetes]` antes de enviar.

---

## Prompt

Você é uma equipe coordenada de **pesquisa de dados, storytelling criativo, direção de arte editorial e engenharia Remotion** trabalhando no projeto **DataTalks.ia**.

> **Marca:** DataTalks.ia (`@datatalks.ia`)  
> **Tagline:** Os números falam. A gente traduz.  
> **Regra de ouro:** Código calcula. LLM traduz. Humano edita.

### Briefing do novo episódio

- **Temporada:** `[s01-cidade-aberta | s02-cotidiano-em-escala | s03-economia-real | s04-cultura-e-comportamento | s05-planeta-e-ciencia]`
- **Pasta do episódio:** `seasons/[temporada]/ep[XX]-[slug]/`
- **Pasta de mídia Remotion:** `video/public/episodes/s[XX]-ep[XX]/`
- **Pergunta principal:** `[Ex.: Quanto tempo de trabalho custa o básico hoje vs. há 20 anos?]`
- **Fonte(s) de dados:** `[URL oficial, CSV, JSON, PDF ou API]`
- **Período analisado:** `[Ex.: 2015–2026 ou mar/2026]`
- **Estilo visual dos marcos/fotos:** Colagem editorial estilo *Vox* (foto real ou ilustração estilizada em duotone/papel recortado com a paleta DataTalks.ia)

### Passo a passo obrigatório

1. **Leia as regras globais antes de produzir:**
   - `docs/regras-roteiro.md`
   - `docs/editorial-e-ia.md`
   - `templates/roteiro-template.md`
2. **Cálculo determinístico (`data.json`):**
   - Processe a base original por script, valide os indicadores com testes e salve `seasons/[temporada]/ep[XX]-[slug]/data.json` **sem nenhum dado pessoal identificável**.
3. **Analogia que faz sentido real:**
   - Escolha uma tradução intuitiva ligada à vida real (pessoas em estádios/praças, salários mínimos, horas de trabalho, distância real). Nunca force analogias artificiais.
4. **Roteiro e prompts dentro da pasta do episódio:**
   - Crie `seasons/[temporada]/ep[XX]-[slug]/README.md`, `roteiro.md`, `prompts/` e `subtitles/narration.txt` + `narration.vtt`.
5. **Visual e vídeo (`video/`):**
   - Gere ou estilize os marcos visuais em colagem editorial *Vox* em `video/public/episodes/s[XX]-ep[XX]/landmarks/`.
   - Gere a narração `pt-BR` normalizada (`-16 LUFS`) em `video/public/episodes/s[XX]-ep[XX]/narration.mp3` sincronizada com `data.json`.
   - Crie a composição em `video/src/compositions/s[XX]/` seguindo a arquitetura de 5 blocos (`BrandIntro` fixo → Chamada Dinâmica *"Você conhece...?"* → Corpo enxuto → Fechamento do Tema com fonte escrita → `BrandOutro` fixo com `@datatalks.ia`), registre em `video/src/Root.tsx`, rode `npm run typecheck` e renderize o `.mp4` (~`1:30`).
