# Visão e escopo

**Data:** 2026-11-19  
**Estado:** aceite para o primeiro corte

## Por que o app existe

Um pacote, plugin ou fornecedor comprometido não fica contido no arquivo em que foi declarado. Ele alcança módulos, jobs de build e configuração que viajam no mesmo repositório. Listas de CVE dizem que a versão tem falha. Não dizem o que, neste projeto, fica no caminho.

O Rastro responde a essa pergunta na máquina de quem analisa, para qualquer projeto cuja pasta já esteja no disco.

## Quem usa

Uma pessoa que aponta a pasta de um projeto seu e quer ver o alcance de cada dependência, com arquivo e linha, e acompanhar o que fechou entre uma varredura e a seguinte.

## O que a solução faz

- Lê o que viaja com o repositório: manifesto, lockfile, workflow de CI e configuração versionada.
- Monta o raio de explosão: o pacote, quem depende dele e onde isso aparece.
- Guarda cada item com dono e estado.
- Mostra o quadro num dashboard. Os gráficos leem o mesmo quadro.

## Primeiro corte

- Cadastrar o caminho de uma pasta local.
- Reconhecer Maven, Gradle, npm, lockfile e workflow de CI presentes nessa pasta.
- Registrar cada achado com ecossistema, nome, versão, arquivo e linha.
- Ligar o achado a quem depende dele dentro do mesmo projeto.
- Guardar dono e estado: aberto, aceito ou fechado.
- Rodar de novo e mostrar o que fechou, o que voltou e o que permanece aberto.
- Dashboard com a série de varreduras, a composição do que está aberto e o grafo de um pacote.

## Fora do primeiro corte

- API no ar, token de teste e prova de autorização entre dois usuários.
- Conta na nuvem, painel online e envio do repositório para terceiros.
- Modelo de linguagem decidindo se algo é falha, ou escrevendo correção.
- Varredura genérica de CVE, segredo ou vulnerabilidade de biblioteca como produto. Essas listas já existem. O Rastro não as reescreve.
- Pentest, teste em produção e relatório de auditoria.

## Glossário

| Termo | Significado |
| --- | --- |
| Rastro | Caminho de um pacote até os módulos, jobs e arquivos de configuração que ele alcança |
| Quadro | Conjunto de itens da pasta analisada, com dono, estado e histórico entre varreduras |
| Varredura | Uma leitura da pasta num instante. A seguinte compara com a anterior |
| Item | Um achado com arquivo e linha. Sem isso, não entra no quadro |
| Aceito | Item que permanece de propósito. Continua visível e não conta como risco residual a tratar |
