# Prompt Claude — S01 · EP01 (Caxias do Sul)

Use este prompt em uma sessão do Claude com acesso ao repositório `mauriciobranda/datalks` para auditar os cálculos, evoluir a pipeline de dados ou criar variações do **S01 · EP01**.

## Arquivos de referência

- Regras gerais: `docs/regras-roteiro.md` e `docs/editorial-e-ia.md`
- Episódio: `seasons/s01-cidade-aberta/ep01-caxias-do-sul/` (`README.md`, `roteiro.md`, `data.json`)
- Composição: `video/src/compositions/s01/Episode01Caxias.tsx`
- Mídia: `video/public/episodes/s01-ep01/`
- Base CSV (somente leitura): `https://raw.githubusercontent.com/mauriciobranda/remunera/main/data/01032026/remuneracoes_raw.csv`

## Tarefas esperadas ao evoluir este episódio

1. Validar ou automatizar o cálculo de `seasons/s01-cidade-aberta/ep01-caxias-do-sul/data.json` a partir do CSV original, mantendo testes automatizados para todos os indicadores (`7.238` vínculos, `155` cargos, média `R$ 9.537`, mediana bruta `R$ 7.746,94`, líquida `R$ 5.183,84`, `64%` entre R$ 5 mil e R$ 10 mil, e medianas dos 4 cargos exatos) e garantindo ausência total de nomes pessoais.
2. Preservar as analogias oficiais do episódio (**Estádio Alfredo Jaconi — 19.924 lugares** e **salário mínimo de mar/2026 — R$ 1.621**) e as 4 colagens editoriais estilo *Vox*.
3. Executar `npm run typecheck` e renderizar a prévia/MP4 final em `video/out/datalks-s01-ep01-caxias.mp4`.
