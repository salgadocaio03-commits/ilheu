# v0.7 Mochila: inventário em grade com peso, no estilo Kenshi

## Por que

O Caio quer o Ilhéu mais RPG e mais sandbox, mais perto do Kenshi. Ele pediu três mudanças, que viram três versões em sequência (escolha dele: "1"):

1. **v0.7 Mochila** (este documento): inventário em grade com peso e espaço, equipamento, baús e loja lado a lado.
2. **v0.8 Armas**: espadas, lanças e clavas geradas, com raridade (comum, incomum, rara, épica, lendária), elementos (veneno, fogo, gelo e outros), desenho montado por peças, lendárias com nome dos chefes, saque. Entram também cabeça, calça e botas.
3. **v0.9 Descoberta**: sai a seta-guia e a lista de 27 objetivos; o jogador descobre o mundo por conversas, bilhetes e boatos, anotados no Diário (escolha dele: "A, como Kenshi").

A Mochila vem primeiro porque as armas raras, o peso delas e a loja dependem dela. A masmorra (antiga proposta de v0.7, Ruínas da Maré) fica para depois e volta como fonte de armas raras.

Referência dele: a tela de inventário do Kenshi (imagem enviada): grade de mochila, peso "24/38", espaços de equipamento à esquerda, janela da loja ao lado, arrastar para comprar.

## Objetivos

- Ver tudo o que se carrega numa grade, cada item com seu tamanho (espada comprida 1×4, pedra 1×1, barril 2×2).
- Limite de **espaço** (a grade) e de **peso** (mostrado como "24/38 kg").
- **Tudo ocupa espaço, inclusive material** (escolha dele: "A, como no Kenshi"). Material empilha num quadrado.
- Equipamento ao lado da grade: Arma 1, Arma 2, Armadura, Mochila. A mochila equipada define o tamanho da grade.
- Loja, baú e trouxa de saqueador abrem **lado a lado** com a mochila; puxar da loja para a mochila compra, da mochila para a loja vende.
- Funcionar bem no **controle do Xbox** (é como ele joga) e no mouse.

## Fora desta versão (não-objetivos)

- Armas novas, raridade, elementos, cabeça/calça/botas: v0.8.
- Tirar a seta-guia e a lista de objetivos: v0.9. Nesta versão os objetivos só são ajustados para falar da mochila.
- Dinheiro como item: conchas continuam sendo dinheiro, sem ocupar espaço.
- Força que sobe com o peso carregado (como no Kenshi): vai para o Backlog.

## Anti-objetivos (seria fracasso mesmo funcionando)

- O Caio ficar preso: sem jangada, sem conseguir carregar algo essencial, ou com a mochila cheia sem saída. A jangada continua fácil de conseguir no começo.
- Perder itens de um save antigo na conversão.
- Arrastar no controle ser chato ou lento.
- Menu confuso ou bagunçado (ele pediu menus bem organizados).
- Cair dos 60 fps.

## Caminhos considerados

1. **Três versões em sequência, Mochila primeiro** (escolhido). Cada parte é jogada e comentada antes da próxima; se algo não ficar bom, muda cedo.
2. Tudo de uma vez numa versão só: mais rápido de ver, mas muita coisa mudando junto e difícil de consertar.
3. Armas primeiro no inventário de hoje: refazer tudo quando entrar a grade, trabalho dobrado.

## Como funciona

### A grade e as mochilas

- Sem mochila, só os **bolsos**: grade 4×3. *(v0.7.1, depois de jogar: 5×4; trouxa 8×5, fibra 9×6, couro 10×7, mercador 12×8.)*
- Mochilas são itens de equipamento:
  - Trouxa velha 6×4, achada nos destroços do avião logo no começo (garante que ninguém começa sem espaço).
  - Mochila de fibra 7×5, de fabricar.
  - Mochila de couro 9×6, de fabricar.
  - Mochila do mercador 10×7, à venda no Bento.
- Trocar de mochila com itens dentro: os itens passam para a nova; o que não couber cai no chão ao lado (com aviso).
- Itens podem ser girados (largura e altura trocam).
- Botão **Organizar** arruma a grade sozinho (maiores primeiro).

### Tamanhos, pilhas e pesos (valores iniciais, ajustáveis)

