# Arquitetura e stack

**Data:** 2026-11-19  
**Estado:** aceite para o primeiro corte  
**Decisões:** [ADR-001](adr/ADR-001-app-local-quadro-em-arquivo.md), [ADR-002](adr/ADR-002-dashboard-web-local.md)

## Peças

```text
pasta do projeto analisado
        │
        ▼
parsers (Java) ──► raio (Java puro)
        │
        ▼
quadro (SQLite, arquivo local)
        │
        ▼
API local (Spring Boot, 127.0.0.1)
        │
        ▼
dashboard (Vite, React, TypeScript)
```

O navegador não lê a pasta do projeto. Quem lê é o processo Java. A API só responde na própria máquina.

## Stack

| Camada | Escolha |
| --- | --- |
| Linguagem da varredura | Java 21 |
| Processo local | Spring Boot, escuta em `127.0.0.1` |
| Regra do raio | Java puro, ao lado dos parsers. A regra não mora no componente de tela |
| Quadro | SQLite, um arquivo por máquina |
| Tela | Vite, React, TypeScript, Tailwind, shadcn/ui |
| Gráficos | Série e composição na tela. Grafo do pacote na mesma tela |
| Teste Java | JUnit 5. Quadro em memória no teste |
| Teste da tela | Vitest e Testing Library |

Biblioteca nova só entra quando um requisito desta lista precisar dela.

## O que cada parser entrega

Uma lista de coordenadas: ecossistema, nome, versão, arquivo, linha, e as ligações que o arquivo declara. O cálculo do raio junta essas coordenadas. Não há um motor de gráfico separado do quadro.

## Internet

A instalação pode baixar o JDK, dependências Maven e pacotes npm do próprio Rastro. A varredura de uma pasta não consulta serviço externo e não envia arquivo, linha ou trecho.

## Onde o código mora

Enquanto este repositório for o único, o caderno fica em `docs/` e o código da app entra em pastas próprias (`server/` para o Java, `web/` para a tela), sem misturar spec no meio do código. Detalhe em [convenções](CONVENCOES-APP.md).
