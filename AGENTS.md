# Instruções do projeto (Rastro)

Plataforma local de relatórios. Lê pastas de um projeto na máquina de quem analisa. Um relatório só entra na lista quando tiver critério e dashboard próprios.

As decisões estão em `docs/CONVENCOES-APP.md`. Este arquivo não as repete.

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
