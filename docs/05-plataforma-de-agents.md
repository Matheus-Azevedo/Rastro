# Plataforma de agents

**Data:** 2026-11-20  
**Estado:** fechado nesta conversa. A visão, os requisitos, a arquitetura e o [ADR-001](adr/ADR-001-app-local-quadro-em-arquivo.md) ainda descrevem o primeiro corte sem agent. Aplicar este arquivo atualiza esses documentos.

## O que o Rastro passa a ser

O Rastro é a plataforma. Cada diagnóstico é um agent com uma capacidade registrada nela. O raio de explosão é a primeira capacidade, não o produto inteiro.

A plataforma guarda o projeto e as pastas, abre a execução no clique, mostra o progresso, cancela, grava o quadro no SQLite e serve o dashboard. Também é dela o que todo agent usa no disco: ler arquivo, citar arquivo e linha, validar se essa linha existe e gravar numa transação só.

Uma capacidade responde uma pergunta só. Ela declara o nome, a pergunta, as ferramentas que pode usar, o que grava no quadro, a tela do resultado e o que pode sair da máquina. O agent do relatório não escolhe o modelo e não atravessa a política de saída.

## O clique e o contrato do relatório

O clique em gerar relatório continua. Ele escolhe a capacidade e chama o agent raiz dela.

O contrato gravado continua o do quadro: projeto, pasta, execução, item, declaração e aresta, com dono, estado e histórico. O dashboard de pasta, o geral e a comparação leem esse formato.

No raio, o modelo conduz a leitura e a extração da coordenada (ecossistema, nome, versão, arquivo, linha, declaração direta). O cálculo do raio e da aresta fica em código, a partir dessas coordenadas. O modelo não classifica falha e não escreve correção.

Cada item leva a citação (arquivo e linha) e qual sub-agent a extraiu. Um validador confere se a linha existe no disco antes de gravar. Item sem essa conferência não entra no quadro.

A tela específica muda quando a capacidade produz algo que o dashboard ainda não mostra. A primeira mudança é a citação e o sub-agent que a extraiu.

## O que sai da máquina

Sai só o trecho que a capacidade declarou, cortado pela plataforma antes da chamada.

No raio, sai o texto de manifesto, lockfile, workflow de CI e configuração versionada que declara coordenada, imagem ou registro, com o caminho relativo à pasta e o intervalo de linhas. Lockfile grande não sai inteiro: a plataforma reduz localmente para nome, versão e de quem depende, e envia essa redução.

Ficam na máquina o restante do repositório, o código de aplicação, `node_modules`, `target`, `dist`, binário, `.env`, credencial, chave, histórico de git, o SQLite, dono, estado e o caminho absoluto. O log registra etapa, pasta, caminho e motivo, sem o conteúdo do arquivo. Trecho fora da lista da capacidade não é entregue ao modelo.

Cada capacidade declara a própria lista. A plataforma recusa o resto. A execução continua na máquina de quem analisa.

## Qual LLM

A plataforma aceita mais de um modelo. Na tela de relatórios, cada relatório tem configuração própria. Nela a pessoa escolhe a LLM e os parâmetros que esse modelo expõe, entre eles a temperatura. O agent não escolhe modelo nem parâmetro.

O padrão de temperatura numa capacidade de extração é 0. A pessoa pode alterar. Modelo, parâmetros e temperatura usados ficam registrados na execução. A comparação entre execuções mostra quando algum deles mudou.

As LLMs do Cursor não entram nessa lista. O Cursor não oferece a chamada crua do modelo (completions com ferramenta e temperatura) para um app de fora. O SDK e a CLI rodam o agent do Cursor, com o harness e as ferramentas dele. A assinatura do Cursor não vira chave da porta de modelo do Rastro.

Para o raio, a indicação é um modelo forte em seguir instrução e em chamada de ferramenta: Claude Sonnet no uso corrente, Claude Opus quando o conjunto de manifestos é confuso, Gemini Pro no mesmo papel e Gemini Flash quando o custo pesa mais que o recall. DeepSeek e outro modelo aberto entram pela mesma porta, em API ou local. O resultado não é o mesmo: modelo mais fraco erra coordenada, deixa declaração de fora ou cita linha que o validador descarta. O que o validador descarta não volta. O que o modelo não extraiu não aparece no quadro. Por isso duas execuções com modelos diferentes não contam a mesma história, mesmo com o mesmo trecho enviado.

## Estrutura agentica

O ADK é biblioteca dentro do processo local do Rastro. Agent Runtime, sessão gerenciada e o restante da hospedagem no GCP ficam de fora. Agents, prompts, ferramentas e o contrato de saída são código do Rastro.

Peças da plataforma:

