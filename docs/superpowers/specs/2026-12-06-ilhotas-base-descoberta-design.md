# v0.10 Ilhotas, Base e Descoberta

## Por que

O Caio quer três coisas juntas, numa versão só:
- **Descoberta:** achar segredos explorando, que estava pausada desde a v0.9;
- **construção melhor:** hoje ele quase não constrói;
- **ilhotas novas pelo mar**, com tesouros e outras surpresas. É nelas que ele monta a base.

Nas palavras dele, a base é onde vai "desenvolver tecnologias, forjar itens" e "se defender de ataques de bandidos".

Para ele, o sucesso é:
- sair de jangada e achar ilhotas com coisas para descobrir;
- escolher uma delas e transformar numa base fortificada que vale a pena, com estações que abrem coisas novas;
- defender essa base de bandidos de verdade, que atacam até quando ele está longe.

## Decisões dele

- **Uma versão só**, com ilhotas, base, defesa e Descoberta.
- **Defesa A:** você luta e a base ajuda. Muros, portão, armadilhas e torres seguram os bandidos enquanto você combate. Não é um jogo de defesa de torres, e não tem moradores que lutam (os companheiros continuam no Backlog).
- **Ataques B (estilo Kenshi):** os bandidos atacam mesmo com você longe. Se a defesa for fraca, eles quebram coisas e levam parte do que está nos baús. Um sino avisa, e dá para voltar correndo para defender.
- **Descoberta, decidida no rascunho** (`2026-12-06-descoberta-rascunho.md`):
  - os objetivos ficam só para o básico e para a história;
  - lugares secretos e pessoas com mistérios, achados por acaso;
  - pistas no Diário.

## Objetivos

1. Ilhotas novas espalhadas pelo mar, algumas boas para base e outras com tesouros e segredos.
2. A base fica numa ilhota escolhida pelo jogador. Lá ele constrói estações que abrem receitas que não existem em outro lugar.
3. Os bandidos atacam a base de tempos em tempos, com você lá ou não, e a defesa construída decide o resultado.
4. A Descoberta traz uns 7 lugares secretos, 3 mistérios de pessoas e a seção **Pistas** no Diário.
5. Tudo funciona no controle, e saves antigos ganham as ilhotas sem perder nada.

## Fora desta versão

- **Moradores ou companheiros que lutam:** Backlog.
- **Defesa de torres em que a base se defende sozinha.** Com você longe, o resultado é calculado, e não simulado bloco a bloco.
- **Visual HD:** pausado. **Furtividade:** Backlog.
- **Reduzir a vida dos chefes:** proibido.

## Anti-objetivos (o que faria a versão fracassar, mesmo funcionando)

- O jogador ficar preso por não construir. A história, a jangada, as ilhas e os chefes nunca dependem da base.
- Ataques que parecem injustos: perder tudo, ou perder sem aviso e sem chance de reaver.
- Ilhotas que mexem nas ilhas de hoje ou quebram saves.
- A base virar obrigação diária chata, como consertar muro todo dia.

## Abordagens consideradas

**Tamanho da entrega:**
- duas versões, primeiro Ilhotas e Base e depois a Descoberta;
- **uma versão só (escolhida pelo Caio).**

**Defesa:**
- **A. Você luta e a base ajuda (escolhida pelo Caio);**
- B. estratégia de defesa de torres;
- C. moradores que lutam.

**Ataques com você longe:**
- A. só atacam com você lá;
- **B. atacam e podem roubar (escolhida pelo Caio);**
- C. só fazem cerco e esperam você voltar.

## Como vai ser construído (as decisões abaixo são do Claude, e o Caio pode corrigir)

### Ilhotas
- **São 10 ilhotas**, criadas depois do mapa de hoje, com um sorteio próprio a partir da semente do save.
  - Ficam só em mar fundo, longe das ilhas que já existem, e nunca mudam o mapa de hoje. Um save antigo ganha as mesmas ilhotas que um jogo novo com a mesma semente.
  - Se a jangada estiver parada onde nasce uma ilhota, ela vai para a água mais próxima.
- **4 ilhotas de base** (cerca de 22×16 casas, chão plano de grama e areia, com árvores e pedras para tirar material):
  - uma fica a um pulo de jangada da Ilha do Naufrágio;
  - as outras ficam perto do Porto Remendo, do Recife e das Cinzas.
- **6 ilhotas de tesouro** (menores):
  - destroços de barco com baú;
  - ruína do Povo da Maré;
  - ilhota dos pássaros, com ovos e material raro;
  - gruta com cristais;
  - a "ilhota sem nome" do rascunho, que é um dos lugares secretos;
  - a cabana de um eremita, que é um dos mistérios.
