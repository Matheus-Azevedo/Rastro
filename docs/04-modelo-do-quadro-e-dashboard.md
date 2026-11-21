# Modelo do quadro e dashboard

**Data:** 2026-11-19  
**Estado:** primeiro corte

O quadro é um arquivo SQLite na máquina. Não vai para o git. Há um arquivo por máquina, com todos os projetos.

Cada linha tem um UUID. A identidade de negócio do item é outra coluna única: pasta + relatório do bloco + arquivo + linha.

## Projeto

| Campo | Notas |
| --- | --- |
| id | UUID |
| nome | Único nesta máquina |
| criado em | UTC |

O projeto só existe com pelo menos uma pasta.

## Pasta

| Campo | Notas |
| --- | --- |
| id | UUID |
| projeto | Projeto dono |
| caminho | Caminho absoluto na máquina |
| ativa | Sai das próximas execuções quando retirada. O histórico permanece |

O mesmo caminho pode existir em outro projeto.

## Execução

| Campo | Notas |
| --- | --- |
| id | UUID. Também vai em cada linha de log dessa execução |
| projeto | Projeto varrido |
| relatório | No primeiro bloco, `auditoria-conjunta` |
| instante | UTC, quando terminou |
| estado | `terminada`. Execução cancelada ou interrompida não é gravada |

Uma execução terminada grava os itens numa transação.

## Item

| Campo | Notas |
| --- | --- |
| id | UUID |
| identidade | Pasta + relatório do bloco + arquivo + linha |
| relatório do bloco | Um dos seis: teste de integração, nunca confie no cliente, race condition, idempotência, separação de responsabilidades, padrão de código |
| regra | A regra que quebrou, em uma frase |
| risco | `alto`, `medio` ou `baixo`. Pode mudar sem criar outro item |
| arquivo | Caminho relativo à pasta |
| linha | Vazia só quando o arquivo inteiro não pôde ser lido |
| motivo | Preenchido no item de falha de leitura |

"Não verificado" fica na execução, com o motivo. Não é item.

## Risco

- **Alto.** A regra quebrada expõe dado, permissão ou efeito duplicado que o usuário consegue provocar.
- **Médio.** A regra quebrada existe, e o abuso depende de mais um passo.
- **Baixo.** A regra quebrada está no código, com alcance pequeno.

Tratar o achado (dono, aceitar, marcar como resolvido) fica para depois da análise.

## Telas

### Início

Lista dos projetos. Criar projeto pede nome e a primeira pasta.

### Projeto

Pastas cadastradas e a lista dos sete relatórios. Só a auditoria conjunta aceita o clique. O resumo é a contagem por risco da última execução.

### Progresso

Pasta atual e qual dos seis a auditoria está lendo. Cancelar descarta a execução. Um segundo início, em qualquer projeto, é recusado enquanto esta análise não termina.

### Pasta

Lista dos achados da pasta. Clicar na linha abre a gaveta, na mesma altura da lista: a regra, o risco, qual dos seis, o arquivo e a linha. Filtro por risco e por relatório do bloco.

### Geral

Só quando o projeto tem duas ou mais pastas. A direção (qual dos seis olhar primeiro) e os achados do projeto. Não cria um segundo item.

### Comparação

As duas últimas execuções terminadas da auditoria conjunta. Por pasta, e no geral: entrou, saiu, permanece.

### Gráficos

Leem o quadro da tela em que estão.

- Contagem por risco: alto, médio, baixo.
- Contagem por relatório do bloco.
- O número só aparece com a lista de achados atrás.

## O que não aparece

Placar de uma execução isolada, ranking de ferramenta e total sem lista por trás.
