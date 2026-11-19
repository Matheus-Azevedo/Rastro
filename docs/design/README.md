# Telas do Rastro

Mockups estáticos das 7 telas, com três opções (A, B e C) por tela. Servem para escolher a direção antes de existir `web/`. Todos os dados são fictícios e o mesmo projeto, Loja Online, aparece em todas.

Como ver: abra [`index.html`](index.html) no navegador. Não precisa de servidor nem de build.

| Tela | Arquivo | A | B | C |
| --- | --- | --- | --- | --- |
| Início | [inicio.html](inicio.html) | Lista em tabela | Cards e diálogo de novo projeto | Primeiro uso com validação do caminho |
| Projeto | [projeto.html](projeto.html) | Pastas e relatório lado a lado | Abas Pastas, Relatórios, Execuções | Resumo e pastas com estado |
| Progresso | [progresso.html](progresso.html) | Uma linha por pasta com etapas | Etapas da pasta atual e registro | Compacto, recusa e confirmação de cancelar |
| Pasta | [pasta.html](pasta.html) | Painel e gráficos, depois a lista | Tabela com gaveta do item | Lista agrupada por estado |
| Geral | [geral.html](geral.html) | Grafo entre pastas | Tabela de ligações e quadro por pasta | Matriz e série do projeto |
| Comparação | [comparacao.html](comparacao.html) | Três colunas | Tabela única com filtro | Acordeão por pasta e geral |
| Gráficos | [graficos.html](graficos.html) | Série e composição | Grafo em camadas da cadeia | Árvore recolhível |

A opção escolhida por tela ainda não foi decidida. Quando for, ela entra aqui e vira referência da change de `web/`.

## Regras aplicadas

- Flat: sem gradiente e sem sombra. Mobile first, com ajustes em 640px e 768px.
- Cores de estado: aberto em âmbar, aceito em cinza, fechado em verde, falha em vermelho, ligação entre pastas em azul. A cor nunca é o único sinal: toda etiqueta tem texto.
- Gráficos do mesmo bloco têm a mesma altura e o mesmo estilo de eixo. Eixos e unidades sempre rotulados.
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
