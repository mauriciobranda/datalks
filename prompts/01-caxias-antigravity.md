# Prompt para Google Antigravity — Episódio 01 (Série Cidade Aberta)

Copie o conteúdo abaixo para uma sessão no Google Antigravity conectada ao repositório `mauriciobranda/datalks`.

---

## Prompt

Trabalhe como uma equipe coordenada de engenharia, análise de dados, motion design e controle de qualidade para evoluir e validar o **Episódio 01** do projeto **Datalks** (Série **Cidade Aberta**).

### Identidade

```text
Projeto: Datalks
Tagline: Os números falam. A gente traduz.
Série: Cidade Aberta
Episódio 01: Quanto ganha um servidor público em Caxias do Sul?
Formato: 1080 × 1920, 30 fps, 70–85 segundos
Idioma: português brasileiro
Tom: curioso, criativo, próximo, didático e apartidário
```

### Repositórios e fontes

- **Projeto:** `https://github.com/mauriciobranda/datalks`
- **Base de dados (somente leitura):** `https://raw.githubusercontent.com/mauriciobranda/remunera/main/data/01032026/remuneracoes_raw.csv`
- **Fonte oficial exibida no vídeo:** `Fonte: remuneracoes.caxias.rs.gov.br` — `mar/2026`
- **Fontes secundárias da analogia:**
  - Moeda de R$ 1 (`1,95 mm`): `https://www.bcb.gov.br/cedulasemoedas/moedasemitidas`
  - Obelisco do Monumento ao Imigrante (`20,96 m`): `https://www.camaracaxias.rs.gov.br/noticias/index/28917`

### Regras inegociáveis

1. **Nunca** exibir nomes ou fotos de servidores (nem no vídeo, nem em JSONs, logs ou fixtures).
2. Calcular tudo por **vínculo** (há 577 nomes com dois vínculos; não somar por nome).
3. Exibir a fonte oficial em todas as cenas com contraste legível (claro no fundo escuro, escuro no fundo claro).
4. Explicar que a média pode ser distorcida e usar a **mediana** como referência central.
5. Explicar claramente que remuneração mensal **não é automaticamente salário-base** (pode incluir benefícios, adicionais, férias e outras verbas).
6. Usar somente vetores originais ou ativos licenciados.

### Pipeline reproduzível de dados (próximo passo recomendado)

Crie ou valide um script `video/scripts/build-episode01-data.mjs` (ou `.ts`) que:
1. Leia `remuneracoes_raw.csv` e interprete o JSON da coluna `folha`;
2. Recalcule todos os indicadores por vínculo e valide contra os números esperados:
   - `vinculos = 7238`
   - `nomesDistintos = 6661` (usado só para nota metodológica, nunca exportar nomes)
   - `cargosDistintos = 155`
   - `mediaBruta = 9537.00`
   - `medianaBruta = 7746.94`
   - `medianaLiquida = 5183.84`
   - `q1Bruto = 5995.37` (`≈ 11,7 m` em moedas de R$ 1)
   - `q3Bruto = 10616.21` (`≈ 20,7 m`, quase a altura do obelisco de `20,96 m`)
   - Medianas por denominação exata:
     - `PROFESSOR G1 AI = 6698.82`
     - `AGENTE ADMINISTRATIVO - LC 409 = 6521.10`
     - `TECNICO EM ENFERMAGEM - LC 409 = 8092.60`
     - `MEDICO 12H - LC 409 = 8520.70`
3. Atualize `video/src/data/episode01-caxias.json` garantindo zero nomes pessoais no arquivo.

### Arquitetura e QA do vídeo

- Preserve e evolua os componentes em `video/src/theme/tokens.ts`, `video/src/components/BrandChrome.tsx`, `video/src/components/CaxiasVisuals.tsx` e `video/src/compositions/Episode01Caxias.tsx`.
- Se houver TTS configurado por variável de ambiente, regere `video/public/narration.mp3` a partir de `video/public/narration.txt` para que o encerramento pronuncie **“Datalks. Quanto ganha um servidor na sua cidade?”**.
- Rode `npm run typecheck`, inspecione cenas claras e escuras no Remotion Studio (especialmente rodapé de fonte, `CountUp`, analogia do obelisco, cards de cargos e `BrandOutro`) e renderize `video/out/datalks-ep01-caxias.mp4`.
