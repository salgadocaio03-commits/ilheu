# v0.10 Ilhotas, Base e Descoberta Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 10 ilhotas novas, base numa ilhota com estações, defesas e ataques de bandidos (inclusive com o jogador longe), e a Descoberta (7 lugares secretos, 3 mistérios, Pistas no Diário).

**Architecture:** arquivo novo `js/v10.js`, depois de `v9.js` e antes de `ui.js`. Ele guarda:
- ilhotas: `ISLETS`, `genIslets`, que embrulha `genWorld`;
- regras da base: `baseIsl`, `BASEONLY`;
- estações e estudos: `STN`, `STUDY`;
- defesas e ataques: `DEF`, `raidTick`, `raidResolve`;
- descoberta: `SECRETS`, `CLUES`, `MYST`.

As telas (aba Pistas no Diário, Mesa de estudo) ficam em `js/ui10.js`, depois de `ui7.js`. A lógica antiga é refeita no lugar, sem duplicar: `canPlace` (city.js) e `checkRaid` (entities.js).

**Tech Stack:** JS puro, Canvas 2D, testes Playwright em Python (`tests/h7.py`).

**Spec:** `docs/superpowers/specs/2026-12-06-ilhotas-base-descoberta-design.md`

## Global Constraints
- Save continua `v:6`. Os dados novos ficam em `flags` (`base`, `raid`, `secrets`, `clues`, `study`, `myst`) e em `FX` das construções (`hp`, `ammo`).
- As ilhotas nascem de `mulberry(seed ^ 0x1D07)` depois do mapa de hoje. Só ocupam casas com `tiles===0`, a pelo menos 8 casas de qualquer terra existente. Ids de ilha de 20 a 29.
- Nada importante depende de construir. O roubo leva no máximo 25% dos baús da base e nunca leva equipado, lendária (`LEG`), item de missão, baú trancado, o lote do porto nem o Baú do cais.
- Sem `let`/`const` repetido. Uma versão só de cada função.
- `?v=0.10`, `VERSION='v0.10'`. Zero erros e 60 fps (ataque com 10 bandidos e 3 torres). Suíte t01–t20 verde.

## Rulings
- O `islT` das ilhotas recebe o id próprio (20–29), e `ISLB` ganha entradas `{id,n,s,bio:'ilhota',kind:'base'|'tes'}`. `areaTitle` e o mapa já funcionam com isso.
- O ataque com o jogador longe é resolvido por número, quando o aviso acaba (`raidResolve`). Não é simulado.
- Os bandidos que encontram um muro no caminho atacam o muro. Os muros são nós `solid` com `hp`, e quebrados ficam `gone` até serem consertados.

## Review Focus
1. Save v0.9 sem `flags.base`: ganha as ilhotas, a jangada sai de dentro de uma ilhota, os móveis antigos continuam, e nenhum ataque acontece.
2. Trocar a base de ilhota durante o aviso de ataque cancela o ataque sem roubar nada.
3. Ataque resolvido com os baús da base vazios: não dá erro, e o resumo diz que nada foi levado.
4. Mesa de estudo: estudo em andamento atravessa salvar e carregar e termina no tempo certo.
5. Lugar secreto achado de jangada (ilhota sem nome): a contemplação não trava o barco.

---
### Task 1: Ilhotas
Files:
- create `js/v10.js` (`ISLETS`, `genIslets()`, embrulho de `genWorld`) e `tests/t20_ilhotas.py`;
- modify `index.html` (scripts `v10.js` e `ui10.js`).

O que fazer:
- 10 ilhotas: 4 de base (cerca de 22×16) perto do Naufrágio, do porto, do Recife e das Cinzas, e 6 de tesouro (destroços, ruína, pássaros, gruta, sem nome, eremita).
- Cada uma tem terreno (areia na borda, grama dentro; a gruta tem pedra), árvores, pedras e arbustos (`addNode`), e o conteúdo do tipo dela (baú `bau` com `opened`, nós novos).
- Se a jangada estiver numa ilhota, ela vai para a água.

Testes (STAGE 1):
- mesma semente, mesmas ilhotas;
- ilhas 1–6 sem mudança de tile, comparando com `genWorld` sem as ilhotas;
- 4 ilhotas de base com 200+ casas de terra cada;
- a ilhota de base do Naufrágio fica a menos de 70 casas do centro da Ilha do Naufrágio;
- `areaTitle` mostra o nome ao chegar;
- save antigo com jangada no lugar de uma ilhota.

### Task 2: Bandeira e regras da base
Files: `js/v10.js` (`bandeira` em `IT`/`RC`/`ND`/`START_KNOWN`, `baseIsl()`, `BASEONLY`), `js/city.js` (`canPlace` refeito no lugar), objetivo da cama em `GOALS` (data.js).

O que fazer:
- Fincar a bandeira numa ilhota de base grava `flags.base=id`. Ela só vai numa ilhota `kind:'base'`.
- `BASEONLY` (estações, defesas, cama, baús, móveis, piso, parede, porta) só se constrói em `islT===flags.base` (ou no lote do porto, para os móveis).
- Fogueira, acampamento, armadilha, covo e jangada continuam valendo em qualquer lugar.

