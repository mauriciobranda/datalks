# DataTalks.ia

> **Os números falam. A gente traduz.**

## O que é o DataTalks.ia

**DataTalks.ia** é um projeto criativo de storytelling visual com dados. A proposta é pegar informações valiosas que hoje ficam escondidas em portais difíceis, planilhas frias, relatórios longos ou bases subaproveitadas — e traduzi-las em histórias visuais curtas, claras e memoráveis.

O projeto **não é apenas sobre dados públicos ou transparência**. Dados públicos estreiam a **Temporada 01 (Cidade Aberta)**, mas o DataTalks.ia nasce multi-tema para cobrir economia do dia a dia, cotidiano em escala, cultura, esporte, trabalho, clima e ciência — sempre usando **IA e LLMs como copilotos de tradução criativa** (*“Código calcula. LLM traduz. Humano edita.”*).

---

## Hierarquia do repositório (Regras → Temporadas → Episódios)

Todo o conteúdo segue uma separação clara entre **regras gerais / templates**, **temporadas e episódios** (onde roteiros, dados, legendas e prompts moram juntos) e a **engine de renderização (`video/`)**:

```text
datalks/
├── AGENTS.md                                  # Guardrails permanentes para agentes de IA (DataTalks.ia)
├── README.md                                  # Visão geral do projeto e mapa das temporadas
├── .github/workflows/ci.yml                   # CI automático (Gate 1 + TypeScript typecheck)
├── specs/                                     # Especificações formais (Spec-Driven Development)
│   ├── video-spec.md                          # Contrato técnico/visual, motion, áudio e 3 Gates QA
│   ├── episode-data.schema.json               # JSON Schema obrigatório para todo data.json
│   └── s01-ep01-caxias.spec.md                # Spec e critérios de aceite do Ep. 01
├── scripts/
│   └── validate_repo.mjs                      # Validador Gate 1 (Schema, Privacidade, Marca, Mídia)
├── pipelines/
│   ├── audio/                                 # Sintetizador Foley SFX procedural (MIT) e mixer -16 LUFS
│   └── qa/                                    # Gerador de Contact Sheet 4×4 (16 frames) direto do MP4
├── docs/
│   ├── regras-roteiro.md                      # Regra geral de roteiros (5 blocos, ~1:30)
│   └── editorial-e-ia.md                      # Como usar IA/LLMs na tradução criativa de dados
├── templates/
│   ├── prompt-novo-episodio.md                # Prompt-mestre reutilizável para criar novos episódios
│   └── roteiro-template.md                    # Template padrão para novos roteiros
├── seasons/
│   └── s01-cidade-aberta/                     # Temporada 01 — Dados públicos e urbanos
│       ├── README.md                          # Guia e backlog da temporada
│       └── ep01-caxias-do-sul/                # Tudo do Ep. 01 no mesmo lugar:
│           ├── README.md                      # Ficha técnica, fontes e QA
│           ├── roteiro.md                     # Roteiro final aprovado (cena por cena)
│           ├── data.json                      # Dados validados (sem nomes individuais)
│           ├── audio/foley_cues.json          # Cue sheet de efeitos sonoros sincronizados
│           ├── prompts/                       # Prompts específicos do episódio
│           └── subtitles/                     # narration.txt e narration.vtt sincronizados
└── video/                                     # Engine Remotion + React + TypeScript
    ├── public/episodes/s01-ep01/              # Colagens editoriais (landmarks/) e narration.mp3
    └── src/
        ├── theme/tokens.ts                    # Paleta-base DataTalks.ia + paletas por temporada
        ├── components/                        # BrandIntro, BrandOutro, PaperGrain, PhysicalEntrance
        └── compositions/s01/                  # Composições organizadas por temporada
```

---

## Temporadas e editorias planejadas

| Temporada | Tema | Foco |
|---|---|---|
| **S01 · Cidade Aberta** *(ativa)* | Dados públicos e urbanos | Folhas municipais, orçamento, serviços e infraestrutura usando marcos reais da cidade |
| **S02 · Cotidiano em Escala** | Vida prática em números | Trânsito, resíduos, tempo de vida, moradia e consumo traduzidos em escalas humanas |
| **S03 · Economia Real** | Bolso e trabalho | Poder de compra, salários mínimos, tarifas, inflação sentida no dia a dia |
| **S04 · Cultura & Comportamento** | Esporte, música e internet | Streaming, futebol, cinema, hábitos digitais e curiosidades culturais |
| **S05 · Planeta & Ciência** | Clima, energia e futuro | Água invisível, temperatura histórica, demografia e tecnologia |

---

## Estreia — S01 · EP01: Mapa de cargos e remunerações da Prefeitura de Caxias do Sul-RS

- **Pasta completa do episódio:** [seasons/s01-cidade-aberta/ep01-caxias-do-sul/](seasons/s01-cidade-aberta/ep01-caxias-do-sul/)
- **Roteiro pronto:** [roteiro.md](seasons/s01-cidade-aberta/ep01-caxias-do-sul/roteiro.md)
- **Dados validados:** [data.json](seasons/s01-cidade-aberta/ep01-caxias-do-sul/data.json)
- **Visual e renderização:** [video/README.md](video/README.md)

Usa o formato padrão de **5 blocos do DataTalks.ia (`@datatalks.ia`)** em **`~1:30`** (`Intro Fixa` → `Chamada Dinâmica` → `Corpo` → `Fechamento do Tema` → `Assinatura Fixa`) com colagens editoriais estilo *Vox* de Caxias do Sul (**Prefeitura de Caxias do Sul**, **Estádio Alfredo Jaconi**, **servidores de costas sem rostos** e **Edifício Parque do Sol**) para traduzir:
- **~6.661 servidores (`7.238` contratos em `155` cargos)** → mais de **1/3** da capacidade oficial do **Estádio Alfredo Jaconi** (`19.924` lugares — CBF);
- **Média (`R$ 9.537`) vs. Mediana bruta (`R$ 7.747`)** (explicada visualmente como o meio da fila) e **64%** entre `R$ 5 mil` e `R$ 10 mil` brutos;
- **Mediana líquida (`R$ 5.184`)** → **≈ 3,2 salários mínimos** de mar/2026 (`R$ 1.621`);
- **Dois rankings:** Top 5 cargos que mais pagam (≥ 10 servidores) e Top 5 profissões com mais pessoas (`Professores: 3.212 — 44,4%`);
- **Tempo de casa nos 36 andares do Edifício Parque do Sol:** `2.158 (29,8%)` na base (`< 5` anos), `4.167 (57,6%)` no meio (`5–20` anos) e `913 (12,6%)` no topo (`20+` anos, perto da aposentadoria).

---

## Como criar um novo episódio

1. Leia [AGENTS.md](AGENTS.md), [specs/video-spec.md](specs/video-spec.md) e [docs/regras-roteiro.md](docs/regras-roteiro.md).
2. Crie a pasta `seasons/sXX-<temporada>/epXX-<slug>/` copiando [templates/roteiro-template.md](templates/roteiro-template.md).
3. Use [templates/prompt-novo-episodio.md](templates/prompt-novo-episodio.md) com seu LLM favorito para gerar o `data.json`, roteiro, `audio/foley_cues.json`, colagens editoriais, narração mixada com Foley e composição Remotion.
4. Rode os **3 Gates**: `npm --prefix video run validate` (**Gate 1**), revisão dos assets (**Gate 2**) e `npm --prefix video run render` + `python3 pipelines/qa/contact_sheet.py` (**Gate 3**).
