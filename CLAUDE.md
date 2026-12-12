# Ilhéu: guia do projeto para o Claude Code

Jogo de sobrevivência e ação em ilhas, feito para navegador, inspirado em *Mayday: The Survival Island*. É um projeto pessoal do Caio, para se divertir e aprender; não é produto para vender. Ele joga **no controle** (Xbox), às vezes no teclado.

## Como trabalhar com o Caio
- **Responda sempre em português.** Os textos do jogo também são em português do Brasil.
- **Nunca use a palavra "SaaS".**
- **Antes de construir uma versão grande, apresente a proposta e espere ele aprovar.** Correções pequenas e bugs podem ir direto.
- **Nada está pronto sem verificação explícita:** rode o jogo de verdade (Playwright, abaixo), confira zero erros de console e 60 fps, e diga o que foi testado e o que não foi.
- Ideias de melhoria que não foram pedidas vão para o **Backlog de Evolução** (fim deste arquivo), em vez de serem construídas.
- MVP primeiro: validar antes de otimizar. Soluções robustas, sem dependências frágeis.
- Ele não usa terminal. Entregue resultados prontos e explique em linguagem simples.

## Visão de longo prazo (não é para agora)
Mundo sandbox no estilo Kenshi, meio sombrio, com mapa grande e vários biomas. Cidades grandes e pequenas, dinheiro e lojas, habilidades que sobem com o uso. Inspiração de mundo, criaturas e história em Tolkien (Hobbit e Senhor dos Anéis), **sem tema medieval**. O jogo deve ter ação, mas também ser relaxante: momentos de contemplação, vilas, mercados e uma base como respiro do combate. Referência de combate e de luta de chefe: **Hades**.

## Como rodar
- Não tem build. Abra `index.html` no navegador, ou use o GitHub Pages do repositório.
- **A cada versão publicada, troque o `?v=` dos `<script>` no `index.html`** (e o `VERSION`/`<small>` do título). Sem isso o navegador do Caio segue usando os arquivos antigos guardados.
- `index.html#dev` expõe `window.__dev`, com getters, setters e ajudantes como `tp(x,y)` (teleporte), `spawnEnemy`, `give` e `learn`, usados nos testes.
- Os saves ficam no `localStorage`: chaves `ilheu-v3-slot1..3` e `ilheu-v3-last`, mais `ilheu-settings` para as opções (`mus`, `sfx`, `amb`, `passos`, `vib`, `raids`, `guia`, `pad`). Formato `v:6` (mochila em grade `bag`, equipamento `eq`, itens de missão `quest`, páginas do Baú do cais `dock`, baús do tesouro `cont`). Saves `v:5` são convertidos na hora por `migrate5to6` (nada se perde: o que não cabe vai para o Baú do cais). Saves com `v<5` são do mapa antigo (v0.4) e não carregam (`oldSave`). **Pausa → Exportar save** copia o JSON, e **Importar save** (botão no título) cola esse JSON num espaço.

## Arquitetura
JavaScript puro com Canvas 2D. Scripts clássicos (`<script>`) que **compartilham o escopo global**. A ordem de carga, definida em `index.html`, importa:

