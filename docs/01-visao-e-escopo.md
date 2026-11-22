# Visão e escopo

**Data:** 2026-11-22  
**Estado:** aceite para o primeiro corte

## Por que o app existe

Um relatório sobre pastas de código precisa de critério, progresso e um quadro que fique na máquina. O Rastro é essa plataforma. A pessoa cria um projeto, aponta as pastas e roda a auditoria conjunta. Ela percorre as regras dos outros seis relatórios do bloco e mostra a saúde.

## Quem usa

Uma pessoa, nesta máquina, sem conta. Ela cria um projeto, aponta as pastas que já estão no disco e escolhe o relatório. Login e quadro compartilhado só entram com um ADR novo, se o quadro precisar existir para mais de uma pessoa.

## O que a solução faz

- Guarda projetos. Cada projeto tem nome único nesta máquina e uma ou mais pastas locais.
- Oferece relatórios. Cada relatório é um agent, com a própria varredura, o próprio progresso e o próprio dashboard.
- O primeiro bloco é a revisão de código: sete relatórios na lista. Só a auditoria conjunta pode ser executada. Os outros ficam visíveis e desabilitados. Cada relatório tem o próprio modelo e a própria temperatura. A chave se cadastra na tela Modelos, separada do relatório. Detalhe em [06](06-relatorios-revisao-de-codigo.md) e [05](05-plataforma-de-agents.md).
- Mais três blocos aparecem na mesma lista, para o que vem depois: desenvolvimento seguro, banco de dados e acessibilidade. Nenhum relatório desses blocos executa, nem a auditoria de cada um. Critério em [07](07-relatorios-desenvolvimento-seguro.md), [08](08-relatorios-banco-de-dados.md) e [09](09-relatorios-acessibilidade.md).
- Com uma pasta, abre os achados dela. Com duas ou mais, abre um dashboard por pasta e um geral.
- O geral traz a direção (por onde começar no bloco) e a lista de achados. Não cria um segundo achado.

## Primeiro corte

- Criar projeto com nome e pelo menos uma pasta. O nome não se repete nesta máquina.
- Acrescentar e retirar pasta. Retirar tira a pasta das próximas execuções e preserva as antigas.
- A mesma pasta pode estar em dois projetos. Cada um guarda as próprias execuções.
- Escolher a auditoria conjunta e varrer todas as pastas do projeto num clique. O achado guarda a pasta e a qual dos seis relatórios pertence.
- Em cada relatório, escolher um modelo já cadastrado e a temperatura. Cadastrar a chave na tela Modelos. O agent não escolhe modelo.
- Mostrar progresso por pasta e por etapa. Cancelar descarta o que já foi lido.
- Uma análise por vez neste processo.
- Comparar as duas últimas execuções terminadas da auditoria conjunta: entrou, saiu, permanece.
- Guardar tudo num SQLite nesta máquina.

## Fora do primeiro corte

- Executar sozinho um dos seis relatórios do bloco de revisão de código. A leitura funda de um tipo só entra quando esse relatório for habilitado.
- Executar qualquer relatório de desenvolvimento seguro, banco de dados ou acessibilidade. Os três blocos ficam na lista. A varredura deles entra quando cada um for habilitado.
- Gerar, a partir de um relatório, o prompt de aplicação, e alterar o repositório analisado. As regras que esse prompt respeita já estão em cada relatório de [06](06-relatorios-revisao-de-codigo.md) a [09](09-relatorios-acessibilidade.md).
- Varredura de uma pasta só.
- Login, papéis e quadro compartilhado.
- API no ar, token de teste e prova de autorização entre dois usuários.
- Conta na nuvem, painel online e envio do repositório para terceiros.
- Tratar o achado (dono, aceitar, marcar como resolvido). Isso entra com o que fazer depois da análise.
- O agent escrevendo correção. Ele aplica as regras do relatório e grava o risco.
- Varredura genérica de CVE, segredo ou vulnerabilidade de biblioteca como produto.
- Pentest, teste em produção e teste de ponta a ponta.
- Checkstyle, SpotBugs ou analisador extra.

## Glossário

| Termo | Significado |
| --- | --- |
| Projeto | Nome único nesta máquina e a lista de pastas analisadas juntas |
| Pasta | Caminho local já existente. O Rastro não clona repositório |
| Relatório | Um tipo de análise, executado por um agent. O primeiro bloco está em [06](06-relatorios-revisao-de-codigo.md) |
| Bloco | Conjunto de relatórios da mesma origem. O primeiro é a revisão de código. Desenvolvimento seguro, banco de dados e acessibilidade estão na lista e ainda não executam |
| Risco | Alto, médio ou baixo, no achado da revisão de código |
| Quadro | Achados das pastas, com risco e histórico entre execuções |
| Execução | Uma varredura terminada do projeto, num instante |
| Item | Um achado com pasta, relatório do bloco, arquivo e, salvo falha do arquivo inteiro, linha |
| Geral | Dashboard do projeto quando há duas ou mais pastas. Traz a direção e os achados. Não cria um segundo item |
