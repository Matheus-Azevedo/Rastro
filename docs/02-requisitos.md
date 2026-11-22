# Requisitos

**Data:** 2026-11-22  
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

Dentro do projeto, a pessoa vê a lista de relatórios sob Análises. Um clique no bloco abre ou recolhe a lista. Cada relatório tem a configuração do próprio modelo. O cadastro da chave fica noutra tela.

No bloco de revisão de código são sete, numerados na ordem em que aparecem, com a auditoria conjunta em 1. Só a auditoria conjunta pode ser executada. Os outros aparecem desabilitados. Critério em [06](06-relatorios-revisao-de-codigo.md). Cada relatório desse caderno, e dos três seguintes, guarda a leitura da saúde e as regras que o prompt de correção terá de respeitar. O piloto não gera esse prompt. Detalhe da LLM em [05](05-plataforma-de-agents.md).

Desenvolvimento seguro (sete), banco de dados (oito) e acessibilidade (sete) aparecem na mesma lista. A auditoria de cada um fica em 1. Nenhum relatório desses blocos pode ser executado. Critério em [07](07-relatorios-desenvolvimento-seguro.md), [08](08-relatorios-banco-de-dados.md) e [09](09-relatorios-acessibilidade.md).

### RF-005 — Uma execução, todas as pastas

Ao escolher o relatório habilitado, a execução lê todas as pastas daquele projeto. O achado guarda a pasta. No primeiro corte não há varredura de uma pasta só.

### RF-006 — Progresso

Durante a análise a tela mostra a etapa, as pastas que estão nela e a lista de arquivos que o agent está listando, lendo ou conferindo. O conteúdo do arquivo não aparece. Mais de uma pasta pode estar na mesma etapa. A etapa seguinte começa quando todas terminaram a atual. O geral só é calculado quando a execução termina.

### RF-007 — Cancelar

A pessoa pode cancelar durante a análise. O que já foi lido é descartado. O histórico só recebe a execução que terminou.

### RF-008 — Uma análise por vez

O processo só varre um projeto de cada vez. Um segundo clique, no mesmo projeto ou em outro, é recusado enquanto a análise atual não termina ou não é cancelada.

### RF-009 — O que a varredura lê

O relatório declara o que lê. Arquivo ausente não é erro. A execução segue com o que encontrou.

### RF-010 — Dashboard geral

Com uma pasta, a análise abre os achados dela. Com duas ou mais, cada pasta tem o seu e existe um dashboard geral.

O geral mostra a direção da auditoria (qual dos seis olhar primeiro) e os achados do projeto. Não cria um segundo item.

### RF-011 — Item

Cada item guarda a pasta, qual dos seis relatórios do bloco, a regra que quebrou, o risco (alto, médio ou baixo), o arquivo e a linha. A identidade é pasta + relatório do bloco + arquivo + linha. O risco pode mudar sem criar outro item.

Quando o arquivo inteiro não pode ser lido, o item guarda o caminho e o motivo. A linha fica vazia só nesse caso. A execução continua nas outras pastas.

Um item sem arquivo não entra. Um item sem linha só entra no caso da falha do arquivo inteiro. "Não verificado" é nota da execução, com o motivo, e não vira item.

### RF-012 — Comparação

A comparação é entre as duas últimas execuções terminadas da auditoria conjunta no mesmo projeto. Cada pasta compara com a execução anterior dela: entrou, saiu, permanece. O geral compara os mesmos três grupos.

Entrou: a identidade não estava na execução anterior. Saiu: estava e não está. Permanece: a mesma identidade, e o risco novo fica registrado se mudou.

### RF-013 — Tela inicial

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

Gravar, varrer e cancelar confirmam com aviso breve. O botão em progresso não muda de tamanho.

### RNF-006 — Uma transação por execução

Os itens de uma execução entram no banco juntos, quando ela termina. Queda do processo ou cancelamento não deixa essa execução no banco. Varrer de novo não duplica o item. Atualiza o mesmo item pela identidade e registra o risco novo.

### RNF-007 — Migração

O SQLite guarda a versão do esquema. Ao abrir, aplica as migrações em ordem. Migração que já rodou não se edita. Chave estrangeira fica ligada. O instante da execução fica em UTC.

### RNF-008 — Log

Cada linha de log leva o id da execução. O arquivo fica ao lado do SQLite, gira por tamanho e não entra no git. A linha registra etapa, pasta, caminho e motivo. Não registra conteúdo do arquivo analisado.

### RNF-009 — Identificadores

Cada linha do banco tem um UUID gerado na máquina. A identidade de negócio do item é a do RF-011 e é única. O UUID não a substitui.

### RNF-010 — Janela do aplicativo

Ao abrir o Rastro, a tela aparece numa janela só dele, sem barra de endereço e sem abas. O conteúdo continua sendo a aplicação web em `127.0.0.1`.
