# Proposta: Terra Firme (aguardando aprovação do Caio)

Apresentada em 15/12/2026. **Ainda não aprovada; nada foi construído.** O tema foi decidido antes (opção 2, "misturar"): deserto pós-apocalíptico no estilo Kenshi na Terra Firme, e clima Tolkien nas ilhas. Referência visual: antenas parabólicas laranja enferrujadas, enormes, numa planície de sal branca, sob um céu azul fundo, com um caminhão e uma guarita pequenos.

Divisão em versões:
- **v0.13 A Travessia:** barco, mapa grande, planície de sal e antenas.
- **v0.14 Cidades do Sal:** cidade, vilas, estradas e mural de recompensas.
- **v0.15 Comércio:** preço por cidade e caravanas.

## v0.13 A Travessia
1. **Chegada: o barco que canta.**
   - Depois do chefe que libera a travessia, o rádio dos destroços chia mais forte e o Abel, do farol, reconhece "o canto do barco de pedra".
   - Missão de 3 passos: achar o casco, levar materiais que já existem e achar uma "pedra que canta" numa ruína. Nada depende de construir base.
   - A cena do barco na névoa cobre o carregamento.
   - Na chegada há um posto pequeno na costa (fogueira, cama, um morador). O barco vai e volta sempre.
2. **Mapa próprio.**
   - Cerca de 2000×1400 blocos, umas 10 vezes a área atual, uns 7 min para atravessar de lado a lado e 9 na diagonal. O tamanho é ajustado depois de medir.
   - Regiões: Planície de Sal (centro, com a fileira de antenas), Dunas de Ferrugem (areia laranja, cascos de máquinas) e Costa Cinza (chegada, mais calma).
   - As estruturas gigantes aparecem no mapa assim que são vistas.
3. **Exploração.**
   - Orelhas (8 a 12 antenas) com escada. Subir abre uma cena pintada de lado (a imagem de referência) e revela os lugares em volta no mapa.
   - No vazio: caminhões abandonados, guaritas com bilhetes (o que os Antigos "ouviam", a sombra), brilhos para desenterrar, poços, um viajante sozinho.
   - Calor leve: no sal ao meio-dia, a fome cai mais rápido sem chapéu, e a sombra das estruturas alivia.
4. **Perigo.**
   - Rastejadores do sal, carniceiros (seguem feridos) e saqueadores da ferrugem (com acampamento e jaula da v0.12).
   - Um chefe novo de 3 fases sob o sal, perto da maior antena.
   - Aço dos Antigos para armas e peças de nível 5. A dificuldade sobe da costa para o centro.
5. **Técnica.**
   - `W`/`H` deixam de ser `const` e passam a ser trocáveis por região. Trocar de região funciona como salvar e carregar: móveis, baús e explorado ficam guardados por região.
   - O explorado da Terra Firme é compactado em blocos (o save tem limite de ~5 MB no navegador).
   - Saves antigos continuam funcionando.
   - Primeiro passo: um protótipo de mapa grande vazio para medir fps e tempo de carga.
   - Testes: travessia de ida e volta, `t23` também na Terra Firme, e a bateria inteira.

## v0.14 Cidades do Sal (resumo)
- Cidade grande sob uma antena caída.
- Duas vilas.
- Estradas com marcos.
- Mural de recompensas (chefes de bando com nome e lugar).

## Respostas do Caio (15/12/2026)
1. **Liberar depois do 3º chefe (Vigia).** O rádio dos destroços começa a chiar mais forte depois dessa vitória.
2. **O calor fica.**

A proposta ainda espera a aprovação para construir. Antes disso, o Caio pediu a análise das mecânicas do Kenshi: `2026-12-15-kenshi-mecanicas.md`.
