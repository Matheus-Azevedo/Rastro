# ADR-006 — Tela em Angular 21

**Estado:** aceite  
**Data:** 2026-11-30

## Contexto

O [ADR-002](ADR-002-dashboard-web-local.md) fechou a tela como aplicação web local e escolheu Vite, React, TypeScript, Tailwind e shadcn/ui. Ainda não há pasta `web/`. A aparência já está nos mockups de `docs/design/`.

A tela passa a ser Angular, na linha de suporte longo. Em 30 de novembro de 2026 essa linha é a 21. A 20 saiu do suporte em 28 de novembro de 2026. A 22 está em suporte ativo, com correções regulares, e ainda não é LTS. O suporte longo da 21 segue até junho de 2027. Fonte: [versionamento do Angular](https://angular.dev/reference/releases).

## Decisão

1. A tela é Angular 21, com a CLI 21 e o TypeScript 5.9 que essa CLI exige. A 22 não entra.
2. O projeto da tela nasce com a CLI, na pasta `web/`, no builder `application`. Não é um projeto Vite à parte. React, Tailwind e shadcn/ui ficam de fora.
3. A aparência é a dos mockups em `docs/design/`. Os tokens e as regras visuais vêm desse CSS. Não entra biblioteca de componentes.
4. O teste da tela é o padrão da CLI 21: Vitest, pelo comando `ng test`, para vazio, progresso, erro e dashboard. Sem Karma e sem teste de ponta a ponta.
5. O Prettier formata a tela e o ESLint a confere. O Husky roda os dois no pre-commit. O gancho de mensagem do Husky recusa commit fora do Conventional Commits, em português. Os três entram na change `fundacao`, com a pasta `web/`. O detalhe do gancho está no [ADR-004](ADR-004-camadas-testes-e-review.md).
6. Esta decisão substitui o item 1 do ADR-002. A janela sem barra de endereço, o `127.0.0.1` e o Spring Boot entregando a tela continuam lá. A pasta `web/` entra na change que criar o código. Esta decisão não cria essa pasta.

## Consequências

- A change `fundacao` cria `web/`, instala o patch atual da linha 21, não a 22, e instala Prettier, ESLint e Husky.
- Subir de major do Angular é outra decisão, quando a 21 sair do suporte longo ou quando houver requisito.
- O desenho das telas não muda.

## Referências

- [ADR-002 — dashboard web local](ADR-002-dashboard-web-local.md)
- [03 — arquitetura e stack](../03-arquitetura-e-stack.md)
- [Telas](../design/README.md)
- [Versionamento do Angular](https://angular.dev/reference/releases)
