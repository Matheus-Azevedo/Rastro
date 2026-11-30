# Plataforma de agents

**Data:** 2026-11-22  
**Estado:** fechado nesta conversa. O bloco de revisão de código usa estas capacidades: [06](06-relatorios-revisao-de-codigo.md). Desenvolvimento seguro, banco de dados e acessibilidade estão listados e ainda não são capacidade que roda: [07](07-relatorios-desenvolvimento-seguro.md), [08](08-relatorios-banco-de-dados.md), [09](09-relatorios-acessibilidade.md).

## O que o Rastro passa a ser

O Rastro é a plataforma. Cada diagnóstico é um agent com uma capacidade registrada nela. Uma capacidade só entra quando tiver pergunta, ferramentas, o que grava e a tela do resultado.

A plataforma guarda o projeto e as pastas, abre a execução no clique, mostra o progresso, cancela, grava o quadro no SQLite e serve o dashboard. Também é dela o que todo agent usa no disco: ler arquivo, citar arquivo e linha, validar se essa linha existe e gravar numa transação só.

Uma capacidade responde uma pergunta só. Ela declara o nome, a pergunta, o que a coleta lê, o que grava no quadro, a tela do resultado e o que pode sair da máquina. O agent do relatório não escolhe o modelo e não atravessa a política de saída.

## O clique e o contrato do relatório

O clique em gerar relatório continua. Ele escolhe a capacidade e chama o agent raiz dela.

O contrato gravado é o do quadro: projeto, pasta, execução e item, com risco e histórico. O dashboard de pasta, o geral e a comparação leem esse formato. O que mais a capacidade grava fica declarado nela. No bloco de revisão de código o agent aplica a leitura do relatório e grava o risco. Não escreve correção e não altera o repositório analisado. As regras da correção futura estão no mesmo caderno do relatório e não entram no achado.

Cada item leva a citação (arquivo e linha) e qual sub-agent a extraiu. Um validador confere se a linha existe no disco antes de gravar. Item sem essa conferência não entra no quadro.

A tela específica muda quando a capacidade produz algo que o dashboard ainda não mostra. A primeira mudança é a citação e o sub-agent que a extraiu.

## O que sai da máquina

Sai só o trecho que a capacidade declarou, cortado pela plataforma antes da chamada.

Ficam na máquina o restante do repositório, o código de aplicação, `node_modules`, `target`, `dist`, binário, `.env`, credencial, chave, histórico de git, o SQLite, o risco e o caminho absoluto. O log registra etapa, pasta, caminho e motivo, sem o conteúdo do arquivo. Trecho fora da lista da capacidade não é entregue ao modelo.

Cada capacidade declara a própria lista. A plataforma recusa o resto. A execução continua na máquina de quem analisa.

## Qual LLM

A plataforma aceita mais de um modelo. Na lista de relatórios, cada um tem o botão Modelo, habilitado ou não. Nele a pessoa escolhe a LLM já cadastrada e os parâmetros que esse modelo expõe, entre eles a temperatura. O agent não escolhe modelo nem parâmetro.

O padrão de temperatura numa capacidade de extração é 0. A pessoa pode alterar. Modelo, parâmetros e temperatura usados ficam registrados na execução. A comparação entre execuções mostra quando algum deles mudou.

As LLMs do Cursor não entram nessa lista. O Cursor não oferece a chamada crua do modelo (completions com ferramenta e temperatura) para um app de fora. O SDK e a CLI rodam o agent do Cursor, com o harness e as ferramentas dele. A assinatura do Cursor não vira chave da porta de modelo do Rastro.

Numa capacidade de extração, a indicação é um modelo forte em seguir a instrução e em devolver o achado no formato pedido: Claude Sonnet no uso corrente, Claude Opus quando o conjunto de arquivos é confuso, Gemini Pro no mesmo papel e Gemini Flash quando o custo pesa mais que o recall. DeepSeek e outro modelo aberto entram pela mesma porta, em API ou local. O resultado não é o mesmo: modelo mais fraco erra o achado, deixa item de fora ou cita linha que o validador descarta. O que o validador descarta não volta. O que o modelo não extraiu não aparece no quadro. Por isso duas execuções com modelos diferentes não contam a mesma história, mesmo com o mesmo trecho enviado.

## Estrutura agentica

