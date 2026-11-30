# Relatórios de revisão de código

**Data:** 2026-11-21  
**Estado:** aceite para este bloco

Este bloco tem sete relatórios. Seis olham um tipo de problema. Cada um é um agent, responde uma pergunta e orquestra os sub-agents: coleta, processamento, resposta e conferência. A auditoria conjunta é o diagnóstico inicial do bloco: num clique, uma passagem, e aponta por onde começar. Não chama os seis. Não altera o repositório analisado.

Na tela do projeto, os sete ficam numa sublista numerada do bloco Revisão de código, sob Análises. Um clique no bloco abre ou recolhe a lista. A numeração segue a ordem da lista, com a auditoria conjunta em 1. Esse número não é a ordem da varredura. Só a **auditoria conjunta** aceita o clique de analisar. Os outros aparecem com a pergunta, o botão desabilitado e o motivo. Cada relatório tem o botão Modelo. A chave se cadastra na tela Modelos.

Uma execução lê todas as pastas do projeto. O achado guarda a pasta, o arquivo e a linha. Arquivo ausente não é erro. Linha que o validador não encontra no disco não entra no quadro.

## O que a saúde mostra

Cada achado leva a regra que quebrou, o risco (alto, médio ou baixo), a pasta, o arquivo e a linha. Não leva plano de correção.

## Depois da análise

Ainda não há prompt de aplicação. As regras que esse prompt terá de respeitar já estão em cada relatório abaixo, para não dependerem do arquivo de origem. O piloto não gera esse prompt e não escreve correção.

## 1. Race condition

Onde o código lê, decide e só depois grava um recurso limitado: pedido, estoque, cupom, saldo, crédito, vaga, convite, contador.

A saúde aponta o trecho e o que acontece se duas requisições iguais chegarem juntas, e se o banco já impede o efeito duplicado com constraint única, operação atômica ou lock de linha. Proteção que depende de lock em memória, Redis ou cache entra como achado. Botão desabilitado durante o envio é conforto de tela. A proteção que conta é a do servidor e a do banco.

Quando o prompt de correção existir, a ordem é constraint única, operação atômica no banco e, só se a regra for mais complexa, transação com lock da linha. Não entra Redis, fila, lock em memória nem infraestrutura nova se o banco resolve. Se precisar disso, o prompt explica antes por que o banco não basta. Dado duplicado que impeça a constraint é avisado, com uma proposta de limpeza, sem apagar nada sozinho. Cada correção leva um teste com duas requisições ao mesmo tempo, em que só uma tem efeito. Migration nova espera confirmação da pessoa.

**Na lista:** visível, desabilitado.

## 2. Idempotência

Webhooks recebidos e endpoints que cobram, liberam plano, creditam saldo ou disparam efeito que não pode repetir.

A saúde aponta webhook sem verificação de assinatura no corpo bruto, evento sem registro de id único, repetição que produziria o efeito de novo, e chamada a gateway de pagamento sem chave de idempotência. O registro usa o id do evento como chave única: o id se grava primeiro; se já existir, a resposta é sucesso e o efeito não corre de novo. A ordem de chegada não manda: o estado atual se busca no gateway. Resposta rápida e fila só contam se o projeto já tiver essa estrutura. Chamada ao gateway (cobrança, assinatura, reembolso) leva chave de idempotência, UUID v4, gerada uma vez por operação de negócio e reaproveitada na nova tentativa. Endpoint do próprio app que cria pedido ou pagamento aceita o cabeçalho `Idempotency-Key` e devolve a mesma resposta se a chave se repetir. Dado pessoal, como e-mail ou CPF, não serve de chave.

Quando o prompt de correção existir, ele não muda preço nem regra de cobrança. O teste manda o mesmo evento duas vezes, e duas vezes ao mesmo tempo, e prova que o efeito acontece uma vez.

**Na lista:** visível, desabilitado.

## 3. Nunca confie no cliente

A saúde responde se o que o navegador envia manda no servidor.

