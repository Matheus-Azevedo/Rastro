# Relatórios de banco de dados

**Data:** 2026-11-22  
**Estado:** listado. Fora do primeiro corte. Nenhum relatório deste bloco executa.

Este bloco tem oito relatórios. Sete olham um tipo de problema do banco. A auditoria é o diagnóstico de saúde do bloco: num clique, percorre as regras dos sete e aponta por onde começar. Cada um será um agent quando o bloco for habilitado. O agent aplica as regras deste arquivo e grava o achado. Não altera o repositório analisado, não escreve migration e não roda comando em produção.

Na tela do projeto, os oito ficam numa sublista numerada do bloco Banco de dados, sob Análises. Um clique no bloco abre ou recolhe a lista. A numeração segue a ordem da lista, com a auditoria em 1. Esse número não é a ordem da varredura. Nenhum relatório aceita o clique de analisar. Cada um aparece com a pergunta, o botão desabilitado e o motivo. Cada relatório tem o botão Modelo. A chave se cadastra na tela Modelos.

Quando o bloco for habilitado, uma execução lê todas as pastas do projeto. O achado guarda a pasta, o arquivo e a linha, e a qual dos sete pertence. O que não deu para verificar fica "não verificado", com o motivo, e não vira item.

## O que a saúde mostra

Cada achado leva a regra que quebrou, o risco (alto, médio ou baixo), a pasta, o arquivo e a linha. Não leva plano de correção nem migration.

## Depois da análise

Ainda não. No futuro, cada relatório gera um prompt completo para ser aplicado no sistema. O piloto deste bloco, quando existir, não gera esse prompt, não escreve migration e não toca em produção.

## 1. Modelagem e constraints

Dinheiro em `numeric` ou centavos. Data com fuso. Constraint recusa dado errado venha de onde vier. A validação do código roda às vezes; a constraint roda sempre.

A saúde aponta dinheiro em float, data sem fuso, texto guardando número ou data, dado repetido que deveria morar num lugar só, coluna que referencia outra tabela sem chave estrangeira, e regra que só existe no código.

**Na lista:** visível, desabilitado. Na tela, é o 2.

## 2. Transação

Operação que grava em mais de uma tabela ou em mais de um registro acontece inteira ou não acontece.

A saúde lista checkout, transferência de saldo, cancelamento, estorno e cadastro espalhado, e diz em uma frase o que fica inconsistente se o servidor cair entre um passo e outro. Chamada externa (e-mail, gateway) fica fora da transação e entra na nota, com o lugar em que ela ocorre.

**Na lista:** visível, desabilitado. Na tela, é o 3.

## 3. Performance

Consulta que a pasta realmente faz, e o índice que ela precisa.

A saúde aponta chave estrangeira sem índice, coluna embrulhada em função no `WHERE`, `count` usado só para saber se existe, `OFFSET` alto e consulta dentro de loop. Índice que nenhuma consulta real usa não vira achado.

**Na lista:** visível, desabilitado. Na tela, é o 4.

## 4. Conta do mês

Onde o app lê ou escreve demais, antes que a fatura cresça com o uso.

A saúde diz o modelo de cobrança quando o código permite saber, e aponta consulta dentro de loop, listener ou assinatura em tempo real, paginação com offset e consulta sem limite de linhas. Alerta de orçamento não conta como teto: ele avisa e não pausa. Se o provedor não tiver corte, a nota diz isso.

**Na lista:** visível, desabilitado. Na tela, é o 5.

## 5. Porta aberta

Quem consegue chegar ao banco e quem lê ou escreve cada tabela pela API pública.

A saúde aponta porta que aceita conexão de fora, chave de serviço, senha ou connection string no front, em variável pública ou no histórico do git, e regra que libera geral (`using (true)`, `allow read, write: if true` ou equivalente). O valor do segredo não entra no achado.

**Na lista:** visível, desabilitado. Na tela, é o 6.

## 6. Migrations e ambientes

Toda mudança no banco é arquivo no repositório. Desenvolvimento e produção são bancos diferentes.

A saúde aponta schema real que divergiu das migrations, configuração em que o código ou o agent usa produção por padrão, e usuário do app com permissão além do que ele usa. Comando de produção não é executado: fica fora do achado.

**Na lista:** visível, desabilitado. Na tela, é o 7.

## 7. Backup que volta

Backup que nunca foi restaurado não conta como backup.

A saúde diz o que existe, com que frequência roda, onde fica e até que ponto no tempo volta, e se há teste de restauração num banco separado. Restauração em produção não é proposta.

**Na lista:** visível, desabilitado. Na tela, é o 8.

## 8. Auditoria

Será o piloto deste bloco, quando ele for habilitado. A pergunta é uma só: qual é a saúde deste bloco e por onde começar.

O agent percorre as regras dos outros sete, nesta ordem: porta aberta, backup que volta, conta do mês, transação, modelagem e constraints, migrations e ambientes, performance. Ao fim de cada um, anota os achados na sessão antes de passar ao próximo. O SQLite recebe todos juntos quando a análise termina. Não espera que esses sete tenham sido executados sozinhos.

Cada achado leva a regra que quebrou, o risco, a pasta, o arquivo e a linha, e a qual dos sete pertence. No topo, os de maior risco e qual relatório do bloco olhar primeiro.

**Na lista:** visível, desabilitado. Na tela, é o 1.

## Referências

- [01 — visão e escopo](01-visao-e-escopo.md)
- [02 — requisitos](02-requisitos.md) (RF-004)
- [06 — relatórios de revisão de código](06-relatorios-revisao-de-codigo.md) — o bloco que executa no primeiro corte