- Cada ilhota tem nome. O nome aparece na tela quando você chega e fica marcado no mapa depois de visitada, usando o "explorado" de hoje.
- Os tesouros usam o saque sorteado da v0.8/v0.9 (armas e peças) e os materiais raros por ilha.

### Bandeira e base
- **Bandeira de base:** receita conhecida desde o começo, barata (madeira e fibra).
  - Fincada numa ilhota de base, aquela ilhota vira **a sua base**. Só uma por vez.
  - Fincar em outra muda a base. O que estava na antiga fica lá, mas sai da defesa.
- **O que só se constrói na ilhota da base:**
  - estações;
  - defesas (muros, portão, torres, armadilhas de defesa);
  - cama, baús e móveis.
- **O que vai em qualquer lugar** (coisas de viagem): fogueira, acampamento, armadilha de pesca, covo, jangada.
- **O lote do porto continua.** É a sua casa na cidade, segura e sem ataques, e os móveis continuam valendo para o conforto.
- **O que já está construído em outro lugar continua onde está e funcionando,** inclusive a cama que é o seu lar e os baús. Só não dá para pôr coisa nova de base fora da ilhota.
- O aviso de hoje, "Construa uma cama perto da fogueira", passa a falar da bandeira numa ilhota.

### Tecnologias (estações da base)
Cada estação só pode ser construída na base. Ela abre receitas que só se fabricam perto dela, até 5 casas de distância, usando os baús por perto como na v0.7.
- **Forja da base:**
  - afiar armas e fortalecer lendárias sem ir à Rute;
  - fabricar as peças de metal (ferro, osso, basalto) da v0.9 depois de aprendê-las com a Rute;
  - 2 receitas exclusivas: **Lingote reforçado** (material) e **Rebite de basalto** (para consertar e para muros de pedra).
- **Bancada de couro:** as peças de couro e de pele de arraia da v0.9, as mochilas, e 2 exclusivas, **Bandoleira** (mochila média mais leve) e **Botas de marujo**.
- **Mesa de estudo:** aqui se "desenvolve tecnologia".
  - Você leva materiais e anotações achadas na Descoberta e estuda.
  - Cada estudo leva um tempo de jogo (de meio dia a um dia) e abre uma receita de defesa ou melhoria. Por exemplo: muro de pedra, torre com besta, estacas melhores, sino de alerta mais forte, baú trancado (protege de roubo) e jangada com vela (mais rápida).
- **Estaleiro** (simples): melhora a jangada (vela, casco reforçado). Combina com o mar maior.
- Nada essencial fica preso na base. O porto continua vendendo e ensinando o básico, e as receitas exclusivas são extras.

### Defesa (você luta, a base ajuda)
- **Muro de madeira** e **muro de pedra**. Têm vida, travam a passagem dos bandidos, e os bandidos batem neles.
- **Portão:** abre para você e é um muro para os bandidos.
- **Estacas:** dano em quem passa. **Rede:** prende o bandido por alguns segundos.
- **Torre com besta:** atira sozinha nos bandidos por perto, sem morador. Tem munição de flechas, que você coloca no baú da torre.
- **Sino de alerta:** avisa de mais longe e dá mais tempo para voltar.
- **Consertar:** perto do que está danificado, aparece "Consertar" (madeira ou pedra). Uma noite de sono na base conserta um pouco de tudo, para não virar obrigação.
- **Força da defesa:** a soma dos muros, das torres e das armadilhas vira um número, que aparece num quadro perto da bandeira.

### Ataques
- **Quando:** começam 3 dias depois de fincar a bandeira e acontecem de 3 a 5 dias depois, em hora sorteada. O sistema de invasões de hoje (`checkRaid`, cama, a cada 3 dias) passa a valer para a ilhota da base. A opção **Opções → Invasões** continua desligando tudo.
- **Força do ataque:** cresce com os dias e com os chefes vencidos, com saqueadores, arqueiros e, mais tarde, o chefe dos saqueadores.
- **O aviso:**
  - quando um barco sai em direção à sua ilha, aparece **"Barcos à vista na sua ilha!"** com o sino;
  - você tem um tempo para voltar, cerca de 2 horas do jogo, ou 4 com o sino melhorado;
  - o tempo aparece no HUD.
