# Relatórios de acessibilidade

**Data:** 2026-11-22  
**Estado:** listado. Fora do primeiro corte. Nenhum relatório deste bloco executa.

Este bloco tem sete relatórios. Seis olham um tipo de barreira. A auditoria é o diagnóstico de saúde do bloco: num clique, percorre as regras dos seis e aponta por onde começar. A barra é WCAG 2.2 nível AA: o fluxo principal se cumpre só com teclado, o leitor de tela ouve o nome e o estado, o texto a 200% continua legível, o contraste do texto normal fica em pelo menos 4,5:1 e o de texto grande e componente fica em pelo menos 3:1.

Cada relatório será um agent quando o bloco for habilitado. O agent aplica as regras deste arquivo e grava o achado. Não altera o repositório analisado, não redesenha a marca e não troca a biblioteca de interface.

Na tela do projeto, os sete ficam numa sublista numerada do bloco Acessibilidade, sob Análises. Um clique no bloco abre ou recolhe a lista. A numeração segue a ordem da lista, com a auditoria em 1. Esse número não é a ordem da varredura. Nenhum relatório aceita o clique de analisar. Cada um aparece com a pergunta, o botão desabilitado e o motivo. Cada relatório tem o botão Modelo. A chave se cadastra na tela Modelos.

Quando o bloco for habilitado, uma execução lê todas as pastas do projeto. O achado guarda a pasta, o arquivo e a linha, e a qual dos seis pertence. Contraste que não deu para calcular fica "não verificado", com o motivo, e não vira item. Menu de aumentar fonte não conta como correção de rótulo, foco ou contraste.

## O que a saúde mostra

Cada achado leva a regra que quebrou, o risco (alto, médio ou baixo), a pasta, o arquivo e a linha. Não leva plano de correção.

## Depois da análise

Ainda não. No futuro, cada relatório gera um prompt completo para ser aplicado no sistema. O piloto deste bloco, quando existir, não gera esse prompt e não escreve correção.

## 1. Teclado e foco

Cada ação da interface funciona só com teclado, com foco visível e sem armadilha.

A saúde aponta fluxo principal que não se completa com Tab, Shift+Tab, Enter, Espaço e Esc; clique em elemento que não é controle e não tem tecla equivalente; `tabindex` maior que 0; foco apagado; autofoco que rouba o foco a cada render; e foco que entra num diálogo e não volta ao controle que abriu. Ordem do Tab que discorda da ordem visual entra como achado. O que está fora da tela não deve receber foco.

**Na lista:** visível, desabilitado. Na tela, é o 2.

## 2. Nome, função e estado

Cada controle tem nome, função e estado perceptíveis sem depender da cor ou do placeholder.

A saúde aponta controle sem nome, placeholder como único rótulo, nome acessível que contradiz o texto visível, imagem informativa sem alternativa, erro de formulário que só aparece na cor ou longe do campo, e estado (aberto, selecionado, pressionado, ocupado) que só muda classe. Ícone decorativo ao lado de texto e ícone que é o único conteúdo do botão seguem regras diferentes: o primeiro se esconde do leitor de tela, o segundo leva nome.

**Na lista:** visível, desabilitado. Na tela, é o 3.

## 3. Leitor de tela e atualização ao vivo

A estrutura da página e as mudanças de conteúdo fazem sentido para um leitor de tela, sem mover o foco a cada novidade.

A saúde aponta `lang` ausente, mais de um título principal, salto de heading, landmark em falta, mensagem nova sem região ao vivo, atualização que rouba o foco, lista repetida que não é lista, e tabela de dados sem cabeçalho associado. Título e placeholder não contam como nome. A página inteira dentro de uma região ao vivo é achado.

**Na lista:** visível, desabilitado. Na tela, é o 4.

## 4. Contraste, zoom e movimento

Texto, componente e movimento respeitam a barra sem redesenhar a marca.

A saúde aponta texto normal abaixo de 4,5:1, texto grande ou componente abaixo de 3:1, estado que depende só da cor, zoom a 200% ou largura de 320px que corta ou exige scroll horizontal da página inteira, viewport que impede ampliar, alvo menor que 24×24px, e animação ou autoplay que continua quando a pessoa pediu menos movimento. Par de cores que não deu para calcular fica "não verificado".

**Na lista:** visível, desabilitado. Na tela, é o 5.

## 5. Componente complexo

Modal, menu, select, editor, gráfico, arrastar, canvas ou leitor de mídia que a tela refez à mão quando a biblioteca já tinha a peça.

A saúde diz o que o componente é, qual peça da biblioteca já cobre, e onde o casoiro diverge do mínimo: foco preso no diálogo, setas no menu, seta nas abas, nome no combobox, nome na barra do editor, tabela ou resumo com os números do gráfico, equivalente por teclado no arrastar, lista com a mesma informação do canvas, e reproduzir e pausar com nome. Sem equivalente na biblioteca, a nota é "não verificado", com o motivo, e não vira item.

**Na lista:** visível, desabilitado. Na tela, é o 6.

## 6. Conteúdo publicado

HTML, cor, imagem ou mensagem que alguém grava e o visitante lê.

A saúde aponta onde o produto injeta HTML, quem grava e se o servidor sanitiza; imagem enviada sem alternativa; e tema configurável cujo par padrão, ou o par que dá para gravar, fica abaixo de 4,5:1. Enfraquecer o sanitizador para deixar o HTML mais rico não é correção e não entra como proposta.

**Na lista:** visível, desabilitado. Na tela, é o 7.

## 7. Auditoria

Será o piloto deste bloco, quando ele for habilitado. A pergunta é uma só: qual é a saúde deste bloco e por onde começar.

O agent percorre as regras dos outros seis, nesta ordem: teclado e foco, nome, função e estado, leitor de tela, contraste, zoom e movimento, componente complexo, conteúdo publicado. Ao fim de cada um, anota os achados na sessão antes de passar ao próximo. O SQLite recebe todos juntos quando a análise termina. Não espera que esses seis tenham sido executados sozinhos.

Cada achado leva a regra que quebrou, o risco, a pasta, o arquivo e a linha, e a qual dos seis pertence. No topo, o que impede teclado ou leitor de tela, e qual relatório do bloco olhar primeiro. O que depender de pixel sem tela observável fica "não verificado", com o motivo.

**Na lista:** visível, desabilitado. Na tela, é o 1.

## Referências

- [01 — visão e escopo](01-visao-e-escopo.md)
- [02 — requisitos](02-requisitos.md) (RF-004)
- [06 — relatórios de revisão de código](06-relatorios-revisao-de-codigo.md) — o bloco que executa no primeiro corte
