# Relatórios de acessibilidade

**Data:** 2026-11-22  
**Estado:** listado. Fora do primeiro corte. Nenhum relatório deste bloco executa.

Este bloco tem sete relatórios. Seis olham um tipo de barreira. Cada um será um agent quando o bloco for habilitado: responde uma pergunta e orquestra coleta, processamento, resposta e conferência. A auditoria é o diagnóstico de saúde do bloco: num clique, chama os seis e aponta por onde começar. A barra é WCAG 2.2 nível AA: o fluxo principal se cumpre só com teclado, o leitor de tela ouve o nome e o estado, o texto a 200% continua legível, o contraste do texto normal fica em pelo menos 4,5:1 e o de texto grande e componente fica em pelo menos 3:1.

Cada relatório será um agent quando o bloco for habilitado. O agent aplica as regras deste arquivo e grava o achado. Não altera o repositório analisado, não redesenha a marca e não troca a biblioteca de interface.

Na tela do projeto, os sete ficam numa sublista numerada do bloco Acessibilidade, sob Análises. Um clique no bloco abre ou recolhe a lista. A numeração segue a ordem da lista, com a auditoria em 1. Esse número não é a ordem da varredura. Nenhum relatório aceita o clique de analisar. Cada um aparece com a pergunta, o botão desabilitado e o motivo. Cada relatório tem o botão Modelo. A chave se cadastra na tela Modelos.

Quando o bloco for habilitado, uma execução lê todas as pastas do projeto. O achado guarda a pasta, o arquivo e a linha, e a qual dos seis pertence. Contraste que não deu para calcular fica "não verificado", com o motivo, e não vira item. Menu de aumentar fonte não conta como correção de rótulo, foco ou contraste.

## O que a saúde mostra

Cada achado leva a regra que quebrou, o risco (alto, médio ou baixo), a pasta, o arquivo e a linha. Não leva plano de correção.

## Depois da análise

Ainda não há prompt de aplicação. As regras que esse prompt terá de respeitar já estão em cada relatório abaixo. O piloto deste bloco, quando existir, não gera esse prompt, não escreve correção, não redesenha a marca e não troca a biblioteca de interface. A correção, quando existir, é uma tela por passo.

## 1. Teclado e foco

Cada ação da interface funciona só com teclado, com foco visível e sem armadilha.

A saúde aponta fluxo principal (entrar, ação primária da tela, abrir e fechar painel, enviar, cancelar) que não se completa com Tab, Shift+Tab, Enter, Espaço e Esc; clique em `div`, `span` ou `img` que não é `button`, `a` ou `input` e não tem tecla equivalente; `tabindex` maior que 0; foco apagado (`outline: none`, `outline: 0` ou sombra que substitui o indicador); autofoco que rouba o foco a cada render; e foco que entra num modal, menu, iframe ou widget e não volta, com Esc ou Tab, ao controle que abriu. Ordem do Tab que discorda da ordem visual entra como achado. O que está fora da tela não deve receber foco. Ao abrir um diálogo, o foco vai para dentro. Ao fechar, volta ao controle que abriu. O fundo não recebe Tab enquanto o diálogo estiver aberto. Se a mesma navegação se repete em toda página, falta o atalho de ir para o conteúdo como primeiro foco. Tela que é um único bloco não ganha esse atalho.

Quando o prompt de correção existir, ele usa o elemento nativo (`button`, `a`, `input`). `role="button"` num `span` só se o componente da biblioteca já for assim e não houver substituto. Não muda texto visível, cor de marca nem fluxo. Não instala plugin de teste sem confirmação da pessoa.

**Na lista:** visível, desabilitado. Na tela, é o 2.

## 2. Nome, função e estado

Cada controle tem nome, função e estado perceptíveis sem depender da cor ou do placeholder.

A saúde aponta controle sem nome (botão só de ícone, link sem texto, input, select, imagem), placeholder como único rótulo, nome acessível que contradiz o texto visível, imagem informativa sem alternativa ou decorativa com alternativa longa, erro de formulário que só aparece na cor ou longe do campo (sem `aria-invalid` e sem o id do erro ligado ao campo), e estado (aberto, selecionado, pressionado, ocupado, desabilitado) que só muda classe. O nome anunciado é o texto que a pessoa vê. Se o visível já chega, duplicar com `aria-label` é achado. Campo obrigatório e mensagem de erro ficam no próprio campo. No envio, o foco vai ao primeiro campo inválido. Ícone decorativo ao lado de texto se esconde do leitor de tela. Ícone que é o único conteúdo do botão leva nome.

Quando o prompt de correção existir, ele não reescreve o texto do produto para melhorar o nome e não troca a biblioteca de componentes.

**Na lista:** visível, desabilitado. Na tela, é o 3.

## 3. Leitor de tela e atualização ao vivo

A estrutura da página e as mudanças de conteúdo fazem sentido para um leitor de tela, sem mover o foco a cada novidade.

A saúde aponta `lang` ausente, mais de um título principal, salto de heading, landmark em falta (`header`, `nav`, `main`), mensagem nova, toast, erro, vazio ou "a carregar" sem região ao vivo, atualização que rouba o foco, lista de mensagens ou itens repetidos que não é lista nem log, e tabela de dados sem cabeçalho de coluna associado. Novidade de chat ou lista usa região educada (`polite`). `alert` só para erro que impede continuar. Mensagem que chega não rouba o foco se a pessoa não acabou de enviá-la. Título e placeholder não contam como nome. Tooltip que só abre no hover e não recebe foco é achado. Conteúdo que aparece e some (spinner, badge, não lido) precisa de texto ou estado, não só cor ou animação. A página inteira dentro de uma região ao vivo é achado. Role que contradiz o elemento nativo (botão com `role="button"`) também.

