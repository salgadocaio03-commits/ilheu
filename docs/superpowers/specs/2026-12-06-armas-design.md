# v0.8 Armas: raridade, efeitos e lendárias

## Por que

O Caio quer o Ilhéu mais RPG e sandbox, perto do Kenshi. Ele pediu "variedade maior de armas, com níveis de raridade": "uma com veneno, outra que solta fogo, outra que solta gelo e por aí vai". A v0.7 (Mochila) preparou o terreno: cada arma já é um item único com dados próprios (`item.d`, onde hoje fica a afiação `d.sh`).

O sucesso, para ele, é achar uma arma ser empolgante: saber na hora que ela é diferente, ver o efeito na luta e ter motivo para trocar de arma.

## Decisões dele

- **De onde vêm as armas (escolha "C, mistura"):**
  - as comuns e raras são **sorteadas** de inimigos, baús do tesouro e trouxas de saqueador;
  - as **lendárias são fixas**, com nome, e ficam com os chefes e em lugares escondidos;
  - a bancada e a forja continuam fazendo as armas básicas.
- **Tipos de arma (escolha "A"):** continuam os **3 tipos** (espada, lança e clava), cada um com seu jeito de golpear. Entram muito mais armas dentro de cada tipo, sem tipo novo.
- **Raridade e efeitos ("manda bala" para a proposta abaixo):**

| Raridade | Cor | O que tem |
|---|---|---|
| Comum | cinza `#b8b2a4` | só a arma |
| Incomum | verde `#6fbf4a` | +10% de dano |
| Rara | azul `#4a9ad8` | +20% de dano e um efeito sorteado |
| Lendária | dourada `#e0b04a` | nome, desenho e efeito próprios e mais fortes |

- **Os cinco efeitos:**
  - **Veneno:** dano aos poucos por alguns segundos.
  - **Fogo:** queima e às vezes pega no inimigo do lado.
  - **Gelo:** deixa lento; vários golpes seguidos congelam por um instante.
  - **Raio:** às vezes o golpe pula para outro inimigo perto.
  - **Sangue:** cada golpe devolve um pouco de vida ao jogador.
- **Lendárias:**
  - uma por chefe (5), que o chefe solta na primeira vitória;
  - mais 1 ou 2 escondidas, que se acham por boato ou bilhete.
- **Mostrar o efeito:**
  - a arma brilha na mão com a cor do efeito, e o golpe solta partículas dessa cor;
  - o inimigo afetado fica marcado com a mesma cor;
  - a borda do ícone e o nome aparecem na cor da raridade.
- **O que não muda:**
  - o nível da arma contra a armadura da ilha (`tierMul`) continua valendo, então raridade não substitui subir de nível;
  - a forja continua afiando qualquer arma.

## Objetivos

1. Toda arma no jogo passa a ter raridade, que aparece no ícone (borda), no nome, no painel de detalhe e no HUD.
2. Inimigos, baús do tesouro e trouxas de saqueador às vezes soltam uma arma sorteada.
3. As raras e as lendárias têm um efeito que se vê e se sente na luta.
4. Os 5 chefes soltam uma lendária própria na primeira vitória, e existem 2 lendárias escondidas no mundo.
5. Com o controle do Xbox, dá para comparar a arma nova com a equipada antes de trocar.

## Fora desta versão

- **Tipos de arma novos** (adaga, machado de guerra, arco de verdade, foice): ele escolheu ficar com os 3 tipos.
- **Cabeça, calça e botas:** o texto da v0.7 previa que entrariam na v0.8, mas isso não foi conversado agora. *(Decisão do Claude: ficam de fora, para a versão focar em armas; vão para o Backlog. Confirmar com o Caio.)*
- **Habilidades por arma que destravam golpes:** já estão no Backlog.
- **Tirar a seta e os objetivos:** fica para a v0.9. As 2 lendárias escondidas já usam boatos e bilhetes, preparando a v0.9.
- **Reduzir a vida dos chefes** ou encurtar as lutas: proibido pelo projeto.

## Como vai ser construído

### Abordagens consideradas

- **A. Raridade e efeito como dados da própria arma, em `item.d` (a escolhida):**
  - `d.r` guarda a raridade (`'c'`, `'i'`, `'r'` ou `'l'`), `d.fx` o efeito, `d.lg` o id da lendária e `d.sh` a afiação, que já existe;
  - a arma base continua sendo uma das que já existem (`WP`), com nível, tipo e golpes, e o dano final multiplica pela raridade.
  - **Prós:** reaproveita a v0.7 inteira (grade, baús, loja, save v6, chão), e saves antigos funcionam, porque arma sem `d.r` vira Comum.
- **B. Criar um id de item para cada combinação, como `espadaferro_rara_fogo`:** foi descartada. A tabela de itens explodiria, todo o código que olha `WP[id]` quebraria, e não ganha nada.

### Partes

