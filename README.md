# Rastro

Plataforma local de relatórios. A pessoa cria um projeto, aponta pastas que já estão na máquina e escolhe o relatório. Cada relatório tem a própria leitura, o próprio progresso e o próprio dashboard. O quadro fica na máquina de quem analisa.

O código analisado fica na máquina de quem roda a varredura. O dashboard abre numa janela só do Rastro, em `127.0.0.1`, sem barra de endereço e sem abas.

Este repositório está privado. O caderno de produto fica em [`docs/`](docs/README.md). Quem for implementar com IA começa por [`AGENTS.md`](AGENTS.md). O código da aplicação entra depois.

## Documentos

| Documento | Conteúdo |
| --- | --- |
| [Visão e escopo](docs/01-visao-e-escopo.md) | O que o Rastro é e o que fica fora do primeiro corte |
| [Requisitos](docs/02-requisitos.md) | O que a primeira versão faz |
| [Arquitetura e stack](docs/03-arquitetura-e-stack.md) | Como as partes se ligam e com o quê são feitas |
| [Quadro e dashboard](docs/04-modelo-do-quadro-e-dashboard.md) | Itens, estados e o que a tela mostra |
| [Plataforma de agents](docs/05-plataforma-de-agents.md) | Capacidades, o que sai da máquina, LLM, ADK e ferramentas |
| [Revisão de código](docs/06-relatorios-revisao-de-codigo.md) | Os sete relatórios: leitura da saúde e regras da correção futura |
| [Desenvolvimento seguro](docs/07-relatorios-desenvolvimento-seguro.md) | Sete relatórios listados, com leitura e regras da correção; nenhum executa |
| [Banco de dados](docs/08-relatorios-banco-de-dados.md) | Oito relatórios listados, com leitura e regras da correção; nenhum executa |
| [Acessibilidade](docs/09-relatorios-acessibilidade.md) | Sete relatórios listados, com leitura e regras da correção; nenhum executa |
| [Convenções](docs/CONVENCOES-APP.md) | Regras já tomadas para quando o código começar |
| [ADR-001](docs/adr/ADR-001-app-local-quadro-em-arquivo.md) | App na máquina e quadro em arquivo |
| [ADR-002](docs/adr/ADR-002-dashboard-web-local.md) | Dashboard web servido pelo Java |
| [ADR-003](docs/adr/ADR-003-sqlite-uma-transacao-por-execucao.md) | Uma transação por execução e migração do SQLite |
| [ADR-004](docs/adr/ADR-004-camadas-testes-e-review.md) | Camadas, testes e review |
| [ADR-005](docs/adr/ADR-005-adk-java-no-processo.md) | ADK Java no processo Spring Boot: runner, ferramentas e pacotes |
| [ADR-006](docs/adr/ADR-006-tela-angular-21.md) | Tela em Angular 21, a linha de suporte longo |
