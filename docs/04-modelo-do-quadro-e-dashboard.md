# Modelo do quadro e dashboard

**Data:** 2026-11-19  
**Estado:** primeiro corte

O quadro é um arquivo SQLite na máquina. Não vai para o git. Há um arquivo por máquina, com todos os projetos.

Cada linha tem um UUID. A identidade de negócio do item é outra coluna única: pasta + ecossistema + nome + arquivo + linha.

## Projeto

| Campo | Notas |
| --- | --- |
| id | UUID |
| nome | Único nesta máquina |
| criado em | UTC |

O projeto só existe com pelo menos uma pasta.

## Pasta

| Campo | Notas |
| --- | --- |
| id | UUID |
| projeto | Projeto dono |
| caminho | Caminho absoluto na máquina |
| ativa | Sai das próximas execuções quando retirada. O histórico permanece |

O mesmo caminho pode existir em outro projeto.

## Execução

| Campo | Notas |
| --- | --- |
| id | UUID. Também vai em cada linha de log dessa execução |
| projeto | Projeto varrido |
| relatório | No primeiro corte, `raio` |
| instante | UTC, quando terminou |
| estado | `terminada`. Execução cancelada ou interrompida não é gravada |

Uma execução terminada grava itens e arestas numa transação.

## Item

| Campo | Notas |
| --- | --- |
| id | UUID |
| identidade | Pasta + ecossistema + nome + arquivo + linha |
| ecossistema | `maven`, `gradle`, `npm`, `ci`, `config` |
| nome | Pacote, plugin, job, imagem ou chave |
| versão | Vista na última execução. Pode mudar sem criar outro item |
| arquivo | Caminho relativo à pasta |
| linha | Vazia só quando o arquivo inteiro não pôde ser lido |
| motivo | Preenchido no item de falha |
| dono | Texto livre. Vazio até alguém assumir |
| estado | `aberto`, `aceito` ou `fechado` |

O estado mora aqui. Aceitar ou fechar atualiza este registro.

## Declaração e aresta

A declaração direta guarda arquivo e linha na pasta que a escreveu. A aresta do raio liga uma coordenada à que ela alcança, dentro da pasta ou até a identidade publicada por outra pasta do mesmo projeto.

Identidade publicada: `name` do `package.json`, ou `groupId:artifactId` do módulo Maven ou Gradle. CI não publica identidade.

A aresta entre pastas existe mesmo com versões diferentes. A diferença fica registrada na aresta.

Uma aresta sem arquivo e linha não entra. O geral não cria um segundo item nem um segundo estado.

## Estados

- **Aberto.** Apareceu e ninguém aceitou nem fechou. Inclui o item de falha.
- **Aceito.** Permanece de propósito. Visível. Fora da contagem de risco residual.
- **Fechado.** A execução seguinte não encontrou a mesma identidade, ou a pessoa marcou fechado.

Se a identidade volta depois de fechada, o item reabre e a comparação o lista em "voltou".

## Telas

### Início

Lista dos projetos. Criar projeto pede nome e a primeira pasta.

### Projeto

Pastas cadastradas e a lista de relatórios. No primeiro corte, o raio.

### Progresso

Pasta atual e etapa. Cancelar descarta a execução. Um segundo início, em qualquer projeto, é recusado enquanto esta análise não termina.

### Pasta

Painel com a série e a composição, depois a lista. Clicar na linha abre a gaveta do item, na mesma altura da lista. Nela ficam o dono, aceitar, marcar como resolvido e o caminho até o grafo. Esses três botões têm a mesma largura. Filtro por estado, dono e ecossistema.

### Geral

Só quando o projeto tem duas ou mais pastas. Ligações entre pastas e a soma dos estados. Sem o grafo inteiro de cada pasta.

### Comparação

As duas últimas execuções terminadas do mesmo projeto e do mesmo relatório. Por pasta, e no geral: fechou, voltou, permanece.

### Gráficos

Leem o quadro da tela em que estão.

- Risco residual da pasta: itens abertos a cada execução.
- Composição do que está aberto, por ecossistema.
- Estado: aberto, aceito, fechado.
- Grafo da pasta: a cadeia a partir de um item, até o arquivo e a linha.
- No geral: ligações entre pastas e o total de abertos do projeto.

## O que não aparece

Placar de uma execução isolada, ranking de ferramenta e total sem lista por trás.
