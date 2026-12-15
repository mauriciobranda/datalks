# Guia Editorial e de Uso de IA/LLMs — DataTalks.ia

> **Regra de ouro:** *Código calcula. LLM traduz. Humano edita.*

O objetivo do DataTalks.ia é libertar histórias interessantes que hoje moram em bases frias, portais confusos, planilhas gigantes ou relatórios que quase ninguém lê. Este guia documenta como usar IA e LLMs para aumentar a criatividade e a clareza **sem abrir mão de precisão**.

---

## 1. Onde os dados “escondidos” moram

Não dependemos apenas de portais da transparência. Boas histórias nascem de:

- **Portais públicos e dados abertos:** IBGE, DataSUS, INEP, ANAC, ANEEL, TSE, portais municipais, Portal da Transparência, Base dos Dados;
- **Estudos, relatórios e PDFs densos:** pesquisas acadêmicas, relatórios de mobilidade, clima, energia, mercado de trabalho;
- **Cultura, esporte e cotidiano:** APIs abertas de música, estatísticas esportivas, histórico de preços, trânsito, consumo e hábitos digitais;
- **Cruzamentos inesperados:** juntar duas bases simples que ninguém colocou lado a lado (ex.: tarifa de transporte × salário mediano; chuva histórica × safras; área verde × população).

---

## 2. Pipeline criativo apoiado por IA (5 etapas)

### Etapa 1 — Garimpo de pergunta (LLM como parceiro de pauta)
Em vez de começar por “o que tem nessa tabela?”, comece por uma **pergunta que alguém faria numa conversa de café**:
- Peça ao LLM para gerar 10 perguntas curiosas a partir do dicionário de colunas da base.
- Filtre pelas perguntas que têm **surpresa real** (o dado quebra uma expectativa comum) e **relevância cotidiana**.

### Etapa 2 — Cálculo blindado (Zero alucinação numérica)
- Peça ao LLM para escrever um script de análise (Python ou TypeScript) que leia a base bruta, limpe tipos, trate valores ausentes e salve um `episodeXX.json` compacto e sem dados pessoais.
- Rode o script de verdade e valide somas, contagens, médias, medianas e quartis com testes automatizados.
- **Nunca** cole um número no roteiro se ele não veio do JSON validado.

### Etapa 3 — A “tradução” criativa (Analogias de mundo real)
É aqui que o DataTalks.ia se diferencia de um gráfico comum. Use o LLM para gerar pelo menos **5 analogias físicas ou cotidianas** para o número central e escolha a que tiver:
1. **Referência imediata:** todo mundo sabe o tamanho de um campo de futebol, de uma moeda de R$ 1, de um ônibus, de um prédio conhecido ou de um estádio;
2. **Fórmula auditável:** uma conta de 1 linha que qualquer pessoa consiga conferir na calculadora;
3. **Respeito à proporção:** nunca distorcer visualmente áreas, alturas ou eixos para dramatizar.

Exemplos de famílias de réguas visuais:
- **Dinheiro / valor:** altura em moedas de R$ 1 (1,95 mm), tempo de trabalho no salário mínimo, cestas básicas;
- **Pessoas:** estádios lotados, ônibus cheios, salas de aula, quarteirões;
- **Tempo:** filmes inteiros, viagens de avião, anos de vida acordado;
- **Volume / peso / área:** piscinas olímpicas, caminhões, parques urbanos, campos de futebol.

### Etapa 4 — Roteiro falado e ritmo de vídeo curto
Peça ao LLM para redigir o roteiro seguindo estas restrições:
- **160 a 210 palavras** (ideal para 65 a 85 segundos em ritmo natural, sem correria);
- **Primeira frase = gancho direto** (nada de “olá pessoal, hoje vamos falar sobre…”);
- **Uma ideia por frase**, vocabulário falado e natural em `pt-BR`;
- **Pelo menos uma virada estatística ou contextual** (“parece X, mas quando olhamos mais de perto, é Y”);
- **Ressalva honesta antes do fim** (o que o dado *não* diz);
- **Fechamento padrão:** `DataTalks.ia.` + pergunta curta que convida a pessoa a comentar ou sugerir o próximo tema.

### Etapa 5 — Direção visual e código (Remotion + SVG)
- Use o LLM para transformar o roteiro + `episodeXX.json` em cenas React/Remotion limpas, reutilizando `BrandChrome.tsx` (`Topography`, `SourceFooter`, `Caption`, `Kicker`, `BrandOutro`).
- Mantenha poucos elementos por tela: **1 dado principal + 1 visual que traduz o dado**.
- Valide sempre no preview do navegador (contraste, safe zones, sincronização com o áudio e fidelidade dos números).

---

## 3. Checklist rápido antes de publicar qualquer episódio

- [ ] A pergunta inicial desperta curiosidade real sem apelar para sensacionalismo?
- [ ] Todos os números do vídeo batem exatamente com o `JSON` calculado pelo script?
- [ ] A fonte oficial aparece legível em **todas** as cenas (tanto nas claras quanto nas escuras)?
- [ ] Há pelo menos uma analogia visual com fórmula verificável e aviso de aproximação?
- [ ] A ressalva/limitação metodológica está dita de forma clara?
- [ ] Nenhum dado pessoal ou imagem sem licença aparece no vídeo?
- [ ] O encerramento traz **DataTalks.ia** + convite para o próximo episódio?
