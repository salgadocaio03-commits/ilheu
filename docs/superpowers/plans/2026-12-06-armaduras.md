# v0.9 Armaduras e Personagem Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Armadura em 4 partes com 31 peças desenhadas no boneco, estilos, conjuntos, criador de personagem e barbeiro.

**Architecture:** `js/v9.js` (depois de `v8.js`, antes de `ui.js`) guarda a tabela `APC`, os estilos (`gearPts`), os conjuntos (`setOn`), a aparência (`flags.look`) e a tela `SCR.look`. O espaço antigo `eq.arm` continua existindo e passa a ser o **Tronco**; entram `eq.cab`, `eq.per` e `eq.pes`. `drawHuman` (v66.js) ganha estilos novos de peça, sem duplicar a função. `armor()` (entities.js) é refeita no lugar.

**Spec:** `docs/superpowers/specs/2026-12-06-armaduras-design.md`

## Global Constraints
- Save continua `v:6`; aparência em `flags.look`; saves antigos usam a aparência atual (pele `#e8b48a`, cabelo `#5a3418` curto).
- Defesa total no máximo 60%; peça de nível abaixo de `(src.arm||0)+1` protege metade.
- Sem `let`/`const` repetido; uma versão só de cada função.
- `?v=0.9`, `VERSION='v0.9'`.
- Zero erros, 60 fps (porto cheio), suíte t01–t18 verde.

## Rulings já tomadas
- `eq.arm` vira Tronco em vez de `eq.tro`: nenhum save precisa conversão (o spec pede o mesmo comportamento).
- O corpo já tem ~19 px de altura, não 12 como dito ao Caio: em vez de aumentar o boneco, o "redesenho" separa melhor as partes (botas de 2 px, calça com forma, peças com contorno). Avisar o Caio.
- O criador abre depois de escolher o espaço do jogo novo; os testes antigos ganham um Enter a mais em `boot`.

## Review Focus
1. Save v0.8 com `eq.arm` e sem `flags.look` carrega com a mesma armadura no Tronco e o visual de antes.
2. Peça numa grade de baú, cais ou loja mantém `d` (raridade).
3. Trocar o Tronco no meio da luta não quebra o desenho (peça sem estilo de desenho cai no padrão).
4. Criador no controle: só direcional, A e B, sem mouse.
5. Peso de armaduras pesadas soma no `kgNow` e deixa lento como hoje.

---
### Task 1: Peças, espaços e defesa
Files: create `js/v9.js`; modify `index.html`, `js/v7.js` (`EQS`, `slotFor`, `resetBag`/`loadBag` init), `js/ui7.js` (`EQL`, `slotOk`), `js/entities.js` (`armor(src)`, chamadas em `hurtPlayer`), `js/ui.js` (`itemDesc` de armadura). Test `tests/t18_armaduras.py`.
- `APC[id]={s:'cab'|'arm'|'per'|'pes',t,def,kg,sty:'p'|'l'|'e'|null,set,n,draw}`; cada peça também em `ARM[id]=def`, `IT`, `ICON`/`IMG`, `ISZ` (cab/pes 1×1, per 1×2, arm 2×2).
- `armor(src)`: soma `def×RAR.m×(t<need?.5:1)`, máximo .6.
- Testes: 31 peças com slot e ícone; `slotOk('cab','chapeupalha')` sim e `slotOk('arm','chapeupalha')` não; 4 peças nível 4 pesadas ≤ .6; peça nível 1 contra inimigo `arm:2` protege metade; save antigo com `eq.arm=cota` carrega igual.

### Task 2: Estilos e conjuntos
Files: v9.js (`gearPts()`, `gSpd()`, `gRoll()`, `gRegen()`, `gHunger()`, `gKg()` já existe → usar `gearKg()`, `setOn(k)`); ganchos em `v7.js wSpeed/kgMax`, `entities.js` (regen linha 66, `startRoll`, empurrão em `hurtPlayer`, dano pelas costas em `swingHits`, moeda em `killEnemy`), `main.js` (fome), `applyStats` (Ossos +20), `fish.js` (Recife: `F.ten` ×.8), barco (Capitão).
- Testes: 4 peças pesadas → `wSpeed()` cai ~16%; 4 explorador → `kgMax()` +20; conjunto Ossos → `P.maxHp` +20; Saqueador pelas costas dá ×1,25.

### Task 3: Origem das peças
Files: `js/data.js` não muda; v9.js empurra receitas em `RC` (tab `prot`), `LEARN` (bancada: começo e `couro`; Rute: `ruteT2`/`ruteT3`/novo `ruteT4` no boss5), lojas (`SHOPS.bento.buy`, loja da Cida), `wLoot`/`chestWeapon`/`bundleWeapon` (metade das vezes peça; trouxa → Saqueador).
- Testes: receita da bandana conhecida no começo; elite solta às vezes peça com raridade; Bento vende chapéu de capitão.

### Task 4: Desenho
Files: `js/v66.js drawHuman` (estilos novos: chapéus `helm`/`shell`/`captain`/`coral`/`basalt`/`bandana`/`straw`/`hood`; tronco `plate`/`chain`/`coatC`/`vestF`/`scaleJ`/`robe`; pernas `shorts`/`greaves`/`scales`; pés `sandal`/`tall`/`plateB`), `js/render.js drawPlayer` (pal vem de `gearPal()`), retrato do jogador.
- Teste: captura do jogador com 4 combinações (frente, lado, costas) sem erro; `gearPal()` devolve `hatS` certo.

### Task 5: Criador e barbeiro
Files: v9.js (`LOOK` opções, `SCR.look`, `lookPal()`), `js/ui.js newGame` (abre o criador antes de `begin()`), barbeiro no porto (nó `barbeiro` com `NACT`, 10 conchas), `tests/*` (Enter extra no começo).
- Testes: criador abre no jogo novo; direcional muda cabelo; Enter confirma e salva `flags.look`; barbeiro cobra 10.

### Task 6: Versão, docs, suíte
`?v=0.9`, CLAUDE.md, rodar t01–t18, PR.
