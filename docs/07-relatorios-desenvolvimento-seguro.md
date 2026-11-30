# Relatórios de desenvolvimento seguro

**Data:** 2026-11-22  
**Estado:** listado. Fora do primeiro corte. Nenhum relatório deste bloco executa.

Este bloco tem sete relatórios. Seis olham um tipo de controle. Cada um será um agent quando o bloco for habilitado: responde uma pergunta e orquestra coleta, processamento, resposta e conferência. A auditoria é o diagnóstico de saúde do bloco: num clique, chama os seis e aponta por onde começar. Não altera o repositório analisado.

O que entra é o controle que decide quem chama, o que a resposta devolve, o que sai para outro sistema e o que o browser executa. O que o browser mostra, esconde ou calcula não é controle.

Na tela do projeto, os sete ficam numa sublista numerada do bloco Desenvolvimento seguro, sob Análises. Um clique no bloco abre ou recolhe a lista. A numeração segue a ordem da lista, com a auditoria em 1. Esse número não é a ordem da varredura. Nenhum relatório aceita o clique de analisar. Cada um aparece com a pergunta, o botão desabilitado e o motivo. Cada relatório tem o botão Modelo. A chave se cadastra na tela Modelos.

Quando o bloco for habilitado, uma execução lê todas as pastas do projeto. O achado guarda a pasta, o arquivo e a linha, e a qual dos seis pertence. Etapa que não existe no produto fica como nota, "não se aplica". O que não deu para verificar fica "não verificado", com o motivo, e não vira item.

## O que a saúde mostra

Cada achado leva a regra que quebrou, o risco (alto, médio ou baixo), a pasta, o arquivo e a linha. Não leva plano de correção.

## Depois da análise

Ainda não há prompt de aplicação. As regras que esse prompt terá de respeitar já estão em cada relatório abaixo. O piloto deste bloco, quando existir, não gera esse prompt, não escreve correção, não faz deploy e não escreve exploit, payload nem prova de conceito.

## 1. Autenticação no servidor

Toda entrada que lê ou grava dado confere sessão ou token no servidor, antes de tocar o dado.

