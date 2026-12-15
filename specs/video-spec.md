# Especificação Técnica e Visual — DataTalks.ia (`specs/video-spec.md`)

**Versão:** `1.0.0`  
**Marca:** `DataTalks.ia` (`@datatalks.ia`)  
**Formato alvo:** Instagram Reels / TikTok / YouTube Shorts (`9:16`)

---

## 1. Contrato de Vídeo e Renderização
| Parâmetro | Valor oficial |
|---|---|
| Resolução | `1080 × 1920 px` (`9:16`) |
| Frame rate | `30 fps` constante |
| Codec | H.264 (`--codec=h264 --crf=20`) |
| Duração-alvo | `80s` a `95s` (`~1:30`) |
| Fonte única | `Poppins` (`500`, `600`, `700`, `800`) via `@fontsource/poppins` |
| Numerais | `font-variant-numeric: lining-nums tabular-nums` em todos os contadores e valores |

## 2. Margens Seguras (Reels / Shorts)
- **Topo:** `>= 140px` livres acima do conteúdo principal (evita barra de status/título da UI).
- **Laterais:** `>= 60px` (`66–70px` padrão) à esquerda e à direita.
- **Rodapé:**
  - `SourceFooter` ancorado em `bottom: 54px` (somente nas cenas de conteúdo dinâmico; oculto em `BrandIntro` e `BrandOutro`).
  - `Caption` ancorada em `bottom: 142px`, máximo `940px` de largura.
  - Conteúdo visual principal termina acima de `bottom: 265px` para jamais colidir com legendas ou interface do Instagram.

## 3. Paleta Base e Materialidade Tátil
- **Basalt (escuro):** `#252A2E`
- **Cream (claro):** `#F3E8D8` (e variante quente `#EFE3D0` para alternância sutil)
- **Gold (destaque):** `#D99A32`
- **White:** `#FFFDF8`
- **Alert Red:** `#B44A3C`
- **Textura (`PaperGrainOverlay`):** grão editorial sutil (`opacity: 0.045` em cenas escuras, `0.038` em cenas claras) + linhas topográficas animadas (`Topography`), eliminando aparência chapada de slide sem comprometer nitidez dos números.

## 4. Linguagem de Movimento (Motion Spec)
- **Corte seco de abertura:** `BrandIntro` → `OpeningScene` usa `fadeFrames={0}` / `fadeFrames={4}` para impacto editorial imediato.
- **Speed-Blur Seam (`Scene transition="blur"`):** nas trocas do corpo do episódio, a cena de saída aplica leve aceleração + `filter: blur(0 → 8px)` nos últimos 7 frames e a cena de entrada desacelera de `blur(8px → 0)` nos primeiros 7 frames.
- **Entradas físicas (`PhysicalEntrance`):**
  - `riseSnap`: subida rápida (`+70px → 0`) com `spring` firme e leve ajuste de escala (`0.96 → 1.0`).
  - `heavyDrop`: queda física (`-90px → 0`) com rebote controlado para números de destaque.
  - `clipReveal`: revelação direcional por `clip-path: inset(0 100% 0 0 → 0 0% 0 0)`.

## 5. Contrato de Áudio (`pipelines/audio/`)
- **Voz principal:** `pt-BR-AntonioNeural` (normalizada para `-16 LUFS`, true peak `-1.5 dBTP`).
- **Foley SFX procedural (`synth_foley.py`):** eventos curtos e táteis (`whoosh`, `thud`, `pop`, `page_flip`, `paper_crinkle`) sincronizados via `foley_cues.json` do episódio.
- **Regra de mixagem:** a voz é sempre protagonista; Foley entra ~`18–22 dB` abaixo da voz (ganho sutil) para dar sensação física sem competir com a compreensão.
- **Respiro antes da assinatura:** silêncio de `0,70s–0,85s` entre o fim do conteúdo e a voz da `BrandOutro`.

## 6. Arquitetura de 5 Blocos
1. **`BrandIntro` (Fixo):** `~3,3s` — *“Bora traduzir mais dados? Hoje vamos falar de...”*
2. **Chamada Dinâmica:** `~5s` — *“Você conhece...?”* (sem repetir *“Hoje”*)
3. **Corpo do Conteúdo:** `~65–70s` — 5 a 6 cenas visuais concisas
4. **Fechamento do Conteúdo:** `~4–5s` — ressalva curta + imagem principal (sem caixa de URL)
5. **`BrandOutro` (Fixo):** `~7–8s` — `DataTalks.ia`, *“Os números falam. A gente traduz.”*, 3 ícones (curtir/salvar/compartilhar) e `@datatalks.ia` (sem caixa de legenda por cima).

## 7. Privacidade e Auditoria (3 Gates)
- **Zero PII:** proibido CPF, nome de servidor/pessoa comum, matrícula ou rosto identificável.
- **Gate 1:** `node scripts/validate_repo.mjs` + `npm --prefix video run typecheck`.
- **Gate 2:** revisão dos assets em `video/public/episodes/<id>/landmarks/`.
- **Gate 3:** geração e inspeção visual da grade 4×4 (`pipelines/qa/contact_sheet.py`) extraída direto do `.mp4` renderizado.