O runner é o ADK Java, dentro do processo Spring Boot. Decisão em [ADR-005](adr/ADR-005-adk-java-no-processo.md). Agent Runtime, sessão no GCP e a interface `AdkWebServer` ficam de fora. A ordem, a instrução e o contrato de saída são código do Rastro, registrados nas peças que o ADK já traz: `SequentialAgent`, `ParallelAgent`, `LlmAgent` e `InMemoryRunner`. O modelo não chama ferramenta.

Peças da plataforma:

| Peça | Onde vive | Função |
| --- | --- | --- |
| Runner | `InMemoryRunner`, uma sessão por execução | Uma análise por vez. O pacote passa pelo estado da sessão. Cancelar descarta o que já foi lido e a sessão |
| Relatório | `SequentialAgent` | Orquestra os sub-agents da pergunta. Não escolhe o próximo passo |
| Auditoria do bloco | o mesmo `SequentialAgent` de um relatório | Diagnóstico inicial: uma passagem, um pacote, uma resposta. Não chama os outros relatórios |
| Pastas | `ParallelAgent` | As pastas do mesmo relatório ao mesmo tempo. O relatório seguinte espera todas |
| Coleta | agent Java, sem modelo | Lista o que aquele relatório declarou que pode ler |
| Processamento | agent Java, sem modelo | Corta o trecho, tira build e segredo e guarda o pacote. Não emite achado |
| Resposta | `LlmAgent` | Aplica só as regras daquele relatório e devolve regra, risco, arquivo e linha |
| Conferência | agent Java, sem modelo | Entra quando o relatório cita arquivo e linha. Descarta citação que não existe, antes de gravar |
| Porta do modelo | `rastro.adapter.agent` | Monta o cliente da execução com a credencial da tela Modelos e entrega só ao `LlmAgent`. Passa por `google-adk-spring-ai` |
| Registro de capacidades | código da capacidade | Nome, pergunta, o que a coleta lê, saída, tela e o que pode sair |

A tela de progresso lista cada passo com o verbo (listando, lendo ou conferindo), a pasta e o caminho, sem o conteúdo do arquivo. O código da plataforma grava uma transação só no fim.

Cada relatório é um agent e responde uma pergunta. A auditoria também: a pergunta dela é a saúde da área e por onde começar. Ela não chama os outros agents do bloco. Coleta, processamento e conferência ficam na plataforma. A lista do que a coleta pode ler e as regras da resposta ficam na capacidade. Não entra bot de fora.

## Fluxo de uma varredura

A change `execucao` é a primeira que instala o ADK e percorre este fluxo. A fundação sobe o processo e ainda não chama o runner.

1. O clique escolhe a capacidade e o modelo já cadastrado.
2. O caso de uso recusa um segundo início. Abre uma sessão no `InMemoryRunner`.
3. O relatório escolhido monta os próprios sub-agents: coleta, processamento, resposta e conferência. As pastas seguem juntas. No primeiro corte o relatório escolhido é a auditoria conjunta, e ela não monta os outros seis.
4. A coleta lista o recorte daquele relatório. O processamento corta o trecho, tira build e segredo e guarda o pacote. O modelo não participa. Isso não é análise estática.
5. O `LlmAgent` devolve a proposta de achado: regra, risco, arquivo e linha, só com as regras daquele relatório e só a partir desse pacote. Na auditoria, a resposta também diz qual relatório do bloco olhar primeiro.
6. A conferência descarta citação que não existe no disco. A execução que termina grava uma transação. Cancelar descarta a sessão e não grava.

## O que se instala

Na change `execucao`, no `pom` de `server/`:

| Artefato | Versão | Papel |
| --- | --- | --- |
| `com.google.adk:google-adk` | 1.15.0 | `SequentialAgent`, `ParallelAgent`, `LlmAgent`, `InMemoryRunner` |
| `com.google.adk:google-adk-spring-ai` | 1.15.0 | A mesma sessão fala com Gemini, Claude, OpenAI, Azure OpenAI e modelo local |

O processo dessa change é Spring Boot 4. `google-adk-dev` não entra. A chave da execução não vai para `application.yml`: a porta do modelo monta o cliente na hora.

## Pacotes

Raiz `rastro`, em `server/src/main/java/rastro/`.

| Pacote | Conteúdo |
| --- | --- |
| `rastro.domain` | Item, identidade, risco. Sem arquivo, sem SQL, sem ADK |
| `rastro.application` | Casos de uso: criar projeto, varrer, cancelar |
| `rastro.adapter.file` | Coleta, processamento, conferência e a política de saída |
| `rastro.adapter.agent` | Registro da linha, sessão do `InMemoryRunner`, porta do modelo |
| `rastro.adapter.sqlite` | Uma transação ao terminar |
| `rastro.adapter.http` | A API em `127.0.0.1` |

