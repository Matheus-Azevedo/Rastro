# ADR-005 — ADK Java no processo Spring Boot

**Estado:** aceite  
**Data:** 2026-11-22  
**Atualizado:** 2026-11-30

## Contexto

Cada relatório responde uma pergunta e orquestra os sub-agents dessa pergunta: coleta, processamento, resposta e, quando cita arquivo e linha, conferência. A auditoria do bloco é o diagnóstico inicial da área. Ela faz uma passagem só e aponta por onde começar. Não chama os outros relatórios do bloco. O modelo não escolhe o próximo arquivo.

Reescrever essa ordem no Rastro repete sessão e cancelamento. O ADK Java 1.15 já traz a ordem pronta: `SequentialAgent` para a sequência, `ParallelAgent` para as pastas da mesma etapa, `LlmAgent` só no passo que chama o modelo, e `InMemoryRunner` para a sessão. O agent de fluxo não pede modelo. O servidor é Java 21 e Spring Boot. A tela Modelos fala com mais de um fornecedor.

## Decisão

1. O runner é o ADK Java, biblioteca dentro do processo Spring Boot. Não há processo Python ao lado. Agent Runtime, sessão no GCP e o restante da hospedagem do Google ficam de fora.
2. As peças que entram do ADK são `SequentialAgent`, `ParallelAgent`, `LlmAgent` e `InMemoryRunner`. A instrução, a coleta, a conferência e o contrato do achado continuam código do Rastro. `FunctionTool` não entra: o modelo não chama ferramenta. A interface `AdkWebServer` não é a tela do produto.
3. Cada relatório, inclusive a auditoria do bloco, é um `SequentialAgent`. Ele orquestra os próprios sub-agents na ordem coleta, processamento, resposta e conferência. As pastas seguem juntas num `ParallelAgent`. O sub-agent seguinte começa quando todas as pastas terminaram o atual. A auditoria não chama o agent dos outros relatórios: uma passagem, um pacote, uma resposta. O achado dela diz o risco e qual relatório do bloco olhar primeiro. Os seis só rodam na leitura funda, quando forem habilitados. Os sub-agents rodam no mesmo processo. Não entra bot de fora.
4. Coleta, processamento e conferência são agents Java, sem modelo, no mesmo runner. A coleta lista o que aquele relatório declarou que pode ler. O processamento corta o trecho, tira arquivo de build e segredo e guarda o pacote na sessão. Isso não é análise estática e não emite achado. O código que lê a pasta é um só. Muda a lista do relatório. A resposta é um `LlmAgent`: aplica só as regras daquele relatório e devolve regra, risco, arquivo e linha. A conferência descarta citação que não existe no disco, antes de gravar. O que não entrou no pacote não vira achado.
5. A sessão da execução é a do `InMemoryRunner`, neste processo. O pacote passa de um passo ao seguinte pelo estado dessa sessão. Uma análise por vez. Cancelar descarta a sessão, a lista e o que já foi lido.
6. A porta do modelo monta o cliente daquela execução com a credencial da tela Modelos e entrega só ao `LlmAgent` da resposta. Gemini, Claude, OpenAI, Azure OpenAI e modelo local passam pelo módulo `google-adk-spring-ai`. A chave não fica em `application.yml`.
7. Pacote raiz `rastro`, dentro de `server/`. Domínio, aplicação e adaptadores continuam separados. O adaptador `rastro.adapter.agent` registra a linha e chama o runner. O domínio não vê ADK, arquivo nem SQL.
8. As dependências entram na change de execução, não antes. Coordenadas: `com.google.adk:google-adk:1.15.0` e `com.google.adk:google-adk-spring-ai:1.15.0`. O processo dessa change usa Spring Boot 4, alinhado ao que esse módulo publica. `google-adk-dev` fica de fora do produto.

## Consequências

- A change `execucao` é quem adiciona o `pom` e faz a primeira varredura. A fundação sobe o processo e o SQLite e ainda não chama o runner.
- Trocar de fornecedor não troca o runner. Troca o cliente que a porta do modelo entrega a ele.
- Subir de versão do ADK é uma change, com o requisito que a versão nova cobre.

## Referências

- [05 — plataforma de agents](../05-plataforma-de-agents.md)
- [03 — arquitetura e stack](../03-arquitetura-e-stack.md)
- [ADR-004 — camadas, testes e review](ADR-004-camadas-testes-e-review.md)
- Guia Java do ADK: `https://adk.dev/get-started/java/`
- Linha sequencial: `https://adk.dev/agents/workflow-agents/sequential-agents/`
- Artefatos: `com.google.adk:google-adk` e `com.google.adk:google-adk-spring-ai`, versão 1.15.0
