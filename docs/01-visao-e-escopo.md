# Visão e escopo

**Data:** 2026-11-19  
**Estado:** aceite para o primeiro corte

## Por que o app existe

Um pacote, plugin ou fornecedor comprometido não fica contido no arquivo em que foi declarado. Ele alcança módulos, jobs de build e configuração que viajam no mesmo repositório, e pode atravessar de uma pasta do produto para outra. Listas de CVE dizem que a versão tem falha. Não dizem o que, neste conjunto de pastas, fica no caminho.

O Rastro responde a essa pergunta na máquina de quem analisa.

## Quem usa

Uma pessoa, nesta máquina, sem conta. Ela cria um projeto, aponta as pastas que já estão no disco e escolhe o relatório. Login e quadro compartilhado só entram com um ADR novo, se o quadro precisar existir para mais de uma pessoa.

## O que a solução faz

- Guarda projetos. Cada projeto tem nome único nesta máquina e uma ou mais pastas locais.
- Oferece relatórios. Cada relatório tem a própria varredura, o próprio progresso e o próprio dashboard.
- No primeiro corte há um relatório: o raio de explosão da cadeia de suprimentos.
- Com uma pasta, abre o dashboard dela. Com duas ou mais, abre um dashboard por pasta e um dashboard geral.
- O geral mostra o que atravessa pastas. O que vive numa pasta fica no dashboard dela.
- Guarda dono e estado no item da pasta. O geral soma esses estados.

## Primeiro corte

- Criar projeto com nome e pelo menos uma pasta. O nome não se repete nesta máquina.
- Acrescentar e retirar pasta. Retirar tira a pasta das próximas execuções e preserva as antigas.
- A mesma pasta pode estar em dois projetos. Cada um guarda as próprias execuções.
- Escolher o raio e varrer todas as pastas do projeto num clique.
- Mostrar progresso por pasta e por etapa. Cancelar descarta o que já foi lido.
- Uma análise por vez neste processo.
- Registrar declaração direta, percorrer a cadeia e separar o que cruza pastas.
- Comparar as duas últimas execuções terminadas do mesmo projeto e do mesmo relatório.
- Guardar tudo num SQLite nesta máquina.

## Fora do primeiro corte

- Outro relatório além do raio. Cada um entra quando tiver critério e dashboard próprios.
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
| Relatório | Um tipo de análise. O primeiro é o raio de explosão |
| Raio | Caminho desde uma declaração direta até o que ela alcança, dentro da pasta e entre pastas |
| Quadro | Itens das pastas, com dono, estado e histórico entre execuções |
| Execução | Uma varredura terminada do projeto, num instante |
| Item | Um achado com pasta, arquivo e, salvo falha do arquivo inteiro, linha |
| Geral | Dashboard do que liga uma pasta à identidade publicada por outra pasta do mesmo projeto |
| Aceito | Item que permanece de propósito. Visível. Fora da contagem de risco residual |
