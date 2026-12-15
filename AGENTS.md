# AGENTS.md — Guardrails Permanentes do DataTalks.ia (`@datatalks.ia`)

> Leia este arquivo e `specs/video-spec.md` antes de criar, editar ou auditar qualquer episódio do **DataTalks.ia**.

## 1. Identidade e Marca (Não-negociável)
- **Marca:** `DataTalks.ia`
- **Handle oficial:** `@datatalks.ia`
- **Tagline:** `Os números falam. A gente traduz.`
- **Tipografia:** `Poppins` em todo o vídeo (`@fontsource/poppins`), com `font-variant-numeric: lining-nums tabular-nums` em todos os contadores e valores monetários.
- **Limpeza de interface:** nunca exibir rótulos internos de temporada (ex.: *"Série Cidade Aberta"*) na tela do vídeo; nunca usar handles antigos (`@datalks.traduz`, `@datalks.ia`).

## 2. Arquitetura Obrigatória de 5 Blocos (`~90s` / `1:30`)
Todo episódio vertical (`1080 × 1920`, `30 fps`) deve usar os componentes fixos de `video/src/components/BrandChrome.tsx`:
1. **Intro Fixa (`BrandIntro`, `~3s`):** ondas sonoras + `DataTalks.ia` + *“Bora traduzir mais dados? Hoje vamos falar de...”* + `@datatalks.ia` → **corte seco** (`fadeFrames={0}`).
2. **Chamada Dinâmica (`~5s`):** gancho *“Você conhece...?”* **sem repetir a palavra “Hoje”** + imagem principal estilizada + título grande.
3. **Corpo do Conteúdo (`~65–70s`):** 5 a 6 cenas diretas e minimalistas com dados calculados por script (nunca inventados por LLM).
4. **Fechamento do Conteúdo (`~4–5s`):** ressalva metodológica curta e honesta + visual principal limpo (sem caixa de URL poluindo a tela).
5. **Assinatura Fixa (`BrandOutro`, `~8s`):** respiro silencioso (~`0,75s`) + `DataTalks.ia` + *“Os números falam. A gente traduz.”* + **apenas 3 ícones** (curtir, salvar, compartilhar — sem texto) + `@datatalks.ia`.

## 3. Regras Visuais e Sonoras (Anti-Slide-Slop)
- **Zero paredes de texto:** no máximo 1 ideia por cena; rankings exibem os 5 itens na tela enquanto a voz destaca apenas o líder e o padrão.
- **Textura e movimento físico:** usar `PaperGrainOverlay` (textura tátil sutil), `Scene` com `transition="blur"` (*Speed-Blur Seam*) nas trocas do corpo e `PhysicalEntrance` (`riseSnap`, `heavyDrop`, `clipReveal`) em vez de fade-in genérico.
- **Áudio broadcast (`-16 LUFS`):** voz `pt-BR` clara combinada com **Foley SFX sutil** (`pipelines/audio/synth_foley.py`) sincronizado nas transições e impactos principais — nunca competir com a voz.

## 4. Privacidade e Integridade dos Dados
- **Zero PII:** nunca expor nomes próprios, CPFs, matrículas ou rostos identificáveis de servidores/cidadãos comuns em `data.json`, legendas, imagens ou código.
- **Single source of truth:** todo número no vídeo deve vir do `data.json` do episódio, validado contra `specs/episode-data.schema.json`.

## 5. Checklist de QA em 3 Gates (Obrigatório antes de publicar)
1. **Gate 1 (Dados & Contratos):** rodar `node scripts/validate_repo.mjs` e `npm --prefix video run typecheck` → **0 erros**.
2. **Gate 2 (Assets & Semântica):** checar que todas as imagens estilizadas (`landmarks/`) estão sem texto garbled, sem rostos identificáveis e integradas à paleta.
3. **Gate 3 (Contact Sheet 4×4 do MP4 final):** após `npm --prefix video run render`, gerar a grade de 16 frames direto do MP4 com `python3 pipelines/qa/contact_sheet.py` e auditar visualmente margens seguras, contraste do rodapé, alinhamento e legibilidade antes do `git push`.
