# Telas do Rastro

Mockups estáticos das telas, já na versão escolhida. Cada arquivo mostra uma tela. Onde há mais de um bloco, os seguintes são estados da mesma tela, não alternativas. Todos os dados são fictícios e o mesmo projeto, Loja Online, aparece em todas.

Como ver: abra [`index.html`](index.html) no navegador. Não precisa de servidor nem de build.

| Tela | Arquivo | O que mostra |
| --- | --- | --- |
| Início | [inicio.html](inicio.html) | Lista em tabela, o diálogo de novo projeto e a tela vazia |
| Projeto | [projeto.html](projeto.html) | Pastas e, sob Análises, quatro blocos. A lista numerada abre e recolhe no clique. Cada relatório tem o botão Modelo. Só a auditoria da revisão de código aceita Analisar |
| Progresso | [progresso.html](progresso.html) | A etapa, as pastas que estão nela e a lista ao vivo dos arquivos. A confirmação de cancelar e o aviso de análise já em andamento |
| Pasta | [pasta.html](pasta.html) | Achados da pasta, com risco, regra e gaveta |
| Geral | [geral.html](geral.html) | Direção da auditoria e os achados do projeto |
| Comparação | [comparacao.html](comparacao.html) | Entrou, saiu, permanece |
| Gráficos | [graficos.html](graficos.html) | Contagem por risco e por relatório do bloco |
| Modelos | [modelos.html](modelos.html) | Cadastro da chave. A escolha do modelo fica no botão de cada relatório |

## Escolha dos gráficos

Decidida em 19 nov 2026. O desenho de cada tela está na tabela acima.

| Tela | Escolha | Por quê |
| --- | --- | --- |
| Pasta | Lista e gaveta | A linha é o achado. A gaveta mostra a regra, o risco e o lugar. |
| Geral | [Versão escolhida](geral.html#escolha) | A direção e a lista de achados do projeto. |
| Gráficos | Contagens | Por risco e por relatório do bloco. O eixo começa em zero. O número tem a lista atrás. |
| Início, Projeto, Progresso, Comparação | Sem bloco de gráfico | O número fica na lista. A comparação explica a linha: o que entrou, saiu ou permanece. |

## Escolha da tela

Decidida em 19 nov 2026. O HTML mostra só esta versão. As opções que ficaram de fora estão no histórico do Git.

| Tela | Opção | O que vem junto |
| --- | --- | --- |
| Início | A, lista em tabela | O diálogo de novo projeto (B) e a tela vazia com validação do caminho (C) são estados desta mesma tela. |
| Projeto | C, resumo e pastas com estado | Quatro blocos recolhíveis. A lista de relatórios recua em relação ao nome do bloco. Em cada um, a auditoria é o 1. Só a auditoria da revisão de código aceita Analisar. Desenvolvimento seguro, banco de dados e acessibilidade aparecem inteiros e desabilitados. Os botões Analisar têm a mesma largura, e os botões Modelo também. O diálogo do modelo é um estado desta tela. Retirar e reativar pasta continuam no produto. Esta tela não desenha esses botões. |
| Modelos | Cadastro da chave | Fornecedor, nome e chave. A temperatura fica no botão Modelo de cada relatório. |
| Progresso | A, etapa e pastas | A etapa é coleta, processamento, resposta ou conferência. Na etapa atual mais de uma pasta pode estar lendo. A lista ao vivo traz o passo, a pasta e o caminho, sem o conteúdo do arquivo. O aviso de análise já em andamento e a confirmação de cancelar são estados desta tela. |
| Comparação | C, acordeão por pasta e geral | O que entrou e o que saiu aparece aberto. O que permanece fica recolhido. |
| Pasta | Lista e gaveta | A gaveta traz a regra, o risco, qual dos seis, o arquivo e a linha. |
| Geral | [Versão escolhida](geral.html#escolha) | Direção e achados. |
| Gráficos | Contagens da auditoria conjunta | Por risco e por relatório do bloco. Abrem a partir do resultado. |

## Regras aplicadas

- Flat: sem gradiente e sem sombra. Abaixo de 768px os blocos empilham. O celular não é alvo. A janela do produto não tem barra de endereço nem abas. Estes mockups, sim, se abrem no navegador.
- Texto base de 20px. Rótulo, legenda e eixo ficam em 18px ou mais. A página usa a largura da janela.
- Cores de risco: alto em âmbar, médio em vermelho, baixo em cinza, saiu em verde. A cor nunca é o único sinal: toda etiqueta tem texto.
- Gráficos do mesmo bloco têm a mesma altura e o mesmo estilo de eixo. Eixos e unidades sempre rotulados. O desenho estica com a janela. A letra do gráfico fica no tamanho do resto da tela.
- Tooltip em tudo que não se explica sozinho: etiquetas, filtros, botões, cabeçalhos, números-resumo, legendas e título de gráfico (ícone "i"). Aparece com mouse, teclado e toque.
- Cada tela abre com uma frase que diz o que ela mostra, para quem não é da área.
- O aviso breve tem faixa própria no rodapé e não cobre conteúdo.

## Vocabulário na tela

| Termo | Significado para quem lê |
| --- | --- |
| Achado | Uma regra do bloco que o código quebrou, com arquivo e linha |
| Alto, Médio, Baixo | Alcance do achado |
| Entrou, Saiu, Permanece | Comparação com a auditoria anterior: novo, não apareceu de novo, a mesma identidade |
| Não verificado | Nota da execução. Não é achado |

## Manutenção

`base.css` guarda os tokens e os componentes. Cada tela só monta a página. Mudou um componente, muda no `base.css` e confere nas 7 telas.