- **Arquivo novo `js/v8.js`,** carregado depois de `v7.js` e antes de `ui.js`, no padrão do projeto. Ele contém:
  - as tabelas `RAR` (raridades) e `FX` (efeitos);
  - `rollWeapon(nivel)`, que sorteia a arma base pelo nível da ilha, a raridade e o efeito;
  - as lendárias em `LEG`;
  - os efeitos de status nos inimigos;
  - os ganchos de saque.
- **Dano:** `wdmg()` multiplica pela raridade da arma em uso (Comum ×1, Incomum ×1,1, Rara ×1,2). A lendária não usa esse multiplicador: tem dano base próprio, de 30% acima da melhor arma normal do mesmo nível e tipo. *(Decisão do Claude.)*
- **Arco e estilingue:** ficam de fora da raridade e dos efeitos nesta versão. Só as armas de golpe (espada, lança, clava) têm raridade. *(Decisão do Claude.)*
- **Efeitos de status no inimigo:**
  - ficam em `e.st`, com `{pois, burn, slow, frz}` e tempo restante, e um tick chamado do laço principal (`v8Tick`);
  - o efeito dispara em `damageEnemy` quando o golpe vem do jogador com arma de efeito;
  - chefes recebem o efeito com força reduzida e **não congelam** (só ficam lentos), para não encurtar a luta;
  - números iniciais, ajustáveis no teste:
    - veneno: 3 de dano por segundo durante 4 s;
    - fogo: 4/s durante 3 s, com 25% de chance de pegar num inimigo a até 40 px;
    - gelo: −40% de velocidade por 2 s, e 4 golpes em 3 s congelam por 1,2 s;
    - raio: 30% de chance de 50% do dano pular para um inimigo a até 60 px;
    - sangue: cura 6% do dano causado.
- **Saque sorteado:**
  - inimigo comum: 4% de chance de soltar arma; elite: 25%;
  - baú do tesouro: 35%; trouxa de saqueador: 15%;
  - a raridade sai com pesos 60/28/11/1, mas lendária sorteada nunca sai: a fatia de 1% vira Rara;
  - o nível da arma sorteada é o que a ilha pede (`IARM`+1: nível 1 no Naufrágio, 2 no Brejo, 3 nos Ossos, 4 no Recife e nas Cinzas), para o saque ser útil onde caiu. *(Decisão do Claude.)*
- **Lendárias:**
  - têm nome, ícone e desenho próprios na mão (`LEG`);
  - o chefe solta a dele no chão, junto com o troféu, na primeira vitória;
  - quem já venceu o chefe num save antigo recebe a lendária ao carregar, no Baú do cais.
  - **Escondidas:** duas, cada uma num baú do tesouro especial que já existe no mapa, com boato (`RUM`) e bilhete (`LORE`) apontando o lugar.
- **Visual:**
  - borda colorida no ícone (tela de grade, HUD, chão);
  - brilho na arma da mão (`drawWeapon`) e partículas do efeito no golpe;
  - marca no inimigo afetado (tinta e partículas da cor do efeito).
- **Comparar antes de trocar:** quando o cursor está numa arma na mochila, o painel de detalhe mostra a diferença de dano contra a arma em uso (por exemplo, "+4 dano").
- **Loja:** o Bento pode vender 1 ou 2 armas Incomuns aleatórias, trocadas a cada dia do jogo.
- **Save:** continua v6. `d.r`, `d.fx` e `d.lg` já são salvos dentro de `d`. Arma sem `d.r` é Comum.

### Nomes das lendárias *(decisão do Claude, o Caio pode trocar)*

| Origem | Nome | Tipo | Efeito |
|---|---|---|---|
| Guardião de Pedra | **Punho da Encosta** | clava | gelo: golpes fortes congelam na hora |
| Bocarra | **Língua do Brejo** | lança | veneno forte que se espalha |
| Vigia Sem Nome | **Vigília** | espada | sangue: cura mais |
| Arraia-Mãe | **Ferrão da Maré** | lança | raio: pula para até 3 inimigos |
| Ferreiro Sem Nome | **Brasa do Ferreiro** | espada | fogo: golpes soltam faíscas em volta |
| Escondida 1 | **Dente de Gaivota** | espada | rápida; raio leve |
| Escondida 2 | **Âncora Partida** | clava | lenta e pesada; quebra a postura mais rápido |

O nível de cada lendária segue a ilha do chefe dela, com dano um pouco acima das armas normais desse nível.

## O que fica com quem constrói

- Os números exatos dos efeitos, das chances e do dano, ajustados jogando.
- O desenho dos ícones e o brilho de cada lendária, no estilo da v0.6.6 (escuro e natural, com contorno).
- Onde ficam as 2 lendárias escondidas, dentro do mapa atual.

## Restrições do projeto

- Sem mexer na vida dos chefes nem encurtar as lutas.
- Nada importante depende de sorte: a bancada e a forja continuam garantindo arma de cada nível.
- Nenhum `let`/`const` com nome repetido entre arquivos. Uma versão só de cada função.
- Testes Playwright, com zero erros e 60 fps, inclusive com vários inimigos com efeito ao mesmo tempo.
- Trocar o `?v=` dos scripts e o `VERSION` para v0.8.
