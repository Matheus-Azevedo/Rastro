# Telas do Rastro

Mockups estáticos das 7 telas, já na versão escolhida. Cada arquivo mostra uma tela. Onde há mais de um bloco, os seguintes são estados da mesma tela, não alternativas. Todos os dados são fictícios e o mesmo projeto, Loja Online, aparece em todas.

Como ver: abra [`index.html`](index.html) no navegador. Não precisa de servidor nem de build.

| Tela | Arquivo | O que mostra |
| --- | --- | --- |
| Início | [inicio.html](inicio.html) | Lista em tabela, o diálogo de novo projeto e a tela vazia |
| Projeto | [projeto.html](projeto.html) | Resumo, pastas com estado e a lista de análises |
| Progresso | [progresso.html](progresso.html) | Uma linha por pasta, a confirmação de cancelar e o aviso de análise já em andamento |
| Pasta | [pasta.html](pasta.html) | Painel, gráficos, lista e a gaveta do item |
| Geral | [geral.html](geral.html) | Grafo, série do projeto e a tabela de cada ligação |
| Comparação | [comparacao.html](comparacao.html) | Acordeão por pasta e geral |
| Gráficos | [graficos.html](graficos.html) | Série e composição na página; cadeia em camadas a partir do item |

## Escolha dos gráficos

Decidida em 19 nov 2026. O desenho de cada tela está na tabela acima.

| Tela | Escolha | Por quê |
| --- | --- | --- |
| Pasta | Opção A | A linha responde se o risco da pasta está caindo. As duas colunas mostram de onde ele vem. O eixo começa em zero. |
| Geral | [Versão escolhida](geral.html#escolha) | O grafo da opção A e a série da opção C na mesma tela, os dois na mesma largura. A série vai de 38 a 23, com eixo de 0 a 40. |
| Gráficos | Opção A na página; opção B a partir do item | A página mostra a tendência e a composição. A cadeia em camadas abre pelo botão "Ver o grafo" do item. |
| Início, Projeto, Progresso, Comparação | Sem bloco de gráfico | O número fica na lista, ao lado do item. A comparação explica a linha: o que fechou, voltou ou permanece. |

A matriz da opção C em Geral fica de reserva para quando houver muitas ligações e as setas se cruzarem. A árvore da opção C em Gráficos fica de reserva para cadeia funda ou tela estreita.

## Escolha da tela

Decidida em 19 nov 2026. O HTML mostra só esta versão. As opções que ficaram de fora estão no histórico do Git.

| Tela | Opção | O que vem junto |
| --- | --- | --- |
| Início | A, lista em tabela | O diálogo de novo projeto (B) e a tela vazia com validação do caminho (C) são estados desta mesma tela. |
| Projeto | C, resumo e pastas com estado | Retirar e reativar pasta continuam no produto. Esta tela não desenha esses botões. |
| Progresso | A, uma linha por pasta | O aviso de análise já em andamento e a confirmação de cancelar (C) são estados desta tela. |
| Comparação | C, acordeão por pasta e geral | O que fechou e o que voltou aparece aberto. O que permanece fica recolhido. |
| Pasta | A, painel e lista | A gaveta do item, na mesma altura da lista, traz o dono, aceitar, marcar como resolvido e ver o grafo. Esses três botões têm a mesma largura. |
| Geral | [Versão escolhida](geral.html#escolha) | Grafo e série. A tabela da opção B continua sendo o detalhe de cada ligação. |
| Gráficos | A na página; B a partir do item | Já escolhida. |

## Regras aplicadas

- Flat: sem gradiente e sem sombra. Abaixo de 768px os blocos empilham. O celular não é alvo. A janela do produto não tem barra de endereço nem abas. Estes mockups, sim, se abrem no navegador.
- Texto base de 20px. Rótulo, legenda e eixo ficam em 18px ou mais. A página usa a largura da janela.
- Cores de estado: aberto em âmbar, aceito em cinza, fechado em verde, falha em vermelho, ligação entre pastas em azul. A cor nunca é o único sinal: toda etiqueta tem texto.
- Gráficos do mesmo bloco têm a mesma altura e o mesmo estilo de eixo. Eixos e unidades sempre rotulados. O desenho estica com a janela. A letra do gráfico fica no tamanho do resto da tela.
- Tooltip em tudo que não se explica sozinho: etiquetas, filtros, botões, cabeçalhos, números-resumo, legendas e título de gráfico (ícone "i"). Aparece com mouse, teclado e toque.
- Cada tela abre com uma frase que diz o que ela mostra, para quem não é da área.
- O aviso breve tem faixa própria no rodapé e não cobre conteúdo.

## Vocabulário na tela

| Termo | Significado para quem lê |
| --- | --- |
| Item | Algo que a pasta usa de terceiros: biblioteca, automação ou configuração |
| Aberto | Ainda precisa de atenção |
| Aceito | A equipe conhece o risco e decidiu manter |
| Fechado | Já foi resolvido. O botão que leva a esse estado se chama "Marcar como resolvido" |
| Fechou, Voltou, Permanece | Comparação com a análise anterior: resolvido, reapareceu, continua igual |
| Versão usada e versão atual | Em ligação entre pastas, o que a pasta usa e o que a outra pasta fornece |
| Desatualizada | A versão usada é mais antiga que a atual |
| Raio de explosão | Tudo o que é afetado se um componente tiver um problema de segurança |

## Manutenção

`base.css` guarda os tokens e os componentes. Cada tela só monta a página. Mudou um componente, muda no `base.css` e confere nas 7 telas.
