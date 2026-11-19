# Arquitetura e stack

**Data:** 2026-11-19  
**Estado:** aceite para o primeiro corte  
**Decisões:** [ADR-001](adr/ADR-001-app-local-quadro-em-arquivo.md), [ADR-002](adr/ADR-002-dashboard-web-local.md), [ADR-003](adr/ADR-003-sqlite-uma-transacao-por-execucao.md), [ADR-004](adr/ADR-004-camadas-testes-e-review.md)

## Peças

```text
pastas do projeto
        │
        ▼
adaptador parser ──► domínio (raio, função pura)
        │
        ▼
caso de uso (varrer, aceitar, fechar, cancelar)
        │
        ▼
adaptador SQLite (uma transação ao terminar)
        │
        ▼
API local (Spring Boot, 127.0.0.1)
        │
        ▼
dashboard (Vite, React, TypeScript)
```

O navegador não lê a pasta. Quem lê é o processo Java. A API só responde na própria máquina. Uma análise corre por vez. Ao abrir, a tela aparece numa janela sem barra de endereço e sem abas. O motor continua sendo o navegador, em modo aplicativo.

## Camadas do servidor

| Camada | Responsabilidade |
| --- | --- |
| Domínio | Item, aresta, identidade e o cálculo do raio. Sem arquivo, sem SQL, sem HTTP |
| Aplicação | Um caso de uso por ação: criar projeto, varrer, aceitar, fechar, cancelar. Organiza o passo |
| Adaptadores | Parser, SQLite e HTTP. O parser entrega coordenada. O SQLite grava. O HTTP traduz o pedido |

O parser não decide estado nem risco. O caso de uso não lê arquivo nem escreve SQL.

Cada ecossistema implementa o mesmo contrato de parser. O segundo relatório, quando existir, reusa projeto, pasta, execução e quadro. Não há pacote de utilitários soltos nem biblioteca interna separada.

## Stack

| Camada | Escolha |
| --- | --- |
| Linguagem da varredura | Java 21. Identificadores em inglês |
| Processo local | Spring Boot, escuta em `127.0.0.1` |
| Quadro | SQLite, um arquivo por máquina. UUID, migração, chave estrangeira |
| Tela | Vite, React, TypeScript, Tailwind, shadcn/ui |
| Log | Arquivo ao lado do SQLite, com o id da execução |
| Teste de domínio e parser | JUnit 5, pasta fixture, sem banco |
| Teste de integração | Caso de uso, SQLite temporário, pasta fixture. Sem porta e sem navegador |
| Teste da tela | Vitest e Testing Library. Vazio, progresso, erro, dashboard |
| Formato | Um formatador Java e outro na tela, na change que criar o código. Rodam com os testes |

Biblioteca nova só entra na change que tiver um requisito para ela. Checkstyle, SpotBugs e analisador extra ficam fora do primeiro corte. Teste de ponta a ponta também.

## O que o parser entrega

Coordenada: ecossistema, nome, versão, arquivo, linha, e a declaração direta. O domínio percorre essas declarações. O caso de uso separa a ligação que cruza pastas. Não há um motor de gráfico separado do quadro.

## Internet

A instalação pode baixar o JDK e as dependências do próprio Rastro. A varredura não consulta serviço externo e não envia arquivo, linha ou trecho.

## Onde o código mora

O caderno fica em `docs/`. O código entra em `server/` e `web/`. Detalhe em [convenções](CONVENCOES-APP.md).
