# Arquitetura e stack

**Data:** 2026-11-22  
**Estado:** aceite para o primeiro corte  
**Decisões:** [ADR-001](adr/ADR-001-app-local-quadro-em-arquivo.md), [ADR-002](adr/ADR-002-dashboard-web-local.md), [ADR-003](adr/ADR-003-sqlite-uma-transacao-por-execucao.md), [ADR-004](adr/ADR-004-camadas-testes-e-review.md), [ADR-005](adr/ADR-005-adk-java-no-processo.md), [ADR-006](adr/ADR-006-tela-angular-21.md)

## Peças

```text
pastas do projeto
        │
        ▼
coleta Java, o recorte daquele relatório, em paralelo por pasta
        │
        ▼
processamento Java (corte, sem build nem segredo)
        │
        ▼
LlmAgent, só com as regras daquele relatório
        │
        ▼
conferência Java (arquivo e linha)
        │
        ▼
domínio (achado citado)
        │
        ▼
caso de uso (varrer, cancelar)
        │
        ▼
adaptador SQLite (uma transação ao terminar)
        │
        ▼
API local (Spring Boot, 127.0.0.1)
        │
        ▼
dashboard (Angular 21, TypeScript)
```

O navegador não lê a pasta. Quem lê é o processo Java. A API só responde na própria máquina. Uma análise corre por vez. Ao abrir, a tela aparece numa janela sem barra de endereço e sem abas. O motor continua sendo o navegador, em modo aplicativo.

## Camadas do servidor

| Camada | Responsabilidade |
| --- | --- |
| Domínio | Item, identidade e a regra do relatório. Sem arquivo, sem SQL, sem HTTP |
| Aplicação | Um caso de uso por ação: criar projeto, varrer, cancelar. Organiza o passo |
| Adaptadores | Coleta, processamento e conferência em Java. Cada relatório, inclusive a auditoria, orquestra essa linha no ADK (`SequentialAgent`, `ParallelAgent`, `LlmAgent`, `InMemoryRunner`). A auditoria não chama os outros relatórios. Porta do modelo, SQLite e HTTP. O modelo devolve o achado a partir do pacote. O SQLite grava. O HTTP traduz o pedido |

O agent aplica as regras do relatório e grava o risco. O caso de uso não lê arquivo nem escreve SQL.

Os seis relatórios do bloco reusam projeto, pasta, execução e quadro. Não há pacote de utilitários soltos nem biblioteca interna separada.

## Stack

| Camada | Escolha |
| --- | --- |
| Linguagem da varredura | Java 21. Identificadores em inglês. Pacote raiz `rastro` |
| Processo local | Spring Boot 4, escuta em `127.0.0.1` |
| Runner do agent | ADK Java 1.15.0: `google-adk` e `google-adk-spring-ai`. Entram na change de execução |
| Quadro | SQLite, um arquivo por máquina. UUID, migração, chave estrangeira |
| Tela | Angular 21 (LTS), CLI 21, TypeScript 5.9. Aparência em `docs/design/` |
| Log | Arquivo ao lado do SQLite, com o id da execução |
| Teste de domínio e parser | JUnit 5, pasta fixture, sem banco |
| Teste de integração | Caso de uso, SQLite temporário, pasta fixture. Sem porta e sem navegador |
| Teste da tela | Vitest, pelo `ng test` do Angular 21. Vazio, progresso, erro, dashboard |
| Formato e conferência da tela | Prettier e ESLint, na change `fundacao`. Rodam com os testes e no pre-commit |
| Commits | Husky na `fundacao`: pre-commit com Prettier e ESLint; mensagem no Conventional Commits, em português |

Biblioteca nova só entra na change que tiver um requisito para ela. Checkstyle, SpotBugs e analisador extra do Java ficam fora do primeiro corte. Teste de ponta a ponta também. O formatador Java entra na `fundacao`, junto com Prettier, ESLint e Husky.

## O que o parser entrega

Achado: relatório do bloco, regra, risco, arquivo e linha. O caso de uso grava o item. Não há um motor de gráfico separado do quadro.

## Internet

A instalação pode baixar o JDK e as dependências do próprio Rastro. Durante a varredura, a única saída de rede é o pedido ao modelo, com o trecho já filtrado. O restante do arquivo, o caminho absoluto, a chave e o quadro ficam na máquina.

## Onde o código mora

O caderno fica em `docs/`. O código entra em `server/` e `web/`. O fluxo do agent e os pacotes estão em [05](05-plataforma-de-agents.md) e no [ADR-005](adr/ADR-005-adk-java-no-processo.md). Detalhe em [convenções](CONVENCOES-APP.md).
