# v0.12 Corpo e treino: design

Aprovado pelo Caio em 13/12/2026 ("pode seguir para a v12"), a partir da proposta B (Corpo e treino).
Objetivo: deixar o jogo mais RPG no estilo Kenshi. O corpo sente as lutas, o personagem melhora fazendo as coisas, e perder uma luta tem consequência sem apagar o progresso.

## 1. Ferimentos por parte do corpo
Há quatro partes: cabeça (`ca`), tronco (`tr`), braços (`br`) e pernas (`pe`). Tudo fica em `flags.inj` (segundos até sarar) e `flags.injTr` (parte tratada), no save v6 de sempre.

**Quando acontecem.** Só num golpe que não foi bloqueado, de um inimigo de verdade (fome, lava e veneno no chão não ferem), e com dano final de 10 ou mais (de chefe, qualquer dano).
- Chance: `(dano-6)/40`, no máximo 50%; chefe soma 15%.
- Armadura na parte atingida reduz a chance: peça comum ×0,6, peça pesada ×0,5.
  - Cabeça: peça `cab`. Tronco e braços: peça `arm`. Pernas: peça `per` ou `pes`.
- A parte é sorteada: tronco 35, braços 25, pernas 25, cabeça 15.

**Gravidade.**
- Leve: 150 s para sarar.
- Grave: 420 s. Acontece com dano de 22 ou mais, ou meia chance num golpe de chefe.
- Ferir de novo uma parte já ferida soma o tempo, e ela vira grave.

**Efeitos.** Valem por inteiro quando grave e pela metade quando leve.
| Parte | Efeito |
|---|---|
| Braços | dano −25%; bloquear gasta 25% mais fôlego |
| Pernas | velocidade −20%; esquiva gasta 30% mais fôlego |
| Tronco | fôlego volta 30% mais devagar |
| Cabeça | bordas da tela escurecem |

**Como sarar.**
- Sem tratar, sara a 35% da velocidade; tratado, a 100%.
- **Bandagem:** além de +25 de vida, trata tronco e cabeça. Agora pode ser usada mesmo com a vida cheia, se houver ferimento.
- **Tala:** item novo, madeira 2 + fibra 2. Trata braços e pernas. A receita é aprendida no primeiro ferimento.
- **Poção:** cura o ferimento mais grave, que vai para zero.
- **Dormir:** tira 300 s de cada ferimento.

**Onde ver.**
- No HUD, ao lado dos efeitos, aparece "Perna ferida" e similares, em vermelho se grave e em amarelo se leve. A borda some quando a parte está tratada.
- No Diário, a seção "Corpo" mostra as quatro partes e os três atributos.

## 2. Atributos que sobem com o uso
Ficam em `flags.attr` (`for`, `agi`, `res`), no formato `{l,x}`.
- Nível de 1 a 30.
- Experiência para passar do nível l: `30+20*l`.
- L = nível − 1.

| Atributo | Sobe com | Efeito |
|---|---|---|
| Força | andar carregado (acima de 70% do limite de kg), ganhando `dt*0,6*carga` | +1,5 kg por L; +1% de dano com clava por L |
| Agilidade | esquivar (+1) e esquiva perfeita (+4) | +0,5% de velocidade por L; esquiva gasta 1% menos fôlego por L |
| Resistência | levar golpe (dano×0,3) ou bloquear (dano×0,1) | +2 de vida máxima e +1,5 de fôlego máximo por L |

Ao subir de nível, aparece um aviso com o ganho.

## 3. Perder a luta não é morrer
Com a vida em zero (e depois do Segundo fôlego, se você tiver essa bênção), o jogo olha quem deu o último golpe:
- **Saqueador, numa ilha com acampamento:**
  - Você acorda numa jaula perto do acampamento, com 40% da vida.
  - As armas equipadas vão para uma trouxa "Suas coisas", ao lado da fogueira do acampamento.
  - Na jaula, os inimigos te ignoram.
  - Para sair, aperte Interagir várias vezes (10 batidas) e arrombe.
  - O estado fica em `flags.cage`, então salvar e carregar mantém você preso.
- **Chefe:** você acorda na enseada da ilha, com 50% da vida e o tronco ferido (grave). O chefe volta para o covil, como hoje.
- **Outro inimigo:**
  - Você acorda onde caiu (se for terra; senão, no ponto de renascimento), com 35% da vida e um ferimento grave sorteado.
  - Cerca de 30% das pilhas da mochila, sem contar equipamento, itens de missão e lendárias, ficam numa trouxa "Suas coisas" ali.
  - Os inimigos voltam para casa, e você fica 3 s invencível.
- **Sem inimigo** (fome, veneno, lava) ou estando no barco: igual a hoje, no ponto de renascimento.
- **Morte clássica:** a nova opção "Morte clássica" (desligada por padrão) volta ao comportamento antigo em todos os casos.
- A tela "Você desmaiou" diz o que aconteceu.

## Fora do escopo
- Médico no porto.
- Ferimentos em inimigos.
- Terra Firme (v0.13).
- Comércio (v0.14).

## Código
- Arquivo novo `js/corpo.js`, carregado depois de `hd.js`.
- Ganchos pequenos nas funções que já existem:
  - `hurtPlayer`, `die`, `respawn`, `eat`, `wdmg`;
  - `gSpd`, `gRollCost`, `gRegen`, `kgMax`, `applyStats`, `startRoll`;
  - o `alive` do `updEnemy`, a linha de efeitos do HUD, `drawVignette`, `sleepAt`, `FX`;
  - o Diário (aba 2) e as opções.
- Teste: `tests/t28_corpo.py`.
