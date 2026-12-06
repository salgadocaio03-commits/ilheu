# Visual HD: o jogo inteiro com o dobro de pixels

> **Pausado.** O Caio achou grande demais por agora e pediu para deixar "para mais pra frente". A proposta não foi aprovada nem recusada: quando voltar, retome daqui.

## Por que

O Caio quer o jogo "muito mais bonito". Depois da v0.9 (armaduras e personagem), ele pediu para ver o personagem com mais pixels. Comparou três exemplos e escolheu:

- **redesenhar tudo** (pessoas, criaturas, chão e objetos), e não só as pessoas;
- a **opção B**: tudo com o dobro de pixels, com o mesmo tamanho na tela;
- **publicar tudo de uma vez**, sem versões com o jogo misturado no meio do caminho.

Para ele, o sucesso é abrir o jogo e ver um mundo mais detalhado e bonito, reconhecer de longe o que o personagem veste e continuar jogando igual, com o mesmo save.

## Objetivos

1. Toda a arte do mundo passa a ter **2 pixels de arte por unidade do mundo**, onde hoje tem 1. Uma casa do mapa passa a ter 32×32 pixels de desenho, e uma pessoa cerca de 64 de altura.
2. A **câmera mostra a mesma área de hoje**. Pode variar uns 15% para que os pixels fiquem inteiros.
3. **Todos os pixels ficam do mesmo tamanho na tela.** A ampliação é sempre um número inteiro.
4. O jogo continua a **60 fps**, inclusive no porto cheio, nas Cinzas e nas lutas de chefe.
5. O estilo continua **escuro e natural**, com a paleta da v0.6.5/v0.6.6 e o contorno escuro nas criaturas e nas pessoas.

## Fora desta versão

- Mudar a jogabilidade: velocidades, áreas de golpe, vida, dano, mapa e saves ficam iguais. A vida dos chefes não muda.
- Mudar a letra e o HTML dos menus. Os menus só recebem os ícones novos.
- Mudar o minimapa e o mapa grande, que são desenhados à parte.
- Sistemas novos (furtividade, Descoberta): continuam no Backlog.

## Anti-objetivos (o que faria a versão fracassar, mesmo funcionando)

- Pixels de tamanhos diferentes na tela (ampliação 1,5×).
- Cair de 60 fps ou fazer o navegador do Caio usar memória demais.
- Perder save ou mudar como o jogo se joga.
- Ficar com cara de "filtro": cada coisa tem que ser redesenhada, não ampliada.
- Ficar medieval, isométrico ou com cara de outro jogo.

## Abordagens consideradas

**Quanto redesenhar** (decisão do Caio, opção C):
- A. Só as pessoas: rápido, mas os bichos e as árvores ficariam desproporcionais.
- B. Pessoas e criaturas: tudo na mesma escala, mas o mundo ficaria para trás.
- **C. Tudo (escolhida).** É o mais trabalhoso, mas o jogo fica todo no mesmo nível.

**Tamanho do pixel** (decisão do Caio, opção B):
- A. O chão continua com 16 px por casa e só as coisas ficam maiores (estilo *Stardew Valley*). É menos trabalho, mas o pixel continua grande.
- **B. Tudo com o dobro de pixels (escolhida).** O mesmo tamanho na tela, com 4 vezes mais detalhe em cada coisa.

**Como entregar** (decisão do Caio):
- Uma versão por etapa: o Caio jogaria antes, mas o visual ficaria misturado no meio do caminho.
- **Tudo de uma vez (escolhida).** O Caio recebe capturas a cada etapa e uma versão só no fim. Enquanto isso, ele continua jogando a v0.9.

## Como vai ser construído (decisões do Claude)

### Base técnica
- **A lógica não muda.** `TS=16` continua sendo o tamanho da casa em unidades do mundo, e todas as posições, distâncias e áreas continuam nessas unidades.
- **A arte passa a ter meio pixel.**
  - Os desenhos novos são feitos numa grade com o dobro de resolução e desenhados no mundo com metade do tamanho.
  - O ajudante `px()` aceita meios: `px(x+.5, y, .5, 1, cor)`.
  - Um ajudante novo desenha direto na grade fina.