| Tipo | Tamanho | Pilha | Peso por unidade |
|---|---|---|---|
| Madeira, pedra | 1×1 | 20 | 0,5 / 0,8 kg |
| Fibra, isca, flechas, sementes | 1×1 | 50 | 0,05 kg |
| Couro, casco, osso, ferro, pedra-lua, nácar, obsidiana | 1×1 | 10 | 0,5 a 1 kg |
| Comida pronta, frutas, bandagem, poção | 1×1 | 10 | 0,2 kg |
| Peixe | 1×2 (lendários 2×3) | 5 | 0,5 a 3 kg |
| Espada, lâmina | 1×3 | 1 | 2 a 3 kg |
| Lança, vara de pesca | 1×4 | 1 | 2 a 3 kg |
| Clava, martelo, maça | 2×3 | 1 | 4 a 6 kg |
| Arco, estilingue | 2×3 / 1×2 | 1 | 1 kg |
| Machado, picareta | 2×2 | 1 | 2 kg |
| Armaduras | 2×3 | 1 | 4 a 10 kg |
| Móveis de colocar (cama, mesa, baú...) | 2×2 a 2×3 | 1 | 3 a 8 kg |
| Jangada | 3×3 | 1 | 10 kg |

- Itens de missão (fragmentos do totem, bilhetes) não pesam e ficam numa faixa própria, sem ocupar a grade.
- O tamanho e o peso ficam numa tabela nova ao lado de `IT`, com padrão por categoria para não esquecer nenhum item.

### Peso

- Limite base de 40 kg. *(Decisão do Claude)* Cada mochila soma ao limite: trouxa velha +5, fibra +10, couro +15, mercador +20 kg. A armadura não muda o limite. *(v0.7.1, depois de jogar: base 60 kg; trouxa +15, fibra +25, couro +40, mercador +60.)*
- O que está equipado (armas, armadura, mochila) também conta no peso.
- Acima do limite o jogador fica mais lento, até metade da velocidade com o dobro do peso. A esquiva gasta mais fôlego quando está pesado. Nunca trava de vez.
- O peso aparece na tela da mochila ("24/40 kg") e, quando passa do limite, um aviso discreto no HUD.

### Equipamento

- Espaços: **Arma 1, Arma 2, Armadura, Mochila**.
- Arma 1 e Arma 2 substituem a troca de classe de arma de hoje (`P.wc`/`CLS`): o botão que troca de arma alterna entre as duas.
- *(Decisão do Claude)* Só armas de corpo a corpo (espada, lâmina, lança, clava e afins) vão em Arma 1/2. Arma na mochila não faz nada até ser equipada. Na conversão de save, Arma 1 recebe a melhor arma da classe em uso (`P.wc`) e Arma 2 a melhor de outra classe que o jogador tenha; as outras vão para a mochila.
- Ferramentas (machado, picareta, vara) funcionam por estar na mochila, como hoje funcionam por existir em `tools`. Não precisam ser equipadas.
- Estilingue e arco seguem o comportamento atual (funcionam estando na mochila, sem espaço de equipamento), mas também passam a ocupar espaço.

### Cada item é único *(decisão do Claude)*

- Ferramentas, armas, armaduras, mochilas e a jangada são itens individuais na grade, com dados próprios (por exemplo, o afiamento da forja fica na espada, não no tipo). Isso já prepara a v0.8, em que cada espada gerada terá raridade e elementos próprios, e evita uma segunda conversão de save.
- Dá para ter duas espadas iguais, vender, largar ou guardar qualquer coisa, como no Kenshi.
- Para ninguém ficar preso: o Bento sempre vende machado, picareta, vara de pesca e uma jangada pronta (ou o material dela), e a trouxa velha está nos destroços. A conversão de save mantém o afiamento atual (`wlvl`) na arma correspondente.

### Barra rápida

- A barra rápida de hoje (comida e itens de colocar) continua, para não atrapalhar o combate no controle.
- Ela mostra o que existe na mochila, como hoje mostra o que existe em `inv`. Não é um espaço separado.

### Pegar coisas com a mochila cheia

- Coletar (árvore, pedra, peixe, saque): se não couber, o item fica no chão e aparece "Mochila cheia".
- Itens no chão somem depois de um tempo longo (proposta: 10 minutos de jogo) para não acumular.

### Fabricar, cozinhar, doar

- Fabricar e cozinhar usam material da mochila e de baús por perto (raio de 5 tiles), como a bancada do Kenshi usa o armazém.
- O resultado vai para a mochila; se não couber, cai no chão ao lado.
- Doar para projetos da vila tira da mochila; dá para doar em várias viagens (os 300 de madeira continuam).

