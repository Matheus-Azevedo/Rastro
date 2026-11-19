# Convenções da app

**Data:** 2026-11-19  
**Estado:** aceite

Decisões já tomadas. Não reinventar no meio de uma tarefa. Mudança de fundo atualiza este arquivo e, se alterar stack ou canal, um ADR em `docs/adr/`.

Fonte de produto: [visão](01-visao-e-escopo.md), [requisitos](02-requisitos.md), [arquitetura](03-arquitetura-e-stack.md).

## Repositório

- Este repositório é o projeto Rastro e está privado.
- `docs/` é o caderno de produto. Spec de comportamento fica no OpenSpec, não espalhada em comentário de código.
- O código da app, quando existir, fica em `server/` (Java) e `web/` (tela).
- Nunca commitar `.env`, `.env.local`, o arquivo SQLite do quadro, nem a pasta do projeto analisado.
- Commit em `main` é permitido. Push só se for pedido.
- Mensagens em português, Conventional Commits (`feat`, `fix`, `docs`, `chore`, `test`, `refactor`).

## Stack

- Java 21, Spring Boot em `127.0.0.1`, SQLite, JUnit 5.
- Vite, React, TypeScript, Tailwind, shadcn/ui, Vitest.
- Não instalar biblioteca por se.

## Specs

Formato decidido em 2026-11-19, no mesmo desenho da Justiça. Uma change por vez.

Pasta da change: `openspec/changes/<nome>/`

- `proposal.md` — o que entra e o que fica de fora.
- `design.md` — como, com pasta e módulo.
- `specs/<capacidade>/spec.md` — um requisito por comportamento, com SHALL e cenário WHEN/THEN. Frase que não vira teste ainda está ambígua.
- `tasks.md` — passos em ordem. Cada tarefa cita o requisito que cobre.
- `code-spec.md` — antes de implementar. Modelo em [TEMPLATE-CODE-SPEC.md](TEMPLATE-CODE-SPEC.md). Sem caminho lido no repositório, o campo fica `TBD` e a implementação não começa.

Ao arquivar, a spec viva vai para `openspec/specs/<capacidade>/spec.md`. A change arquivada fica como histórico.

O GitHub acompanha com uma issue por change, no repositório privado `Matheus-Azevedo/Rastro`. A issue não substitui o cenário. O checklist da issue é o `tasks.md`.

O comando é `/opsx-issues` (`.cursor/commands/opsx-issues.md`, skill `opsx-issues`). A fonte é o `tasks.md`. A ponte fica na primeira linha: `<!-- github-issue: Matheus-Azevedo/Rastro#N -->`.

| Comando | Efeito na issue |
| --- | --- |
| `/opsx-propose` | cria ou atualiza, depois de gravar `tasks.md` |
| `/opsx-apply` | atualiza ao pausar ou terminar |
| `/opsx-update` | atualiza se `tasks.md` mudou |
| `/opsx-archive` | atualiza e fecha, antes de mover a pasta |
| `/opsx-issues pull` | traz `[x]` da issue para o `tasks.md`, sem desmarcar |
| `/opsx-fluxo` | ao propor e a cada anotação, envia `docs/` e `openspec/` |

Falha do `gh` não bloqueia o comando. Trabalho sem change (caderno, decisão) não vira spec e não passa por `/opsx-issues`. Pode ter issue avulsa, aberta à mão.

## Código

- Servidor em três camadas: domínio, aplicação, adaptadores. Detalhe no [ADR-004](adr/ADR-004-camadas-testes-e-review.md).
- O domínio não lê arquivo, não grava SQL e não atende HTTP.
- Um caso de uso por ação: criar projeto, varrer, aceitar, fechar, cancelar.
- O parser só extrai coordenada. Não decide estado nem risco.
- Cada ecossistema implementa o mesmo contrato de parser. Sem pacote de utilitários soltos.
- Identificadores de código em inglês. Texto da tela, docs e commits em português.
- Mudança em código da app inclui teste.

## Testes

- Domínio e parser: JUnit 5, pasta fixture, sem banco.
- Integração: o caso de uso com SQLite temporário e pasta fixture. Sem porta e sem navegador.
- Tela: Vitest e Testing Library. Vazio, progresso, erro, dashboard.
- Cada cenário WHEN/THEN da spec tem um teste nomeado no `code-spec.md`. Sem percentual mínimo de cobertura.
- Sem teste de ponta a ponta no primeiro corte.

## Review e fluxo

- O fluxo de uma change é `/opsx-fluxo` (`.cursor/commands/opsx-fluxo.md`).
- `/opsx-code-spec` grava o `code-spec.md` depois do propose e antes do apply.
- `/opsx-review` lê a change e não edita. A tabela usa ✅ Completo, ⚠️ Parcial, ❌ Incompleto. A linha do Chrome fica ⏸️ até a palavra `testar`.
- `❌` na documentação impede `testar`. A palavra `prosseguir` commita o código e arquiva. O push do código não faz parte do fluxo.
- Documentação (`docs/`, `openspec/`, `alteracoes.md`) é commitada e enviada ao GitHub quando é escrita. Mudança durante a construção entra em `alteracoes.md`, no `docs/` se a decisão mudou, e num comentário na issue.
- `/opsx-archive` espera o review, a menos que a pessoa dispense.

## Log e banco

- Log ao lado do SQLite, com o id da execução, sem conteúdo do arquivo analisado, fora do git. [RNF-008](02-requisitos.md).
- Uma transação por execução terminada. Uma análise por vez. Migração em ordem. [ADR-003](adr/ADR-003-sqlite-uma-transacao-por-execucao.md).

## Formato

- Um formatador Java e outro na tela entram na change que criar `server/` e `web/`. Rodam com os testes.
- Checkstyle, SpotBugs e analisador extra ficam fora do primeiro corte.

## Interface

- Copy em português. Sem código de requisito na tela.
- Ao abrir, a tela entra numa janela só do Rastro, sem barra de endereço e sem abas. Por baixo é o navegador deste computador, em modo aplicativo ([ADR-002](adr/ADR-002-dashboard-web-local.md)). Uma janela estreita empilha os blocos. O celular não é um lugar de uso: o processo só escuta em `127.0.0.1`.
- Ação (gravar, varrer, aceitar, fechar): aviso breve e botão em progresso. O indicador substitui o texto e não muda o tamanho do botão.
- Botão primário para a ação principal. Outline para voltar e fechar diálogo. Destrutivo só para retirar pasta e cancelar análise (ações que descartam algo).
- Um único sistema de aviso na tela. O aviso tem faixa própria no rodapé e não cobre conteúdo.
- Quem lê pode não ser da área. Termo técnico ganha tooltip, e toda tela abre com uma frase que diz o que ela mostra.
- O botão que leva o item ao estado fechado se chama "Marcar como resolvido". "Fechar" fica só para fechar janela ou gaveta.
- Em ligação entre pastas, a tela diz "versão usada" e "versão atual", nunca "declara" e "publica".
- Texto base de 20px. Rótulo, legenda e eixo ficam em 18px ou mais. A página usa a largura da janela.
- Gráficos do mesmo bloco têm a mesma altura. Eixos e unidades sempre rotulados. A letra do gráfico fica no tamanho do resto da tela.
- Na gaveta do item, aceitar, marcar como resolvido e ver o grafo têm a mesma largura.
- Os mockups em [design/](design/README.md) são a referência visual.
