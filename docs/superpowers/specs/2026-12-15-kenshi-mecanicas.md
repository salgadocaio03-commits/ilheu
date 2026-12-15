# Análise: mecânicas do Kenshi que podem entrar no Ilhéu

Feita em 15/12/2026, a pedido do Caio. **É só análise; nada foi construído.** A pasta do Kenshi no computador do Caio não estava acessível nesta sessão, então a comparação usa o funcionamento conhecido do jogo, e não os arquivos dele.

## O que o Ilhéu já tem e que veio do Kenshi
| Mecânica do Kenshi | No Ilhéu |
|---|---|
| Inventário em grade com peso | v0.7 Mochila (grade, peso deixa lento, mochilas) |
| Habilidades que sobem com o uso | `skills` (coleta, pesca, agricultura, culinária, pontaria, esquiva, defesa) |
| Força, Agilidade e Resistência por uso | v0.12 (`flags.attr`) |
| Ferimentos por parte do corpo | v0.12 (cabeça, tronco, braços, pernas; bandagem, tala) |
| Perder a luta sem morrer, virar prisioneiro | v0.12 (jaula no acampamento, 10 batidas para arrombar) |
| Base atacada por bandidos | v0.10 (aviso, defesa, roubo de até 25%) |
| Armas por qualidade | v0.8 (raridade, efeitos, lendárias) |
| Mundo sem guia, descobrir sozinho | v0.10 (segredos, pistas, seta-guia desligada) |
| Preço por cidade, caravanas | planejado na v0.15 |
| Mural de recompensas | planejado na v0.14 |

## O que falta, em ordem de quanto muda o jogo

### 1. Companheiros (o coração do Kenshi)
- Recrutar 1 ou 2 pessoas: no bar do porto, na jaula de um acampamento (libertar alguém) ou pagando conchas.
- Cada uma tem nome, rosto (o criador da v0.9 serve), atributos e habilidades que sobem com o uso, igual ao jogador.
- Ordens simples no controle (um menu radial): Seguir, Esperar aqui, Defender a base, Trabalhar (pescar, colher ou vigiar).
- Elas também se ferem, caem desmaiadas e podem ser levadas presas. Se você não as resgatar, ficam na jaula.
- Por que vale: o Caio quase não constrói, e um companheiro que cuida da base resolve isso sem ele precisar construir.
- Custo: grande. Precisa de IA de aliado, ordens, save e menus. Seria uma versão inteira.

### 2. Nocaute, carregar e recompensa
- Inimigos humanos também caem desmaiados antes de morrer. Aí você escolhe: saquear, terminar ou **carregar no ombro** (anda devagar, conta como peso).
- Chefe de bando entregue vivo ao guarda paga o dobro do mural. Morto paga metade.
- Liga com o mural da v0.14 e com a jaula da v0.12 (pôr um saqueador na sua própria jaula).
- Custo: médio. Entra fácil na v0.14.

### 3. Facções e reputação
- Três ou quatro grupos: Porto Remendo, Saqueadores da Ferrugem, o povo das Cidades do Sal e um grupo estranho (os que ouvem as antenas).
- Cada um gosta ou desgosta de você conforme o que você faz (ajudar, roubar, entregar presos). Com reputação baixa, os guardas não deixam entrar e as lojas cobram mais. Com reputação alta, você ganha descontos e companheiros.
- Brigas entre facções: patrulhas que se encontram no caminho e lutam sem você.
- Custo: médio a grande. Combina com a v0.14 e a v0.15.

### 4. Animal de carga
- Um bicho (um besouro grande do sal, por exemplo) comprado na cidade, que segue você e tem a própria grade de mochila.
- Resolve o peso na Terra Firme, que tem distâncias longas. Pode ser atacado e precisa comer.
- Custo: pequeno a médio (reaproveita a grade da v0.7 e o "seguir" do companheiro).

### 5. Mundo que anda sozinho
- Caravanas, patrulhas, bandos de carniceiros e viajantes que andam pelas estradas e se encontram.
- Eventos de estrada: alguém pedindo ajuda, uma emboscada, um ferido caído.
- Derrotar um chefe de bando muda o lugar: o acampamento fica vazio e depois vira posto de troca.
- Custo: médio. É o que faz o vazio da Terra Firme parecer vivo.

### 6. Crime e furtividade
- Furtividade (já no Backlog): cone de visão, escuro, agachar, golpe pelas costas.
- Roubar de lojas e baús da cidade quando ninguém vê. Se alguém vê, os guardas perseguem, e você paga multa ou vai preso.
- Custo: grande. Depende das facções (item 3).

### 7. Base que produz (opcional, porque o Caio quase não constrói)
- Cadeia de produção: minério vira ferro, que vira placa e depois peça. Horta com terra boa ou ruim conforme a ilhota, e poço.
- Só vale se os companheiros fizerem o trabalho (item 1). Sem eles, fica de fora.

### 8. Membros dos Antigos (pós-apocalíptico, opcional e mais sombrio)
- Um ferimento muito grave pode deixar um braço ou uma perna "perdido". Um artesão da Terra Firme troca o membro por um braço de metal dos Antigos, que deixa o membro mais forte e mais lento.
- Combina com a Terra Firme enferrujada. É mais pesado de tom; só se o Caio gostar.

## Recomendação
Manter a ordem aprovada (v0.13 Travessia antes) e encaixar assim:
- **v0.13 A Travessia:** acrescentar o **animal de carga** (item 4), porque a Terra Firme é grande.
- **v0.14 Cidades do Sal:** junto do mural, o **nocaute e carregar** (item 2) e o começo das **facções** (item 3).
- **v0.15 Comércio:** caravanas como parte do **mundo que anda sozinho** (item 5).
- **v0.16 Companheiros** (item 1): uma versão só para isso, com as ordens e a base que trabalha (item 7).
- Depois: crime e furtividade (item 6) e membros dos Antigos (item 8).