## Cadastro das chaves

A pessoa cadastra chaves e credenciais na tela Modelos. Ela é separada do botão Modelo do relatório. O relatório só escolhe entre modelos cuja credencial já está salva e que aceitem devolver o achado no formato da capacidade. A temperatura não entra nessa tela.

## Troca de LLM

Dentro da configuração do relatório, trocar entre modelos já cadastrados é um clique. Criar a credencial depende do fornecedor e acontece na tela de cadastro.

| Fornecedor | O que a configuração guarda |
| --- | --- |
| Gemini API | Chave e o nome do modelo |
| Vertex AI | Projeto GCP, região e credencial da conta Google |
| OpenAI | Chave, nome do modelo e, se houver, a organização |
| Azure OpenAI | Endpoint, nome do deployment e chave |
| Modelo local (Ollama e equivalentes) | URL |

A lista do clique só oferece modelo que aceite devolver o achado no formato da capacidade.

A chave e a credencial ficam em arquivo local, ao lado do SQLite, fora do git do Rastro e fora da pasta analisada. Não entram no log nem no prompt.

## Onde o agent roda

A estrutura agentica é local. O ADK, a sessão da execução, a coleta, o processamento, a conferência e o quadro ficam no processo, em `127.0.0.1`. A única rede é o pedido ao modelo, com o trecho já filtrado. Não entra bot de fora.

## Passos da linha

O relatório fecha a ordem dos próprios sub-agents. O modelo não escolhe o próximo passo. Não instala passo, não abre rede por conta própria e não usa a leitura de outro relatório.

O mínimo local, em cada pasta, é listar o que o relatório declarou, cortar o trecho e conferir se arquivo e linha existem no disco. O código que lê a pasta é um só. Muda a lista do relatório.

Um passo externo, quando for especificado, entra na linha com o próprio limite do que pode sair. Consultar uma base de vulnerabilidade mandaria nome e versão do pacote, e não o arquivo. Até lá, a linha só lê disco local.

## O que muda de um repositório para outro

A pergunta e o artefato gravado são os mesmos em toda pasta. O artefato mínimo é o item.

Muda o que a pasta contém. O relatório declara o que lê. O que a regra não encontra não é erro: a execução segue e não produz item.

Monorepo, na mesma pasta, produz os achados dessa pasta. Várias pastas no mesmo projeto produzem um dashboard por pasta e o geral.

Arquivo gerado de build não entra na leitura. O que varia é o conteúdo do quadro, não o formato do relatório.

## Ordem

A primeira capacidade que roda é a auditoria conjunta da revisão de código. A pergunta dela é a saúde desse bloco e por onde começar. Uma passagem, um pacote, uma resposta. O achado marca a qual dos seis pertence e o topo diz qual olhar primeiro. Essas seis capacidades já estão na lista, desabilitadas. Quando forem habilitadas, cada uma roda a própria linha, na leitura funda de um tipo só. A auditoria não as dispara.

Desenvolvimento seguro, banco de dados e acessibilidade também estão na lista, com a auditoria de cada bloco em primeiro lugar. Nenhuma dessas capacidades roda no primeiro corte. O critério de cada uma está no documento do bloco. Quando forem habilitadas, a auditoria do bloco faz o diagnóstico inicial. Os outros relatórios só rodam no próprio clique.

## Referências

- [01 — visão e escopo](01-visao-e-escopo.md)
- [02 — requisitos](02-requisitos.md) (RF-004, RF-009, RF-010, RNF-001, RNF-006, RNF-008)
- [03 — arquitetura e stack](03-arquitetura-e-stack.md)
- [04 — modelo do quadro e dashboard](04-modelo-do-quadro-e-dashboard.md)
- [06 — relatórios de revisão de código](06-relatorios-revisao-de-codigo.md)
- [07 — desenvolvimento seguro](07-relatorios-desenvolvimento-seguro.md)
- [08 — banco de dados](08-relatorios-banco-de-dados.md)
- [09 — acessibilidade](09-relatorios-acessibilidade.md)
- [ADR-001 — app local e quadro em arquivo](adr/ADR-001-app-local-quadro-em-arquivo.md)
- [ADR-005 — ADK Java no processo](adr/ADR-005-adk-java-no-processo.md)
