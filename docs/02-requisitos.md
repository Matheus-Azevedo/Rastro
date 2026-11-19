# Requisitos

**Data:** 2026-11-19  
**Estado:** primeiro corte

Os requisitos descrevem comportamento. Detalhe de tela está em [04 — modelo do quadro e dashboard](04-modelo-do-quadro-e-dashboard.md). Stack e camadas estão em [03 — arquitetura](03-arquitetura-e-stack.md).

## Funcionais

### RF-001 — Projeto

A pessoa cria um projeto com um nome e pelo menos uma pasta. O nome é único nesta máquina. O caminho é uma pasta que já está no disco. O Rastro não clona repositório e não pede credencial de hospedagem.

### RF-002 — Pastas do projeto

A pessoa acrescenta ou retira pasta. Retirar tira a pasta das próximas execuções. As execuções antigas continuam abríveis, com a marca de que a pasta não faz mais parte do projeto.

### RF-003 — A mesma pasta em dois projetos

O mesmo caminho pode entrar em outro projeto. Varrer um não altera o quadro do outro.

### RF-004 — Relatório

Dentro do projeto, a pessoa escolhe o relatório. No primeiro corte a lista tem uma opção: o raio de explosão. Outro relatório só aparece depois de especificado com critério e dashboard próprios.

### RF-005 — Uma execução, todas as pastas

Ao escolher o raio, a execução lê todas as pastas daquele projeto. No primeiro corte não há varredura de uma pasta só.

### RF-006 — Progresso

Durante a análise a tela mostra qual pasta está sendo lida e qual etapa: Maven, Gradle, npm, CI, configuração. O geral só é calculado quando todas as pastas daquela execução terminaram.

### RF-007 — Cancelar

A pessoa pode cancelar durante a análise. O que já foi lido é descartado. O histórico só recebe a execução que terminou.

### RF-008 — Uma análise por vez

O processo só varre um projeto de cada vez. Um segundo clique, no mesmo projeto ou em outro, é recusado enquanto a análise atual não termina ou não é cancelada.

### RF-009 — O que a varredura lê

Quando existirem, lê manifesto, lockfile, workflow de CI e configuração versionada. Arquivo ausente não é erro. A execução segue com o que encontrou.

Declaração direta é dependência, plugin, parent e ação ou imagem de CI escritos no manifesto ou no workflow. O que o lockfile fixa também entra, ligado à pasta que contém o lockfile.

Configuração vira item quando declara coordenada, imagem ou registro. Ajuste de aplicação sem isso não entra no quadro.

### RF-010 — Raio

O quadro guarda a declaração direta, com arquivo e linha. O dashboard percorre a cadeia. Se o app depende de B e B depende de C, C alcança o app. Módulos na mesma pasta ficam no dashboard dessa pasta.

### RF-011 — Dashboard geral

Com uma pasta, a análise abre o dashboard dela. Com duas ou mais, cada pasta tem o seu e existe um dashboard geral.

O geral recebe a ligação em que a pasta A declara uma dependência cujo nome é a identidade que a pasta B publica. npm usa o `name` do `package.json`. Maven e Gradle usam `groupId:artifactId` do módulo. Workflow de CI não publica identidade.

A ligação existe mesmo se as versões forem diferentes. A diferença de versão aparece na aresta. Dependência de terceiro fica só no dashboard da pasta que a declara. O geral não repete o grafo inteiro de cada pasta. O geral soma os estados dos itens das pastas.

### RF-012 — Item

Cada item guarda a pasta cadastrada, o ecossistema, o nome, a versão, o arquivo e a linha. A identidade é pasta + ecossistema + nome + arquivo + linha. Duas pastas com o mesmo arquivo e o mesmo pacote são dois itens.

Quando o arquivo inteiro não pode ser lido, o item guarda o caminho e o motivo. A linha fica vazia só nesse caso. A execução continua nas outras pastas. O item de falha usa os mesmos estados.

Um item sem arquivo não entra. Um item sem linha só entra no caso da falha do arquivo inteiro.

### RF-013 — Dono e estado

Cada item da pasta tem um dono (texto livre) e um estado: `aberto`, `aceito` ou `fechado`. Aceitar ou fechar acontece no dashboard da pasta. O estado sobrevive à execução seguinte. O geral não tem um segundo estado.

### RF-014 — Comparação

A comparação é entre as duas últimas execuções terminadas do mesmo projeto e do mesmo relatório. Cada pasta compara com a execução anterior dela: fechou, voltou, permanece. O geral compara as ligações entre pastas nos mesmos três grupos.

Mudou a versão no mesmo arquivo e linha: o item continua e a versão nova fica registrada na execução.

### RF-015 — Tela inicial

A tela inicial lista os projetos. Abrir um projeto mostra as pastas e a lista de relatórios.

## Não funcionais

### RNF-001 — Fica na máquina

A varredura e o quadro rodam na máquina de quem analisa. O processo escuta só em `127.0.0.1`. O conteúdo do repositório analisado não é enviado.

### RNF-002 — Quadro fora do git

O arquivo do quadro não entra no git do Rastro nem no git da pasta analisada.

### RNF-003 — Sem conta

Não há login nem projeto em nuvem neste desenho.

### RNF-004 — Copy

Texto da interface em português. Código interno de requisito não aparece na tela. Identificador de código fica em inglês.

### RNF-005 — Ação visível

Gravar, varrer, aceitar, fechar e cancelar confirmam com aviso breve. O botão em progresso não muda de tamanho.

### RNF-006 — Uma transação por execução

Itens e arestas de uma execução entram no banco juntos, quando ela termina. Queda do processo ou cancelamento não deixa essa execução no banco. Varrer de novo não duplica o item. Atualiza o mesmo item pela identidade e preserva o estado.

### RNF-007 — Migração

O SQLite guarda a versão do esquema. Ao abrir, aplica as migrações em ordem. Migração que já rodou não se edita. Chave estrangeira fica ligada. O instante da execução fica em UTC.

### RNF-008 — Log

Cada linha de log leva o id da execução. O arquivo fica ao lado do SQLite, gira por tamanho e não entra no git. A linha registra etapa, pasta, caminho e motivo. Não registra conteúdo do arquivo analisado.

### RNF-009 — Identificadores

Cada linha do banco tem um UUID gerado na máquina. A identidade de negócio do item é a do RF-012 e é única. O UUID não a substitui.

### RNF-010 — Janela do aplicativo

Ao abrir o Rastro, a tela aparece numa janela só dele, sem barra de endereço e sem abas. O conteúdo continua sendo a aplicação web em `127.0.0.1`.