A saúde aponta rota, server action, callable ou handler sem guarda, o ramo que segue quando a sessão expirou ou o token é inválido, e segredo (chave de API, service account, token de fila, credencial de banco) em bundle, em variável que o browser recebe (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_` ou equivalente) ou em log. O valor do segredo não entra no achado. A nota diz quais chaves já publicadas precisam ser rotacionadas. Rota pública de propósito (login, health) fica em nota, com o motivo. Webhook sem assinatura não é rota pública: cai no relatório do que entra e do que sai.

Quando o prompt de correção existir, ele trata uma entrada por vez e não desliga um guarda para fazer funcionar. Sem migration e sem deploy.

**Na lista:** visível, desabilitado. Na tela, é o 2.

## 2. Autorização do objeto e da função

Estar autenticado não basta. O servidor confere se esta conta pode este registro e esta ação.

A saúde aponta, para cada rota que lê ou grava, a regra e onde ela mora (middleware, policy, regra do banco), e se o cliente fala com o banco sem passar por ela. Id de conta, projeto, bot ou pedido vindo do cliente é dado, não prova. Entra como achado a conta A lendo ou gravando recurso da conta B porque o id veio do browser, a ação de outro papel (admin, billing, publicar script, apagar conta) sem guarda no servidor, e o papel gravado no cliente ou enviado no corpo.

O mínimo esperado: a conta só alcança as próprias linhas, e campo sensível (papel, dono, preço, status de pagamento) só muda no servidor. Quando o prompt de correção existir, ele não afrouxa regra existente. Migration e deploy esperam confirmação da pessoa.

**Na lista:** visível, desabilitado. Na tela, é o 3.

## 3. O que entra e o que sai na API

A resposta devolve só o campo que este papel precisa. O servidor ignora campo privilegiado vindo do cliente e não manda dado a mais para fora.

A saúde aponta, em cada resposta de rota que lê dado de conta, campo que este papel não precisa: segredo, dado de outra conta, campo de outro papel. Também aponta campo privilegiado aceito do cliente (papel, dono, preço, status de pagamento, corpo de script). O servidor recalcula a regra e ignora esse campo. Em cada chamada de saída (modelo, webhook, e-mail, fila, HTTP), a nota diz qual dado parte e se segredo ou dado que não devia sair vai no corpo ou no log. O valor do segredo não entra no achado. Webhook recebido sem assinatura no corpo bruto é achado. Sem webhook, a nota é "não se aplica".

Quando o prompt de correção existir, ele não muda contrato de resposta de campo que o cliente legítimo já usa sem mostrar o impacto. Uma rota ou uma saída por passo. Sem deploy.

**Na lista:** visível, desabilitado. Na tela, é o 4.

## 4. Modelo e ferramenta

A ferramenta que o modelo dispara age só com a permissão da sessão que pediu. Dado que não pode sair é barrado antes da chamada.

Se o produto não chama modelo, a nota é "não se aplica" e este relatório não produz item. A saúde lista cada chamada a modelo e cada ferramenta que o modelo pode disparar. Aponta ferramenta que usa credencial ampla do servidor em vez da permissão da sessão, modelo que escolhe conta, projeto ou papel, corte feito só depois da resposta, e chamada sem prompt, versão ou fonte do que o modelo cita.

Quando o prompt de correção existir, ele não muda o texto do produto nem o modelo contratado, e não enfraquece o filtro para melhorar a resposta. Uma ferramenta por passo.

**Na lista:** visível, desabilitado. Na tela, é o 5.

## 5. O que o browser executa

Código que a página pede em runtime a outro domínio, e quem publica HTML ou script que o visitante executa.

A saúde separa pacote que só entra no build de script que a página pede em runtime a outro domínio. O segundo troca sem deploy nosso. Para cada script de runtime aponta arquivo e linha, quem publica, se a URL é pinada (versão ou integridade) e se corre na origem da página ou em iframe de outro domínio. Aponta quem grava HTML ou script (CMS, mensagem, campanha, configuração), qual papel grava e se o servidor autoriza essa escrita. Se o produto entrega um script para o site de outro, a pergunta é se a URL é estável e sem versão, se há pin ou integridade, se um pipeline ou uma conta de hosting comprometida troca o arquivo que todos passam a executar, e se existe interruptor para desligar sem deploy e sem esperar o fornecedor. Se não entregar script, "não se aplica" nesse ponto.

Quando o prompt de correção existir, a correção é defesa: pin de versão, integridade, autorização de quem publica, interruptor. Sem passos de ataque. Uma origem por passo. Sem deploy.

**Na lista:** visível, desabilitado. Na tela, é o 6.

## 6. Dependência que o app executa

Dependência de produção com falha conhecida que o processo realmente carrega, e se o CI barra isso.

A saúde lista o pacote do manifesto de produção (`dependencies`, não o lockfile inteiro) que o processo realmente carrega e que tem falha conhecida, com o identificador do aviso e o efeito (o que a falha permite). Se a base de avisos não puder ser consultada, a nota é "não verificado", com o motivo, sem chute. Diz se o CI falha o build ou se o aviso só aparece na máquina de quem lembrou de rodar.

Quando o prompt de correção existir, a correção mínima sobe a versão que o próprio projeto já aceita, ou remove o pacote se nada o importa. Não troca de framework. Não reescreve o lockfile sem confirmação da pessoa. Não instala pacote novo para auditar.

**Na lista:** visível, desabilitado. Na tela, é o 7.

## 7. Auditoria

Será o piloto deste bloco, quando ele for habilitado. A pergunta é uma só: qual é a saúde deste bloco e por onde começar.

O agent da auditoria chama o agent de cada relatório, nesta ordem: autenticação no servidor, autorização do objeto e da função, o que entra e o que sai na API, modelo e ferramenta, o que o browser executa, dependência que o app executa. Não reaplica a pergunta deles. As regras de correção de cada relatório ficam para o prompt futuro. Esta passagem só lê. Ao fim de cada um, anota os achados na sessão antes de passar ao próximo. No fim, escreve o diagnóstico. O SQLite recebe todos juntos quando a análise termina. Não espera que esses seis tenham sido executados sozinhos.

Cada achado leva a regra que quebrou, o risco, a pasta, o arquivo e a linha, e a qual dos seis pertence. No topo, os de maior risco e qual relatório do bloco olhar primeiro. O que não deu para verificar fica como nota da execução, sem chute e sem virar item.

**Na lista:** visível, desabilitado. Na tela, é o 1.

## Referências

- [01 — visão e escopo](01-visao-e-escopo.md)
- [02 — requisitos](02-requisitos.md) (RF-004)
- [06 — relatórios de revisão de código](06-relatorios-revisao-de-codigo.md) — o bloco que executa no primeiro corte