- **Pixels inteiros na tela.**
  - O mundo é desenhado numa tela interna com a resolução da arte e depois ampliado por um número inteiro (2× ou 3× no monitor do Caio).
  - O zoom é escolhido para a área visível ficar o mais perto possível da de hoje.
- **Desenhos guardados prontos.**
  - Cada pessoa é montada uma vez por combinação de aparência, roupa, direção e passo, e guardada (`cache`).
  - Árvores, pedras, casas e móveis viram imagens prontas.
- **Chão em pedaços com limite de memória.**
  - Os pedaços de terreno (`chunkCanvas`) passam a ter o dobro de resolução, e cada um ocupa 4 vezes mais memória.
  - Só os pedaços mais recentes ficam guardados (por exemplo, 24), e os mais antigos são descartados e refeitos quando precisar.
- **Ícones dos itens** passam de 8×8 para 16×16, na mochila, nas lojas, no chão e no HUD.

### Etapa 1: Pessoas
- Corpo novo com cerca de 64 px de altura, em 4 direções (o lado esquerdo espelha o direito) e com 4 passos de caminhada.
- 8 cabelos, 4 barbas, 6 tons de pele e cores de olhos, desenhados em camadas como na v0.9.
- As 31 peças de armadura e todos os enfeites dos moradores: chapéus, avental, saia, casaco, lenço, máscara, capuz e óculos.
- Também nesta etapa:
  - os 11 moradores e os saqueadores;
  - os retratos das conversas;
  - o criador de personagem e o barbeiro;
  - as poses de esquiva, de morte, de pesca e de bloqueio.
- Armas na mão com o traço mais fino: as 12 armas da v0.8, as lendárias e as armas antigas.

### Etapa 2: Chão
- Os 16 tipos de terreno com o dobro de detalhe: mar fundo, água rasa, areia, grama, floresta, pedra, lama, brejo, grama morta, caminho, tablado, cascalho de osso, coral, cinza, lava e basalto.
- As bordas orgânicas, os barrancos, a espuma e os detalhes por bioma refeitos na grade fina.
- O brejo com vitórias-régias e poças, e a lava com brilho.
- As névoas da v0.6.5.

### Etapa 3: Criaturas e chefes
- Todos os inimigos comuns e de elite, os bichos (galinhas, gaivotas e os bichinhos que andam pelo mapa) e os 5 chefes com as 3 fases.
- Os sinais no chão, os perigos de arena, as bombas e os tiros.
- As partículas e os efeitos (veneno, fogo, gelo, raio, sangue) ficam mais finos.

### Etapa 4: Objetos do mundo
- Árvores, arbustos, pedras, minérios e plantações.
- As casas do porto, com o telhado automático, a taverna, o farol e as barracas.
- Os baús, a fogueira, os móveis do lote, os enfeites do porto (`PROPS`), os totens, os mirantes, a jangada e o barco.

### Entrega
- Uma versão só no fim, chamada **v1.0 (Visual HD)** *(nome decidido pelo Claude)*. Ela recebe `?v=1.0` e o `VERSION` novo.
- Ao fim de cada etapa, o Caio recebe capturas grandes, de antes e depois, para aprovar o estilo antes da próxima etapa.
- Os testes t01–t18 continuam passando, sem erros, e o jogo fica a 60 fps no porto cheio, nas Cinzas à noite e nos 5 chefes na fase 3. Também é preciso conferir o uso de memória do navegador depois de andar pelo mapa todo.

## O que fica com quem constrói
- As cores exatas e o número de quadros de cada animação.
- Quais desenhos ficam guardados prontos e quais são desenhados a cada quadro, conforme o que mantiver os 60 fps.
- O limite de pedaços de chão guardados.

## Restrições do projeto
- Nenhum `let`/`const` repetido entre arquivos. Uma versão só de cada função: os desenhos antigos são substituídos, e não deixados lado a lado.
- A arte continua feita em código (caminho A da direção de arte), sem imagens prontas de pacotes.
- Nada de tema medieval.
