# Proposta: Visual 3 "Clareira" (aprovada; etapa 1 feita na v0.12.5, etapa 2 na v0.12.6)

Em 15/12/2026, o Caio fez um protótipo com outro estilo gráfico e gostou bastante: o artefato "Ilhéu — teste visual em pixel art", com uma clareira, uma cabana, uma caixa d'água, uma torre enferrujada e um andarilho. Ele pediu para analisar e aplicar no jogo. **Nada foi construído.** Esta proposta substitui o plano do Visual HD (pausado), se o Caio concordar.

## O que o protótipo faz diferente do jogo atual
| No protótipo | No jogo hoje |
|---|---|
| Pessoa de 16×24 pontos, com 4 direções, passo de 4 quadros, respiração parada, mochila visível nas costas, mais larga e com cabeça proporcional | Pessoa de 8×18 pontos, magra, com passo simples |
| Todas as sombras numa camada só, caídas para a direita e para baixo, com o formato do objeto (casa, torre, árvore), sem escurecer duas vezes onde se cruzam | Uma elipse preta debaixo de cada coisa |
| Luz vinda do alto à esquerda em tudo (copas, pedras, caixa d'água) | Sombreado parecido nas árvores da v0.6.5, mas sem regra única |
| Copas grandes desenhadas por cima de tudo, que **ficam transparentes quando você passa por baixo** | Árvores menores; o jogador some atrás delas |
| **Capim alto e milho que balançam com o vento e se abrem quando você passa** | Capim parado |
| Chão com 6 tons de grama, fiapos, florzinhas, tufos e trilha de terra com borda irregular | 3 tons por terreno, com borda orgânica |
| Fumaça da chaminé, poeira ao correr, pólen no ar, borboletas e luz piscando na torre | Pouca coisa no ar |
| Vinheta escura nas bordas da tela | Vinheta só com dano e vida baixa |
| Cabana com telhado de zinco, musgo e ferrugem, caixa d'água, torre de treliça, pneus e tambores | Nada disso (combina com a Terra Firme) |

O tamanho do mundo na tela é parecido (o protótipo mostra uns 320×180 pontos, o jogo uns 427×240). Por isso dá para trazer o estilo **sem mudar o mapa, as distâncias, o combate nem os saves**.

## Como aplicar: três etapas
### Etapa 1: ambiente (v0.12.5)
Não mexe nas pessoas nem na jogabilidade.
- Camada única de sombras, com formato de cada objeto (árvores, casas, pedras, baús, estações, inimigos).
- Copas maiores por cima de tudo, que ficam transparentes quando você passa por baixo.
- Capim alto que balança e abre caminho, nas ilhas verdes e no Brejo (juncos), e milho nas hortas do porto.
- Chão com mais tons, fiapos de capim, florzinhas e trilhas com borda irregular.
- Partículas: fumaça nas chaminés do porto e nas fogueiras, poeira ao correr, pólen de dia, vaga-lumes à noite e borboletas.
- Vinheta leve sempre ligada (com uma opção para desligar).
- Testes: `t23` (fps em todos os lugares) e `t24`, com 60 fps no Recife e nas Cinzas.

### Etapa 2: pessoas novas (v0.12.6)
É a maior: tudo que é pessoa vira 16×24 com o passo do protótipo.
- O jogador, os moradores do porto, os saqueadores, o Andarilho e o Desertor.
- **As 31 peças de armadura da v0.9 e as armas na mão precisam ser redesenhadas no tamanho novo.**
- O criador de personagem (pele, cabelos, barba, olhos) continua funcionando.
- O código do Visual HD (pessoa em meia grade) é apagado.

### Etapa 3: objetos de ferrugem (vai junto com a v0.13 A Travessia)
- Cabana de zinco, caixa d'água, torre de treliça, pneus e tambores viram peças da Terra Firme e dos postos da costa.

## Perguntas para o Caio
1. Pode começar pela etapa 1 (ambiente), antes da v0.13?
2. A pessoa maior (16×24) substitui o plano do Visual HD de meia grade?
3. A etapa 2 vem logo depois da etapa 1, ou só depois da Terra Firme?