| Arquivo | O que tem |
|---|---|
| `js/core.js` | constantes (`TS=16`, `W=600`, `H=440`, `DAY=720`, `VERSION`), entrada (`B` botões, `I.p` pressionados, `buf` buffer, `kp`, `DEFPAD`), áudio, utilidades |
| `js/data.js` | tabelas base: itens `IT`, ícones `ICON`, nós `ND`, receitas `RC`, comida `COOK`, armas `WP`/`CLS`/`ARM`, inimigos `EN`, lojas `SHOPS`, NPCs, lore `LORE`, `MIRANTE`, totens `TL`, objetivos `GOALS`, ilhas `ISL`/`ISLB` |
| `js/data5.js` | v0.5: ilhas 5 e 6, `JOURNEY=[1,2,3,5,6]`, 32 peixes (`FISH`, `NF`), iscas, varas, inimigos e chefes novos, projetos da vila `PJ`, boatos `RUM`, museu, metas novas |
| `js/sprites.js` | pixel art: `SP` (sprites via `mk()`), `ICV`/`IMG` (ícones 8x8 gerados de `ICON`). v0.6.5: `pxs()` (desenho em grade com contorno automático), `canopy()` (copa/pedra feita de bolas sombreadas), `olSp()` (põe contorno escuro num desenho pronto), névoas `FOG`/`FOGB` |
| `js/world.js` | `genWorld(seed)`: terreno, trilhas (`TRAILS`), covis (`ARENA`), totens, POIs, grupos (`GROUPS`), vegetação; render de terreno em pedaços (chunks) por pixel: paleta `TPAL` (3 tons por tile), altura visual `TRANK`, borda orgânica por ruído `wn()` só nos tiles de transição (`uni`), barrancos/espuma, detalhes por bioma; `prefetchChunks` prepara 1 pedaço vizinho por quadro; `moveEnt`, `walkFor`, `pWalk` |
| `js/entities.js` | lógica principal: jogador (`P`, `updPlayer`, ataques, esquiva, bloqueio, aparo), inimigos (`updEnemy`), chefes (`BOSS`, `updBoss`), dano (`swingHits`, `damageEnemy`, `posture`, `breakPosture`, `execHit`, `hurtPlayer`), construção, interações, dia e noite, invasões |
| `js/city.js` | v0.5: Porto Remendo (`genCity`), lote e `canPlace`, telhado automático (`calcRoofs`/`drawRoofs`), projetos, rotinas e conversas dos NPCs (`npcTalk`), mercado, museu, torneio, barco, `NACT`/`NLAB` (ações e rótulos de objetos), lava e fogo (`v5Tick`, `fires`), `FX` (dados de móveis no save) |
| `js/fish.js` | pesca: `envAt`, `pickFish`, `updFish` (briga por espécie: calm, dart, heavy, jerk), varas e iscas, `catchFish` |
| `js/foes.js` | inimigos novos (`AI` por tipo, `baseAI`), Arraia-Mãe e Ferreiro em `BOSS`, desenhos `DRAW`, bombas (`lobs`), `onParry` |
| `js/v6.js` | v0.6: seta-guia (`calcGuide`/`drawGuide`), fogueiras para cozinhar, Fúria (`gainFury`), golpe de investida (`startDash`, `DASHA`), especiais (`startSpecial`/`updSpecial`), 3 fases de chefe (`bossPhaseCheck`, `onPhase`), perigos de arena (`hz`, `bossHazards`, `drawHazards`), sinais no chão (`drawBossMarks`), bênçãos (`BLESS`, `bless()`, `blessOffer`) |
| `js/render.js` | desenho do mundo, entidades, chefes, luzes, HUD no canvas |
| `js/v66.js` | v0.6.6: contorno escuro em criaturas, pessoas e chefes (`outlined`, desenha num quadro à parte; por isso `ctx` é `let` e `MCTX` guarda a tela), tons `sh(cor,k)`, `drawHuman` novo com estilos por pessoa (`hs` cabelo, `beard`, `hatS`, `apron`, `skirt`, `coat`, `scarf`, `mask`, `hood`, `glasses`, `ts`), retratos das conversas (`portraitFor`, `showPortrait`), enfeites do porto (`PROPS`, `genProps`, `drawProp`; não bloqueiam e não vão para o save), contorno nos objetos do mundo |
| `js/v7.js` | v0.7 Mochila: tamanho/pilha/peso dos itens (`ISZ`, `ICAT`, `itemInfo`), grade (`mkGrid`, `gFits`, `gPut`, `gAdd`, `gRemove`, `gArrange`, `gKg`), mochila do jogador (`bag`, `eq` com `a1`/`a2`/`arm`/`moch`, `questItems`), `inv` e `tools` viram *proxies* sobre a grade (o código antigo continua funcionando), peso (`kgNow`, `kgMax`, `wSpeed`), `bagAdd`/`canTake`/`equip`, baús em grade (`contGrid`), Baú do cais com páginas (`dockPages`, `dockAdd`), save v6 (`serGrid`, `saveBag`, `loadBag`, `migrate5to6`), trouxa de saqueador, `matCount`/`matUse` (fabricar com baús a até 5 tiles), `wield(id)` para testes |
| `js/v8.js` | v0.8 Armas: raridades `RAR`, efeitos `FXD`, 12 armas novas (com `spd`/`rng`/`q` em `WP`) e seus desenhos `WDRAW`, lendárias `LEG`, materiais raros `RMAT`; dados da arma em `item.d` (`r` raridade, `fx` efeito, `t` nível da lendária, `sh` afiação); `wBase`, `rarOf`, `itTier`, `itFx`, `mkWeapon`, `rollWeapon`; jeito das armas (`wMods`, `wHit`), status nos inimigos (`e.st`, `applyFx`, `v8Tick`, `slowMul`), saque (`wLoot`, `chestWeapon`, `bundleWeapon`, `lgCatchUp`), brilho e marcas (`wGlow`, `drawFxMarks`), forja das lendárias (`lgRow`/`lgDet`/`lgAct`), armas do Bento (`shopWeapons`) |
| `js/v9.js` | v0.9 Armaduras e Personagem: 31 peças em `APC` (cabeça `cab`, tronco `arm`, pernas `per`, pés `pes`; `dw` diz o desenho), conjuntos `ASET`, defesa `armor(src)` (soma das 4 peças, máx. 60%, peça de nível baixo protege metade), estilos (`gearPts`, `gSpd`, `gRollCost`, `gRegen`, `gHunger`, `gKb`, `gKgPlus`), conjuntos (`setOn`, `gBackMul`, `gCoin`, `gBoat`, `gLine`, `gUndead`), receitas e lojas das peças, saque (`rollGear`, `rollLoot`), aparência (`look0`, `curLook`, `flags.look`), visual pelo equipamento (`gearPal`), criador `SCR.look`/`openLook('new'|'barber')`/`LOOK`, cadeira de barbeiro da Nena (nó `barbeiro`, 10 conchas) |
| `js/v10.js` | v0.10 Ilhotas, Base e Descoberta: 10 ilhotas `ISLETS` (ids 20–29; 20–23 servem de base) por `genIslets(seed)`; Bandeira de base (`buildOk`, `onBuilt`, `onUnflag`, `flags.base`/`flags.baseAt`); estações com `st:` nas receitas (`STN`, `stNear`, `stOk`: forja da base, bancada, mesa de estudo, estaleiro); estudos `STUDY` (`studyStart`/`studyTick`, gastam `nota`); defesas `DEF` (vida em `dh`/`mhp`, nunca em `hp`; `defTick`: estacas, rede, torres que atiram flechas do próprio baú, sino); ataques à base `raidTick` (aviso, chegada, defesa ao vivo, roubo de até 25% `raidSteal`, trouxa `trouxaroubo` no acampamento); segredos `SECRETS` (`placeSecrets`, `secretTick`, `secretFound`), pistas `CLUES`/`addClue`, Andarilho (`andTick`, muda a cada 2 dias) e Desertor (ilhota 29, loja `SHOPS.desertor`), final do Ferreiro no porão do farol |
| `js/feel.js` | v0.10 Sensação: faísca de golpe (`hitSpark`), vinheta de dano e de vida baixa (`drawVignette`), câmera lenta no último inimigo, HUD calmo fora de luta (`calmTick`, `body.calm`), apresentação de chefe (`BOSSEP`, `bossIntro`, `phaseFx`, `bossDown`, `drawCine`), `drawGolem` novo |
| `js/som.js` | v0.11 Som: instrumentos da melodia (`minst`: pluck, flute, bell, reed) por região em `MOODS[x].inst`, tema de cada chefe (`MOODS.chefe_<tipo>`, `bossMood`, acelera com `MU.ph`), fundo contínuo `BEDS` (mar, vento, folhas, brejo, ronco, cidade) no ganho do ambiente `AMBG` por `soundZone`/`bedTargets`/`bedTick`, sons soltos novos (`crackle`, `rumble`, `hiss`, `drip`, `creak`, `hammer`) tocados por `ambSfx`, passos por tipo de chão (`stepSnd`, `stepTick`), `somTick` roda todo quadro. A troca de música com fade e as pausas da exploração (`MCALM`, `MU.rest`, `MUSB`) ficam no `musicTick` do `core.js` |
| `js/ui.js` | menus em HTML: sistema `SCR` (telas com abas, linhas, painel de detalhe), HUD, mapa, salvar e carregar |
| `js/ui5.js` | telas e extensões novas: caderno de pesca, projetos, museu, barco, baú grande, mapa com zoom (`mapV`, `drawMapInto`, `mapInput`), bênçãos, importar save |
| `js/ui7.js` | v0.7: tela em grade da aba Mochila (equipamento + grade + peso) e `SCR.trade` (mochila ao lado de baú, cais ou loja); cursor `cur`, item na mão `held`, `tradeMove` (regras de comprar, vender e mover), `shopGrid`, mouse (arrastar, botão direito gira, Shift pega um). `openScr('chest'|'shop')` abre a troca |
| `js/ui10.js` | v0.10: tela da Mesa de estudo (`SCR.study`), nomes dos baús novos em `CONTN`, seções do Diário: Ataques à base, Pistas (riscadas quando resolvidas) e Lugares achados |
| `js/main.js` | laço principal (`frame`), máquina de estados (`title`, `play`, `scr`, `dialog`, `contemplate`, `dead`...), `ambient`, `update`, `scrInput` |