| Peça | Função |
| --- | --- |
| Runner | Uma execução por vez. Cancelar descarta o que já foi lido e a sessão dessa execução |
| Política de saída | Corta o trecho antes da chamada, conforme a lista da capacidade |
| Ferramentas | Funções locais. O agent só vê as da própria capacidade |
| Porta do modelo | Chama o fornecedor configurado com o trecho já filtrado |
| Registro de capacidades | Nome, pergunta, ferramentas, saída, tela e o que pode sair |

No raio, o agent raiz reparte as pastas e não lê arquivo. Sub-agents de ecossistema leem em paralelo. O sub-agent de identidade cruza a declaração de uma pasta com a identidade publicada por outra. O código da plataforma percorre as coordenadas, marca o que cruza pastas e grava uma transação.

Sub-agent que sabe um ecossistema fica na capacidade. Ler arquivo e validar citação ficam na plataforma.

## Cadastro das chaves

A pessoa cadastra chaves e credenciais. A tela desse cadastro é separada da configuração do relatório. O relatório só escolhe entre modelos cuja credencial já está salva e que aceitem chamada de ferramenta e resposta no formato da capacidade.

## Troca de LLM

Dentro da configuração do relatório, trocar entre modelos já cadastrados é um clique. Criar a credencial depende do fornecedor e acontece na tela de cadastro.

| Fornecedor | O que a configuração guarda |
| --- | --- |
| Gemini API | Chave e o nome do modelo |
| Vertex AI | Projeto GCP, região e credencial da conta Google |
| OpenAI | Chave, nome do modelo e, se houver, a organização |
| Azure OpenAI | Endpoint, nome do deployment e chave |
| Modelo local (Ollama e equivalentes) | URL |

A lista do clique só oferece modelo que aceite chamada de ferramenta e resposta no formato da capacidade.

A chave e a credencial ficam em arquivo local, ao lado do SQLite, fora do git do Rastro e fora da pasta analisada. Não entram no log nem no prompt.

## Onde o agent roda

A estrutura agentica é local. O ADK, a sessão da execução, as ferramentas e o quadro ficam no processo, em `127.0.0.1`. A única rede é o pedido ao modelo, com o trecho já filtrado.

## Ferramentas

Cada agent tem um conjunto fechado, registrado na capacidade. Ele escolhe dentro desse conjunto, conforme o que encontrou na pasta. Não instala ferramenta, não abre rede por conta própria e não usa ferramenta de outra capacidade.

No raio, o conjunto local é: listar arquivos permitidos, ler trecho já filtrado, registrar coordenada, validar se arquivo e linha existem no disco.

Ferramenta externa, quando for especificada, entra nessa lista com o próprio limite do que pode sair. Consultar uma base de vulnerabilidade mandaria nome e versão do pacote, e não o arquivo. Até lá, o agent só usa ferramenta local.

## O que muda de um repositório para outro

A pergunta e o artefato gravado são os mesmos em toda pasta. No raio, o artefato é item, declaração e aresta.

Muda o que a pasta contém. O relatório lê o manifesto daquele ecossistema, não o código da linguagem. Java entra por Maven e Gradle. Node entra por npm. Ruby entra por Bundler (`Gemfile`) e PHP por Composer (`composer.json`) quando o sub-agent desse ecossistema estiver registrado. Até lá, a pasta dessa linguagem segue como ecossistema ausente: não é erro e não produz item.

Monorepo, na mesma pasta, produz os ecossistemas registrados que existirem, e os módulos ficam no dashboard dessa pasta. Várias pastas no mesmo projeto produzem um dashboard por pasta e o geral, quando uma pasta declara a identidade que outra publica. Ecossistema ausente não é erro: a execução segue com o que encontrou.

Arquivo gerado de build não entra na leitura. O que varia é o conteúdo do quadro, não o formato do relatório.

## Ordem

A primeira capacidade atravessa o caminho inteiro, do clique ao dashboard, antes de existir a segunda.

## Em aberto

A linguagem do processo que hospeda o ADK. O ADK existe em Python, TypeScript, Go, Java e Kotlin. O caminho com deploy e exemplos do evento é Python. Isso não foi fechado.

## Referências

- [01 — visão e escopo](01-visao-e-escopo.md)
- [02 — requisitos](02-requisitos.md) (RF-004, RF-009, RF-010, RF-011, RNF-001, RNF-006, RNF-008)
- [03 — arquitetura e stack](03-arquitetura-e-stack.md)
- [04 — modelo do quadro e dashboard](04-modelo-do-quadro-e-dashboard.md)
- [ADR-001 — app local e quadro em arquivo](adr/ADR-001-app-local-quadro-em-arquivo.md)