### Baús, trouxas e loja: duas grades lado a lado

- **Tela de troca**: mochila de um lado, outro recipiente do outro.
- **Baús de colocar** (`arca`): grade 8×6. **Baú grande** (`baugrande`): 10×8.
- **Baú do cais** no Porto Remendo, grátis, 10×8, para descarregar sem precisar construir (o Caio quase não constrói).
- **Baús do mundo** (`bau`, os de tesouro): o conteúdo passa a aparecer na grade em vez de cair no chão.
- **Saqueadores derrotados** deixam uma trouxa no chão que abre como grade (some depois de um tempo).
- **Loja**: a grade da loja mostra o que ela vende, com o preço no item selecionado.
  - Puxar da loja para a mochila compra (precisa ter as conchas e caber).
  - Puxar da mochila para a loja vende, pelo preço de venda de hoje (mercado da Cida com o peixe em alta continua valendo).
  - O estoque da loja é ilimitado, como hoje.
  - Receitas que a loja ensina (`proj:vaso` e similares) não são itens: ficam numa lista "Receitas" abaixo da grade da loja.

### Controles

- **Controle** *(decisão do Claude)*: o analógico ou o direcional move um quadrado de seleção. Ao passar da borda de uma janela, a seleção entra na janela vizinha (equipamento ↔ mochila ↔ loja/baú), como o cursor do Kenshi. A pega a pilha toda; X pega só um. Com o item na mão, mover e A solta. Y gira. LB/RB continuam trocando as abas do menu (Mochila, Fabricar, Diário...), como hoje. B solta de volta onde estava ou fecha.
- **Mouse**: arrastar e soltar; botão direito gira; clique com Shift pega só um.
- **Teclado**: setas ou WASD movem (passando de uma janela para outra pela borda), E pega e solta, F gira, Q/R continuam trocando as abas como hoje.
- A seleção mostra nome, peso, tamanho e preço (na loja) no painel de papel ao lado.

### Visual

- Mesma moldura C da v0.6.6: madeira escura, grade com quadrados escuros, item selecionado com borda dourada.
- Ícones maiores que ocupam a área do item. A primeira versão pode ampliar os ícones 8×8 atuais centralizados na área; ícones novos e desenhados por tamanho são bem-vindos.
- A mochila é uma aba no menu de hoje (no lugar da aba "Mochila" atual). Fabricar, Diário, Mapa e Pesca continuam como abas.

### Saves

- Formato sobe para `v:6`.
- Saves `v:5` são convertidos: `inv` e `tools` viram itens na grade, arrumados pelo Organizar; armas e armadura de hoje vão para os espaços de equipamento.
- **O que não couber vai para o Baú do cais**, nunca se perde.
- *(Decisão do Claude)* Baús já colocados (`arca`, `baugrande`, que hoje guardam quantidades sem limite) recebem seu conteúdo na grade nova; o que não couber também vai para o Baú do cais.
- *(Decisão do Claude)* O Baú do cais ganha páginas extras (abas "1, 2, 3...") quando a conversão precisar de mais espaço. Páginas vazias somem quando esvaziadas. Assim nenhum save grande perde nada.
- Saves antigos ganham a trouxa velha equipada se não tiverem mochila.
- Exportar e importar save continuam funcionando com o formato novo.

## Restrições

- JavaScript puro, sem build, seguindo o CLAUDE.md: um arquivo novo de versão (ex.: `js/v7.js` e/ou `js/ui7.js`) que estende tabelas e substitui funções antigas, removendo a versão antiga; nada de `let`/`const` com nome repetido.
- Menus em HTML, no sistema `SCR` existente ou ao lado dele, com a moldura C.
- 60 fps, zero erros de console; testes Playwright novos para mochila, loja, baú, peso e conversão de save, e os 11 testes atuais passando (adaptados onde dependem de `inv`).
- Vida dos chefes e lutas sem mudança.

## Fica a critério de quem construir

- Estrutura de dados da grade e algoritmo do Organizar.
- Valores finos de peso e pilha (a tabela acima é ponto de partida).
- Quais telas antigas (`SCR.bag`, `SCR.shop`, `SCR.chest`) são substituídas e quais embrulhadas.
- Como manter `inv[id]` funcionando para o código antigo (por exemplo, uma função de contagem que soma a grade) para não reescrever tudo de uma vez.
- Desenho dos ícones maiores.