Quando o prompt de correção existir, ele não envolve a página inteira em `aria-live`.

**Na lista:** visível, desabilitado. Na tela, é o 4.

## 4. Contraste, zoom e movimento

Texto, componente e movimento respeitam a barra sem redesenhar a marca.

A saúde aponta texto normal abaixo de 4,5:1, texto grande (18px, ou 14px em negrito) abaixo de 3:1, e borda, ícone funcional ou foco abaixo de 3:1, com arquivo, linha e as duas cores. Estado que depende só da cor (erro, não lido, ativo, desligado) é achado: texto, ícone ou padrão entram além da cor, e a cor permanece. Zoom do browser a 200% e largura de 320px CSS que corta, sobrepõe ou exige scroll horizontal da página inteira é achado. Painel flutuante pode rolar por dentro. Viewport com `user-scalable=no` ou `maximum-scale=1` é achado. Alvo clicável menor que 24×24px CSS também, salvo a exceção do WCAG 2.2 escrita no plano. Animação, autoplay de vídeo ou áudio e carrossel que continuam quando a pessoa pediu menos movimento (`prefers-reduced-motion: reduce`) são achado. A informação continua presente e nada reproduz sozinho. O controle de pausa fica no teclado. Par de cores que não deu para calcular fica "não verificado", sem chute.

Quando o prompt de correção existir, ele pinta no token ou na classe que já pinta o componente. Não espalha cor nova em estilo inline, não troca a paleta toda e não usa `!important` para forçar fonte.

**Na lista:** visível, desabilitado. Na tela, é o 5.

## 5. Componente complexo

Modal, menu, select, editor, gráfico, arrastar, canvas ou leitor de mídia que a tela refez à mão quando a biblioteca já tinha a peça.

A saúde diz o que o componente é (diálogo, menu, abas, combobox, editor, gráfico, arrastar, canvas, mídia) e qual peça da biblioteca já cobre. Se a tela reimplementou por cima, isso é o achado. O mínimo: diálogo com foco dentro, Esc fecha, fundo inerte e nome vindo do título; menu com setas no item e Esc, ou então botões normais sem `role="menu"`; abas em que a seta troca e o Tab sai do cabeçalho para o painel; combobox com nome do campo, lista e opção selecionada anunciados; editor rico com nome em cada botão da barra e rótulo no campo; gráfico com tabela ou resumo em texto com os mesmos números; arrastar com equivalente por teclado ou por botões; canvas ou quadro de nós com a mesma informação numa lista ou formulário; áudio ou vídeo com nome em reproduzir e pausar, sem autoplay com som. Focus trap caseiro que diverge do modal da biblioteca é achado. Sem equivalente na biblioteca, a nota é "não verificado", com o motivo, e não vira item.

Quando o prompt de correção existir, o plano volta a usar a peça da biblioteca. Não se implementa focus trap caseiro se o modal da biblioteca já o faz. Cada passo deixa o uso com rato como está hoje. Não se atualiza a biblioteca de interface nesta tarefa e não se instala design system novo. Sem equivalente, a correção para.

**Na lista:** visível, desabilitado. Na tela, é o 6.

## 6. Conteúdo publicado

HTML, cor, imagem ou mensagem que alguém grava e o visitante lê.

A saúde aponta onde o produto injeta HTML (`v-html`, `innerHTML`, markdown, template de e-mail, cartão, campanha), quem grava (admin, agent, visitante) e se o servidor sanitiza. Para cada tipo, diz o que o leitor de tela recebe se a mensagem for só imagem, só emoji ou HTML sem texto. Imagem enviada pelo autor precisa de alternativa. Decorativa fica com alternativa vazia. Se o produto deixa escolher cor de fundo e de texto, calcula o contraste do par padrão e diz se o par escolhido pode gravar abaixo de 4,5:1. Enfraquecer o sanitizador para deixar o HTML mais rico não é correção e não entra como proposta. Exportação (PDF, planilha) não é a única via de ler o dado se a tela já mostra a tabela.

Quando o prompt de correção existir, o aviso no formulário de tema vem antes de gravar, e o padrão já passa 4,5:1. Bloquear a gravação fica para a pessoa decidir. PDF etiquetado só se a pessoa pedir. A correção não muda o texto das mensagens já gravadas e não altera a regra de negócio do tema. Uma origem de conteúdo por passo.

**Na lista:** visível, desabilitado. Na tela, é o 7.

## 7. Auditoria

Será o piloto deste bloco, quando ele for habilitado. A pergunta é uma só: qual é a saúde deste bloco e por onde começar.

O agent da auditoria chama o agent de cada relatório, nesta ordem: teclado e foco, nome, função e estado, leitor de tela, contraste, zoom e movimento, componente complexo, conteúdo publicado. Não reaplica a pergunta deles. As regras de correção de cada relatório ficam para o prompt futuro. Esta passagem só lê. Ao fim de cada um, anota os achados na sessão antes de passar ao próximo. No fim, escreve o diagnóstico. O SQLite recebe todos juntos quando a análise termina. Não espera que esses seis tenham sido executados sozinhos.

Cada achado leva a regra que quebrou, o risco, a pasta, o arquivo e a linha, e a qual dos seis pertence. No topo, o que impede teclado ou leitor de tela, e qual relatório do bloco olhar primeiro. O que depender de pixel sem tela observável fica "não verificado", com o motivo.

**Na lista:** visível, desabilitado. Na tela, é o 1.

## Referências

- [01 — visão e escopo](01-visao-e-escopo.md)
- [02 — requisitos](02-requisitos.md) (RF-004)
- [06 — relatórios de revisão de código](06-relatorios-revisao-de-codigo.md) — o bloco que executa no primeiro corte