### Regras importantes do código
- **`let`/`const` com o mesmo nome em dois arquivos quebram tudo** (SyntaxError no carregamento). Funções declaradas com `function` podem ser redefinidas num arquivo posterior. O padrão do projeto é **remover a versão antiga** e manter uma só.
- Arquivos novos de versão (`data5.js`, `city.js`, `v6.js`, `ui5.js`) estendem tabelas com `Object.assign`/`push` e embrulham telas e chefes antigos (ex.: `SCR.bag = Object.assign({}, _bag, {...})`, `BOSS.toad` chama `_B.toad`).
- Ganchos genéricos já existem e evitam mexer em funções grandes: `NACT`/`NLAB` (objetos), `DN` (desenho de nós), `AI`/`DRAW` (inimigos), `onParry`, `v5Tick`/`v6Tick`, `cityHour`/`cityDay`.
- Pixel art é feita em código: `mk(w,h,ax,ay,(r,e)=>{...})` para sprites e `ICON[id]=r=>{r(x,y,w,h,cor)}` para ícones 8x8.

### Mundo
- Mapa de 600×440 tiles (16 px). Tiles: 0 mar fundo, 1 água rasa, 2 areia, 3 grama, 4 floresta, 5 pedra, 6 lama, 7 brejo, 8 grama morta, 9 caminho, 10 tablado, 11 cascalho de osso, 12 coral, 13 cinza, 14 lava (queima o jogador), 15 caminho de basalto.
- Ilhas (id: nome, bioma): 1 Ilha do Naufrágio (verde, início), 4 Porto Remendo (cidade, segura), 2 Brejo das Lamúrias, 3 Ilha dos Ossos, 5 Recife das Gaivotas, 6 Ilha das Cinzas. Cada ilha de jornada tem enseada, trilha, mirante, acampamento de saqueadores, bilhetes de lore, covil do chefe e totem.
- Chefes: Guardião de Pedra (`golem`), Bocarra (`toad`), Vigia Sem Nome (`warden`), Arraia-Mãe (`arraia`), Ferreiro Sem Nome (`ferreiro`). Têm 3 fases (a 66% e a 33% da vida). **Não reduza a vida dos chefes nem encurte as lutas**: o Caio prefere lutas mais dinâmicas, não mais curtas.
- Níveis de arma: o tier da arma precisa ser maior que a armadura da ilha (`IARM`), senão o dano cai (`tierMul`). Afiar na forja só aumenta o dano, não sobe o nível da arma.

