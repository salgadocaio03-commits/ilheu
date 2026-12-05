# Testes do Ilhéu

Testes de ponta a ponta com Playwright (Python). Cada um abre `index.html#dev` num Chrome sem janela, joga um trecho, imprime o que viu e salva capturas em `tests/out/`.

## Rodar

```bash
pip install playwright
python -m playwright install chromium
python tests/t01_mundo.py
```

Para usar um Chrome já instalado: `CHROME=/caminho/do/chrome python tests/t01_mundo.py`.

Um teste passou quando a linha `errs` (ou `erros`) sai vazia (`[]`) e os valores impressos batem com o esperado. Olhe também as capturas.

## O que cada um cobre

| Teste | Cobre |
|---|---|
| `t01_mundo` | geração do mundo, cidade, ilhas novas, fps |
| `t02_cidade_pesca` | lote, telhado, projetos, mercado, distribuição de peixes, caderno, pesca em mar aberto, torneio, rotina noturna |
| `t03_inimigos_chefes` | inimigos do Recife e das Cinzas, caranguejo-rei e aparo, lava, chefes novos, desafio do boneco |
| `t04_save_npcs_controle` | save antigo, conversas de todos os NPCs, lojas, museu, barco, salvar e carregar, menu no controle |
| `t05_teclado_fps` | fluxo no teclado, troféu, totem, fps à noite |
| `t06_jangada` | jangada desde o início, dica de material, fabricar e pôr na água, save travado |
| `t07_mapa_seta_fogueiras` | seta-guia em terra, no mar e na trilha, zoom do mapa, cozinhar em cada fogo, investida |
| `t08_especiais` | golpe especial de espada, lança e clava |
| `t09_fases_bencaos` | 3 fases dos 5 chefes, escudo do Guardião, puxão do Bocarra, bênçãos com salvar e carregar |
| `t10_controle_fps` | mapa, investida e especial no controle; fps nas fases 3 |
| `t11_importar_save` | exportar, importar num navegador limpo e continuar |
