# ADR-004 — Camadas, testes e review

**Estado:** aceite  
**Data:** 2026-11-19

## Contexto

O quadro e a regra do relatório precisam continuar testáveis sem navegador e sem a pasta real do usuário. A change de código precisa ser conferida contra o cenário antes de arquivar.

## Decisão

1. O servidor separa domínio, aplicação e adaptadores. O domínio não lê arquivo, não grava SQL e não atende HTTP. O agent entrega o achado já citado. Um caso de uso por ação da pessoa.
2. Identificadores de código em inglês. Texto da tela, docs e commits em português.
3. Teste de domínio e de parser: JUnit, pasta fixture, sem banco. Teste de integração: o caso de uso com SQLite temporário e pasta fixture, sem porta e sem navegador. Teste da tela: Vitest, pelo `ng test` do Angular 21, para vazio, progresso, erro e dashboard. Sem teste de ponta a ponta no primeiro corte.
4. Cada cenário WHEN/THEN da spec vira um teste nomeado no `code-spec.md`. Não há percentual mínimo de cobertura. Cenário sem teste não passa no review.
5. Depois do apply, `/opsx-review` lê a change e não edita código. Confere cenário, teste, camada e biblioteca nova. O archive espera essa passagem, a menos que a pessoa dispense. O fluxo inteiro é `/opsx-fluxo`.
6. O formatador Java e o da tela entram na change `fundacao`, junto com `server/` e `web/`, e rodam com os testes. O da tela é o Prettier. O ESLint confere a tela. O Husky instala o pre-commit, que roda Prettier e ESLint, e o gancho da mensagem, que recusa commit fora do Conventional Commits, em português. Checkstyle, SpotBugs e analisador extra do Java ficam fora do primeiro corte.
7. Os relatórios do bloco reusam o mesmo quadro. Não há pacote de utilitários soltos.

## Consequências

- A change `fundacao` inclui o comando de review, o formatador Java, o Prettier, o ESLint e o Husky.
- Biblioteca nova sem requisito na change não entra.

## Referências

- [03 — arquitetura e stack](../03-arquitetura-e-stack.md)
- [CONVENCOES-APP.md](../CONVENCOES-APP.md)
