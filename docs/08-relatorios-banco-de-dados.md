# Relatórios de banco de dados

**Data:** 2026-11-22  
**Estado:** listado. Fora do primeiro corte. Nenhum relatório deste bloco executa.

Este bloco tem oito relatórios. Sete olham um tipo de problema do banco. Cada um será um agent quando o bloco for habilitado: responde uma pergunta e orquestra coleta, processamento, resposta e conferência. A auditoria é o diagnóstico de saúde do bloco: num clique, chama os sete e aponta por onde começar. Não altera o repositório analisado, não escreve migration e não roda comando em produção.

Na tela do projeto, os oito ficam numa sublista numerada do bloco Banco de dados, sob Análises. Um clique no bloco abre ou recolhe a lista. A numeração segue a ordem da lista, com a auditoria em 1. Esse número não é a ordem da varredura. Nenhum relatório aceita o clique de analisar. Cada um aparece com a pergunta, o botão desabilitado e o motivo. Cada relatório tem o botão Modelo. A chave se cadastra na tela Modelos.

Quando o bloco for habilitado, uma execução lê todas as pastas do projeto. O achado guarda a pasta, o arquivo e a linha, e a qual dos sete pertence. O que não deu para verificar fica "não verificado", com o motivo, e não vira item.

## O que a saúde mostra

Cada achado leva a regra que quebrou, o risco (alto, médio ou baixo), a pasta, o arquivo e a linha. Não leva plano de correção nem migration.

## Depois da análise

Ainda não há prompt de aplicação. As regras que esse prompt terá de respeitar já estão em cada relatório abaixo. O piloto deste bloco, quando existir, não gera esse prompt, não escreve migration e não toca em produção. O comando de produção fica para a pessoa rodar. O agent não tem a senha de produção.

## 1. Modelagem e constraints

Dinheiro em `numeric` ou centavos. Data com fuso. Constraint recusa dado errado venha de onde vier. A validação do código roda às vezes; a constraint roda sempre.

A saúde aponta dinheiro em float, real ou double, data sem fuso, texto guardando número ou data, dado repetido que deveria morar num lugar só, coluna que referencia outra tabela sem chave estrangeira, e regra de validação que só existe no código (front ou back) sem `NOT NULL`, `UNIQUE`, `CHECK` ou `FOREIGN KEY` equivalente.

Quando o prompt de correção existir, antes de cada constraint ele conta quantas linhas atuais já quebram a regra e mostra o resultado. Não apaga nem altera dado para a constraint passar: avisa e propõe o tratamento. Cada mudança é uma migration, uma por assunto, com caminho de volta. Nada roda em produção.

**Na lista:** visível, desabilitado. Na tela, é o 2.

## 2. Transação

Operação que grava em mais de uma tabela ou em mais de um registro acontece inteira ou não acontece.

A saúde lista checkout, transferência de saldo, cancelamento, estorno e cadastro espalhado, e diz em uma frase o que fica inconsistente se o servidor cair entre um passo e outro. Chamada externa (e-mail, gateway) fica fora da transação e entra na nota, com o lugar em que ela ocorre.

Quando o prompt de correção existir, ele junta os passos que já existem numa transação no servidor ou numa função do banco, sem mudar regra de negócio nem valor. Se os passos hoje saem do front em chamadas separadas, propõe um endpoint ou uma função. O teste força um erro no meio da operação e prova que nada foi gravado.

**Na lista:** visível, desabilitado. Na tela, é o 3.

## 3. Performance

Consulta que a pasta realmente faz, e o índice que ela precisa.

A saúde aponta chave estrangeira sem índice (o Postgres não cria esse índice sozinho), coluna embrulhada em função (`date()`, `lower()`, cast) no `WHERE`, `count` usado só para saber se existe, `OFFSET` alto e consulta dentro de loop. Índice que nenhuma consulta real usa não vira achado. Nas consultas mais usadas, `Seq Scan` em tabela grande é achado quando der para ver o plano num banco de desenvolvimento com volume parecido com o de produção. Sem esse banco, a nota é "não verificado".

Quando o prompt de correção existir, o índice só entra onde uma consulta real precisa, porque índice ocupa espaço e deixa a escrita mais lenta. A migration diz qual consulta cada índice acelera. Em tabela grande em produção o comando é `CREATE INDEX CONCURRENTLY`, entregue à pessoa, com aviso antes. Nada roda em produção.

**Na lista:** visível, desabilitado. Na tela, é o 4.

## 4. Conta do mês

Onde o app lê ou escreve demais, antes que a fatura cresça com o uso.

