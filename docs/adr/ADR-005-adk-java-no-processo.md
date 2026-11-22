# ADR-005 — ADK Java no processo Spring Boot

**Estado:** aceite  
**Data:** 2026-11-22

## Contexto

O ciclo de chamar o modelo, executar a ferramenta e repetir até o achado é o runner. Reescrever esse ciclo no Rastro repete sessão, cancelamento e chamada de ferramenta. O ADK do Google já tem esse ciclo em Java, com `LlmAgent`, `FunctionTool` e `InMemoryRunner`. O servidor do Rastro é Java 21 e Spring Boot. A tela Modelos fala com mais de um fornecedor.

## Decisão

1. O runner é o ADK Java, biblioteca dentro do processo Spring Boot. Não há processo Python ao lado. Agent Runtime, sessão no GCP e o restante da hospedagem do Google ficam de fora.
2. As peças que entram do ADK são `LlmAgent`, `FunctionTool` e `InMemoryRunner`. A instrução, as três funções locais e o contrato do achado continuam código do Rastro. A interface `AdkWebServer` não é a tela do produto.
3. As três funções locais são métodos Java no adaptador de arquivo, registrados com `FunctionTool.create`: listar arquivos permitidos, ler trecho já filtrado, conferir arquivo e linha. O agent só vê as ferramentas da capacidade.
4. A sessão da execução é a do `InMemoryRunner`, neste processo. Uma análise por vez. Cancelar descarta essa sessão e o que já foi lido.
5. A porta do modelo monta o cliente daquela execução com a credencial da tela Modelos. Gemini, Claude, OpenAI, Azure OpenAI e modelo local passam pelo módulo `google-adk-spring-ai`. A chave não fica em `application.yml`.
6. Pacote raiz `rastro`, dentro de `server/`. Domínio, aplicação e adaptadores continuam separados. O adaptador `rastro.adapter.agent` registra o agent e chama o runner. O domínio não vê ADK, arquivo nem SQL.
7. As dependências entram na change de execução, não antes. Coordenadas: `com.google.adk:google-adk:1.15.0` e `com.google.adk:google-adk-spring-ai:1.15.0`. O processo dessa change usa Spring Boot 4, alinhado ao que esse módulo publica. `google-adk-dev` fica de fora do produto.

## Consequências

- A change `execucao` é quem adiciona o `pom` e faz a primeira varredura. A fundação sobe o processo e o SQLite e ainda não chama o runner.
- Trocar de fornecedor não troca o runner. Troca o cliente que a porta do modelo entrega a ele.
- Subir de versão do ADK é uma change, com o requisito que a versão nova cobre.

## Referências

- [05 — plataforma de agents](../05-plataforma-de-agents.md)
- [03 — arquitetura e stack](../03-arquitetura-e-stack.md)
- [ADR-004 — camadas, testes e review](ADR-004-camadas-testes-e-review.md)
- Guia Java do ADK: `https://adk.dev/get-started/java/`
- Artefatos: `com.google.adk:google-adk` e `com.google.adk:google-adk-spring-ai`, versão 1.15.0
