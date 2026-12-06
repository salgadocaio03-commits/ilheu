# v0.9 Armaduras e Personagem: armadura por partes, estilos e criador de personagem

## Por que

O Caio quer personalizar o personagem como no Kenshi. Ele pediu três coisas juntas ("quero os 3"):
1. **escolher a aparência** no começo do jogo;
2. **montar o visual com o equipamento**, com cada peça aparecendo no boneco;
3. **ficar forte do jeito dele**, por um estilo de equipamento.

Pediu também mais variedade de armaduras, com partes separadas: cabeça, tronco, pernas e calçados. Isso entra antes da v0.9 Descoberta, que está pausada (rascunho em `2026-12-06-descoberta-rascunho.md`).

O sucesso, para ele, é olhar para o personagem e reconhecer o que está vestindo, achar uma peça nova e querer trocar, e montar um personagem diferente de outro jogo.

## Decisões dele

- **As três coisas** (aparência, visual pelo equipamento, estilos).
- **Sem furtividade agora (escolha A).** Ficam três estilos: Pesado, Leve e Explorador. A furtividade e o estilo "Sombra" estão no Backlog.
- **Construção (escolha A):** cada peça tem desenho próprio, montado em camadas no boneco. Ele aceita **redesenhar o personagem** para as peças fazerem sentido.
- **Lista de peças aprovada** ("gostei da lista"): 31 peças, conjuntos com bônus, criador de personagem e barbeiro no porto.

## Objetivos

1. O equipamento ganha quatro espaços de armadura: **Cabeça, Tronco, Pernas e Pés**.
2. São 31 peças, cada uma com desenho próprio no boneco, visto de frente, de costas e de lado.
3. Cada peça tem nível, defesa, peso e estilo. Os estilos mudam números que se sentem jogando.
4. Vestir as 4 peças de um mesmo conjunto dá um bônus extra.
5. No jogo novo há um criador de personagem, e no porto um barbeiro para mudar a aparência depois.
6. Tudo funciona no controle do Xbox.

## Fora desta versão

- **Furtividade** e o estilo "Sombra": Backlog.
- **Efeitos de status nas armaduras** (veneno, fogo...). As peças têm raridade, mas a raridade só aumenta a defesa. *(Decisão do Claude.)*
- **Peças lendárias com nome.** Os conjuntos fazem esse papel nesta versão. *(Decisão do Claude.)*
- **Reduzir a vida dos chefes** ou encurtar as lutas: proibido pelo projeto.

## Como vai ser construído

### Abordagens consideradas

- **A. Camadas com desenho por peça (a escolhida):** o personagem é desenhado por partes (corpo, calça, bota, roupa do tronco, cabeça). Cada peça é uma camada com desenho próprio, e tudo combina com tudo.
- **B. Peças só trocam as cores:** é rápido, mas chapéu, capuz e elmo ficariam iguais. Foi descartada.
- **C. Um desenho por combinação:** seriam milhares de desenhos. Foi descartada.

### Partes

- **Arquivo novo `js/v9.js`**, carregado depois de `v8.js` e antes de `ui.js`. Ele contém:
  - a tabela `APC`, com as peças (`slot`, `t`, `def`, `kg`, `sty`, `set`, desenho);
  - `ASET`, com os conjuntos;
  - os estilos;
  - o cálculo da defesa;
  - o criador de personagem;
  - o barbeiro;
  - os ganchos de saque e de loja.
- **Equipamento:**
  - `eq` ganha `cab`, `tro`, `per` e `pes`;
  - o antigo `arm` vira `tro`: ao carregar, a armadura que estiver em `arm` passa para `tro`;
  - a tela da Mochila mostra 7 espaços (Arma 1, Arma 2, Cabeça, Tronco, Pernas, Pés e Mochila);
  - `slotOk` aceita cada peça só no espaço dela.
- **Defesa:**
  - `armor()` passa a somar a defesa das 4 peças, multiplicada pela raridade (Incomum ×1,1, Rara ×1,2), com **limite de 60%**;
  - de onde vem a defesa, mais ou menos: tronco 50%, cabeça 20%, pernas 20% e pés 10%;
  - um conjunto completo de nível 4, do estilo Pesado, chega perto do limite.
- **Nível da peça contra a ilha:**
  - peças de nível abaixo do que a ilha pede protegem metade (`tierMul` vale também para a defesa, contra o `arm` do inimigo que bateu);
  - assim, subir de ilha pede armadura nova, como acontece com as armas. *(Decisão do Claude.)*
- **Estilos:** cada peça vale 1 ponto do seu estilo, e os pontos de 4 peças somam de 0 a 4 por estilo:
  - **Pesado:** cada ponto dá −4% de velocidade e +8% de fôlego gasto na esquiva, e o empurrão que você leva cai 15%;
  - **Leve:** cada ponto dá +0,02 s de invulnerabilidade na esquiva e +10% de recuperação do fôlego;
  - **Explorador:** cada ponto dá +3% de velocidade, −8% de fome e +5 kg no limite da mochila.
- **Conjuntos (4 peças iguais):**
  - **Saqueador:** golpes pelas costas do inimigo (fora da frente dele, ângulo maior que 100°) dão +25% de dano. As peças vêm das trouxas de saqueador.
  - **Capitão:** +20% de conchas no saque, e o barco anda mais rápido.
  - **Ossos:** +20 de vida máxima, e os Ossudos e as sombras causam 20% menos dano.
  - **Recife:** anda 20% mais rápido na água rasa, no coral e na areia, e a linha de pesca arrebenta menos. *(Decisão do Claude: o jogo não tem mergulho.)*
- **Peças (31).** As armaduras atuais `gibao`, `couraca`, `cota` e `manto` continuam como peças de Tronco, com os mesmos ids, para os saves não quebrarem. Os níveis são decisão do Claude:

| Parte | Peça | Nível | Estilo | Conjunto | Origem |
|---|---|---|---|---|---|
| Cabeça | Bandana de pano | 1 | Leve | Saqueador | bancada, trouxa |
| Cabeça | Chapéu de palha | 1 | Explorador | — | bancada |
| Cabeça | Capuz de couro | 2 | Leve | — | bancada |
| Cabeça | Elmo de casco de tartaruga | 2 | Pesado | — | Rute |
| Cabeça | Chapéu de capitão | 3 | Explorador | Capitão | Bento |
| Cabeça | Elmo de osso | 3 | Pesado | Ossos | Rute |
| Cabeça | Máscara de coral | 4 | Leve | Recife | saque |
| Cabeça | Elmo de basalto | 4 | Pesado | — | Rute |
| Tronco | Camisa rasgada | 1 | — | — | inicial |
| Tronco | Gibão | 1 | Leve | Saqueador | bancada |
| Tronco | Colete de pescador | 2 | Explorador | — | Cida |
| Tronco | Couraça | 2 | Pesado | — | Rute |
| Tronco | Manto | 3 | Leve | — | Rute |
| Tronco | Cota | 3 | Pesado | Ossos | Rute |
| Tronco | Casaco de capitão | 3 | Explorador | Capitão | Bento |
| Tronco | Jaqueta de pele de arraia | 4 | Leve | Recife | saque |
| Tronco | Peitoral de basalto | 4 | Pesado | — | Rute |
| Pernas | Bermuda de pescador | 1 | Explorador | — | Cida |
| Pernas | Calça de lona | 1 | Leve | Saqueador | bancada, trouxa |
| Pernas | Calça de couro | 2 | Leve | — | bancada |
| Pernas | Grevas de ferro | 2 | Pesado | — | Rute |
| Pernas | Calça de escamas | 3 | Explorador | Capitão | Bento |
| Pernas | Grevas de osso | 3 | Pesado | Ossos | Rute |
| Pernas | Calça de explorador | 4 | Explorador | Recife | saque |
| Pés | Sandália de fibra | 1 | Explorador | — | bancada |
| Pés | Bota de couro | 2 | Leve | Saqueador | bancada, trouxa |
| Pés | Botas de ferro | 2 | Pesado | — | Rute |
| Pés | Botas de cano alto | 3 | Explorador | Capitão | Bento |
| Pés | Botas de osso | 3 | Pesado | Ossos | Rute |
| Pés | Sapatilha de pele de arraia | 4 | Leve | Recife | saque |
| Pés | Botas de basalto | 4 | Pesado | — | Rute |

- **Começo do jogo:** o jogador começa vestindo a Camisa rasgada (defesa 0) e uma calça simples, que só aparece no desenho e não é item. Pernas, pés e cabeça começam vazios.
- **De onde vêm:**
  - as receitas aparecem aos poucos, como hoje (`LEARN`), por nível da Rute;
  - o saque sorteado da v0.8 passa a sortear às vezes uma peça em vez de arma (metade das vezes), com a mesma raridade;
  - as trouxas de saqueador soltam peças do conjunto Saqueador.
- **Desenho:**
  - o personagem fica **um pouco maior** (de cerca de 12 para cerca de 16 px de altura, sem mudar o tamanho com que ele bate nas coisas), com cabeça, tronco, pernas e pés mais separados;
  - `drawHuman` é refeito em camadas, nesta ordem: corpo (pele), pés, pernas, tronco, cabeça (cabelo, depois o chapéu ou elmo por cima);
  - cada peça declara o que desenha na camada dela (forma e cores, com o contorno escuro da v0.6.6);
  - os moradores usam o mesmo corpo novo: os estilos que eles já têm (`hatS`, `hood`, `coat`...) viram peças ou continuam como enfeite;
  - o retrato da conversa mostra o chapéu ou elmo do jogador;
  - os ícones 8×8 de cada peça aparecem na grade.
- **Criador de personagem:**
  - aparece depois de "Novo jogo", antes da cena do naufrágio;
  - escolhas: cor de pele (6), tipo de cabelo (8), cor do cabelo (8), barba (nenhuma e mais 4), cor dos olhos (5);
  - o boneco aparece grande no meio, girando entre frente, lado e costas;
  - dá para escolher **"Sortear"**, e tudo funciona no controle: o direcional muda a opção, A confirma, B volta;
  - a aparência fica no save (`look`); saves antigos recebem a aparência de hoje.
- **Barbeiro no porto:**
  - um morador novo, ou a Nena, se fizer sentido;
  - abre o mesmo criador por 10 conchas.
- **Peso e tamanho na mochila:**
  - cabeça e pés ocupam 1×1, pernas 1×2 e tronco 2×2;
  - o peso vai de 0,3 kg (bandana) a 8 kg (peitoral de basalto).
- **Save:** continua `v:6`. `eq` ganha 4 chaves novas, e o `arm` antigo é lido como `tro`.

## O que fica com quem constrói

- Os números exatos de defesa e peso de cada peça, ajustados jogando.
- O desenho de cada peça e do corpo novo, no estilo escuro e natural da v0.6.6.
- Se o barbeiro é um morador novo ou a Nena.

## Restrições do projeto

- Nada importante depende de construir: o jogador começa com camisa e calça, e as peças básicas saem da bancada e das lojas.
- Nenhum `let`/`const` repetido entre arquivos. Uma versão só de cada função (`drawHuman` e `armor()` são refeitos no lugar).
- Testes Playwright com zero erros e 60 fps, inclusive no porto cheio de moradores com o corpo novo.
- Trocar o `?v=` e o `VERSION` para v0.9.
