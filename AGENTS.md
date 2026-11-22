# Instruções do projeto (Rastro)

Plataforma local de relatórios. Lê pastas de um projeto na máquina de quem analisa. O primeiro bloco é a revisão de código: sete relatórios na lista, e só a auditoria conjunta executa. Desenvolvimento seguro, banco de dados e acessibilidade também aparecem na lista, e nenhum relatório desses blocos executa. Cada relatório tem o próprio modelo. A chave fica na tela Modelos. Detalhe em `docs/06-relatorios-revisao-de-codigo.md`, `docs/07-relatorios-desenvolvimento-seguro.md`, `docs/08-relatorios-banco-de-dados.md` e `docs/09-relatorios-acessibilidade.md`.

As decisões estão em `docs/CONVENCOES-APP.md` e nos ADR em `docs/adr/`. O runner do agent é o ADK Java no processo Spring Boot ([ADR-005](docs/adr/ADR-005-adk-java-no-processo.md)). Este arquivo não as repete.

## Antes de agir

1. Ler `docs/CONVENCOES-APP.md`.
2. Ler os ADR em `docs/adr/` e o documento do assunto em `docs/`.
3. Se o pedido contradizer esses arquivos, parar e perguntar.

## Como trabalhar

- Sem change ativa em `openspec/changes/`, não implementar comportamento de produto.
- Formato da change, `code-spec.md` e issue no GitHub: secção Specs de `docs/CONVENCOES-APP.md`.
- Comandos: `/opsx-propose`, `/opsx-explore`, `/opsx-apply`, `/opsx-update`, `/opsx-sync`, `/opsx-archive`, `/opsx-issues`, `/opsx-code-spec`, `/opsx-review`, `/opsx-fluxo`.
- Uma change completa segue `/opsx-fluxo`. Propose, apply, update e archive já chamam `/opsx-issues`. Não criar issue por outro caminho.
- `testar` abre o Chrome DevTools. `prosseguir` commita o código e arquiva. Outra frase não autoriza esses passos.
- Ainda não há `server/` nem `web/`.
