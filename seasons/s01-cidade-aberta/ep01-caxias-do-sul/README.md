# S01 · EP01 — Quanto ganha um servidor público em Caxias do Sul?

- **Temporada:** Temporada 01 — Cidade Aberta (`s01-cidade-aberta`)
- **Cidade:** Caxias do Sul (RS)
- **Período analisado:** Março de 2026
- **Duração final:** `86,5s` (`2595 frames` a `30 fps`, `1080 × 1920`)
- **Composição Remotion:** `Episode01Caxias` (`video/src/compositions/s01/Episode01Caxias.tsx`)

---

## Conteúdo desta pasta

- [roteiro.md](roteiro.md) — Roteiro completo cena por cena + texto integral falado
- [data.json](data.json) — Fonte única dos dados validados do episódio (sem nenhum nome de servidor)
- [prompts/antigravity.md](prompts/antigravity.md) — Prompt de produção para Google Antigravity
- [prompts/claude.md](prompts/claude.md) — Prompt de produção para Claude
- [subtitles/narration.txt](subtitles/narration.txt) e [subtitles/narration.vtt](subtitles/narration.vtt) — Locução e legendas sincronizadas

Os ativos servidos pelo Remotion ficam em `video/public/episodes/s01-ep01/` (`narration.mp3` + 4 colagens editoriais em `landmarks/`).

---

## Fontes oficiais e metodologia

1. **Folha de remunerações (mar/2026):** `https://remuneracoes.caxias.rs.gov.br/` (base versionada em `mauriciobranda/remunera/data/01032026/remuneracoes_raw.csv`).
   - **Unidade de análise:** **vínculo** (`7.238` vínculos em `155` cargos; `6.661` nomes distintos, sendo `577` com dois vínculos). Nenhum nome individual é exportado ou exibido.
   - **Média bruta:** `R$ 9.537,00`
   - **Mediana bruta:** `R$ 7.746,94` (`Q1 = R$ 5.995,37`, `Q3 = R$ 10.616,21`)
   - **Faixa de R$ 5 mil a R$ 10 mil brutos:** `64,0%` dos vínculos
   - **Mediana líquida:** `R$ 5.183,84` (diferença aproximada de `R$ 2.563,10` em descontos)
2. **Estádio Alfredo Jaconi (capacidade oficial CBF):** `19.924` lugares → `7.238 / 19.924 = 36,3%` (mais de 1/3 do estádio; `33,4%` considerando pessoas distintas).
3. **Salário mínimo oficial em março de 2026:** `R$ 1.621,00` (`Decreto nº 12.797/2025`) → `R$ 5.183,84 / R$ 1.621,00 ≈ 3,2` salários mínimos.

## Checklist de QA

- [x] Todos os números conferem com `data.json`
- [x] Zero nomes de servidores em código, JSON ou vídeo
- [x] Analogias realistas e verificáveis (Alfredo Jaconi + salários mínimos de mar/2026)
- [x] Colagens editoriais estilo *Vox* dos 4 marcos de Caxias do Sul
- [x] Fonte oficial legível em cenas claras e escuras (`SourceFooter` adaptativo)
- [x] Narração neural `pt-BR` normalizada (`-16 LUFS`) com fechamento **Datalks**
