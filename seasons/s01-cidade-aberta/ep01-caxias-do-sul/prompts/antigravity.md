# Prompt Antigravity — S01 · EP01 (Caxias do Sul)

Use este prompt para auditar, evoluir ou regenerar o **EP01 da Temporada 01 (Cidade Aberta)** no projeto **DataTalks.ia**.

## Contexto

- **Pasta do episódio:** `seasons/s01-cidade-aberta/ep01-caxias-do-sul/`
- **Roteiro:** `seasons/s01-cidade-aberta/ep01-caxias-do-sul/roteiro.md`
- **Dados:** `seasons/s01-cidade-aberta/ep01-caxias-do-sul/data.json`
- **Composição Remotion:** `video/src/compositions/s01/Episode01Caxias.tsx`
- **Ativos de vídeo:** `video/public/episodes/s01-ep01/` (`narration.mp3` + `landmarks/*.jpg`)
- **Base CSV original (somente leitura):** `https://raw.githubusercontent.com/mauriciobranda/remunera/main/data/01032026/remuneracoes_raw.csv`

## Diretrizes deste episódio

1. **Zero nomes de servidores** em qualquer artefato, JSON ou frame.
2. **Estética editorial *Vox*:** usar colagens estilizadas dos 4 marcos de Caxias do Sul (**Praça Dante & Catedral**, **Estádio Alfredo Jaconi**, **Pavilhões da Festa da Uva** e **Monumento Nacional ao Imigrante**).
3. **Analogias realistas e verificáveis:**
   - **Estádio Alfredo Jaconi (19.924 lugares — CBF):** 7.238 vínculos ocupam `36,3%` (mais de 1/3 do estádio) + grade de arquibancada destacando os `64%` entre R$ 5 mil e R$ 10 mil brutos.
   - **Salário mínimo oficial em mar/2026 (`R$ 1.621` — Decreto nº 12.797/2025):** mediana líquida de `R$ 5.183,84` ≈ `3,2` salários mínimos.
4. **Cargos com denominação oficial da base:** `PROFESSOR G1 AI`, `AGENTE ADMINISTRATIVO - LC 409`, `TECNICO EM ENFERMAGEM - LC 409`, `MEDICO 12H - LC 409`.
5. **QA obrigatório:** rodar `npm run typecheck`, renderizar `out/datalks-s01-ep01-caxias.mp4`, conferir contraste do rodapé em cenas claras e escuras e validar sincronização da locução.
