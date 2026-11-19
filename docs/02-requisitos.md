# Requisitos

**Data:** 2026-11-19  
**Estado:** primeiro corte

Os requisitos descrevem comportamento. Detalhe de tela está em [04 — modelo do quadro e dashboard](04-modelo-do-quadro-e-dashboard.md). Stack está em [03 — arquitetura](03-arquitetura-e-stack.md).

## Funcionais

### RF-001 — Pasta do projeto

A pessoa informa o caminho de uma pasta que já está na máquina. O Rastro não clona repositório e não pede credencial de hospedagem.

### RF-002 — Leitura do que viaja com o repositório

Numa varredura, o programa lê, quando existirem:

- Maven (`pom.xml`)
- Gradle (`build.gradle`, `build.gradle.kts`, catálogo de versões)
- npm e lockfile (`package.json`, `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`)
- workflow de CI (GitHub Actions, GitLab CI)
- configuração versionada no mesmo repositório (YAML, properties, TOML de ferramenta)

Arquivo ausente não é erro. A varredura segue com o que encontrou e registra o que não havia.

### RF-003 — Item com lugar

Cada item guarda ecossistema, nome, versão, arquivo e linha. Um número sem arquivo e linha não entra no quadro.

### RF-004 — Raio

Para cada item, o quadro lista o que depende dele no mesmo projeto: módulo, job de CI ou arquivo de configuração alcançado. A ligação também tem arquivo e linha.

### RF-005 — Dono e estado

Cada item tem um dono (texto livre) e um estado: `aberto`, `aceito` ou `fechado`. O estado sobrevive à varredura seguinte.

### RF-006 — Comparação

Ao varrer de novo, o quadro mostra três grupos: fechou, voltou, permanece aberto. A identidade do item entre varreduras é ecossistema, nome, arquivo e linha. Mudou a versão no mesmo arquivo e linha: o item continua e a versão nova fica registrada na varredura.

### RF-007 — Dashboard

A tela lê o quadro. Há série do que segue aberto, composição por estado e por ecossistema, e o grafo de um item. Filtros: estado, dono, ecossistema.

## Não funcionais

### RNF-001 — Fica na máquina

A varredura e o quadro rodam na máquina de quem analisa. O processo escuta só em `127.0.0.1`. O conteúdo do repositório analisado não é enviado.

### RNF-002 — Quadro fora do git

O arquivo do quadro (caminho da pasta, dono, estado, histórico) não entra no git do Rastro nem no git do projeto analisado.

### RNF-003 — Primeira versão sem conta

Não há login nem projeto em nuvem no primeiro corte.

### RNF-004 — Copy

Texto da interface em português. Código interno de requisito não aparece na tela.

### RNF-005 — Ação visível

Gravar, varrer, aceitar e fechar confirmam com aviso breve. O botão em progresso não muda de tamanho.
