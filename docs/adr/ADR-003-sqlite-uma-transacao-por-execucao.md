# ADR-003 — SQLite, uma transação por execução

**Estado:** aceite  
**Data:** 2026-11-19

## Contexto

O quadro vive num arquivo SQLite nesta máquina ([ADR-001](ADR-001-app-local-quadro-em-arquivo.md)). Uma execução lê várias pastas. Cancelar, cair no meio ou clicar de novo não pode deixar item pela metade nem duplicar identidade.

## Decisão

1. Um arquivo SQLite por máquina, com todos os projetos.
2. Cada linha tem UUID gerado na máquina. A identidade de negócio do item é única à parte: pasta + relatório do bloco + arquivo + linha.
3. A execução que termina grava os itens numa transação. Cancelamento e queda não gravam essa execução.
4. Varrer de novo cria outra execução e atualiza o item existente pela identidade. O risco novo fica registrado.
5. O processo executa uma análise por vez. O segundo início é recusado.
6. O arquivo guarda a versão do esquema. Ao abrir, aplica migrações em ordem. Migração que já rodou não se edita. Chave estrangeira fica ligada. O instante fica em UTC.

## Consequências

- O histórico de uma pasta retirada continua nas execuções antigas.
- Dois projetos com o mesmo caminho não compartilham item.
- Trocar o esquema pede migração nova, não edição da antiga.

## Referências

- [02 — requisitos](../02-requisitos.md) (RF-007, RF-008, RNF-006, RNF-007, RNF-009)
- [04 — modelo do quadro](../04-modelo-do-quadro-e-dashboard.md)
