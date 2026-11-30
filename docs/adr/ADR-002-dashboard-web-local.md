# ADR-002 — Dashboard web servido na própria máquina

**Estado:** aceite  
**Data:** 2026-11-19

## Contexto

O quadro precisa de uma tela interativa: lista, filtros e comparação entre varreduras. A varredura é Java. A tela precisa abrir com o app, sem um site público.

## Decisão

1. A interface é uma aplicação web. A stack da tela é Angular 21, a linha de suporte longo ([ADR-006](ADR-006-tela-angular-21.md)). O item original, Vite e React, fica substituído.
2. O Spring Boot entrega a tela e a API, ambas em `127.0.0.1`.
3. Ao abrir o Rastro, o processo sobe e mostra a tela numa janela só dele, sem barra de endereço e sem abas. O motor é o navegador já instalado nesta máquina, em modo aplicativo, na origem `127.0.0.1`.
4. Os gráficos leem o quadro. Não há um segundo armazenamento para a tela.

## Consequências

- Um comando abre o processo e a janela. A pessoa vê o Rastro, não um site numa aba.
- O modo aplicativo é o do Chromium (Edge ou Chrome), com a janela `--app`. Firefox não oferece essa janela. JavaFX continua fora: a janela sem moldura não é tela nativa. Uma tela nativa, se um dia for necessária, pede outro ADR.
- A tela não acessa o disco do projeto analisado. Quem lê a pasta é o processo Java.

## Referências

- [ADR-001](ADR-001-app-local-quadro-em-arquivo.md)
- [ADR-006 — tela em Angular 21](ADR-006-tela-angular-21.md)
- [04 — modelo do quadro e dashboard](../04-modelo-do-quadro-e-dashboard.md)