A saúde diz o modelo de cobrança quando o código permite saber (instância de valor fixo, ou leitura, escrita e tráfego). Se o código não disser, a nota pede isso à pessoa, sem chute. Aponta consulta dentro de loop, listener ou assinatura em tempo real, paginação com offset e consulta sem limite de linhas. Para cada item, estima leituras por usuário por dia e o custo com dez vezes mais usuários, mostrando a conta, quando o preço do provedor for conhecido. Sem preço, "não verificado". Alerta de orçamento não conta como teto: ele avisa e não pausa. Se o provedor não tiver corte automático, a nota diz isso e aponta a alternativa.

Quando o prompt de correção existir, a correção mais simples é `JOIN` ou `IN` no lugar do loop, listener restrito ao que a tela mostra, paginação por cursor e limite de linhas. Também diz como cortar o gasto de verdade no provedor. Não troca de banco nem de provedor e não altera regra de negócio.

**Na lista:** visível, desabilitado. Na tela, é o 5.

## 5. Porta aberta

Quem consegue chegar ao banco e quem lê ou escreve cada tabela pela API pública.

A saúde aponta porta que aceita conexão de fora. Em servidor próprio, a leitura olha `listen_addresses`, `pg_hba.conf` e o firewall, e diz o que está aberto. Também aponta chave de serviço, senha de banco ou connection string no front, em variável pública (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_` ou equivalente) ou no histórico do git. A nota diz quais já publicadas precisam ser trocadas, sem colar o valor. Lista cada tabela que a API pública enxerga e, para cada uma, quem pode ler, inserir, alterar e apagar (RLS, policy, `GRANT`, regra do Firebase). Regra que libera geral (`using (true)`, `allow read, write: if true` ou equivalente) é achado. Em Supabase, tabela nova sem `GRANT` não aparece na API: a ausência entra na nota.

Quando o prompt de correção existir, ele trata um item por vez e não desliga o que derruba o app sem avisar antes.

**Na lista:** visível, desabilitado. Na tela, é o 6.

## 6. Migrations e ambientes

Toda mudança no banco é arquivo no repositório. Desenvolvimento e produção são bancos diferentes.

A saúde aponta projeto sem migrations, a ferramenta quando ela existe (Prisma, Drizzle, Supabase CLI, Rails, Alembic ou outra), schema real que divergiu das migrations (coluna, índice ou tabela criados na mão), configuração em que o código ou o agent usa produção por padrão, e usuário do app com permissão além do que ele usa. Comando de produção não é executado: fica fora do achado.

Quando o prompt de correção existir, a ferramenta proposta é a mais simples da stack, se o projeto ainda não tiver uma. A migration que iguala o arquivo ao banco real não perde dado e não apaga o que só existe no banco real sem perguntar. O código e o agent passam a usar o banco de desenvolvimento por padrão. O usuário do app recebe só os `GRANT` que ele usa. A pessoa recebe o comando e roda. Nada roda em produção.

**Na lista:** visível, desabilitado. Na tela, é o 7.

## 7. Backup que volta

Backup que nunca foi restaurado não conta como backup.

A saúde diz o que existe hoje (do provedor ou do próprio app), com que frequência roda, onde fica guardado e até que ponto no tempo volta, e se alguém já testou restaurar. Sem teste de restauração num banco separado, é achado.

Quando o prompt de correção existir, a cópia diária (`pg_dump` ou o equivalente do banco) fica fora do servidor e guarda as últimas 7 diárias e 4 semanais. O teste volta a cópia mais recente num banco separado e confere se as tabelas existem e se a contagem de linhas das principais bate com a produção. A nota inclui o passo a passo do dia ruim: como restaurar, quanto tempo leva e o que se perde. A senha não fica no script: vai em variável de ambiente ou no cofre do provedor. A restauração nunca é em produção.

**Na lista:** visível, desabilitado. Na tela, é o 8.

## 8. Auditoria

Será o piloto deste bloco, quando ele for habilitado. A pergunta é uma só: qual é a saúde deste bloco e por onde começar.

O agent da auditoria chama o agent de cada relatório, nesta ordem: porta aberta, backup que volta, conta do mês, transação, modelagem e constraints, migrations e ambientes, performance. Não reaplica a pergunta deles. As regras de correção de cada relatório ficam para o prompt futuro. Esta passagem só lê. Ao fim de cada um, anota os achados na sessão antes de passar ao próximo. No fim, escreve o diagnóstico. O SQLite recebe todos juntos quando a análise termina. Não espera que esses sete tenham sido executados sozinhos.

Cada achado leva a regra que quebrou, o risco, a pasta, o arquivo e a linha, e a qual dos sete pertence. No topo, os de maior risco e qual relatório do bloco olhar primeiro.

**Na lista:** visível, desabilitado. Na tela, é o 1.

## Referências

- [01 — visão e escopo](01-visao-e-escopo.md)
- [02 — requisitos](02-requisitos.md) (RF-004)
- [06 — relatórios de revisão de código](06-relatorios-revisao-de-codigo.md) — o bloco que executa no primeiro corte
