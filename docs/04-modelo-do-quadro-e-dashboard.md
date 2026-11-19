# Modelo do quadro e dashboard

**Data:** 2026-11-19  
**Estado:** primeiro corte

## Quadro

O quadro é um arquivo SQLite na máquina. Não vai para o git.

### Projeto

| Campo | Notas |
| --- | --- |
| id | Identificador local |
| nome | Nome da pasta, editável |
| caminho | Caminho absoluto na máquina |

### Varredura

| Campo | Notas |
| --- | --- |
| id | Identificador local |
| projeto | Projeto varrido |
| instante | Quando a leitura terminou |

### Item

| Campo | Notas |
| --- | --- |
| id | Estável entre varreduras: ecossistema + nome + arquivo + linha |
| ecossistema | `maven`, `gradle`, `npm`, `ci`, `config` |
| nome | Nome do pacote, plugin, job ou chave |
| versão | Versão vista na última varredura. Pode mudar sem criar outro item |
| arquivo | Caminho relativo à pasta do projeto |
| linha | Linha no arquivo |
| dono | Texto livre. Vazio até alguém assumir |
| estado | `aberto`, `aceito` ou `fechado` |

### Elo

| Campo | Notas |
| --- | --- |
| origem | Item de que se parte |
| destino | Item alcançado |
| arquivo | Onde a ligação foi declarada |
| linha | Linha dessa declaração |

Um elo sem arquivo e linha não entra.

## Estados

- **Aberto.** Apareceu e ninguém aceitou nem fechou.
- **Aceito.** Permanece de propósito. Visível. Fora da contagem de risco residual.
- **Fechado.** A varredura seguinte não encontrou a mesma identidade, ou a pessoa marcou fechado.

Se a identidade volta depois de fechada, o item reabre e a comparação o lista em "voltou".

## Telas

### Início

Caminho da pasta, botão de varrer e o resumo da última varredura: abertos, aceitos, fechados nesta comparação.

### Quadro

Lista dos itens. Filtro por estado, dono e ecossistema. Cada linha abre o item.

### Item

Nome, versão, arquivo, linha, dono, estado e a lista de elos. Ações: aceitar, fechar, gravar dono.

### Comparação

Três grupos da varredura atual contra a anterior: fechou, voltou, permanece aberto.

### Gráficos

Leem o quadro. Não têm contagem própria.

- Risco residual: itens abertos a cada varredura.
- Composição do que está aberto, por ecossistema.
- Estado: aberto, aceito, fechado.
- Grafo de um item: quem ele alcança, clicável até o arquivo e a linha.

## O que não aparece

Placar de uma execução isolada, ranking de ferramenta e total sem lista por trás.