- Regra de preço, desconto, frete, permissão, papel de admin, limite de plano ou validação que só existe no cliente.
- Chave ou token no código do front ou em variável que vai para o navegador (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_` ou equivalente). Pública por design fica registrada como tal. Secreta é achado.
- Banco exposto por API: tabela com RLS desligado, e cada policy explicada em português (quem pode ler, inserir, alterar e apagar). Policy permissiva demais (`USING (true)`, `WITH CHECK (true)`, regra que não compara com o usuário autenticado) é achado. Chave secreta (`service_role` ou equivalente) usada no navegador também.
- O mínimo esperado: cada conta só acessa as próprias linhas, e campo sensível (status de pagamento, papel, saldo) só muda no servidor.

Secreta já publicada sai do front. A nota diz que a chave precisa ser rotacionada, sem colar o valor. O servidor recalcula a regra e ignora o valor vindo do cliente. A correção, quando existir, não desliga proteção existente para fazer funcionar, e cada policy vai em migration separada.

**Na lista:** visível, desabilitado.

## 4. Separação de responsabilidades

Arquivo que mistura o que aparece na tela, a regra de negócio e o acesso a banco ou serviço externo.

A saúde aponta o arquivo, o que está misturado, a dependência cruzada, o código duplicado, o estado global que dificulta a separação, e qual é o primeiro candidato a separar. Não propõe pasta nova nem move código.

Quando o prompt de correção existir, a pasta segue o padrão que o projeto já usa, sem framework nem biblioteca nova. Cada passo move um pedaço, mantém o nome público e deixa o app funcionando. Sem teste do comportamento atual, o primeiro passo é um teste de caracterização, que registra o que o código faz hoje, mesmo que pareça errado. Bug achado no meio vai para uma lista à parte e não se corrige na refatoração. Rota, prop pública e coluna do banco não se renomeiam.

**Na lista:** visível, desabilitado.

## 5. Teste de integração

Fluxos que mexem com conta, dinheiro, permissão ou dado de outra pessoa: cadastro, login, checkout, webhook.

A saúde diz, para cada fluxo, se existe teste que chama a rota de verdade com banco de teste, se só existe teste com mock, ou se não existe teste. Também diz se há ferramenta de teste, banco de teste separado do de produção e um comando para rodar tudo. Não escreve teste e não aponta para o banco de produção.

Quando o prompt de teste existir, as frases cobrem caminho feliz, erro esperado (pagamento recusado, campo inválido, conta sem permissão), repetição (dois cliques, webhook duplicado, duas requisições ao mesmo tempo), limite (estoque zerado, plano expirado, valor zero ou negativo) e acesso indevido (a conta A lendo ou alterando dado da conta B). A pessoa confirma as frases antes: ela é a fonte do comportamento esperado. O banco de teste é separado (local, container ou projeto só de teste) e nunca é o de produção. Mock só de serviço externo. Banco, regra e policy rodam de verdade. A repetição simultânea dispara as requisições juntas. Um teste de ponta a ponta, do cadastro ao checkout, só entra se a pessoa aprovar. Teste que falha por bug real continua falhando e entra numa lista de bugs. Apagar, pular ou afrouxar teste para ele passar fica proibido, assim como simular o banco ou a regra que está sendo testada. Se um teste parecer errado, o prompt para e pergunta.

**Na lista:** visível, desabilitado.

## 6. Padrão de código

O critério é o padrão que o próprio repositório já escreveu (arquitetura, contribuição, regras do agent) e o que um módulo vizinho já faz. Dois documentos que discordam ficam registrados. O agent não escolhe um deles.

A saúde lista o desvio com pasta, arquivo e linha: regra ou query no sítio errado (tela, controller, entidade de banco, store do cliente), acesso a dados fora da camada prevista, atalho que o padrão proíbe (singleton, service locator, instanciar o app inteiro por request) onde o vizinho já usa injeção, contrato de erro ou de resposta diferente do fluxo vizinho, nome que a convenção do repositório não reconhece. Caso que o padrão escrito não cobre fica sem achado, com o motivo. Não alinha código. Este relatório não mistura corrida, idempotência nem confiança no cliente.

Quando o prompt de correção existir, cada desvio aponta o vizinho que já segue o padrão e o menor movimento de volta. O passo não muda rota, nome público, coluna nem contrato de resposta. Se o desvio tem comportamento observável, um teste registra o de hoje antes de mover código. Projeto sem suíte não ganha runner de teste. Um repositório por vez. Migration só com confirmação da pessoa. O alinhamento não serve para corrigir bug.

**Na lista:** visível, desabilitado.

## 7. Auditoria conjunta

Piloto. É o único que roda. A pergunta dele é uma só: qual é a saúde deste bloco e por onde começar.

O agent da auditoria faz uma passagem só. A coleta e o processamento montam um pacote. A resposta olha os seis temas, nesta ordem de atenção: teste de integração, nunca confie no cliente, race condition, idempotência, separação de responsabilidades, padrão de código. Não chama o agent de nenhum deles. As regras de correção ficam para o prompt futuro. Esta passagem só lê. Cada achado marca a qual dos seis pertence. O SQLite recebe todos juntos quando a análise termina. Não espera que esses seis tenham sido executados.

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