## Testes (obrigatórios antes de entregar)
Playwright em Python, em `tests/`. Veja `tests/README.md`. Cada script imprime estados e `errs` (precisa vazio) e salva capturas em `tests/out/`. Dicas:
- Avaliar com `page.evaluate` uma string que termina em arrow function devolve a função: acrescente `;0` no fim.
- O especial só sai segurando o ataque até depois do primeiro golpe (`charge`), e a clava é mais lenta.
- Para testar como jogador, use teclado e controle de verdade (há um controle simulado em `t04` e `t10`).
- `t23_estresse` mede cada lugar (fps, quadros longos, ms de lógica/desenho/HUD), sessão longa com teclas ao acaso, salvar/carregar e menus; `t24_controle_aleatorio` aperta o controle ao acaso em 8 lugares e confere que o jogo nunca fica preso (`SEED=n` muda a sequência). Rode os dois depois de mexer em desenho, mapa ou menus.

## Histórico de versões
- **v0.1–v0.2:** sobrevivência básica, combate, jangada, novas ilhas e chefes, minimapa.
- **v0.3:** ilhas com jornada (trilha, mirante, covil, totem).
- **v0.4:** menu novo, receitas progressivas, combate em grupo, itens de base. **v0.4.1:** correção da jangada.
- **v0.5:** Porto Remendo 3x maior (bairros, lojas, rotinas, projetos da vila, lote com telhado automático, móveis), pesca com 32 peixes (caderno, lendários, torneio, mar aberto), Recife das Gaivotas e Ilha das Cinzas, nível 4, desafio do boneco. **v0.5.1:** jangada conhecida desde o início.
- **v0.6:** mapa com zoom, cozinhar em qualquer fogo, seta-guia nova, esquiva ágil, investida, Fúria e especiais, chefes com 3 fases e perigos de arena, bênçãos. Depois: botão **Importar save**.
- **v0.6.5 (Visual):** estilo escuro e natural, com a paleta do pacote Pixel Crawler como referência: bordas orgânicas entre terrenos, barrancos e espuma na água, detalhes no chão por bioma, árvores/arbustos/pedras novos com contorno e sombreado, Brejo com vitórias-régias, poças e névoa esverdeada. Só visual: mapa, saves e jogabilidade iguais.
- **v0.7 (Mochila):** inventário estilo Kenshi: grade com tamanho e peso, quatro espaços de equipamento (Arma 1, Arma 2, Armadura, Mochila), mochilas (trouxa velha nos destroços, fibra, couro, mercador), cada arma/ferramenta é um item único (afiação fica na arma), baús e lojas em grade lado a lado (arrastar para comprar e vender), Baú do cais no porto, fabricar usando baús por perto, trouxas de saqueador, peso deixa mais lento (até metade). Save v6 com conversão do v5. **v0.7.1:** mochila e peso maiores no começo (bolsos 5×4, trouxa 8×5, fibra 9×6, couro 10×7, mercador 12×8; limite 60 kg + 15/25/40/60 da mochila; madeira e pedra empilham 50, materiais 25), e na troca com baú ou loja o **A/E passa o item direto para o outro lado** (X pega para arrastar; duplo clique também passa). **v0.7.2:** corrigido o travamento ao colocar quadro ou troféu no chão (a dica "Recolher" procurava o nome errado); troféu, quadro, fogueira e mochilas ocupam 1 casa, jangada 2×2; seta-guia desligada (Opções → Seta-guia para religar); letra Nunito no texto (pixel só nos títulos `h1`/`h2`); bagas matam menos fome (3) e os arbustos dão 1–2 e voltam em 150 s, para cozinhar valer a pena.
- **v0.8 (Armas):** raridades (Comum, Incomum +10%, Rara +20% com efeito, Lendária), cinco efeitos (veneno, fogo, gelo, raio, sangue; chefes recebem metade e nunca congelam), 12 armas base novas com desenho e jeito próprios (só no saque e no Bento), 7 lendárias (uma por chefe na primeira vitória e 2 escondidas em baús de acampamento da Ilha dos Ossos e do Recife, com boatos e bilhetes), saque sorteado (inimigo 4%, elite 25%, baú 35%, trouxa 15%), materiais raros por ilha, forja fortalece só lendárias, borda de raridade e comparação de dano na mochila. Save continua v6; saves com chefes vencidos recebem as lendárias no Baú do cais.
- **v0.9 (Armaduras e Personagem):** equipamento com Cabeça, Tronco (o antigo `eq.arm`), Pernas e Pés; 31 peças desenhadas no boneco (chapéus, elmos, máscara, coletes, cota, peitorais, bermuda, grevas, sandália, botas); estilos Pesado (mais defesa, mais lento), Leve (esquiva e fôlego) e Explorador (velocidade, fome, peso); conjuntos Saqueador (costas +25%), Capitão (conchas e barco), Ossos (+20 vida, menos dano de mortos) e Recife (água rasa e linha); criador de personagem no jogo novo (pele, 8 cabelos, cor, barba, olhos, Sortear) e cadeira de barbeiro da Nena no porto (10 conchas). Defesa agora é dividida entre as 4 partes. Save continua v6 (aparência em `flags.look`). Os testes têm um Enter a mais no começo (o criador). **v0.9.1:** a vara reforçada e a de mestre passaram a deixar pescar sozinhas (antes só a vara simples abria a pesca).
- **v0.10 (Ilhotas, Base e Descoberta):** 10 ilhotas novas (4 boas para base, e outras com destroços, ruína, gruta com pedra-da-lua, ninhos, uma sem nome e a do eremita); Bandeira de base (some ao mudar de ilhota e volta para a mochila); estações da base (forja, bancada, mesa de estudo, estaleiro) com lingote, rebite, bandoleira, botas do mar e vela grande; estudos com anotações; defesas (muro de madeira e de pedra, portão, estacas, rede, torre de flechas, sino), que se consertam e se recuperam ao dormir na base; ataques de bandidos à base com aviso, luta ao vivo e roubo de até 25% dos baús mesmo com você longe (Opções desliga); 7 lugares secretos, pistas no Diário, Andarilho que muda de lugar e Desertor com loja; final do Ferreiro (Tomé) no porão do farol. Junto: sensação de combate (faísca, números com arco, vinheta, câmera lenta no último golpe, HUD que some quando está calmo, barra de atalhos escondida quando vazia) e chefes com apresentação (cartão com nome, fases com flash, derrota em câmera lenta), Guardião de Pedra redesenhado, Vigia e Ferreiro maiores. Save continua v6.
- **v0.11 (Som):** cada região com seu instrumento (porto e Naufrágio de cordas, mar e Recife de flauta, Ossos e noite de sino, Brejo e Cinzas de palheta), troca de música suave e pausas de silêncio na exploração, tema próprio para cada chefe que acelera nas fases, fundo contínuo por lugar (ondas mais altas perto da água, vento nos Ossos, brejo, ronco das Cinzas perto da lava, burburinho no porto de dia), sons soltos novos nas Cinzas, no Recife e no porto, passos que mudam com o chão, e nas Opções o volume do ambiente e um botão para os passos. Correções achadas pelos testes de estresse: o estoque de pedaços do mapa (70) apagava o pedaço recém-feito quando enchia, e o jogo redesenhava o mapa a cada quadro depois de visitar umas 6 ilhas (caía para ~20 fps no Recife e nas Cinzas); receber um item que não existe (`give`) não quebra mais a mochila.
- **v0.6.6 (Visual 2):** menus com moldura de madeira e painel de detalhe em papel (estilo C), retratos nas conversas, pessoas redesenhadas (cada morador com cabelo, barba, chapéu, avental próprios), saqueadores com lenço, capuz e o chefe de casaco, contorno escuro em todas as criaturas e chefes, slime/caranguejo/javali/sapo redesenhados, Porto Remendo com praça de pedra, rosa dos ventos, calçadas, barracas, bancos, barris, vasos, varais e secador de peixe. Só visual: saves e jogabilidade iguais.