- **Com você lá:** a luta acontece de verdade. Os bandidos desembarcam, quebram muros e portão, e as torres e armadilhas agem.
- **Com você longe:**
  - quando o tempo acaba, o jogo calcula o resultado pela força da defesa contra a força do ataque, com um pouco de sorte;
  - **se a defesa vence:** "Sua base resistiu!" Alguns muros ficam danificados, e você ganha a trouxa que os bandidos deixaram;
  - **se a defesa perde:** os bandidos quebram algumas defesas e **levam até 25% do que está nos baús da base**.
- **Nunca roubam:** o que você está vestindo ou segurando, lendárias, itens de missão, o que está em baú trancado, e nada do lote do porto nem do Baú do cais.
- **Dá para reaver:** o que foi roubado vai para uma **trouxa de saqueador num acampamento conhecido.** O Diário anota onde, e a trouxa fica lá até você buscar.
- **Chegando durante o aviso:** se você chega na ilhota antes do tempo acabar, o barco desembarca logo depois (cerca de 20 segundos), e a luta é de verdade. Se você está dormindo na base, acorda com o sino. *(Decisão do Claude.)*
- **Sem bandeira, sem ataque:** as invasões de hoje perto de uma cama fora da ilhota deixam de acontecer. Só a base é atacada. *(Decisão do Claude.)*
- **Mensagem ao voltar:** um resumo do que aconteceu (o que quebrou, o que foi levado e para onde).

### Descoberta
- **Lugares secretos (7):** sem marca no mapa até serem achados.
  - Gruta atrás das pedras (Naufrágio).
  - Ruína do Povo da Maré (Brejo).
  - Ossário fundo (Ossos).
  - Casco afundado (Recife).
  - Forja abandonada (Cinzas).
  - Ilhota sem nome.
  - Um lugar no Porto Remendo (o porão do farol).
- Ao achar um lugar, a tela pausa num **momento de contemplação** (como no mirante), e o lugar entra no mapa.
- **Recompensas:** um prêmio único (arma ou peça com nome, ou material raro), uma **anotação de estudo** para a Mesa de estudo e um pedaço de lore.
- **Três mistérios de pessoas:**
  - **O Andarilho:** aparece em lugares diferentes de tempos em tempos e conta pedaços da história do mar.
  - **O Desertor:** um saqueador escondido numa ilhota, que pode virar aliado (ele vende peças do conjunto Saqueador e dá pistas dos acampamentos).
  - **"Quem era o Ferreiro":** pistas espalhadas pela forja abandonada e pelo porão do farol. O final revela a história do chefe da Ilha das Cinzas.
- **Pistas no Diário:**
  - uma seção nova, **Pistas**, escrita pelo personagem;
  - as pistas vêm de boatos da taverna, de bilhetes, de conversas e dos próprios lugares;
  - cada pista diz a região, nunca o ponto exato, e fica riscada quando é resolvida;
  - a seta-guia nunca aponta para segredos.
- **Os objetivos de hoje ficam como estão,** só para o básico e para a história. O "Objetivo X de 28" do HUD não conta os segredos.

### Save
- O save continua `v:6`.
- Coisas novas guardadas:
  - em `flags`: ilhota da base, ataques (próximo, aviso, resumo), lugares achados, pistas, estudos feitos e andamento dos mistérios;
  - nos dados de cada construção (`FX`): a vida dos muros e da torre e a munição.
- As ilhotas não vão para o save, porque nascem da semente. Os baús de tesouro abertos usam o `opened` de hoje.

### Testes
- Testes Playwright novos para:
  - ilhotas (as mesmas para a mesma semente, sem tocar nas ilhas de hoje);
  - bandeira, e construir só na base;
  - estações e receitas exclusivas;
  - estudo;
  - defesas (muro bloqueia, torre atira, estacas e rede);
  - ataque com você lá, e com você longe (vence, perde, rouba no máximo 25%, nunca rouba o protegido, trouxa para reaver);
  - lugares secretos, pistas no Diário, os 3 mistérios;
  - save antigo.
- Suíte t01–t19 sem erros, e 60 fps num ataque com 10 bandidos, 3 torres e muros, no porto cheio e nas Cinzas.

## O que fica com quem constrói
- Os números exatos: vida dos muros, dano da torre, força dos ataques, tempo dos estudos e custos.
- A posição e o formato de cada ilhota, os nomes e os textos.
- O conteúdo exato de cada tesouro e de cada recompensa de segredo.

## Restrições do projeto
- Nada importante depende de construir.
- Nenhum `let`/`const` repetido entre arquivos, e uma versão só de cada função (`checkRaid` e `canPlace` são refeitas no lugar).
- Arte feita em código, no estilo escuro e natural, sem tema medieval.
- Trocar `?v=` e `VERSION` para v0.10.
