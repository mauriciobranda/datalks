# Prompt para Claude — Episódio 01 (Série Cidade Aberta)

Copie o conteúdo abaixo para uma sessão de código do Claude conectada ao repositório `mauriciobranda/datalks`.

---

## Prompt

Você é especialista sênior em storytelling visual com dados, motion design, React, TypeScript e Remotion. Sua tarefa é auditar, automatizar a pipeline de dados e finalizar o **Episódio 01** do projeto **Datalks** (Série **Cidade Aberta**).

### Contexto do projeto

- **Marca:** Datalks
- **Tagline:** Os números falam. A gente traduz.
- **Série:** Cidade Aberta
- **Episódio:** Quanto ganha um servidor público em Caxias do Sul?
- **Formato:** `1080 × 1920`, `30 fps`, `70–85 segundos`, `pt-BR`
- **Tom:** educativo, curioso, criativo, próximo e apartidário

### Dados e fontes

- **Repositório do projeto:** `https://github.com/mauriciobranda/datalks`
- **CSV original (somente leitura):** `https://raw.githubusercontent.com/mauriciobranda/remunera/main/data/01032026/remuneracoes_raw.csv`
- **Fonte oficial permanente na tela:** `Fonte: remuneracoes.caxias.rs.gov.br` (`mar/2026`)

### Requisitos editoriais obrigatórios

1. **Zero dados pessoais:** nunca exibir ou exportar nomes/fotos de servidores.
2. **Unidade de análise:** vínculo (`7.238` vínculos em `155` cargos; não somar por nome).
3. **Mediana antes da média:** explicar por que a média (`R$ 9.537`) é puxada por valores altos e destacar mediana bruta (`R$ 7.746,94`) e líquida (`R$ 5.183,84`).
4. **Analogia local honesta:** moeda de R$ 1 (`1,95 mm`) empilhada ao lado do obelisco do Monumento ao Imigrante (`20,96 m`), com faixa central (`R$ 5.995` a `R$ 10.616` → `≈ 11,7 m` a `20,7 m`), sinalizada como aproximação visual.
5. **Cargos com denominação exata da base:** mostrar rótulo amigável + denominação oficial (`PROFESSOR G1 AI`, `AGENTE ADMINISTRATIVO - LC 409`, `TECNICO EM ENFERMAGEM - LC 409`, `MEDICO 12H - LC 409`).
6. **Ressalva clara:** remuneração da folha do mês não equivale automaticamente a salário-base.
7. **Rodapé sempre legível:** contraste adaptativo entre cenas claras (`#F3E8D8`) e escuras (`#252A2E`).

### O que fazer agora

1. Inspecione `video/src/data/episode01-caxias.json`, `video/src/components/BrandChrome.tsx` e `video/src/compositions/Episode01Caxias.tsx`.
2. Implemente um script reproduzível em `video/scripts/` para gerar e validar `episode01-caxias.json` direto a partir do CSV (com testes automatizados verificando os valores esperados e garantindo ausência total de nomes).
3. Se houver TTS configurado por variável de ambiente, atualize `video/public/narration.mp3` a partir de `video/public/narration.txt` para refletir o encerramento **Datalks**.
4. Execute `npm run typecheck` e renderize a prévia (`npm run render:preview`) e o arquivo final (`video/out/datalks-ep01-caxias.mp4`).
5. Reporte um resumo curto de validação (valores calculados vs. esperados, safe zones e próximos passos).
