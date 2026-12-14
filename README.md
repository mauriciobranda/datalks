# Datalks

> **Os números falam. A gente traduz.**

## O que é o Datalks

**Datalks** é um projeto criativo de storytelling visual com dados. A proposta é simples: pegar informações valiosas que hoje ficam escondidas em portais difíceis, planilhas frias, relatórios longos ou bases pouco exploradas — e traduzi-las em histórias visuais curtas, claras e memoráveis.

O projeto **não é apenas sobre dados públicos ou transparência**. Dados públicos são uma das nossas frentes mais fortes, mas o Datalks cobre qualquer assunto em que os números ajudem a enxergar o mundo com outros olhos: cidades, economia do dia a dia, comportamento, cultura, esporte, trabalho, clima, tecnologia e curiosidades reais.

Para fazer isso em escala e com alta criatividade, o Datalks usa **IA e LLMs como copilotos de tradução**: desde explorar bases complexas e testar ângulos narrativos até criar analogias palpáveis, roteiros, gráficos animados em código (Remotion/SVG) e revisões de clareza — mantendo sempre validação determinística nos números originais.

---

## Identidade do projeto

- **Nome oficial:** Datalks
- **Tagline:** *Os números falam. A gente traduz.*
- **Formato principal:** vídeos verticais animados de 60 a 90 segundos (1080 × 1920, 30 fps)
- **Canais iniciais:** Instagram Reels, YouTube Shorts e TikTok
- **Idioma:** português brasileiro
- **Tom:** curioso, criativo, próximo, didático e sem jargão desnecessário
- **Assinatura visual:** o mundo real usado como régua (monumentos, estádios, objetos do cotidiano, mapas, escalas físicas) + linhas topográficas/sonoras que dão voz aos números

---

## Séries e editorias

Em vez de ficar preso a um único tema, o Datalks organiza os episódios em editorias claras:

| Série / Editoria | Foco | Exemplos de perguntas |
|---|---|---|
| **Cidade Aberta** | Dados públicos, orçamento, salários, infraestrutura e serviços urbanos | *Quanto ganha um servidor público em Caxias do Sul?* · *Para onde vai cada R$ 100 do orçamento da cidade?* |
| **Cotidiano em Escala** | Números do dia a dia traduzidos para comparações físicas e reais | *Quanto tempo da sua vida você passa no trânsito?* · *Quantos estádios cabem no lixo produzido por dia?* |
| **Economia Real** | Poder de compra, preços, trabalho, salários e custo de vida | *A passagem de ônibus subiu mais que o salário mínimo?* · *O que R$ 100 compravam há 10 anos vs. hoje?* |
| **Cultura & Comportamento** | Esporte, música, internet, cinema, hábitos e curiosidades | *As músicas de hoje estão realmente mais curtas?* · *Quanto um time brasileiro percorre em um campeonato?* |
| **Planeta & Ciência** | Clima, energia, demografia, tecnologia e tendências globais | *Quanta água existe “escondida” em um cafezinho?* · *Como mudou a temperatura média da sua região em 50 anos?* |

---

## Como usamos IA e LLMs no Datalks

No Datalks, IA não substitui a checagem — ela **desbloqueia criatividade e velocidade na tradução de dados**. O fluxo segue a regra **“código calcula, LLM traduz, humano edita”**:

1. **Descoberta e limpeza assistida:** LLMs ajudam a inspecionar esquemas de CSV/JSON/PDFs públicos e escrever scripts reproduzíveis de extração e cálculo.
2. **Cálculo sempre determinístico:** Nenhum número vai para a tela “de cabeça” do modelo. Toda métrica é calculada por script (Python ou TypeScript) e validada por testes.
3. **Exploração criativa de ângulos e analogias:** Usamos LLMs para testar 5–10 metáforas visuais diferentes (ex.: pilha de moedas vs. obelisco, população vs. estádios, área vs. parques) até encontrar a comparação mais intuitiva e honesta.
4. **Roteiro conversacional:** Transformar jargão técnico em português falado, rítmico e curioso — pensado para prender a atenção nos primeiros 3 segundos sem sensacionalismo.
5. **Produção programática de vídeo:** Geração e iteração de componentes visuais em React + Remotion + SVG + narração TTS + legendas sincronizadas.

> Veja o guia detalhado em [docs/editorial-e-ia.md](docs/editorial-e-ia.md).

---

## Princípios editoriais

1. **Fonte sempre visível.** Todo vídeo exibe a fonte original durante a narrativa e a metodologia resumida na legenda ou encerramento.
2. **Números verificáveis.** Toda métrica nasce de um script reproduzível sobre a base original, nunca de estimativa inventada.
3. **Criatividade sem distorção.** O gancho pode (e deve) surpreender, mas nunca manipular escalas ou omitir contexto essencial.
4. **Estatística honesta.** Usar mediana quando houver assimetria, explicar diferenças conceituais (ex.: remuneração bruta ≠ salário-base) e declarar a unidade de análise.
5. **Privacidade em primeiro lugar.** Em bases com registros individuais (como folhas públicas), nunca exibir nomes ou fotos de pessoas — analisar cargos, faixas e distribuições.
6. **Comparações transparentes.** Toda analogia visual (moedas, estádios, prédios, distâncias) precisa ter fórmula simples, fonte secundária e aviso de aproximação.
7. **Neutralidade e curiosidade.** O objetivo é ampliar compreensão e alfabetização de dados, não fazer panfleto partidário ou clickbait vazio.
8. **Correção pública.** Se algum número ou interpretação tiver erro, corrige-se de forma clara e aberta.

