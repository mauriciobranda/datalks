# Regra Geral de Roteiros — DataTalks.ia (`@datatalks.ia`)

> Todo episódio do **DataTalks.ia** — de qualquer temporada ou tema — segue esta arquitetura padrão de **5 blocos** (moldura fixa do canal + miolo 100% dinâmico), com alvo de **~90 segundos (`1:30`)** em formato vertical (`1080 × 1920`, `30 fps`, fonte **Poppins**).

---

## 1. Arquitetura padrão de 5 blocos (`~90s`)

```text
[1. INTRO FIXA]           → sempre igual (assinatura de entrada do canal)
        ↓  corte seco
[2. CHAMADA DINÂMICA]     → gancho "Você conhece...?" + tema do episódio
        ↓
[3. CORPO DO CONTEÚDO]    → história visual com os dados (dinâmico, ~60–72s)
        ↓
[4. FECHAMENTO DO TEMA]   → ressalva curta + pergunta aberta + fonte escrita na tela
        ↓  respiro curto (~0,8s)
[5. ASSINATURA FIXA]      → slide final padrão DataTalks.ia + @datatalks.ia (sempre igual)
```

| # | Bloco | Tipo | Tempo-alvo | Regra narrativa e visual |
|---:|---|---|---:|---|
| 1 | **Intro Fixa (`BrandIntro`)** | **Fixo** | `2,5–3s` | Ondas sonoras + logo **DataTalks.ia** + `@datatalks.ia`. Fala fixa: *“Bora traduzir mais dados? Hoje vamos falar de...”* → corte seco. |
| 2 | **Chamada Dinâmica** | Dinâmico | `4–5s` | Gancho no tom *“Você conhece os dados de [tema] da sua cidade / do seu dia a dia? Hoje vamos começar por [recorte].”* + imagem principal estilizada + título grande. |
| 3 | **Corpo do Conteúdo** | Dinâmico | `65–72s` | 5 a 6 cenas visuais diretas: **escala palpável**, **número que engana vs. medida real**, **tradução para o bolso/dia a dia**, **rankings/recortes** e **analogia visual memorável**. |
| 4 | **Fechamento do Tema** | Dinâmico | `6–7s` | Ressalva honesta do que o dado *não* diz + pergunta para comentários + **`Fonte deste vídeo: <URL>` escrita na tela (sem narrar a URL)**. |
| 5 | **Assinatura Fixa (`BrandOutro`)** | **Fixo** | `6–7s` | Respiro curto antes de falar + slide final padrão **DataTalks.ia** (*“Os números falam. A gente traduz.”*, *“Curte, salva e compartilha”*, **`@datatalks.ia`**). |

---

## 2. Regras de escrita falada (`pt-BR`) e design

- **Duração-alvo:** **`85s` a `95s` (`~1:30`)**, ritmo dinâmico e natural de Reels sem apressar a voz.
- **Telas minimalistas e fonte grande (`Poppins`):** nunca narrar palavra por palavra tudo que já está escrito num ranking — a tela mostra os 5 itens; a voz destaca o líder, o padrão e a surpresa.
- **Analogias humanas e reais:** usar referências palpáveis (estádio, prédio, salários mínimos, horas de trabalho, distância real) e evitar comparações artificiais.
- **Identidade limpa:** exibir apenas **DataTalks.ia** e **`@datatalks.ia`** na tela (sem rótulos internos de temporada na interface do vídeo).
- **Privacidade e transparência:** nunca expor nomes ou rostos identificáveis de pessoas comuns; todo número vem validado do `data.json` do episódio.

---

## 3. Como organizar cada episódio no repositório

```text
seasons/
  sXX-<nome-da-temporada>/
    epXX-<slug-do-episodio>/
      README.md          # Ficha técnica, fontes oficiais e checklist de QA
      roteiro.md         # Roteiro finalizado seguindo templates/roteiro-template.md
      data.json          # Dados validados (sem dados pessoais)
      prompts/           # Prompts específicos usados para gerar/evoluir este episódio
      subtitles/         # narration.txt e narration.vtt sincronizados
```

Os arquivos de mídia servidos pelo Remotion ficam espelhados em `video/public/episodes/sXX-epXX/`, e os componentes fixos (`BrandIntro`, `BrandOutro`, `SourceFooter`, `Caption`) vivem em `video/src/components/BrandChrome.tsx`.
