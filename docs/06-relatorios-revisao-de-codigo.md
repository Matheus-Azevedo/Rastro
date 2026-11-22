# Relatórios de revisão de código

**Data:** 2026-11-21  
**Estado:** aceite para este bloco

Este bloco tem sete relatórios. Seis olham um tipo de problema. A auditoria conjunta é o diagnóstico de saúde do bloco: num clique, percorre as regras dos seis e aponta por onde começar. Cada um é um agent. A plataforma chama o agent raiz da capacidade. O agent aplica as regras deste arquivo e grava o achado. Não altera o repositório analisado.

Na tela do projeto, os sete ficam numa sublista numerada do bloco Revisão de código, sob Análises. Um clique no bloco abre ou recolhe a lista. A numeração segue a ordem da lista, com a auditoria conjunta em 1. Esse número não é a ordem da varredura. Só a **auditoria conjunta** aceita o clique de analisar. Os outros aparecem com a pergunta, o botão desabilitado e o motivo. Cada relatório tem o botão Modelo. A chave se cadastra na tela Modelos.

Uma execução lê todas as pastas do projeto. O achado guarda a pasta, o arquivo e a linha. Arquivo ausente não é erro. Linha que o validador não encontra no disco não entra no quadro.

## O que a saúde mostra

Cada achado leva a regra que quebrou, o risco (alto, médio ou baixo), a pasta, o arquivo e a linha. Não leva plano de correção.

## Depois da análise

Ainda não. Fica registrado para não se perder: cada relatório deste bloco, no futuro, gera um prompt completo para ser aplicado no sistema. O texto desse prompt, o que ele pode alterar e o momento em que a pessoa o dispara entram numa especificação posterior. O piloto não gera esse prompt e não escreve correção.

## 1. Race condition

Onde o código lê, decide e só depois grava um recurso limitado: pedido, estoque, cupom, saldo, crédito, vaga, convite, contador.

A saúde aponta o trecho e o que acontece se duas requisições iguais chegarem juntas, e se o banco já impede o efeito duplicado com constraint única, operação atômica ou lock de linha. Proteção que depende de lock em memória, Redis ou cache entra como achado.

**Na lista:** visível, desabilitado.

## 2. Idempotência

Webhooks recebidos e endpoints que cobram, liberam plano, creditam saldo ou disparam efeito que não pode repetir.

A saúde aponta webhook sem verificação de assinatura no corpo bruto, evento sem registro de id único, repetição que produziria o efeito de novo, e chamada a gateway de pagamento sem chave de idempotência. Dado pessoal não serve de chave.

**Na lista:** visível, desabilitado.

## 3. Nunca confie no cliente

A saúde responde se o que o navegador envia manda no servidor.

- Regra de preço, desconto, frete, permissão, papel de admin, limite de plano ou validação que só existe no cliente.
- Chave ou token no código do front ou em variável que vai para o navegador (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_` ou equivalente). Pública por design fica registrada como tal. Secreta é achado.
- Banco exposto por API: tabela com RLS desligado, policy permissiva demais (`USING (true)`, `WITH CHECK (true)`, regra que não compara com o usuário autenticado) e chave secreta usada no navegador.

Cada achado leva risco alto, médio ou baixo, pasta, arquivo e linha.

**Na lista:** visível, desabilitado.

## 4. Separação de responsabilidades

Arquivo que mistura o que aparece na tela, a regra de negócio e o acesso a banco ou serviço externo.

A saúde aponta o arquivo, o que está misturado e qual é o primeiro candidato a separar. Não propõe pasta nova nem move código.

**Na lista:** visível, desabilitado.

## 5. Teste de integração

Fluxos que mexem com conta, dinheiro, permissão ou dado de outra pessoa: cadastro, login, checkout, webhook.

A saúde diz, para cada fluxo, se existe teste que chama a rota de verdade com banco de teste, se só existe teste com mock, ou se não existe teste. Também diz se há ferramenta de teste, banco de teste separado do de produção e um comando para rodar tudo. Não escreve teste e não aponta para o banco de produção.

**Na lista:** visível, desabilitado.

## 6. Padrão de código

O critério é o padrão que o próprio repositório já escreveu (arquitetura, contribuição, regras do agent) e o que um módulo vizinho já faz. Dois documentos que discordam ficam registrados. O agent não escolhe um deles.

A saúde lista o desvio com pasta, arquivo e linha: regra ou query no sítio errado, acesso a dados fora da camada prevista, atalho que o padrão proíbe, contrato de erro diferente do fluxo vizinho, nome que a convenção do repositório não reconhece. Caso que o padrão escrito não cobre fica sem achado, com o motivo. Não alinha código.

**Na lista:** visível, desabilitado.

## 7. Auditoria conjunta

Piloto. É o único que roda. A pergunta dele é uma só: qual é a saúde deste bloco e por onde começar.

O agent percorre as regras dos outros seis, nesta ordem: teste de integração, nunca confie no cliente, race condition, idempotência, separação de responsabilidades, padrão de código. Ao fim de cada um, anota os achados na sessão antes de passar ao próximo. O SQLite recebe todos juntos quando a análise termina. Não espera que esses seis tenham sido executados sozinhos.

Cada achado leva a regra que quebrou, o risco (alto, médio ou baixo), a pasta, o arquivo e a linha, e a qual dos seis pertence. No topo, os de maior risco e qual relatório do bloco olhar primeiro. O que não deu para verificar fica como nota da execução, "não verificado", com o motivo, sem chute e sem virar item.

Os seis continuam na lista para a leitura funda de um tipo só. Essa leitura funda não entra agora.

**Na lista:** habilitado.

## Referências

- [01 — visão e escopo](01-visao-e-escopo.md)
- [02 — requisitos](02-requisitos.md) (RF-004, RF-005, RF-011)
- [05 — plataforma de agents](05-plataforma-de-agents.md)
- [07 — desenvolvimento seguro](07-relatorios-desenvolvimento-seguro.md) — listado, não executa
- [08 — banco de dados](08-relatorios-banco-de-dados.md) — listado, não executa
- [09 — acessibilidade](09-relatorios-acessibilidade.md) — listado, não executa
