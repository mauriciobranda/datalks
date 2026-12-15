# Spec do Episódio — S01 · EP01: Mapa de cargos e remunerações da Prefeitura de Caxias do Sul-RS

- **ID:** `ep01-caxias`
- **Pasta:** `seasons/s01-cidade-aberta/ep01-caxias-do-sul/`
- **Composição Remotion:** `Episode01Caxias` (`video/src/compositions/s01/Episode01Caxias.tsx`)
- **Duração contratada:** `87,07s` (`2.612 frames` @ `30 fps`)

---

## 1. Fontes Oficiais e Critérios Metodológicos
1. **Folha municipal:** Portal de Remunerações da Prefeitura de Caxias do Sul (`https://remuneracoes.caxias.rs.gov.br/`), competência **março de 2026** (`7.238` registros ativos, `6.661` servidores distintos em `155` cargos).
2. **Estádio Alfredo Jaconi:** capacidade oficial CBF = `19.924` lugares (`7.238 / 19.924 = 36,3%`, mais de `1/3`).
3. **Salário mínimo nacional (mar/2026):** `R$ 1.621,00` (Decreto nº 12.797/2025) → mediana líquida `R$ 5.183,84 ≈ 3,2` salários mínimos.
4. **Top 5 salários brutos:** filtro de cargos com `>= 10` contratos ativos, ordenados pela **mediana bruta** (evita distorção de cargos únicos ou outliers isolados).
5. **Top 5 profissões por quantidade:** agrupamento de planos/níveis equivalentes da mesma carreira (ex.: Professores = `3.212` / `44,4%`).
6. **Edifício Parque do Sol (`36` andares, `1976`):** analogia de `1 andar ≈ 1 ano` de casa (`< 5 anos`: `2.158 · 29,8%`; `5–20 anos`: `4.167 · 57,6%`; `20+ anos`: `913 · 12,6%`).

---

## 2. Critérios de Aceite (Definition of Done)
- [x] Zero nomes próprios, CPFs ou rostos identificáveis de servidores.
- [x] Arquitetura completa de 5 blocos com `BrandIntro` e `BrandOutro` reutilizáveis (`DataTalks.ia` / `@datatalks.ia`).
- [x] Sem repetição da palavra *“Hoje”* entre a Intro Fixa e a Chamada Dinâmica.
- [x] Sem caixa de URL no fechamento e sem texto de CTA no último slide (apenas 3 ícones + `@datatalks.ia`).
- [x] Foley SFX sutil sincronizado às transições e impactos + áudio final normalizado em `-16 LUFS`.
- [x] `node scripts/validate_repo.mjs` e `npm --prefix video run typecheck` passando com 0 erros.
- [x] Grade visual de QA 4×4 (`16` frames) extraída direto do `.mp4` e auditada sem overlaps ou cortes.