## Direção de arte (decidida com o Caio)
- **Caminho A:** a arte continua feita em código, inspirada em referências; pacotes prontos servem de modelo.
- **Estilo escuro e natural.** Referência principal: Pixel Crawler (Anokolisa, uso livre, sem revenda). Modelos secundários: The Fan-tasy Tileset (barrancos, rio, vila) e Seasons of Forest (CC0, água com ilhotas). Modern Interiors não combina (moderno). Nada isométrico nem medieval.
- Menus: moldura C (madeira escura, aba ativa dourada, detalhe em papel), feita só com CSS no fim do `<style>` do `index.html`.
- Feito na v0.6.6: menus com moldura, cidade, moradores variados, inimigos com contorno, retratos. Ainda dá para melhorar: casas do porto com telhado novo, inimigos das ilhas 3, 5 e 6 redesenhados à mão.

## O que o Caio já disse (feedbacks)
- Quase não constrói. Por isso, nada importante pode depender de construir (foi assim que ele ficou preso sem jangada duas vezes).
- Quer armas, ferramentas e construção aparecendo aos poucos, não tudo no começo. Quer menus bem organizados.
- Gosta da cidade como respiro, de pescar e de contemplar.
- Na v0.5 achou as lutas de chefe chatas, e o sapo com vida demais para uma luta que muda pouco. Daí veio a v0.6, que manteve a vida dos chefes.