Testes (STAGE 2): bandeira na ilhota de base sim, na ilha grande não; cama fora da base não, na base sim; fogueira em qualquer lugar; móvel no lote do porto sim; trocar a bandeira de ilhota muda `flags.base`.

### Task 3: Estações e estudo
Files:
- `js/v10.js`: `STN` (`forjab`, `couro`, `estudo`, `estaleiro`), receitas com `st:'forjab'` etc., e `stNear(st)` (estação a até 5 casas, como `matCount`);
- o filtro de fabricar em `ui.js` (receita com `st` só aparece perto da estação, com aviso cinza fora);
- `STUDY` (estudos com custo, tempo e o que abrem), `flags.study={id,end}`, `studyTick()` em `v5Tick`;
- `NACT.forjab` (abre `SCR.forge`, que já existe), `NACT.estudo` (abre `SCR.study` em `ui10.js`), `NACT.estaleiro` (melhorias da jangada: `flags.vela`, velocidade do barco).

Testes (STAGE 3): `lingote` só aparece perto da forja da base; o estudo do muro de pedra termina depois do tempo e abre `known.murop`; a vela deixa o barco mais rápido; afiar na forja da base funciona como na Rute.

### Task 4: Defesas
Files:
- `js/v10.js`: nós `murom`, `murop`, `portao`, `estaca`, `rede`, `torre`, `sino`, com `hp` e desenho em `DN`;
- `FX` guarda `hp` e `ammo`;
- `defTick(dt)`: a torre atira flechas (`proj`) em `e.raid` a até 120 px e gasta `ammo` do próprio baú; as estacas dão dano; a rede prende por 3 s;
- os bandidos atacam o muro que trava o caminho (`AI` dos `saq*` com `e.raid`);
- "Consertar" em `NLAB`/`NACT`;
- `defPower()`;
- dormir na base conserta 25% de tudo.

Testes (STAGE 4): o muro bloqueia e perde `hp` quando batem; o portão deixa o jogador passar e bloqueia o bandido; a torre mata um saqueador sozinha; as estacas dão dano; a rede prende; consertar gasta material e enche o `hp`; `defPower()` cresce com as defesas.

### Task 5: Ataques
Files:
- `js/v10.js`: `raidTick(dt)` (agenda `flags.raid={at,warn}`; o aviso com sino e o tempo no HUD; com o jogador na ilhota, o barco desembarca e começa a luta), `raidResolve()` (com o jogador longe), `raidSteal()` e `raidSummary`;
- `checkRaid` (entities.js) é refeito para chamar o sistema novo;
- a trouxa com o roubo vai para `GROUPS` saq mais perto (`trouxasaq` com os itens), e o Diário anota.

Testes (STAGE 5):
- o ataque só existe com `flags.base` e a opção Invasões ligada;
- longe, com defesa forte, a base resiste;
- longe, com defesa nula, leva de 1% a 25% dos itens dos baús da base;
- nunca leva lendária, baú trancado nem o lote;
- a trouxa com o roubo existe no acampamento;
- trocar de base durante o aviso cancela;
- baús vazios não dão erro;
- com o jogador na ilhota, os bandidos aparecem `raid`.

### Task 6: Descoberta
Files:
- `js/v10.js`: `SECRETS` (7: gruta no Naufrágio, ruína no Brejo, ossário nos Ossos, casco no Recife, forja abandonada nas Cinzas, ilhota sem nome, porão do farol);
  - cada um é um nó escondido, achado ao chegar a 40 px;
  - ao achar: `contemplate` (como o mirante), prêmio, anotação `nota1..7`, lore;
- `CLUES` (pistas em `flags.clues`, ganhas por boato, bilhete ou conversa, e riscadas ao resolver);
- `MYST`:
  - **Andarilho:** NPC que muda de lugar a cada 2 dias, com 4 conversas;
  - **Desertor:** na ilhota do eremita; vende peças Saqueador e dá pistas;
  - **Ferreiro:** 3 bilhetes e o final;
- `js/ui10.js`: aba **Pistas** no Diário (`SCR.bag` aba Diário ganha a seção);
- RUM ganha boatos que dão pistas.

Testes (STAGE 6): chegar perto de um segredo marca `flags.secrets[id]` e dá o prêmio uma vez só; uma pista aparece no Diário e fica riscada depois de resolvida; o Andarilho muda de lugar; a loja do Desertor abre; o porão do farol revela o final do Ferreiro com os 3 bilhetes; achar a ilhota sem nome de jangada não trava.

### Task 7: Versão, docs, suíte e PR
- `?v=0.10`, CLAUDE.md (linhas de `v10.js`/`ui10.js`, histórico, tira "v0.9 Descoberta (pausada)" do Backlog).
- t01–t20 e 60 fps.
- Capturas para o Caio e PR.
