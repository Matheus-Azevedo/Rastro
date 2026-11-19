# ADR-004 — Camadas, testes e review

**Estado:** aceite  
**Data:** 2026-11-19

## Contexto

O raio e o quadro precisam continuar testáveis sem navegador e sem a pasta real do usuário. A change de código precisa ser conferida contra o cenário antes de arquivar.

## Decisão

1. O servidor separa domínio, aplicação e adaptadores. O domínio não lê arquivo, não grava SQL e não atende HTTP. O parser só extrai coordenada. Um caso de uso por ação da pessoa.
2. Identificadores de código em inglês. Texto da tela, docs e commits em português.
3. Teste de domínio e de parser: JUnit, pasta fixture, sem banco. Teste de integração: o caso de uso com SQLite temporário e pasta fixture, sem porta e sem navegador. Teste da tela: Vitest, para vazio, progresso, erro e dashboard. Sem teste de ponta a ponta no primeiro corte.
4. Cada cenário WHEN/THEN da spec vira um teste nomeado no `code-spec.md`. Não há percentual mínimo de cobertura. Cenário sem teste não passa no review.
5. Depois do apply, uma passagem de review lê a change e não edita código. Confere cenário, teste, camada e biblioteca nova. O archive espera essa passagem, a menos que a pessoa dispense. O comando dessa passagem entra antes da primeira change de código.
6. Um formatador Java e outro na tela entram na change que criar o código e rodam com os testes. Checkstyle, SpotBugs e analisador extra ficam fora do primeiro corte.
7. Cada ecossistema implementa o mesmo contrato de parser. Não há pacote de utilitários soltos.

## Consequências

- A primeira change de código inclui o comando de review e os formatadores.
- Biblioteca nova sem requisito na change não entra.

## Referências

- [03 — arquitetura e stack](../03-arquitetura-e-stack.md)
- [CONVENCOES-APP.md](../CONVENCOES-APP.md)
