# ADR-001 — App na máquina e quadro em arquivo

**Estado:** aceite  
**Data:** 2026-11-19

## Contexto

O Rastro lê a pasta de qualquer projeto e monta o raio de explosão da cadeia de suprimentos. O conteúdo analisado não pode ir para um serviço de terceiros. O quadro (caminho, dono, estado, histórico) é da máquina de quem analisa.

## Decisão

1. A varredura roda num processo na mesma máquina da pasta apontada.
2. Esse processo escuta só em `127.0.0.1`.
3. O quadro fica num arquivo SQLite local, fora do git do Rastro e fora do git do projeto analisado.
4. Não há conta, login nem hospedagem do quadro no primeiro corte.
5. A varredura não envia arquivo, linha ou trecho para a rede.

## Consequências

- Duas máquinas não compartilham o quadro. Cada uma guarda o seu.
- Trocar de computador exige copiar o arquivo do quadro à parte, se a pessoa quiser o histórico.
- Um quadro compartilhado entre máquinas pede outro ADR.
- Como o arquivo grava execução, identidade e migração: [ADR-003](ADR-003-sqlite-uma-transacao-por-execucao.md).

## Referências

- [03 — arquitetura e stack](../03-arquitetura-e-stack.md)
- [02 — requisitos](../02-requisitos.md) (RNF-001, RNF-002, RNF-003)
