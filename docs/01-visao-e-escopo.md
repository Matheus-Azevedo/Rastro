# Visão e escopo

**Data:** 2026-11-19  
**Estado:** aceite para o primeiro corte

## Por que o app existe

Um relatório sobre pastas de código precisa de critério, progresso e um quadro que fique na máquina. O Rastro é essa plataforma. A pessoa cria um projeto, aponta as pastas e escolhe o relatório. Cada relatório entra quando tiver critério e dashboard próprios.

## Quem usa

Uma pessoa, nesta máquina, sem conta. Ela cria um projeto, aponta as pastas que já estão no disco e escolhe o relatório. Login e quadro compartilhado só entram com um ADR novo, se o quadro precisar existir para mais de uma pessoa.

## O que a solução faz

- Guarda projetos. Cada projeto tem nome único nesta máquina e uma ou mais pastas locais.
- Oferece relatórios. Cada relatório tem a própria varredura, o próprio progresso e o próprio dashboard.
- Um relatório só aparece na lista depois de especificado, com critério e dashboard próprios.
- Com uma pasta, abre o dashboard dela. Com duas ou mais, abre um dashboard por pasta e um dashboard geral.
- O geral soma os estados das pastas. O que vive numa pasta fica no dashboard dela.
- Guarda dono e estado no item da pasta. O geral não cria um segundo estado.

## Primeiro corte

- Criar projeto com nome e pelo menos uma pasta. O nome não se repete nesta máquina.
- Acrescentar e retirar pasta. Retirar tira a pasta das próximas execuções e preserva as antigas.
- A mesma pasta pode estar em dois projetos. Cada um guarda as próprias execuções.
- Escolher o relatório e varrer todas as pastas do projeto num clique. Sem relatório especificado, a lista fica vazia.
- Mostrar progresso por pasta e por etapa. Cancelar descarta o que já foi lido.
- Uma análise por vez neste processo.
- Comparar as duas últimas execuções terminadas do mesmo projeto e do mesmo relatório.
- Guardar tudo num SQLite nesta máquina.

## Fora do primeiro corte

- Relatório ainda não especificado. Cada um entra quando tiver critério e dashboard próprios.
- Varredura de uma pasta só.
- Login, papéis e quadro compartilhado.
- API no ar, token de teste e prova de autorização entre dois usuários.
- Conta na nuvem, painel online e envio do repositório para terceiros.
- Modelo de linguagem decidindo se algo é falha, ou escrevendo correção.
- Varredura genérica de CVE, segredo ou vulnerabilidade de biblioteca como produto.
- Pentest, teste em produção, relatório de auditoria e teste de ponta a ponta.
- Checkstyle, SpotBugs ou analisador extra.

## Glossário

| Termo | Significado |
| --- | --- |
| Projeto | Nome único nesta máquina e a lista de pastas analisadas juntas |
| Pasta | Caminho local já existente. O Rastro não clona repositório |
| Relatório | Um tipo de análise. Entra na lista quando tiver critério e dashboard próprios |
| Quadro | Itens das pastas, com dono, estado e histórico entre execuções |
| Execução | Uma varredura terminada do projeto, num instante |
| Item | Um achado com pasta, arquivo e, salvo falha do arquivo inteiro, linha |
| Geral | Dashboard do projeto quando há duas ou mais pastas. Soma os estados e não cria um segundo item |
| Aceito | Item que permanece de propósito. Visível. Fora da contagem de risco residual |