## Direção aprovada: mais RPG e sandbox (três versões em sequência)
O Caio pediu um jogo mais RPG e sandbox, no estilo Kenshi: começar sem nada, descobrir sozinho, inventário com peso e espaço, e muitas armas diferentes. Aprovou três versões, nesta ordem:
1. **v0.7 Mochila** (feita): inventário em grade com peso, equipamento, baús e lojas lado a lado. Especificação em `docs/superpowers/specs/2026-12-06-mochila-design.md`.
2. **v0.8 Armas** (feita): raridade, efeitos, armas novas e lendárias. Especificação em `docs/superpowers/specs/2026-12-06-armas-design.md`.
3. **Descoberta** (feita na v0.10, junto com ilhotas e base): lugares secretos, pistas no Diário, Andarilho e Desertor.

Cada uma passa por proposta e aprovação antes de construir.

## Backlog de Evolução
- Ruínas da Maré: masmorra em rodadas no estilo Hades sob o farol (salas com ondas, portas por prêmio, Ecos, guardião a cada 4 salas, chefe Coração da Maré, Pérolas da Maré e Altar no porto). Era a v0.7 proposta antes da mudança de direção.
- Habilidades por arma que sobem com o uso e destravam golpes.
- Força que sobe com o peso carregado (como no Kenshi): mais limite de kg com o tempo.
- Largar itens no chão direto pela tela da mochila.
- v0.8 Mergulho: pérolas, naufrágios, grutas submersas.
- v0.9 Terra Firme: o barco de pedra do Ferreiro leva a um continente; primeiro pedaço do mundo estilo Kenshi (biomas novos, segunda cidade, estradas).
- Facções com reputação; companheiros recrutáveis.
- Arena de desafio em rodadas (pode virar as Ruínas da Maré).
- Raridade e efeitos também no arco e no estilingue.
- Furtividade: inimigos que te veem ou não (cone de visão, barulho, escuro), passar escondido e ataque surpresa pelas costas; um quarto estilo de equipamento, "Sombra". O Caio quer fazer depois das armaduras por partes.
- Visual HD (pausado, "para mais pra frente"): o jogo inteiro com o dobro de pixels (pessoas ~64 px, casa do mapa 32×32 de desenho, mesma área na tela, ampliação sempre inteira), em 4 etapas (pessoas, chão, criaturas e chefes, objetos) publicadas juntas como v1.0. O Caio escolheu tudo (C), pixel menor (B) e entrega única. Proposta em `docs/superpowers/specs/2026-12-06-visual-hd-design.md`. Estimativa dada: umas 5 a 6 versões do tamanho da v0.9.