---

## Estrutura narrativa padrão (60–90s)

| Etapa | Tempo aprox. | Função |
|---|---:|---|
| **Gancho / Pergunta** | 0–5s | Uma pergunta simples, curiosa ou contraintuitiva |
| **A base e a fonte** | 5–15s | De onde vêm os dados, período e tamanho do universo analisado |
| **O número óbvio** | 15–28s | O valor que normalmente aparece nas manchetes (ex.: média ou total) |
| **A virada (o que o dado realmente diz)** | 28–45s | Mediana, recorte, tendência ou detalhe que muda a percepção |
| **A tradução visual (escala real)** | 45–62s | A analogia criativa que torna o número palpável |
| **Recortes concretos** | 62–75s | Exemplos reais que aproximam o dado da vida de quem assiste |
| **Ressalva + fechamento Datalks** | 75–90s | Limitação metodológica + pergunta aberta para comentários |

---

## Sistema visual

Para suportar vários temas sem perder identidade, a paleta do Datalks é dividida em **base da marca** + **acentos por série/cidade**:

### Paleta-base Datalks (constante em todos os episódios)

| Uso | Cor | Hexadecimal |
|---|---|---|
| Fundo escuro (ganchos, contrastes, ressalvas) | Cinza-basalto | `#252A2E` |
| Fundo claro (explicações, metodologia, recortes) | Creme-papel | `#F3E8D8` |
| Destaque de marca e números-chave | Dourado | `#D99A32` |
| Texto claro | Branco quente | `#FFFDF8` |
| Alertas e exceções | Vermelho-terra | `#B44A3C` |

### Paletas temáticas / locais (variam conforme a série ou cidade)

- **Série Cidade Aberta — Caxias do Sul (Ep. 01):** Vinho-uva `#712B52` + Verde-serra `#285B4D`
- Novos episódios podem definir seu próprio par de acento em `video/src/theme/tokens.ts` mantendo a base Datalks intacta.

### Regras visuais
- Alternar fundos escuros e claros conforme o ritmo da história;
- Garantir contraste adaptativo no rodapé de fonte em **todas** as cenas (claras e escuras);
- Usar linhas topográficas / ondas sutis como elemento recorrente da marca;
- Integrar marcos visuais (mapas, objetos, arquitetura) à própria explicação do dado — nunca só como papel de parede;
- Respeitar as *safe zones* de Reels/Shorts/TikTok.

---

## Estrutura do repositório

```text
datalks/
├── README.md                        # Visão, identidade, editorias e princípios do Datalks
├── docs/
│   └── editorial-e-ia.md            # Guia de tradução de dados com IA/LLMs e analogias visuais
├── prompts/
│   ├── 00-novo-episodio.md          # Prompt-mestre reutilizável para criar qualquer episódio
│   ├── 01-caxias-antigravity.md     # Prompt do Ep. 01 adaptado para Google Antigravity
│   └── 01-caxias-claude.md          # Prompt do Ep. 01 adaptado para Claude
└── video/
    ├── README.md                    # Como rodar, testar e renderizar os vídeos
    ├── package.json
    ├── public/                      # Áudio de narração, texto e legendas
    └── src/
        ├── theme/tokens.ts          # Paleta-base Datalks + paletas temáticas/locais
        ├── data/episode01-caxias.json # Dados estruturados (sem nomes) do Ep. 01
        ├── components/              # Componentes reutilizáveis da marca e elementos visuais
        └── compositions/            # Composições Remotion por episódio
```

---

## Episódio 01 — Série Cidade Aberta: Quanto ganha um servidor público em Caxias do Sul?

O primeiro episódio do Datalks estreia a editoria **Cidade Aberta** com dados reais de março de 2026 do portal oficial de remunerações de Caxias do Sul (`remuneracoes.caxias.rs.gov.br`), traduzindo 7.238 vínculos e 155 cargos com uma régua local: **empilhar os valores em moedas de R$ 1 ao lado do obelisco de 20,96 m do Monumento ao Imigrante**.

- **Código e renderização:** [video/README.md](video/README.md)
- **Dados estruturados do episódio:** [video/src/data/episode01-caxias.json](video/src/data/episode01-caxias.json)
- **Composição Remotion:** [video/src/compositions/Episode01Caxias.tsx](video/src/compositions/Episode01Caxias.tsx)

---

## Stack de produção

- **Exploração e tradução criativa:** LLMs (Claude, Gemini / Antigravity) com revisão humana
- **Análise e validação de dados:** Python ou Node.js/TypeScript (cálculo determinístico + testes)
- **Animação programática:** Remotion, React, TypeScript estrito e SVG
- **Áudio e legendas:** TTS configurável (`pt-BR`) + legendas incorporadas + SRT/VTT
- **Finalização:** Remotion e FFmpeg (`1080 × 1920`, `30 fps`, H.264, áudio normalizado para `-16 LUFS`)

---

## Próximos passos e ideias de episódios

- **Cidade Aberta:** Comparar remuneração mediana entre cidades vizinhas da Serra Gaúcha com a mesma metodologia; para onde vai o orçamento municipal.
- **Economia Real:** Quanto tempo de trabalho um brasileiro precisa para comprar itens básicos hoje vs. há 20 anos.
- **Cotidiano em Escala:** Quanto lixo uma cidade média produz em um mês empilhado em caminhões ou estádios.
- **Cultura & Comportamento:** Como encurtou a duração média das músicas mais ouvidas no streaming na última década.
- **Planeta & Ciência:** A pegada de água “invisível” dos alimentos presentes no prato do brasileiro.
