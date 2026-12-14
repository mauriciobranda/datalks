# Regra Geral de Roteiros — Datalks

> Todo episódio do **Datalks** — de qualquer temporada ou tema — segue este padrão editorial antes de ir para gravação ou animação.

---

## 1. Os 7 blocos obrigatórios (60 a 90 segundos)

| # | Bloco | Tempo-alvo | Objetivo narrativo | Regra visual |
|---:|---|---:|---|---|
| 1 | **Gancho** | 0–4s | Uma pergunta direta, curiosa ou contraintuitiva | Fundo escuro + marco/imagem estilizada de alto impacto |
| 2 | **Escala real** | 4–16s | Mostrar a base, o período e traduzir o tamanho do universo analisado | Referência física/local que faça sentido imediato (ex.: estádio, praça, tempo) |
| 3 | **O número óbvio vs. a virada** | 16–38s | Mostrar o número que costuma enganar (ex.: média) e revelar a medida mais honesta (ex.: mediana) | Contraste claro de gráfico + transição de fundo |
| 4 | **Onde está a maioria** | 38–48s | Mostrar a distribuição real (faixas, blocos, proporções) | Visualização de proporção/blocos fácil de ler em 2 segundos |
| 5 | **Tradução para o bolso/dia a dia** | 48–60s | Converter abstrações para algo palpável (ex.: líquido em salários mínimos, horas de trabalho) | Blocos comparativos com fonte e fórmula simples |
| 6 | **Recortes concretos** | 60–73s | 3 ou 4 exemplos reais que aproximam o dado de quem assiste | Cards limpos + marco temático/local estilizado |
| 7 | **Ressalva + Fechamento Datalks** | 73–88s | Explicar o que o dado *não* diz + assinatura **Datalks** + pergunta aberta | Fundo escuro + ondas sonoras + CTA para comentários |

---

## 2. Regras de escrita falada (`pt-BR`)

- **Extensão:** entre **170 e 230 palavras** (alvo de 70 a 88 segundos em ritmo natural de Reels).
- **Zero enrolação na abertura:** nunca começar com *“olá pessoal”*, *“no vídeo de hoje”* ou *“você já parou para pensar”*. Comece direto pela pergunta ou pelo choque de realidade.
- **Uma ideia por frase:** frases curtas, respiráveis, escritas para o ouvido (não como relatório técnico).
- **Analogia precisa fazer sentido real:** evite comparações artificiais (como empilhar moedas ou notas para medir salário). Use comparações que as pessoas sentem na pele: **pessoas em um estádio/praça, salários mínimos, horas de trabalho, distância real, tempo de vida**.
- **Fonte e metodologia nunca escondidas:** todo número precisa nascer do `data.json` do episódio; toda ressalva importante precisa aparecer antes do fechamento.
- **Fechamento padrão:** terminar com `Datalks.` seguido de uma pergunta curta ligada ao tema (ex.: *“Datalks. Quanto ganha um servidor na sua cidade?”*).

---

## 3. Como organizar cada episódio no repositório

Todo episódio novo deve ser criado dentro da pasta da sua temporada:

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

Os arquivos de mídia servidos pelo Remotion ficam espelhados em `video/public/episodes/sXX-epXX/`.
